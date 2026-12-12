# Lotus (GL Homes, west Boca Raton) research

All sources accessed **2026-12-12**. No forms submitted, no Ylopo or search.doyouneedahome.com calls.

Confidence labels: **[county]** = Palm Beach County record or GIS; **[builder]** = GL Homes material; **[HOA mgr]** = GRS Community Management; **[3rd]** = broker or listing site; **[site]** = already on our site; **[unverified]** = seen only in a search summary, a page title, or could not be confirmed.

## 0. Read first: problems found

1. **Our Lotus page says Lotus Palm is still being built.** `src/lib/communities.ts` (entry `lotus`: overview, place notes "three different communities" and "New build nearby", highlights, two FAQs) calls both Lotus Palm and Lotus Edge under construction. County records show 525 homes platted and built 2023–2025 in Lotus Palm, and a broker article says it is sold out [3rd] (https://amiesellsfl.com/blog/lotus-palm-sold-out-the-web-still-prices-it-like-it-didnt, opening section). Only Lotus Edge is still selling [builder] (https://www.glhomes.com/lotus-edge/, hero).
2. **Clubhouse size is unsettled** (26,000 vs 30,000; county building records total about 21,200). See section 3.
3. **8804 Skyward Street** is `Active Under Contract` in `src/lib/listings.ts` (since 2026-11-11). Its physical features are usable; publish nothing about price, contract or the sellers' purchase history.
4. **Original GL Lotus plan pages could not be read.** glhomes.com/lotus returns 404 and the Wayback Machine blocked automated requests (HTTP 429), which I did not work around. A person with a browser can open them; URLs are in section 2.

## 1. The three communities

| | Lotus (original) | Lotus Palm | Lotus Edge |
|---|---|---|---|
| Builder | GL Homes | GL Homes | GL Homes |
| Sales | Models opened Jan 2019 (page titles only, see below) | Announced spring 2022, lottery | Introduced early 2024, still selling |
| Year built on county roll | 2018–2024, mostly 2020–2022 | 2023–2025 | 2024–2026 so far |
| Homes | **804** | **525** | 649 or 655 (conflict) |
| Recorded plats | Bridges Mizner PUD, Bridges South Plats One–Seven, plus Plat Six Replat No. 1 | Boca Raton Golf Course PUD Plats One–Six | Johns West PUD Plats One–Three so far |
| HOA | Lotus Homeowners Association, Inc.; GRS manages | Lotus Palm Homeowners Association, Inc.; GRS | Separate; developer-controlled [3rd] |
| Lot widths | About 50 ft and 62 ft (computed, see section 6) | 50 ft Fiji, 62 ft Bali [3rd] | Not verified |
| Clubhouse, marketed | 26,000 or 30,000 sq ft | 26,500 or about 26,000 | 39,000 |
| Rec parcel [county] | 8190 Paradise Bay Ave, 8.51 ac | 20345 Golf Course Rd, 5.87 ac | 9335 EF Johns Pkwy, 8.78 ac (no building on the roll yet) |
| Courts | 7 clay tennis, 1 hard, 6 pickleball | 6 tennis, 5 pickleball (another source: 5 clay + 1 hard, 4 pickleball) | 6 tennis, 10 pickleball, 2 padel |
| Status | Built out, resale only | Sold out [3rd]; resale | New homes and decorated models for sale |

Sources for the table:
- Lotus homes: county parcel query (section 6) returns 804 single-family parcels; GRS page says 804 [HOA mgr] https://www.grsmgt.com/association/lotus-hoa/ .
- Lotus dates: titles of archived GL posts, content not read [unverified]: "model grand opening set for January 12" and "celebrates successful grand opening" (2018/12 and 2019/01), "clubhouse now open" (2022/01), "furnished model homes for sale" (2022/07), under https://www.glhomes.com/lotus/updates/ . Index: https://web.archive.org/cdx/search/cdx?url=glhomes.com/lotus&matchType=prefix . Launch article dated 2019-02-10 [3rd] https://www.pearlantonacci.com/blog/gl-homes-launches-sales-at-lotus-in-boca-raton/ .
- Lotus Palm: county (89+24+84+99+62+167 = 525 parcels); announcement, lot widths [3rd] https://www.pearlantonacci.com/blog/lotus-palm-new-homes-in-boca-raton/ (2022-04-23); clubhouse and courts [3rd] https://www.palmbeachcountyhomeforsale.com/blog/lotus-palm-boca-raton-west-boca-gl-homes-new-construction-525-homes-bali-fiji-collections-26500-sq-ft-clubhouse-hoa-developer-transition-buyer-guide/ . County building records at 20345: 20,574 sq ft (17,004 clubhouse + 3,570 gym) plus 1,215, built 2024.
- Lotus Edge: introduction URL https://www.glhomes.com/lotus-edge/lifestyle/updates/2024/01/introducing-lotus-edge/ [unverified, title only]; current amenities and courts [builder press release, Aug 2026] https://www.prweb.com/releases/gl-homes-opens-sale-of-fully-decorated-model-homes-at-lotus-edge-302856360.html ; 655 [3rd] https://www.discoversouthflorida.com/blog/lotus-communities-luxury-homes-boca-raton/ ; 649 [3rd] https://bocapalmestates.com/blog/lotus-lotus-palm-and-lotus-edge-share-a-builder-their-hoa-fees-dont-agree . County so far: 332 single-family + 19 vacant parcels, so platting is incomplete.
- Developer control: the bocapalmestates article says the original Lotus HOA has passed to an elected owner board and Lotus Edge has not [3rd]. Turnover date **not verified**.

Each community has its own gate, clubhouse and association [site]; the separate rec parcels and separate GRS association pages support this.

## 2. Original Lotus model inventory

**Completeness:** 16 base plans (10 Fiji, 6 Bali) with beds, baths, living area, garage, stories and elevation names, from one broker page that reproduces the builder's plan data [3rd]: https://www.premierlivingfl.com/community/lotus ("Collections" and "Floorplans"). Two other broker pages give the same 16 names [3rd] (https://thebridgesconnection.com/lotus-boca-raton-fl/ ; https://southfloridahomechoices.com/lotus-boca-raton/). **Not obtained:** builder total area per model, floor-plan drawings, the builder's option list.

The launch lineup was 12 plans [3rd]. The other four are most likely Tahiti, Kauai, Moorea and Java; an archived GL post title from July 2019 announces "four new home designs" (inference, content not read).

### Builder figures

| Model | Collection | Beds | Baths | Living sq ft | Garage | Stories | Elevations | Flex notes [3rd, southfloridahomechoices] |
|---|---|---|---|---|---|---|---|---|
| Bora | Fiji | 2 | 2 | 1,966 (also seen: 1,996) | 2 | 1 | Select, Select Front, Premium | Den / opt. 3rd bed |
| Tahiti | Fiji | 2 | 2.5 | 2,110 | 2 | 1 | Select, Premium | Den / opt. 3rd bed |
| Maui | Fiji | 3 | 3 | 2,239 | 2 | 1 | Select, Premium, Premium Front | Den / opt. 4th bed; an "expanded" version exists |
| Kauai | Fiji | 4 | 3 | 2,646 | 2 | 2 | Select, Premium | Loft |
| Moorea | Fiji | 3 (opt. 4) | 4 | 2,990 | 2 | 2 | Select, Premium | Den / opt. 4th bed, loft |
| Samoa | Fiji | 4 | 4.5 | 3,249 | 2 | 2 | Select, Premium | Den / opt. 5th bed, loft |
| Caledonia | Fiji | 4 | 5 | 3,307 | 2 | 2 | Select, Premium, Premium Front | Den / opt. 5th bed, loft, game room |
| Mariana | Fiji | 4 | 5 | 3,805 (also seen: 3,801) | 2 | 2 | Select, Premium, Premium Front | Den / opt. 5th bed, loft |
| Honolulu | Fiji | 5 + loft | 5 | 3,591 | 3 | 2 | Select, Premium | An "Extended" version is named by one site |
| Polynesia | Fiji | 5 | 7 | 4,486 | 2 | 2 | Select, Select Front, Premium | Loft |
| Java | Bali | 3 | 3.5 | 2,762 | 3 | 1 | Select, Premium | Den; opt. 4th bed |
| Santo | Bali | 3 | 3.5 | 2,759 | 3 | 1 | Select, Select Front, Premium | Den / opt. 4th bed [3rd listing text] |
| Pacifica | Bali | 4 + den + loft | 4.5 | 3,652 | 3 | 2 | Select, Premium | |
| Laguna | Bali | 5 + den + loft | 5.5 | 3,993 | 3 | 2 | Select, Premium | |
| Sumatra | Bali | 5 | 5.5 | 4,875 | 3 | 2 | Select, Premium | 8804 Skyward: media room, gym, loft, club room/den [site] |
| Maldives | Bali | 5 | 5 full + 2 half | 5,160 | 4 | 2 | Select, Premium, Premium Front | Opt. 6th bed as media room; den, loft, game room [3rd, Antonacci] |

"Select" and "Premium" are elevation names, not sizes.

Collection ranges for **total** area: Fiji 2,675–5,299, Bali 3,736–6,736 [3rd] (southfloridahomechoices).

Archived GL plan pages for a manual check: `https://web.archive.org/web/2020/https://www.glhomes.com/lotus/fiji-collection/{bora-51, samoa-50, tahiti-52, kauai-53, moorea-54, caledonia-55, polynesia-56, mariana-57, maui-58, honolulu-59}` and `.../lotus/bali-collection/{java-61, santo-62, sumatra-63, maldives-64, pacifica-66, laguna-67}`.

### County cross-check: all 804 homes

Each parcel's page at `https://pbcpao.gov/Property/Details?parcelId=<PARID>` (section "Structural Details") gives area under air, total square feet, stories, beds, baths and garage area. I read all 804 and grouped them by living area. **The county does not record model names**; assignment is mine, by closeness to the builder figure, anchored where a listing named a model.

| Model group | Homes | County living sq ft | County total sq ft | Basis |
|---|---|---|---|---|
| Bora | 9 | 1,952–2,202 | 2,682–2,687 | size |
| Tahiti | 18 | 2,106–2,191 | 2,821–2,863 | size |
| Maui | 34 | 2,240–2,255 | 2,882–2,962 | size |
| Maui expanded | 65 | 2,318–2,403 | 2,951–3,056 | 17251 Teton River and 17562 Sparkling River listed as expanded Maui |
| Kauai | 9 | 2,628–2,645 | 3,456–3,768 | size |
| Moorea | 28 | 2,999–3,092 | 3,782–4,113 | 17297 Sea Blossom listed as Moorea |
| Java or Santo (cannot separate) | 80 | 2,704–2,828 | 3,550–3,807 | 8816 Skyward listed as Java |
| Samoa or Caledonia (cannot separate) | 54 | 3,174–3,432 | 4,131–4,484 | sizes overlap |
| Honolulu | 38 | 3,649–3,687 | 4,825–5,194 | size, 5 beds, 3-car (weakest match) |
| Pacifica | 21 | 3,681–3,773 | 4,965–5,045 | 17112 Aquavera listed as Pacifica |
| Mariana | 103 | 3,802–3,888 | 4,591–5,303 | size |
| Laguna | 19 | 4,084–4,168 | 5,475–5,910 | 8568 Dream Falls listed as Laguna |
| Polynesia | 162 | 4,484–5,317 | 5,662–7,129 | 17386 Sea Blossom, 17563 Sparkling River listed as Polynesia |
| Sumatra | 51 | 4,862–5,005 | 6,263–6,677 | 8804 Skyward, 17166 Wandering Wave, 17065 Rainbow Falls |
| Maldives | 111 | 5,315–5,479 | 7,142–7,545 | 8845 Skyward, 17100 Wandering Wave listed as Maldives |
| Unmatched | 2 | 2,268 and 2,568 | | 17186 Blue Bayou, 17325 Pagoda Palms |
| **Total** | **804** | | | |

Listing anchors come from [3rd] pages: https://theruccogroup.com/realestate/subdiv-21399-Lotus-Boca-Raton/up/?mode=listview , https://www.tomdayproperties.com/lotus/ , https://www.susanjpennrealtor.com/lotus-boca-raton/ , and search summaries (Moorea, Laguna, Maldives anchors are [unverified]).

Stories on the roll: 206 one-story, 598 two-story. 8804 Skyward: 4,932 living / 6,263 total, matching our listing data exactly.

## 3. Amenities, gate, lawn, social, restaurant

| Item | Finding | Source |
|---|---|---|
| Clubhouse size | "Over 26,000" on more than 8 acres | [HOA mgr] GRS page, amenities |
| | About 30,000 | [3rd] https://www.bocaratonrealestate.com/lotus/ (clubhouse section); premierlivingfl |
| | Building records: 16,468 clubhouse + 3,692 gymnasium (2022) + 1,008 (2020) = 21,168. A tax-roll measure; may exclude covered outdoor areas | [county] parcel 00424632080180000 |
| Tennis | 7 lighted clay + 1 lighted hard (asphalt) | [HOA mgr]; confirmed by county 2023 aerial |
| Pickleball | 6 | [HOA mgr]; confirmed by aerial |
| Older court counts | 6 clay + 6 pickleball (2019 launch); 6 tennis + 5 pickleball elsewhere | [3rd] Antonacci; discoversouthflorida. Treat as outdated |
| Other outdoor | Resort pool, lap pool, whirlpool spa, interactive water play, cabana baths, outdoor basketball, party pavilion, shaded playground, racquet pro shop | [HOA mgr] |
| Indoor | Fitness center, indoor sports court, game room, card room, multi-purpose room, lounge with bar and catering kitchen, lockers | [HOA mgr] |
| Restaurant | Luna Bistro, poolside seating; dining billed separately from HOA | [HOA mgr]; [site]; billing [3rd] bocaratonrealestate. Hours not verified |
| Gate | 24-hour manned | [site] listing and community entry; roving patrol claimed by [3rd] bocaratonrealestate |
| Lawn | Association maintains each home's lawn/landscaping. Scope (shrubs, trees, irrigation) **not verified** | [site] listing; [3rd] |
| Alarm | Basic home alarm monitoring included | [site] skyward page; [3rd] hoaguideflorida https://hoaguideflorida.com/boca-raton/lotus/ |
| Cable/internet | One site says included. **Conflicts** with other coverage lists, which omit it. Do not publish without the budget | [3rd] bocaratonrealestate, HOA section |
| Social | Full-time social director, monthly calendar (John photographed one) | [site] listing community photos |
| Golf / club membership | None | [site]; [3rd] bocaratonrealestate |

## 4. Rules (no dollar figures for publication)

| Rule | Finding | Source |
|---|---|---|
| Capital contribution | Buyer pays two quarterly assessments at transfer | [HOA mgr] GRS page, fees |
| Assessments | Billed quarterly, due the 1st; late fee applies | [HOA mgr] |
| Sale/lease approval | Each purchase or lease needs an application and certificate of approval | [HOA mgr] |
| Exterior changes | Architectural Control Committee approval | [HOA mgr] |
| Leasing | Whole home only; tenant names and lease to HOA within five days of signing and before move-in; owners behind on dues need written consent. Minimum term and leases per year **not verified** | [3rd] bocaratonrealestate, "Renting out a home" (cites the declaration) |
| Pets | Common household pets; leash or fenced yard; no breeding; pit bulls (incl. Staffordshire types), Rottweilers, Presa Canarios, declared-dangerous dogs, livestock, reptiles, poultry barred | [3rd] same page, "Pets" |

I did not retrieve the recorded declaration or Rules & Regulations (GRS page offers them as downloads). Read them before stating leasing or pet rules.

Dated dues history, internal reference only: about $417/mo estimated at launch (Feb 2019, Antonacci); $652/mo (cited as Jan 2025, https://glennluxuryhomes.com/blog/lotus-in-boca-raton-the-hoa-fee-that-changed-and-the-websites-that-didnt); $720/mo billed $2,160 quarterly, contribution $4,320 (our 8804 Skyward data, 2026). HOA incorporated 2017 (hoaguideflorida). Sunbiz blocked automated access, so entity filings are unchecked.

## 5. Comparable communities

| | Lotus | Boca Bridges | Seven Bridges | Lotus Palm | Lotus Edge |
|---|---|---|---|---|---|
| Homes [county] | 804 | 504 | 701 | 525 | 649–655 planned [3rd] |
| Built [county] | 2018–2024 | about 2016–2023 | 2015–2020 | 2023–2025 | 2024– |
| Clubhouse building area [county] | 21,168 | 23,319 (21,595 + 1,724) | 29,165 (26,858 + 2,307) | 21,789 | none on roll |
| Clubhouse marketed | 26,000 / 30,000 | 27,000 | 30,000 | 26,500 | 39,000 |

- Plat attribution for **Seven Bridges** (Hyder AGR PUD Plats 1–8, rec 16701 Cabernet Dr) and **Boca Bridges** (Hyder AGR PUD South Plats, rec 9500 Sauvignon Pkwy) is inferred from parcel counts and street names, not from a plat that carries the marketing name.
- Seven Bridges: announced 2014 with 12 Har-Tru and 1 hard court, indoor sports court and cafe [builder release] https://prweb.com/releases/2014/02/prweb11549038.htm . Restaurant "Prime Seven" and 30,000 sq ft [3rd/unverified search summary]. Visible difference: larger tennis center and older homes than Lotus.
- Boca Bridges: full-service restaurant, bar and ballroom [builder page via search summary, unverified; fetch failed] https://www.glhomes.com/boca-bridges/lifestyle/ . Visible difference: fewer homes (504). It sits on the other (west) side of Lyons Road (its streets, e.g. Sauvignon Pkwy, run west of Lyons in county road data).
- Lotus Edge vs Lotus: padel, sauna, cold plunge, massage rooms, 10 pickleball courts, new construction [builder release above].
- Do not state relative prices or dues without MLS and budget data.

## 6. County map data

**Parcels (current; use this for the map)**
`https://services1.arcgis.com/ZWOoUZbtaYePLlPw/arcgis/rest/services/Parcels_and_Property_Details_WebMercator/FeatureServer/0`

- All Lotus: `SUBDIV_NAME LIKE 'BRIDGES MIZNER PUD BRIDGES SOUTH%'`
- Homes only: add `AND PROPERTY_USE='SINGLE FAMILY'` (returns 804)
- Clubhouse: `PARID='00424632080180000'` (Plat Four, Tract R)
- GeoJSON: `.../query?where=<clause>&outFields=PARID,STREET_NUMBER,STREET_NAME,STREET_SUFFIX_ABBR,SUBDIV_NAME,PROPERTY_USE&outSR=4326&f=geojson` (2,000 per page)
- **Do not request owner-name or mailing fields**; the layer carries them.
- `SUBDIV_NAME` is truncated to 40 characters (values end `PLAT ON`, `PLAT TW`, etc.).

**Plats**
`https://services1.arcgis.com/ZWOoUZbtaYePLlPw/arcgis/rest/services/Plats/FeatureServer/0` , where `SUBNAME LIKE 'BRIDGES MIZNER PUD BRIDGES SOUTH%'` (8 records, field `Clerk_Link` points to the recorded plat). Its data was last edited in 2024.

| Plat | Book/Page | Homes | Streets |
|---|---|---|---|
| One | 126/46 | 184 | Rainstream Rd, Quiet Inlet Ln, Skyward St, New River Falls Rd, Aquavera Way, Pagoda Palms Dr |
| Two | 126/174 | 28 | Pagoda Palms Dr, Rainstream Rd |
| Three | 129/35 | 116 | Apple Falls Ln, Sea Blossom Way, Torrey Isles Ter, Tower Bridge Ct, Pagoda Palms Dr, Teton River Rd |
| Four | 129/162 | 0 (entry road, open space, rec tract) | Paradise Bay Ave |
| Five | 129/90 | 119 | Wandering Wave Ave, Dream Falls St, Five Waters Ave, Dearborn River Way |
| Six | 129/196 | 205 | Sparkling River Rd, Windy Pointe Ln, White Wave Ter, Blue Bayou Dr, Teton River Rd, Oceanus Dr, Wildwood Lakes Dr |
| Six, Replat 1 | 131/154 | 5 | Sparkling River Rd |
| Seven | 131/16 | 147 | Watersprite Lakes Rd, Rainbow Falls Trl, Teton River Rd, Laurel Falls Dr, Fishhawk Falls Ct |
| **Total** | | **804** | |

Reconciliation: county 804 = GRS 804 = our 8804 page 804. Sites saying 802 or 805 are off; `communities.ts` "about 800" is fine.

**Roads:** `https://maps.co.palm-beach.fl.us/arcgis/rest/services/Roads/Roads/MapServer/0` , field `STREET` (e.g. `STREET='Paradise Bay Ave'`), private streets have `RESP_AUTH='PRI'`. Filter by the street list above; a bounding box also catches neighbors.

**Gate:** gatehouse on the entry road (Paradise Bay Ave) just east of the fountain roundabout at Lyons Road, approximately **26.4205, -80.1851**. Read by eye from the 2023 county aerial (no gate layer found):
`https://maps.co.palm-beach.fl.us/arcgis/rest/services/Aerials/2023/MapServer/export?bbox=-80.18680,26.41950,-80.18380,26.42110&bboxSR=4326&imageSR=4326&size=1500,800&format=jpg&f=image`

**Extent:** about 26.4164–26.4237 N, 80.1873–80.1722 W; Lyons Road on the west, Florida's Turnpike just east. Clubhouse sits at the east end, near 26.420, -80.1735.

**Lot widths (computed):** minimum bounding rectangle of each of the 804 parcel polygons: 299 lots at 50 ft, 154 at 62 ft, the rest irregular; typical depth about 127 ft. Lot area: 6,020 min, 7,331 median, 15,751 max sq ft. Not a survey.

**Listing search note (not tested):** the alias list in `src/lib/ylopoAliases.ts` has no name for Plat Six Replat No. 1 (`... SOUTH PL SIX`, 5 homes).

## 7. Still open

- Builder plan sheets: total area per model, options, drawings (manual browser visit to the archive, or ask GL Homes).
- Recorded declaration and current Rules & Regulations: lease term and frequency, pet rules.
- Current budget: what the assessment covers (cable/internet, landscaping scope).
- Clubhouse square footage: pick a source, or omit the number.
- HOA turnover date.
