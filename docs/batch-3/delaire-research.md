# Delaire Country Club (City of Delray Beach): research

Research only. All sources accessed **2026-12-12**. No dollar figure for membership appears anywhere in this file, and none goes on the page.

Tags: **[V]** read in a primary or official source (county, FEMA, state). **[V-club]** the club's own website or press release (official for club facts, but self-reported marketing). **[S]** secondary (brokerage, press, directory, recruiter, search summary). **[U]** unverified or not found. **[GIS]** computed by us from public map layers. **[CONFLICT]** sources disagree.

## Read this first (page-copy risks)

1. **Delaire is inside the City of Delray Beach, not unincorporated and not Boca Raton.** [GIS] All 323 improved lots, the 3 vacant lots and 100% of the community outline fall inside the City of Delray Beach polygon (section 1). The PCN municipality code is `12` (Delray Beach) on every parcel, and county zoning is City of Delray Beach R-1-AA. The land directly **west across Military Trail (Polo Club) and directly south (Bocaire) is unincorporated**, which is probably where the confusion comes from.
   - `src/lib/communities.ts` (slug `delaire-country-club`, ~line 4377) says "one of **Boca Raton's** most intimate private settings". **Wrong. Fix.**
   - `src/lib/countryClubs.ts` (~line 429) has `area: 'Boca Raton and Delray Beach'`. The community is wholly in Delray Beach; at most say "on the Delray Beach / Boca Raton line" (the 2010 club release says that).
   - `communities.ts` quick fact "Resort-style luxury residences" is filler; replace with the counts below.
2. **ZIP is 33445, not 33484.** [GIS] County situs addresses: 327 Delaire addresses are ZIP 33445; the only 33484 address is the gate/common parcel on S Military Trail. The club also uses 33445. There is **no "16300 Delaire Circle"**; the club is **4645 White Cedar Lane, Delray Beach, FL 33445** [V-club].
3. **Single-family only.** [GIS] No condominium, villa or townhouse parcels exist in the three Delaire plats. Do not write "condos/villas".
4. **Home count: use "326 homesites" or "about 325 residences".** [GIS] 326 residential lots (323 improved, 3 vacant). Club pages say 325 residences (membership page) and 324 families (home page) [V-club]; 2010 release said 326 single-family homes. Minor [CONFLICT]; all consistent with 326 platted lots.
5. **Membership is required for every owner** (club wording, see section 3). Whether it is "equity" today is not stated on the club site; only third-party and 2019 recruiter sources say Resident Equity. Do not print "equity" without the club's documents.
6. **Fee figures exist in third-party sources** (a 2019 recruiter profile, golf directories, brokerage pages). **Do not copy any of them.**
7. **No named developer.** Do not name one. The only sourced statement is that members bought the club from "its original developers in the early 1980's" [S].
8. **Do not match listings on "DEL AIRE" text.** "Del Aire Ct" is a street in Pines of Delray (condos, different community), and "Bocaire" is the neighbor to the south. Scope by plat name (section 2).
9. Opening year: **[CONFLICT] 1978 vs 1979.** Safer copy: "opened at the end of the 1970s" or "golf since 1979" (county year built on the golf parcel is 1979; earliest homes 1979).

## 1. Jurisdiction [GIS]

