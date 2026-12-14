# Jupiter Yacht Club (Town of Jupiter): research

Research only. All sources accessed **2026-12-12**. Structured building data is in `jupiter-yacht-club-buildings.json` (same folder).

Tags: **[V]** read in a primary or official source. **[S]** secondary source only (broker, listing site, marina-run site, press, search summary). **[U]** unverified. **[GIS]** computed by us from public map layers. **[CONFLICT]** sources disagree.

## Read this first (page-copy risks)

1. **JYC is on the WEST side of US-1, not the east side.** Every JYC building and the marina sit between the Intracoastal (Lake Worth Creek reach) on the west and US-1 on the east, south of Indiantown Road [GIS]. The Town says the Riverwalk runs along the **eastern shoreline of the Intracoastal** [V]. Write "on the east shore of the Intracoastal, just west of US-1 and south of Indiantown Road."
2. **Commodore = 600 and Anchorage = 700 comes only from broker copy [S].** The county records one condominium, "COMMODORE-ANCHORAGE AT JUPITER YACHT CLUB CONDOMINIUM", for both buildings. The broker unit counts (33 + 33) are wrong: the roll has **22 units at 600 and 34 at 700** (56 total) [V].
3. **The marina has 79 slips, not 89.** The county roll has 79 slip condominium parcels [V], and the marina's own site and marinas.com both say 79. The Town's Riverwalk page says "89-slip marina" [CONFLICT]. Use 79.
4. **"Largest vessel 65 ft" is not safe.** The marina site says slips run "up to 65 ft" but its own table lists slip 42 at 75.00 and seven slips at 60 or more [CONFLICT]. Depth figures are third-party only and disagree. Print neither; say "slip sizes vary; ask about a specific slip."
5. **Slips do not come with a residence.** Slips are separate condominium units with their own parcel numbers [V]. A broker line that the marina "offers its own boat slip for residents" is misleading [S].
6. **Build years are 2002-2005, not 2002-2006**, and the buildings show six floors of unit numbers, not 6-7 stories [V/GIS]. No record supports "7".
7. **US-1 bridge clearance [CONFLICT]:** NOAA Coast Pilot (edition 06 Dec 2026) says 38 ft at center; FDOT's project page says "up to 42 feet." It is a drawbridge that opens on signal (not in the 33 CFR 117.261 schedule list). Do not write "42 ft"; write "about 38 ft closed (NOAA)."
8. **Pets:** listing sites contradict each other ("No Pets Allowed" vs "pet friendly") [S][CONFLICT]. No association rules were read. Pets and rentals = "ask the association."
9. **"Two-story penthouses" and "private stairs to the marina" at the Pointe are unverified [U].** The roll only shows that Pointe units 603-606 are the four largest in the community (3,582-3,969 sq ft).
10. **No milestone inspection or SIRS result was found for any JYC building.** Do not imply one was done or not done.

## 1. Location and layout

