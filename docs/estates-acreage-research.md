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
| `pbg-annex-2017` | `https://www.pbgfl.gov/DocumentCenter/View/6266` (dated October 25, 2017) | City of Palm Beach Gardens annexation town hall presentation for Rustic Lakes, Bayhill Estates and The Preserve at Bayhill Estates (70 slides; City Engineer's water/sewer map and roadway photos) |
| `pbg-code-78-159` | `https://library.municode.com/fl/palm_beach_gardens/codes/code_of_ordinances?nodeId=SPBLADERE_CH78LADE_ARTIVZODI_S78-159PEUSMIMACOUSPRUS` (read 2026-12-15 by the controller in a real browser; verbatim extract in `.superpowers/sdd/2026-12-15-estate-acreage-batch1/municode-pbg-stables-2026-12-15.md`) | City of Palm Beach Gardens Code, Sec. 78-159, Table 21: "Stable, Private" is P in AR and AE only; 78-159(d) prohibits any unlisted use; note 75 (private stable accessory to a single-family home, 12 stalls or fewer) |
| `pbg-zoning-map` (in `sources.ts` since ruling R16; cited by the guides, read by no fact) | `https://pbgfl.gov/DocumentCenter/View/21754/Color_Blind_Zoning_06032025v2` (ArcGIS Pro GeoPDF, created 2026-06-04, "Source: PBG GIS Department") | City zoning map. The PDF carries its own georeference (State Plane Florida East), so each lot centroid was placed on it and the district colour read against the legend |
| `pbg-res-46-2025` (in `sources.ts` since ruling R16; cited by the Bay Hill guide, read by no fact) | City Resolution 46, 2025 (Laserfiche `lf.pbgfl.com`, document 5829516, `https://lf.pbgfl.com/WebLink/DocView.aspx?id=5829516&dbid=4&repo=CityofPalmBeachGardens`; the document lives in database 4, repository `CityofPalmBeachGardens`, and has no electronic file, only page text, re-read 2026-12-15), adopted July 10, 2025 | Bay Hill Estates Pod 3 site plan amendment; recites the annexation and the 2019 zoning ordinances |
| `flwmi` | `https://maps.floridahealth.gov/server/rest/services/FLWMI/FLWMI_Wastewater/MapServer/0` | Florida Department of Health water-management inventory: per parcel, wastewater (septic/sewer) and drinking water (well/public), each graded Known, Likely or Somewhat Likely, with source and year |
| `sua-lcrr` | `https://services1.arcgis.com/ZkbJeKLwpS1ygJlC/arcgis/rest/services/SUA_LCRR_ServiceLineInventory_View/FeatureServer/0` (last edited 2024-11-12) | Seacoast Utility Authority's lead and copper service line inventory: one record per water service line, keyed by parcel number |
| `wud-laterals` | `https://gis.pbcgov.org/arcgis/rest/services/WUD/WUD_Water_LateralLine/MapServer/0` and `.../WUD_Water_Main/MapServer/0` | Palm Beach County Water Utilities water service laterals and mains |

Sources tried and refused: Sunbiz (`search.sunbiz.org`) answers automated requests with
HTTP 403, so no association filing was read there. The Clerk's official records
(`erec.mypalmbeachclerk.com`) open only after accepting a user agreement, which this task
did not do; no recorded plat image or declaration was opened. The Florida Department of
Health water-management inventory (`gis.floridahealth.gov`) did not answer. No City of
Palm Beach Gardens zoning layer was found in public ArcGIS search.

Task 2b (2026-12-15) update: the FDOH inventory now answers at
`maps.floridahealth.gov` (`flwmi`). The City publishes no zoning feature layer (its
ArcGIS Online organisation, `services7.arcgis.com/6SeXQWrXePwcXtEx`, holds parks, roads and
boundaries only), but its zoning map PDF is a georeferenced GeoPDF (`pbg-zoning-map`).
The City's Code of Ordinances and Land Development Regulations are published only on
Municode (`library.municode.com`, `api.municode.com`), which answers automated requests
with HTTP 403 or a Cloudflare challenge; the challenge was not worked around. Fix round 1
(ruling R11): the controller read Sec. 78-159 and Table 21 in a real browser, where
Municode loads with no challenge, and supplied the verbatim text (`pbg-code-78-159`). Zoneomics and similar mirrors are not primary sources and were not
used. City resolutions were read as text from the City's Laserfiche WebLink
(`lf.pbgfl.com`), which needs no agreement.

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
- **The Bear's Club, checked 2026-12-15 (Task 2b).** The largest "lot", 3.05 acres, is
  parcel 30434120230000000, 172 Bear's Club Drive, land use single family with a 2013
  home (Bears Club Repl of Lts 27 & 28 PUD): a residential lot, so `maxAcres` stays. The
  next largest are also single-family homes (2.98, 2.91, 2.81 acres). The smallest, 0.21
  acre, is a vacant cottage-tract parcel, which is why the minimum stays hidden. The
  membership group ("required") rests on John Oliver's confirmation of December 4, 2026,
  as `src/lib/countryClubs.ts` records; the fact table's citation is the club's own page
  under a neutral label. The club data's golf entry is a description (holes, designer,
  yardage), not a course name, so the row carries no `course`.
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
- Sewer versus septic for a given lot: 88 homes have Health Department septic records and
  none a sewer record, but the rest are estimates (see "Water and sewer" below). Ask.
