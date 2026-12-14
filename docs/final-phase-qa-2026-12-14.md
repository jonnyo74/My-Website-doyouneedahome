# Final development phase QA: December 14, 2026

Branch `qa/final-phase-2026-12-14`, cut from `main` at 8462d06 and merged forward to 15e8bcc (PR #273).
Every figure below was measured on December 14, 2026. Nothing here is estimated unless it says so.

## 1. Executive summary

| | |
|---|---|
| Starting grade (external) | about 92 / 100 |
| Grade after this branch is live | **95 / 100**. Section 9 explains why it is not 96 yet. |
| Production pages crawled | 379 sitemap URLs: 117 neighborhood, 23 city, plus blog, tools and reports |
| Community guides (tracker) | 84 complete, 16 minor, 0 major, 2 unaudited |
| Unaudited at the start of the day | 4: Harbour Isles, Boynton Gardens, Downtown West Palm Beach, Palm Beach Lakes |
| Completed and live today | Harbour Isles (PR #271), Boynton Gardens (PR #272). Both verified on production in section 3. |
| Still unaudited | Palm Beach Lakes and Downtown WPB. Both wait on a decision from John, not on work (section 8). |
| Production P0 / P1 before this branch | 0 / 50 |
| P0 / P1 on this branch's production build | **0 / 0** |

## 2. Saturday (December 12) reconciliation

- Every PR from Saturday (#244–#264) and Sunday (#265–#273) is merged to `main`.
- Vercel shows every production deployment since December 10 as READY. None errored or were cancelled.
- `fix/legacy-404-redirects` (ef24e02) is already in `main`.
- `COMMUNITY-AUDIT-TRACKER.md` on `main` listed exactly four unaudited pages. These are the four in the table above. I counted them from the tracker and did not assume them.

## 3. The four pages that were not audited

| Page | URL | Status | IDX | Sold data | Map | Result |
|---|---|---|---|---|---|---|
| Harbour Isles | /communities/harbour-isles | Live (PR #271) | 6 homes, all on Harbour Isle(s) Place and Court, so no leakage from nearby subdivisions | Yes | Leaflet map, dragging off on touch | Title, canonical, listings as the first h2, schools section, "Last reviewed December 2026" |
| Boynton Gardens | /communities/boynton-gardens | Live (PR #272) | Honest empty state ("No active homes for sale in Boynton Gardens right now") with alerts and two search links | Yes | Static plat outline, so the page cannot capture scrolling | Old URL /boynton-beach-gardens returns 308 to the new one, canonical correct |
| Palm Beach Lakes | /communities/palm-beach-lakes | Unaudited | Widget present | — | — | Waiting on John: rename the page to "Palm Beach Lakes South"? |
| Downtown West Palm Beach | /communities/downtown-west-palm-beach | Unaudited | Widget present | — | — | Waiting on John: does it stay a gateway to CondoWPB? |

## 4. Sitewide audit tool (new)

`npm run audit:site`, or `node scripts/audit-site.mjs [base-url] [--out dir]`. It crawls the sitemap, reads the rendered HTML and writes `site-audit.json` and `site-audit.md`. It exits 1 on any P0 or P1, so it can gate a deploy.

**What it checks:**
- On every page: status, title and duplicate titles, description, canonical, robots noindex, H1 count, og:image.
- Structured data: JSON-LD parses, and AggregateRating or Review markup is flagged.
- Content: staging hosts and placeholder text (`undefined`, `NaN`, `TODO`, lorem and similar).
- Links and images: every internal link and image is fetched. A 4xx link is P1, or P0 when it appears on more than 5 pages.
- Site structure: orphan pages, and every neighborhood page links to its city.
- Neighborhood pages: listings first, a reachable search link, the feed present, GreatSchools, breadcrumbs, and a review date under one year old.
- Duplicated paragraphs across neighborhood pages.

**Production before this branch:** P0 0, P1 50, P2 87, P3 104.
- 49 P1: the PGA National and Historic WPB listing blocks gave no search link while loading or when the feed failed.
- 1 P1: Jonathan's Landing rendered "undefined parcels".
- Every other P1 check came back empty: no broken links (684 targets), no broken images (1,026), no duplicate titles, no canonical, H1 or robots errors, no orphans.

**This branch's production build (`next build` + `next start`):** P0 0, P1 0, P2 28, P3 104.
- P2, 11 duplicate paragraphs: templated sentences shared on purpose, plus the generic disclaimer on Palm Beach Lakes and Downtown WPB.
- P2, 2 feed notes: Dakota Drive and Orchid Isles have no feed by design, and both pages say so.
- P2, 15 pages with no review date: the Abacoa hub and its 10 villages, Dakota Drive, Jupiter Inlet Colony, Palm Beach Lakes and Downtown WPB. None of these pages stores a review date, so I added none rather than invent one.
- P3, 104: 85 meta descriptions and 19 titles outside the preferred length.

## 5. Changes on this branch

| Area | Change |
|---|---|
| Listings, PGA National guides | A search link for the neighborhood shows while the feed loads and if it fails. The empty state is unchanged, because MLS subdivision names leak across PGA neighborhoods. |
| Listings, Historic WPB guides | A citywide West Palm Beach search link shows while loading and on failure, labelled as not limited to the historic districts. |
| Avenir, Orchid Isles | The page already promised a link to browse all Avenir homes. The link is now there. |
| Jonathan's Landing | "undefined parcels" now reads "Casseekey Island Dock Condominium (25 parcels) and Jonathan's Landing Marina Condominium (30 parcels)". |
| Maps | Commute map (every city page), kayak launch map and beach access map: the scroll wheel no longer zooms, and one-finger drag is off on touch. A finger swipe now scrolls the page instead of the map. Pinch zoom still works. |
| Listing widget, accessibility | Card links and map buttons get accessible names. Grey locality and label text goes from 2.6:1 to 4.8:1 contrast. |
| Review dates | Alton, Avenir, Panther National and Sonoma Isles now show the review date they already store. |
| City news | Items older than 365 days are hidden. Boynton Beach's only item, from September 2025, no longer shows. |
| Homepage | New "Research Palm Beach County Like a Local" section: six tiles linking existing tools and guides. Added an sr-only h2 for the services cards to fix heading order. |
| Lotus, Seven Bridges | The link to /new-communities, which redirected with a 308, now goes straight to /communities. |

## 6. Technical results

**Build and types**
- `npm run build` passes with no errors or warnings. It ran four times, the last on the merged branch.
- `tsc --noEmit` is clean.

**Tests**
- Targeted tests for the changed areas: 108 of 108 pass.
- `npm test`: 648 of 650 pass.
- `node --test src/lib/*.test.ts`: 463 of 464 pass.
- Both failing tests fail the same way on `main`, so this branch did not cause them:
  - "the extractor finds article bodies" (content-integrity) fails because of CRLF line endings on Windows.
  - pantherNational "offers exactly the three inquiry topics" expects 3 topics; the live page has 5.

**Lint**
- The changed files are clean except for three errors already on `main`:
  - two unescaped quotes in the homepage testimonials
  - one `as any` in YlopoInit

**Leads.** This was a code review only. No test lead was sent and no contact was created.
- The form blocks double submits.
- A failed send shows an error and returns 500 in production. A missing key also returns 500 in production.
- The consent version is stamped on the server. UTM, attribution and the source page URL are all sent.
- `communityFromUrl` resolves all 140 community URLs, with none unresolved.

**Mobile**
- No horizontal overflow at 375 px (10 pages), or at 390 and 430 px (12 pages, 24 checks).
- Small text links have enough spacing between them, so they are P3 only.

**Featured listings on the homepage**
- 6145 SE Audubon Lane shows $549,999 Active, which matches the MLS.
- 8804 Skyward Street shows "Active Under Contract" at its list price. This follows the November 11 ruling.

**Lighthouse, mobile, production, before this branch** (local Lighthouse 13.8.0; the PageSpeed API quota was used up)

| Page | Perf | A11y | BP | SEO | LCP | TBT |
|---|---|---|---|---|---|---|
| / | 71 | 98 | 77 | 100 | 2.0 s | 2,010 ms |
| /communities/palm-beach-gardens | 74 | 92 | 73 | 100 | 2.3 s | 1,240 ms |
| /communities/pga-national | 79 | 100 | 77 | 100 | 2.6 s | 730 ms |
| /communities/sonoma-isles | 65 | 97 | 73 | 100 | 3.8 s | 1,180 ms |
| /communities/old-palm | 76 | 97 | 73 | 100 | 1.3 s | 1,260 ms |
| /communities/apex-avenir | 73 | 97 | 73 | 100 | 1.1 s | 1,770 ms |
| /blog/best-things-to-do-in-juno-beach-florida | 70 | 100 | 77 | 100 | 2.1 s | 1,850 ms |
| /sun-shade | 50 | 100 | 73 | 100 | 6.1 s | 1,470 ms |

- CLS is 0 on every page.
- On the local build of this branch, Palm Beach Gardens accessibility goes from 92 to 100. The homepage measured 98 before the heading fix and has not been measured again since.
- Total blocking time comes from the page's own scripts and from gtag, which alone adds about 400–720 ms.
- Best practices points are lost to third-party cookies, browser console issues and image aspect ratios.

## 7. Deployment report

| | |
|---|---|
| Branch | `qa/final-phase-2026-12-14` |
| Commits | d890e11 audit script · 7995d08 listings fallback · e13027b Jonathan's Landing · 1599523 maps · 6afd6b4 widget accessibility · 5eff610 review dates · b533863 home, news, links · 789de9d merge of `main` · plus this report |
| Diff vs `main` | 21 files. All of it is this branch's work; no files from other sessions are included. |
| Merge | John merges through a GitHub PR. Pushes to `main` are blocked. |
| Production check after merge | Vercel deployment READY; curl for the Jonathan's Landing parcels text, the Orchid Isles link and the homepage research section; re-run `npm run audit:site` against production and expect P0 0, P1 0 |

## 8. Blockers and future work

**Blocked on a decision from John:**
- Palm Beach Lakes: rename the page to "Palm Beach Lakes South"?
- Downtown West Palm Beach: does it stay a gateway to CondoWPB?

**Optional, not blocking:**
1. **Performance.** Defer gtag and the Ylopo scripts until after first input, and reduce Sun & Shade LCP (6.1 s). This is the largest remaining gain.
2. **Review dates.** Add a dated review line to the 15 pages that have none, but only when someone actually reviews them.
3. **City news.** Six city hubs have no news newer than mid-September 2026. "Last updated Sep 28, 2026" is accurate.
4. **Abacoa expansion.** Documented here, not built. The POA lists Cambridge (77 single-family, 132 townhomes), San Palermo (34 townhomes), The Island at Abacoa (134 single-family, 42 townhomes), Somerset (condos), The Village at Abacoa (413 condos) and Greenwich.
5. **Titles and descriptions.** Tighten the 19 titles and 85 descriptions flagged P3.
6. **Best practices.** Fix the image aspect ratios on Palm Beach Gardens and the image sizes on Sun & Shade.

**Checked and found fine:**
- Master-community counts match:
  - PGA National: 42 neighborhoods, every guide linked both ways.
  - Avenir: 18 named neighborhoods; 16 have recorded plats.
  - Abacoa: 10 village pages.
- Palm Beach Gardens shows the report promo once. The second copy is the desktop sidebar and is hidden on mobile.

## 9. Grade

**95 / 100**, once this branch is merged and verified on production.

**Why it rose from about 92:**
- No P0 or P1 issue is left on any of the 379 URLs.
- A failed listings feed now always leaves a way to search.
- Maps no longer capture scrolling on phones.
- Two more neighborhood guides are audited and live.
- Accessibility scores are 97–100 on every page measured.
- There is now a repeatable audit that can gate releases.

**Why it is not 96 or higher:**
- Two guides are still unaudited.
- Mobile performance is 50–79, with total blocking time of 0.7–2.0 s. These are measured figures.
- Best practices scores are in the 70s.
- 15 guides show no review date.

Settling Palm Beach Lakes and Downtown WPB and doing the performance pass in section 8 would justify 96 or higher. No score in this report is given for a feature that was not tested.
