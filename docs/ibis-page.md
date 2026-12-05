# The Club at Ibis page

`/communities/ibis`, rebuilt 2026-12-04. Follows `docs/country-club-page-playbook.md`.

## Files

| File | What it holds |
| --- | --- |
| `src/lib/ibis.ts` | Every claim on the page, the source register, the not-verified list, FAQs |
| `src/lib/ibisScope.ts` | The listing-feed scope and every search link |
| `src/lib/ibisData.generated.json` | 33 neighborhoods from county parcels. Generated, do not edit |
| `public/images/ibis/ibis-neighborhood-map.svg` | The map. Generated, do not edit |
| `scripts/build-ibis-data.mjs` | Builds the two generated files |
| `scripts/data/ibis-osm.json` | OpenStreetMap snapshot for golf holes, gates and club buildings |
| `src/components/IbisLanding.tsx` | The page |
| `src/components/ibis/NeighborhoodDirectory.tsx` | Filter, sort and table view of the 33 neighborhoods |
| `src/lib/ibis.test.ts` | Tests, with fixture `scripts/fixtures/ibis-ylopo-2026-12-04.json` |

## Rebuilding the data

```
node scripts/build-ibis-data.mjs
```

It reads Palm Beach County's parcel, water and road-centerline services and writes the JSON and the SVG. Run it when the county adds parcels or a neighborhood changes, then run `npm test`.

How the numbers are made:

- **Neighborhoods** come from the recorded plat name on each parcel (`HOODS` table in the script). Boundaries are the parcels themselves; nothing is drawn by hand.
- **Home counts** are county parcels with a residential use code. 1,863 on 2026-12-04.
- **Lake, golf and preserve settings** are measured: a lot counts as lake if it is within 20 m of county water, golf within 45 m of a mapped hole, preserve within 30 m of a City-owned parcel of 5 acres or more with no road between.
- **Distances** are along the county road network to the clubhouse and both gates, not straight lines.
- **Street names** use the county's own suffix and direction fields.

## Listing scope traps

- Ylopo matches names exactly, in Title Case. Ibis homes are entered under about 100 names: 31 numbered plats, 33 "Ibis - <neighborhood>" community names and assorted variants. All are in `IBIS_SCOPE`.
- The search URL is about 13,400 characters. Ylopo's server refuses requests near 16,000 (HTTP 431). Adding many more names will break the widget and the search links; a test guards the length.
- Orchid Hammock's subdivision name is stored garbled ("Orchid Hammock Atibis Country Clubgolf And Country Club Condo") but its listings come back with the correct name. `prefixes: ['ORCHID HAMMOCK AT IBIS']` lets those rows pass the page's own check. Without it the listings block reports "unavailable".
- "La Strada" and "Quail Meadow" are searched as bare community names, pinned to West Palm Beach.
- Verified 2026-12-04: 47 of 47 active and 226 of 226 sold results were inside Ibis.

## Policies applied

- No fee, dues or association dollar figures. The only dollar figures are the club's own published capital-plan totals. A test enforces this.
- No in-body links to the club's site; club links live in the Sources section.
- No sales tables or medians. Recent sales come live from the feed.
- Where sources disagree (wellness centre size, court counts) the page shows both.
- Padel is not described as open.
- Photographs are the club's own, from the 58-image set Ibis gave John (`ibis-photos-001` to `058`, in his OneDrive under `Content for Site\Ibis Photos`; John confirmed the source on 2026-12-04). Twelve are used: the hero aerial (055), three in the golf section (018, 028, 019) and eight in club life (013, 038, 056, 044, 034, 010, 053, 041). Each is credited "Photo: The Club at Ibis". Photos showing staff or members close up were left out. The list and captions are `PHOTOS` in `src/lib/ibis.ts`.

## Open items

See `NOT_VERIFIED` in `src/lib/ibis.ts`. The buyer guide is offered through the form and sent by hand; there is no PDF yet.