- Horses: the lots are zoned RE (City map) and City Code Table 21 lists no stable in RE, so
  stables are not permitted (Sec. 78-159(d)); recorded now as `not-allowed`. Recorded
  covenants can add rules of their own (Clerk records not opened): ask.
- Whether any membership in the association is mandatory (no primary source read).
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
  City list for Horseshoe Acres, and no City document shows one. Ask or check on the
  ground before saying "gated".
- Equestrian use: no parcel carries an agricultural or equestrian classification; the
  zoning is RE (City map), where Table 21 lists no stable, so `not-allowed` is recorded.
  Deed restrictions are Clerk records: ask.
- Deed restrictions and how the club enforces them (Clerk record not opened); whether
  membership in Horseshoe Acres Club, Inc. is mandatory.
- Septic versus sewer per lot: 74 homes have Health Department septic records and two
  septic abandonments (2015) are on file; the rest are estimates.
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
  the club and the association. (The PGA National relationship itself is now sourced:
  see "Golf" under "Comparison fields".)
- Which individual lots front the course: 194 of 298 lots touch a golf parcel (measured,
  see "Golf"), but no per-lot list is published here.
- That the course is open or playable: the operator says it opens late fall 2026.
- Whether Bay Hill Estates and The Preserve share anything beyond the City's zoning: the
  City treats both as the "Bay Hill Estates PUD" (Phase I and Phase II, Resolution 46,
  2025), which is a zoning label, not a shared association or scope. The pages keep them
  separate.
- Horses: no equestrian fact. The lots are RL-3 (where Table 21 lists no stable) but sit
  under the Bay Hill Estates PUD overlay (Ordinances 14 and 15, 2019), whose approval
  governs uses. Ask the City what the PUD allows, and check the covenants.
- Plans and timing for the 34 vacant Plat 3A lots; the owner's name is a developer, so no
  link or name in copy.
- Vintage Oaks townhouses at the Northlake end sit inside the original plat outline; whether
  they belong to the Bay Hill Estates association is unknown.
- Declaration: architectural review, minimum house size, rentals. Ask.
- Sewer versus septic per lot.
- Developer and recording dates (Clerk not opened). The 1984 "Stonewall" course opening is in
  the PGA National research file, from resort material; not re-verified here. (Resolution
  46, 2025 does record that Palm Beach County approved Phase I, "formerly known as
  Stonewal Estates", in 1983, and that annexation took effect on March 24, 2018 after the
  March 13, 2018 referendum.)
- Sewer for the existing homes after 2017: the City's 2017 slide says septic and the
  Health Department has 65 septic records and no sewer record, but a later connection
  programme was not looked for. Ask.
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
- Golf: a 12-acre golf-course parcel lies inside the plat (owner HP Palm Beach Investment
  LP) but touches no Preserve lot, and no source ties it to the Triple Stick course by
  name. No golf fact; ask what the parcel is and whether owners have any membership
  rights or obligations.
- Sewer for every home: 108 of 194 homes are on county sewer by the utility's own records
  (FDOH inventory, 2014 and 2017), none is a known septic, the rest are unknown. Not enough
  for a community value under the rule. Ask, or the next utility data release may settle it.
- Horses and other animals: no equestrian fact, because the City treats The Preserve as
  Phase II of the Bay Hill Estates PUD, whose approval governs uses. Ask the City and the
  association.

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

- Gated: no City or County record states a gate. The City's 2017 presentation photographs
  the entrance (slide 22), but a photo is not a record (fix round 1 ruling), so no gate
  fact. Ask whether there is a gate, whether it is kept closed, and who runs it.
- The association's legal name and status (Sunbiz refused; the City list's row is truncated
  and an "inactive, administrative dissolution" note sits next to it in the PDF layout, which
  may belong to the neighbouring entry). Confirm before naming the association.
- Who owns and maintains the roads (no road tract exists; the roads appear to run over the
  lots as easements). Ask.
