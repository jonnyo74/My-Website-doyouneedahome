# Community batch 3: premium community rebuilds (2026-12-12)

Branch `feat/community-batch-3`, cut from `main` at `e545b46`. **Live 2026-12-14: PR #268, merge commit `cc63f2b`.**

All five pages moved from the generic template to `LocalGuideLanding` (`src/lib/localGuides/`). URLs are unchanged.
Research notes, with a source and tag for every figure, are in `docs/batch-3/`.

| Page | URL | Guide file |
|---|---|---|
| Jupiter Island | `/communities/jupiter-island` | `jupiterIsland.ts` |
| Jupiter Yacht Club | `/communities/jupiter-yacht-club` | `jupiterYachtClub.ts`, `jupiterYachtClubBuildings.ts` |
| Delaire Country Club | `/communities/delaire-country-club` | `delaire.ts` |
| Seven Bridges | `/communities/seven-bridges` | `sevenBridges.ts`, `sevenBridgesModels.ts` |
| Seagate | `/communities/seagate` | `seagate.ts` |

## A. Grades

Rubric: accuracy 20, listings 20, placement and conversion 15, usefulness 15, hero and visuals 10, SEO 10,
maps and tools 5, mobile and speed 5. "Before" is estimated from the 2026-12-12 tracker audit of the old pages.
**None of the five reaches its brief target.** The gaps are listed per page; scores were not stretched to meet targets.

| Page | Before | Acc. | IDX | Place/conv. | Useful | Hero | SEO | Maps | Mobile | **After** | Target |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Jupiter Island | 30 | 19 | 19 | 14 | 14 | 8 | 9 | 5 | 3 | **91** | 98+ |
| Jupiter Yacht Club | 48 | 19 | 19 | 14 | 14 | 8 | 9 | 5 | 3 | **91** | 98+ |
| Delaire Country Club | 28 | 18 | 19 | 14 | 13 | 4 | 9 | 5 | 3 | **85** | 95+ |
| Seven Bridges | 28 | 18 | 19 | 14 | 14 | 4 | 9 | 5 | 3 | **86** | 97+ |
| Seagate | 26 | 18 | 19 | 14 | 13 | 4 | 9 | 5 | 3 | **85** | 97+ |

What holds each one back:

- **All five, mobile and speed (3/5):** Lighthouse mobile performance is 42 to 44. The same server scores
  Lotus 49, El Cid 46 and the home page 52, so this is site-wide: Google Tag Manager, the Ylopo search script
  and the chat widget block the main thread for about 1.6 to 2.5 s. Fixing it is a site project, not part of this batch.
  Desktop is 88 to 94; layout shift is 0 everywhere.
- **All five, conversion (14/15):** the path is built and the payload verified, but delivery into Follow Up Boss is NOT TESTED.
- **All five, SEO (9/10):** BreadcrumbList, WebPage and FAQPage only; no Place or Residence schema. Google's Rich Results test was not run.
- **Jupiter Island:** the hero and gallery are John's own 2018 photos from the water. There are no street-level photos of the Town.
  Six older photos in the folder have no recorded location, so they are not used.
- **Jupiter Yacht Club:** the names Commodore (600) and Anchorage (700) come only from brokers; the county records one condominium for both.
  No association documents were read. There are no photos of the Admiral, 600 or 700 buildings, and no interiors.
- **Delaire, Seven Bridges, Seagate:** the hero is a labelled 2023 county aerial. No owned ground photos exist.
  - Delaire: membership terms beyond "required" (equity, transfer) are not published.
  - Seven Bridges: restaurant, gate staffing and lease rules are open questions.
  - Seagate: seawall code and bridge clearances are open questions.

## B. Sourced facts (at least five per page)

Government sources come first. Club, builder and press sources are named on the pages but not linked.

**Jupiter Island**
1. The Town incorporated in 1953 (Town of Jupiter Island, Beach Protection page).
2. Population was 804 at the 2020 Census; the BEBR estimate for April 2025 is 780 (UF BEBR, Florida Estimates of Population 2025).
3. Town Hall and the Building Department are at 2 Bridge Road, Hobe Sound 33455 (Town Building Department page).
4. Blowing Rocks Preserve and Hobe Sound Beach are inside the Town line; the refuge's mainland tract is not (Martin County GIS tax district and municipal layer).
5. The Bridge Road (SR 708) bascule bridge is at ICW Mile 995.9 with 21 ft closed clearance (NOAA Coast Pilot 4, chapter 12, December 2026 edition).
6. The beach district levies 0.9593 mills against a 10-mill cap (Town Beach Protection District page).
7. The only National Register listing found is a private Spanish Colonial Revival house of about 1927 on South Beach Road, architect recorded as unknown (NPS, NRIS 01001246).

