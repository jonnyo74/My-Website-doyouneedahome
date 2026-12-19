// Orchestration for the bot courier. All I/O is injected so it can be tested
// with mocks; slack.ts and store.ts supply the real implementations.
// @ts-ignore engine is plain JS
import * as E from './engine.mjs'

export interface Slack {
  openDm(userId: string): Promise<string>
  post(channel: string, text: string, threadTs?: string): Promise<string> // returns ts
}
export interface Store {
  lock(): Promise<boolean>
  unlock(): Promise<void>
  load(): Promise<any | null>
  save(state: any): Promise<void>
}
export interface Deps {
  slack: Slack
  store: Store
  ownerSlackId: string // John, receives the weekly report
  communities: string[]
  now?: Date
}

export async function withState<T>(d: Deps, fn: (s: any) => Promise<T>): Promise<T | { skipped: 'locked' }> {
  if (!(await d.store.lock())) return { skipped: 'locked' }
  try {
    const s = (await d.store.load()) ?? E.loadState('/nonexistent')
    const r = await fn(s)
    await d.store.save(s)
    return r
  } finally {
    await d.store.unlock()
  }
}

/** Cron entry: deliver due quotes, then the Friday report. Safe to call every few minutes. */
export async function runCron(d: Deps) {
  const now = d.now ?? new Date()
  return withState(d, async (s) => {
    const sent: string[] = []
    const errors: string[] = []
    const plan = E.planDeliveries(s, now)
    for (const m of plan.messages) {
      try {
        const channel = s.agents[m.agent].dmChannelId ?? (await d.slack.openDm(m.slackUserId))
        const ts = await d.slack.post(channel, m.text)
        E.recordSent(s, m.quoteId, { channelId: channel, ts }, now)
        sent.push(m.quoteId)
      } catch (e) {
        errors.push(`${m.quoteId}: ${(e as Error).message}`) // not recorded, so it retries next run
      }
    }
    let reported = false
    if (s.liveDelivery && E.reportDue(s, now)) {
      try {
        const ch = await d.slack.openDm(d.ownerSlackId)
        await d.slack.post(ch, E.weeklyReport(s, d.communities, now))
        s.lastReportDate = E.easternParts(now).date
        reported = true
      } catch (e) {
        errors.push(`report: ${(e as Error).message}`)
      }
    }
    return { sent, reported, errors, reason: plan.reason }
  })
}

/** Slack Events API: a DM message from a user. Bot's own messages are dropped before this. */
export async function handleMessageEvent(
  d: Deps,
  ev: { channel: string; thread_ts?: string; ts: string; user: string; text: string },
) {
  if (!ev.thread_ts) return { ignored: 'not in a thread' } // approvals only count in the quote thread
  const now = d.now ?? new Date()
  return withState(d, async (s) => {
    const r = E.ingestReply(s, { channelId: ev.channel, threadTs: ev.thread_ts, ts: ev.ts, userId: ev.user, text: ev.text }, now)
    for (const rep of r.replies ?? []) await d.slack.post(rep.channelId, rep.text, rep.threadTs)
    return { handled: !(r.duplicate || r.unmatched || r.ignored), status: r.quote?.status }
  })
}