- Well versus county water for a given lot: the community is mixed (see "Water and
  sewer"); ask per address.
- Horses on a given lot: the zoning is AR (63 lots) with a few AE lots on 81st Court North
  (City map), and Table 21 permits a private stable in both (note 75: accessory to a home,
  12 stalls or fewer), so `allowed` is recorded. Recorded covenants can restrict further
  (Clerk records not opened): ask the association. A commercial stable needs five acres
  and 100 feet of frontage (note 75(a); permitted in AR, a major conditional use in AE).
- Listing-site range "2.5–15 acres": the county range is 2.0–11.35; use the county figures.

## Comparison fields (Task 2b, ruling R8)

The hub compares gate, association type, golf, equestrian use, water and sewer. This
pass looked for a primary source for each field in each flagship; a field with none stays
out of `facts.ts` (the hub shows "Ask us"). Scratch scripts and their raw output were kept
outside the repo; every number below can be re-run from the queries named.

### Golf

Method: every parcel in each community (the build's parcel set), plus every parcel whose
land use contains GOLF, RECREAT or CLUB inside a box around each outline, with a
point-in-polygon test of its centroid against the outline (`pao-parcels`, layer edited
2026-12-14).

| Community | Finding | Fact |
| --- | --- | --- |
| Steeplechase | No golf, recreation or club parcel in or near the outline. Land uses: single family 316, vacant 8, common area 3, district 2, vacant commercial 1. | `requirement: 'none'`, `pao-parcels`, 2026-12-14 |
| Horseshoe Acres | None. Land uses: single family 151, vacant 1, common area 3, district 1. | `requirement: 'none'`, `pao-parcels`, 2026-12-14 |
| Rustic Lakes | None. All 68 parcels are lots (single family 52, vacant 4, agricultural classifications 12). | `requirement: 'none'`, `pao-parcels`, 2026-12-14 |
| Bay Hill Estates | One golf-course parcel (52414214070280010, about 105 acres in ten pieces) inside the Stonewal Estates plats; the clubhouse and maintenance plat sits just outside. Owner of record HP Palm Beach Investment LP. **194 of the 298 lots touch a golf parcel** (parcel edges within 5 m): course frontage is the norm, not the exception. | course, operator and status from `triple-stick` (below) |
| The Preserve | One 12.24-acre golf-course parcel (52414226060040000) lies inside the Bayhill Estates PUD plat, same owner of record; it is 143 m from the nearest Bay Hill course parcel and **no Preserve lot touches it**. No operator or City record ties it to the Triple Stick course by name. | none: golf left out |

**Bay Hill course status and operator.** The operator's page (`triple-stick`, checked
2026-12-15) is titled "Triple Stick Golf Club | PGA Members Club", calls the club "a new
private club experience at PGA National Resort", says the course "Opens Late Fall 2026"
and follows "the routing of the former Estates Course", the clubhouse is "Anticipated in
2028", and membership includes "the full collection of PGA National courses". The footer
is PGA National Resort's (Salamander Hotels). PGA National Resort's own release of
September 16, 2026 (PR Newswire, republished at firstcallgolf.com) says "The fully
redesigned course will open later this year with the clubhouse to follow", that the resort
was bought in 2025 by Henderson Park with South Street Partners, and that Salamander
manages it. Neither says the course is open on the date checked; the 2026 county aerial
shows re-graded ground. Recorded: `course: 'Triple Stick Golf Club'`, `operator: 'PGA
National Resort'`, `status: 'under-construction'`, source `triple-stick`, 2026-12-15.
Copy must not imply the course is playable today.

**PGA National relationship (supported).** Two primary sources: the operator presents
Triple Stick as a PGA National Resort club whose membership includes the PGA National
courses (`triple-stick`), and the county records the Bay Hill course parcels under the
same owner of record as PGA National Resort's courses, cottages and hotel parcels, HP Palm
Beach Investment LP (`pao-parcels`; "HP" matches the Henderson Park purchase in the
release). What is **not** supported: any right, priority or obligation for Bay Hill
Estates homeowners to join (the operator says nothing about residents).

No City permit or site plan approval for the course rebuild was found: the City's Approved
Projects and Projects Under Construction pages list no Triple Stick or Estates Course item.

### Zoning and equestrian use

Zoning district per lot, from the City's zoning map (`pbg-zoning-map`, created
2026-06-04): the PDF's own georeference (GPTS corners, State Plane Florida East) places
each lot centroid on the map, and the colour there is matched to the legend.