**Jupiter Yacht Club**
1. 150 homes in five buildings: Pointe (340) 48, Mariner (400) 23 plus 5 commercial units, Admiral (500) 23, 600 building 22, 700 building 34 (Palm Beach County parcel layer).
2. The marina has 79 slip condominium parcels, sold separately from homes. The Town's Riverwalk page says 89; the county count is used and the conflict is shown (county parcels, Town of Jupiter).
3. The buildings were built 2002 to 2005, six floors of units each (county roll).
4. The Indiantown Road bridge (ICW Mile 1006.2) has 35 ft at center and opens on the hour and half hour (NOAA Coast Pilot; 33 CFR 117.261).
5. The US-1 bridge has about 38 ft closed (NOAA). FDOT's project page says up to 42 ft, and the page shows both (NOAA, FDOT).
6. Every building centroid is in Zone AE, base flood elevation 6 ft NAVD88, panel 12099C0187G effective 2024-12-20 (FEMA NFHL).
7. The master association was filed 1998-05-13, document N98000002718 (Florida Division of Corporations).

**Delaire Country Club**
1. 100% of the community outline is inside the City of Delray Beach; every parcel carries municipality code 12 (Palm Beach County municipal boundaries layer and parcel numbers).
2. Homes are ZIP 33445; the club is at 4645 White Cedar Lane (county situs addresses).
3. 326 residential lots (323 improved, 3 vacant), single-family only, in three plats (county parcels and plats).
4. Homes are zoned R-1-AA and the golf parcel OSR (Palm Beach County Property Appraiser).
5. The county records the golf course and first homes as built in 1979. Club sources say 1978 in places, and the conflict is shown on the page.
6. Flood panel 12099C0986G, effective 2024-12-20 (FEMA).

**Seven Bridges**
1. 701 single-family homes (county parcels).
2. Unincorporated Palm Beach County, zoned AGR-PUD inside the Agricultural Reserve; permits go to the county (Property Appraiser; Agricultural Reserve layer; county zoning staff report DOA-2022-00203).
3. Recorded as the Hyder AGR PUD plats 1 to 9 (county plats).
4. Location: between Lyons Road and State Road 7, about 1.1 miles south of Atlantic Avenue. Boca Bridges is to the south; The Bridges is across Lyons Road (county roads layer).
5. Clubhouse size: county building records show 26,858 plus 2,307 sq ft. GL Homes said 27,000 in 2014 and 30,000 in 2019; the page gives the range and the reason.
6. 429 of 701 homes are classed zero-lot-line, and 207 are one story (Property Appraiser).
7. Flood panel 12099C0965F, effective 2017-10-05 (FEMA).

**Seagate**
1. The neighborhood is the Seagate Sec A (PB 20/48), Sec B (PB 21/56) and Seagate Extension plats (county plats). It is not the hotel, the beach club, the golf club or the Seagate condominiums.
2. 155 parcels: 143 single-family, 5 townhouses, 7 vacant lots (county parcels).
3. 47 lots are on water: 33 on the Intracoastal and 14 on one canal (county parcels against the shoreline, GIS).
4. 150 of 155 parcels are mainly Zone AE (base flood elevation 7 or 8 ft NAVD88), panel 12099C0983G (FEMA).
5. It is not in a designated historic district; Marina and Nassau Street are the nearest (City of Delray Beach GIS).
6. The former Hamlet Country Club became the Seagate golf club in 2012. It is a separate club 3 miles west, and owning a Seagate home does not include membership (The Coastal Star, May 2012).

## C. IDX validation matrix (2026-12-12)

Every page uses the same scope for active cards, sold cards, View All and the Sold link, with no price floor.
The ZIP cross-check pulled every listing in the community's ZIP code from the same feed and tested it against the boundary.

