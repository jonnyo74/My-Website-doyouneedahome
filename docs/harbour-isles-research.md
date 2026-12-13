# Harbour Isles, Village of North Palm Beach: fact sheet

Researched 2026-12-12. All sources were accessed 2026-12-12.
Labels: **VERIFIED** means an official or primary record. **DERIVED** means my own GIS overlay or calculation on official data; the method is stated. **SECONDARY** means a named secondary source. **NOT FOUND** means no source located.

## Sources (short names used below)
- **PLATS**: PBC recorded plats layer. https://services1.arcgis.com/ZWOoUZbtaYePLlPw/ArcGIS/rest/services/Plats/FeatureServer/0 (query `SUBID='6843420823'`)
- **PARCELS**: PBC Parcels and Property Details layer. https://services1.arcgis.com/ZWOoUZbtaYePLlPw/ArcGIS/rest/services/Parcels_and_Property_Details_WebMercator/FeatureServer/0 (query `PARID LIKE '68434208230%'`; every row has SUBDIV_NAME = HARBOUR ISLES)
- **PAPA-804**: Property Appraiser detail for 804 Harbour Isles Pl. https://pbcpao.gov/Property/Details?parcelId=68434208230000360
- **NFHL**: FEMA National Flood Hazard Layer. Zones: https://hazards.fema.gov/arcgis/rest/services/public/NFHL/MapServer/28. FIRM panels: .../MapServer/3
- **NHD**: USGS National Hydrography Dataset. https://hydro.nationalmap.gov/arcgis/rest/services/nhd/MapServer (layers 6, 9, 12)
- **NBI**: FHWA National Bridge Inventory (BTS NTAD). https://services.arcgis.com/xOi1kZaI0eWDREZv/arcgis/rest/services/NTAD_National_Bridge_Inventory/FeatureServer/0
- **PARKS**: PBC county parks layer. https://services1.arcgis.com/ZWOoUZbtaYePLlPw/ArcGIS/rest/services/ParksCounty/FeatureServer/0
- **Village pages**:
  - Home: https://www.village-npb.org/
  - Police: https://www.village-npb.org/176/police-department
  - Fire Rescue: https://www.village-npb.org/175/fire-rescue
  - Country Club: https://www.village-npb.org/543/Country-Club
  - Library: https://www.village-npb.org/188/Library-
  - Parks and Recreation: https://www.village-npb.org/191/Parks-Recreation

---

## 1. Boundary, streets, parcels