- [GIS] Building centroids (FEMA/ORNL footprints): Pointe -80.080851, 26.929888; Mariner -80.079487, 26.929948; Admiral -80.079209, 26.929452; 600 building -80.078400, 26.928208; 700 building -80.078314, 26.927415. Marina condo parcel centroid about -80.0805, 26.9294.
- [GIS] US-1 (county MajorRoads layer, https://services1.arcgis.com/ZWOoUZbtaYePLlPw/arcgis/rest/services/MajorRoads/FeatureServer/0) runs NW-SE just east of the buildings (about -80.0786 at lat 26.9298). Indiantown Road is at lat 26.9339, north of the site. The Indiantown Road ICW bridge is at -80.0834, 26.9338 (NBI), i.e. west of US-1. So the site is bounded by the ICW on the west and US-1 on the east.
- Order north to south [GIS]: Pointe (340), Mariner (400), Admiral (500), 600 building, 700 building. Marina basin lies west of the Pointe, Mariner and Admiral.
- [V] Town of Jupiter Riverwalk page: Riverwalk is "located on the eastern shoreline of the Intracoastal Waterway on the south side of the Jupiter Inlet"; JYC is an entry point with free public parking; a pedestrian and bicycle bridge reaches "the southern tip of the Jupiter Yacht Club marina"; "Public day slips are available for visitors arriving by boat." https://jupiter.fl.us/index.aspx?NID=234
- [V] Town "Public Access" page lists JYC under free public parking and "The Jupiter Yacht Club Marina Basin on a first come, first serve basis" for boat access. https://jupiter.fl.us/233/Public-Access
- [S] Broker copy: "just east of the Indiantown Bridge on U.S. Highway 1" (consistent with the GIS). https://www.echofineproperties.com/jupiter-yacht-club/

## 2. Parcels, condominiums and buildings [GIS from official layers]

Endpoint (primary): `https://services1.arcgis.com/ZWOoUZbtaYePLlPw/arcgis/rest/services/Parcels_and_Property_Details_WebMercator/FeatureServer/0/query?where=SUBDIV_NAME LIKE '%JUPITER YACHT%'&outFields=*&outSR=4326&f=json` (266 records). Living area and year built from the FL DOR statewide cadastral (2026 roll): `https://services9.arcgis.com/Gh9awoU677aKree0/arcgis/rest/services/Florida_Statewide_Cadastral/FeatureServer/0` with `PARCEL_ID LIKE '30434106%'`. The county layer's AREA field is empty, so living area comes from the state copy.

Note: the brief's envelope (-80.0775 to -80.0690) is east of the site; the parcels are at about -80.078 to -80.081.

| Marketed name | Recorded condominium (county SUBDIV_NAME / LEGAL1) | Address | Res. units | Other units | Year built (roll) | Living area sq ft (min-max, median) | PCN prefix | Mapping source |
|---|---|---|---|---|---|---|---|---|
| The Pointe | POINTE AT JUPITER YACHT CLUB COND | 340 S US Hwy 1 | 48 (8 per floor digit 1-6) | 0 | 2002 | 1,990-3,969, 2,506 | 304341064300 | [V] name in record |
| The Mariner | MARINER AT JUPITER YACHT CLUB CONDOMINIUM | 400 S US Hwy 1 | 23 | 5 commercial (C-1 to C-5) | 2003 | 2,564-3,183, 2,694 | 304341064500 | [V] |
| The Admiral | ADMIRAL AT JUPITER YACHT CLUB CONDOMINIUM | 500 S US Hwy 1 | 23 | 0 | 2003 | 2,596-3,057, 2,596 | 304341064600 | [V] |
| The Commodore | COMMODORE-ANCHORAGE AT JUPITER YACHT CLUB CONDOMINIUM | 600 S US Hwy 1 | 22 (units x07-x10) | 0 | 2005 | 2,419-2,825, 2,419 | 304341065000 | [S] broker only |
| The Anchorage | same condominium as above | 700 S US Hwy 1 | 34 (units x01-x06) | 0 | 2005 | 2,259-3,135, 2,638 | 304341065000 | [S] broker only |
| Marina | JUPITER YACHT CLUB MARINA CONDOMINIUM | 348 S US Hwy 1 | 0 | 79 slips (SLIP No 1-79), use "AIRPORT/MARINA CONDO" | 2002 | n/a | 304341064400 | [V] |

- **Totals [V]:** 150 residential units (48 + 23 + 23 + 56), 5 commercial units, 79 slip units. Broker copy also says 150 total but its per-building counts (Commodore 33, Anchorage 33, Mariner 23) add to 160 [CONFLICT].
- All five buildings have 3 or more habitable stories by unit numbering (1xx to 6xx) [GIS]; Compass lists **6 stories** for 340, 400 and 700 [S] (https://www.compass.com/building/jupiter-yacht-club-jupiter-fl/756848855294458357/ , .../756552932894934237/ , .../757480157613998941/). Compass lists 30 units at 700 [S][CONFLICT with roll 34].
- Top-floor gaps on the roll [V]: Mariner has no 604; Admiral no 601; 600 building no 607/610; 700 building no 603/604. Why (combined units, common rooms) is [U].
- Pointe: units 603-606 = 3,840 / 3,582 / 3,969 / 3,604 sq ft, the largest in JYC [V]. Two-story layout [U].
- Bedrooms: not on the roll. "2-4 BR" is [U]; broker copy mentions "2-bedroom" homes and "oversized penthouse" only [S].
- Broker square-footage claim "2,400 to 4,500 square feet under air conditioning" [S] conflicts with the roll's 1,990-3,969 [CONFLICT]. Use the roll, labelled "per county tax roll."
- **Mariner commercial units [V]:** C-1 to C-5 are office-use condo units; C-5 is owned by the marina condominium association (its office, "400 S US Hwy 1 Ste 5"). C-1 to C-4 are owned by a private company (not named here).
- **Master association common parcels [V]:** owned by "JUPITER YACHT CLUB MASTER POA INC": Tracts C1, D1, D2 ("commercial & residential", less the condominiums), E ("public access & common area"), F1-F3 and F5 ("submerged lands", about 10.5 ac in four pieces), F4 ("submerged land & conservation", 7.05 ac), G1 ("buffer & sidewalk access"), I/K/N ("recreational"), I1-I6 ("conservation"); on Plat No. 1: F ("parking"), G ("common area"), I ("landscape buffer"), C & E ("conservation"), A2.
- **Town-owned tracts [V]:** Tract M "recreational" (0.34 ac); Plat No. 1 Tract B "pedestrian access" and Tract D "rec." These and the POA's "public access" tracts are the parcel-level trace of the Riverwalk. No easement document was read [U].
- **Other parcels on Plat No. 1 that are NOT JYC residences [V]:** 150 S US Hwy 1 (office, built 2003), 300 S US Hwy 1 (office, built 2018), 318 S US Hwy 1 ("store/office/residential", built 2005), each privately owned. Keep them out of the listing scope.
- **Building footprints [GIS]:** FEMA USA Structures (ORNL, imagery 2017-04-07), `https://services2.arcgis.com/FiaPA4ga0iQKduv3/arcgis/rest/services/USA_Structures_View/FeatureServer/0`. Footprints in the JSON. The 700 footprint (3,096 sq m) is about twice the others and may include a garage or amenity wing [U]. Condo parcel polygons from the county layer are also in the JSON (Commodore and Anchorage share one).

### Plats [V]
Plats layer `https://services1.arcgis.com/ZWOoUZbtaYePLlPw/arcgis/rest/services/Plats/FeatureServer/0`:
- JUPITER YACHT CLUB, **Plat Book 94, Page 49**: https://erec.mypalmbeachclerk.com/Search/DocumentAndInfoByBookPage?Key=Assessor&booktype=P&booknumber=94&pagenumber=49
- JUPITER YACHT CLUB PL NO 1, **Plat Book 106, Page 161**: https://erec.mypalmbeachclerk.com/Search/DocumentAndInfoByBookPage?Key=Assessor&booktype=P&booknumber=106&pagenumber=161
- Section 6, Township 41 S, Range 43 E. Recording dates not read [U].

## 3. Associations (Sunbiz) [V]

Florida Division of Corporations, read in a browser (curl and WebFetch got a 403 challenge). https://search.sunbiz.org/Inquiry/CorporationSearch/ByName

| Entity | Doc no. | Filed | Status | Notes |
|---|---|---|---|---|
| Jupiter Yacht Club Master Property Owners' Association, Inc. | N98000002718 | 1998-05-13 | Active | Formerly "Jupiter Yacht Club Master Association, Inc."; last event Amendment 2018-01-19; 2026 annual report filed. Principal address c/o Capital Realty Advisors, Palm Beach Gardens |
| The Pointe at Jupiter Yacht Club Condominium Association, Inc. | N02000001795 | 2002-03-12 | Active | Reinstatement 2008-12-09; mailing c/o Realtime Property Management, Jupiter |
| Jupiter Yacht Club Marina Condominium Association, Inc. | N02000008898 | 2002-11-18 | Active | Principal 400 S US Hwy 1 Ste 5 |
| The Mariner at Jupiter Yacht Club Condominium Association, Inc. | N03000002726 | 2003-03-31 | Active | Amendment 2015-06-16 |
| The Admiral at Jupiter Yacht Club Condominium Association, Inc. | N03000009844 | 2003-11-12 | Active | Amendment 2015-06-22 |
| The Commodore/Anchorage at Jupiter Yacht Club Condominium Association, Inc. | N05000002271 | 2005-03-04 | Active | One association for both buildings; principal 700 S US Hwy One, Room 100 |

So: **five condominium associations** (four residential + marina) plus a **master POA** [V]. "Commodore and Anchorage share one association" is confirmed [V].

- Marina site lists the master association's property manager as Capital Realty Advisors and the marina's as Sunrise Property and Estate Management [S] (https://jycmarina.com/). Managers change; do not print.

## 4. Developer and history

- **Developer: not established.** No source read names the developer [U].
- [V] Sunbiz shows "Jupiter Yacht Club, Ltd." (Florida LP, A97000001975, filed 1997-09-15, renamed JYC Venture Partners, Ltd., voluntarily cancelled 2003-08-18) and "Jupiter Yacht Club, Inc." (P97000077091, filed 1997-09-05, renamed JYC Venture Partners, Inc., administratively dissolved 2024-09-27; the LP's mailing address is "% Jupiter Yacht Club, Inc."). Their timing fits a developer entity, but **no record read ties them to the project** [U]. Do not name them as developer.
- [V] Older, unrelated-looking entities: "Jupiter Yacht Club, Inc." G83778 (filed 1984, dissolved 1990) and "Jupiter Yacht Club Marina, Ltd." A28281 (filed 1989-05-01, revoked 2012; principal address on N. A1A). Link to this site [U]. **What was on the site before is not established**; do not claim an earlier yacht club or marina here.
- [S] Riverwalk: a 2011 APA Florida presentation says the Riverwalk concept began mid-1990s; another source says the Town adopted a Riverwalk plan in 1998 (search summaries only). A blog calls JYC "an integral part" of the Riverwalk. https://coastalflorida.blogspot.com/2010/02/jupiter-yacht-club-yachts-sailboats.html
- Town planning approvals for JYC were not found online [U]. The Town's 2024 CRA Plan Update (https://jupiter.fl.us/DocumentCenter/View/35713/CRA-Plan-Update-2024-Adopted-12-17-2024) may have history; not read.

## 5. Marina

| Item | Finding | Source |
|---|---|---|
| Slip count | **79** slip condominium units, "SLIP No 1" to "SLIP No 79" | County roll [V] |
| Slip count | 79 ("this safe harbor contains 79 slips") | https://jycmarina.com/ [S] |
| Slip count | 79 | https://marinas.com/view/marina/16c3vd_Jupiter_Yacht_Club_Jupiter_FL_United_States [S] |
| Slip count | **89** ("this 89-slip marina") | https://jupiter.fl.us/index.aspx?NID=234 [V but contradicted] [CONFLICT] |
| Slip count | 89 (copied broker text) | https://realestateofflorida.com/neighborhood/jupiter-yacht-club [S] |
| Waterway Guide | Its marina page was not reached (404/403). The "79 slips" attribution in our current copy is [U]. A search summary gives Waterway Guide's location as ICW mile 1006.5 [S] |
| Slip sizes | Table: length 38.59-75.00 (median 44.59), width 13.81-34.71; 26 slips under 40, 38 at 40-49.99, 8 at 50-59.99, 7 at 60+. Units not stated (presumably feet) | jycmarina.com/#measure [S] |
| Max vessel | Site text "up to 65 ft" vs table slip 42 = 75.00 [CONFLICT]. No stated LOA limit | jycmarina.com [S] |
| Depth | About 5 ft MLW (PredictWind, attributed to Waterway Guide) vs 2-3 m (other PredictWind pages) [S][CONFLICT]; marinas.com depth fields are 0.0 placeholders | search summaries |
| Fuel | Not mentioned in any source read. Do not claim fuel [U] |
| Transient | Town: public day slips, first come first served [V]. Marinas.com "Transient Storage: Yes" [S] |
| Ownership | "All Slips at JYC Marina are individually owned"; sold or rented by slip owners; vessels inspected by the dockmaster before sale or rental approval; **no liveaboards** | jycmarina.com [S] |
| Conveyance | Slips are separate condo units with separate PCNs [V]. Buying a residence does not include a slip unless separately conveyed (inference from the roll) |
| Management | Marina condominium association with a dockmaster office at 400 S US Hwy 1 Ste 5 [V Sunbiz, roll]; property manager per marina site [S] |

## 6. Bridges and route to Jupiter Inlet

NOAA Coast Pilot 4, Chapter 12, edition dated 06 Dec 2026, paras 515-520: https://nauticalcharts.noaa.gov/publications/coast-pilot/files/cp4/CPB4_C12_WEB.pdf [V]

Route from JYC (ICW about mile 1006.5 [S]) north to the inlet:

| Bridge | ICW mile | Type | Closed clearance | Openings | Source |
|---|---|---|---|---|---|
| Indiantown Road (SR 706) | 1006.2 | bascule | **35 ft at center** | **"The draw shall open on the hour and half hour."** (no hours qualifier) | Coast Pilot [V]; 33 CFR 117.261(e) [V]; NBI nav vertical 10.7 m, horizontal 27.4 m, built 1999 [V] |
| US-1 "Jupiter Federal bridge" | 1004.8 | bascule (double leaf, new) | **38 ft at center** (Coast Pilot) vs "up to 42 feet" (FDOT) [CONFLICT] | Not listed in 117.261, so the general rule applies: open on signal, 33 CFR 117.5 [V] | Coast Pilot; https://www.fdot.gov/projects/jupiterus1bridge/about ; eCFR |

- 33 CFR 117.261 text read via eCFR API: https://www.ecfr.gov/api/versioner/v1/full/2026-12-10/title-33.xml?part=117&section=117.261 . Section 117.5 text: "drawbridges must open promptly and fully for the passage of vessels when a request or signal to open is given."
- Bridgetenders monitor VHF 16 (Indiantown WHW-789; US-1 WHW-793) [V Coast Pilot].
- **US-1 replacement:** FDOT page says it replaces the 1958 bascule and improves clearances to "up to 42 feet" vertical and 125 ft horizontal, cutting openings by about 44 percent [V, undated page]. WPTV: FDOT accepted the project on **19 Dec 2025** [S] (https://www.wptv.com/traffic/traffic-news/122-million-us-1-jupiter-bridge-replacement-completed-ahead-of-schedule). Partial reopening around New Year 2024/25 [S, search summary of Palm Beach Post]. A 2024 FDOT symposium slide reportedly says 38 ft [S]. **Current copy "reopened 2025" is loose; "completed in late 2025" is closer.** The NBI layer read today still lacks the new bridge.
- **Not on the route:** the fixed Alt A1A bridge (25 ft) and the FEC railroad bascule (4 ft) west of the sharp turn at mile 1005.1; Coast Pilot warns not to confuse them with the waterway. The 2012 US-1 fixed spans over "Lake Worth Creek Canal" (NBI, nav vertical 3.7 m) are north of Indiantown Road on a side canal, also not on the route [V NBI].
- **Distance [GIS]:** marina to Indiantown bridge 0.35 mi straight line. By waterway, about **2 statute miles** from mile ~1006.5 to mile 1004.5, where the ICW meets the inlet area (Coast Pilot: "The waterway continues into Loxahatchee River at Mile 1004.5"). Straight line to Jupiter Inlet Light (26°56'55"N, 80°04'55"W, Coast Pilot ch. 10) is 1.3 mi. The marina site says "Only one mile from the Jupiter Inlet" [S]. Safe copy: "about two miles by water to Jupiter Inlet, through two drawbridges."
- **Jupiter Inlet hazards** (Coast Pilot ch. 10 paras 222-224) [V]: "dangerous and particularly hazardous"; currents reported to 6 knots; breaking seas over the bar, worst on ebb with easterly winds. Worth one line on the page.

## 7. Florida condo law, by building

### Statutes (current text read 2026-12-12)
- **s. 553.899 F.S.** (2026 text identical to 2025; history ends "s. 4, ch. 2025-175"): https://www.flsenate.gov/Laws/Statutes/2026/553.899 [V]
  - Applies to buildings "three habitable stories or more in height" under ch. 718 or 719.
  - Milestone inspection due "by December 31 of the year in which the building reaches 30 years of age, based on the date the certificate of occupancy for the building was issued, and every 10 years thereafter."
  - The local enforcement agency "may determine that local circumstances, including environmental conditions such as proximity to salt water ... require" the inspection by December 31 of the year the building reaches **25** years. The current text has **no fixed 3-mile coastal rule**; it is local discretion.
  - ch. 2025-175 is reported to be HB 913 (2025) [S]; not checked against the session law.
- **SIRS, s. 718.112(2)(g):** https://www.flsenate.gov/Laws/Statutes/2026/718.112 [V]
  - Required every 10 years for each building three habitable stories or higher.
  - Associations existing on or before July 1, 2022 had to complete it by **December 31, 2025**; if a milestone inspection was due on or before Dec 31, 2026 it could be done simultaneously, "In no event ... after December 31, 2026."
  - Within 45 days of receiving it, the association must file a completion statement with the Division (subpara. 12).
  - Applies to a "residential condominium association"; the marina condominium likely is outside it [U].
- **Association website/app, s. 718.111(12)(g):** "An association managing a condominium with 25 or more units which does not contain timeshare units shall post digital copies" of listed documents. https://www.flsenate.gov/Laws/Statutes/2026/718.111 [V]
- **DBPR online account, s. 718.501(3):** "On or before October 1, 2025, all condominium associations must create and maintain an online account with the division." https://www.flsenate.gov/Laws/Statutes/2026/718.501 [V]

### Application [GIS from tax-roll year built; CO dates not read]

| Building / condo | 3+ stories | Roll year built | 25-year date (if Town opts in) | 30-year milestone deadline | SIRS deadline (existing assn) | Website rule (25+ units) |
|---|---|---|---|---|---|---|
| Pointe | yes | 2002 | Dec 31, 2027 | Dec 31, 2032 | Dec 31, 2025 | applies (48) |
| Mariner | yes | 2003 | Dec 31, 2028 | Dec 31, 2033 | Dec 31, 2025 | appears to apply (28 units incl. 5 commercial) [U] |
| Admiral | yes | 2003 | Dec 31, 2028 | Dec 31, 2033 | Dec 31, 2025 | not required (23) |
| Commodore + Anchorage | yes | 2005 | Dec 31, 2030 | Dec 31, 2035 | Dec 31, 2025 | applies (56) |
| Marina condo | n/a (no building) | 2002 | n/a | n/a | likely n/a [U] | 79 units; applicability [U] |

- The deadline runs from the **certificate of occupancy date**, which may differ from the roll's year built [U]. Whether the **Town of Jupiter** has adopted the 25-year option: **not found** [U].
- **Published milestone lists:** The county's milestone dashboard layer (`https://services1.arcgis.com/ZWOoUZbtaYePLlPw/arcgis/rest/services/PZB_MILESTONE_INSPECTION_NEW/FeatureServer/1`, 674 records) has **no JYC building**; it covers the county's own jurisdiction (e.g. unincorporated Beach Road condos). A Town of Jupiter list was **not found** (Town site search returned nothing; https://www.jupiter.fl.us/Search?searchPhrase=milestone%20inspection). A Town form reportedly lists the Building Department at 561-741-2286 [S].
- The county's "3 Mile buffer from the Intercoastal" layer contains JYC [GIS], but that is a county tool, not the Town's rule.
- **Page advice:** list the questions (SIRS completed and filed? milestone timing per the Town? reserves funded? any special assessments?) rather than any status.

## 8. Amenities, pets, rentals

- [S] Broker copy (all buildings): "covered garage parking, marina dock (up to a 65-foot boat slip), community pools, hot tubs, outdoor grilling, doorman, fitness & exercise center, pet friendly, social and community gathering rooms, movie theatre, pool table." https://www.echofineproperties.com/jupiter-yacht-club/ . Per-building amenities are not separated.
- [S] Compass amenity tags: 340 (billiards, cabana, clubhouse, hot tub, media room, sauna, concierge); 400 (doorman, elevator, garage, gym, hot tub); 700 (billiards, business center, cabana, clubhouse, hot tub, library, media room). Lists truncated.
- [S] Broker mentions an on-site cafe; Town mentions shops and dining at the marina [V]. Restaurant names change; skip.
- **Pets [CONFLICT, S only]:** Compass "No Pets Allowed" for 340 and 400; broker "pet friendly." **Ask.**
- **Rentals:** no source. **Ask.**
- **Guest suites, storage:** no source. **Ask.**
- Marina: no liveaboards [S].

## 9. Flood zone and storm risk

- FEMA NFHL layer 28, `https://hazards.fema.gov/arcgis/rest/services/public/NFHL/MapServer/28/query`; panel **12099C0187G, effective 2024-12-20** [V].
- [GIS] Every building footprint centroid is in **Zone AE, BFE 6 ft NAVD88 (coastal floodplain)**. The Mariner, Admiral and 700 footprints also touch shaded X (0.2% coastal); 700 also touches minimal X. The marina parcel centroid is AE 6. A small part of the wider site maps AE 7.
- [V] Palm Beach County hurricane evacuation **Zone B** at both ends of the site (`https://services1.arcgis.com/ZWOoUZbtaYePLlPw/arcgis/rest/services/EOC_Evacuation_Zones/FeatureServer`).
- Coastal High Hazard Area: no CHHA layer found [U]. Do not state.
- Page advice: zone is per building; condo master policy and unit HO-6 coverage differ; ask the association for the elevation certificate.

## 10. Schools

Links only (house rule). School District of Palm Beach County boundary locator, as used elsewhere on the site: https://arcgis.palmbeachschools.org/arcgisportal/apps/experiencebuilder/experience?id=0468f231866f42ae8cb11da91b97b92e (also "Find My School": https://www.palmbeachschools.org/district-b8/find-my-school , which returned 403 to curl).

## 11. Corrections to current copy

| We say | Finding |
|---|---|
| East side of US-1 | **West** side of US-1, east shore of the ICW [GIS][V] |
| Pointe at 340 S US-1, ~2002 | Correct [V] |
| Built ~2002-2006 | **2002-2005** (roll) [V] |
| 6-7 stories | **6** floors of units [GIS]; 6 stories per Compass [S] |
| 2-4 BR | Unverified [U] |
| ~2,000-3,500+ sq ft | Roll **1,990-3,969** [V]; broker 2,400-4,500 [S] |
| Two-story penthouses, private stairs (Pointe) | Unverified [U] |
| Commodore and Anchorage share an association | Correct [V] |
| Master POA | Correct: Jupiter Yacht Club Master Property Owners' Association, Inc. [V] |
| Marina is its own condo, slips individually owned | Correct [V]/[S] |
| 79 (Waterway Guide) vs 89 (Town) | **79** [V]; Town page is the outlier |
| Largest vessel 65 ft | [CONFLICT]; drop |
| ~5 ft MLW | [S][CONFLICT]; drop |
| Indiantown bascule ~35 ft, hour and half hour | Correct [V] |
| US-1 rebuilt, reopened 2025, up to 42 ft?, on demand | Accepted Dec 2025 [S]; 38 ft per NOAA vs 42 per FDOT [CONFLICT]; opens on signal [V] |
| Inlet ~2 miles north | About 2 mi by water [GIS]; 1.3 mi straight line |

## 12. Material facts

| Claim | Source | Date | Result | Limitations |
|---|---|---|---|---|
| JYC has 150 residential units in four recorded condominiums | PBC parcel layer + FL DOR cadastral (2026 roll) | 2026-12-12 | Confirmed: 48 + 23 + 23 + 56 [V] | Roll year; unit merges not checked |
| Commodore = 600, Anchorage = 700 | Echo Fine Properties (copied on realestateofflorida.com) | 2026-12-12 | Broker only [S] | One combined recorded condo; ask association |
| Marina slip count | County roll; jycmarina.com; marinas.com; Town Riverwalk page | 2026-12-12 | 79 [V]; Town says 89 [CONFLICT] | Town page may count something else |
| Slips individually owned, separate from residences | Roll (79 slip PCNs); jycmarina.com | 2026-12-12 | Confirmed [V]/[S] | Declaration not read |
| Largest slip 65 ft | jycmarina.com text vs its table | 2026-12-12 | [CONFLICT] (table shows 75.00) | Units of table not stated; no LOA rule found |
| Indiantown Rd bridge 35 ft, opens on hour and half hour | Coast Pilot 4 ch. 12 (06 Dec 2026); 33 CFR 117.261(e) | 2026-12-12 | Confirmed [V] | Temporary deviations not checked |
| US-1 bridge clearance | Coast Pilot vs FDOT project page | 2026-12-12 | 38 ft vs "up to 42 ft" [CONFLICT]; opens on signal [V] | FDOT page undated; Local Notice to Mariners not checked |
| Five associations + master POA, all active | Sunbiz | 2026-12-12 | Confirmed [V] | Officers not recorded here |
| Flood zone | FEMA NFHL panel 12099C0187G (eff. 2024-12-20) | 2026-12-12 | AE 6 ft NAVD88 at all building centroids [GIS] | Footprints 2017; not an elevation certificate |
| Milestone deadlines | s. 553.899 (2026) + roll year built | 2026-12-12 | 30-year dates 2032-2035; 25-year option 2027-2030 if the Town adopts it [GIS] | CO dates and Town policy unknown; no inspection status found |
| SIRS due | s. 718.112(2)(g)7 | 2026-12-12 | Due by Dec 31, 2025 (Dec 31, 2026 latest if paired with milestone) for all four residential associations [V] | Completion not verified |
| Location relative to US-1 | County roads + NBI + parcels; Town Riverwalk page | 2026-12-12 | West of US-1, east shore of ICW [GIS][V] | none material |
| Developer | Sunbiz; web search | 2026-12-12 | Not established [U] | 1997 "Jupiter Yacht Club, Ltd./Inc." entities suggestive only |