| Test | Result |
|---|---|
| Layer | `https://services1.arcgis.com/ZWOoUZbtaYePLlPw/arcgis/rest/services/PBC_Municipal_Boundaries/FeatureServer/0` (data last edited 2026-08-19); cross-checked with `.../Municipal_Boundaries/FeatureServer/0` (2022 copy) |
| Community outline centroid | -80.111726, 26.427862 → **CITY OF DELRAY BEACH** (FCODE 12), both layers |
| Share of outline inside Delray Beach (holes handled: polygon has 1 outer ring, 4 enclave holes) | **100%** |
| Improved single-family lots inside Delray Beach (representative point) | **323 of 323** |
| Nearest unincorporated enclave hole | about 26 m away, about 60 acres, west of Military Trail (not part of Delaire) |
| Parcel `MUNICIPALITY` field | DELRAY BEACH on all 323 (agrees, but the boundary layer is the authority) |
| PCN prefix | `12` = Delray Beach on every Delaire parcel; neighbors across Military Trail and Bocaire start `00` (unincorporated) |
| County zoning (PAO detail pages) | homes and POA tracts: **R-1-AA Single Family (12-Delray Beach)**; golf/club parcel and 0.92 ac rec tract: **OSR Open Space & Recreation (12-Delray Beach)** [V] |
| ZIP (county `Zip_Codes` layer at centroid; `Situs Addresses` layer) | **33445** (327 addresses); 1 address 33484 (16720 S Military Trl, gate/common parcel) [GIS] |

**Verdict: inside the City of Delray Beach.** Annexation date: [U] (not found; a city ordinance search would settle it). Situs addresses on the west side of Military Trail are labelled "Unincorporated" with ZIP 33484.

## 2. Parcels [GIS]

Layer: `https://services1.arcgis.com/ZWOoUZbtaYePLlPw/arcgis/rest/services/Parcels_and_Property_Details_WebMercator/FeatureServer/0` (data last edited 2026-12-07).

Where-clause (returns 347 rows = **331 distinct PARID**; multipart parcels repeat, so dedupe/union by PARID):
```
SUBDIV_NAME LIKE 'DEL-AIRE%'
```
Envelope check (-80.1235,26.4235,-80.0985,26.4330): no parcel of any other subdivision has its representative point inside the Delaire outline. So the three plats are the whole community.

### Residences by type and plat
| County SUBDIV_NAME (exact) | Single family | Vacant | Condo / villa / townhome | Common / club |
|---|---|---|---|---|
| `DEL-AIRE GOLF CLUB` | 98 | 2 | 0 | golf course parcel + POA common |
| `DEL-AIRE GOLF CLUB FIRST ADD` | 197 | 1 | 0 | POA common |
| `DEL-AIRE GOLF CLUB SECOND ADD` | 28 | 0 | 0 | POA common + 0.92 ac club rec tract |
| **Total** | **323** | **3** | **0** | |

- Vacant lots: 4770 Tree Fern Dr, 4802 Tree Fern Dr, 16900 River Birch Cir (the last shows a 1980 year built, so likely a teardown). Consistent with the club's builder program.
- `LEGAL1` spellings to expect in records/MLS: `DEL AIRE GOLF CLUB` (265), `DEL-AIRE GOLF CLUB` (53), plus typos `DELRAY AIRE GOLF CLUB`, `DEL AIRE GOLF CULB`. MLS subdivision variants **not checked** (Ylopo off limits to this task). Expect "Delaire", "Delaire Country Club", "Del Aire Golf Club", "Delaire Golf Club" [U]; Redfin uses a neighborhood called "Delaire Golf Club" [S].
- **Exclude:** `PINES OF DELRAY COND ...` (has a street named **Del Aire Ct**), `BOCAIRE GOLF CLUB NO 1-7` (south neighbor), `POLO CLUB ...` (west neighbor), `DELRAY OAKS WEST`, `SABAL PINE`, `BOCA DELRAY`, `HAMMOCK RESERVE`.

### Streets (all 323 homes)
Live Oak Blvd 85; White Cedar Ln 55; Cherry Laurel Ln 28; Red Maple Cir 23; River Birch Cir 23; Silver Oak Cir 23; Rose Apple Dr 22; Tree Fern Dr 22; Ironwood Dr 19; Sweet Bay Dr 11; White Cedar Dr 8; Silver Oak Ct 4. Whether any of these street names also occurs outside the gates was not checked; scope by plat, not street.

