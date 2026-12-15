# Estates & acreage, batch 1: research file

Research for the five Northlake Boulevard flagship pages (Steeplechase, Horseshoe Acres,
Bay Hill Estates, The Preserve at Bay Hill Estates, Rustic Lakes), plus county lot
statistics for two existing club pages (Old Palm, The Bear's Club). Every later task builds
only on what is recorded here.

Rules for this file: each finding has a claim, a source (URL, or county layer plus query)
and the date checked. Anything without a primary source goes on that community's **Not on
the page** list, to be dropped from copy or asked as a buyer question. Listing and brokerage
sites are never a source; their marketing claims were treated as leads only.

All checks were made on **2026-12-15** unless a different date is given.

## Sources used

| Id | Source | What it is |
| --- | --- | --- |
| `pao-parcels` | `https://services1.arcgis.com/ZWOoUZbtaYePLlPw/arcgis/rest/services/Parcels_and_Property_Details_WebMercator/FeatureServer/0` (data last edited 2026-12-14) | Property Appraiser parcels: plat name (`SUBDIV_NAME`, cut to 40 characters), land use, acres, year built, owner of record, legal description |
| `pbc-plats` | `https://services1.arcgis.com/ZWOoUZbtaYePLlPw/arcgis/rest/services/Plats/FeatureServer/0` (layer "Subdivisions_wLink", last edited 2024-05-30) | Recorded plat outlines with plat book and page |
| `pbc-cities` | `https://services1.arcgis.com/ZWOoUZbtaYePLlPw/arcgis/rest/services/PBC_Municipal_Boundaries/FeatureServer/0` (last edited 2026-08-19) | Municipal boundaries |
| `pbc-roads` | `https://services1.arcgis.com/ZWOoUZbtaYePLlPw/arcgis/rest/services/MajorRoads/FeatureServer/0` | County major-road centrelines, with maintaining authority |
| `pbc-water-areas` | `https://services6.arcgis.com/HzgvVfGc5cWMXq7e/arcgis/rest/services/Palm_Beach_County_Water_Service_Areas/FeatureServer/0` (owner WUDGIS, Palm Beach County Water Utilities; last edited 2026-02-03) | Water utility service areas, county-wide |
| `sua-area` | `https://services1.arcgis.com/ZkbJeKLwpS1ygJlC/arcgis/rest/services/Seacoast_Service_Area/FeatureServer/1`, linked from `https://www.sua.com/engineering/gis/` | Seacoast Utility Authority's own service-area polygon |
| `pbg-snid` | `https://www.pbgfl.gov/928/Steeplechase-Neighborhood-Improvement-Di` | City of Palm Beach Gardens page for the Steeplechase Neighborhood Improvement District |
| `oppaga-snid` | `https://oppaga.fl.gov/Documents/ContractedReviews/Steeplechase%20NID%20Performance%20Review%20Report.pdf` (report dated August 4, 2025) | State-contracted performance review of the Steeplechase NID (Mauldin & Jenkins for OPPAGA) |
| `pbg-hoa-list` | `https://pbgfl.gov/DocumentCenter/View/12573/Homeowners-and-Property-Owners-Associations` (entries updated January to April 2026) | City of Palm Beach Gardens list of homeowners and property owners associations |
| `triple-stick` | `http://www.pgamembersclub.com/triplestick` | The course operator's own page for Triple Stick Golf Club (ownership/operation facts only) |
| `osrm` | `https://router.project-osrm.org/route/v1/driving/...` | Free-flow drive estimate (OpenStreetMap road data, car profile, no traffic) |
| `pbc-aerial-2026` | `https://gis.pbcgov.org/image/rest/services/Aerialphotgraphy_2026_WebMercator/ImageServer` | County 2026 aerial photography (hero images; also read for visible features) |

Sources tried and refused: Sunbiz (`search.sunbiz.org`) answers automated requests with
HTTP 403, so no association filing was read there. The Clerk's official records
(`erec.mypalmbeachclerk.com`) open only after accepting a user agreement, which this task
did not do; no recorded plat image or declaration was opened. The Florida Department of
Health water-management inventory (`gis.floridahealth.gov`) did not answer. No City of
Palm Beach Gardens zoning layer was found in public ArcGIS search.

## The trap this file resolves: names in the county records

The community names buyers use are not the names on the plats.

| Page | County plat names (Property Appraiser `SUBDIV_NAME`) | Plat book / page | How it was tied to the community |
| --- | --- | --- | --- |
| Steeplechase | HORSESHOE ACRES WEST REPL | 41 / 193 | The plat holds Steeplechase Drive; its roads are owned by "STEEPLECHASE SAFE NBHD IMP DISTRICT" and common areas by "HORSESHOE WEST CLUB INC / STEEPLECHASE PROP OWNERS ASSN" (`pao-parcels`, owner of record). The dissolved plat measures 495.6 acres and holds 324 lots; the state review says the district is "approximately 494 acres", "congruent to the Steeplechase neighborhood", with "324 platted single-family residential lots" (`oppaga-snid`, pp. 2–3). |
| Horseshoe Acres | HORSESHOE ACRES UNREC ON AM-95; HORSESHOE ACRES SHENANDOAH ADD CORRECTIVE PL | 999 / 950 (an assessor's map reference for an unrecorded subdivision, not a recorded plat); 56 / 115 | Common areas owned by "HORSESHOE ACRES CLUB INC" (`pao-parcels`); the City lists "Horseshoe Acres Club, Inc." with a board address on Damascus Drive, a street in this plat (`pbg-hoa-list`). |
| Bay Hill Estates | STONEWAL ESTATES (sic, one L); STONEWAL ESTATES PL 2; STONEWAL ESTATES PL 3; STONEWAL ESTATES PUD PL 3A | 47 / 12; 61 / 3; 71 / 133; 105 / 57 | Common areas and the 9100 Bay Hill Drive gate tract owned by "BAY HILL ESTATES PROP OWNERS ASSN INC" / "ESTATES PROP OWNERS ASSN INC" (`pao-parcels`); the City lists "Bay Hill Estates Property Associates" with a 24/7 guard gate at 9100 Bay Hill Drive (`pbg-hoa-list`). |
| The Preserve at Bay Hill Estates | BAYHILL ESTATES PUD | 110 / 16 | Every common-area parcel owned by "PRESERVE AT BAY HILL ESTATES HOA INC" (`pao-parcels`); the City lists "The Preserve at Bay Hill Estates" (`pbg-hoa-list`). |
| Rustic Lakes | no recorded plat for the community: "KRAMERS SUB UNREC" in the legal descriptions, all of it in the east half of Section 23-42-41; one replat inside it, RUSTIC LAKES LOTS 28 & 29 | 135 / 99 (the replat only) | The City lists "Rustic Lakes" with board addresses at 8729 and 8689 112th Terrace North (`pbg-hoa-list`), both parcels in this selection (`pao-parcels`). |

**Bay Hill Estates and The Preserve are separate in every record checked**: different plats
(STONEWAL ESTATES family vs BAYHILL ESTATES PUD), different associations of record, no
shared parcel (asserted in `src/lib/estates/data.test.ts`), and their dissolved outlines do
not overlap (sampled on a 400 x 400 grid: 0.00 acres shared). They do share a boundary.
The name "Bayhill Estates PUD" belongs to The Preserve, not to the original Bay Hill
Estates: a listing filter on "Bayhill Estates" alone would pick the wrong community.

Ylopo's "Pineapple Park / Ibis" neighbourhood also returns Bay Hill Estates and Rustic Lakes
(comment in `src/lib/ibisScope.ts`); that is a listing-feed problem for Task 3, not a records
question.

## County data build

`node scripts/build-estates-data.mjs` (re-runnable) writes
`src/lib/estates/estatesData.generated.json` and `src/lib/estates/geometry/<slug>.ts`.
Definitions are in the script header: parcels are every distinct parcel number in the plats;
lots are single-family, vacant-residential or agricultural-classification parcels (not
common areas, golf, district, commercial or utility parcels, not condominium units, not a
vacant parcel drawn in more than one piece); homes are lots with a recorded year built;
acreage quartiles are of lot acreage. Jurisdiction is point-in-polygon of each lot's centroid
against `pbc-cities`, never the parcel's `MUNICIPALITY` field.

Printed counts, run 2026-12-15:

```
County records as of 2026-12-15
steeplechase: 330 parcels, 314 homes, 10 vacant lots; lot acres min 0.8 / p25 1.03 / median 1.07 / p75 1.17 / max 2.56; built 1981-2025; jurisdiction Palm Beach Gardens 324
    geometry: 1 outer ring(s) [495.6 ac], 0 hole(s) []; bbox -80.13115,26.785624,-80.115008,26.809338
horseshoe-acres: 156 parcels, 150 homes, 2 vacant lots; lot acres min 0.97 / p25 1.11 / median 1.27 / p75 1.42 / max 3.19; built 1971-2025; jurisdiction Palm Beach Gardens 152
    geometry: 1 outer ring(s) [286.9 ac], 0 hole(s) []; bbox -80.123095,26.794615,-80.114437,26.809003
bay-hill-estates: 308 parcels, 254 homes, 44 vacant lots; lot acres min 0.99 / p25 1 / median 1 / p75 1.05 / max 10.42; built 1984-2024; jurisdiction Palm Beach Gardens 298
    geometry: 1 outer ring(s) [601.9 ac], 0 hole(s) []; bbox -80.229671,26.783901,-80.21992,26.812157
preserve-at-bay-hill-estates: 204 parcels, 194 homes, 0 vacant lots; lot acres min 0.47 / p25 0.5 / median 0.54 / p75 0.59 / max 1.19; built 2008-2016; jurisdiction Palm Beach Gardens 194
    geometry: 1 outer ring(s) [374.5 ac], 0 hole(s) []; bbox -80.229895,26.78061,-80.213493,26.795254
rustic-lakes: 68 parcels, 59 homes, 9 vacant lots; lot acres min 2 / p25 4.21 / median 4.99 / p75 5 / max 11.35; built 1973-2019; jurisdiction Palm Beach Gardens 68
    geometry: 1 outer ring(s) [329.4 ac], 0 hole(s) []; bbox -80.221217,26.795263,-80.212877,26.810508
old-palm: 369 parcels, 314 homes, 0 vacant lots; lot acres min 0.25 / p25 0.28 / median 0.44 / p75 0.72 / max 2.09; built 2003-2024; jurisdiction Palm Beach Gardens 314
bears-club: 119 parcels, 63 homes, 5 vacant lots; lot acres min 0.21 / p25 0.97 / median 1.16 / p75 1.41 / max 3.05; built 2001-2025; jurisdiction Jupiter 68
```

Notes on the numbers:

- **Jurisdiction.** Every lot of all five batch-1 communities falls inside the City of Palm
  Beach Gardens boundary. The Property Appraiser's `MUNICIPALITY` field says "WEST PALM BEACH"
  for Bay Hill Estates, The Preserve and Rustic Lakes (their mailing city, ZIP 33412); the
  parcel numbers all begin `52`, the City of Palm Beach Gardens code (`pao-parcels`). Copy
  should say "in the City of Palm Beach Gardens, with a West Palm Beach mailing address".
- **Old Palm and The Bear's Club** (ruling R1): lot statistics only. Old Palm's plat "OLD PALM
  PL 3" and four Bear's Club plats (Cottage Tr P2 Repl No 2, Golf Villas Condominium,
  Replat No 2 A, Villas Condominium) are not in `pbc-plats`, so their book and page are
  blank in the JSON. Old Palm has one 28-acre vacant parcel in four pieces, treated as a
  tract and excluded from lots. Bear's Club condominium units are not lots; its "vacant"
  count includes the cottage-tract parcels.
- **Geometry.** Each batch-1 community dissolves to a single polygon with no holes, so every
  geometry file exports both `<NAME>_BOUNDARY` and `<NAME>_OUTER`. Rustic Lakes is dissolved
  from its parcels (no plat outline exists for the unrecorded subdivision); the others from
  plat outlines. A trial dissolve from parcels instead of plats gave the same single rings to
  within about half a metre.
- **Neighbours share edges.** Steeplechase touches Horseshoe Acres; Bay Hill Estates touches
  The Preserve and Rustic Lakes; Rustic Lakes touches The Preserve. Bay Hill Estates and
  Rustic Lakes overlap by a sliver of about 0.08 to 0.1 acre (one is drawn from plats, the
  other from parcels); `data.test.ts` uses that sliver as the positive control for its check
  that Bay Hill Estates and The Preserve share no ground. Along Steeplechase's east edge four Woodbine lots (City of Riviera Beach) have
  centroids just inside the plat outline, and two Hidden Hollow Plat 1 parcels sit just inside
  Horseshoe Acres' outline; six Vintage Oaks townhouse parcels sit inside the north end of the
  Stonewal Estates plat on Northlake Boulevard. **For Task 3:** a map-position filter alone
  will admit those edge parcels; combine it with the MLS name scope.

## Steeplechase

Flagship luxury estate page. Field list from the brief: development history; original
developers and platting; number of homes and parcels; typical and exceptional lot sizes;
guard-gated access; architectural diversity; custom estate construction; renovations and
replacement construction; HOA structure and current verified obligations; architectural
review requirements; amenities; golf membership requirement or its absence; Northlake
Boulevard access; proximity to downtown Palm Beach Gardens; nearby private schools (directory
link only); utilities and infrastructure; resale and redevelopment considerations; active
listings and recent sales.

Verified:

| Claim | Source | Checked |
| --- | --- | --- |
| Platted as Horseshoe Acres West Replat, Plat Book 41, Page 193. | `pbc-plats` where `SUBNAME='HORSESHOE ACRES WEST REPL'` | 2026-12-15 |
| 330 parcels; 324 lots (314 with a home, 10 vacant). Matches the state review's 324 platted lots. | build script; `oppaga-snid` p. 3 | 2026-12-15 |
| Lots: median 1.07 acres, middle half 1.03–1.17 acres, smallest 0.80, largest 2.56. | build script | 2026-12-15 |
| Homes built 1981 to 2025 (recorded year built). | build script | 2026-12-15 |
| In the City of Palm Beach Gardens (every lot). | build script, `pbc-cities` | 2026-12-15 |
| About 494 acres; the plat outline measures 495.6. | `oppaga-snid` p. 2; build script | 2026-12-15 |
| The Steeplechase Neighborhood Improvement District was created by City Ordinance 17, 1989, on July 6, 1989, as a safe neighborhood improvement district (s. 163.508, F.S.); its board is the board of Steeplechase Property Owners Association, Inc.; its service is "Privatized road/gated security". | `pbg-snid` | 2026-12-15 |
| The district exists to own and privatize the roads (about 34,000 feet of roadway and adjoining rights-of-way) so the property owners association can gate them; the association owns the guard booths and security equipment and pays for security and road maintenance. The district had no revenue or spending in FY 2023-24. | `oppaga-snid` pp. 2, 4–7 | 2026-12-15 |
| Association of record: Steeplechase Property Owners Association, Inc. (common areas held as "Horseshoe West Club Inc / Steeplechase Prop Owners Assn"); self-managed per the City list. | `pao-parcels` owner of record; `pbg-hoa-list` | 2026-12-15 |
| Northern Palm Beach County Improvement District owns district parcels (water-management land) inside the plat on Haverhill Road. | `pao-parcels` owner of record | 2026-12-15 |
| No golf course or club parcel in the plat; land uses are single family, vacant, common area, district land and one commercial parcel on Bee Line Highway. | `pao-parcels` | 2026-12-15 |
| Bounded by public roads: the plat outline comes within about 20–30 m of Northlake Boulevard (county road), Bee Line Highway (state road) and North Haverhill Road (county road). | `pbc-roads`, distance from the dissolved outline | 2026-12-15 |
| Water: inside Seacoast Utility Authority's service area (all 181 sample points). | `sua-area`; `pbc-water-areas` (utility "Seacoast") | 2026-12-15 |
| Drive to Palm Beach Gardens City Hall (10500 N Military Trail): about 3.8 miles, about 11 minutes free-flow, from the centre of the plat. | `osrm`, no traffic | 2026-12-15 |

Not on the page (unverified; drop or ask):

- Original developer and the plat's recording date (Clerk record not opened).
- Declaration of covenants: architectural review, building size or style rules, rental
  rules, whether horses or outbuildings are allowed. Ask the association.
- Association dues and any district assessment (no figures in copy by rule).
- How many gates and whether each is staffed around the clock (the review says guard booths
  at the entranceways; the number of manned gates is not stated).
- Sewer versus septic for a given lot (service area is not the same as a connection).
- Zoning district (no City zoning layer found).
- Amenities beyond roads, canals and common elements: none found in the records.
- Teardown and rebuild activity: the 2025 year-built record suggests new construction, but a
  count of replacements was not made.

## Horseshoe Acres

Field list from the brief: its position as an established acreage community within the Palm
Beach Gardens market; history; equestrian use; property sizes; gates; association
restrictions; utilities; redevelopment; location.

Verified:

| Claim | Source | Checked |
| --- | --- | --- |
| An unrecorded subdivision ("Horseshoe Acres Unrec on AM-95", assessor's map reference 999/950) plus the Shenandoah Addition corrective plat (PB 56/115). | `pbc-plats`, `pao-parcels` | 2026-12-15 |
| 156 parcels; 152 lots (150 with a home, 2 vacant). | build script | 2026-12-15 |
| Lots: median 1.27 acres, middle half 1.11–1.42, smallest 0.97, largest 3.19. | build script | 2026-12-15 |
| Homes built 1971 to 2025; the oldest of the five communities. | build script | 2026-12-15 |
| In the City of Palm Beach Gardens (every lot). | build script, `pbc-cities` | 2026-12-15 |
| Association of record: Horseshoe Acres Club, Inc. (owns the common areas on Kelso Drive and Travelers Way); self-managed per the City list. | `pao-parcels`; `pbg-hoa-list` | 2026-12-15 |
| Shares a boundary with Steeplechase; its north edge is within about 20 m of Northlake Boulevard. | build script geometry; `pbc-roads` | 2026-12-15 |
| Northern Palm Beach County Improvement District owns a district parcel on Kelso Drive. | `pao-parcels` | 2026-12-15 |
| Water: inside Seacoast Utility Authority's service area. | `sua-area`; `pbc-water-areas` | 2026-12-15 |
| Drive to Palm Beach Gardens City Hall: about 3.0 miles, about 7 minutes free-flow. | `osrm` | 2026-12-15 |

Not on the page:

- Gates: no gate tract, guard gate or improvement district appears in the records or the
  City list for Horseshoe Acres. Whether the entrances are gated is unconfirmed; ask or
  check on the ground before saying "gated".
- Equestrian use: no parcel carries an agricultural or equestrian classification; whether
  horses are permitted is a deed-restriction and zoning question. Ask.
- Deed restrictions and how the club enforces them (Clerk record not opened).
- Septic versus sewer per lot.
- History and developer of the original unrecorded subdivision.
- Listing-site claims of "154 homes" or "382 homes" and "no fees": not used.

## Bay Hill Estates

Flagship large-lot golf estate page. Field list from the brief: history and development
phases; original Bay Hill Estates; The Preserve at Bay Hill Estates; differences between the
two; PGA National relationship; golf course ownership and operation; membership options and
obligations; golf course frontage; typical lot sizes by section; HOA structures (no fee
figures); security and gate access; amenities by section; municipal jurisdiction and mailing
address; utilities and infrastructure; Northlake Boulevard access; nearby development
including Avenir; custom construction and resale considerations.

Verified:

| Claim | Source | Checked |
| --- | --- | --- |
| Platted as Stonewal Estates (PB 47/12), Plat 2 (61/3), Plat 3 (71/133) and PUD Plat 3A (105/57). | `pbc-plats` | 2026-12-15 |
| 308 parcels; 298 lots (254 with a home, 44 vacant). | build script | 2026-12-15 |
| Lots: median 1.00 acre, middle half 1.00–1.05, smallest 0.99, largest 10.42. | build script | 2026-12-15 |
| Homes built 1984 to 2024. | build script | 2026-12-15 |
| Of the 44 vacant lots, 34 are in PUD Plat 3A, which with Plat 3 is held by a single LLC that bought it on 2023-06-26 (lots and common areas): the newest section is undeveloped. | `pao-parcels` owner of record and sale date | 2026-12-15 |
| In the City of Palm Beach Gardens (every lot); the parcel record's city reads West Palm Beach (mailing), ZIP 33412. | build script; `pao-parcels` | 2026-12-15 |
| Association of record: Bay Hill Estates Property Owners Association, Inc.; the City lists it as "Bay Hill Estates Property Associates", professionally managed, with a guard gate at 9100 Bay Hill Drive staffed 24/7. | `pao-parcels`; `pbg-hoa-list` | 2026-12-15 |
| The golf course parcels inside the plat (about 105 acres in nine pieces), the clubhouse and maintenance area plat (PB 109/158) and a 12-acre golf parcel inside the BAYHILL ESTATES PUD plat are owned by HP Palm Beach Investment LP (sale recorded 2025-01-27), the same owner of record as PGA National Resort's courses, cottages and hotel parcels. | `pao-parcels` where `OWNER_NAME1 LIKE 'HP PALM BEACH%'` | 2026-12-15 |
| The course operator presents Triple Stick Golf Club as "Set within the Bay Hill Estates Community", private, non-equity, membership "intentionally limited", 18 holes, par 70, Love Golf Design; course "Opens Late Fall 2026", clubhouse "Anticipated in 2028"; membership includes access to the PGA National courses. The page says nothing about residents' membership rights or obligations. | `triple-stick` | 2026-12-15 |
| The 2026 county aerial shows the course as bare, re-graded ground (under reconstruction). | `pbc-aerial-2026` (hero crop) | 2026-12-15 |
| Touches Northlake Boulevard at its north end (within about 17 m); shares edges with The Preserve and Rustic Lakes. Avenir CDD owns a 0.01-acre parcel at 11998 Northlake Boulevard inside the original plat. | `pbc-roads`; build script; `pao-parcels` | 2026-12-15 |
| Avenir lies north of Northlake Boulevard and west of Bay Hill Drive (from the adopting ordinance, as recorded in `src/lib/avenir.ts`). | existing sourced repo copy | 2026-12-15 |
| Water: Palm Beach County Water Utilities service area (not Seacoast). | `pbc-water-areas`; `sua-area` (outside) | 2026-12-15 |
| Drive to Palm Beach Gardens City Hall: about 10.6 miles, about 24 minutes free-flow. | `osrm` | 2026-12-15 |

Not on the page:

- Whether owning a home carries any golf membership right, requirement or priority. Ask
  the club and the association.
- Which lots front the course (can be measured from parcels against the golf parcels in a
  later task; not done here).
- Plans and timing for the 34 vacant Plat 3A lots; the owner's name is a developer, so no
  link or name in copy.
- Vintage Oaks townhouses at the Northlake end sit inside the original plat outline; whether
  they belong to the Bay Hill Estates association is unknown.
- Declaration: architectural review, minimum house size, rentals. Ask.
- Sewer versus septic per lot.
- Developer and recording dates (Clerk not opened). The 1984 "Stonewall" course opening is in
  the PGA National research file, from resort material; not re-verified here.
- Listing-site claims ("1-acre lots" is borne out by the county record; anything else is not).

## The Preserve at Bay Hill Estates

Separate page, separate scope, separate association (see the names table above).

Verified:

| Claim | Source | Checked |
| --- | --- | --- |
| One plat: Bayhill Estates PUD, PB 110/16. | `pbc-plats` | 2026-12-15 |
| 204 parcels; 194 lots, every one with a home; no vacant lots. | build script | 2026-12-15 |
| Lots: median 0.54 acre, middle half 0.50–0.59, smallest 0.47, largest 1.19. Roughly half the size of the original Bay Hill Estates lots. | build script | 2026-12-15 |
| Homes built 2008 to 2016. | build script | 2026-12-15 |
| In the City of Palm Beach Gardens (every lot); parcel record city West Palm Beach, ZIP 33412. | build script; `pao-parcels` | 2026-12-15 |
| Association of record: Preserve at Bay Hill Estates HOA, Inc., which took title to the common areas on 2013-11-25; professionally managed per the City list. | `pao-parcels`; `pbg-hoa-list` | 2026-12-15 |
| Its largest common area is a 169-acre tract (plus a 7-acre piece) that the 2026 aerial shows as wetland with tree islands. | `pao-parcels` parcel 52414226060160000; `pbc-aerial-2026` | 2026-12-15 |
| The 2026 aerial shows tennis courts and a parking area beside the lake by the homes. | `pbc-aerial-2026` (hero crop) | 2026-12-15 |
| A 12-acre golf parcel inside the plat belongs to HP Palm Beach Investment LP (see Bay Hill Estates). | `pao-parcels` | 2026-12-15 |
| Nearest major road is Orange Boulevard (within about 11 m of the plat). | `pbc-roads` | 2026-12-15 |
| Water: Palm Beach County Water Utilities service area. | `pbc-water-areas` | 2026-12-15 |
| Drive to Palm Beach Gardens City Hall: about 10.7 miles, about 24 minutes free-flow. | `osrm` | 2026-12-15 |

Not on the page:

- Gate: whether The Preserve has its own gate or uses the Bay Hill Drive gate. Ask.
- Whether Preserve owners belong to, or pay into, the Bay Hill Estates association. Ask.
- Clubhouse, pool or other amenities beyond the courts visible from the air.
- Builder and original sales history (builder names are not linked anyway).
- Golf membership rights or obligations.

## Rustic Lakes

Field list from the brief: the same field set as Steeplechase and Horseshoe Acres, adapted.

**The outline and the membership are inferred, not recorded.** No plat, declaration or
association document listing the Rustic Lakes lots was found, so the selection is built from
the county's own legal descriptions:

- every parcel in Section 23-42-41 with no plat name (the unrecorded "Kramers Sub"), plus the
  one recorded replat inside it (Rustic Lakes Lots 28 & 29);
- each unnamed parcel must be described as part of Section 23, or of the strip of Section 24
  "lying W of agreement line" (eleven parcels, 57.2 acres, are described as 23/24-42-41),
  measured within the east half; the build script stops if any is not;
- one parcel is left out on its own words: 52414223000005320 (5.23 acres, agricultural) is
  described as the triangular parcel lying between the south line of the Kramers unrecorded
  subdivision and the south section line, so it is outside the subdivision (tightened
  2026-12-15, fix round 1; the previous selection had 69 parcels and 334.6 acres);
- the outline is the dissolve of those 68 parcels (329.4 acres). The east half of a standard
  section is about 320 acres; the Section 24 strips account for the difference.

The test file holds the selection to 60–75 parcels and a 320–335 acre outline and checks that
the excluded parcel stays out, so a change to the query fails loudly.

What would confirm it: the Kramers Sub unrecorded plat or a survey of it (Clerk of the Circuit
Court records; the online search requires accepting a user agreement, which was not done); a
recorded declaration or deed restrictions for Rustic Lakes naming the lots; the association's
Sunbiz filing and its governing documents; the City of Palm Beach Gardens annexation ordinance
that brought the area in, if it describes the boundary; or the association's own map of its
members. The two board addresses in the City list (8729 and 8689 112th Terrace North) are
both inside the selection, which is consistent with it but does not fix its edges.

Verified:

| Claim | Source | Checked |
| --- | --- | --- |
| No recorded plat for the community: the legal descriptions are aliquot strips of the east half of Section 23-42-41 "as shown on unrec pl of Kramers Sub", with one replat inside it (Rustic Lakes Lots 28 & 29, PB 135/99). | `pao-parcels` legal descriptions; `pbc-plats` | 2026-12-15 |
| 68 parcels in the inferred selection (see above), every one a lot (59 with a home, 9 vacant). | build script | 2026-12-15 |
| Lots: median 4.99 acres, middle half 4.21–5.00, smallest 2.00, largest 11.35. | build script | 2026-12-15 |
| Homes built 1973 to 2019. | build script | 2026-12-15 |
| Twelve lots carry an agricultural classification, three of them "Equestrian". | `pao-parcels` land use | 2026-12-15 |
| In the City of Palm Beach Gardens (every lot); parcel record city West Palm Beach, ZIP 33412. | build script; `pao-parcels` | 2026-12-15 |
| The City lists a "Rustic Lakes" association, self-managed, with board addresses on 112th Terrace North. | `pbg-hoa-list` | 2026-12-15 |
| Sits about 180 m south of Northlake Boulevard; shares edges with Bay Hill Estates and The Preserve. The Ibis plats lie on its west side in the same section. | `pbc-roads`; build script | 2026-12-15 |
| Water: Palm Beach County Water Utilities service area. | `pbc-water-areas` | 2026-12-15 |
| Drive to Palm Beach Gardens City Hall: about 9.4 miles, about 19 minutes free-flow. | `osrm` | 2026-12-15 |

Not on the page:

- Gated: no gate tract or guard gate appears in the records or the City list. Ask.
- The association's legal name and status (Sunbiz refused; the City list's row is truncated
  and an "inactive, administrative dissolution" note sits next to it in the PDF layout, which
  may belong to the neighbouring entry). Confirm before naming the association.
- Who owns and maintains the roads (no road tract exists; the roads appear to run over the
  lots as easements). Ask.
- Well and septic versus utility connection per lot.
- Whether horses are permitted on every lot (zoning and deed restrictions).
- Listing-site range "2.5–15 acres": the county range is 2.0–11.35; use the county figures.

## Photos

- `Website Folders\Doyouneedphotos` has no folder for any of the five (checked 2026-12-15).
- An EXIF GPS scan of the Palm Beach Gardens, Ibis Photos, West Palm, Royal Palm Beach,
  Loxahatchee, Panther National, Prado and city-unclear folders (1,542 image files, 118 with
  GPS) found no frame in the box -80.235 to -80.108, 26.775 to 26.818.
- One 2026 county aerial per community was exported by `scripts/build-guide-aerials.mjs`
  into `public/images/<slug>/<slug>-aerial.jpg` (2000 x 1140), each window chosen to sit at
  least 92% inside the community's own outline (The Preserve's wholly inside, clear of its
  wetland tract). Each folder has a `SOURCES.md`. Credit: "Aerial: Palm Beach County, 2026".
- No `ibis` comparison ring was built; Task 3 can add one if its filter needs it.

## Calls for the controller

- The research list asked for history, developer and declarations; none could be read from a
  primary source today (Clerk agreement not accepted, Sunbiz 403). They are on the "Not on the
  page" lists.
- Golf frontage by lot, and the Plat 3A developer's plans, were not researched.
- Drive times are a stated free-flow estimate (`osrm`), not a measured drive.
