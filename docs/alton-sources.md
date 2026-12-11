# Alton: source and maintenance notes (private)

Research record: `docs/alton-research-2026-12-11.md`. OSM extract: `docs/alton-osm-2026-12-11.geojson`.

## County data (read 2026-12-11, Palm Beach County GIS PARCEL_INFO layer 4)
- Plats: `ALTON NEIGHBORHOOD 1` (single-family and townhomes), `2` and `3` (single-family), `4` and `4 PHASE 2` (townhomes). Also `ALTON TOWN CENTER`, `ALTON CLUB`, `ALTON PCD`, `ALTON PCD TRACTS DEF`. An unrelated `ALTON DELRAY` parcel is excluded.
- `ALTON CLUB`, 13255 Alton Rd, owner Alton Recreation Association Inc. Common areas owned by Alton Property Owners Association Inc.
- Town Center parcels (Donald Ross Rd 5200-5430), owner of record NADG Brock Alton PBG LP. The page does not name the owner.
- A 69.9-acre `ALTON PCD` parcel is held by the University of Florida Board of Trustees; the page does not mention it.
- Regenerate map data: `python3 scripts/build-alton-map-data.py` (needs `shapely`).

## MLS scope (checked 2026-12-11, Ylopo)
See header of `src/lib/altonScope.ts`. Re-check if the MLS renames plats: query the autocomplete for "Alton" and "Alton Neighborhood".

## Not on the page because no primary source was found
Acreage (681, 650 and about 600 all appear; the city PCD ordinance was not retrieved), unit counts, collection names, current HOA dues (listings quote roughly $400 to $510 a month at various dates; none dated or primary), CDD or special-district status, rental and pet rules, school zoning, gate status of the east-of-I-95 neighborhood, the Club's official website, hours and rules, a signed walking path from the neighborhood to Town Center, I-95 interchange identity.
The Club amenity list rests on MLS amenity fields across Alton listings (pool, spa, fitness, clubhouse, community room, tennis, pickleball, basketball, playground, dog park) and the builder's former marketing; Kolter's Alton pages now redirect to a sold-out page.

## Candidate satellite pages (not built)
- `/communities/alton-townhomes` and `/communities/alton-single-family`: build only once there is a primary-source collection/lot breakdown and the search demand is confirmed in Search Console. Today the live listing and sold widgets already split by type on the hub.
- `/communities/artistry`: a separate gated Kolter community on Alton Parcel G (469 units, city record), west of I-95.
