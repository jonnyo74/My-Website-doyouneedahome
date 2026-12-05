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

- Covers only clubs with a page here: 17, with Frenchman's Creek added after the first launch. Frenchman's Reserve has no page.
- Frenchman's Creek "required" rests on the club's Resident Membership page (/membership/club-membership). The Frenchman's Creek guide cites the /membership address, which did not show that sentence when read on December 4, 2026.
- Old Palm was added on `feat/old-palm`. It is grouped as optional or varies, on the club’s December 2010 membership plan.
- The rebuilt Bear's Club page says no public club statement on owner membership was found and that MLS entries generally mark it not required. John confirmed on December 4, 2026 that it is required for homeowners; the Bear's Club page, its buyer guide and the comparison rows on the Loxahatchee and Admirals Cove pages were updated to match.
- "Required" at Admirals Cove, Jupiter Country Club, The Bear's Club, Ibis, Boca West and Panther National rests on John's confirmation (December 4, 2026); no current club document we read states it.
- The Admirals Cove page and the comparison rows that name Admirals Cove were updated on December 4, 2026 to say membership is required, on the same confirmation.
- Loxahatchee "required" on his ruling and an undated LINKS Magazine feature. No member-recommendation claim is made.
- Broken Sound "required" rests on a 2021 appeals court opinion, not a current club page.
- Several sources were read through a summarizing fetch tool; membership statements for Trump National, Jonathan's Landing, PGA National, Woodfield, Delaire, Royal Palm, Boca West and Broken Sound were re-checked against the raw page text.
- `jonathanslandingpoa.com` and `panthernational.com` refuse script requests, so their links were not status-checked.
- No analytics event for clicks from the hub to club pages.

## Existing pages that disagree with what was found (not changed)

- Jupiter Country Club page: Greg Norman design; the current Invited pages we read do not name Norman.
- Jonathan's Landing page: "deep-water marina", "full-service marina", price ranges; not confirmed.
- Several of these pages print home price ranges with no source.

## Merge with main

Main, including the rebuilt Loxahatchee Club and Panther National pages, was
merged into this branch on December 4, 2026. Conflicts in `package.json`,
`ContactForm.tsx`, `ClubInquiry.tsx` and `ReviewedBy.tsx` were resolved by keeping
both sides. Both rebuilt pages now show the link back to this comparison.
