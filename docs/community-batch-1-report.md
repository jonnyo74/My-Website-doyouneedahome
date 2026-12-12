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

## Final QA: December 12, 2026 (branch fix/batch1-final-qa, live after merge)

### Corrections made
- **Prado:** the page now offers the Martin County market report. Bridgewater added as a comparison with a link to its recent MLS sales (it has no page here and had no active listings that day).
- **Sea Oats:** leasing rule restated from the recorded amendment (OR Book 35741, page 1660, recorded May 13, 2025), with exemptions and the existing-lease rule. The association's rules booklet says May 19; the page states both.
- **Bay Colony:** milestone inspection and reserve study wording now gives the statutory timing (Florida Statutes 2026, 553.899 and 718.112).
- **El Cid:** added pioneer and pineapple history, architects and seven documented houses, Mizner Industries, Dade County pine and pecky cypress, a Norton section and links to the Historic West Palm Beach page. No house is attributed to Mizner.
- **El Cid listings:** five active homes inside the district were missing from the page. Added Lafayette Park, Pershing Park Lake Add, Aravale and Almeria to the search, with a district-line filter on the active cards.

### Verified, no change needed
- "Pennock Preserve (Aka Pra" is in the provider's own location list. It matched no listing.
- The live directory and Juno Beach page describe Sea Oats as lake-side condos and villas; no gate, canal or dock claim.
- Sea Oats results cover both associations (sold: 10 Condo I, 16 Condo Two apartments, 10 villas).
- Bay Colony counts (36 + 17 + 119 = 172) and address ranges match the county records. A condo type filter changes nothing today, so none was added. No slip-only parcel appears in results.
- River Road: 308 to /communities/jupiter is live; no River Road entry remains in the directory, city page or sitemap.

### Differences between MLS search and the El Cid district line
- A home filed as "Census County Division" (230 Pershing Way that day) cannot be searched by name.
- Sunshine Park is mostly outside the district and is not searched.
- The full-search link cannot apply the district line.

### Tests performed
- npm test: 634 of 636. The two failures are older and in files this work does not touch.
- Type check, build, link audit, listing-placement audit and schools audit passed.
- Local preview at 1280 and 390 px: active and sold cards rendered; maps checked on Prado and El Cid by eye, Sea Oats and Bay Colony by marker count.
- One lead form per page submitted locally with no CRM key: all four returned success and nothing reached Follow Up Boss.
- Live pages at phone width: hero crops checked; largest paint 1.1 to 2.2 seconds (one unthrottled load each).

### Not tested
Lighthouse, Ylopo registration, delivery into Follow Up Boss, Search Console and backlink data (no access).

### Still open
- Sea Oats and El Cid district photography (docs/community-batch-1-photo-shot-list.md).
- DBPR lists 133 Juno Bay units against 119 county parcels.
