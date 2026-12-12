# Community page upgrade, batch 1 of 6 (2026-12-12)

Branch `feat/community-batch-1`. Nothing is live until it is merged. CondoWPB.com was not modified.

## Grades

Grades are self-assessed against the brief's rubric. Four pages land between 92 and 95; only Prado reaches the 95 target, because Sea Oats has no community photo, El Cid’s is not certainly of El Cid and no Lighthouse run was made.

| Page | Before | Accuracy /20 | IDX /20 | Placement /15 | Buyer /15 | Hero /10 | SEO /10 | Map /5 | Mobile /5 | After |
|---|---|---|---|---|---|---|---|---|---|---|
| The Prado | 35 | 19 | 20 | 15 | 14 | 9 | 9 | 5 | 4 | **95** |
| Bay Colony | 58 | 19 | 20 | 15 | 14 | 9 | 9 | 4 | 4 | **94** |
| Sea Oats | 25 | 19 | 20 | 15 | 14 | 7 | 9 | 4 | 4 | **92** |
| El Cid | 48 | 19 | 19 | 15 | 14 | 8 | 9 | 5 | 4 | **93** |
| River Road | 30 | - | - | - | - | - | - | - | - | **Not complete** |

Backlog: 27 to 23 (target 22; River Road is still open).

Source links and the access date for each page are in `src/lib/localGuides/<page>.ts` (`sources`, `reviewedLabel`). All were retrieved December 2026.

## The Prado: /communities/prado

- **Identity:** Prado at Pennock Preserve. Jupiter mailing address, unincorporated Martin County. Separate from The Prado condominium in West Palm Beach (linked to CondoWPB).
- **Corrected:** city, county, breadcrumbs and parent page (moved from West Palm Beach to Jupiter); resort pool, clubhouse and fitness claims removed (there are none); unsupported agent quote and price ranges removed.
- **Photos:** John Oliver's January 2019 model-home photos (`public/images/prado/SOURCES.md`).
- **Active and sold scope:** community "Prado" and subdivisions "Prado", "Pennock Preserve (Aka Prado)", "Pennock Preserve (Aka Pra", city Jupiter, houses.
- **Evidence:** 2026-12-12, 4 active and 17 sold, all on Pennock Preserve streets.

## Sea Oats: /communities/sea-oats

- **Identity:** Sea Oats, Juno Beach: 214 condos and villas in Condominium I and Condo Two, with a property owners' association.
- **Corrected:** canal-front, private dock and gated claims removed.
- **Hero:** John Oliver's Juno Beach photo, captioned as not Sea Oats.
- **Active and sold scope:** community "Sea Oats" and subdivision "Sea Oats Of Juno Beach Condo", Juno Beach, no price floor or property-type filter.
- **Evidence:** 1 active and 36 sold, all on Sea Oats Drive.
- **Open:** an original Sea Oats photograph.

## Bay Colony: /communities/bay-colony

- **Identity:** 172 condos across Bay Colony (36), North Bay Colony (17) and Juno Bay Colony (119), with a comparison table. The 19 marina slips are separately owned parcels.
- **Corrected:** no implication that every unit has a slip; price ranges removed.
- **Hero and gallery:** repo building and marina photos, matched to John Oliver's 2019 originals (`public/images/bay-colony/SOURCES.md`).
- **Active and sold scope:** community "Bay Colony" and subdivisions "Bay Colony", "Bay Colony Condo", "North Bay Colony Condo", "Juno Bay Colony Condo", Juno Beach.
- **Evidence:** 9 active and 25 sold, all on Bay Colony drives. The widget shows 6 cards at a time.

## El Cid: /communities/el-cid

- **Identity:** El Cid Historic District, West Palm Beach, with local and National Register designation explained and no claim that every property carries the same rules.
- **Corrected:** generic copy and unsupported agent quote removed.
- **Hero:** John Oliver's December 2020 photo, captioned as West Palm Beach because it is El Cid or Flamingo Park (`public/images/el-cid/SOURCES.md`).
- **Active and sold scope:** neighborhood "El Cid" and five subdivision names, West Palm Beach, houses. Sold rows are also limited to the city's district boundary.
- **Evidence:** 4 active, none outside the district; 33 sold, one outside (291 Austin Lane), now excluded. The active widget cannot be geofenced.
## River Road: /communities/river-road

- **Finding:** no subdivision by this name in the Palm Beach or Martin County layers, and the MLS search returns nothing. The record arrived in bulk commit `508fa45` with no source. Look-alikes: River Rd (Pennock Point area), River Rd N/S/W in Jupiter River Park, Loxahatchee River Road.
- **Done now (reversible):** unsupported claims removed, replaced by a short address-inquiry page, set to noindex and taken out of the sitemap. The URL still works.
- **Recommended:** permanent redirect to `/communities/jupiter` and removal of the record. Not done without approval. Traffic was not reviewed.

## Checks

- `npm test`: 618 of 620 pass. The two failures (article body extractor, Panther National inquiry topics) are in files this branch does not change.
- `npm run build`: passes.
- On the production build: listing-placement audit compliant (110 pages), schools audit 133/133, 37 internal links from the five pages return 200.
- `npm run audit:links`: clean.
- Lint: new components are clean; the community route has six older unescaped-quote errors.
- Browser: desktop listing and sold cards seen on the four guides on the dev server before merging main. At 375px on the production build, no sideways scroll and listings reached within 2.3 screens.
- Not tested: lead form submissions (no test leads created), Lighthouse, the live site. Google map images inside the Ylopo cards failed to load on localhost; check them after deploy.

## Noticed, not changed

- `src/lib/paddle/communities.ts` says Bay Colony has 215 units and a 32-boat marina; county records show 172 homes and 19 slip parcels.
- `src/lib/articles.ts` has El Cid statements that conflict with each other and with city records (parcel count, median year, "seawall or dock").
- `src/lib/paddle/launches.ts` calls Loxahatchee River Road private and gated; the county road layer shows it county-maintained.