| Community | Lots | District on the City map |
| --- | --- | --- |
| Steeplechase | 324 | RE, Residential Estate: all 324 |
| Horseshoe Acres | 152 | RE, Residential Estate: all 152 |
| Bay Hill Estates | 298 | RL-3, Residential Low Density-3: all 298. Resolution 46, 2025 recites that Ordinances 14 and 15, 2019 gave the annexed area a PUD overlay with underlying RL-3 and Conservation zoning (`pbg-res-46-2025`). |
| The Preserve | 194 | RL-3: 192; one centroid on the CONS edge and one on a map label. Same PUD overlay (Resolution 46, 2025). |
| Rustic Lakes | 68 | AR, Agricultural Residential: 63; the other five, all on 81st Court North, fall on the map's AE (Agricultural Estate) hatching or a label |

**Equestrian (fix round 1, ruling R11).** City Code Sec. 78-159 and Table 21
(`pbg-code-78-159`, read 2026-12-15): "Stable, Private" is permitted (P) in AR and AE and
listed in no other district; 78-159(d) makes any unlisted use prohibited; note 75 allows a
private stable accessory to a single-family home with 12 stalls or fewer. Applied by
district, with PUDs excluded because a PUD's approval governs its uses:

| Community | District | PUD? | Fact |
| --- | --- | --- | --- |
| Steeplechase | RE | No: plat "Horseshoe Acres West Replat", no PUD in any record read | `not-allowed`, `pbg-code-78-159`, 2026-12-15 |
| Horseshoe Acres | RE | No: unrecorded plat and Shenandoah Addition, no PUD in any record read | `not-allowed`, `pbg-code-78-159`, 2026-12-15 |
| Bay Hill Estates | RL-3 | Yes: PUD overlay, Ordinances 14 and 15, 2019 (Resolution 46, 2025) | left out |
| The Preserve | RL-3 | Yes: Phase II of the same PUD; county plat "Bayhill Estates PUD" | left out |
| Rustic Lakes | AR (63), AE (5) | No: no recorded plat, no PUD in any record read | `allowed`, `pbg-code-78-159`, 2026-12-15 |

**Stable rows and note 75 in full (Task 7 fix round 1).** From the same City Code section
(`pbg-code-78-159`, Sec. 78-159, Table 21, retrieved 2026-12-15; verbatim extract in
`.superpowers/sdd/2026-12-15-estate-acreage-batch1/municode-pbg-stables-2026-12-15.md`):

| Table 21 row | AR | AE | Other districts | Note |
| --- | --- | --- | --- | --- |
| Stable, Private | P | P | blank (not listed) | 75 |
| Stable, Commercial | P | C* | blank (not listed) | 75 |

- Note 75(a), Stable, Commercial: "An establishment for the breeding, boarding, training,
  or raising of horses not necessarily owned by the owners or operators of the
  establishment, including the rental of horses for riding or other equestrian uses, not
  including commercial spectator activities", subject to: 1. a minimum road frontage of
  100 feet; 2. a minimum lot size of five acres; 3. may be operated in conjunction with a
  residence; 4. "Shall be reviewed as a Major Conditional Use within the AE zoning district."
- Note 75(b), Stable, Private: the breeding, boarding, training or raising of horses owned
  by the occupants or owners of the premises; 1. may be permitted as accessory to a
  single-family dwelling with 12 stalls or less; 2. more than 12 stalls may be a principal
  structure.

The City zoning map has no PUD symbol (Bay Hill shows as plain RL-3), so "no PUD" rests on
the county plat names and the City documents read, not on the map. The county's land-use record
shows three Rustic Lakes lots classified "AG Classification EQUESTRIAN" and nine more in
other agricultural classes (`pao-parcels`): horses are kept there today, but that is a
tax classification, not a rule. The City's 2017 annexation presentation lists Rustic Lakes
residents' questions "Can we keep our animals? goats, horses, pigs, etc." and whether a
new owner could (`pbg-annex-2017`, slide 13); the answers were given in the room and are
not in the slides.

### Gate

City or County records only.

| Community | Finding | Fact |
| --- | --- | --- |
| Steeplechase | Guard booths at the entranceways, owned by the association, on district-privatized roads (`oppaga-snid`). | `guard` (unchanged) |
| Bay Hill Estates | City list: "Gatehouse Bay Hill Estates Property Associates, Guard Gate, 9100 Bay Hill Drive", 24/7 (`pbg-hoa-list`, entries updated 4/24/2026). Resolution 46, 2025 also requires an emergency entrance gate at 120th Avenue North for Pod 3. | `guard` (unchanged) |
| Rustic Lakes | No City or County record states a gate. The City's 2017 presentation, slide 22 "Roadway Ownership", photographs the entrance, but reading a gate from a photo is image inference (fix round 1 ruling). | left out (buyer question) |
| Horseshoe Acres | No gate in the City list, the parcel records (no gate tract) or any City document found. | left out |
| The Preserve | No gate row in the City list (the Bay Hill gatehouse row names the Bay Hill association only). | left out |

