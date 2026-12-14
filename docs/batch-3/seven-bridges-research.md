# Seven Bridges (GL Homes, west Delray Beach) research

All sources accessed **2026-12-12**. Research only: no forms submitted, no Ylopo or search.doyouneedahome.com calls, no Clerk disclaimer accepted, no owner-name or mailing fields used in this file.

Tags: **[V]** checked in a primary record (county property appraiser page, county staff report, FEMA); **[GIS]** county or FEMA map service, queried or measured by me; **[S]** secondary (GL Homes marketing, including archived GL pages, brokerages, listing sites, press); **[U]** seen only in a search summary or page title, or inferred, or could not be confirmed; **[CONFLICT]** sources disagree.

Short names used below:
- **PAO-club** = https://pbcpao.gov/Property/Details?parcelId=00424630050180000 (clubhouse tract)
- **PAO-gate** = https://pbcpao.gov/Property/Details?parcelId=00424630030010000 (Plat 1 Tract A, entry road)
- **PARCELS** = https://services1.arcgis.com/ZWOoUZbtaYePLlPw/arcgis/rest/services/Parcels_and_Property_Details_WebMercator/FeatureServer/0
- **PLATS** = https://services1.arcgis.com/ZWOoUZbtaYePLlPw/arcgis/rest/services/Plats/FeatureServer/0
- **AGR** = https://services1.arcgis.com/ZWOoUZbtaYePLlPw/arcgis/rest/services/Agricultural_Reserve_Map_PBC/FeatureServer/0
- **STAFF** = Palm Beach County Zoning staff report DOA-2022-00203, Hyder AGR-PUD, for the 2023-10-05 Zoning Commission: https://discover.pbcgov.org/pzb/zoning/Hearings-Meetings-ZC/06-DOA-2022-00203%20Hyder%20AGR%20PUD.pdf
- **GL16** = archived GL Homes Seven Bridges plan page showing all four collections, captured 2016-05-23: https://web.archive.org/web/20160523195421/http://www.glhomes.com/seven-bridges/new-homes/atlantic
- **GL14** = the same page captured 2014-05-12 (launch lineup): https://web.archive.org/web/20140512061744/http://www.glhomes.com/seven-bridges/new-homes/atlantic
- **GL14-amen** = archived GL amenities page, 2014-03-06: https://web.archive.org/web/20140306175346/http://www.glhomes.com:80/seven-bridges/amenities-lifestyle
- **GL19-life** = archived GL lifestyle page, 2019-10-15: https://web.archive.org/web/20191015040907/https://www.glhomes.com/seven-bridges/lifestyle
- **PRWEB14** = GL press release, 2014-02-04: https://www.prweb.com/releases/2014/02/prweb11549038.htm

## Read this first (page-copy risks)

