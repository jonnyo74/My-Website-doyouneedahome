# Historic West Palm Beach hub: map and listings data

How `/communities/historic-west-palm-beach` decides where the districts are and which homes are in them, and how to refresh it.

## Boundaries

- **Source:** City of West Palm Beach GIS, `Planning/HistoricDistrict` FeatureServer layer 0:
  https://wpbgisportal.wpb.org/server/rest/services/Planning/HistoricDistrict/FeatureServer/0
- **Saved copy:** `docs/historic-wpb/city-historic-districts-2026-12-12.geojson` (read 2026-12-12).
- **What the app uses:** `src/lib/historicWpb/districtShapes.generated.json`, built by
  `scripts/build-historic-wpb-districts.mjs`. It holds 19 district polygons (ID, name, ordinance number, rings) and 47 individually designated site shapes (rings only). Coordinates are rounded to six decimals, about 10 cm.
- **District IDs** are the City's `HD-01` to `HD-19`. `src/lib/historicWpb/content.ts` maps each ID to its page text. A test fails if the two lists ever differ.

| ID | City name | Kind on the page |
|---|---|---|
| HD-01 | Grandview Heights | residential |
| HD-02 | Northwood Harbor | residential |
| HD-03 | Belair | residential |
| HD-04 | Central Park | residential |
| HD-05 | Northwest (shown as Historic Northwest) | residential |
| HD-06 | Northboro Park | residential |
| HD-07 | Old Northwood | residential |
| HD-08 | West Northwood | residential |
| HD-09 | Northwood Hills | residential |
| HD-10 | Clematis St | commercial |
| HD-11 | Prospect/Southland Park | residential |
| HD-12 | Flamingo Park | residential |
| HD-13 | El Cid | residential |
| HD-14 | Mango Promenade | residential |
| HD-15 | Vedado-Hillcrest | residential |
| HD-16 | St Anns | institutional |
| HD-17 | Northwood Road | commercial |
| HD-18 | Sunshine Park | residential |
| HD-19 | Dreyfoos School of the Arts | institutional |

**Map colors:** gold means a City district also listed on the National Register as a district; teal means City district only; slate means commercial or institutional; red means an individually designated site. National Register boundaries come from each nomination and can differ from the City lines. Only the City lines are drawn.

**Survey counts:** the building counts, contributing counts and styles in the district cards and the comparison table come from `src/lib/historicWpb/surveyStats.json`. That file is a copy of `docs/historic-wpb/city-historic-structures-stats-2026-12-12.json`, which summarizes the City's `Historic_Structures` layer. Each building was assigned to a district by its center point.

### Refreshing the boundaries

1. Download the layer again as GeoJSON:
   `…/FeatureServer/0/query?where=1%3D1&outFields=*&outSR=4326&f=geojson`
2. Save it as `docs/historic-wpb/city-historic-districts-<YYYY-MM-DD>.geojson`.
3. Run `node scripts/build-historic-wpb-districts.mjs docs/historic-wpb/city-historic-districts-<YYYY-MM-DD>.geojson`.
4. Run `npm test`. If the City adds a district, `historicWpb.test.ts` fails until `DISTRICTS` in `content.ts` has an entry for the new ID, with text from a source.
5. Update the "read on" dates on the page: the map note in `HistoricWpbLanding.tsx` and the comparison table note.

## Listings and sales

- **Route:** `src/app/api/historic-wpb-listings/route.ts`. Matching logic is in `src/lib/historicWpb/listings.ts`.
- **Feed:** the Ylopo listings API for `search.doyouneedahome.com`, the same feed and detail pages the rest of the site uses. Cards link to `https://search.doyouneedahome.com/search/detail/<id>`, so registration, saved searches and Follow Up Boss lead routing work as they do everywhere else.
- **Method:**
  - Read every active single-family listing in ZIPs 33401, 33405 and 33407, ten to a page.
  - Keep a listing only if its MLS map position falls inside a City district polygon.
  - Drop homes marked coming soon, land, rentals, commercial listings and withheld addresses.
  - Remove duplicates of the same street address.
  - Sort by price, highest first.
- **Sales:** the two newest pages of closed sales per ZIP, 50 to a page. A sale is kept if it closed on or before today (Eastern time), has a price and sits inside a district. The page shows the 12 newest.
- **Why map position and not names:** MLS subdivision and neighborhood names for these areas also cover homes outside the districts. For example, the "Flamingo Park" subdivision name is used on both sides of the boundary. Age is not designation either, so there is no year-built filter.
- **No substitution:** if the feed fails or no homes match, the page says so and offers alerts. It never fills the space with other West Palm Beach homes.
- **Caching:** 30 minutes in memory and at the CDN (`s-maxage=1800`). If a later read fails, the last good result is served for up to six hours. If an active page fails, the whole read fails rather than show a partial list.
- **Coverage check (2026-12-12):** all district boundaries fall between latitudes 26.666 and 26.763 and longitudes -80.069 and -80.048. A sweep of active houses in 33403, 33404, 33406 and 33409 found none inside a district, so the three ZIPs cover every district.
- **Known-property check (2026-12-12):** 700 Upland Road and 720 Park Place both land in Flamingo Park (HD-12), as the City map shows. The live read found 80 active houses inside the districts and 12 recent sales.

## Verification resource for buyers

The page sends readers to the City's historic preservation page and map, and to its preservation staff, to confirm a specific address. A house on a boundary street should always be confirmed with the City. The MLS position is good evidence, but it is not a legal determination.