The `gated-estate` rule (fix round 1 ruling): a gate fact of `guard` or `gate` and a median
lot of at least 1 acre (`GATED_ESTATE_MIN_MEDIAN_ACRES`).

### Association type

No primary source says membership is mandatory or voluntary for any of the five: the City
list (`pbg-hoa-list`, 60 pages, updated January to April 2026) has no such column; the
OPPAGA review and the City's district page describe the Steeplechase district and the
association's gates but not membership; Sunbiz still refuses automated requests and the
declarations are Clerk records (not opened, ruling R7). `association.type` stays absent
everywhere.

### Water and sewer

Being inside a service area is not a connection, so three connection records were read:

- `sua-lcrr`: Seacoast's service line inventory, one record per service line, keyed by
  parcel number (layer edited 2024-11-12).
- `wud-laterals`: Palm Beach County Water Utilities' service laterals (`LINETYPE` service
  or domestic, not hydrant) whose end lies within 3 m of a home's lot.
- `flwmi`: the FDOH inventory, per parcel on the 2016 tax roll (the three western
  communities were unincorporated then, so their parcel numbers begin `00` there, not
  `52`), graded Known / Likely / Somewhat Likely. Only **Known** grades were counted:
  "Known" comes from a utility's service address or a Health Department septic or well
  permit. "Likely" is an estimate and was not used.

Rule for a community value: a utility record covering (nearly) every home, or a City
record stating the method for the whole community. A Health Department septic
*abandonment* permit is graded "Known Sewer" by the inventory but was not counted as a
sewer connection: an abandonment can accompany a demolition or a replacement.

