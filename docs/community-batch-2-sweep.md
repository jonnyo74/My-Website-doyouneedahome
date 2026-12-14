# Boca Raton batch 2: final corrective sweep (2026-12-12)

Branch `fix/boca-batch2-sweep`, from `main` at `e545b46` (PR #264). Nothing here is live until the
branch is merged and Vercel deploys it.

Companion files: `community-batch-2-report.md` (the original build), `batch-2/*-research.md`
(sources per page), `batch-2/round2-*.md` (this sweep's verification, with URLs and access dates).

## A. Scorecard

The external audit's own scores were not included in the brief, so they are not shown. "Before" is
the self-assessed score after the original build. Both columns are my assessment, not an
independent audit. **No page reaches its target.**

| Page | Accuracy /20 | Listings /20 | Placement /15 | Usefulness /15 | Hero /10 | SEO /10 | Maps /5 | Mobile, speed /5 | Before | Now | Target | With owned photos (conditional) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Lotus | 19 | 19 | 13 | 14 | 9 | 10 | 3 | 5 | 91 | **92** | 98+ | 96, also needs floor-plan originals |
| Boca West | 18 | 19 | 14 | 14 | 4 | 10 | 4 | 4 | 87 | **87** | 95+ | 93 |
| Broken Sound | 19 | 19 | 14 | 14 | 4 | 10 | 4 | 5 | 89 | **89** | 95+ | 95 |
| Royal Palm | 19 | 19 | 14 | 14 | 4 | 10 | 4 | 5 | 88 | **89** | 97+ | 95 |
| Woodfield | 18 | 19 | 14 | 13 | 4 | 10 | 4 | 5 | 85 | **87** | 95+ | 93 |

Deficiencies that remain:

- **Heroes:** four of five are labelled stock photos. This is the largest gap.
- **Placement:** on a 360-390 px phone the listings start 1.3 to 1.6 screens down (photo, title,
  intro, three buttons).
- **Lotus:** no original builder floor plans; map has no lake lots.
- **Boca West:** village styles rely on the on-site brokerage; 6 villages lack their own search.
- **Broken Sound:** 5 villages lack their own search.
- **Royal Palm:** canal depths are not published; recorded amendments were not reviewed.
- **Woodfield:** equity-refund terms come from a 2024-25 club FAQ; 7 neighborhoods lack a search.

## B. External audit reconciliation

The brief's concerns, sorted by outcome.

**Confirmed and corrected**

| Finding | Correction |
|---|---|
| Woodfield permits directed to the county | Worse than reported: the page also said Woodfield was unincorporated. It is in the City of Boca Raton |
| Woodfield "sold out" Full Equity not prominent | Stated, dated December 2026, in golf, membership and FAQ |
| Royal Palm inlet bridge (23 ft) missing | Added with all four bridges, datum and order; bridges added to the map |
| Royal Palm "gated" wording | Now "limited-access", with staffed entry gates and patrol |
| Royal Palm association process out of date | Current (June 2026) applications cited; orientation requirement added |
| Royal Palm flood wording understated AE | Says many lots have some AE on the parcel (about 39% in our overlay) |
| Royal Palm "homesites" promised, land not returned | Intro corrected; vacant-homesite search added |
| Listings pushed down by quick facts and jump links | Moved below the listings on all five |
| Brokerage name not beside contact details | Added under the phone number |
| Lotus leasing and pet rules vague | Recorded rules now stated |
| Broken Sound tenant, resignation and category privileges loose | Rewritten from the club's General Rules |

**Not substantiated, with evidence**

| Finding | Evidence |
|---|---|
| Boca West "38 villages" wrong against 55/56 | The master association's directory names 38; its representative list counts 56 associations and all map to the 38 (`batch-2/round2-boca-west-broken-sound.md`). The page now explains both numbers |
| Old Course "since 2007" should read 2007-2023 | The club lists a 2025 event; 2026 was held and March 2027 is announced |
| Lotus association counts and jurisdiction | 804 reproduced across eight plats; unincorporated confirmed |
| Active/sold search links unreliable (Broken Sound) | Both open: 20 active, 287 sold |

**Already correct:** mandatory membership (Boca West, Broken Sound, Woodfield), Royal Palm
invitation-only club, Woodfield separated from Hunt Club and Carriage Homes, no price floor in any
community search, no fee figures, no school names or ratings.

**Confirmed but unresolved:** stock heroes; villages without their own search.

**Requires owner documentation:** Lotus floor plans; current Boca West membership categories;
current Woodfield equity-refund terms.

**Requires manual verification:** Royal Palm gate hardware and who holds the right of first
refusal; whether older Woodfield permits sit with the county (annexation date not found).

## C. IDX validation (2026-12-12, live feed)

Each MLS alias was queried alone, then every returned home was matched by address to county parcels
and by map coordinates to the community outline.

| Page | Active (full search) | Sold (full search) | Homes checked | Outside community | Notes |
|---|---|---|---|---|---|
| Lotus | 10 | 126 | 138 | 0 | One Plat Six home is mislabeled "Lotus Palm" by the MLS; the parcel is Lotus |
| Boca West | 23 (16 condo, 5 townhouse, 2 house) | 581 | 233 | 0 | |
| Broken Sound | 20 (15 house, 4 townhouse, 1 condo) | 287 | 197 | 0 | One Banyans listing has wrong MLS coordinates; parcel confirms it |
| Royal Palm | 27 homes, 1 lot | 126 | 125 | 0 | Land only returns through the homesite search |
| Woodfield | 27 | 172 | 162 | 0 | No Hunt Club or Carriage Homes parcel or label |

"Homes checked" is capped by the feed: at most 80 sold rows were read per alias, so older sales in
the busiest aliases were not examined one by one. All 23 Broken Sound village searches return sales
(many have no active listing today). Lotus Palm and Lotus Edge parcels: none.

States: with the feed blocked, all five pages say listings are unavailable, show no count and link
to the full search. A genuine zero-result state was not triggered in the browser (every community
has inventory today). No page substitutes city inventory. An active and a sold listing link opened
the intended homes.

## D. Factual corrections

| Page | Previous wording | Replacement | Source |
|---|---|---|---|
| Woodfield | "No. It has a Boca Raton mailing address in unincorporated Palm Beach County." | "Yes. The county property appraiser lists Woodfield parcels in the City of Boca Raton..." | pbcpao.gov; county city boundary |
| Woodfield | "Confirm permits ... with Palm Beach County." | Check with the City for the address; ask about pre-annexation work | myboca.us/2269, /1570 |
| Woodfield | "Broken Sound, inside city limits, ..." | "Broken Sound offers more home types..." | same |
| Woodfield | "The club has run a waiting list for full golf." | Full Equity listed as sold out, December 2026 | woodfield.org/membership |
| Woodfield | "Some sellers hold a transferable golf membership that can let a buyer skip..." | Club's Transferability wording; confirm with Membership Office | woodfield.org/membership |
| Woodfield | "...a golf member can wait to resign." | 2024-25 FAQ: partial return; Full member may wait on a list while dues continue | club FAQ FY24-25 |
| Woodfield | Hunt Club "About 320"; Devon Place "1988 to 2018" | "About 325"; "1988 to 2026" | county parcels |
| Royal Palm | "is a gated neighborhood" | "is a limited-access neighborhood ... with staffed entry gates and ... security patrol" | rpia.net |
| Royal Palm | "north through Camino Real (9 feet closed) to Boca Raton Inlet, or south through Hillsboro Boulevard..." | Four bridges with clearances, including the 23 ft A1A inlet bridge | NOAA Coast Pilot 4, ch. 10 and 12 |
| Royal Palm | "Buyers and tenants apply to the association first." | Signed contract, mandatory orientation, no estoppel or lease approval until done | RPIA June 2026 applications |
| Royal Palm | "most lots in zone X and some in AE" | "most lot area is in zone X, but many lots have some AE on the parcel" | FEMA NFHL overlay (our estimate) |
| Royal Palm | "Homes and homesites currently listed" | "Homes currently listed... Vacant homesites are not in this list" | live feed |
| Boca West | "38 named villages and 56 residential associations, because several villages are split" | Adds what each number counts and the club's 55 | bocawestmaster.com; bocawestcc.org |
| Boca West | Bridgewood 368, Lakewood Midrise 350, Courtside 47, Plantation Colony 119 | 371, 354, 48, 120 (units, not combined parcels) | master directory; county legal descriptions |
| Boca West | "Arnold Palmer with Ed Seay"; "Tom Fazio, 1997" | "Arnold Palmer"; Jim Fazio only | bocawestcc.org |
| Boca West | Social base, 75-mile rule, leasing, resale stated as fact | Attributed or turned into questions to ask | sources were undated or on brokerage hosts |
| Broken Sound | Laurel Pointe "Townhome or villa" | "Single-family" | club community map |
| Broken Sound | Appeals-court reference and link | Removed; ask the club for current Bylaws | |
| Broken Sound | "Membership ends with the sale..." | No resignation while owning; returns to the club on sale | club General Rules and Bylaws |
| Broken Sound | "A tenant may use the membership with club approval, within limits..." | Up to 12 months, once per tenant; owner loses use | club General Rules, Art. XI |
| Broken Sound | Sports and golf category summary | Sports includes limited Club Course play; New Course adds summer Old Course play | General Rules s.10.04 |
| Lotus | Edge clubhouse "marketed at 39,000 sq ft" | Opened 2026; builder states 39,000 total | builder announcement |
| Lotus | "lawn maintenance ... Ask what landscaping the budget covers." | Lists what is covered and what the owner pays | recorded declaration |
| Lotus | "Ask for the current minimum lease term..." | 7-month minimum, one lease per 12 months, whole home; barred breeds | recorded rules |

## E. Technical verification

| Check | Result |
|---|---|
| `npm run build` | Pass |
| `npm test` | 644 of 646. The two failures existed before this branch (article extractor on CRLF checkouts; Panther National inquiry topics) |
| TypeScript | Two existing `RouteContext` errors in untouched API routes |
| ESLint, changed files | Clean |
| `audit:links` / `audit:listings` | Pass / 117 pages compliant |
| Browser, 360, 390, 768, 1440 px (headless Edge, local production build) | No sideways scroll, script errors, broken images, missing alt or broken internal links |
| Keyboard | First 12 tab stops on each page show a focus style (not a full accessibility audit) |
| Directory filter | Boca West, Broken Sound and Woodfield filter and restore |
| Maps | Render with zoom controls; village, gate and bridge points draw |
| Inquiry buttons | Each preselects its topic |
| Form | Empty submit blocked. A test submit was intercepted before reaching the server: payload carried page name, topic, page URL, placement and attribution |
| Lead delivery to Follow Up Boss | **NOT TESTED** |
| Analytics | Tag requested on each page (blocked during testing). Event delivery **NOT TESTED** |
| Ylopo registration and saved searches | **NOT TESTED** |
| SEO | Unique titles and descriptions, one H1, no skipped heading levels, self canonicals, OG images, Breadcrumb/WebPage/FAQ JSON-LD, all five in the sitemap, no noindex |
| Fair Housing and claims wording | Scan found no safety, demographic, school-ranking, "before Zillow" or response-time claims |
| Speed, lab only (unthrottled, local) | LCP 0.2 to 3.0 s, CLS 0. **No Lighthouse run and no field data** |

Screenshots: `Claude outputs/boca-batch2-sweep/` in the main site folder (desktop listings and
sold, maps, phone hero, listings and form, search results).

## F. Owner actions

Photos (your own; none was downloaded or generated):

| Community | Needed |
|---|---|
| Lotus | Entrance sign, streetscape, a Fiji and a Bali exterior, lakefront, clubhouse |
| Boca West | Hero, entrance, a village streetscape, courses, clubhouse (with the club's permission) |
| Broken Sound | Hero, entrance, village streetscape, both courses, clubhouse |
| Royal Palm | Waterfront home from a public viewpoint, a street, entrance, Camino Real bridge |
| Woodfield | Hero, entrance, neighborhood streetscape, clubhouse and fairway |

Documents:

1. GL Homes brochures for the Fiji and Bali models. Only three Sumatra plan sheets were found, held
   for copyright, so written permission is needed for those too.
2. Current Boca West membership package and current Woodfield equity-refund terms.

Decision: the site-wide "Search Homes" link in the header and footer (also home, buy, team and
communities pages) still starts at $400,000. No community listing search has a floor. Removing it is
a one-line change in each place.

## Method

- **Plats and counts:** county parcel layer by plat name; dwelling classes only; common area, golf
  and vacant rows excluded; combined units noted where the legal description covers two.
- **Boundaries:** outlines drawn from those parcels (`src/lib/localGuides/*Geometry.ts`).
- **Villages:** club or association directory names, reconciled to plats.
- **MLS aliases:** spellings observed in the feed, pinned to Boca Raton, verified as in section C.
- **Membership:** club pages and rules first; dated where status can change; no fees.
- **Flood:** city parcels overlaid on FEMA NFHL zones, a sampled estimate, not a determination.

## G. Deployment

Not deployed at the time of writing. After the merge: reopen the five live URLs and record the pull
request number, merge commit and checks here.
