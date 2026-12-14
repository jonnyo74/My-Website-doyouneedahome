# Historic West Palm Beach quality pass: final report

Date: 2026-12-12. Merged as PR #265 and **checked on the live site 2026-12-14**. Unless a row says
"live", "Tested" means on a local production build (no CRM key).

I do not claim the 96 to 98 target. The code and copy problems that were confirmed are fixed, but
14 guides still use illustrative photos, and Lighthouse, live CRM routing and the live pages are untested.

## A. Page scorecard

The external audit supplied one overall score (82/100) and no per-page scores, so "previous" is not
available for individual pages. Scores are my judgement from the checks in this report.

| Page | New score | Changed | Remaining |
|---|---|---|---|
| Hub | 90 | Phone overflow fixed; 15-guide collection stated; portal promise and comparison removed; method link | Illustrative photography |
| El Cid | 93 | Listings now matched to the City line; house numbers removed from private homes | District-specific photo set |
| Flamingo Park | 90 | Layout, flood wording | Photo |
| Grandview Heights | 90 | Layout, flood wording | Photo |
| Old Northwood | 90 | Layout, caption grammar, flood wording | Photo |
| Prospect / Southland Park | 90 | Layout, DNL wording, flood and lot figures | Photo; traced noise lines |
| Mango Promenade | 89 | Layout, flood wording | Photo |
| Central Park | 89 | Layout, DNL wording, flood requirement wording | Photo |
| Belair | 86 | Flood requirement and source wording | Photo; history rests on one state marker |
| Sunshine Park | 87 | Layout, flood and source wording | Photo |
| Northwood Hills | 86 | "Inspection matters more than the flood map" replaced | Photo; part of history is association-sourced |
| Northboro Park | 89 | Layout, flood wording | Photo |
| Historic Northwest | 89 | Styx chronology corrected; landmark house number removed | Photo |
| Northwood Harbor | 82 | 2006 designation now attributed to the draft | Final City designation report not found |
| West Northwood | 82 | Source and flood wording | Photo; no written district history found |
| Vedado-Hillcrest | 89 | DNL wording, airport name, parcel method | Photo |
| West Palm Beach city page (separate) | 78 | Two price labels made citywide; El Cid description; portal promise removed | See "City page" below |

| Readiness | Status |
|---|---|
| Editorial | Ready for review, except Northwood Harbor's designation date |
| Technical | Ready to merge; live verification outstanding |
| Photography | Not ready: 14 guides and the hub are illustrative |

**City page, still open:** the shared community template keeps a $400,000 floor on every search link
(a standing site rule) and $600,000 on the "View All" button. I did not change it, because it affects
every community page. Older news items and the rest of the city copy were not reviewed.

## B. External audit reconciliation

The audit text itself was not supplied, only the brief, so this covers the findings the brief names.

**Confirmed and corrected:** El Cid "View All" searched neighboring areas; house numbers in the El Cid
table; "before Zillow / before the portals" promises; "guides still being added"; unsupported comparison
with other Florida cities; "lenders require flood insurance" (Belair and Central Park); "inspection
matters more than the flood map"; numbered address for the Mickens House; source disclaimer citing
National Register nominations on districts without one; club-affiliation disclaimer on historic pages;
Old Northwood caption grammar; phone-width overflow on the hub (found here, not in the brief).

**Confirmed but unresolved:** illustrative photography; Northwood Harbor relies on a 2007 draft.

**Already correct:** Vedado URL; Dade County pine wording; schools shown as links only.

**Not substantiated:** 323 vs 324 parcels in Prospect Park is not an error (324 parcels, one with no
year built). The hub does not claim to have verified MLS architectural descriptions.

**Requires manual verification:** Northwood Harbor designation year and final ordinance; broker or legal
review of brokerage identification and team-name prominence (rules 61J2-10.025 and 10.026).

## C. Listings validation

All 15 guides use one method: single-family listings whose map position is inside the City polygon, up to
12 recent sales, "View All" goes to the hub's listings (no name-based search), and an empty district shows
an alert, recent sales if any, and three nearby guides. A failed feed says so.

Feed read 2026-12-12: 80 active, 132 sales.

| District | Active | Sales |
|---|---|---|
| Grandview Heights | 4 | 12 |
| Northwood Harbor | 7 | 12 |
| Belair | 5 | 8 |
| Central Park | 3 | 4 |
| Historic Northwest | 5 | 5 |
| Northboro Park | 5 | 6 |
| Old Northwood | 8 | 12 |
| West Northwood | 1 | 0 |
| Northwood Hills | 7 | 12 |
| Prospect / Southland Park | 14 | 12 |
| Flamingo Park | 7 | 12 |
| El Cid | 10 | 12 |
| Mango Promenade | 2 | 10 |
| Vedado-Hillcrest | 0 (empty state seen) | 4 |
| Sunshine Park | 2 | 11 |

**Independent check against county parcels by street address:** active listings, 79 of 80 inside the
claimed district (one of them, 818 8th Street, confirmed by hand because the feed doubles "Street").
524 55th Street has no matching county address and is unverified. Sales: all 132 are inside the claimed district (125 matched automatically; the other 7 had address formats the county writes differently and were looked up by hand).

District polygons overlap only by slivers (about 6 and 85 square metres).

**Limits:** depends on the MLS map position; homes with a wrong or missing position, or a withheld street
number, are left out; only single-family homes.

## D. Fact checks

