# Jupiter Island (Town of Jupiter Island, Martin County): research

Research only. All sources accessed **2026-12-12**. This is the **Town of Jupiter Island** (a municipality in Martin County) and, where stated, the physical barrier island it sits on. It is **not** the Town of Jupiter (Palm Beach County) and **not** Jupiter Inlet Colony.

Tags: **[V]** read in a primary or official source. **[S]** secondary source only (broker, blog, press, mirror, search summary). **[U]** unverified. **[GIS]** computed by us from public map layers. **[CONFLICT]** sources disagree.

## Read this first (page-copy risks)

1. **The Town is not the whole island.** The barrier island runs from Jupiter Inlet (Palm Beach County) north to St. Lucie Inlet. The Town covers only the middle-south Martin County stretch: from the **county line** north to about **27.10 N**, roughly 9 to 10 miles. North of that is unincorporated Martin County (the north half of the refuge beach, then state land at the inlet). South of the county line is **Tequesta**, **unincorporated Palm Beach County** and **Jupiter Inlet Colony** [GIS]. The **Town of Jupiter does not appear on the island** in Census place boundaries; do not write that it does.
2. **"Jupiter Island" in MLS is a trap.** The condo towers at **19xxx Beach Road** just south of the county line (postal city Jupiter/Tequesta) sit in **unincorporated Palm Beach County**, and the Beach Road condos further south (e.g. the 400 block) are in **Tequesta** [GIS]. They are not in the Town. **No condominium parcels were found inside Town limits** [GIS]. Scope listings by the plat list in section 3, not by the words "Jupiter Island" or by street name (Beach Road continues into Palm Beach County).
3. **Postal city is Hobe Sound 33455**, not Jupiter. 434 of the Town's 686 parcels carry a Hobe Sound situs city; a handful say Jupiter or Tequesta [GIS]. Hobe Sound itself is a separate unincorporated Census place on the mainland.
4. **Blowing Rocks Preserve IS inside Town limits** (county tax district "JUPITER ISLAND") [GIS]. **Hobe Sound Beach (county park at the east end of Bridge Road) is also inside Town limits** [GIS].
5. **Hobe Sound National Wildlife Refuge straddles the Town's north line.** Roughly half of the island beach tract is inside the Town and half in unincorporated Martin County; the **mainland tract and refuge headquarters are outside** the Town [GIS]. Do not say "the refuge is in the Town" or "the refuge is outside the Town" without that split.
6. **Conservation dates conflict.** TNC says Blowing Rocks began in **1969**; the Town history says **1968**. USFWS says the Reed family conveyed refuge land in **1969**; the Town history says **500 acres** went to the Department of the Interior in **1976**. See section 4. Print "late 1960s" or cite each source by name.
7. **The only National Register listing found (a private house on South Beach Road) lists its architect as "unknown."** A Maurice Fatio attribution exists only as **oral tradition** in the nomination. **No documented Marion Sims Wyeth (or other named architect) house** inside the Town was found in a primary source. Do not name architects.
8. **The Hobe Sound name etymology is contested.** The Town page ties "Jobe" to the Roman god; the Historical Society of Palm Beach County ties Hobe to a Jeaga village at Jupiter Inlet. Do not state either as settled.
9. **Club membership does not come with a house.** The club publishes nothing about membership on its public page. Historic deeds reportedly carried club obligations [S]; nothing current verified. Say "private club; ask about membership separately."
10. **ACS median home value is top-coded.** Census Reporter shows **$2,000,001**, which is the ACS ceiling ("$2,000,000+"), not a real median. Never print it as "the median home value is $2 million."
11. **Zoning numbers come from a third-party code mirror** (Zoneomics) [S]; Municode was not read. Print only "two-story limit; floor area capped by lot size" and send readers to the Town.

## 1. Geography and identity

