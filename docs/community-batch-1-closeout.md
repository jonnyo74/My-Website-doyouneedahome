# Batch 1 closeout report (2026-12-12)

Branch `fix/batch1-closeout`. The corrections below go live when it is merged. CondoWPB.com was not modified. Batch 2 was not started.

## Grades

| Community | Original | Final | Facts 20 | IDX 20 | Placement 15 | Utility 15 | Hero 10 | SEO 10 | Map 5 | Mobile 5 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| The Prado | 35 | **95** | 19 | 20 | 15 | 14 | 9 | 9 | 5 | 4 |
| Sea Oats | 25 | **92** | 19 | 20 | 15 | 14 | 7 | 9 | 4 | 4 |
| Bay Colony | 58 | **95** | 20 | 20 | 15 | 14 | 9 | 9 | 4 | 4 |
| El Cid | 48 | **94** | 19 | 20 | 15 | 14 | 8 | 9 | 5 | 4 |

Sea Oats and El Cid are below the 95 target. Both are held back mainly by the hero: neither is a confirmed photo of the community. Mobile is held at 4 everywhere because Lighthouse was not run.

## Factual corrections

- **Dade County pine** was described as longleaf pine. It is South Florida slash pine, *Pinus elliottii* var. *densa* (https://research.fs.usda.gov/feis/species-reviews/pinell). Corrected in El Cid, the Historic West Palm Beach materials glossary, the historic research file and the historic playbook. A repository search found no other wrong description; blog articles and FAQs do not mention it. The building-use statement rests on a single local marker page (Key West marker 520).
- **Bay Colony:** inspection and reserve-study wording now turns on habitable stories, which were not verified building by building (Florida Statutes 553.899 and 718.112, 2026).
- **Sea Oats:** no remaining canal, private-dock or ocean-access claim anywhere in the repository. The two-year leasing rule was checked earlier against the property owners' association amendment (recorded May 13, 2025; the rules booklet says May 19). The two condominium declarations were not reviewed, and the page says condominium rules apply on top.
- **Prado:** `Pennock Preserve (Aka Pra` is a real value cut off by the MLS field length, and is kept with a comment in the code.

## IDX definitions and results

Feed queried 2026-12-12. Counts change daily.

| Page | Scope | Type filter | Active | Sold in feed | Cards rendered |
|---|---|---|---:|---:|---|
| Prado | community/subdivision Prado and the two Pennock Preserve spellings, Jupiter | house | 4 | 17 | 4 active, 6 sold |
| Sea Oats | community Sea Oats, subdivision Sea Oats Of Juno Beach Condo, Juno Beach | none | 1 | 36 | 1 active, 6 sold |
| Bay Colony | Bay Colony, North and Juno Bay Colony names, Juno Beach | none | 8 | 25 | 6 active, 6 sold |
| El Cid | El Cid and in-district plat names, West Palm Beach, cut to the district line | house | 10 | 40 inside line | 6 active, 6 sold |

- The house filter drops nothing at Prado. Sea Oats sold rows include Condominium I, Condo Two apartments and villas; the one active home is in Condo Two.
- Bay Colony: a condo filter returns the same 8 and 25 rows as no filter, so none was added. No slip-only parcel appears; addresses containing "Slip" are homes sold with a slip.
- El Cid: added `Sunshine Park` (one in-district sale was missing) and `Census County Division` (230 Pershing Way, active, was missing). Rows outside the district line are hidden. The three rows the house filter excluded are Magnolia Court addresses outside the district.
- El Cid limitation: matching is by MLS name, then the district line. A home filed under a name not searched can be missed, and "View All" cannot apply the line.
- "View All" opened the scoped search (checked on Sea Oats); a listing card opened the matching property. No page has price-range links. Saved searches and listing alerts live on the Ylopo site and were not tested.

## River Road: Retired, invalid community

- The redirect to Jupiter was removed. It is not an equivalent page, so the URL returns 404 (verified on a local production build).
- Not in the registry, routes, directory, Jupiter page or sitemap. No internal links remain. The old audit appendix row is marked retired.
- Until this branch is merged, production still returns 308 to Jupiter.
- No Search Console or backlink data was available.

## Testing

| Check | Source | Local production build | Live site |
|---|---|---|---|
| Listings directly after hero, sold further down | yes | desktop 1280 and phone 390 | earlier today |
| Cards, no horizontal overflow, anchors clear of the header | | yes | |
| Titles, descriptions, canonicals, OG images, one H1, no skipped heading levels, alt text, breadcrumb/page/FAQ data, sitemap | | yes | |
| Hero images at three sizes | | yes | |
| Maps render | | yes (markers or boundary present) | |
| Layout shift | | 0 measured | |
| Contact forms | | not re-run: unchanged since this morning's local test with no CRM key | not submitted |

- Build and type check pass. Lint on changed files is clean. Tests 637 of 639; the two failures existed before this work ("the extractor finds article bodies", Panther National inquiry topics).
- `audit:listings` compliant (116 pages), `audit:links` clean, `audit:schools` 134 of 134 (run before the district guides were merged in).
- 78 external and internal links checked. Palm Beach Schools answers 403 to automated checks. The city-code link on El Cid (westpalmbeach.elaws.us) returned 503 "service unavailable"; it was left in place.
- **Not verified:** Lighthouse or page speed scores, Ylopo registration, delivery of a lead into Follow Up Boss, listing alerts, analytics events, Search Console, backlinks, production rendering of this branch.

## Photography

Shot lists updated in `docs/community-batch-1-photo-shot-list.md` and the DYNAH Photography Project. Not a blocker.

## Standards

`AGENTS.md` now records the community content standards and the pine rule; `docs/historic-neighborhood-playbook.md` records the pine rule.

## Inventory

- Original backlog: **22** remaining.
- Original baseline after retirement: **110**. Community pages live: **116** (110, plus the Historic West Palm Beach hub and five district guides).
- Historic expansion, separate: hub and five district guides (Flamingo Park, Grandview Heights, Old Northwood, Prospect Park / Southland Park, Mango Promenade) live, merged in PRs #252 and #253 during this closeout. They are merged into this branch and were not audited.

## Open items

- Production check after merge (River Road 404, corrected copy, El Cid cards).
- The Juno Beach city page links "Town of Juno Beach" to jupiter.fl.us. Outside Batch 1, not changed.
- The newly merged district guides contain no wrong pine description.