| # | Claim | Source and method | Status |
|---|---|---|---|
| 1 | 19 City districts, 15 residential | City GIS HistoricDistrict layer, 20 records less the individual-sites record | Verified; City web pages say 18 and 17 |
| 2 | Single-family parcel counts, 15 districts | Florida cadastral layer, centroid in polygon, recomputed | Match the pages |
| 3 | Median year built, 12 guides that state it | Same | Match; Belair's median falls between two years |
| 4 | Median lot sizes | Same | Match; Prospect corrected to about 8,050 sq ft |
| 5 | Flood zone counts | FEMA NFHL layer 28 at parcel centroids | Match |
| 6 | Prospect: about 200 of 324 inside DNL 60 | Stored traced line, recomputed: 197 | Verified, approximate |
| 7 | Vedado: about 100 of 137 | Recomputed: 102 | Verified, approximate |
| 8 | Central Park: northern edge only | Recomputed: 1 centroid, 6 with any corner | Verified |
| 9 | No district parcel inside DNL 65 | Recomputed | Verified |
| 10 | Noise source is slide 12, 2024 DNL contours | CCAN presentation, April 23, 2026 | Verified; model version not stated |
| 11 | DNL: 10 dB added 10 p.m. to 7 a.m. | 14 CFR 150.7 | Verified |
| 12 | FAA treats below DNL 65 as compatible | 14 CFR 150, Appendix A; deck slide 13 | Verified |
| 13 | Airport renamed July 9, 2026 | flydjt.org name-change FAQ | Verified |
| 14 | Flood insurance required in A and V zones for federally backed or regulated loans | 42 U.S.C. 4012a; floodsmart.gov | Verified |
| 15 | Citizens phases in flood cover for wind policies | citizensfla.com/flood | Verified |
| 16 | Dade County pine is slash pine, var. densa | UF/IFAS ST463 p.4; USDA FEIS | Verified |
| 17 | Bradleys bought Styx land 1910; remaining residents told to leave 1912 | Historical Society of Palm Beach County; Preservation Foundation | Corrected |
| 18 | Mickens House is not a museum; owned by the City's CRA | 2023 draft booklet | Verified from a draft; number removed |
| 19 | City name for Vedado is Vedado-Hillcrest | City GIS | Verified |
| 20 | Brokerage name must sit beside contact information | Fla. Admin. Code 61J2-10.025(3)(a) | Applied to guides, hub and agent cards |
| 21 | No National Register listing claimed for Belair, Northwood Harbor, West Northwood | No NPS record found | Pages claim local designation only |
| 22 | Northwood Harbor designated 2006 | 2007 City draft only | Not confirmed; attributed to the draft |

## E. PBI noise

See `pbi-noise.md`: source, georeferencing, WGS 84 geometry, 40 m tracing error, parcel method, recount
and the outline of a future analyzer (not built). Not survey-grade, and not a measurement at any home.

## F. Technical results

| Check | Result |
|---|---|
| Production build | Passed |
| Type check | Passed |
| Lint (changed folders) | Passed |
| `npm test` | 645 of 647; the 2 failures (Panther National inquiry topics, article extractor) are also on main |
| Listing placement audit | Passed, 117 pages |
| Internal link audit | Passed |
| Titles, descriptions, one H1, canonical, sitemap, JSON-LD parse, image alt, heading order | Passed on the 16 pages, city page and method page |
| Widths 360, 390, 768, 1440 | No horizontal overflow after the hub fix |
| Listings position on phones | Directly after the compact hero on every guide (about 700 to 860 px down) |
| External source links | 33 of 39 returned 200; City (wpb.org), airport noise page and yumpu block automated checks, not opened by hand |
| Lead form | Validation, success message, district attribution and double-click protection passed with the send intercepted in the browser. **Server route and Follow Up Boss: not tested** |
| GA4 events | Listings view, listing click, show all, sold view, form submit, success and `generate_lead` captured in the page, with no personal data. Empty-inventory view and feed-error view: not captured. **Delivery to GA4: not tested** |
| Lighthouse, field performance | Not tested. One lab reading of layout shift on the hub: 0 |
| Keyboard, focus, screen reader, touch targets | Not tested. A few links and controls are under 24 px tall |
| Structured data rich-result validator | Not tested |
| Live: 16 pages, city page, method page | All return 200 with one H1, canonical and valid JSON-LD; method page in the sitemap and linked from the hub and guides |
| Live: listings feed | 80 active, 132 sales on 2026-12-14 |
| Live: widths 360, 390, 768, 1440 (hub, El Cid, Vedado, Prospect) | No horizontal overflow |
| Live: GA4 events queued in the page | Listings view and empty-inventory view captured; receipt in GA4 not checked |

## G. Photography

None of the West Palm photos with location data was taken inside a district; photos without location data
could not be placed. Shot list: `photo-list.md`.

## H. Repository changes

- Guides: `src/lib/localGuides/` (15 guides and shared file); `elCidBoundary.ts` deleted.
- Components: `LocalGuideLanding`, `HistoricWpbLanding`, `HistoricListings`, `ReviewedBy` (shared with club pages: agent cards now name the brokerage).
- New: `/historic-research-methodology`, `src/lib/historicWpb/nearby.ts`.
- Shared pages: community template (portal promise), West Palm Beach entry, sitemap.
- Docs: playbook renamed to `historic-community-development-playbook.md`; `AGENTS.md` and `CLAUDE.md` references updated; noise record, photo list, audit tracker.

**Your tasks:** send one test lead with a test contact if you want the CRM
path verified; register `district` and `page_name` as GA4 custom dimensions; get broker review of brokerage
identification; ask the City for Northwood Harbor's adopted ordinance; shoot the photo list.