### Year built, lot size, living area
- **Year built** (YRBLT, 319 of 323 with a value): **1979 to 2025.** 228 homes are 1979-1984 originals; **85 were built 2000 or later** (rebuilds), 17-18 in each five-year band since 2000; latest 2025 (4499 White Cedar Ln, 4780 Cherry Laurel Ln).
- **Lot size:** 0.22 to 0.99 acre; median 0.32 acre.
- **Square footage** (PAO "Total Square Feet", which the Appraiser notes "may indicate living area", from each parcel's detail page `https://pbcpao.gov/Property/Details?parcelId=<PCN>`; 321 of 323 non-zero): **2,694 to 14,316 sq ft**; median 4,719; 10th-90th percentile 3,532-6,736. Treat as PAO building area, not MLS living area.
- **Golf-adjacent lots:** 262 of 326 lots touch (within 8 m) the golf parcel; 64 do not. Approximate; confirm per survey.

### Community outline
- Union of the 331 parcels (15 m closing buffer to bridge internal roads): **one polygon, about 354 acres** [GIS]. Plats layer areas sum to about 355 acres (180 + 159 + 15.5). Club says "340 acres" [V-club]. Minor [CONFLICT]; say "about 340 acres" (club) or "about 350 acres".
- Bounds: lng -80.12189 to -80.09951, lat 26.42464 to 26.43185. West edge is S Military Trail.

### Golf course / club parcel
- PCN **12-42-46-25-02-000-0030**, owner **DELAIRE GOLF CLUB INC**, situs 4645 White Cedar Ln; PAO: **208.09 acres**, use 3800 Golf Course, zoning OSR [V]. (GIS row sum 214 ac; use the PAO figure.)
- PAO buildings on that parcel: two "Country Club w/ Golf Course" buildings, 42,543 and 18,304 sq ft, year built shown as 1980; storage buildings of 6,854 (1979), 4,419 (1979) and 304 (1993) sq ft [V]. The PAO year built does not reflect the 2011 rebuild or the 2023 renovation.
- 0.92 ac rec tract (PCN 12424625070130000, Second Add) also owned by DELAIRE GOLF CLUB INC.
- POA common parcels: `12424625020000020` (12.8 ac, situs 16720 S Military Trl), `12424625050000020` (12.5 ac), `12424625070160000` (3.1 ac), owner spelled both **DEL AIRE GOLF CLUB PROP OWNERS ASSN** and **DELAIRE GOLF CLUB PROP OWNERS ASSN** [V].

## 3. Club facts

Official site: **https://delaire.org/** (delairecc.com redirects there). Phone (561) 499-9090.

### Golf [V-club unless noted]
- **27 holes, three nines: Lakes, Woods, Hills.** https://delaire.org/course-tour ; https://delaire.org/golf
- "originally designed by Joe Lee and recently upgraded by Kipp Schulties" (golf page). Kipp Schulties portfolio: "Redesign (2016)" https://ksgolfdesign.com/portfolio/delaire-country-club [S]
- **Walk-on golf, no tee times** (home and membership pages).
- **2016 course renovation:** construction began late March 2016, about $4.4M, scheduled to finish November 2016: new green complexes, fairway and rough regrassing, practice facility modifications, lake bank restoration and dredging, cart paths, landscaping (club release https://www.prweb.com/releases/construction_begins_on_delaire_country_club_s_4_4_million_golf_course_renovation/prweb13293427.htm , 2016-03-30 [V-club]; https://golfcoursearchitecture.net/kipp-schulties-leads-renovation-project-at-delaire-country-club 2016-03-31 [S]). Builder Southeastern Golf. 2019 recruiter profile says completed "November 2016 and January 2017" [S]. Grass varieties: [U].
- The member vote approving that project was upheld: *Brecker v. Delaire Country Club, Inc.* (Fla. 4th DCA, affirmed 2017), per the club's law firm https://www.boydlawgroup.com/florida-fourth-district-court-of-appeal-unanimously-affirms-summary-judgment-in-favor-of-the-firms-client/ [S]. Do not put on the page.
- Brian Bowles redesign 2002 (photo caption says 2000) [S, CONFLICT]: https://bocaratonobserver.com/locations/delaire-country-club/ only. Not on club site; omit.
- Practice facilities: club site gives no detail. Range and practice greens were part of 2016 work [S]. Ask before describing.
- Golf shop, leagues, lessons, tournaments (golf page).

### Racquets, fitness, pool, dining [V-club]
- **Tennis: 8 Har-Tru courts, 2 lighted** https://delaire.org/racquet-sports
- **Pickleball:** program described on the same page, **court count not stated**. Dec 2023 club release: "four pickleball courts" set to open **April 2024** https://prnewswire.com/news-releases/delaire-country-club-unveils-15-million-clubhouse-renovation-in-grand-style-302022971.html ; a 2022 club highlights sheet (hosted by a brokerage) said "to be completed by fall 2023" https://www.echofineproperties.com/wp-content/uploads/2020/10/Delaire-Highlights.pdf [CONFLICT on timing]. Copy: "pickleball courts" without a number, or confirm four are open.
- Racquets staff certified by USPTA, PTR, IPTPA (sports page).
- **Fitness center**: cardio and strength equipment, Pilates, classes, personal training, **physical and occupational therapy** services https://delaire.org/wellness . 2019 profile: second floor overlooking the pool [S].
- **Pool**: heated pool; children's playground with water splash feature https://delaire.org/pool-and-kids-area . 2010 release: zero/beach-entry resort pool [V-club, 2010].
- **Dining**: Delaire Room (main dining), The Grille (bar, patio, golf views), Crown Room (daily buffet lunch, private events), Delaire Bar; in-residence delivery via the Delaire App https://delaire.org/dining-information
- Men's and women's card rooms, activity clubs https://delaire.org/social-event-information
- Membership page also lists: summer reciprocal privileges, complimentary valet, **no-tipping policy**, no trail fees, **no food and beverage minimums**, "limited guest fees".
- Home page: **24/7 on-site security and paramedic services**.

### Facility timeline
| Date | Event | Source |
|---|---|---|
| 1979 | Golf course year built (PAO); Joe Lee design | PAO [V]; directories [S] |
| 31 Oct 2010 | Fitness & Tennis Center ribbon cutting (first new building of renovation program); resort pool, kids splash area | https://www.newswire.com/news/delaire-country-club-in-delray-beach-opens-its-new-fitness-and-tennis-120915 [V-club, 2010-11-24] |
| Nov 2011 | Clubhouse rebuild completed (2016 release calls it a $21M clubhouse improvement; 2019 profile says "completely new clubhouse" 2011) | prweb 2016 [V-club]; recruiter [S] |
| 2016 (to Jan 2017) | Kipp Schulties course renovation, all 27 holes | above |
| 2021 | Master plan next phase announced (front entrance, grill room, pro shop, pickleball, second kitchen) | https://clubandresortbusiness.com/the-road-ahead-delaire-ccs-detail-oriented-master-plan/ (2021-05-07) [S] |
| 2022 | Kitchen fully renovated; cart-barn restrooms; fitness center refresh | highlights sheet [S-hosted club doc] |
| 22 Dec 2023 | Renovated clubhouse grand opening (entrance, rotunda, main dining, Grille and Bar, Crown/Club/card rooms, golf and tennis shops, covered veranda); designers named Mouw Associates, Zabik & Associates, M Design | prnewswire 2023-12-28 [V-club] |
| Apr 2024 (planned) | Four pickleball courts | same |

**Planned vs completed:** nothing newer than the Dec 2023 release was found. No announced 2025-2026 project. Do not describe anything as "coming".

### Membership [V-club unless noted]
Source: https://delaire.org/membership-information
- **Required:** "all property owners are required to participate in the Resident Opportunity, an exclusive membership". Also "Home to just 325 residences, all of which belong to members living within the community".
- **Non-residents:** a limited "Non-Resident Experience" exists; the page says "facility use privilege opportunities for non-residents".
- **Family (current official wording):** "Exceptional Privileges: Delaire values family. We offer a generous policy that allows families to use all facilities free of charge, subject to rules." Safe page paraphrase: "The club's family policy lets members' families use the facilities, subject to club rules."
  - Older detail, not current wording: 2019 recruiter profile: "a member's parents, children, and grandchildren all have use and access rights with each membership" [S]. 2015 club release: "1 Up, 2 Down" privilege (parent, child, grandchild) for the then-new Non-Resident Equity category https://www.prweb.com/releases/delaire_country_club_offers_excellent_non_resident_membership_opportunities/prweb12721931.htm [V-club, 2015, dated]. Do not quote these as current.
- **Equity:** club site silent. [S] Boca Raton Observer lists "Resident Equity Golf; Non-Resident Non-Equity Golf"; 2019 profile: about 400 members, 283 Resident Equity, 8 Non-Resident Equity; club is a 501(c)(7) not-for-profit with 9 voting board members, three-year terms. https://www.thegsc.org/assets/Job-Positions/Delaire%20Country%20Club_GM-COO_061519.pdf (fee figures present in this PDF: not copied).
- **Transferability, resale approval, capital contribution on purchase, guest rules, lease rules:** **not public**. Ask the club / POA for: Declaration and amendments; club bylaws and membership rules; whether membership and equity transfer with title or are reissued; any capital contribution or transfer charge at closing (figures not for the page); buyer interview/approval and timing; leasing restrictions; guest and family-use rules; current or approved assessments; builder program agreements.
- Builder/Investor Program: "Approved agreements give professional builders and/or new members the opportunity to renovate or demolish and rebuild existing properties" https://delaire.org/builder-program

## 4. History

| Fact | Tag | Source |
|---|---|---|
| Plats: **DEL-AIRE GOLF CLUB, Plat Book 35 p. 1**; **FIRST ADD, PB 37 p. 163**; **SECOND ADD, PB 39 p. 66**; Section 25, Twp 46 S, Rge 42 E | [V] | Plats layer `https://services1.arcgis.com/ZWOoUZbtaYePLlPw/arcgis/rest/services/Plats/FeatureServer/0` (fields BOOK/PAGE, Clerk_Link) |
| Plat recording dates | [U] | Clerk links (e.g. `https://erec.mypalmbeachclerk.com/Search/DocumentAndInfoByBookPage?Key=Assessor&booktype=P&booknumber=35&pagenumber=1`) open a click-through user agreement; not accepted, so not read |
| Established 1978 | [S] | Boca Raton Observer (above) |
| Course designed by Joe Lee, 1979 | [S] | golf directories (golfn.com, golfpass.com); PAO golf parcel year built 1979 [V] |
| Earliest homes 1979; 228 of 319 dated homes built 1979-1984 | [GIS] | parcel YRBLT |
| Club bought from "its original developers in the early 1980's" and became "totally owned and operated by its members" | [S] | 2019 recruiter profile (above) |
| Developer name | [U] | not found in any source read |
| Original land use | [U] | club says "carved out of 340 acres of peaceful Florida woodland" [V-club home page]; nothing earlier found |
| Newspaper archives (Palm Beach Post, Sun Sentinel) | [U] | no article surfaced in searches; not found |
| 2012 forum: non-resident memberships opened after a clubhouse renovation; about 300-350 resident members | [S] | https://www.golfclubatlas.com/forum/index.php?topic=51584.0 |

## 5. HOA / associations
- County owner records [V]: **DEL AIRE GOLF CLUB PROP OWNERS ASSN** / **DELAIRE GOLF CLUB PROP OWNERS ASSN** (common tracts and the Military Trail gate parcel) and **DELAIRE GOLF CLUB INC** (golf/club parcel). The club trades as Delaire Country Club; litigated as **Delaire Country Club, Inc.** (Brecker) [S].
- Whether the POA and club are one entity: [U]. A brokerage page calls it a combined club and property owners association [S]. Ask.
- **Sunbiz: not reachable.** search.sunbiz.org returned a bot-check challenge page; not bypassed. Exact legal names, status and registered agents [U].
- No sub-associations or villages: single plat family, single-family only [GIS].

## 6. Flood zone [V/GIS]
- FEMA NFHL `https://hazards.fema.gov/arcgis/rest/services/public/NFHL/MapServer/28`; panel **12099C0986G**, effective **2024-12-20** (layer 3).
- Representative point (outline centroid -80.111726, 26.427862): **Zone X (area of minimal flood hazard)**.
- Whole outline: **95.6% Zone X; 4.4% AE (BFE 9 ft)**, the AE pieces being the golf course lakes (golf parcel 7.3% AE).
- **All 326 residential lots: dominant zone X; no lot has more than 10 sq m of AE.** [GIS]
- Page advice: zone is per address; buyers should get an elevation certificate and insurance quote.

## 7. Comparable nearby club communities (names + one fact)
| Community | One factual trait | Source |
|---|---|---|
| Bocaire Country Club | Adjoins Delaire to the south; **unincorporated** (PCN prefix 00); golf parcels owned by Bocaire Country Club Inc. Name is a listing-scope trap | [GIS] |
| The Polo Club of Boca Raton | Directly west across Military Trail; **unincorporated** | [GIS] |
| Boca West | Unincorporated; 38 villages, about 3,480 residential units | [GIS]; `docs/batch-2/boca-west-research.md` |
| Broken Sound | City of Boca Raton; 28 villages, 1,619 residential parcels; club rules require membership on purchase | `docs/batch-2/broken-sound-research.md` |
| St. Andrews Country Club | Unincorporated; recreational pod owned by St Andrews Country Club POA Inc | [GIS] |
| Hunters Run | **City of Boynton Beach**; golf parcels owned by Hunters Run Property Owners Assoc Inc | [GIS] |
| Delray Dunes | Unincorporated; golf owned by Delray Dunes Golf & Country Club Inc | [GIS] |
| Seagate Country Club | Golf parcels in City of Delray Beach owned by HHC Seagate Hamlet LLC (company-owned, not a member association). A Dec 2023 Golfweek piece reports a renovated "Seagate Golf Club" course and clubhouse; that it is the same course is our inference | [GIS]; Golfweek/Palm Beach Post via https://uk.sports.yahoo.com/news/florida-golf-club-just-got-180043739.html [S] |
| Gleneagles Country Club | Unincorporated; a clubhouse renovation was approved in 2026 | [GIS]; search summary of clubandresortbusiness.com [S] |

## 8. Schools
Links only: School District of Palm Beach County, https://www.palmbeachschools.org/students-parents/find-my-school

## 9. Material facts table

| Claim | Source | Date | Result | Limitations |
|---|---|---|---|---|
| Delaire is in the City of Delray Beach | PBC_Municipal_Boundaries + parcel PCN code + PAO zoning | 2026-12-12 | 100% of outline, 323/323 homes inside; zoning "12-Delray Beach" | Annexation date not found |
| ZIP code | County Zip_Codes and Situs Addresses layers; club address | 2026-12-12 | 33445 (327 addresses); 33484 only at the gate parcel | Postal ZIP can differ from layer at edges |
| Residence count and type | Parcel layer, `SUBDIV_NAME LIKE 'DEL-AIRE%'` | 2026-12-12 | 323 single-family + 3 vacant = 326 lots; 0 condo/townhome | Club says 325 / 324 |
| Plat names and books | Plats layer | 2026-12-12 | DEL-AIRE GOLF CLUB (PB 35/1), FIRST ADD (PB 37/163), SECOND ADD (PB 39/66) | Recording dates not read |
| Year built range | Parcel YRBLT | 2026-12-12 | 1979-2025; 85 built 2000+ | 4 homes without YRBLT |
| Square footage range | PAO detail pages (321 homes) | 2026-12-12 | 2,694-14,316 sq ft, median 4,719 | PAO "Total Square Feet" may not equal living area |
| Golf: 27 holes, Lakes/Woods/Hills, Joe Lee, Kipp Schulties | delaire.org/golf, /course-tour; ksgolfdesign.com | 2026-12-12 | Confirmed | Brian Bowles 2002 claim secondary only |
| 2016 course renovation scope and timing | Club release (prweb) 2016-03-30; GCA 2016-03-31 | 2026-12-12 | All 27 holes; greens, regrassing, practice area, lakes; done Nov 2016 (Jan 2017 per recruiter) | Grass types not stated |
| Tennis courts | delaire.org/racquet-sports | 2026-12-12 | 8 Har-Tru, 2 lighted | Pickleball count not on site (four per 2023 release) |
| Clubhouse renovation | Club release, PR Newswire 2023-12-28 | 2026-12-12 | Grand opening 22 Dec 2023 | Self-reported; nothing newer found |
| Membership required for owners | delaire.org/membership-information | 2026-12-12 | "all property owners are required to participate in the Resident Opportunity" | Equity status, transfer and resale terms not public |
| Family privileges | same page | 2026-12-12 | Families may use all facilities free of charge, subject to rules | Which relatives qualify: only 2015/2019 sources |
| Flood zone | FEMA NFHL panel 12099C0986G (eff. 2024-12-20) | 2026-12-12 | All lots dominant Zone X; AE 9 on lakes only | Per-structure determination still needed |
| Golf parcel owner and size | PAO detail, PCN 12-42-46-25-02-000-0030 | 2026-12-12 | DELAIRE GOLF CLUB INC, 208.09 ac | |
| Member ownership since early 1980s | 2019 recruiter profile | 2026-12-12 | Stated | Secondary; no year, no developer name |

## Open items to confirm before publishing
1. Current equity status, transfer-on-sale mechanics and buyer approval (club documents).
2. Pickleball court count now open.
3. POA vs club entity relationship; Sunbiz names (site blocked by bot check).
4. Plat recording dates (Clerk click-through not accepted).
5. Developer name and annexation date (archives).
6. MLS subdivision-name variants for the listings scope.
7. Fix `communities.ts` "Boca Raton's" wording and `countryClubs.ts` area.

## Appendix A. Outline polygon [GIS]
Simplified from the parcel union (23 vertices, [lng, lat], WGS84; about 354 acres; simplification changes area by <0.1%):

```json
[[-80.121893,26.43079],[-80.120668,26.431001],[-80.120273,26.431021],[-80.119104,26.430858],[-80.118065,26.430605],[-80.117719,26.430581],[-80.11737,26.430608],[-80.116889,26.430738],[-80.116421,26.430993],[-80.116066,26.431318],[-80.115803,26.431723],[-80.105598,26.431853],[-80.10552,26.428399],[-80.105485,26.428305],[-80.105369,26.428252],[-80.099592,26.428305],[-80.099515,26.424842],[-80.105441,26.42483],[-80.121775,26.424643],[-80.121838,26.42792],[-80.12182,26.428373],[-80.121849,26.428462],[-80.121893,26.43079]]
```

## Appendix B. Points [GIS]
| Point | [lng, lat] | Basis |
|---|---|---|
| Clubhouse (4645 White Cedar Ln) | [-80.115204, 26.428445] | County Situs Addresses point for the golf/club parcel. The Census geocoder gives [-80.115602, 26.427341] (interpolated). Confirm on imagery |
| Main gate (approx.) | [-80.121102, 26.428650] | Situs point for 16720 S Military Trl, the POA common parcel on Military Trail. Inferred as the entrance; confirm on imagery. No second gate checked |
| Outline centroid | [-80.111726, 26.427862] | |