1. **Location in the brief is wrong.** Seven Bridges is not on Hagen Ranch Road. It fills the block between **Lyons Road (east)** and **State Road 7 / US 441 (west)**, about 1.1 miles south of Atlantic Avenue, with Boca Bridges directly south [GIS] (county road centerlines, `https://maps.co.palm-beach.fl.us/arcgis/rest/services/Roads/Roads/MapServer/0`; parcel extents in PARCELS). The main entrance is on Lyons Road at Beaujolais Avenue. A second entry road comes in from SR 7 on Cabernet Drive [GIS].
2. **The Bridges sits directly across Lyons Road.** Its entry road (Golden Gate Ave) meets Lyons at the same intersection as Seven Bridges' Beaujolais Ave [GIS] (Roads layer: Beaujolais Ave ends at -80.18747, 26.42787; Golden Gate Ave starts at -80.18747, 26.42785). Both were built by GL Homes. They also use **the same four collection names**: Atlantic, Pacific, Coastal, Empire [S] (PRWEB14 says the collections were carried over from The Bridges; The Bridges release, 2013-07-03: https://www.prweb.com/releases/more_than_400_homes_sold_at_the_bridges_by_gl_homes/prweb10892220.htm). Some model names overlap too [S/U]. A listing that names a "Somerset" or "Coronado" can be in either community, so check the address, not the model name.
3. **MLS scope trap.** Seven Bridges homes are recorded as `HYDER AGR PUD PL n`, and listings use those names (a broker URL carries `hyder-agr-pud-pl-3` for 9616 Moritz Way [S]: https://www.bhsusa.com/for-sale/florida/palm-beach-county/delray-beach/4740/hyder-agr-pud-pl-3/9616-moritz-way-delray-beach-fl-33446/B26044929-6130949). **Boca Bridges** is recorded as `HYDER AGR PUD SOUTH PLAT …`. A bare "Hyder Agr Pud" prefix therefore reaches Boca Bridges. Pin the city to Delray Beach and exclude "South" [GIS].
4. **It is inside the Agricultural Reserve.** It is the development area of a 60/40 AGR-PUD, and its preserve land is elsewhere (section 3) [V][GIS]. Do not imply that the lakes or open space inside the gates are the preserve. Do not write "next to preserved farmland" without a map. GL's own disclosure warned that neighbouring land is zoned for agricultural use and that homes near SR 7 get traffic noise [S] (GL16 footer).
5. **Clubhouse size [CONFLICT].** GL said 27,000 sq ft in 2014 (GL14-amen) and 30,000 in 2019 (GL19-life) [S]. County building records show 26,858 sq ft plus a 2,307 sq ft second building, a total of 29,165 [V] (PAO-club). If a number goes on the page, say "about 27,000 to 30,000 sq ft" or give the county figure with its source.
6. **Home count.** The county shows 701 single-family homes [GIS], which matches the manager and the brokers. The "668" in the brief has no source I could find. "742" was a February 2014 headline (https://therealdeal.com/miami/blog/2014/02/07/gl-homes-to-build-742-home-delray-beach-community/, HTTP 403, title only [U]). The 1,205 units in the county approval are Seven Bridges and Boca Bridges together: 701 + 504 = 1,205 [V][GIS] (section 2).
7. **"Estates" overstates it for many homes.** The county classes 429 of 701 homes as `EXC-ZERO LOT`, a zero-lot-line building type. 207 homes are one-story, and the smallest model is about 2,450 sq ft [V] (PAO pages). In `src/lib/communities.ts` the quick fact "Luxury estates and executive homes" should become something factual, such as home sizes or counts.
8. **Restaurant name.** "Prime Seven" is GL's 2019 name [S] (GL19-life), and two brokers repeat it [S]. Whether it operates today, and under what name, is not verified [U].
9. **Do not publish** HOA lawsuits (2022 defect suit against GL; 2026 pool trip-and-fall suit), any fee or dues amounts, or the 2014 base prices. They are internal context only.
10. **Gate staffing is not verified.** There is a guardhouse at the Lyons entrance [V] (PAO-gate, "GUARD HOUSE 348" sq ft) and a second gate structure on Cabernet Drive [V] (PAO page for 00424630050010010, "Guard/Gate/Pump House"). Whether either is manned around the clock is unconfirmed [U].

## 1. Jurisdiction and location

| Item | Finding | Tag / source |
|---|---|---|
| Municipality | **Unincorporated Palm Beach County**. All 701 home PAO pages read "Municipality UNINCORPORATED", zoning "AGR-PUD AGRICULTURAL RESERVE PUD (00-UNINCORPORATED)" | [V] PAO pages, e.g. PAO-club |
| Boundary check | `PBC_Municipal_Boundaries` returns **no polygon** for the clubhouse, Lyons gate or NW-corner points, or for an envelope covering the whole community. A Delray Beach downtown test point does return a polygon, so the layer works | [GIS] https://services1.arcgis.com/ZWOoUZbtaYePLlPw/arcgis/rest/services/PBC_Municipal_Boundaries/FeatureServer/0 |
| Postal city | Delray Beach 33446 (PAO location city and listings) | [V]/[S] |
| Permits | Palm Beach County Planning, Zoning & Building, Building Division | https://discover.pbc.gov/pzb/building/Pages/default.aspx |
| Commission district | District 5 (STAFF title block; AGR layer `district`=5) | [V] |
| Roads | Lyons Rd (county) on the east; SR 7/US 441 (FDOT) on the west; Atlantic Ave at about 26.4536 N, Clint Moore Rd at about 26.4086 N; Linton Blvd ends at Lyons just north | [GIS] Roads layer above |
| Extent | 26.4240–26.4370 N, 80.2039–80.1877 W. The NE block between Quiet Vista Cir and Lyons (Kenco Ranch) is **not** Seven Bridges | [GIS] |

## 2. Parcels and plats

**Single-family homes: 701** [GIS] (PARCELS, `SUBDIV_NAME LIKE 'HYDER AGR PUD PL%' AND PROPERTY_USE='SINGLE FAMILY'`). This excludes `... SOUTH PLAT ...`, which is Boca Bridges. Every one of the 701 PAO pages was read [V].

| Recorded plat (PAO `SUBDIV_NAME`) | Plat Book/Page | Homes | Streets (homes) | Year built |
|---|---|---|---|---|
| HYDER AGR PUD PL 1 | 118/60 | 130 | Pavilion Way 49, Moriset Ct 32, Pierre Cir 31, Tropez Ln 18 | 2015–2017 |
| HYDER AGR PUD PL 2 | 120/153 | 16 | Picardy Way 16 | 2015–2020 |
| HYDER AGR PUD PL 3 | 118/77 | 157 | Eden Roc Ct 83, Labelle Ct 23, Fleur De Lis Way 22, Moritz Way 15, Germaine Dr 14 | 2015–2019 |
| HYDER AGR PUD PL 3 REPL | 119/100 | 0 | Lake tract L7B (39.6 ac) and others | — |
| HYDER AGR PUD PL 4 | 119/11 | 0 | Clubhouse Tract R, Cabernet Dr road tract, open space | — |
| HYDER AGR PUD PL 4 REPL | 120/120 | 40 | Matisse Dr 27, Balenciaga Ct 13 | 2017–2019 |
| HYDER AGR PUD PL 5 | 120/85 | 60 | Strasbourg Ln 25, Montpellier Dr 23, Cannes St 12 | 2016–2020 |
| HYDER AGR PUD PL 6 | 121/24 | 119 | Pantheon Pass 75, Vitrail Ln 44 | 2016–2019 |
| HYDER AGR PUD PL 7 | 122/184 | 126 | Cabernet Dr 61, Bozzano Dr 46, Corvino Ct 19 | 2017–2019 |
| HYDER AGR PUD PL 8 | 124/11 | 53 | Rennes Ln 40, Couture Ct 13 | 2018–2019 |
| HYDER AGR PUD PL 9 | 128/56 | 0 | Common area near the SR 7 entry | — |
| **Total** | | **701** | | **2015–2020** |

- Book/page comes from PLATS (`SUBNAME LIKE '%HYDER%'`; each record's `Clerk_Link` points to the recorded plat). **Recording dates were not retrieved.** The Clerk's site requires accepting a disclaimer, which I did not do. PLATS `CREATEDATE` values are GIS-entry dates, not recording dates [U].
- **Plat ownership is confirmed.** The clubhouse tract (PL 4 Tract R, "K/A REC") is owned by Seven Bridges Homeowners Assn Inc [V] (PAO-club). STAFF calls the PUD "Hyder (Seven Bridges) AGR-PUD" [V].
- **Listing names to test (MLS):** the 11 strings above, Title Case, also cut off partway. PL 4 has no homes; its homes are on PL 4 REPL. The 16 Picardy Way homes (PL 2) sit at the entrance and were last to be recorded as built, in 2020. That fits a model row sold off at the end, but this is inference [U]. GL advertised "Own a fully furnished designer-decorated model" in 2019-11 (Wayback CDX title).
- **Year built (701):** 2015: 156, 2016: 141, 2017: 177, 2018: 143, 2019: 77, 2020: 7 [V]. For 7 homes the PAO page gave no structural year, so the parcel-layer `YRBLT` was used for those.
- **Living area (PAO "Area Under Air"):** 2,460 to 8,758 sq ft, median 4,331. Total area 3,356 to 11,567 sq ft [V].
- **Stories:** 487 two-story, 207 one-story, 7 not shown [V].
- **Bedrooms (PAO):** 3: 175, 4: 194, 5: 257, 6: 64, 7: 2, 8: 1, not shown: 7. The PAO shows "33" beds for 9833 Montpellier Dr, a typo [V].
- **Building type (PAO "Bldg Type"):** `EXC-ZERO LOT` 429 (all of PL 6 and 7, most of PL 1 and 3); `EXC-RESIDENT` 265 (all of PL 4 REPL, 5 and 8); not shown 7 [V].
- **Lot size:** PAO acreage 0.16 to 0.77 ac, median 0.22. Polygon area 6,744 to 33,515 sq ft, median 9,525 [GIS]. Median lot width, computed from each parcel's minimum bounding rectangle: PL 3, 6 and 7 about 55 ft; PL 1 about 62 ft; PL 2 about 68 ft; PL 8 about 78 ft; PL 5 about 81 ft; PL 4 REPL about 100 ft. Not a survey [GIS].
- **Reconciliation:** county 701 = Campbell Property Management "701 units" [S] (https://www.campbellpropertymanagement.com/blog/2020/08/12/meet-the-director-larry-orbach) = brokers' 701 [S] (https://premierestateproperties.com/neighborhoods/seven-bridges/). The PUD total of 1,205 units [V] (STAFF p.1: "built out with 1,205 units") equals 701 + 504 Boca Bridges homes [GIS]. The 742 figure of 2014 predates the 2014 and 2017 master-plan amendments and is not a built count [U].

## 3. Development history and the Agricultural Reserve

| Item | Finding | Tag / source |
|---|---|---|
| Ag Reserve | **Yes.** AGR record `proj_name` "Hyder Dev", `class` "60/40 AGR-PUD", `type` "AGR-Build", `preserve_y` "No", control 2005-455, app 2014-089, map acres 741.29. Future land use "AGRICULTURAL RESERVE" | [GIS] AGR; FLU https://services1.arcgis.com/ZWOoUZbtaYePLlPw/arcgis/rest/services/Future_Land_Use/FeatureServer/0 |
| PUD | Hyder AGR-PUD, Control No. 2005-00455; GL Homes of Palm Beach Associates Ltd. as applicant/owner in 2022 | [V] STAFF p.1 |
| Development area | 742.601 acres, 1,205 units, access from Lyons Rd and SR 7. This is **Seven Bridges plus Boca Bridges**. The Seven Bridges outline is about 417 acres [GIS] | [V] STAFF; [GIS] |
| 60/40 rule | FLUE Policy 1.5.1-i.6: at least 60% preserve and at most 40% developable; preserves need not be contiguous. STAFF breakdown: 1,829.187 net acres, of which 1,097.5 acres must be preserve | [V] STAFF pp.3–4 |
| Preserve parcels | Hyder Pres 1 North (124.87 ac), Pres 2 Chico (17.98), Pres 3 SFWMD (398.03), Pres 4 SFWMD/Strazzulla (540.62), Pres 5 87th Pl S (5.00). STAFF: SFWMD Strazzulla wetland lands were approved as preserve in 2003, with a conservation easement recorded in 2005 (ORB 18768/1681) | [GIS] AGR; [V] STAFF p.4 |
| Rezoning | AGR to AGR-PUD, R-2006-0278/0279, **2006-02-23**. Amendments followed in 2008, 2009/2010, 2013 and 2014 (master plan, units, model row, cul-de-sac waiver), with the last full approval by the BCC on **2017-07-27** (R-2017-0972/0973, added land and units) | [V] STAFF "Project History" |
| 2022–23 amendment | A request to delete 23.84 ac of Hyder North Preserve 1 for the "Hyder West" swap, contingent on the ITG land-swap Comp Plan amendment. The BCC rejected the swap on 2023-10-25 [S] (https://www.wlrn.org/environment/2023-10-25/palm-beach-county-agricultural-reserve-land-swap-deal-rejected). Outcome for this DOA not checked [U]. **It does not touch the Seven Bridges development area** | [V] STAFF p.1 |
| Prior land use | The 2011 county aerial shows cultivated fields in long strips with some wooded blocks, i.e. farmland. The crop type is not identified | [GIS] `https://maps.co.palm-beach.fl.us/arcgis/rest/services/Aerials/2011/MapServer/export?bbox=-80.2050,26.4150,-80.1860,26.4380&bboxSR=4326&imageSR=4326&size=900,1090&format=jpg&f=image` |
| Developer entity | "Seven Bridges is being developed and sold by Boynton Beach Associates XXIV, LLLP" | [S] GL16 footer |
| Sales launch | Pre-launch release 2014-02-04 (PRWEB14); headline "GL Homes to launch Seven Bridges sales" 2014-02-24 [U] (https://therealdeal.com/miami/2014/02/24/gl-homes-to-launch-seven-bridges-sales); GL eblast tagged "Grand Opening New Homesites 3-5-14" (Wayback CDX URL) [U]; GL page in 2014 invited buyers to "tour our 11 gorgeous decorator models" [S] (https://web.archive.org/web/20140306175458/http://www.glhomes.com:80/seven-bridges/general-info) | [S]/[U] |
| Build-out | County year built ends 2019, with 7 homes in 2020 [V]. "GL Homes completed the community in 2019" [S] (Real Deal 2022-02-27, republished at https://www.ccfj.net/HOA/HOAFL7BridgesSuesGI.html). By 2019-07 GL sold the last homes from the Boca Bridges model center [S] (https://web.archive.org/web/20190718003206/https://glhomes.com/seven-bridges/atlantic-collection) | |
| Turnover | The HOA took over from GL on **August 1, 2020** | [S] Campbell blog dated 2020-08-12 |

## 4. Models

**33 GL plan numbers across four collections** [S] (GL14, GL16, archived GL plan pages). Full data is in `seven-bridges-models.json`.

- **Launch lineup (GL14, 2014-05-12): 21 plans.** This matches PRWEB14's "21 floorplans". Atlantic 5, Pacific 5, Coastal 6, Empire 5.
- **2016 lineup (GL16, 2016-05-23): 29 plans.** Atlantic 8, Pacific 6, Coastal 8, Empire 7. Brokers say "28 unique models" [S] (premierestateproperties). A 2016 Sun-Sentinel headline summary says 27 [U] (https://www.pressreader.com/usa/sun-sentinel-broward-edition/20160205/282394103487187, HTTP 403). **[CONFLICT]** on the count; the archived GL page itself lists 29.
- Dropped by 2016: Sebastian 753 and Juliana 905. Rialto 551 and Sanibel 555 were renamed "I" (Sanibel I confirmed with the same figures [S]: https://web.archive.org/web/20160306125435/http://www.glhomes.com/seven-bridges/new-homes/pacific/sanibel-i). Added: 12 "Grande", "II" and new Empire/Coastal plans.
- **Sizes:** 2,450 to 7,879 a/c sq ft (Summit to Vanderbilt), 3,275 to 9,869 total. GL: "Square footage is measured from the outside of exterior walls" [S] (GL16). PRWEB14: 3 to 6 bedrooms, 3 to 7½ baths, optional four-car garage [S].
- **Standard vs optional:** GL lists rooms such as "Library/Optional 4th Bedroom", where the bedroom is the option. Those are in the JSON's `options`; rooms listed plainly are in `spaces`. Garage counts are as listed. The four-car garage was an option on some plans per PRWEB14; which plans is not stated [S].
- **Not obtained:** floor-plan drawings, elevation names, GL's option price list, and the Rialto I page (HTTP 429).

**County cross-check (701 homes, PAO area under air).** The county does not record model names. County area runs up to about 60 sq ft away from GL's a/c figure. Matches marked *listing* are anchored by a listing that names the model; the rest are by size only [U].

| County living sq ft | Homes | Stories | Likely GL plan | Basis |
|---|---|---|---|---|
| 2,460 | 37 | 1 | Summit (2,450) | size |
| 2,609 | 5 | 1 | Coronado (2,605) | size |
| 3,042 | 9 | 1 | Rialto / Rialto II (3,043 / 3,042) | size |
| 3,057 | 34 | 1 | unmatched (possibly Rialto I, not read) | — |
| 3,249 | 23 | 1 | Paseo (3,258) | size |
| 3,277 / 3,378 | 21 / 10 | 2 | Summit Grande or Coronado Grande | weak |
| 3,373 | 22 | 1 | Victoria (3,396) | *listing* 9288 Tropez Ln |
| 3,537 | 44 | 2 | Somerset (3,481) | *listing* 9578 Eden Roc Ct |
| 3,788 | 16 | 1 | Venetian (3,795) | size |
| 3,932–4,022 | 46 | 2 | Manchester / Rialto Grande / Sydney | weak |
| 3,968 | 21 | 1 | Charleston Grande (3,970) | size |
| 4,248 | 42 | 2 | Vizcaya (4,209), possibly mixed with Newport (4,265) | *listing* 16695 Picardy Way |
| 4,331 | 36 | 2 | unmatched | — |
| 4,440 | 3 | 2 | Sebastian (4,435) | size |
| 4,589 | 5 | 1 | Versailles (4,590) | size |
| 4,783 | 62 | 2 | Anabelle (4,735) | *listing* 16262 Cabernet Dr |
| 4,814–4,820 | 21 | mostly 1 | Belvedere (4,840) or Windsor (4,734) | size |
| 5,055 | 12 | 2 | Colonnade (5,067/5,075) | size |
| 5,188 | 21 | 2 | Sanibel II (5,171) | size |
| 5,216–5,233 | 46 | 2 | Bassano (5,263)? | weak |
| 5,529 | 33 | 2 | Colonnade Grande (5,520) | size |
| 5,892 | 20 | 2 | Bassano Grande (5,892) | exact |
| 6,171 | 12 | 2 | Palermo (6,176) | size |
| 6,905–6,966 | 7 | 2 | Chantilly (6,898) | size |
| 7,562–7,763 | 33 | 2 | Palazzo (7,506) | *listing* 9616 Moritz Way |
| 7,869–8,758 | 19 | 2 | Vanderbilt (7,879) | *listing* 9578 Labelle Ct "largest model" |

The table covers the main clusters. About 40 homes fall in small one-off sizes that are not listed (for example 3,593 ×8, 4,387 ×5 and several single homes between 4,651 and 6,168), probably options or expansions. There is no county match for Kensington (5,928). Juliana (6,094) has one possible match at 6,073. Listing anchors come from search-result summaries of bhsusa.com, elliman.com and nestseekers.com listing pages [U]. The county figures for those addresses were read directly [V].

## 5. Amenities

| Item | Original marketing | Now / county | Tags |
|---|---|---|---|
| Clubhouse | 27,000 sq ft (GL14-amen); 30,000 (GL19-life) | 26,858 sq ft clubhouse (2016) + 2,307 sq ft second building (1,747 clubhouse/rec + 560 garage) on a 9.23-ac tract, 16701 Cabernet Dr | [S] / [V] PAO-club **[CONFLICT]** |
| Tennis | 12 Har-Tru + 1 hard, lighted; pro shop, shade pavilions, stadium seating (PRWEB14, GL14-amen, GL19-life) | The 2023 aerial shows 12 green-surface courts + 1 blue hard court. The PAO lists "Comm-Tennis Courts - Asphalt" 7,200 (hard court only; clay courts not itemised) | [S] / [GIS] aerial below / [V] |
| Pickleball | Not in the 2014 marketing | PAO: "Pickleball Courts", year **2025**, 1,856 units; court count not stated. Listings say 4 pickleball courts [U] | [V] / [U] |
| Pools | Resort pool and spa, lap pool, children's wading pool and "aqua lot", cabanas | PAO: two commercial pools (1,880 and 5,620 units, 2016), spa; aerial shows free-form resort pool, rectangular pool and a water-play area | [S] / [V] / [GIS] |
| Indoor | Lounge, indoor sports court, fitness centre, group fitness studio, card/poker rooms, game room, kids' room, catering kitchen, locker rooms, saunas, massage rooms | Not re-verified | [S] PRWEB14, GL14-amen |
| Outdoor | Full-court basketball, fenced/shaded playground, open playing field, party pavilion | PAO: basketball court 4,200, gazebo 900; aerial shows the court | [S] / [V] |
| Dining | 2014: "café" / "poolside bistro". 2019: "Prime Seven … full-service gourmet restaurant" | Current operator and name not verified | [S] / [U] |
| Gate | "Gatehouse" reached across a brook and bridge (PRWEB14) | Guard house 348 sq ft at Lyons entrance [V] PAO-gate; second gate on Cabernet Dr [V]. Staffing not verified | [U] |
| Golf | None | None in the plats or AGR record | [GIS] |

Clubhouse aerial: `https://maps.co.palm-beach.fl.us/arcgis/rest/services/Aerials/2023/MapServer/export?bbox=-80.2018,26.4268,-80.1974,26.4302&bboxSR=4326&imageSR=4326&size=1400,1080&format=jpg&f=image`

## 6. HOA (no fee amounts)

| Item | Finding | Tag / source |
|---|---|---|
| Name | Seven Bridges Homeowners Association, Inc. (PAO owner of common tracts, written "ASSN INC" and "ASSOCIATION INC") | [V] PAO-club, PAO-gate |
| Sunbiz | Not checked: search.sunbiz.org returned HTTP 403 to automated requests | [U] |
| Manager | Campbell Property Management (2020 blog; named again in a January 2026 lawsuit report) | [S] Campbell blog; [U] https://bocapost.com/lawsuits/delray-beach-seven-bridges-hoa-sued-over-alleged-poolside-trip-and-fall/ |
| Turnover | 2020-08-01 | [S] Campbell blog |
| Capital contribution | A search summary of a Palm Beach Post item (2024-03-02, HTTP 403) mentioned a board adopting a capital contribution rule; I could not confirm it concerns Seven Bridges | [U] |
| Sale and lease approval, lease minimums, architectural review | **Not found.** The declaration was not retrieved | [U] |
| Dues coverage | One listing site says common areas, grounds, security, recreation, reserves, management, trash. Not verified | [U] |

## 7. Similar communities: do not confuse

| | Seven Bridges | The Bridges | Boca Bridges | Lotus | Lotus Palm | Lotus Edge |
|---|---|---|---|---|---|---|
| Where | W of Lyons, E of SR 7, S of Linton's west end | **E of Lyons, directly opposite** Seven Bridges' entrance | W of Lyons, E of SR 7, directly S of Seven Bridges | E of Lyons, S of The Bridges, N of Clint Moore | West Boca, Golf Course Rd (rec 20345) | West Boca, EF Johns Pkwy (rec 9335) |
| Postal city | Delray Beach | Delray Beach | Boca Raton | Boca Raton | Boca Raton | Boca Raton |
| Recorded as | HYDER AGR PUD PL 1–9 | BRIDGES PL 1–8 | HYDER AGR PUD SOUTH PLAT ONE–EIGHT | BRIDGES MIZNER PUD BRIDGES SOUTH | BOCA RATON GOLF COURSE PUD | JOHNS WEST PUD |
| Homes (county SF) | 701 | 591 | 504 | 804 | 525 | 649–655 planned |
| Built (county) | 2015–2020 | 2012–2016 | 2016–2023 | 2018–2024 | 2023–2025 | 2024– |
| Golf | No | No course of its own [S]; Mizner Country Club is a separate club to its north [GIS] | No [S] | No | No | No |
| One source | this file | GL release 2013-07-03 (591 homes, 16,000 sq ft clubhouse, 6 Har-Tru + 1 hard) https://www.prweb.com/releases/more_than_400_homes_sold_at_the_bridges_by_gl_homes/prweb10892220.htm | PARCELS (`HYDER AGR PUD SOUTH%`) | `docs/batch-2/lotus-research.md` | same | same |

- The Bridges count is from PARCELS (`SUBDIV_NAME LIKE 'BRIDGES PL%'`, 591 SF, years 2012–2016) [GIS], and it equals GL's 2013 figure of 591 [S]. The Ag Reserve layer has it in "Bridges-Mizner Dev Area" (petition 2004-250, `golf_yn` N) [GIS]. One brokerage says The Bridges has a "mandatory membership" [U] (search summary, bexrealty.com). Not verified; do not repeat it.
- Boca Bridges: 504 county homes [GIS] match the 504 figure on brokerage pages [S]. It shares the SR 7 entry road with Seven Bridges: Sauvignon Pkwy turns south off Cabernet Dr just inside SR 7, before the Seven Bridges gate [GIS] (Roads layer; 2023 aerial).
- Lotus, Lotus Palm, Lotus Edge: figures from `C:\Users\johno\dev\b3\docs\batch-2\lotus-research.md` (county counts, accessed 2026-12-12).

## 8. Flood zone

**FEMA Zone X, "area of minimal flood hazard", for 100% of the outline** (two Zone X polygons, `SFHA_TF`=F) [GIS] (`https://hazards.fema.gov/arcgis/rest/services/public/NFHL/MapServer/28/query`, envelope of the outline). FIRM panel **12099C0965F**, effective **2017-10-05** [GIS] (NFHL layer 3). The county's `FEMA_PENDING_2024` layer returns nothing here [GIS]. Zone X still allows flooding; lenders and insurers judge each lot.

## 9. Schools

Address lookup only, no school names. School District of Palm Beach County: https://www.palmbeachschools.org/ ("Find My Zoned School" under Student Registration; the district site refused automated access, so the exact URL was not confirmed). A district page also refers to www.findmyschool.info [U].

## 10. Map data

**Outline** (union of all HYDER AGR PUD PL 1–9 parcels, simplified to 17 vertices, area within 0.1% of the unsimplified union, about 417 acres) [GIS], `[lng, lat]`:

```json
[[-80.20385,26.43687],[-80.1959,26.43695],[-80.19588,26.43509],[-80.19795,26.43503],[-80.19794,26.43321],[-80.19889,26.4332],[-80.19895,26.43315],[-80.19894,26.43147],[-80.19888,26.4314],[-80.18778,26.43151],[-80.18771,26.42515],[-80.18788,26.42502],[-80.18787,26.42422],[-80.1877,26.42414],[-80.1877,26.42403],[-80.20369,26.42396],[-80.20385,26.43687]]
```

No foreign parcel's representative point falls inside it [GIS].

**Points** (read by eye from the 2023 county aerial, approximate) [GIS]:
- Lyons Road gatehouse (Beaujolais Ave): **[-80.1891, 26.4278]**
- Clubhouse building, 16701 Cabernet Dr: **[-80.1998, 26.4281]** (tract centroid [-80.19955, 26.42854])
- West gate on Cabernet Dr, SR 7 side: **[-80.2001, 26.4244]**
- Aerial checks: Lyons `...Aerials/2023/MapServer/export?bbox=-80.1905,26.4268,-80.1868,26.4290&bboxSR=4326&imageSR=4326&size=1300,780&format=jpg&f=image`; west gate `...bbox=-80.2018,26.4235,-80.1980,26.4270...&size=1200,1100...`

**Queries**
- Homes: PARCELS `SUBDIV_NAME LIKE 'HYDER AGR PUD PL%' AND PROPERTY_USE='SINGLE FAMILY'` (701; `PL%` excludes `SOUTH PLAT`). Do not request owner or mailing fields. `ZIP1` is the owner's mailing ZIP, and `MUNICIPALITY` in this layer is the postal city, not the jurisdiction.
- Plats: PLATS `SUBNAME LIKE 'HYDER AGR PUD PL%'` (11 records).
- Clubhouse: `PARID='00424630050180000'`.

## 11. Still open

- Plat recording dates (Clerk; needs the disclaimer accepted by a person).
- Declaration and rules: lease minimum and frequency, approval process, capital contribution, pets.
- Sunbiz filing (manual browser).
- Current restaurant name and operator, gate staffing, pickleball court count.
- Rialto I figures; GL floor-plan drawings and elevation names.
- Whether DOA-2022-00203 was approved or withdrawn after the October 2023 swap vote (does not affect Seven Bridges' development area).

## 12. Material facts

| Claim | Source | Date | Result | Limitations |
|---|---|---|---|---|
| Unincorporated Palm Beach County | PAO pages (all 701); PBC_Municipal_Boundaries | 2026-12-12 | Confirmed [V][GIS] | Postal city is Delray Beach |
| 701 single-family homes | PARCELS; PAO; Campbell blog; brokers | 2026-12-12 | Confirmed [GIS], three sources agree | "742" (2014) and "668" are unsupported |
| Recorded as Hyder AGR PUD PL 1–9 (homes on PL 1, 2, 3, 4 REPL, 5, 6, 7, 8) | PLATS; PARCELS; PAO-club | 2026-12-12 | Confirmed [GIS][V] | Recording dates not retrieved |
| Inside Ag Reserve; development area of a 60/40 AGR-PUD (control 2005-455) shared with Boca Bridges, 1,205 units on 742.6 ac | AGR layer; STAFF | 2026-12-12 | Confirmed [GIS][V] | Preserve parcels are off-site |
| Rezoned to AGR-PUD 2006-02-23; last BCC approval 2017-07-27 | STAFF project history | 2026-12-12 | Confirmed [V] | Resolution texts not read |
| Built 2015–2020 | PAO year built (all 701) | 2026-12-12 | Confirmed [V] | 7 homes use the parcel-layer year |
| Living area 2,460–8,758 sq ft; 207 one-story | PAO | 2026-12-12 | Confirmed [V] | County measure, not builder a/c |
| 33 GL plans, four collections; 21 at launch, 29 in 2016 | GL14, GL16 (archived GL) | 2014/2016 snapshots, read 2026-12-12 | Confirmed from builder pages [S] | Brokers say 28; Sun-Sentinel 27 [CONFLICT] |
| Clubhouse 26,858 + 2,307 sq ft (county) vs 27,000 / 30,000 (GL) | PAO-club; GL14-amen; GL19-life | 2026-12-12 | [CONFLICT] | Tax-roll vs marketing measure |
| 12 Har-Tru + 1 hard tennis court | PRWEB14; GL19-life; 2023 aerial | 2014, 2019, 2023 | Confirmed by aerial [S][GIS] | Clay surface not itemised by PAO |
| Pickleball added 2025 | PAO-club extra features | 2026-12-12 | Confirmed [V] | Court count unknown |
| Turnover to owners 2020-08-01; manager Campbell | Campbell blog | 2020-08-12 | [S] | Not checked against Sunbiz |
| FEMA Zone X (minimal), panel 12099C0965F eff. 2017-10-05 | FEMA NFHL layers 28 and 3 | 2026-12-12 | Confirmed [GIS] | Not lot-specific advice |
| The Bridges is a different GL community directly across Lyons Rd, 591 homes, 2012–2016 | PARCELS; Roads; GL 2013 release | 2026-12-12 | Confirmed [GIS][S] | Shares collection names |