### The municipality
- [V] **Incorporated 1953.** Town "Beach Protection" page: https://townofjupiterisland.com/159/Beach-Protection
- [V] Town Hall and Building Department: **2 Bridge Road, Hobe Sound, FL 33455** (Building Department page https://townofjupiterisland.com/160/Building-Department). [GIS] The Town owns the platted "Town of Jupiter Island Municipal Site" (Plat Book 15/35) at 2 Bridge Rd.
- [V] **Population:** Census April 1, 2020 = **804**; BEBR estimate April 1, 2025 = **780** (Florida Estimates of Population 2025, Martin County table, PDF p. 16): https://www.bebr.ufl.edu/wp-content/uploads/2025/12/estimates_2025.pdf
- [S] ACS 2024 5-year (via Census Reporter, geoid 16000US1235925): population 845; median age 64.4 ±5; median household income $219,722 ±$73,401; housing units 685 ±107; households 358 ±67; land area 2.7 sq mi; median owner-occupied value **$2,000,001** (top-code). https://censusreporter.org/profiles/16000US1235925-jupiter-island-fl/ . (QuickFacts and api.census.gov were not reachable: 403 / key required.)
- **Area:**
  - [GIS] Census TIGERweb (current Incorporated Places, GEOID 1235925): land 7,019,565 m² (**2.71 sq mi**), water 2,252,464 m² (0.87 sq mi).
  - [GIS] Martin County municipal polygon: 1,839 acres (2.87 sq mi) in nine parts (one main polygon plus eight small lagoon islets, 0.8 to 19.8 acres). Removing the county's Atlantic Ocean and Indian River Lagoon polygons leaves about **1,702 acres (2.66 sq mi)** of land.
  - Use "about 2.7 square miles of land."
- **Length:** [GIS] the main polygon runs from 26.9703 N to 27.1008 N, about 9 to 10 miles straight line. [V] The National Register nomination (2001) says "Jupiter Island stretches nine miles" (it means the Town). [V] NOAA Coast Pilot 4 ch. 10 gives **14 miles** (nautical) from St. Lucie Inlet to Jupiter Inlet, i.e. the whole barrier island. Do not mix the two.

### What is inside the Town vs not [GIS]
Method: Martin County parcel layer, field `TAX_DISTRICT_DESC = 'JUPITER ISLAND'` (code 4300), cross-checked against the county municipal polygon and Census TIGERweb places.

| Feature | Inside Town? | Evidence |
|---|---|---|
| Blowing Rocks Preserve (TNC, 574 Beach Rd) | **Yes** | TNC parcels 83.73 ac + 3.84 ac, tax district Jupiter Island |
| Hobe Sound Beach (county park, 1 Beach Rd) | **Yes** | Martin County-owned parcel, tax district Jupiter Island |
| Hobe Sound NWR, island tract | **Partly** (south part in, north part out) | 375.8-ac federal parcel at 27.065-27.099 N in Town; 258-ac federal parcel at 27.097-27.131 N in District Three (unincorporated). USFWS approved-boundary part for the beach strip is about 49% inside the Town polygon |
| Hobe Sound NWR, mainland tract and HQ | No | Federal parcels west of the lagoon, District Three MSTU |
| State land at the north tip (St. Lucie Inlet) | No | State of Florida parcel ~657 ac at 27.129-27.165 N, District Four MSTU. [S] This is St. Lucie Inlet Preserve State Park (state park site refused fetch, 403) |
| Jupiter Island Club (One Estrada Road) | Yes | 129.25-ac parcel at 1 Estrada Rd, tax district Jupiter Island |
| Island south of the county line | No | TIGER places: Tequesta village covers ~26.952-26.956 N on Beach Rd; 19670-19955 Beach Rd (26.965-26.970 N) fall in no place (unincorporated PBC); Jupiter Inlet Colony at the inlet (26.944-26.952 N) |

- [GIS] **Southern limit = county line.** The Town's southern vertices sit within about 36 m (median) of the TIGER Martin/Palm Beach county boundary; area of the Town polygon outside Martin County is 0.6 ha, i.e. dataset noise.
- [GIS] The Town polygon is the island plus eight small lagoon islets. No mainland parcels carry the Jupiter Island tax district (mainland Hobe Sound is District Three MSTU). Position of the islets relative to the ICW channel was not checked.

### Road access
- [V] **Bridge Road (north access, Hobe Sound):** NOAA Coast Pilot 4, ch. 12, para 513 (edition dated 06 Dec 2026): "State Route 708 highway bridge (locally known as Hobe Sound bridge) at Mile 995.9 has a bascule span with a clearance of 21 feet." https://nauticalcharts.noaa.gov/publications/coast-pilot/files/cp4/CPB4_C12_WEB.pdf . **It is a drawbridge, not fixed.**
  - [CONFLICT] Route number: Coast Pilot says State Route 708; Waterway Guide and marinas.com call it CR 708 [S] (https://www.waterwayguide.com/bridge/3-111/hobe-sound-cr-708-bridge). Use "Bridge Road" in copy.
  - [V] Town history: a bridge was built at the north end in 1911; "the current bridge replaced the old one in the mid-1980s." [S] YachtWay says built 1985. Opening schedule: on demand per third-party listings [S]; not checked against 33 CFR 117.
- [V] **South access:** Coast Pilot para 515: at Mile 1004.1, near the south end of Jupiter Sound, the "State Route 707 highway bridge" has a bascule span, 25 ft clearance. This bridge is in Palm Beach County (Tequesta area) [GIS location by ICW mile; exact landing not mapped by us].
- [S] Beach Road / South Beach Road on the island is commonly signed CR 707. Not verified in an FDOT source.
- [V] Coast Pilot para 514 places the refuge's **mainland** shore "west of the waterway from Mile 996.8 to Mile 999.7."

## 2. Municipal boundary geometry [GIS]

- Endpoint: `https://geoweb.martin.fl.us/arcgis/rest/services/Administrative_Areas/Administrative_Areas/MapServer/0` (Municipal Boundaries), `where=OBJECTID=23` (`DESC_='Jupiter Island'`), `outSR=4326&f=geojson`. Layer has no date field; data date unknown.
- Raw: MultiPolygon, 9 parts, 3,762 vertices; main part 2,995 vertices.
- Simplified (Appendix A): main part only, Douglas-Peucker (shapely `simplify`, 70 m tolerance, topology preserved) to **57 vertices**. Area retained 97.2%; **max deviation 69 m (Hausdorff)**. The Town is only 300-900 m wide in places, so this is fine for a locator map and **not** for deciding whether an address is in or out. The eight lagoon islets (total ~50 ac) are omitted.
- Cross-check: Census TIGERweb Jupiter Island town bbox 26.9705-27.099 N, -80.1371 to -80.0803 W, consistent with the county polygon (county runs ~150 m further north).
- **Blowing Rocks Preserve** (TNC parcels, county layer): bbox -80.08901, 26.97338 to -80.08092, 26.99103; centroid **[-80.08487, 26.98100]**. Simplified main parcel in Appendix B.
- **Hobe Sound NWR, island tract** (federal parcels >100 ac north of 27.06): bbox -80.14965, 27.06502 to -80.11785, 27.13080; centroid **[-80.13325, 27.09601]**. USFWS approved acquisition boundary (all tracts, 1,294.9 GIS acres): `https://services.arcgis.com/QVENGdaPbd4LUkLV/ArcGIS/rest/services/FWSApproved_Authoritative/FeatureServer/0`, `ORGNAME='NATHANIEL P. REED HOBE SOUND NATIONAL WILDLIFE REFUGE'` (approved boundary, not ownership).
- **Jupiter Inlet Colony** (TIGER place 1235900, Palm Beach County): centroid **[-80.07544, 26.94794]**, bbox 26.944-26.9524 N. About 2.5 km south of the Town's southern limit, at the island's south tip on Jupiter Inlet.

## 3. Parcels [GIS]

### Endpoint and method
- Martin County parcel polygons: `https://geoweb.martin.fl.us/arcgis/rest/services/Administrative_Areas/base_map/MapServer/10/query?where=TAX_DISTRICT_CODE='4300'&outFields=*&outSR=4326&f=geojson` returns **686 parcels** (686 distinct PCNs).
- The county `DOR_CODE` field is not the state code. We matched a 2025 FDOR roll copy (FDACS statewide parcels, `https://gis.fdacs.gov/mapping/rest/services/GIO_Parcels_for_OAWP_Optimized/MapServer/0`, fields DOR_UC/PA_UC) by PCN: county 101 = state 001 single family (502 of 513); county 100 and 1 = state 000 vacant residential; 109 = rights-of-way/water/recreation commons; 988 = federal; 989 = municipal; 987 = state; 970 = parks/conservation (TNC, garden club).
- **Subdivision:** characters 1-9 of the PCN are the county subdivision number. Names come from the county Subdivision layer (`.../base_map/MapServer/16`, field NAME, PB_PG).

### Counts inside Town limits
| Class | Parcels |
|---|---|
| Single-family (county 101 / state 001) | **513** |
| Vacant residential (county 100 + 1) | **51** (42 + 9) |
| Small legacy lots coded 990 (mostly state 000), north-end Bon Air Beach plats, mixed private and conservation-fund owners | 31 |
| Federal (refuge, Coast Guard) | 59 |
| Town-owned | 18 |
| Common areas (109) | 5 |
| Other: club, yacht club, chapel, county beach, state, TNC, garden club, one small commercial | 9 |
| **Condominium** | **0** (no state 004 codes, no condo plats) |

- Caveat: condo units can lack polygons in county layers. Neither the county layer nor the FDOR copy showed any condo inside the Town, and no condo plat is recorded on Town parcels. [U] until checked in the Property Appraiser's Real Master file (not downloaded).
- ACS shows 685 ±107 housing units vs 513 single-family parcels; the gap may be guest/staff quarters or sampling error [U]. Do not publish a "number of homes" other than "about 500 homes."
- The 990-coded north-end lots should **not** be described as buildable sites [U]; many sit among refuge parcels.

### Recorded subdivisions on Town parcels (for MLS scope)
Count = all Town parcels with that PCN prefix; SF = single family; V = vacant residential.

| PCN prefix | Subdivision (county layer) | Plat | Parcels | SF | V |
|---|---|---|---|---|---|
| 353842009 | ISLAND BEACH, THE, REVISED PLAT NO 2 | 2/44 | 205 | 186 | 9 |
| 353842004 | BON AIR BEACH PLATS 1, 2, 2 AMENDED & 3 | 9-P/2, 10-P/10, 10-P/33, 10-P/34 | 153 | 63 | 10 |
| 353842002 | JUPITER ISLAND | 1/89 | 75 | 69 | 4 |
| 353842001 | JUPITER ISLAND | 2/22 | 32 | 29 | 1 |
| 353842003 | BLOWING ROCKS | 1/1 | 26 | 22 | 2 |
| 353842005 | BON AIR BEACH PLAT 4 | 12-P/4 | 25 | 13 | 1 |
| 353842010 | ISLE RIDGE, PLAT OF | 2/53 | 23 | 19 | 3 |
| 353842011 | SEVEN OAKS ISLAND, & SEVEN OAKS ISLAND, AMENDED | 2/97 & 3/40 | 17 | 15 | 0 |
| 353842008 | ISLAND BEACH UNRECORDED, REVISED PLAT | unrecorded | 12 | 10 | 2 |
| 353842016 | BASSETT CREEK NORTH | 10/66 | 8 | 7 | 0 |
| 353842058 | BON AIRE DESIRE | 19/32 | 7 | 0 | 5 |
| 353842014 | ISLAND WAY | 9/84 & 11/22 | 6 | 4 | 2 |
| 353842012 | PARRISH PLAT NO 1 | 6/89 | 5 | 3 | 2 |
| 353842013 | LINDA VISTA, REVISED PLAT OF | 7-P/76 | 5 | 3 | 2 |
| 353842006 | BON AIR BEACH PLAT 4-A | 1/24 | 5 | 3 | 0 |
| 353842007 | BRIDGE ROAD BLOCKS | 11-P/16 | 5 | 1 | 0 |
| 353842026 | SOUTH CLUB ESTATES | 13/100 | 4 | 4 | 0 |
| 3 parcels each | MARSHALL FIELD TRUST PLAT NO 1; SAND TURTLE; PARRISH PLAT NO 2; NORTH BEACH ESTATES; HITCHCOCK SUBDIVISION; SADLER TRACT WEST | | | | |
| 2 parcels each | ITALANDCO PLAT ONE; BLOWING OAKS; GRASSY TRAIL ESTATES; THOURON FLORIDA REAL ESTATE; TAYLOR BEACH SUBDIVISION; 404SD (23/29); COCONUT POINT SUBDIVISION; BRISBEN SUBDIVISION; PALMAS DEL RIO; CORAL CANYON ESTATES; PALM TRAIL SUBDIVISION; ISLAND OAKS; LA COSTA ESTATES; ISLAND BEACH REVISED PLAT NO 3; TREASURE ISLAND ESTATES; DILLON FAMILY PROPERTY; DEVONSHIRE MANORS; JUPITER ISLAND OCEAN ESTATES (03/40); BELLA AL MARE; CLIVE RUNNELLS PLAT NO 1; JUPITER ISLAND MUNICIPAL SITE (Town-owned) | | | | |
| 1 parcel each | CHAMELEON; LA DOLCE VITA; CORAL CREST SUBDIVISION; SOMERSET ESTATES; SUNRISE RIDGE ESTATES; UNDERWOOD; C'EST MAGNIFIQUE; ROSECAN SUBDIVISION; WARNER ESTATE; BON AIR BEACH PLAT 5; BLOWING ROCKS NO 2; JAMES DOLAN ESTATE PLAT NO 1 | | | | |
| 343842000 | unplatted acreage (one conservation-fund parcel) | | 1 | 0 | 0 |

- **MLS scope advice:** filter by Martin County + these plat names, or simply by the PCN prefixes `3538420xx` combined with the Town tax district. Plat names "JUPITER ISLAND" (1/89 and 2/22) are also generic words, so never match on "Jupiter Island%" alone. MLS subdivision-field spellings were **not checked** (Ylopo off limits to this task) [U].
- **Neighbors to exclude:** OLYMPIA plats, HOBE SOUND plats, HARBOUR AT HOBE SOUND, JUPITER RIVER ESTATES, JUPITER HILLS VILLAGE, TURTLE CREEK (all mainland Martin); all Palm Beach County Beach Road condos.

### Frontage [GIS]
Method: parcel within 10 m of the county "Atlantic Ocean" or "Indian River Lagoon" water polygons (layer `.../base_map/MapServer/13`). Distances cluster cleanly (most lots either under 20 m or over 60 m), so the split is robust, but it is approximate; confirm on the survey.

| Single-family (513) | Count |
|---|---|
| Ocean only | 147 |
| Intracoastal/lagoon only | 115 |
| Both (ocean-to-river lots) | 33 |
| Neither (interior, mostly the golf-course area of Island Beach Plat 2) | 218 |

Vacant residential (51): ocean 15, lagoon 11, both 2, neither 23. Waterfront is not the same as dock rights.

### FEMA flood zones [GIS]
- FEMA NFHL layer 28, `https://hazards.fema.gov/arcgis/rest/services/public/NFHL/MapServer/28`. Martin panels in the Town mostly **12085C0xxxH, effective 2020-02-19** (two "F" panels 2015-03-16 not printed).
- Dominant zone by area, 564 residential parcels: **X 415; VE 90 (BFE 7-10 ft); AE 34 (BFE 4-5 ft); shaded X 15; AO 10.** 219 parcels have some VE on the lot; 391 have some special flood hazard area somewhere on the lot.
- By frontage: ocean lots mostly VE or X (81 VE / 80 X); lagoon lots mostly X with some AE (107 X / 19 AE).
- So "VE on the ocean, AE on the river" is **only partly true**: most lagoon-front lots are dominantly X on the map. Zone is per structure; get an elevation certificate.

## 4. History

### Pre-1930s (Town of Jupiter Island history page, https://townofjupiterisland.com/184/History [V] unless noted)
- Earliest people named: Ais and Seminole. First European explorers: Spanish.
- **1815 Gomez Grant:** about 12,000 acres to Don Eusebio Gomez, covering land around the Loxahatchee and Indian rivers and the barrier strip between St. Lucie and Jupiter inlets. 1821-1824 sales of 8,000 acres (excluding the island); remaining 4,000 acres incl. the island unsold until 1892.
- 1892 English group buys for pineapple growing; then the Indian River Association, Ltd. (via the Land Mortgage Bank of Yorkshire) buys the 4,000 acres. 1895 freeze. William Angas becomes Florida representative; by 1905 the remaining 4,000 acres are organized as the **Hobe Sound Company**.
- 1911 north-end bridge and a road partway south. 1916 **The Island Inn** (small hotel and three cottages).
- 1923 sale to **Olympia Improvement Company**: planned **Olympia Beach** (south island, lots 100 ft wide, from the Gomez-Beach Road fork to Bridge Road) and **Bon Air Beach** (north island, along today's North Beach Road). These names survive as plats (section 3).
- 1925 sale to **Picture City** (planned film-industry town on the mainland); 1926 bust; bankruptcy sale for $1,116,000 to a partnership.
- **Name origin [CONFLICT]:** the Town page says Hobe derives from Spanish "Jobe," tied to the Roman god (hence "Jupiter"). The Historical Society of Palm Beach County describes the **Jeaga village of Hobe** at today's DuBois Park on Jupiter Inlet, where Jonathan Dickinson's party was taken in 1696: https://education.pbchistory.org/native-americans/early-tribes/jeaga-and-jobe/ . Treat the Roman-god derivation as the Town's account, not fact.

### The Reed era
- [V] **1933:** William S. Barstow, Arthur S. Dwight, **Joseph V. Reed** and Samuel F. Pryor form a new Hobe Sound Company and buy the property (Inn, golf course, employee houses, unsold land north of the South Beach Road/Gomez Avenue fork, mainland land) for **$25,000**.
- [V] **1934:** Joseph V. Reed buys out the other owners; the **Reed family owned the entire property until 1996**.
- [V] **1944:** with 75 residents on the island, **Joseph V. and Permelia Reed** found the Jupiter Island Residents Committee and **The Island Club** with its Board of Directors.
- [V] **1945:** Joseph Reed donates land for the police station and firehouse; the Reeds give the land now **Hobe Sound Beach** to Martin County as a public beach.
- [V] **Golf:** golf played on the island in the 1890s; the modern nine-hole course built **1922**; second nine by landscape architect **Dick Webel**, completed **1957**.
- [V] **1953:** Town incorporated (Beach Protection page).
- [CONFLICT] Club founding dates on third-party sites (1916, 1931, 1958) do not match the Town's 1944 date for The Island Club [S: countryclubmag.com, privateiq.golf]. Use the Town's account.
- [S] Original Hobe Sound Company deeds were reportedly sold subject to Jupiter Island Club membership (search summary of a local history blog). **Not verified; do not print.**

### Conservation
| Event | Source A | Source B |
|---|---|---|
| Blowing Rocks Preserve | [V] TNC: "born in 1969" when island residents donated **73 acres** https://www.nature.org/en-us/get-involved/how-to-help/places-we-protect/blowing-rocks-preserve/ | [V] Town history: land at the south end given to TNC in **1968** |
| Refuge land | [V] USFWS: Joseph V. Reed family conveyed lands to USFWS in **1969** https://www.fws.gov/locations/nathaniel-p-reed-hobe-sound-national-wildlife-refuge/about-us | [V] Town history: **1976**, 500 acres at the north end to the U.S. Department of the Interior |
| Refuge established | [S] September 30, 1969 (search summary of Wikipedia/FWS brochure) | |
| Refuge size | [V] USFWS: **1,091 acres**, two tracts split by the lagoon; island tract has **3.5 miles** of Atlantic beach | [GIS] approved-boundary GIS acres 1,294.9 (boundary, not ownership) |
| Blowing Rocks size | TNC 73 ac | [GIS] county TNC parcels 83.73 + 3.84 ac |

- Both 1969 and 1976 may be true (successive conveyances), but no source read says so. **[CONFLICT]** stays open.
- [V] TNC: the Town's zoning decision led to the land's donation; the Town's Public Safety Department prohibits street parking near the preserve and bans drones; hours 9:00-4:30; overflow parking at Palm Beach County's Coral Cove Park.
- [S] Renaming to "Nathaniel P. Reed Hobe Sound NWR": FWS uses the name; year of renaming not found on the page read.

### Architecture and National Register
- [V] **One National Register listing found inside the Town:** "Gate House," a private residence on **South Beach Road** (NRIS 01001246), Spanish Colonial Revival, constructed c.1927, significance Architecture (local, criterion C). Nomination: **"Architect/Builder unknown."** The nomination says **oral tradition** attributes it to Maurice Fatio; landscape credited to Richard K. Webel. https://npgallery.nps.gov/AssetDetail/NRIS/01001246 (nomination PDF https://npgallery.nps.gov/GetAsset/41d75791-b7e2-4a91-9912-44d1685a139d). Listing date not shown on the asset page (asset published 11/21/2001) [U].
- [S] A Wyeth-designed 1962 house "Hobe Sound, Jupiter Island" is catalogued by the Preservation Foundation of Palm Beach (https://preservationfoundationofpalmbeach.omeka.net/items/show/208). Whether it is inside Town limits and still stands: [U]. Do not use.
- Olympia School and Trapper Nelson Zoo (NRHP) are on the **mainland**, not the island [S].

## 5. Regulation and due diligence

### Who regulates what
- [V] **Town Building Department** handles permitting, zoning, planning and code compliance; Director of Building, Planning and Zoning; Development Review Board (DRB); contractor registration; Saturday work requires a request form. Construction hours (current notice): Mon-Fri 8:30-5:30, Sat 8:30-1:00. https://townofjupiterisland.com/160/Building-Department
- [V] Town Code on Municode (not fetched; Municode refuses automated fetch): https://library.municode.com/fl/jupiter_island/codes/code_of_ordinances . Ordinances page lists Ord. 417 (building height), Ord. 405 (floor area and living space), Ord. 368/373 (lighting), Ord. 381/412 (dock lighting), Ord. 402 (vacation rentals): https://townofjupiterisland.com/254/Ordinances
- [S] Zoning (Appendix A via Zoneomics mirror, latest amendment shown Ord. 405 of April 16, 2025): https://www.zoneomics.com/code/jupiter-island-FL/chapter_3
  - All residential districts: **two stories**; **10,000 sq ft max per dwelling**; floor area capped as a percentage of lot area that steps down for larger lots.
  - Districts and minimum lots: A-80 (2 ac), B-40 (1 ac), C-35 (35,000 sq ft), D-25 (25,000), E-12 (12,500), F-15 (15,000), G-35 (1 ac); plus RCD (club), PLD (public), CPD (conservation, 10% coverage).
  - Height in feet: not shown in the mirror (Ord. 417 amends height). **Print no numbers.**
- [V] **Sea turtle lighting:** Town exterior lighting self-certification requires compliance with Town Code Ch. 3, Art. II (sea turtle lighting), with lumen caps by lot size: https://townofjupiterisland.com/DocumentCenter/View/225/Exterior-Lighting-Self-Certification-PDF
- [S] **CCCL:** Martin County Coastal Construction Control Line established under s.161.053 F.S., Rule 62B-26.015, effective **7/9/1985**, recorded Plat Book 9, Page 99 (search summary of FDEP rule notices; rule text not read). [GIS] Martin's `Administrative_Areas` service has a CCCL layer (id 53) and an Erosion Control Line layer (id 57); not intersected parcel by parcel. FDEP permit page: https://floridadep.gov/water/coastal-construction-control-line/content/apply-coastal-construction-control-line-cccl
- **Docks:** Town lighting ordinances for docks exist [V, titles only]. Town dock permit rules, FDEP and USACE requirements: **not verified**. Say "docks need Town, state and federal approvals; ask the Town Building Department."
- [V] **Mangrove trimming** requires a Town application (Building Department page link).

### Beach program
- [V] Town: "one of the longest-running beach nourishment programs in the United States"; residents built seawalls and groins and placed sand from the 1950s.
- [V] **Jupiter Island Beach Protection District**, created by HB 709 / Ch. 82-331, Laws of Florida, **April 9, 1982**; boundaries = Town limits; Town Commission sits as District Commission; dependent district. https://townofjupiterisland.com/191/District-Details-Charter-Financials
- [V] **Funding:** dedicated ad valorem "Erosion Tax" on all real property in the Town, cap 10 mills; **current 0.9593 mills**; FY25/26 collected $3,655,318; FY26/27 adopted budget $4,310,807.
- [S] FDEP release: construction began December 2015 placing about 1.6 million cubic yards on 6.5 miles of Jupiter Island shoreline (search summary of https://content.govdelivery.com/accounts/FLDEP/bulletins/132ffea ). Not read in full.
- [S] FDEP 2024-2029 long-range budget lists a Town-sponsored "Jupiter Island Beach and Blowing Rocks Dune Nourishment Project" (~$25.8M total). FDEP SBMP (Central Atlantic, Aug 2026) has a "Jupiter Island, Martin County, R45-R111" segment: https://floridadep.gov/sites/default/files/SBMP-CentralAtlanticCoastRegion_2026.pdf (not read). **Project years and volumes: not verified.** Do not list renourishment years.

### Public safety (factual only)
- [V] Town **Department of Public Safety** combines police, fire rescue and EMS; all sworn officers certified in police, fire and EMS; state accredited (CFA); ALS with Martin County Fire Rescue paramedics; 24/7 within Town limits. Public Safety Building, 103 Bunker Hill Road (former Town Hall). https://townofjupiterisland.com/162/Public-Safety
- The page says nothing about gates or checkpoints. **Do not describe the Town as gated.**
- [V] Utility: South Martin Regional Utility is linked from the Town site (water/sewer provider wording [U]).

### Navigation
- [V] Coast Pilot 4 ch. 12 (06 Dec 2026): ICW federal project depth **10 feet** from Fort Pierce (Mile 965.6) to Miami. Not a guaranteed depth at any dock.
- [V] ICW/Okeechobee Waterway junction at **St. Lucie Inlet, Mile 987.8**; Hobe Sound (Bridge Road) bridge **Mile 995.9**, bascule, 21 ft; SR 707 bridge **Mile 1004.1**, bascule, 25 ft; the ICW is 0.5 mile inside Jupiter Inlet (ch. 10).
- Derived: from the Bridge Road bridge, about **8 statute miles** north by ICW to the St. Lucie Inlet junction and about **8 statute miles** south to the SR 707 bridge near Jupiter Inlet. Exact distance from any lot depends on address.
- [V] Coast Pilot ch. 10 (https://nauticalcharts.noaa.gov/publications/coast-pilot/files/cp4/CPB4_C10_WEB.pdf): **both St. Lucie Inlet and Jupiter Inlet are described as "dangerous and particularly hazardous to small boats not designed for the open seas."** St. Lucie Inlet currents reported to 7 knots; Jupiter Inlet has shallow sandbars, and the bar at the ICW junction "builds up continuously."
- [V] Manatee regulated speed zone in Indian River waters outside the ICW channel from St. Lucie Inlet to Jupiter Inlet (para 512).
- No universal vessel-size claims.

## 6. Jupiter Island Club
- [V] Public site is a member login page only; address **One Estrada Road, Hobe Sound, FL 33455**; phone (772) 546-1000. https://www.jupiterislandclub.com/
- [V] Origins: The Island Club founded 1944 by Joseph V. and Permelia Reed (Town history).
- [GIS] Club address parcel: 129.25 acres, oceanfront and lagoon frontage, inside Town limits.
- Membership process, invitation rules, categories, fees: **not published**. Third-party sites say contact the club [S]. Owning a home does not, on anything we read, confer membership. Copy: "a private club; membership is separate from buying a home."
- [V] Zoning has a separate "RCD Recreation Club" district [S via Zoneomics].

## 7. Schools
- Martin County School District. District office: **1939 SE Federal Highway, Stuart, FL 34994** [S, search summary of district pages; one older listing says 500 E Ocean Blvd, CONFLICT, treat 1939 SE Federal Hwy as current].
- Address lookup: "Find Your School / Attendance Boundaries": https://martinschools.org/page/attendance-boundaries (page body did not render for our fetcher; the district FAQ says the map has an address search). Facilities Department (772) 223-3105 [S].
- Site standard: links only; no school names, ratings or assignments.

## 8. Market framing
- **Different county, different town.** Town of Jupiter = Palm Beach County (TIGER GEOID 1235875). Town of Jupiter Island = Martin County (1235925). Jupiter averages, Jupiter Inlet Colony and Tequesta figures do not apply.
- **Hobe Sound CDP** (Census) is the mainland community; its statistics are not the Town's.
- [S] ACS 2024 5-year (Census Reporter): median owner-occupied value $2,000,001 = top-coded ceiling; median household income $219,722 with a ±$73,401 margin. Small sample; quote only as "ACS estimates place most owner-occupied homes above $2 million," if at all.
- Inventory: about 513 single-family parcels and ~51 vacant residential [GIS]; no condos inside Town limits [GIS]. Any "Jupiter Island condo" listing is outside the Town.
- Property taxes include the Town levy plus the Beach Protection District erosion millage [V].

## 9. Material facts

| Claim | Source | Date | Verification result | Limitations |
|---|---|---|---|---|
| Town incorporated 1953 | townofjupiterisland.com/159/Beach-Protection | 2026-12-12 | [V] | Year only; no charter text read |
| Population 804 (Census 2020), 780 (BEBR April 2025) | BEBR Estimates 2025 PDF p.16 | 2026-12-12 | [V] | 2025 figure is an estimate |
| Land area about 2.7 sq mi | TIGERweb places; Census Reporter; county polygon | 2026-12-12 | [GIS]/[S] agree (2.66-2.71) | County polygon includes some water |
| Southern Town limit is the Martin/Palm Beach county line | County polygon vs TIGER county | 2026-12-12 | [GIS] within ~36 m median | Dataset alignment only |
| Blowing Rocks Preserve is inside Town limits | County parcels, tax district 4300 | 2026-12-12 | [GIS] | Tax district field, not a legal boundary survey |
| Refuge island tract is split by the Town's north limit; mainland tract outside | County parcels; USFWS approved boundary | 2026-12-12 | [GIS] | Approved boundary is not ownership |
| No condominium parcels inside Town; condos south of county line are Tequesta/unincorporated PBC | County layer, FDOR copy, TIGER, FDEP cadastral | 2026-12-12 | [GIS] | Condo units can lack polygons; Real Master not checked |
| Bridge Road bridge is a bascule, 21 ft, ICW Mile 995.9 | NOAA Coast Pilot 4 ch.12 (06 Dec 2026) | 2026-12-12 | [V] | Route number SR vs CR conflict |
| Beach District millage 0.9593 of 10-mill cap; created April 9, 1982 | Town District Details page | 2026-12-12 | [V] | Nourishment years/volumes not verified |
| Public Safety combines police, fire, EMS; CFA accredited | Town Public Safety page | 2026-12-12 | [V] | No staffing numbers |
| Blowing Rocks donated 1969 (TNC) vs 1968 (Town) | TNC page; Town history | 2026-12-12 | [CONFLICT] | Neither cites a deed |
| Refuge land conveyed 1969 (USFWS) vs 500 ac in 1976 (Town) | FWS about-us; Town history | 2026-12-12 | [CONFLICT] | Possibly separate conveyances [U] |
| Gate House (South Beach Road) NRHP, architect unknown | NPS NRIS 01001246 nomination | 2026-12-12 | [V] | Fatio is oral tradition only |
| Reeds bought in 1933, sole owners 1934-1996; Island Club 1944 | Town history | 2026-12-12 | [V] (Town account) | Third-party dates differ |

## Open items
1. Real Master / MLS check for any condo or multi-unit record inside the Town; MLS subdivision spellings.
2. Nourishment project years and volumes (FDEP SBMP 2026 Jupiter Island section).
3. Municode text: height (Ord. 417), docks, vacation rentals (Ord. 402).
4. Refuge and TNC conveyance dates (deeds or FWS land status).
5. Exact ICW mile at Jupiter Inlet; 33 CFR 117 schedule for the Bridge Road bridge.
6. FDOT designation of Bridge Road (SR vs CR 708) and Beach Road (CR 707).

## Appendix A: Town of Jupiter Island boundary, simplified (57 vertices, [lng, lat], WGS84)
Main polygon only; eight lagoon islets omitted; max deviation 69 m. Source: Martin County Municipal Boundaries layer, OBJECTID 23.

```json
[[-80.11821,27.05838],[-80.11674,27.05712],[-80.11773,27.05335],[-80.1163,27.05113],[-80.11162,27.05061],[-80.10972,27.04686],[-80.11057,27.04803],[-80.1114,27.0477],[-80.10888,27.04503],[-80.10898,27.04327],[-80.10664,27.03946],[-80.10684,27.03635],[-80.10296,27.02974],[-80.09589,27.01139],[-80.09633,27.01048],[-80.094,27.00855],[-80.09082,26.99568],[-80.09025,26.98827],[-80.08514,26.97985],[-80.0818,26.97221],[-80.08225,26.9703],[-80.08005,26.97028],[-80.08108,26.97562],[-80.08799,26.99232],[-80.0903,27.00588],[-80.09666,27.02621],[-80.11419,27.06414],[-80.11627,27.07143],[-80.13178,27.09926],[-80.13302,27.10075],[-80.1373,27.10018],[-80.13592,27.09197],[-80.13303,27.09165],[-80.13198,27.08915],[-80.13583,27.0913],[-80.13583,27.09043],[-80.13036,27.08511],[-80.12943,27.08206],[-80.1261,27.08294],[-80.12927,27.0817],[-80.12895,27.08039],[-80.12707,27.0795],[-80.12776,27.07762],[-80.12695,27.07484],[-80.12385,27.07537],[-80.12278,27.07393],[-80.12044,27.07371],[-80.12019,27.07234],[-80.12344,27.07402],[-80.12594,27.07267],[-80.12379,27.07087],[-80.12389,27.06859],[-80.12102,27.062],[-80.11967,27.06318],[-80.11765,27.0622],[-80.11712,27.06081],[-80.11821,27.05838]]
```

Main-polygon centroid: [-80.11079, 27.04825].

## Appendix B: reference points and shapes ([lng, lat])
- Blowing Rocks Preserve, main TNC parcel (simplified): `[[-80.08203,26.97369],[-80.08264,26.97593],[-80.08767,26.98656],[-80.0857,26.98656],[-80.08095,26.97425],[-80.08093,26.97338],[-80.08203,26.97369]]`; centroid of both TNC parcels [-80.08487, 26.98100].
- Hobe Sound NWR island tract (federal parcels): bbox [-80.14965, 27.06502, -80.11785, 27.13080]; centroid [-80.13325, 27.09601].
- Jupiter Inlet Colony: centroid [-80.07544, 26.94794].
- Bridge Road bridge (ICW Mile 995.9): Town Hall parcel at 2 Bridge Rd is the island landing; coordinates of the span not extracted [U].
