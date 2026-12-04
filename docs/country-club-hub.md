# Palm Beach County country club comparison hub

Built 2026-12-04 on branch `feat/country-club-hub`. URL: `/palm-beach-county-country-clubs` (new; no existing URL changed).

## Why

First content item in the organic lead plan after lead attribution went live. The
site had 16 club community pages in Palm Beach County and no page that compared
them or answered the question buyers ask first: do I have to join?

## What changed

| File | Change |
|---|---|
| `src/lib/countryClubs.ts` | Facts, sources, membership grouping, FAQs, unverified list |
| `src/components/CountryClubHub.tsx` | The page |
| `src/app/palm-beach-county-country-clubs/page.tsx` | Route and metadata |
| `src/components/clubCommunity/ClubShortlistInquiry.tsx` | Club checkboxes above the standard inquiry form |
| `src/components/ContactForm.tsx`, `ClubInquiry.tsx` | Optional `messagePrefix`, so ticked clubs reach the CRM |
| `src/components/clubCommunity/ReviewedBy.tsx` | Link to the hub from the Admirals Cove, BallenIsles and Mirasol pages |
| `src/app/communities/[slug]/page.tsx` | Link from the other club pages and the Jupiter and Palm Beach Gardens city pages |
| `src/app/communities/page.tsx`, `Footer.tsx`, `sitemap.ts` | Internal links and sitemap entry |
| `src/lib/countryClubs.test.ts`, `package.json` | Tests |

## Search intent

Comparison-stage buyers: "Palm Beach County country clubs", "country club
communities in Jupiter / Palm Beach Gardens", "which country clubs require
membership", "country club with marina". Single-club searches stay with the club
pages. No search volume or ranking figures were checked.

## How it generates leads

One form at the bottom, reached from the hero, the fee panel and an "Ask about
this club" button on each card (which ticks that club). It posts through the
existing `/api/contact-requests` path.

## How it is measured

- Follow Up Boss tags: `Community: Palm Beach County Country Clubs`, `Club Comparison Request` (or the chosen topic), `Channel: …`. Ticked clubs are in the message.
- Leads who land on the hub and convert elsewhere show it in the "First visit" note line.
- GA4: `contact_form_start`, `contact_form_success`, `generate_lead` with `page_name`.
- Search Console, once connected: impressions and clicks for the new URL.

## Limitations

- Covers only clubs with a page here. Frenchman's Creek and Frenchman's Reserve are not included (no page).
- "Required" at Admirals Cove, Jupiter Country Club, The Bear's Club, Ibis, Boca West and Panther National rests on John's confirmation (December 4, 2026); no current club document we read states it.
- The Admirals Cove page still says the club does not publish the rule, and the Jupiter Country Club, Ibis and Bear's Club pages say nothing either way.
- Loxahatchee "required" on his ruling and an undated LINKS Magazine feature. No member-recommendation claim is made.
- Broken Sound "required" rests on a 2021 appeals court opinion, not a current club page.
- Several sources were read through a summarizing fetch tool; membership statements for Trump National, Jonathan's Landing, PGA National, Woodfield, Delaire, Royal Palm, Boca West and Broken Sound were re-checked against the raw page text.
- `jonathanslandingpoa.com` and `panthernational.com` refuse script requests, so their links were not status-checked.
- No analytics event for clicks from the hub to club pages.

## Existing pages that disagree with what was found (not changed)

- Loxahatchee Club page: Forbes "Platinum", "referral-only", price range. A rebuild is committed on `feat/loxahatchee-club`.
- Jupiter Country Club page: Greg Norman design; the current Invited pages we read do not name Norman.
- Jonathan's Landing page: "deep-water marina", "full-service marina", price ranges; not confirmed.
- Panther National page: old copy and price ranges. A rebuild reached main (PR #191) after this branch was cut.
- Several of these pages print home price ranges with no source.

## Merging with other branches

`feat/loxahatchee-club` and `feat/panther-national` also edit `package.json` (the
test list) and `communities/[slug]/page.tsx`. Expect a small conflict on the
`test` script line; keep every test file.
