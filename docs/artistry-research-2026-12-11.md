# Artistry (Palm Beach Gardens): private research record

Internal. Nothing here is shown on the public page. Public copy lives in
`src/lib/artistry.ts`; listing scope in `src/lib/artistryScope.ts`.

## Starting state (2026-12-11)

- There was **no Artistry page**. `/new-communities/artistry-real-estate` was a 308 to
  `/communities/palm-beach-gardens` (next.config.ts). The new page lives at
  `/communities/artistry`; that legacy redirect now points to it.
- No Artistry photographs anywhere in the repo (filename and content search).
- Only mentions: `popularNeighborhoods` on the Palm Beach Gardens city entry, the
  redirect, and an Avenir test asserting Avenir copy does not mention Artistry.
- No Artistry blog articles existed to link to.

## Sources read on 2026-12-11

| Source | Used for |
| --- | --- |
| kolterhomes.com/new-homes/artistry-palm-beach/ (+ /homes/, /directions/, /lifestyle/clubhouse-and-lifestyle/, /area-information/area-points-of-interest/, /siteplans/) | builder, Palm Beach Contemporary, Culture collection, plans, clubhouse, lawn maintenance, "no equity membership", distances, sales center 5513 Renoir Place, lat/lng 26.866565, -80.120986 (sales center) |
| newhomesource.com community 127638 | HOA $522/mo (builder's figure), amenity tags, 3 to 5 beds, 2,984 to 6,482 sq ft |
| portal.ylopo.com autocomplete + listings | MLS names, streets, stories, sold history |
| Web search snippets (Trulia, Paradise Realty, housevaluelab, Pennyberg, Jome) | conflicting HOA figures, "no CDD found", tennis/pickleball/dog park mentions |

## Verified and published

- Kolter Homes builder; gated with manned gatehouse; Palm Beach Contemporary; "Culture" collection.
- Plans (builder move-in-ready listings): Michelangelo 2,984 (3 bd / 3.5 ba, flex), Mondrian 4,207 (4/4),
  Vasari 4,376 (5/5.5), Trumbull 4,946 (5/5.5, den, casita) and 6,482 (5/4.5, model), West 5,167 (5/5.5, den).
  All 3-car. Total sq ft: 4,105 / 5,359 / 5,726 / 6,457 and 6,634 / 6,690.
- Clubhouse: lakeside; fitness center with yoga/aerobics studio; heated resort-style pool; sun decks; covered
  seating; basketball courts; tot lot. Walkways, trails, greenspaces. Front and back lawn maintenance (builder).
- Distances from the sales center (builder list). Straight-line: Avenir 7.4 mi SW, PGA National 3.1 mi SW
  (coordinates in communities.ts).
- MLS: homes filed under subdivisions ARTISTRY / Artistry Palm Beach / ARTISTRY REPLAT and communities
  ARTISTRY / ARTISTRY PALM BEACH. Streets: Artisan Circle, Renoir Place, Delacroix Terrace, Faberge Place,
  Gauguin Terrace, Warhol Terrace. ZIP 33418. 1 and 2 story homes both present. Living areas as low as
  2,160 and 2,371 sq ft (earlier plans).

## Conflicts and gaps (not published as fact)

- **HOA dues**: $522 (NewHomeSource, builder), $425 (Trulia plan pages), $546 (housevaluelab, May 2026),
  $652 (Paradise Realty). Page publishes the $522 figure with "as of December 2026" and tells readers to
  get the current budget. Get the association's budget to resolve.
- **CDD**: none found; builder materials silent. Page says check the tax bill. Confirm on a parcel tax bill.
- **Home count**: City of Palm Beach Gardens reportedly lists 469 homes (secondary, single source). Not used.
- **Original developer / land seller**: not established. Page says only "builder".
- **Year of first closings / build-out dates**: not established (MLS year built 2019 to 2026).
- **Stories per plan, ceiling heights, impact windows/doors, kitchen packages**: builder pages do not publish.
  Page says so naturally and does not assert them.
- **Earlier plans** (Hudson, Degas appear on listing sites; Kolter plan pages returned the generic page; specs not read).
- **Rental/pet/architectural rules, gate hours, secondary entrances, boundaries, lake/lakefront lots,
  walking paths layout**: need the declaration and a site plan or county plat. No map was built for that reason.
- **Tennis / pickleball / dog park**: appear on third-party sites only; omitted.
- **Evergrene**: no Evergrene page exists on this site, so it is not in the comparison.
- **ZIP 33418 sweep** for Artistry-street addresses filed under other MLS names: not run.
- Builder incentives, price ranges and remaining inventory were seen on builder pages and deliberately left out.

## Maintenance

- Re-read Kolter's Artistry pages once a year for plan or amenity changes.
- Re-check the HOA dues sentence (December 2026 date) when the association budget is obtained.
- If a plat/site plan is obtained, build the map with the Avenir/Abacoa architecture.
- Re-run the MLS scope check (see header of `artistryScope.ts`) if sold/active cards look off.
