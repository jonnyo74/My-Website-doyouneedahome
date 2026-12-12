# Boca West: research notes for the community page

Research only. All sources accessed **2026-12-12** unless noted. Companion data: `boca-west-villages.json` (38 villages).

Source grades: **[Official]** club, master association, county, statute. **[Realty]** bocawest.com, the site of Boca West Realty, LLC (on-site brokerage; it says it cannot offer club memberships). **[Third party]** anything else. Under `countryClubs.ts` rules brokerage pages are not evidence, so [Realty] and [Third party] items need confirmation before they appear on the page, or John's call to accept [Realty].

## 0. Read first

1. **The village count is reconciled.** The master association's representative roster lists 56 residential associations plus Boca West Club (57 lines). The realty and county data group them into **38 named villages** (18 extra lines are sub-associations: Bridgewood +5, Lakewood Midrise +3, Willow Wood +3, Lakewood Gardens +2, Peppertree +2, Fairway Point +1, Laurel Oaks +1, Sabal Lake +1). 38 + 18 = 56. "55" on the club site is probably an older count from before Akoya (inference). The governance page words it as 56 villages including the Club, which does not match its own roster by one. One third party says 54.
2. **County parcels check out.** The 38 villages hold **3,482** residential parcels/units. The master association says 3,493 units/homes. Gap of 11 not explained.
3. **Boca West is unincorporated Palm Beach County** (county situs CITY = "Unincorporated"; no municipality polygon at the clubhouse), with a Boca Raton mailing address, ZIP 33434. The City of Boca Raton recertification program should not be cited for it.
4. **Court-count and dining figures on the existing site are stale** (`communities.ts` boca-west: "six restaurants, 30 hydro tennis courts"). See section 5.
5. **Joining fee changed on 2026-10-01** per the on-site brokerage (section 6). No figures go on the page.

## 1. History

| Fact | Source | Grade |
|---|---|---|
| Arvida built a golf course here in the late 1960s as a remote country club for Boca Raton Hotel guests; first condos opened 1974. | https://bocahistory.org/virtual-exhibition/those-were-the-days/ (section "Westward Ho") | Historical society |
| Arvida paid for the Glades Road Turnpike interchange (1961) with Boca West in view. | same | Historical society |
| Arvida began developing the community in 1971. | https://www.bocawestcc.org/wp-content/uploads/2018/10/article-BocaWestCC-The-Real-Deal-South-Florida-Real-Estate-News-072115-boca-raton-country.pdf (The Real Deal, 2015-07-21, reposted by the club) | Press |
| Club facilities owned by the membership since 1991. | https://www.bocawestcc.org/ | Official |
| 15-member Board of Governors elected by members. | https://www.bocawestcc.org/ | Official |
| Akoya (2019) was billed as the first new residential construction in about 20 years. | https://therealdeal.com/miami/2014/06/23/akoya-at-boca-west-developer-starts-site-preparation | Press |

**Phases:** no official phase list found. County year-built data shows the order: Cedarwood/Bridgewood/Lakewood/Courtside/Willow Wood in the 1970s to 1981; most villas, townhomes and patio homes 1980-1988; Fairway Point 1988-1995; Akoya 2019.

**Renovations**
- 2015: $50M project announced; clubhouse demolished for a 120,000 sq ft Golf & Activities Center, completion slated Dec 2016. (The Real Deal PDF above.)
- Lifestyle & Racquet Center / aquatics expansion, early 2020s. **Conflict on cost:** $45M (bocawest.com posts) vs $70M investment program (bocawest.com racquets post and another post). Size: 110,000 sq ft lifestyle center; 72,000 sq ft fitness (different measures).
- Pickleball Club and tennis upgrades, $20M, opened May 2026. [Realty] https://bocawest.com/boca-west-announces-20-million-racquets-complex-featuring-premier-pickleball-facilities/
- Course 1 rebuild by Fry/Straka, groundbreaking item dated 2026-04-06. https://www.frystraka.com/news/boca-west-2026-04-06 (architect). Part of a $95M capital plan, completion expected Dec 2026 [Realty] https://bocawest.com/boca-west-breaks-ground-course-1-as-part-of-95m-investment/ . **UNVERIFIED whether it has opened as of 2026-12-12.** Do not say it is open.
- New Glades Road entrance planned; renderings dated 2026-11-24. https://bocawestmaster.com/glades-rd-entrance/ (Official). Timing not stated.

