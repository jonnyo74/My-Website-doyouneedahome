# Agent quote approval system (Phase 11)

**Status: built and mock-tested. NOT operational. No Slack message has been sent; live delivery is off.**

Decision (John): a separate Slack bot sends and reads the DMs. Messages come from the bot, not from John's account.

## Code
- `src/lib/quoteApproval/engine.mjs` — lifecycle, rollout, reply parser, profiles, report, export. No I/O.
- `src/lib/quoteApproval/run.ts` — orchestration with injected Slack/store (cron delivery, reply handling, Friday report).
- `src/lib/quoteApproval/slack.ts` — bot client, request-signature check. `store.ts` — Upstash Redis state + lock.
- Routes: `/api/quote-approval/cron` (Vercel Cron), `/slack-events` (Slack Events API), `/admin` (operator). Cron and admin require `Authorization: Bearer $CRON_SECRET`; events require a valid Slack signature.
- `vercel.json` cron: every 15 min, 14:00–21:59 UTC, Mon–Fri. The engine itself gates on Eastern time (10 AM delivery, Friday 2 PM report), so DST is handled. **Every-15-minute crons need Vercel Pro; on Hobby only daily crons are allowed.**
- Tests: `npm test` (engine 10, orchestration/signature 5, all with mocks).
- `tools/quote-approval/cli.mjs` is a local-file CLI for dry runs only.

## What John must do (I cannot: it needs your Slack/Vercel admin)
1. **Create the Slack app** (api.slack.com/apps → From manifest):
```yaml
display_information: { name: DYNAH Quotes }
features:
  bot_user: { display_name: DYNAH Quotes, always_online: false }
  app_home: { messages_tab_enabled: true, messages_tab_read_only_enabled: false }
oauth_config:
  scopes:
    bot: [chat:write, im:write, im:history, users:read]
settings:
  event_subscriptions:
    request_url: https://doyouneedahome.com/api/quote-approval/slack-events
    bot_events: [message.im]
  org_deploy_enabled: false
  socket_mode_enabled: false
```
   Install to the workspace. Copy the Bot User OAuth Token and the Signing Secret.
2. **Add Upstash Redis** from the Vercel Marketplace (gives `UPSTASH_REDIS_REST_URL/TOKEN`).
3. **Vercel env (Production only, never the repo):** `SLACK_BOT_TOKEN`, `SLACK_SIGNING_SECRET`, `UPSTASH_REDIS_REST_*`, `CRON_SECRET` (long random), `QUOTE_OWNER_SLACK_ID` (John, U03E7GM5YS0), `QUOTE_COMMUNITIES` (comma list for "remaining" counts).
4. Give me Christine's Slack user id (or I look it up) and merge the PR so the routes deploy; Slack then verifies the events URL.

## Then the test (nothing goes to Christine)
1. `/admin` `set-agent` john, `add` one test quote for John, `enable-live` while Christine has no Slack id stored (she is skipped).
2. Confirm the intro + one quote lands in John's bot DM; reply APPROVE / EDIT / a soft "looks good" in the thread and check the behaviour.
3. John says the test passed → set Christine's id and queue her quotes. Test quotes are removed before real ones are queued.

## Rules implemented
- First message per agent: intro + exactly one quote. Rollout by business-day count: 1/day days 1–3, 2 days 4–7, 3 days 8–12, 5 from day 13; 1/day until the agent first replies; progress holds if any quote waits > 2 business days; delivery stops at 5 outstanding; no reminders; weekdays only.
- Approval needs an unmistakable APPROVE. Edits are drafts until a following APPROVE (or "EDIT + APPROVE:"). Silence/"looks good"/hedges never approve. Only the owning agent's replies count, only in the quote's thread. Approved quotes can be WITHDRAWn.
- Private chatter is stored as private notes, never as quote text. Preference profile per agent from edits and rejections.
- Duplicates blocked: delivery (once per agent per day, idempotent record), Slack retries (event ids), export is a snapshot.
- Quote lint blocks fee/dues dollar amounts, placeholders, "could not verify" wording.
- Failed sends are not recorded and retry on the next run.

## Not done
- No quotes are queued. `src/lib/agentQuotes.ts` already publishes quotes under both names with no approval record; untouched. Decide whether they go through approval.
- Publishing: `/admin` `export` returns approved quotes; a human turns that into a PR. The site does not yet read approved quotes; page placement wiring is separate work.
- Holidays are not skipped. Weekly report recipient is John's bot DM.