| Community | Water evidence | Water fact | Sewer evidence | Sewer fact |
| --- | --- | --- | --- | --- |
| Steeplechase | Seacoast service line for 312 of 314 homes; the two without are 2021 and 2024 builds, newer than the inventory. FDOH: 109 Known Public, 1 Known Well (a 2004 septic permit). | `public`, `sua-lcrr`, 2024-11-12 | FDOH: 88 Known Septic (Health Department permits), no Known Sewer; the other homes are estimates. Under the rule, 88 of 314 is not the community. | left out |
| Horseshoe Acres | Seacoast service line for 150 of 150 homes. FDOH: 137 Known Public (122 from Seacoast's own service addresses, 2014). | `public`, `sua-lcrr`, 2024-11-12 | FDOH: 74 Known Septic; 2 "Known Sewer" are 2015 septic abandonments. | left out |
| Bay Hill Estates | County service lines (`wud-laterals`, 270 active in and around the community) end within 3 m of 248 of 254 homes and within 10 m of 252; the utility's own records (FDOH, 2014 and 2017) list all 254 homes as Known Public (151 "Palm Beach County Utility – potable", 100 "water service by agreement"). | `public`, `wud-laterals`, 2026-12-15 | City 2017 presentation, City Engineer's slide "Water, Sewer and Fire Flow – No Forced Hookups": the Bay Hill Estates area is labelled "Water and Fire Flow Only with Septic" (`pbg-annex-2017`, slide 20). FDOH: 65 Known Septic, no sewer of any grade. Pod 3's 34 unbuilt lots have an approved conceptual water and sewer plan with a lift station and gravity sewer (Resolution 46, 2025), so the new section is planned for sewer. | `septic`, `pbg-annex-2017`, 2017-10-25 |
| The Preserve | FDOH: all 194 homes Known Public from the county utility's own records (108 "combined" water and sewer accounts, 86 "water service by agreement"). The county lateral layer shows service lines in the area but none ending at a Preserve lot (their mapping does not reach these lots), so the lateral count is not used. | `public`, `flwmi`, 2026-12-15 | FDOH: 108 of 194 homes Known Sewer from Palm Beach County Utilities' own records ("COMBINED" water and sewer service), no Known Septic; 65 unknown; one Likely Septic (a potable-only account, 11157 Rockledge View Drive). | left out: 108 of 194 is not the whole community, and the other 86 are unknown, not septic |
| Rustic Lakes | FDOH Known grades from Health Department permits: 7 Known Well and 6 Known Public; the rest are estimates (16 Likely Well, 22 unknown). County service lines exist nearby (87 in the bounding box) but none ends at a Rustic Lakes lot. The City's 2017 slide labels the area "Water Wells with Septic". | `mixed`, `flwmi`, 2026-12-15 | City 2017 slide 20: the Rustic Lakes area is labelled "Water Wells with Septic". FDOH: 28 Known Septic; the one "Known Sewer" is a 2016 septic abandonment on a lot whose drinking water is a Known Well. | `septic`, `pbg-annex-2017`, 2017-10-25 |

The City's 2017 slide also shows what connection would have cost under a special
assessment (dollar figures, not for copy) and states "No Forced Hookups": connection was
voluntary.

## Listing scopes (Task 3)

Checked 2026-12-15 against the Ylopo feed (`portal.ylopo.com`), the same feed the site's
search uses. Code: `src/lib/estates/scopes.ts`; tests and fixture:
`src/lib/estates/scopes.test.ts`, `scripts/fixtures/estates-ylopo-2026-12-15.json`.
Listing feeds are a listings source only, never a fact source for the pages.

**Method.** Position first, names second. ZIPs 33412 and 33418 were swept: every active row
(default residential set: 217 and 336 rows; land: 17 and 14) and the newest sold rows (500
homes and 55/35 lots each, back to 2025-10 in 33412 and 2026-06 in 33418). Every row was
placed against the county outlines (`./geometry`, the feed's `addressStandard` position
first, as the page's own check reads it). Then each candidate name was run alone, active
and sold, homes and land, and kept only if every row it returned sat inside one of the
five outlines. None returned a row outside them.

**Autocomplete** (`portal.ylopo.com/api/1.0/autocomplete?q=<name>&partyWebsite=search.doyouneedahome.com`):

| Query | Entries returned (type: value, city) |
| --- | --- |
| Bay Hill / Bay Hill Estates | community: Bay Hill Estates (WPB); The Preserve At Bay Hill Estates (WPB); Bay Hill Estates - Stonewall Estates (WPB); Tghe Preserve At Bay Hill Estates (WPB). subdivision: Bay Hill Estates (WPB); The Preserve At Bay Hill Estates (WPB); Bay Hill Estates (Palm Beach Gardens) |
| Bayhill | community: Bayhill (WPB) |
| Bayhill Estates, Preserve at Bayhill | nothing |
| Preserve at Bay Hill | community: The Preserve At Bay Hill Estates; Tghe Preserve At Bay Hill Estates. subdivision: The Preserve At Bay Hill Estates (all WPB) |
| Stonewal, Stonewall | community: Bay Hill Estates - Stonewall Estates (WPB) |
| Rustic Lakes | community: Rustic Lakes (WPB). subdivision: Rustic Lakes (WPB); Rustic Lakes, Rustic Lakes Sec 2, Sec 3 (Miami) |
| Steeplechase | community: Steeplechase (PBG). subdivision: Steeplechase (PBG); Steeplechase (Coral Springs); Steeplechase / Polo Club (Boca Raton); Steeplechase At Eagle Tra (Coral Springs) |
| Horseshoe Acres | community: Horseshoe Acres (Boca Raton). subdivision: Horseshoe Acres (PBG); Horseshoe Acres West (PBG) |
| Kramer, Shenandoah | nothing in Palm Beach County |
| Pineapple Park | neighborhood: Pineapple Park / Ibis (WPB), which also returns Bay Hill Estates and Rustic Lakes; never used |

**Each name run alone** (rows returned: active homes / active land / sold homes / sold land;
every row inside the outline named):

| Location (city) | Returns |
| --- | --- |
| community Bay Hill Estates (WPB) | 8 / 0 / 11 / 0: 7 Bay Hill + 1 Preserve active; 6 + 5 sold |
| community The Preserve At Bay Hill Estates (WPB) | 1 / 0 / 1 / 0, Preserve |
| community Bay Hill Estates - Stonewall Estates (WPB) | 1 / 0 / 0 / 0, Bay Hill |
| community Tghe Preserve At Bay Hill Estates, community Bayhill (WPB) | 0 / 0 / 0 / 0 |
| subdivision Bay Hill Estates (WPB) | 11 / 0 / 18 / 1: 7 Bay Hill + 4 Preserve active |
| subdivision Bay Hill Estates (PBG) | 0 / 0 / 42 / 1: 24 Bay Hill + 18 Preserve sold (older closings) |
| subdivision The Preserve At Bay Hill Estates (WPB) | 0 / 0 / 3 / 0, Preserve |
| subdivision The Preserve At Bayhill (WPB) | sold 1: 7708 Maywood Crest Drive, Preserve (filed under no other name) |
| community / subdivision Rustic Lakes (WPB) | 1 / 1 / 0 / 1 and 2 / 2 / 0 / 1 |
| community / subdivision Rustic Lakes (PBG) | sold 1 and sold 3 (+1 lot) |
| community Steeplechase (PBG) | 6 / 2 / 38 / 0 |
| subdivision Steeplechase (PBG) | 5 / 2 / 37 / 1 |
| subdivision Horseshoe Acres West (PBG) | 1 / 0 / 9 / 0, **Steeplechase** (its plat is Horseshoe Acres West Replat) |
| subdivision Horseshoe Acres West Repl (Steeplechase) (PBG) | active 1: 8119 Man O War Road, Steeplechase (filed under no other name) |
| subdivision Steeplechase Horseshoe Acres West (PBG) | sold 1: 5564 Whirlaway Road, Steeplechase |
| subdivision Horseshoe Acres (PBG) | 0 / 1 / 15 / 1 |
| community Horseshoe Acres (PBG) | 0 / 0 / 9 / 1 |
| community Horseshoe Acres Club (PBG) | 0 / 1 / 0 / 0 |

**What the names do not do.** The provider's subdivision key is not the printed
subdivision: "Stonewal Estates" returns nothing, while "Bay Hill Estates" returns homes
printed "STONEWAL ESTATES" and "BAYHILL ESTATES". And Bay Hill Estates and The Preserve
cannot be told apart by name: Preserve homes are printed "BAYHILL ESTATES" (the Preserve's
own plat), "Bay Hill Estates" and community "BAY HILL ESTATES"; a Bay Hill home (11699
Blackwoods Lane) is printed "Bayhill Estates". So both scopes accept the whole name family
and the recorded plat line decides. Mailing cities: Bay Hill, The Preserve and Rustic Lakes
rows read West Palm Beach or Palm Beach Gardens (ZIP 33412); Steeplechase and Horseshoe
Acres rows read Palm Beach Gardens (ZIP 33418).

**Live probe of the finished scopes** (2026-12-15; each scope's `scopeProbeUrl`, the widget's
own six-row search, then the same search un-capped, then the sold searches):

| Scope | Active homes in scope | Widget probe (6 rows) | Active land | Sold homes accepted |
| --- | --- | --- | --- | --- |
| Steeplechase | 7, all inside | 6 shown, 0 hidden | 2 | 47 of 47 |
| Horseshoe Acres | 0 (empty) | empty | 1 (8267 Nashua Drive) | 15 of 15 |
| Bay Hill Estates | 9 of 13 returned; 4 Preserve hidden by the line | 4 shown, 2 Preserve hidden | 0 (empty) | 33 of 63 (30 are Preserve) |
| The Preserve | 4 of 11 returned; 7 Bay Hill hidden by the line | 2 shown, 4 Bay Hill hidden | 0 (empty) | 31 of 64 (33 are Bay Hill) |
| Rustic Lakes | 2, all inside | 2 shown | 2 | 3 of 3 |

Every in-outline active row the ZIP sweep found was returned by its scope. The 64 distinct
Bay Hill / Preserve sold rows split 33 / 31 by the plat lines, none in both, none in
neither. No returned row failed the name check (which would make a page read
"unavailable").

**Leak cases, tested** (`scopes.test.ts`): Preserve rows filed under Bay Hill names stay off
Bay Hill and the reverse; Ibis rows (including community "THE PRESERVE" in Pineapple Park /
Ibis) stay off Bay Hill, The Preserve and Rustic Lakes even when moved inside an outline;
Woodbine (Steeplechase east edge), Hidden Hollow and Square Lake (Horseshoe Acres), Vintage
Oaks (Bay Hill north end, Rustic Lakes), Avenir and Acreage rows stay out by name even when
moved inside; a nameless 1.15-acre lot on "86th N Road" whose MLS position is in The
Acreage but whose fallback geocode lands on Rustic Lakes' 86th Road North stays out; any
row with a matching name 50 m outside a line is hidden; "Horseshoe Acres West" rows never
reach Horseshoe Acres.

**Closed in Task 4 (bounded paging).** Bay Hill Estates and The Preserve share provider
names, so a widget that reads one page of six rows gets the neighbour's homes too, which
the line hides: on the probe date the Bay Hill widget showed 4 of its 9 homes and The
Preserve's 2 of its 4, and either would have shown the empty state if all six rows were the
neighbour's. Every estate homes and land scope is now `paged`: the page reads provider
pages of ten until six in-scope cards, a short page or five pages (`MAX_SCOPE_PAGES`), and
draws those cards itself (`readScopePages`, one read for the cards and the count). Live
re-run 2026-12-15: Bay Hill drew 6 cards from page 1 (7 of its 10 rows inside); The
Preserve read 2 pages (10 + 1 rows) and drew all 4 of its homes; both land sections read
one empty page. Both scopes are `verified`. Their full-search links still open both
communities, so every link to them names both: "Search Bay Hill Estates and The Preserve at
Bay Hill Estates together" (listings, land) and "View Recently Sold Homes in ..." (sold), from
`fullSearchCovers`.

**Row cap, re-tested 2026-12-15.** `abacoaScopes.ts` used to say the listings API returns at
most ten rows per page whatever `limit` says. It does not: `limit` is honoured up to 100
(Bay Hill homes limit 50 → 13 rows, the Abacoa hub limit 50 → 36, ZIP 33412 limit 100 →
100), and any limit above 100 is answered with 10 rows (101, 150 and 200 all gave 10). Page n
returns rows (n − 1) × limit + 1 onward (limit 10 pages 1 + 2 = the limit-50 answer, in
order; limit 6 pages 1 and 2 share no row), and a page past the end is empty (no "nearby"
fallback). Paged reads use ten rows a page.

Every estate scope also fails closed on a row with no map
position (`requirePosition`), since the shared names alone cannot place it. Also: a listing filed under a name no agent has used yet will be
missed until the name is added, and the sold sweep reaches back only to 2025-10 (33412) and
2026-06 (33418), so rarer older names may exist.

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
- Golf frontage: 194 of 298 Bay Hill lots touch a golf parcel (Task 2b); a per-lot list was
  not made. The Plat 3A (Pod 3) plans are now sourced to Resolution 46, 2025: 34 home sites,
  realigned roads, a preserve, an emergency gate on 120th Avenue North and a planned
  sewer system. The owner is a developer, so no name in copy.
- Drive times are a stated free-flow estimate (`osrm`), not a measured drive.
- Task 2b fix round 1: equestrian is filled from Sec. 78-159 / Table 21 except in the Bay
  Hill Estates PUD. Reading Ordinances 14 and 15, 2019 (the PUD's use list) would settle
  Bay Hill Estates and The Preserve.
- Task 2b: The Preserve's sewer (108 of 194 homes on county sewer by utility record, the
  rest unknown) and Steeplechase/Horseshoe Acres sewer (septic records for part of each)
  stay out under the rule; a later FDOH release or the utilities' own sewer GIS would settle
  them.
- Task 2b: the 2017 City slide is the newest whole-community statement on sewer for Bay
  Hill Estates and Rustic Lakes; the facts carry its date (2017-10-25) so copy can say "as of
  2017" or ask.

## Task 5 additions (2026-12-15)

- **Postal code for structured data (Steeplechase, Horseshoe Acres).** The parcel layer has no
  site ZIP, only the owner's mailing ZIP (`ZIP1`). For homesteaded parcels the owner lives at
  the property, so their mailing ZIP is the site's: Steeplechase (`SUBDIV_NAME = 'HORSESHOE ACRES WEST REPL'`,
  `HMSTD_FLG = 'Y'`) 259 of 263 in 33418; Horseshoe Acres (the unrecorded subdivision and the
  Shenandoah Addition) 121 of 125 in 33418 (`pao-parcels`, checked 2026-12-15). Used only as
  the pages' `postalCode` (structured data), not in visible copy.
- **BallenIsles link.** The brief names `/communities/ballenisles`; the site's BallenIsles page
  is `/communities/ballen-isles` (`src/lib/communities.ts`, and the redirect from
  `/new-communities/ballenisles-real-estate` in `next.config.ts`). The pages link there and claim
  no geographic relationship with it: none is in this file.

## CRM tags (Task 9, 2026-12-15)

Fixed before launch (spec ruling 3). The hub form (`EstatesShortlistInquiry` → `ClubInquiry` →
`ContactForm` → `/api/contact-requests`) sends slugs and keys only; `src/lib/estates/leadTags.ts`
looks the names up and drops anything else. No new automation.

- One `Community: <name>` per ticked batch-1 flagship: `Community: Steeplechase`,
  `Community: Horseshoe Acres`, `Community: Bay Hill Estates`,
  `Community: The Preserve at Bay Hill Estates`, `Community: Rustic Lakes`.
- One `Lifestyle: <label>` per ticked category: `Lifestyle: Rural and flexible acreage`,
  `Lifestyle: Luxury gated estate communities`, `Lifestyle: Equestrian properties`,
  `Lifestyle: Large-lot golf communities`, `Lifestyle: Established residential acreage`,
  `Lifestyle: Vacant land and custom home opportunities`.
- Every hub submission also carries what any community form carries: `Website Inquiry`,
  `Community Inquiry`, the topic's tag (`Listing Alert Request`, `Private Consultation Request`
  or `Showing Request`), `Palm Beach County Estates & Acreage — <topic>`, the attribution
  `Community: Palm Beach County Estates & Acreage` and `Channel: …`, and the phone-consent tag.
- Club rows on the hub (The Bear's Club) can be ticked, but like the country club hub they travel
  only in the message ("Communities being compared: …"); they make no tag. The country club hub
  has no per-club tag to map them to.
- Each tag is also a note line (`Community: Steeplechase.`), as the club interest answers are.