**Size**
- Acreage: **1,400** (https://www.bocawestcc.org/experience/ , Official). **Conflict:** The Real Deal 2014 says 2,000. Use 1,400.
- Residences: 3,493 units/homes (https://bocawestmaster.com/governance/ , Official); 3,482 county residential parcels; club says nearly 3,500 families and more than 6,000 residents; 2015 press said about 3,400 families; an undated club FAQ said about 3,400 memberships.

## 2. Village directory

Sources: names, descriptions and unit counts from https://bocawest.com/neighborhoods/ (and each village page) [Realty] and https://bocawestmaster.com/homes-and-villages/ ; association roster from https://bocawestmaster.com/your-village-bwma-representatives/ ; management company from https://bocawestmaster.com/your-management-company/ [Official]; built, homes and ownership from the county parcel layer [Official]. Management assignments change, so verify before quoting. Personal names and contacts were deliberately left out.

Ownership is from the county property-use code (Condominium vs Townhouse / Single Family). "Townhome" in marketing does not mean fee simple: Courtside, Brookwood, Quail Hollow, Pinelake, Arbor Lake and others are legally condominiums. Homes = county residential parcels.

| Village | Home type | Ownership | Built (county) | Homes | Setting | Management | Associations on BWMA roster | Source |
|---|---|---|---|---|---|---|---|---|
| Akoya | 10-story condo building, 12 floor plans, 2-4 bedrooms | Condominium | 2019 | 113 | Golf and lake views | KW Property Management | Akoya | [page](https://bocawest.com/neighborhoods/akoya-boca-west/) |
| Arbor Lake | Townhome/villa style, 2 bed/2 bath | Condominium | 1980 | 46 | Lake and golf views | Excel Property Management | Arbor Lake | [page](https://bocawest.com/neighborhoods/arbor-lake-villas/) |
| Baywood | Attached 1-2 story villas, 3-4 bed, private pools | Fee-simple townhouse/villa with HOA | 1982-1989 | 71 | Golf or water views; NW area by Dye IV | Lang Management | Baywood | [page](https://bocawest.com/neighborhoods/baywood/) |
| Bridgewood | Villas, townhomes and mid-rise condos | Condominium | 1974-1979 | 368 | Two private lakes, walking path; near Glades entrance side | Bridgewood Management Co. | MR I, MR II, TH I, TH II, TH III, Villas (6) | [page](https://bocawest.com/neighborhoods/bridgewood/) |
| Brookwood | Two-story townhome-style, upper and lower residences, 2/2 | Condominium | 1980 | 44 | Lake and golf views; community pool | Residential Management Concepts | Brookwood | [page](https://bocawest.com/neighborhoods/brookwood/) |
| Cedar Glen | Single-family patio homes, 1-2 story, 3-4 bed | Fee-simple single-family with HOA | 1984-1987 | 50 | Fairway views (NW, Dye IV area); private pools | Mahogany Services | Cedar Glen | [page](https://bocawest.com/neighborhoods/cedar-glen/) |
| Cedarwood | Single-family homes, 2-4 bed | Fee-simple single-family with HOA | 1977-1980 (one record 2019) | 33 | Many view Fazio II; private pools | Excel Property Management | Cedarwood | [page](https://bocawest.com/neighborhoods/cedarwood/) |
| Chapel Creek | Patio homes, 3-4 bed, 2,900-4,000 sq ft | Fee-simple single-family with HOA | 1984-1985 | 37 | Dye IV; golf or water views | Mahogany Services | Chapel Creek | [page](https://bocawest.com/neighborhoods/chapel-creek/) |
| Charter Cay | Plantation-style 2-story residences, 2,500-3,000 sq ft | Condominium | 1986-1987 | 52 | Garden, lake or golf views; pool | Residential Management Concepts | Charter Cay | [page](https://bocawest.com/neighborhoods/charter-cay/) |
| Clubside Villas | Plantation-style 2-story residences, 2,400-3,400 sq ft | Condominium | 1987-1989 | 107 | Palmer III or lake views; pools | Lang Management | Clubside | [page](https://bocawest.com/neighborhoods/clubside-villas/) |
| Courtside | Two-story condos (marketed as townhomes), 1-3 bed | Condominium | 1977-1979 | 47 | Garden, lake, golf; walk to main clubhouse; pool | Excel Property Management | Courtside | [page](https://bocawest.com/neighborhoods/courtside/) |
| Cypress Point Villas | Semi-detached and a few detached homes, 2-5 bed | Fee-simple townhouse/villa with HOA | 1983 | 51 | Fazio II fairway/water views; pools | Residential Management Concepts | Cypress Point | [page](https://bocawest.com/neighborhoods/cypress-point-villas/) |
| Cypress Walk | Attached 1-2 story townhomes, 3-5 bed | Fee-simple townhouse/villa with HOA | 1984 | 43 | Golf or water views; Fazio II area | Mahogany Services | Cypress Walk | [page](https://bocawest.com/neighborhoods/cypress-walk/) |
| Fairway Oaks | Attached 1-2 story villas, 3-4 bed, private pools | Fee-simple townhouse/villa with HOA | 1981 | 34 | Golf or water views | Residential Management Concepts | Fairway Oaks | [page](https://bocawest.com/neighborhoods/fairway-oaks/) |
| Fairway Point | Three 8-story condo buildings, 3 bed/3 bath | Condominium | 1988-1995 | 89 | Palmer III and water views | Self-managed: Fairway Point Condo Assn. | Fairway Point I, II (2); management page also lists a Bldg III | [page](https://bocawest.com/neighborhoods/fairway-point/) |
| Island Court | Attached villas, 4 per building, 1-2 story | Fee-simple townhouse/villa with HOA | 1987-1988 | 40 | Dye IV, water or tropical views; private pools | Mahogany Services | Island Court | [page](https://bocawest.com/neighborhoods/island-court/) |
| Lakewood Gardens | Two-story garden condos, 2-3 bed | Condominium | 1977-1979 | 94 | Golf, water or garden views | Lakewood Management Co. (Gardens III: Residential Management Concepts) | Garden I, II, III (3) | [page](https://bocawest.com/neighborhoods/lakewood-gardens/) |
| Lakewood Midrise | Mid-rise condos, 2-3 bed | Condominium | 1976 | 350 | Palmer I; golf and lake views; pool | Lakewood Management Co. | Midrise I, II, III, IV (4) | [page](https://bocawest.com/neighborhoods/lakewood-midrise/) |
| Laurel Oaks | Mid-rise condos with elevators | Condominium | 1980-1985 | 200 | Garden, lake or golf views; pool | 100-300: KW Property Management; 400 (Laurel Oaks IV): Residential Management Concepts | Laurel Oaks, Laurel Oaks IV (2) | [page](https://bocawest.com/neighborhoods/laurel-oaks/) |
| Mahogany Bend | Custom single-family homes | Fee-simple single-family with HOA | 1983-1987 | 39 | Dye IV or water views; private pools | Mahogany Services | Mahogany Bend | [page](https://bocawest.com/neighborhoods/mahogany-bend-of-boca-west/) |
| Oakbrook | Custom single-family homes, 3,600-10,000 sq ft | Fee-simple single-family with HOA | 1978-2013 (custom lots, staggered) | 42 | Palmer III and private lake; own guard gate | Lang Management | Oakbrook | [page](https://bocawest.com/neighborhoods/oakbrook/) |
| Peppertree | Villa-style condos, 1,400-2,000 sq ft | Condominium | 1979-1980 | 208 | Golf course or lakes; pool | Residential Management Concepts | Peppertree I, II, III (3) | [page](https://bocawest.com/neighborhoods/peppertree/) |
| Pinelake | Townhome-style condos, 1-2 story, 2-3 bed | Condominium | 1978 | 64 | Garden, lake and golf views; pool | Residential Management Concepts | Pinelake | [page](https://bocawest.com/neighborhoods/pinelake/) |
| Plantation Colony | Plantation-style residences with wrap porches | Condominium | 1983-1985 | 119 | Around Palmer III; pool | Campbell Management | Plantation Colony | [page](https://bocawest.com/neighborhoods/plantation-colony/) |
| Planters Point | Attached townhomes, private pools | Fee-simple townhouse/villa with HOA | 1986-1987 | 48 | Dye IV, water or tropical views | Mahogany Services | Planters Point | [page](https://bocawest.com/neighborhoods/planters-point/) |
| Quail Hollow | Two-story townhome-style, upper and lower, 2-5 bed | Condominium | 1981 | 65 | Lake views; pool | Excel Property Management | Quail Hollow | [page](https://bocawest.com/neighborhoods/quail-hollow/) |
| Sabal Lake | 1-2 story plantation-style condos and townhomes | Condominium | 1984-1989 | 108 | Dye IV, lakes and lagoons; pool | East: Excel Property Management; West: Concierge Property Solutions | Sabal Lake, Sabal Lake West (2) | [page](https://bocawest.com/neighborhoods/sabal-lake/) |
| The Cove | Two floor plans, about 1,700 sq ft, 2 bed+den or 3 bed | Condominium | 1987-1991 | 76 | Mostly golf views, some lake; walk to clubhouse; pool | Excel Property Management | Cove | [page](https://bocawest.com/neighborhoods/the-cove/) |
| The Island | Custom single-family estates, gated enclave | Fee-simple single-family with HOA | 1985-2013 (custom lots, staggered) | 12 | Golf (Dye IV) and water | Lang Management | Island | [page](https://bocawest.com/neighborhoods/the-island/) |
| The Pointe | Single-family homes, 1-2 story, private pools | Fee-simple single-family with HOA | 1983-1987 | 33 | Many view Fazio II fairways | Lang Management | Pointe | [page](https://bocawest.com/neighborhoods/the-pointe/) |
| Waters Bend | Attached one-story villas, 2-3 bed | Fee-simple townhouse/villa with HOA | 1984-1986 | 54 | Lake and fairway views; pool. Club page says Fazio II, but map position is among Dye IV holes | Excel Property Management | Waters Bend | [page](https://bocawest.com/neighborhoods/waters-bend/) |
| Waters Edge | Attached villas plus detached patio homes | Fee-simple townhouse and single-family with HOA | 1986-1989 | 81 | Fazio II; lake and fairway views; pool | Castle Group | Waters Edge | [page](https://bocawest.com/neighborhoods/waters-edge/) |
| Waters Reach | Attached 1-2 story villas, 2-3 bed | Fee-simple townhouse/villa with HOA | 1982-1984 | 54 | Dye IV; lake and fairway views; pool | Mahogany Services | Waters Reach | [page](https://bocawest.com/neighborhoods/waters-reach/) |
| Wedgewood | Patio homes, 3,200 to 4,000+ sq ft, guard-gated | Fee-simple single-family with HOA | 1986-1988 | 43 | Dye IV fairway and water | Excel Property Management (from July 1, 2025) | Wedgewood | [page](https://bocawest.com/neighborhoods/wedgewood/) |
| Willow Wood | Garden condos and three mid-rise buildings | Condominium | 1979-1983 | 410 | East side near East entrance; large village pool | Gardens, MR II, MR III: Castle Group; MR I: Excel | Gardens, Midrise I, II, III (4) | [page](https://bocawest.com/neighborhoods/willowwood/) |
| Wind Key | Attached townhomes, 4 per building, private pools | Fee-simple townhouse/villa with HOA | 1985-1990 | 31 | Dye IV, water or tropical views | Excel Property Management | Wind Key | [page](https://bocawest.com/neighborhoods/wind-key/) |
| Woodbridge | Single-family homes | Fee-simple single-family with HOA | 1980-1981 (single records 1970, 1996, 1997) | 54 | Fazio II fairway or lake views; community pool | Hawk-Eye Management | Woodbridge | [page](https://bocawest.com/neighborhoods/woodbridge/) |
| Woodcrest | Attached 1-2 story townhomes, 3 bed | Fee-simple townhouse/villa with HOA | 1980 | 72 | Palmer III and water views | Mahogany Services | Woodcrest | [page](https://bocawest.com/neighborhoods/woodcrest/) |

**Unit-count conflicts (county vs realty page):** Bridgewood 368 vs 370 and 371; Lakewood Midrise 350 vs 354; Courtside 47 vs 48; Mahogany Bend 39 includes 1 vacant lot. All other villages with a published count match. The master association villages page also carries a second "Oakbrook" entry (220 patio homes) that contradicts the 42-home entry and appears to be a copy error; county shows 42.

**Name traps**
- The Pointe is recorded as "Cypress Point Patio Homes"; Cypress Point Villas is a different village. Association name: Pointe at Boca West.
- Courtside is recorded as "Hammocks I at Boca West Cond". Match inferred from 47 units, 1977-79, Boca West Dr addresses, and a realty Courtside listing at 20313 Boca West Drive. Confirm before relying on it.
- Wedgewood is recorded as "Boca West Par E-4"; Planters Point as "Boca West Par I-4 Repl"; Woodcrest as "Hamlet C at Boca West".
- Sabal Lake includes Sabal Lake West.

**Not Boca West** (inside the search box, excluded): Fox Landing, Woodfield Hunt Club I and II, Woodfield Country Club parcels, Estancia / Via Verde, Boca Tierra, Glen Oaks, Glades Landing, Woodlands (New Floresta), Boca Madera, Carriage Homes, Stratford Green, Devon Place, Hamilton Place, Princeton Estates, Boca Grove Plantation, Saint Andrews School, Glades Road commercial plats. Exclusion rests on association ownership names and map position.

## 3. County GIS: plats, streets, boundary

**Layer used** (Palm Beach County ArcGIS Online org, data edited Dec 2026):
`https://services1.arcgis.com/ZWOoUZbtaYePLlPw/ArcGIS/rest/services/Parcels_and_Property_Details_WebMercator/FeatureServer/0/query`
Key fields: `SUBDIV_NAME, STREET_NAME, STREET_SUFFIX_ABBR, STREET_NUMBER, YRBLT, PROPERTY_USE, PARID`.
The usual `gis.pbcgov.org .../Parcels/PARCEL_INFO/MapServer/4` reset the connection from this machine on 2026-12-12; this layer was used instead. `SUBDIV_NAME` values are truncated at 40 characters, so match them exactly as written below.

**Residential where-clause** (tested: 3,482 records; add `outSR=4326&returnGeometry=true&f=geojson`, page at 2,000):

```
SUBDIV_NAME IN ('AKOYA AT BOCA WEST COUNTRY CLUB CONDO','ARBOR LAKE AT BOCA WEST COND','BAY WOOD AT BOCA WEST','BAY WOOD PL 2 AT BOCA WEST','BOCA WEST PAR E-4','BOCA WEST PAR I-4 REPL','BOCA WEST PAR I-4 REPL, REPL','BOCA WEST REPLAT OF HAMLET S AS IN PB 29','BOCA WEST VILLAGE OF WILLOWWOOD','BRIDGEWOOD MID-RISE COND I & II','BRIDGEWOOD TOWNHOUSE COND I II & III AS','BRIDGEWOOD VILLA COND AS IN DECL IN','BROOKWOOD OF BOCA WEST COND DECL DILED 3','CEDAR GLEN IN BOCA WEST PAR H4','CEDARWOOD OF BOCA WEST','CHAPEL CREEK','CHARTER CAY COND DECL FILED 6-30-86 IN O','CLUBSIDE AT BOCA WEST','CLUBSIDE COND DECL FILED 8-21- 87 IN OR5','COVE AT BOCA WEST','COVE AT BOCA WEST COND DECL FILED 11-5-8','CYPRESS POINT PATIO HOMES BOCA WEST','CYPRESS POINT PATIO HOMES PH 11-A BOCA W','CYPRESS POINT PATIO HOMES PH II B BOCA W','CYPRESS POINT PATIO HOMES PH IIB BOCA WE','CYPRESS POINT VILLAS OF BOCA WEST','CYPRESS WALK AT BOCA WEST','FAIRWAY OAKS AT BOCA WEST','FAIRWAY POINT COND & COND II 8/13/88 IN','GARDENS OF LAKEWOOD COND I,II  & III AS','HAMLET C AT BOCA WEST PL 1','HAMLET C AT BOCA WEST PL 2','HAMLET C AT BOCA WEST PL 3','HAMMOCKS I AT BOCA WEST COND AS IN DECL','ISLAND AT BOCA WEST','ISLAND COURT AT BOCA WEST','LAKEWOOD MIDRISE COND I,II, III & IV AS','LAUREL OAKS & LAUREL OAKS 400  COND DECL','MAHOGANY BEND OF BOCA WEST PARCELS C-4 &','OAKBROOK OF BOCA WEST','OAKBROOK OF BOCA WEST PUD REPL IN','OAKBROOK OF BOCA WEST REPL 1','PEPPERTREE OF BOCA WEST','PINELAKE COND AS IN DECL IN','PLANTATION COLONY','PLANTATION COLONY OF BOCA WEST COND DECL','QUAIL HOLLOW COND DECL FILED 4-16-81','SABAL LAKE OF BOCA WEST','SABAL LAKE OF BOCA WEST COND DECL FILED','SABAL LAKE PL 2 AT BOCA WEST PAR A-4 REP','SABAL LAKE WEST OF BOCA WEST COND DECL F','VILLAGE OF PEPPERTREE COND I,  II & III','VILLAGE OF WOODBRIDGE COND DECL FILED 6-','WATERS BEND AT BOCA WEST','WATERS EDGE AT BOCA WEST PL 1','WATERS EDGE AT BOCA WEST PL 2','WATERS EDGE AT BOCA WEST PL 3','WATERS REACH AT BOCA WEST PH 1','WATERS REACH AT BOCA WEST PH 2 REPL 1','WATERS REACH AT BOCA WEST PH II','WATERS REACH AT BOCA WEST PH III','WILLOW WOOD MIDRISE COND I,II  & III DEC','WILLOWWOOD GARDENS COND DECL FILED 11-7-','WIND KEY AT BOCA WEST','WOODBRIDGE DRIVE EXTENSION PH II BOCA WE') AND PROPERTY_USE IN ('SINGLE FAMILY','TOWNHOUSE','CONDOMINIUM','VACANT')
```

**Whole-club outline** (3,736 records): same `SUBDIV_NAME IN (...)` list without the PROPERTY_USE filter, plus these common, golf and infrastructure plats:
`BENT CREEK OF BOCA WEST`, `BOCA WEST COUNTRY CLUB ENTRANCE SECTION`, `BOCA WEST DRIVE OF BOCA WEST`, `BOCA WEST MAINT FACILITY`, `BOCA WEST PUD MASTER PL 1`, `BOCA WEST PUD MASTER PL 2`, `BOCA WEST RECREATIONAL POD SITE 1 REPL P`, `BOCA WEST RECREATIONAL POD SITE 2 REPL 2`, `BOCA WEST RECREATIONAL POD SITE 2 REPL P`, `BOCA WEST RECREATIONAL POD SITE 3 PUD`, `BOCA WEST REPL`, `BOCA WEST-HAMLET X AS IN`, `EAST GATE ENTRANCE-BOCA WEST`, `GOLFSIDE DRIVE PH 2 BOCA WEST`, `GOLFSIDE DRIVE-BOCA WEST`, `LAKEWOOD OF BOCA WEST AS IN`

**Spatial alternative:** envelope `-80.1715,26.3675,-80.1450,26.3955` (4,653 records) includes neighbors, so filter by name.

**Village plats, streets and house-number ranges** (centroid is the average of parcel centroids, for map pins)

| Village | Plat / subdivision names (SUBDIV_NAME) | Residential streets and number ranges | Centroid lat, lon |
|---|---|---|---|
| Akoya | AKOYA AT BOCA WEST COUNTRY CLUB CONDO | Boca West Dr 20155 | 26.37775, -80.1636 |
| Arbor Lake | ARBOR LAKE AT BOCA WEST COND | Boca West Dr 19981-20071 | 26.37925, -80.16358 |
| Baywood | BAY WOOD AT BOCA WEST; BAY WOOD PL 2 AT BOCA WEST | Bay Cove Dr 19604-19736; Bay View Rd 19484-19598 | 26.3899, -80.15999 |
| Bridgewood | BOCA WEST REPLAT OF HAMLET S AS IN PB 29; BRIDGEWOOD MID-RISE COND I & II; BRIDGEWOOD TOWNHOUSE COND I II & III AS; BRIDGEWOOD VILLA COND AS IN DECL IN | Bridgewood Ct 101-503; Bridgewood Dr 601-2907; Bridgewood Pl 801-1206 | 26.3725, -80.16441 |
| Brookwood | BROOKWOOD OF BOCA WEST COND DECL DILED 3 | Boca West Dr 19867-19951 | 26.38104, -80.16353 |
| Cedar Glen | CEDAR GLEN IN BOCA WEST PAR H4 | Cedar Glen Dr 19277-19531 | 26.39131, -80.16841 |
| Cedarwood | CEDARWOOD OF BOCA WEST | Cedarwood Cir 7505-7721 | 26.37014, -80.15635 |
| Chapel Creek | CHAPEL CREEK | Chapel Creek Dr 19175-19427 | 26.39205, -80.16639 |
| Charter Cay | CHARTER CAY COND DECL FILED 6-30-86 IN O | Planters Blvd 19848-19891 | 26.38084, -80.15603 |
| Clubside Villas | CLUBSIDE AT BOCA WEST; CLUBSIDE COND DECL FILED 8-21- 87 IN OR5 | Clubside Dr 21156-21267 | 26.37767, -80.15396 |
| Courtside | HAMMOCKS I AT BOCA WEST COND AS IN DECL | Boca West Dr 20241-20369 | 26.37684, -80.16151 |
| Cypress Point Villas | CYPRESS POINT VILLAS OF BOCA WEST | Linksview Dr 20394-20562; Linksview Way 20476-20571 | 26.37287, -80.15287 |
| Cypress Walk | CYPRESS WALK AT BOCA WEST | Woodbridge Dr 6681-6790 | 26.37135, -80.14924 |
| Fairway Oaks | FAIRWAY OAKS AT BOCA WEST | Fairfax Dr 20125-20185; Melbourne Ln 7130-7186; Northcote Dr 20100-20190 | 26.38229, -80.15795 |
| Fairway Point | FAIRWAY POINT COND & COND II 8/13/88 IN | Fairway Oaks Dr 20290-20320 | 26.38032, -80.15937 |
| Island Court | ISLAND COURT AT BOCA WEST | Island Court Dr 19436-19671 | 26.38599, -80.1627 |
| Lakewood Gardens | GARDENS OF LAKEWOOD COND I,II  & III AS | Lakeside Blvd 7671-7809 | 26.38162, -80.16643 |
| Lakewood Midrise | LAKEWOOD MIDRISE COND I,II, III & IV AS | Lakeside Blvd 7738-7847 | 26.37963, -80.16745 |
| Laurel Oaks | LAUREL OAKS & LAUREL OAKS 400  COND DECL | Boca West Dr 20080-20110 | 26.38239, -80.15007 |
| Mahogany Bend | MAHOGANY BEND OF BOCA WEST PARCELS C-4 & | Mahogany Bend Ct 7323-7499; Mahogany Bend Pl 7405-7564 | 26.39199, -80.16169 |
| Oakbrook | OAKBROOK OF BOCA WEST; OAKBROOK OF BOCA WEST PUD REPL IN; OAKBROOK OF BOCA WEST REPL 1 | Oakbrook Cir 19600-19808; Oakbrook Ct 19649-19682 | 26.38387, -80.16022 |
| Peppertree | PEPPERTREE OF BOCA WEST; VILLAGE OF PEPPERTREE COND I,  II & III | Sawgrass Cir 19580-19670; Sawgrass Ct 19910-19930; Sawgrass Dr 19480-19870; Sawgrass Ln 19880-20070 | 26.38686, -80.15622 |
| Pinelake | PINELAKE COND AS IN DECL IN | Bridgewood Dr 3101-3810 | 26.3704, -80.1614 |
| Plantation Colony | PLANTATION COLONY; PLANTATION COLONY OF BOCA WEST COND DECL | Rain Forest Dr 6895-7139; Trevi Way 19919-19963 | 26.38114, -80.15349 |
| Planters Point | BOCA WEST PAR I-4 REPL; BOCA WEST PAR I-4 REPL, REPL | Planters Point Dr 19480-19624 | 26.38848, -80.16761 |
| Quail Hollow | QUAIL HOLLOW COND DECL FILED 4-16-81 | Boca West Dr 19657-19833 | 26.38326, -80.16389 |
| Sabal Lake | SABAL LAKE OF BOCA WEST; SABAL LAKE OF BOCA WEST COND DECL FILED; SABAL LAKE PL 2 AT BOCA WEST PAR A-4 REP; SABAL LAKE WEST OF BOCA WEST COND DECL F | Sabal Lake Dr 19173-19411 | 26.39233, -80.15771 |
| The Cove | COVE AT BOCA WEST; COVE AT BOCA WEST COND DECL FILED 11-5-8 | Boca West Dr 20220 | 26.37768, -80.15979 |
| The Island | ISLAND AT BOCA WEST | Wood Duck Dr 7601-7757 | 26.38635, -80.16662 |
| The Pointe | CYPRESS POINT PATIO HOMES BOCA WEST; CYPRESS POINT PATIO HOMES PH 11-A BOCA W; CYPRESS POINT PATIO HOMES PH II B BOCA W; CYPRESS POINT PATIO HOMES PH IIB BOCA WE | Links Cir 20554-20607; Linksview Cir 20557-20658; Woodbridge Dr 6802-6872 | 26.37114, -80.15236 |
| Waters Bend | WATERS BEND AT BOCA WEST | Waters Bay Ct 19658; Waters End Dr 19649-19674; Waters Pond Ln 19682-19707 | 26.38391, -80.16907 |
| Waters Edge | WATERS EDGE AT BOCA WEST PL 1; WATERS EDGE AT BOCA WEST PL 2; WATERS EDGE AT BOCA WEST PL 3 | Waters Edge Cir 20030-20051; Waters Edge Dr 20011-20174; Waters Edge Ln 20032-20053 | 26.37819, -80.14928 |
| Waters Reach | WATERS REACH AT BOCA WEST PH 1; WATERS REACH AT BOCA WEST PH 2 REPL 1; WATERS REACH AT BOCA WEST PH II; WATERS REACH AT BOCA WEST PH III | Waters Ct 19489; Waters Curve Way 19443; Waters Reach Ln 19434-19470; Waters Reach Trl 19371-19425 | 26.39278, -80.16441 |
| Wedgewood | BOCA WEST PAR E-4 | Rexford Rd 7432-7648 | 26.38965, -80.16359 |
| Willow Wood | BOCA WEST VILLAGE OF WILLOWWOOD; WILLOW WOOD MIDRISE COND I,II  & III DEC; WILLOWWOOD GARDENS COND DECL FILED 11-7- | Willow Wood Dr 6670-6904 | 26.37612, -80.1505 |
| Wind Key | WIND KEY AT BOCA WEST | Wind Key Dr 7719-7838 | 26.38431, -80.16645 |
| Woodbridge | VILLAGE OF WOODBRIDGE COND DECL FILED 6-; WOODBRIDGE DRIVE EXTENSION PH II BOCA WE | Woodbridge Cir 6996-7202; Woodbridge Ct 7079-7153; Woodbridge Dr 20497-20537; Woodbridge Ln 20383-20469; Woodbridge Way 20597-20634 | 26.37223, -80.15498 |
| Woodcrest | HAMLET C AT BOCA WEST PL 1; HAMLET C AT BOCA WEST PL 2; HAMLET C AT BOCA WEST PL 3 | Bondsberry Ct 7400-7500; Saywood Trl 19930-19942; Woodmont Ct 7332-7435 | 26.38119, -80.16083 |

**MLS scope warnings**
- 55 residential street names. **Boca West Dr is shared** by Akoya, Arbor Lake, Brookwood, Courtside, Cove, Laurel Oaks and Quail Hollow, so split by house number. Bridgewood Dr is shared by Bridgewood and Pinelake (3101-3810). Woodbridge Dr is shared by Cypress Walk, The Pointe and Woodbridge.
- MLS subdivision text is typed by agents and will not necessarily match plat names. **Not checked against MLS** (portal was off limits). Search on both village and plat names.
- Street-name collisions elsewhere were not tested; restrict by ZIP 33434 / polygon.

**Boundary, entrances, clubhouse**
- Extent of club parcels: west -80.17069, south 26.36866, east -80.14573, north 26.39421. Bounded roughly by Yamato Rd (north), Glades Rd (south), Florida's Turnpike (west) and Jog Rd (east, stepped in at the northeast). Road description from the realty master site plan.
- Site plan image (for orientation, do not republish): https://bocawest.com/wp-content/uploads/2026/12/2026-boca-west-site-map-plan-min.jpg
- Clubhouse / club address: 20583 Boca West Dr, county situs point **26.37553, -80.15686** (PCN 00424716260010000). The point is a large parcel address point, so check against aerial before pinning a building.
- Main entrance: Glades Rd (south). Nearby county points: 20540 Country Club Blvd (master association) 26.3716, -80.1583; 7763 Glades Rd (sales center) 26.3715, -80.1588.
- East entrance: Jog Rd. 20590 Boca West Dr, "East Gate Entrance" plat, 26.37948, -80.14768.
- North entrance: Yamato Rd, about 26.3941, -80.1566. **APPROXIMATE** (association common parcel and site plan position).
- Three 24/7 staffed gatehouses: https://bocawest.com/community/masters-association/ [Realty]. Oakbrook and Wedgewood are described as having their own guarded entries.
- Situs layer for address points: `.../Situs%20Addresses/FeatureServer/0`. Municipality test layer: https://maps.co.palm-beach.fl.us/arcgis/rest/services/OpenData/Boundaries_Open_Data/MapServer/5

## 4. Golf

Official names: **Palmer I, Fazio II, Palmer III, Dye IV** (https://www.bocawestcc.org/amenities/ , Official). Four 18-hole courses, 72 holes.

| Course | Original (third party) | Later design | Year in club copy | Current yardage [Realty] |
|---|---|---|---|---|
| Palmer I (Course 1) | Desmond Muirhead, 1969 | Arnold Palmer with Ed Seay, 1997; **Fry/Straka rebuild from 2026** | "Built and opened" 1997 | 4,319-6,838 (pre-rebuild); rebuild 7,300 |
| Fazio II | Desmond Muirhead, 1971 | Tom Fazio (1997), then Jim Fazio (2005) | 2005 | 4,345-6,622 |
| Palmer III | Bruce Devlin and Robert von Hagge, 1974 | Arnold Palmer with Ed Seay, 1999 | 1999 | 4,096-6,449 |
| Dye IV | Joe Lee, 1982 | Pete Dye | 2006 | 4,193-6,697 |

- Original architects come only from third-party databases: https://www.golfpass.com/travel-advisor/courses/1885-boca-west-country-club-palmer-i (also 1868 Fazio II, 1876 Palmer III) and https://foretee.com/courses/florida/boca-raton/usa/boca-west-country-club---fazio-ll/2127 . **UNVERIFIED** by any club source. Another directory (privateiq.golf, seen in search summary only) credits Joe Lee for all four.
- Club wording such as "built and opened in 1997" for Palmer I means the Palmer redesign; golf existed on the site in the late 1960s. Do not present Palmer, Fazio or Dye as original architects.
- Fry/Straka was engaged (2022) for a plan covering all four courses over about six years. https://theentelgroup.com/blog/history-of-boca-west-country-club-from-1971-to-today [Third party]; search summaries of Boca Raton Tribune (https://www.bocaratontribune.com/?p=107042).
- Course colors on the site plan (matched to village descriptions, inferred): red = Dye IV (northwest), yellow = Palmer III (central/north-east), orange = Palmer I (west), magenta = Fazio II (southeast).
- **Practice:** driving range with 50 tees, four-acre short game area (club amenities page, may predate the rebuild); Mr. D's Drive Suites with InRange radar; PGA instruction. Planned with Course 1: 9-hole par-3 short course (70-110 yards) and 65,000 sq ft putting green with 18-hole putting course (Fry/Straka, Realty). Not verified open.

## 5. Amenities

**Three clubhouses** (https://bocawest.com/faq/ , https://bocawest.com/clubhouses/ ; FAQ marked reviewed May 2026) [Realty]
- Country Club (main): Panache, The Living Room, Grand Ballroom.
- Lifestyle & Racquet Center: Blue Point, Aria Bar + Rooftop, Cabanas, Market Square.
- Golf & Activities Center: Prime Cut (and lounge), Mr. D's 19th Hole & Drive Suites, Grand Central.
- Count: "eight dining venues" (the nine names above may count lounges differently). Club restaurants page (https://www.bocawestcc.org/dining/) still lists MyPi, Onyx Lounge and Splash, which look outdated.

**Racquets, conflicting counts**

| Source | Tennis | Pickleball |
|---|---|---|
| bocawest.com FAQ and clubhouse page, 2026 [Realty] | 24 Har-Tru | 25 (12 covered) |
| bocawestcc.org/experience | 29 Har-Tru Hydro plus a cushion court | 8 |
| bocawestcc.org/amenities | 27 | 14 |
| bocawestcc.org home testimonials | 30 | "being added" |

The 24 / 25 figures are newest and fit the May 2026 opening. Confirm with the club.

- **Spa:** 23 treatment rooms, six experience showers, nail salon, barber [Realty FAQ].
- **Fitness:** over 72,000 sq ft of fitness facilities [Realty].
- **Aquatics:** five pools [Realty].
- **Social:** more than 600 events a year; card and game rooms, arts classes, lectures, theater outings (club experience page); boutiques (The Shoppes at Boca West).
- **Community (master association):** dog park, basketball and bocce, trails and nature preserve, playground, on-site ambulance, Sheriff's deputies. https://bocawestmaster.com/governance/ ; https://bocawest.com/community/masters-association/

## 6. Membership and obligations

**Required.** Anyone taking title in Boca West must become at least a Social Member and stay in good standing while owning.
- https://www.bocawestcc.org/experience/ and /dining/ footer (Official): needs residence ownership, a member sponsor, vetting with interview, fees; Board of Governors accepts.
- Governed by the By-Laws, Rules and Regulations of Boca West Country Club, Inc. (statement on bocawest.com). Those documents are not public.
- Court: *Boca West Club, Inc. v. Levine*, 578 So.2d 14 (Fla. 4th DCA 1991), reversed a summary judgment that had favored a member suspended for no longer owning in Boca West. https://www.leagle.com/decision/1991592578so2d141576 (only an excerpt read; old, and about the earlier club entity).

**Categories:** Social (base, mandatory); add-on Racquet/Sports (tennis and pickleball); add-on Golf (includes racquets). Family and Individual rates. No separate joining tier by category. Downgrade only at the start of the membership year (Oct 1); upgrade any time.

**Club documents found only as copies on a brokerage site** (treat as internal; confirm currency with the club):
- Membership package, Oct 2024 letter with 2025/26 dues: https://www.echofineproperties.com/wp-content/uploads/2017/06/Boca-West-Full-Membership-Package-2025-2026.pdf
- "Most Commonly Asked Questions", **undated and older** (30 tennis / 8 pickleball): https://www.echofineproperties.com/wp-content/uploads/2017/06/BW-Commonly-Asked-Questions.pdf

From the older FAQ:
- **Equity and transfer:** memberships are sold back only through the Club, on sale of the home; seller receives 80% of the then-current **equity** price about four weeks after closing, less amounts owed. **The equity component is now only $100** (package below), so do not describe the joining fee as refundable.
- **Approval:** required before closing; up to 30 days (international up to 60).
- **75-mile rule:** owners who bought on or after 2000-10-01 and also reside within 75 miles are limited to aquatics, fitness, spa and social unless the Board approves. **Important, verify current.**
- **Leases:** lessees with 90+ day leases may apply for privileges; the owner gives them up for the term.
- **Guests:** day guest limit of six visits a year per person; houseguest cards with limits.
- **Cap:** about 3,400 memberships, set by the number of units/lots.

**Waitlists:** realty says golf memberships are available immediately to homeowners and there is no golf waitlist (https://bocawest.com/with-waitlists-now-common-at-florida-golf-clubs-see-where-you-can-still-play-in-boca-raton/ , undated). Not confirmed by the club.

**F&B minimum:** none found in any Boca West document read. UNVERIFIED; do not say there is none.

**Member assessments:** club package and realty say members have never been assessed for capital improvements. Past tense only; not a guarantee.

**Layers of obligation** (separate bills)
1. Club: joining fee plus annual dues (club by-laws).
2. Boca West Master Association: assessments for security, roads, landscaping, lakes, cable contract; capital contribution at purchase; architectural review (ARC Tracker, filing fee); each village sends representatives. https://bocawestmaster.com/governance/
3. Village condo association or HOA: dues, reserves, special assessments, possible village capital contribution, own rental and pet rules. Akoya allows up to two pets [Realty].
- Estoppel requests go to the master association: https://bocawest.com/estoppel-clause/
- Florida HOA-governed villages fall under ch. 720; condo villages under ch. 718.

### Internal dollar reference (DO NOT PUBLISH)

| Item | Amount | As of | Source |
|---|---|---|---|
| Joining fee | $150,000 ($149,900 non-refundable + $100 equity) | Oct 2024 letter | club package PDF |
| Joining fee | $215,000 from 2026-10-01 | 2026 | [Realty] https://bocawest.com/why-is-boca-west-country-club-ranked-the-nations-1-private-residential-country-club-lifestyle/ |
| Prior joining fee | $115,000, raised to $150,000 on 2024-10-01 | 2024 | [Realty] bocawest.com posts |
| Legacy (children/grandchildren) | $135,000, $27,000 at closing, rest over four years | Oct 2024 | club package |
| Combined increase (HOA dues and membership fees) | $75,000 | effective 2026-10-01 | [Realty] https://bocawest.com/why-buyers-are-taking-a-closer-look-at-boca-west-this-september/ |
| Master capital contribution | $10,000, reported rising to $20,000 on 2026-10-01 | Aug 2026 | [Third party] https://koolik.com/blog/boca-west-country-club-homes-for-sale-the-complete-buyers-guide-2026/ |
| Social base dues | $22,593.05 | 2024/25 | club PDF https://www.bocawestcc.org/member/static/wp-content/uploads/2025/01/Schedule-of-Annual-Dues-2024-2025.pdf (opens without login, though under a member path) |
| Social base dues | $24,454.85 | 2025/26 | club package |
| Racquet add-on (family / individual) | $2,798.05 / $1,958.10 | 2025/26 | club package (OCR; family figure matches third party) |
| Golf add-on (family / individual) | $6,387.90 / $4,483.30 | 2025/26 | club package |
| Annual cart rental (family / individual) | $5,975.95 / $4,724.05 | 2025/26 | club package |
| Annual trail fee, private cart (family / individual) | $2,899.70 / $2,327.25 | 2025/26 | club package |
| Lockers / extra bag space / handicap | $144.45 / $107.00 / $21.40 | 2025/26 | club package |

Dues include 7% sales tax. **2026/27 schedule (effective Oct 2026) not found.**

## 7. Akoya and Florida condo rules

**Akoya: verified as built.**
- County: 113 condominium units, year built 2019, plat "Akoya at Boca West Country Club Condo", 20155 Boca West Dr.
- Developer Siemens Group; 10 stories; architect Garcia Stromberg/GS4; complete and occupied. https://www.architectmagazine.com/project-gallery/akoya-boca-west (press-release style)
- Earlier plans said 120 and 140 units (2014-2017 press). Use 113.
- It is no longer "new construction". No other new development found.
- Under the 30-year milestone trigger it would not be due until about 2049. SIRS still applies (3+ stories): at least every 10 years after the condominium's creation.

**Milestone inspections** (s. 553.899, https://www.flsenate.gov/Laws/Statutes/2025/553.899)
- Condo/co-op buildings three habitable stories or more: by Dec 31 of the year they reach 30 years (local agency may require 25 for coastal-type conditions), then every 10 years. Reached 30 before 2022-07-01: due before 2024-12-31. Reached 30 between 2022-07-01 and 2024-12-30: before 2025-12-31.
- Phase one visual; phase two if substantial deterioration. Summary goes to owners.
- Palm Beach County program for unincorporated areas: 25 years within 3 miles of a coastline, otherwise 30. https://discover.pbc.gov/pzb/building/Pages/Mandatory-Milestone-Inspections.aspx . Boca West is well over 3 miles inland by map, so 30 (inference).

**SIRS and reserves** (s. 718.112(2)(f)-(g), https://www.flsenate.gov/Laws/Statutes/2025/718.112)
- Required for each condo building three habitable stories or more, at least every 10 years. Associations existing on 2022-07-01 and owner-controlled: due by 2025-12-31 (may run with a milestone due by 2026-12-31; never later than 2026-12-31).
- For budgets adopted on or after 2024-12-31, members cannot waive or underfund reserves for the SIRS structural items (limited statutory exceptions).

**Buyer documents** (s. 718.503, https://www.flsenate.gov/Laws/Statutes/2025/718.503): resale buyers receive the milestone summary and SIRS (or a statement), with a 7-day (excluding weekends and holidays) voiding right tied to receipt of documents.

**Which villages this may touch** (stories and compliance **not verified** building by building): Akoya (10), Fairway Point (8, 1988-1995), Laurel Oaks (mid-rise, 1980-1985), Lakewood Midrise (1976), Bridgewood mid-rise (1974), Willow Wood mid-rises (1980-1981), and possibly Lakewood Gardens, The Cove and others if any building has three habitable stories. Two-story condo villages are generally outside both rules but still carry ordinary statutory reserves. Ask each association for the milestone report, SIRS, reserve schedule and any special assessment. Fee-simple HOA villages are not subject to these two requirements.

## 8. Open items and conflicts

| Item | Status |
|---|---|
| Course 1 reopening; short course and putting course open? | Unverified |
| Original golf architects | Third party only |
| 2026/27 dues, current equity/refund terms, 75-mile rule, F&B minimum | Ask the club |
| Capital contribution $20,000 | One third party |
| Court and dining counts | Conflicting, see section 5 |
| Courtside = Hammocks I | Inferred |
| 3,482 vs 3,493 units | Unexplained |
| North entrance coordinates | Approximate |
| Rankings (Forbes #1 lifestyle; #12 or #14 world, Club Leaders Forum) | Conflicting rank; leave off |
| `countryClubs.ts` "55 villages" and home types | Consistent with club page; "38 named villages, 56 associations" is more precise |

Not used: a 2017 proposed class action against the club turned up in search; outcome not established, so it should stay off the page.