| Page | Scope | Active shown | Out of scope / outside line | ZIP cross-check (active inside the line, caught by scope) | Sold kept / returned | Excluded on purpose |
|---|---|---|---|---|---|---|
| Jupiter Island | Bare city "Jupiter Island" plus 15 plat names under Hobe Sound, clipped to the Martin County Town polygon (buffered) | 19 | 0 / 0 | 33455: 158 rows; 19 inside, 19 caught | 49 / 49 | Beach Road condos in Tequesta and unincorporated Palm Beach County; mainland Hobe Sound (unit test) |
| Jupiter Yacht Club | Association and building names in Jupiter, condos only, inside the building envelope | 3 | 0 / 0 | 33477: 230 rows; 4 inside the envelope, 3 caught. The other is a Jupiter Bay condo across US-1, correctly excluded | 15 / 15 | Jupiter Bay (across US-1) |
| Delaire | Plat names (Del-Aire), inside the community outline | 3 | 0 / 0 | 33445: 293 rows; 3 inside, 3 caught | 52 / 52 | Pines of Delray ("Del Aire Ct"), Bocaire |
| Seven Bridges | Seven Bridges and Hyder AGR PUD plat names, Delray Beach; no position filter (two genuine sales have misplaced map pins) | 11, plus 1 Coming Soon not shown | 0 / n.a. | 33446: 461 rows; 11 inside the plat outline, 11 caught | 100 / 100 | The Bridges, Boca Bridges, Lotus, Lotus Palm, Lotus Edge |
| Seagate | Seagate plat names, inside the City neighborhood outline | 6 | 0 / 0 | 33483: 242 rows; 6 inside, 6 caught | 15 / 16 (1 Greensward Lane condo dropped) | Seagate Manor, Towers, Residences, Ledges, Yacht Club, hotel, Hamlet |

Zero-inventory state: the shared listings component marks `data-listing-state` as results, empty or error. Empty shows an alert sign-up rather than a citywide fallback.
All five had inventory on 2026-12-12, so the empty state was not seen live on these pages.

## D. Technical tests

| Check | Result |
|---|---|
| `npm run build` | Pass (final run listed in the PR description) |
| `tsc --noEmit` | Pass after the build generated route types |
| ESLint, changed files | Pass |
| `npm test` | 646 of 648 pass. The two failures were already on `main` (content-integrity CRLF extractor; Panther inquiry types) and touch no file in this batch |
| `localGuides.test.ts` | 15 of 15, including new tests for the Jupiter Island ring, the Yacht Club building data and photos, and blocked outbound pages |
| `audit:links` | Pass: no dead links, no redirects, no unreachable articles |
| `audit:listings` (local server) | 117 pages compliant |
| `audit:schools` (local server) | 140 of 140 pages have exactly one correct section |
| Title, meta, H1, canonical, Open Graph, alt text | All five: unique title (48 to 58 characters), description 150 to 164, one H1, canonical, og:image, 0 images without alt |
| Structured data | BreadcrumbList, WebPage and FAQPage parse on all five. Google Rich Results test NOT TESTED |
| Outbound links | Only government, school-board and news hosts are clickable. Club, builder and press-release URLs render as plain names (`lib/outbound.ts`) |
| Widths 360, 390, 768, 1440 | 20 of 20: no horizontal overflow, listings directly under the hero, live results loaded |
| Lighthouse mobile (perf / a11y / best practices / SEO) | JI 42/97/75/100, JYC 44/97/75/100, Delaire 44/97/75/100, Seven Bridges 43/97/75/100, Seagate 43/97/75/100 |
| Lighthouse desktop | JI 89/97/78/100, JYC 93/97/78/100, Delaire 92/97/78/100, Seven Bridges 94/97/74/100, Seagate 88/97/78/100 |
| Lighthouse notes | Best-practices deductions: localhost has no HTTPS; Vercel's analytics script 404s off Vercel; Ylopo's listing-card map thumbnails have the wrong aspect ratio. The accessibility deduction is grey text inside Ylopo cards |
| Lead form | Submission captured in the browser (never sent). Payload has topic, page name, consent version and attribution |
| Server validation | All 10 page-and-topic pairs pass the API's checks; a made-up topic is rejected (400) |
| CRM delivery into Follow Up Boss | **NOT TESTED** (no production submission; no FUB key in the test server) |
| GA4 events | `inquiry_cta_click`, `contact_form_submit`, `contact_form_success`, `generate_lead`, `lead_magnet_view`. Parameters are page, topic and placement only; no name, email or phone (phone is a yes/no flag) |
| Vercel preview | All five pages 200 with the new titles (commit `a642c73`) |
| Production URLs (2026-12-14) | All five return 200 with the new titles; at 390 px each has one H1, live listings load directly under the hero (state `results`), no horizontal overflow; canonical correct; sitemap lastmod 2026-12-12 |