| Item | Value | Status / source |
|---|---|---|
| Plat | HARBOUR ISLES, Plat Book 86, Page 111. Section 08, Township 42 S, Range 43 E. Subdivision ID 6843420823 | VERIFIED, PLATS |
| Recorded plat image | Clerk link from the plat layer: https://erec.mypalmbeachclerk.com/Search/DocumentAndInfoByBookPage?Key=Assessor&booktype=P&booknumber=86&pagenumber=111 (not opened) | VERIFIED link |
| Plat area | About 75.6 acres | DERIVED: polygon area from PLATS geometry |
| Other plats | None. No other plat in PLATS matches "Harbour Isle" or "Harbor Isle" | VERIFIED, PLATS |
| Streets (site addresses) | Harbour Isles **Pl** (55 homes, #725–857, plus vacant lot at 861). Harbour Isles **Ct** (28 homes, #752–812). Harbour Isles **Way** (15 homes, #700–768). Also **700 Harbour Isles Dr**, which is an HOA common-area parcel | VERIFIED, PARCELS |
| Unique parcels (PCNs) | 105 total: 98 SINGLE FAMILY, 1 VACANT (Lot 23, 861 Harbour Isles Pl, 0.5064 ac), 6 RESIDENTIAL COMMON AREA/ELEMENT | VERIFIED, PARCELS. The layer returns 118 rows because common tracts are split into multiple polygons |
| Municipality | All 98 single-family parcels and the vacant lot: MUNICIPALITY = NORTH PALM BEACH. Common-area rows have a blank MUNICIPALITY field, but every row has CITY_CODE 68 / PCN prefix 68 (North Palm Beach) | VERIFIED, PARCELS |
| HOA legal name (common-area owner) | **HOMEOWNERS ASSN OF HARBOUR ISLES INC**. Mailing address 1200 US Highway 1 Ste E, North Palm Beach FL 33408 | VERIFIED, PARCELS |

Common-area parcels:

| PCN | Legal description | Owner | Acres |
|---|---|---|---|
| 68434208230010000 | Tracts A & A1, known as wetland | HOA | 1.98 (2 parts) |
| 68434208230020000 | Tracts B, C, D, F, G, H & J–N, known as landscape | HOA | ~3.2 (9 parts) |
| 68434208230050000 | Tract E, known as landscape & wetland | HOA | 1.68 |
| 68434208230150000 | Tracts O–R & T, known as **canals** | HOA | ~25.5 (5 parts) |
| 68434208230190010 | Tract S (less west 458.27 ft), known as **roadways** | **NORTHERN PLM BCH CNTY IMPROVEMENT DISTRI** (deed recorded 2016-04-29) | 7.84 |
| 68434208230190020 | West 458.27 ft of Tract S (700 Harbour Isles Dr) | HOA (conveyed 2020-09-24) | 1.06 |

- Common tracts were conveyed to the HOA by quit-claim deed recorded 2001-07-27, OR Book 12906 / Page 1952. VERIFIED, PARCELS.
- The roadway tract is owned by a public special district (Northern Palm Beach County Improvement District), not the HOA. VERIFIED, PARCELS. Do not describe the streets as HOA-owned.

## 2. Housing stock and water

| Item | Value | Status |
|---|---|---|
| Year built (98 homes) | Minimum 2000, median 2002, maximum 2004. By year: 2000: 3, 2001: 41, 2002: 35, 2003: 11, 2004: 8 | VERIFIED, PARCELS (YRBLT) |
| Lot size (98 homes) | Minimum 0.248 ac, median 0.293 ac, maximum 0.899 ac | VERIFIED, PARCELS (ACRES) |
| Homestead flag | 76 of 98 homes are homesteaded | VERIFIED, PARCELS |
| Mailing addresses | 78 of 98 owners use the home's own address for mail | VERIFIED, PARCELS |
| 2026 market value (98 homes) | Minimum $1.91M, median $3.96M, maximum $10.25M | VERIFIED, PARCELS (TOTAL_MARKET) |
| Living area range | **NOT FOUND** in any county GIS layer. The appraiser's detail page has it per parcel; filling the range would mean 98 page pulls. One sample: 804 Harbour Isles Pl has 5,266 sq ft under air (6,130 total), 2 stories, 4 bedrooms, 4 full / 2 half baths, built 2002 | Sample VERIFIED, PAPA-804 |

**Waterfront** (DERIVED: parcel polygons overlaid on HOA canal tracts and NHD water areas, with a 3 m tolerance):
- 85 of 99 residential lots touch the HOA canal tracts.
- 13 more lots touch an NHD canal water area just outside the plat, along the east/northeast edge: 760–804 Harbour Isles Ct (odd-side pattern) and 852 Harbour Isles Pl.
- In total, 98 of 99 lots touch mapped water. The one that does not is 700 Harbour Isles Way.
- NHD names the waterway along the plat's eastern edge **"North Palm Beach Waterway"** (GNIS 293896). VERIFIED, NHD.
- The internal canal flowlines in NHD meet at the plat's northeast corner, around 26.835 N, -80.0658. At that point NHD flowline reach 03090206033981 starts and runs north. That reach passes the NBI "Intracoastal Waterway" bridges at PGA Blvd. DERIVED, NHD + NBI.

**Bridges on routes out** (VERIFIED attributes from NBI; route order is DERIVED from locations):

| Bridge | Crosses | NBI type | Navigation vertical clearance | Approx. straight-line miles from plat centroid |
|---|---|---|---|---|
| US-1 (930004), "1 mi S of SR-786" | Intracoastal Waterway | 16 = movable bascule | 7.6 m (~25 ft) closed | 0.57 |
| PGA Blvd EB / WB (930106 / 930349) | Intracoastal Waterway | 16 = bascule | 6.4 m / 6.2 m | 0.91 |
| Donald Ross Rd (934160 / 934161) | Intracoastal Waterway | 16 = bascule | 10.2 m | about 3.5 |
| SR-A1A, Blue Heron (930269), 26.783 N | Intracoastal Waterway | 02 = fixed girder | **19.8 m (~65 ft)** | about 3.6 |
| Lighthouse Dr (936550), 26.8175 N | North Palm Beach Waterway (heading south) | 22 = fixed channel beam | not recorded; navigation control "0" | 0.98 |
| US-1 (930003) | **Earman River (C-17)** | 04 = fixed tee beam | **2.3 m (~7.5 ft)** | 1.6 |

- NBI lists **no road bridge** between the plat's northeast corner and the ICW channel.
- NBI covers public road bridges only. Private or small structures (for example a community entrance culvert) would not appear.
- The GIS road and canal tracts overlap by about 380 m², which suggests one internal road crossing over a canal. **Not confirmed** as a bridge or culvert, and its clearance is NOT FOUND.
- Lake Worth Inlet is south of the Blue Heron Bridge. Reaching it by the ICW means passing the US-1 bascule and then the fixed Blue Heron Bridge (65 ft per NBI).
- The Earman River (C-17) US-1 bridge is fixed with 2.3 m clearance. It is **not** on the direct route from Harbour Isles to the ICW, based on NBI and NHD positions.
- Do not claim "no fixed bridges" outright. State only what NBI shows.

## 3. History

| Item | Value | Status |
|---|---|---|
| Plat | Plat Book 86 / Page 111. The recording date is not in the GIS layer | VERIFIED (book/page only) |
| Early lot sale | 804 Harbour Isles Pl: warranty deed 2000-07-11, $525,000 (OR 11915/1359), then resold 2006-05-17 for $2,600,000. Shows lots selling by July 2000 | VERIFIED, PAPA-804 |
| Common tracts to HOA | 2001-07-27 (OR 12906/1952) | VERIFIED, PARCELS |
| Build-out | 2000–2004 (YRBLT) | VERIFIED, PARCELS |
| Developer / builder | **NOT FOUND** in any official or news source. The appraiser's sales table lists buyers only, not sellers. The original grantor is in the recorded deeds and the plat image at the Clerk | NOT FOUND |
| Village or newspaper history | **NOT FOUND**. The Village site has no history page linked from its home page, and searches returned only brokerage pages, which were excluded | NOT FOUND |

## 4. Sales, 2024-12-12 to 2026-12-12

Method: the county parcel layer carries only each parcel's **most recent** sale. It has no qualification code. I kept warranty-deed (WD) and "DT" deeds over $100,000 as arm's-length stand-ins and excluded $0/$10 and quit-claim transfers. Two limits follow from this:
- A parcel that sold twice in the window shows only its latest sale.
- Qualification is not confirmed.

| Date | Address | Price | Deed / OR book-page |
|---|---|---|---|
| 2025-04-10 | 756 Harbour Isles Ct | $8,780,000 | WD 35682/1032 |
| 2025-05-09 | 780 Harbour Isles Ct | $5,990,000 | WD 35746/1338 |
| 2025-05-30 | 732 Harbour Isles Way | $4,500,000 | WD 35821/856 |
| 2025-10-13 | 777 Harbour Isles Ct | $4,100,000 | WD 36114/709 |
| 2025-11-14 | 773 Harbour Isles Ct | $3,650,000 | WD 36136/1901 |
| 2026-03-10 | 784 Harbour Isles Pl | $7,250,000 | WD 36387/440 |
| 2026-03-26 | 753 Harbour Isles Pl | $5,100,000 | **DT** 36408/1636 (deed type unclear) |
| 2026-03-30 | 784 Harbour Isles Ct | $5,600,000 | WD 36428/1182 |
| 2026-04-02 | 804 Harbour Isles Pl | $4,860,713 | WD 36431/358 |
| 2026-04-08 | 736 Harbour Isles Way | $5,800,000 | WD 36441/637 |
| 2026-04-16 | 805 Harbour Isles Pl | $3,750,000 | WD 36465/1868 |
| 2026-05-20 | 853 Harbour Isles Pl | $6,416,058 | WD 36562/657 |
| 2026-06-20 | 848 Harbour Isles Pl | $7,650,000 | WD 36619/329 |
| 2026-07-02 | 828 Harbour Isles Pl | $4,850,000 | WD 36652/1934 |
| 2026-07-16 | 841 Harbour Isles Pl | $4,000,000 | WD 36675/1432 |
| 2026-07-21 | 849 Harbour Isles Pl | $5,975,000 | WD 36685/1448 |

- **Summary: 16 sales. Median $5,350,000. Range $3,650,000 to $8,780,000. Mean about $5.52M.** Without the DT sale: 15 sales, median $5,600,000. VERIFIED data, DERIVED statistics.
- Excluded nominal transfers: 796 Pl ($0), 765 Pl ($10), 776 Ct ($10), and 805 Ct ($10, quit-claim).
- Outside the window, the only vacant lot (Lot 23, 861 Harbour Isles Pl, 0.51 ac) sold 2023-11-27 for $8,500,000 (WD). VERIFIED, PARCELS.

## 5. Flood zones

Source: NFHL. FIRM panel **12099C0379G, effective 2024-12-20**. Zones found: AE (base flood elevation 7 ft), AE (base flood elevation 8 ft), X shaded (0.2% chance), X (minimal hazard). All zones are coastal (VERIFIED, NFHL).

Overlay results, DERIVED from parcel polygons on NFHL polygons, for 99 residential lots:

| Measure | Count |
|---|---|
| Largest share of lot in **AE, BFE 7** | 84 (83 homes + vacant Lot 23) |
| Largest share in **X, 0.2% shaded** | 13 |
| Largest share in **X, minimal** | 2 |
| Any part of the lot in an AE zone | 98 |
| Lot entirely in AE | 66 |
| Lot touching **AE, BFE 8** | 7: 804, 808 and 809 Ct; 844, 848, 852 and 861 Pl |

- The county's copy of the FEMA layer (FEMA_FLOODZONE_2024_New) gave the same zone set.
- Lot-level overlay is not a structure determination. Insurance and lenders rely on where the building sits and on elevation certificates. Page copy should say "most lots are mapped partly or wholly in Zone AE" and not give a per-home zone.

## 6. Governance and Village services

| Item | Value | Status |
|---|---|---|
| HOA name | HOMEOWNERS ASSN OF HARBOUR ISLES INC (record owner of common areas) | VERIFIED, PARCELS |
| Sunbiz filing (number, status, mandatory membership) | **NOT FOUND**. The Sunbiz search was blocked from this environment, and web search found no indexed filing. Whether membership is mandatory comes from the declaration, which is NOT FOUND | NOT FOUND |
| Gated / HOA fee claims | Brokerage listing sites only (excluded by the rules) | Do not use |
| Village Police | 560 US Highway 1, North Palm Beach FL 33408 | VERIFIED, Police page |
| Village Fire Rescue | Has its own Village page (address not pulled) | VERIFIED, Fire Rescue page |
| Village Country Club | 951 US Highway 1. County parcel 68434208000001080 is owned by "NORTH PALM BEACH VILLAGE OF", 145.69 ac, use "GOLF COURSE". The Village page offers golf tee times, public dining and memberships | VERIFIED, Country Club page + PARCELS |
| Village Hall | 501 US Highway 1 (address in the Village site footer) | VERIFIED, Village home page |
| Library | 303 Anchorage Drive | VERIFIED, Library page |
| Community Center | **1200 Prosperity Farms Road**. Its Village-owned parcel (68434208000001110, 10.0 ac) borders the Harbour Isles plat. The parcel's legal description reads "lying between PB75 P150 & PB86 P111" | VERIFIED, Parks and Recreation page + PARCELS |
| Anchorage Park Activities Building | 603 Anchorage Drive | VERIFIED, Parks and Recreation page |

## 7. Nearby context

All distances are straight-line ("as the crow flies") from the plat centroid at about 26.8316 N, -80.0693. They are **not driving distances**. Each is DERIVED from official coordinates.

| Place | Miles | Coordinate source |
|---|---|---|
| Village Community Center, 1200 Prosperity Farms Rd | 0.15 (parcel borders the plat) | PARCELS |
| Village Country Club, 951 US-1 | 0.46 | PARCELS |
| US-1 at the ICW bridge | 0.57 | NBI |
| Police, 560 US-1 | 1.5 | PARCELS |
| Library, 303 Anchorage Dr | 1.6 | PARCELS |
| I-95 at Burns Rd (overpass, not an interchange) | 1.7 | NBI |
| I-95 at PGA Blvd | 2.1 | NBI |
| I-95 at Northlake Blvd | 2.4 | NBI |
| Ocean Reef Park (county) | 3.4 | PARKS |
| Loggerhead Park (county) | 3.7 | PARKS |
| Juno Beach Park (county) | 4.3 | PARKS |

- The PARKS layer does not label which parks are beaches. Confirm beach status on the county Parks pages before writing "beach".
- John D. MacArthur Beach State Park is not in the county layer. NOT measured.
- Neighbors at the plat edge (VERIFIED, PARCELS):
  - **West / southwest**: North Palm Beach Village Plat 6 homes on Teal Way, and the Prosperity Farms Road corridor.
  - **North**: Sanctuary Cove.
  - **East**: the waterway.

## Conflicts and cautions

1. **City name.** The legal municipality is **North Palm Beach**: the parcel MUNICIPALITY field, the plat, and PAPA all agree.
   - The postal ZIP is 33410. In owners' own mailing records, 39 use "North Palm Beach", 36 "Palm Beach Gardens" and 3 "West Palm Beach", all with ZIP 33410.
   - The MLS/IDX feed's "West Palm Beach" is a mailing-city label, not the municipality.
2. **Home count.** Brokerage sites say 99, 103 or 105 homes. The county record shows **98 single-family homes + 1 vacant lot** (105 PCNs, including 6 common-area parcels). Use 98.
3. **Roads.** The roadway tract belongs to Northern Palm Beach County Improvement District, not the HOA.
4. **Name.** The plat, HOA and all addresses spell it "Harbour Isles". Not "Harbour Islands", and not "Harbor".

## Verification by the build session (2026-12-12)

- Re-queried the county parcel layer: 98 SINGLE FAMILY, 1 VACANT, year built 2000 to 2004 (median 2002), 16 deeded sales over $100,000 since 2024-12-12 (median $5.35M, range $3.65M to $8.78M), HOA and NPBCID owner names confirmed.
- Plat geometry re-read: Shape area 3,292,684 sq ft = 75.6 acres. Boundary saved as `src/lib/localGuides/harbourIslesGeometry.ts`.
- NBI re-read for 930004 (US-1, bascule, 7.6 m), 930106 (EB PGA Blvd, bascule, 6.4 m), 930269 (SR-A1A Blue Heron, fixed, 19.8 m), 930003 (US-1 over Earman River, fixed, 2.3 m).
- Village pages re-read: Community Center at 1200 Prosperity Farms Road (Parks and Recreation page); Country Club page offers memberships and tee times.
- Ylopo scope: autocomplete returns "Harbour Isles" as a community and a subdivision, both under West Palm Beach. Community + subdivision together returned 6 active and 22 sold rows (to 2024-03), every one on Harbour Isles Place, Court or Way and inside the plat ring. North Palm Beach and Palm Beach Gardens city pins returned nothing.

## Owner-dependent items (do not block the page)

- **Photography.** None of John's 5,594 photos in `Website Folders\Doyouneedphotos` (639 with GPS) was taken inside the plat. The hero is the county's 2023 aerial (`scripts/build-harbour-isles-aerial.mjs`; the 2026 image service reset the connection). Wanted: the entrance on Harbour Isles Way, a canal with docks, a street of 2000s homes, the North Palm Beach Waterway from the northeast corner.
- **Governing documents.** Declaration, bylaws and rules of the Homeowners Association of Harbour Isles, Inc. were not obtained, so the page states no fee, gate, boat-size or leasing rule. Sunbiz filing not read.
- **Developer and plat recording date.** In the recorded plat image at the Clerk (Plat Book 86, Page 111) and the first deeds; not opened.
- **Internal canal crossing.** The aerial and the road/canal tract overlap show one road crossing over an inner canal. Its clearance is not recorded; the page tells buyers to ask the association.