## E. Screenshots

20 images, five pages at 360, 390, 768 and 1440 px, from the local production build with real viewport emulation:
`Claude outputs/batch-3-screenshots/<slug>-<width>.png` in the main site folder (not committed).

## F. Owner action list

1. **Photos:**
   - Jupiter Yacht Club: the Admiral (500), 600 and 700 buildings, interiors, the pool and amenities, and the Riverwalk side.
   - Delaire, Seven Bridges and Seagate: any ground photos. Their heroes are county aerials until then.
2. Confirm with the Yacht Club association that 600 is the Commodore and 700 the Anchorage.
3. Confirm the six older "Jupiter Intracoastal" photos in `public/images/jupiter-island/` are inside the Town line before they are used on the page.
4. Seagate: the City's seawall height rule and the bridge clearances on the way to the inlets.
5. Delaire: whether membership is equity today, and the transfer and resale terms (from club documents, no fee amounts).
6. Seven Bridges: lease rules, the restaurant's current name, and gate staffing.
7. Plat recording dates from the Clerk, for the history sections.
8. Sunbiz: confirm the Yacht Club associations are active, and that Seagate has no association.
9. Re-run the aerial heroes from the 2026 county imagery when that server is back (`scripts/build-batch3-aerials.mjs`).
10. Ask the Mariner association about rental and website rules.
11. **Broker or legal review:**
    - The Florida condominium law summary on the Yacht Club page (sections 718.112 and 553.899).
    - Flood, coastal-line and insurance statements on Jupiter Island and Seagate.
    - "Membership required" on Delaire.
    - Brokerage identification on these pages under Florida advertising rules.
12. Site-wide mobile speed (Tag Manager, Ylopo script, chat widget): a separate project.

No CRM contact was created, so there is nothing to delete in Follow Up Boss.

## G. Release

| Item | Value |
|---|---|
| Branch | `feat/community-batch-3` |
| PR | #268 (merged 2026-12-14; `main` was merged into the branch first, commit `378715b`, to resolve conflicts with PRs #265 and #266) |
| Vercel preview | `dpl_EJUiLC7XYWkYSpDw7WGHCRkZMEhg` (commit `a642c73`), READY; all five URLs 200 with the new titles, no club or builder links |
| Merge commit / deployment | `cc63f2b`; Vercel production deployment `dpl_AupTp9MafaUDGfWwTrFaWrgJCm5U`, READY, aliased to www.doyouneedahome.com |
| Inventory at build time (active / sold) | Jupiter Island 19 / 49; Jupiter Yacht Club 3 / 15; Delaire 3 / 52; Seven Bridges 11 / 100; Seagate 6 / 15 |

## Files

New:
- Guides: `src/lib/localGuides/{jupiterIsland,jupiterYachtClub,jupiterYachtClubBuildings,delaire,sevenBridges,sevenBridgesModels,seagate}.ts`
- `src/components/localGuide/GuideTracker.tsx`
- Scripts: `scripts/build-batch3-aerials.mjs`, `scripts/build-batch3-images.py`
- Images and `SOURCES.md` under `public/images/{jupiter-island,jupiter-yacht-club,delaire-country-club,seven-bridges,seagate}/`
- Research: `docs/batch-3/`

Changed:
- `communities.ts`: the five entries, Jupiter Island moved under Hobe Sound, refuge acreage.
- `localGuides/index.ts`, `localGuides/types.ts`, `LocalGuideLanding.tsx`, `GuideDirectory.tsx`, `AbacoaListings.tsx` (listing state attribute).
- `outbound.ts`: blocked press-release and archived builder pages.
- `schools.ts`: Jupiter Island is Martin only; the Yacht Club is Palm Beach only.
- `clubInquiry.ts`: generic condo-checklist placeholder.
- `localGuides.test.ts`, `COMMUNITY-AUDIT-TRACKER.md`.
