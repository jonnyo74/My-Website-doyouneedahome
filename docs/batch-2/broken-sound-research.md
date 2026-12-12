# Broken Sound (Broken Sound Club), Boca Raton: research record

Research only. All sources accessed 2026-12-12 unless noted. No dollar figure here is for publication.

Status marks: **V** = read in a primary source (club, association, county, court, state). **S** = secondary source (press, brokerage, search summary). **U** = unverified or not found. **CONFLICT** = sources disagree; both are shown.

Companion file: `broken-sound-villages.json` (same folder).

## 0. Answers first

1. **Membership is mandatory for a residential purchase. (V)** Current club documents say so, without relying on the 2021 case:
   - General Club Rules and Regulations, effective 2017-10-01, amended through **2024-01-17**, s.10.02.A: a purchaser of a Broken Sound residence must become a club member, apply and pay the capital contribution, then pick Sports, New (Club) Course or Old Course. https://www.brokensoundclub.org/files/01%2017%202024%20BSC%20Rules%20and%20Regs.pdf
   - Amended and Restated Bylaws (copy attached as an exhibit to a 2024-01-06 Palm Beach County court filing), Art. X s.2.c (buyers apply after contract; one membership per unit), s.6 (criteria are ministerial), s.8.a (membership ends on sale). https://bocanewsnow.com/wp-content/uploads/2024/01/Goldberg_Versus_Broken_Sound_Boca_Raton.pdf
   - Corroboration: Share v. Broken Sound Club, No. 4D20-1244 (2021-03-10), background section. https://flcourts-media.flcourts.gov/content/download/724183/opinion/201244_DC05_03102021_100225_i.pdf
   - **Not obtained:** the recorded master declaration and any amendment that ties membership to title. The master association's "Governing Documents" page is not public. Ask the club or BSMA for it.
   - **Site fix:** `src/lib/communities.ts` (slug `broken-sound`, says mandatory status is unstated) is out of date. `src/lib/countryClubs.ts` reaches the right answer; its `membership` line can cite the club rules instead of the appeal. Its `homes` line (1,600+, 28 villages) checks out.
2. **28 villages is correct. (V)** The club lists 27 names with Nassau Bay split into I and II. Third-party pages saying 27 count Nassau Bay once. BSMA also says 28 village associations.
3. **County parcel count: 1,619 residential parcels** on 31 county subdivision values. This fits the club's "more than 1,600". 26 of 28 village counts match the club exactly (Laurel Pointe matches in total but not in its split; Oak Run is 107 vs 106).
4. **Do not scope listings on "Broken Sound" as text.** The name also covers the office park (The Park at Broken Sound) and two rental communities with no club membership. See section 3.

## 1. History

| Fact | Status | Source |
|---|---|---|
| Developer: Arvida (Arvida Corporation) | V | Club timeline, "Our Roots": https://brokensoundclub.my.canva.site/platinum-clubs (a club awards submission; undated, content runs to 2025) |
| Original golf course (now The Old Course) opened as Broken Sound Golf Club: **CONFLICT** 1977 (timeline) vs 1978 (same page's 2004 entry, club Old Course history, club brochure) | V | timeline; https://www.brokensoundclub.org/ochistory |
| Arvida built the first homes, the Club Course, tennis pavilion, fitness center and clubhouse: timeline says 1987. **CONFLICT:** club brochure says Club Course opened 1985; county shows houses built from 1986 | V | timeline; brochure https://d1e1jt2fj4r8r.cloudfront.net/eaf3e733-f3cd-4d77-a6df-713939b47af0/6deacf2b-a947-45c5-83c2-4f577483abc3/Broken%20Sound%20Brochure.pdf ; county GIS |
| Master association (BSMA) formed 1985 as umbrella over a PUD of 28 village associations, two apartment communities, the club and 3 commercial parcels | V | https://brokensoundmaster.communitysite.com/ (home page) |
| Ownership passed from Arvida to the members in 2000; club governed by a Board of Governors | V | timeline |
| Arvida background: owned by Disney 1984 to 1987, then JMB; its 850-acre office park (opened 1978) was sold separately | S, search summary, not opened | https://d23.com/a-to-z/arvida-corporation/ |

**Name origin (V, club's own story, treat as club lore).** The About page ("How the Community Got Its Name") credits Old Course designer Joe Lee's remark about how quiet the site was, broken only by the sound of a club. The timeline tells the same quiet-broken-by-golf-shots story without the Lee quotation. https://www.brokensoundclub.org/about

**Village development (V, county year built).** Water Oak Estates 1986-89, Whisper Trace, Cedar Cay, Fairway Landing, Bermuda Run and Willow Greens from 1987; most of the rest 1988-1993; Courtside 1994 and Vintage Isle 1993-95 are the last. Full table in section 2.

**Clubhouse renovations**
- 2004: main clubhouse expansion and Old Course clubhouse renovation (V, timeline). The appeal opinion notes a pre-2004 loan for the Old Course course and clubhouse.
- 2011-2013: wellness and racquets building, aquatics center and Bistro; main clubhouse updates (V, timeline).
- 2023: main clubhouse renovation, about 30,000 sq ft added, 130,000 sq ft total (V, brochure; S, https://clubandresortbusiness.com/broken-sound-club-caps-40m-clubhouse-renovation/ 2023-06-14, unveiled late March 2023; designers Peacock + Lewis and Migena Gace of M Design).
- Cost **CONFLICT**: $40M (brochure, trade article) vs $46M (timeline). Do not publish.
- Ballroom capacity **CONFLICT**: 450 (brochure) vs 600 (timeline).

**Tournament history (V, https://www.brokensoundclub.org/ochistory "Prior Tournament Results")**
- PGA TOUR Champions events on The Old Course since February 2007: Allianz Championship years 2007-2017, Boca Raton Championship 2018, Oasis Championship 2019, TimberTech Championship 2020-2023 (autumn), James Hardie Pro Football Hall of Fame Invitational from April 2025.
- Winners listed: Mark James 2007, Scott Hoch 2008, Mike Goodes 2009, Bernhard Langer 2010, Tom Lehman 2011, Corey Pavin 2012, Rocco Mediate 2013, Michael Allen 2014, Paul Goydos 2015, Esteban Toledo 2016, Scott McCarron 2017, Mark Calcavecchia 2018, Langer 2019, Darren Clarke 2020, Steven Alker 2021, Langer 2022, Padraig Harrington 2023, Angel Cabrera 2025.
- 2026 edition (March): winner Zach Johnson (S, search summary of https://sports.yahoo.com/articles/zach-johnson-wins-james-hardie-202903078.html ; not opened). Dates reported as March 6-8 vs March 5-7.
- 2027 edition: **U**. Nothing found.
- "Season opener 2007-2023" (club Old Course page) is inaccurate for the autumn years, and the brochure says 2007-2021. **CONFLICT.**
- Suggested evergreen wording: "The Old Course has hosted PGA TOUR Champions events since 2007. Check the Tour for the current schedule."

**Environmental initiatives**
- GEO certified; both courses Audubon Sanctuary certified (V, About page).
- First in Florida and second in the US for GEO certification (V as a club claim, timeline). The year 2011 is S.
- Florida DEP recognized 95% solid-waste recycling for 2012 and 2013, announced 2014-03-07; on-site composting of kitchen and landscape waste, efficient pump station, solar weather stations (V, https://floridadep.gov/sites/default/files/BrokenSound_0.pdf).
- LEED certified Moonstone building (V, About page; the 2014 DEP sheet shows it as still in process).
- 22 beehives across both courses and a honey program (S, 2016-08-17, https://clubandresortbusiness.com/broken-sound-club-launches-bee-smart-initiative/). The timeline confirms a Honey Bee Haven partnership. Do not state a current hive count.
- GCSAA Environmental Leaders in Golf Award; South Florida Business Journal "Community of the Year" (V as club claims, About page; years not given).
- Solar pool and water heating (S, search summary, not opened).

## 2. Village directory

Type labels follow the club's community map (2026-06-08) and real estate page. Counts and years are county parcel data. Setting marked "(map)" is my reading of the club map (hole proximity), not a lot-by-lot frontage claim; views vary by lot. Architectural style is not stated by any source (U), so layout is given instead.

Sources for every row: club real estate page "Broken Sound Living" https://www.brokensoundclub.org/realestate ; club map https://www.brokensoundclub.org/files/BSC%20Community%20Map%206-8-26.1.pdf ; county layer in section 3.

| Village | Home type | Layout (club; style not stated) | Built (county YRBLT) | Homes county / club | Golf or lake setting | Association / ownership |
|---|---|---|---|---|---|---|
| Banyans | Single-family patio homes | 1 and 2 story, 2-4 bed, 2-car | 1989-1994 | 269 / 269 | North of Clint Moore Road, outside the golf core; large lakes; community pool; no golf frontage shown on club map | fee simple single-family; village association |
| Bay Isle | Single-family patio homes | 1 and 2 story, 3-4 bed, 2-car | 1992-1993 | 28 / 28 | Lake views (club states all homes); southwest corner | fee simple single-family; village association |
| Bay Pointe | Single-family patio homes | 3-4 bed, 2-car | 1993-1994 | 60 / 60 | Northeast section by Clint Moore Road gate; lake beside village; Club Course hole nearby (map) | fee simple single-family; village association |
| Bent Creek | Single-family patio homes | 1 story, 2-3 bed, 2-car | 1988-1990 | 36 / 36 | South-central, beside Club Course holes and water (map) | fee simple single-family; village association |
| Bermuda Run | Single-family estate homes | 1 and 2 story, 4-6 bed, 2-3 car | 1987-1990 | 32 / 32 | Central, beside water and Club Course holes (map) | fee simple single-family; village association |
| Bridgepointe | Golf villas (condominium, 4 per building) | 2-3 bed, 1-car | 1993 | 56 / 56 | Golf and lake views (club); community pool | condominium; condo association |
| Cedar Cay | Townhomes and villas | 1 and 2 story, 2-3 bed, 2-car | 1987-1991 | 105 / 105 | Southeast; beside Club Course holes and lake (map); community pool | fee simple townhome (county use code); village association |
| Cloisters | Townhomes and villas | 1 and 2 story, 2-4 bed, 2-car | 1988-1990 | 39 / 39 | Central, along a Club Course hole (map) | fee simple townhome (county use code); village association |
| Clubside Pointe | Golf villas (condominium, 4 per building) | 2-4 bed, 1-car | 1991-1992 | 60 / 60 | Beside main clubhouse; golf and lake views (club); community pool | condominium; condo association |
| Courtside | Single-family patio homes (standard and courtyard) | 1 story, 2-car | 1994 | 21 / 21 | Next to Moonstone and racquets center; lake and Club Course hole (map) | fee simple single-family; village association |
| Fairway Bend | Single-family patio homes | 1 and 2 story, 3-4 bed, 2-car | 1988-1991 | 33 / 33 | Northeast section, along a Club Course hole (map) | fee simple single-family; village association |
| Fairway Lake | Single-family patio homes | 1 story, 2-5 bed | 1990-1991 | 37 / 37 | North-central, beside lake (map) | fee simple single-family; village association |
| Fairway Landing | Single-family patio homes | 1 and 2 story, 3-4 bed, 2-car | 1987-1989 | 48 / 48 | East side, between Club Course holes and water (map) | fee simple single-family; village association |
| Fairway Pointe | Single-family patio homes | 1 and 2 story, 3-5 bed, 2-3 car | 1991-1995 | 50 / 50 | Northwest, beside Club Course holes and lake (map) | fee simple single-family; village association |
| Grand Oaks | Custom estate homes | standard and courtyard, 2-3 car | 1990-1992 mostly; later rebuilds to 2021 | 66 / 66 | Northwest corner; large lots; lake and golf (map) | fee simple single-family; village association |
| Harbour Green | Custom estate homes | standard and courtyard, 4-7 bed, 3-car | 1992-1994 | 14 / 14 | Southwest, on large lake (map) | fee simple single-family; village association |
| Laurel Pointe | Single-family patio homes plus an attached parcel (Laurel Pointe I and II) | 1 and 2 story, 2-4 bed, 2-car | 1990-1992 | 107 / 107 | Southwest corner, lake (map); community pool | fee simple; club calls 16 units condos, county codes 13 parcels townhouse (conflict); two associations |
| Nassau Bay I | Golf villas (condominium, 4 per building) | 2-4 bed | 1988 | 20 / 20 | Central, beside Club Course hole near clubhouse (map); community pool | condominium; condo association |
| Nassau Bay II | Golf villas (condominium, 4 per building) | 2-4 bed | 1989-1990 | 28 / 28 | Central, beside Club Course hole near clubhouse (map); community pool | condominium; condo association |
| Oak Run | Single-family patio homes | 1 and 2 story, 3-4 bed, 2-car | 1988-1990 | 107 / 106 CONFLICT | North-central, between Clint Moore Road and interior lake/golf (map) | fee simple single-family; village association |
| Tanglewood | Custom estate homes | 1 and 2 story, 3-6 bed, 2-3 car | 1988-1990 mostly; later rebuild to 2024 | 71 / 71 | North-central, around large lake (map) | fee simple single-family; village association |
| Timbermill | Villas and patio homes (attached) | 1 and 2 story, 2-3 bed, 2-car | 1989-1992 | 62 / 62 | Northeast, by Clint Moore Road gate; lake and golf (map); community pool | fee simple townhome (county use code); village association |
| Vintage Estates | Custom estate homes | 1 and 2 story, 4-6 bed, 2-3 car | 1992-1995 | 32 / 32 | Golf or lake views (club) | fee simple single-family; village association |
| Vintage Isle | Custom estate homes | 1 and 2 story, 4-6 bed, 3-car | 1993-1995 | 18 / 18 | West-central, lake and golf (map); large lots | fee simple single-family; village association |
| Vintage Place | Estate homes (club page) / patio homes (club map): conflict | 1 and 2 story, 4-6 bed, 2-3 car | 1989-1992 | 39 / 39 | North-central, near lake (map); large lots (club) | fee simple single-family; village association |
| Water Oak Estates | Custom estate homes | 1 and 2 story, 4-6 bed, 2-3 car | 1986-1989 | 51 / 51 | East-central, beside Club Course holes (map) | fee simple single-family; village association |
| Whisper Trace | Single-family patio homes | 1 story, 2-3 bed, 2-car | 1987-1988 | 96 / 96 | Southeast, beside Club Course hole and water (map) | fee simple single-family; village association |
| Willow Greens | Single-family patio homes | 3-5 bed, 2-3 car | 1987-1990 | 34 / 34 | Northeast, between Club Course holes (map) | fee simple single-family; village association |
Notes on the table:
- **Laurel Pointe**: club says 91 homes plus 16 condos. County shows 94 single-family on `LAUREL POINTE 2` (PB 67 PG 70) and 13 townhouse parcels on `BROKEN SOUND PAR 29` (PB 63 PG 126, owner "Parcel 29 Prop Owners Assn"). Total 107 both ways.
- **Oak Run**: 107 county parcels vs 106 on the club page.
- **Vintage Place**: club page lists it under custom estate homes; club map labels it patio homes.
- **Grand Oaks** (4 homes) and **Tanglewood** (1) include post-2000 rebuilds, so "built" is not a single era.
- **Townhouse coding**: Cedar Cay, Cloisters, Timbermill are county "TOWNHOUSE"; fee simple is inferred from that code and was not confirmed from recorded declarations.
- **Management**: each village has its own association and manager. Current contact sheet: https://www.brokensoundclub.org/files/Village%20Info.pdf (an older 2024 sheet differs for Bay Isle and Bridgepointe managers). Exact legal association names were seen on county common-area owner records for most villages (for example Banyans at Broken Sound POA, Bent Creek Property Owners Assn, Cedar Cay Homeowners Assn, Courtside Homeowners Assoc, Whisper Trace Prop Owners Assn).

## 3. County GIS: plats, streets, entrances, map points

### Query

Layer (V, Palm Beach County Property Appraiser parcel data hosted by the county, last data edit late 2026):
`https://services1.arcgis.com/ZWOoUZbtaYePLlPw/arcgis/rest/services/Parcels_and_Property_Details_WebMercator/FeatureServer/0`

`gis.pbcgov.org` (used by the older build scripts) reset connections during this research, so it was not used.

Endpoint: append `/query` with `outFields=PARID,SUBDIV_NAME,STREET_NUMBER,STREET_NAME,STREET_SUFFIX_ABBR,PRE_DIR,SITE_ADDR_STR,PROPERTY_USE,YRBLT,LEGAL1`, `returnGeometry=true`, `outSR=4326`, `f=json`, page with `resultOffset` / `resultRecordCount=2000`.

Where-clause for every residential parcel in the community (returns exactly **1,619** countywide, no bounding box needed; verified with `returnCountOnly=true`):

```
SUBDIV_NAME IN ('BANYANS OF ARVIDA COUNTRY CLUB', 'BANYANS PL 2', 'BROKEN SOUND OF UNIVERSITY PARK PAR 28', 'BAY POINTE OF UNIVERSITY PARK', 'ARVIDA COUNTRY CLUB PAR 3', 'BERMUDA RUN PAR 5 ARVIDA COUNTRY CLUB', 'BRIDGEPOINTE AT BROKEN SOUND CON DECL FI', 'CEDAR CAY', 'CLOISTER AT BROKEN SOUND ARVIDA COUNTRY', 'CLOISTER AT BROKEN SOUND REPL', 'CLUBSIDE POINT AT BROKEN SOUND COND DECL', 'ARVIDA COUNTRY CLUB PL 6 OF UNIVERSITY P', 'FAIRWAY BEND', 'BROKEN SOUND PAR 13-B', 'FAIRWAY LANDING', 'BROKEN SOUND OF UNIVERSITY PARK PAR 18', 'GRAND OAKS OF ARVIDA COUNTRY CLUB', 'HARBOUR GREEN OF UNIVERSITY PARK', 'LAUREL POINTE 2', 'BROKEN SOUND PAR 29', 'NASSAU BAY COND DECL FILED 6-30-88 IN OR', 'NASSAU BAY II COND DECL FILED  1-3-90 IN', 'OAK RUN OF ARVIDA COUNTRY CLUB REPL', 'TANGLEWOOD ARVIDA COUNTRY CLUB PL 4 OF U', 'TIMBER MILL', 'VINTAGE ESTATES', 'VINTAGE ISLE', 'VINTAGE PLACE', 'ARVIDA COUNTRY CLUB PL 2 UNIVERSITY PARK', 'WHISPER TRACE PAR 8 ARVIDA COUNTRY CLUB', 'WILLOW GREENS AT BROKEN SOUND') AND PROPERTY_USE IN ('SINGLE FAMILY','TOWNHOUSE','CONDOMINIUM')
```

Note the double spaces inside `NASSAU BAY II COND DECL FILED  1-3-90 IN`. Values are truncated by the county (for example `... PL 6 OF UNIVERSITY P`), so copy them exactly. Per village, use `SUBDIV_NAME IN (<the values below>)` with the same `PROPERTY_USE` filter.

Village discovery query: same layer, `where=1=1`, `geometry=-80.155,26.390,-80.100,26.425`, `geometryType=esriGeometryEnvelope`, `inSR=4326`, grouped by `SUBDIV_NAME`.

### Plats, streets and ranges

| Village | Exact county SUBDIV_NAME value(s) | Streets and address ranges (residential parcel counts) | Approx. centre (lat, lon) |
|---|---|---|---|
| Banyans | `BANYANS OF ARVIDA COUNTRY CLUB`; `BANYANS PL 2` | NW 23RD TER 6600-6696 (30); NW 24TH AVE 6604-6637 (18); NW 24TH TER 6601-6686 (26); NW 25TH AVE 6601-6694 (19); NW 25TH CT 6603-6698 (14); NW 25TH TER 6602-6696 (18); NW 25TH WAY 6605-6692 (20); NW 26TH WAY 6601-6694 (14); NW 27TH AVE 6608-6692 (7); NW 66TH DR 2317-2516 (68); NW 67TH ST 2368-2494 (35) | 26.4082, -80.137 |
| Bay Isle | `BROKEN SOUND OF UNIVERSITY PARK PAR 28` | NW 25TH TER 5800-5881 (28) | 26.3975, -80.1409 |
| Bay Pointe | `BAY POINTE OF UNIVERSITY PARK` | NW 21ST CT 6201-6264 (22); NW 62ND DR 2103-2198 (38) | 26.4055, -80.1256 |
| Bent Creek | `ARVIDA COUNTRY CLUB PAR 3` | NW 23RD WAY 5300-5360 (10); NW 53RD ST 2300-2490 (26) | 26.3958, -80.131 |
| Bermuda Run | `BERMUDA RUN PAR 5 ARVIDA COUNTRY CLUB` | NW 23RD TER 5548-5896 (18); NW 23RD WAY 5672-5896 (5); NW 59TH ST 2313-2397 (9) | 26.4003, -80.131 |
| Bridgepointe | `BRIDGEPOINTE AT BROKEN SOUND CON DECL FI` | COCO PLUM BLVD 2506-2584 (56) | 26.4031, -80.1408 |
| Cedar Cay | `CEDAR CAY` | NW 21ST AVE 5201-5263 (6); NW 22ND AVE 5228-5289 (6); NW 52ND ST 2014-2286 (37); NW 53RD ST 2002-2299 (56) | 26.3952, -80.1256 |
| Cloisters | `CLOISTER AT BROKEN SOUND ARVIDA COUNTRY`; `CLOISTER AT BROKEN SOUND REPL` | NW 24TH TER 5603-5867 (39) | 26.4001, -80.1329 |
| Clubside Pointe | `CLUBSIDE POINT AT BROKEN SOUND COND DECL` | NW 59TH ST 2401-2491 (60) | 26.3991, -80.137 |
| Courtside | `ARVIDA COUNTRY CLUB PL 6 OF UNIVERSITY P` | NW 24TH WAY 5100-5196 (21) | 26.3954, -80.1348 |
| Fairway Bend | `FAIRWAY BEND` | NW 60TH CIR 2101-2155 (33) | 26.4028, -80.1255 |
| Fairway Lake | `BROKEN SOUND PAR 13-B` | NW 24TH TER 6001-6098 (14); NW 61ST DIAGONAL 2401-2485 (23) | 26.4034, -80.134 |
| Fairway Landing | `FAIRWAY LANDING` | NW 21ST AVE 5600-5900 (26); NW 21ST WAY 5801-5897 (7); NW 57TH ST 2132-2199 (6); NW 59TH ST 2111-2189 (9) | 26.4007, -80.1256 |
| Fairway Pointe | `BROKEN SOUND OF UNIVERSITY PARK PAR 18` | NW 63RD ST 2509-2695 (50) | 26.4038, -80.1427 |
| Grand Oaks | `GRAND OAKS OF ARVIDA COUNTRY CLUB` | NW 26TH TER 6312-6398 (9); NW 63RD LN 2506-2599 (12); NW 63RD PL 2646-2667 (2); NW 64TH BLVD 2503-2699 (43) | 26.4062, -80.1429 |
| Harbour Green | `HARBOUR GREEN OF UNIVERSITY PARK` | NW 26TH CT 5804-5888 (14) | 26.3992, -80.1423 |
| Laurel Pointe | `LAUREL POINTE 2`; `BROKEN SOUND PAR 29` | NW 25TH WAY 5183-5199 (9); NW 26TH CIR 5152-5350 (41); NW 52ND ST 2511-2577 (24); NW 53RD DR 2600-2629 (9); NW 53RD ST 2500-2598 (24) | 26.3955, -80.1415 |
| Nassau Bay I | `NASSAU BAY COND DECL FILED 6-30-88 IN OR` | NW 24TH AVE 5700-5887 (20) | 26.4007, -80.1352 |
| Nassau Bay II | `NASSAU BAY II COND DECL FILED  1-3-90 IN` | NW 24TH AVE 5701-5846 (28) | 26.4007, -80.1354 |
| Oak Run | `OAK RUN OF ARVIDA COUNTRY CLUB REPL` | NW 24TH AVE 6210-6395 (15); NW 25TH WAY 6301-6389 (18); NW 63RD ST 2400-2498 (41); NW 64TH ST 2401-2497 (33) | 26.4057, -80.1368 |
| Tanglewood | `TANGLEWOOD ARVIDA COUNTRY CLUB PL 4 OF U` | NW 23RD CT 6324-6387 (4); NW 23RD TER 6010-6396 (24); NW 23RD WAY 6003-6399 (23); NW 60TH ST 2334-2398 (7); NW 64TH ST 2309-2397 (13) | 26.4045, -80.1316 |
| Timbermill | `TIMBER MILL` | NW 62ND DR 2200-2299 (62) | 26.4056, -80.1286 |
| Vintage Estates | `VINTAGE ESTATES` | NW 59TH ST 2501-2589 (32) | 26.4005, -80.1388 |
| Vintage Isle | `VINTAGE ISLE` | NW 25TH CT 5862-5899 (18) | 26.4006, -80.141 |
| Vintage Place | `VINTAGE PLACE` | NW 24TH TER 6179-6199 (9); NW 24TH WAY 6173-6190 (9); NW 62ND ST 2412-2471 (21) | 26.4039, -80.1369 |
| Water Oak Estates | `ARVIDA COUNTRY CLUB PL 2 UNIVERSITY PARK` | NW 22ND AVE 5700-5800 (5); NW 23RD AVE 5491-5901 (17); NW 55TH ST 2294-2299 (4); NW 56TH ST 2200-2299 (5); NW 57TH ST 2200-2299 (5); NW 58TH ST 2200-2298 (5); NW 59TH ST 2196-2301 (10) | 26.4, -80.1281 |
| Whisper Trace | `WHISPER TRACE PAR 8 ARVIDA COUNTRY CLUB` | NW 20TH AVE 5274-5598 (39); NW 21ST AVE 5304-5498 (25); NW 21ST DIAGONAL 5283-5301 (6); NW 21ST WAY 5537-5569 (2); NW 56TH ST 2011-2121 (24) | 26.3972, -80.1273 |
| Willow Greens | `WILLOW GREENS AT BROKEN SOUND` | NW 22ND AVE 6022-6096 (8); NW 23RD AVE 6001-6095 (11); NW 60TH RD 2185-2289 (7); NW 60TH ST 2202-2298 (8) | 26.4029, -80.1278 |

Street names repeat across villages (NW 24th Ter is in Banyans, Cloisters, Fairway Lake and Vintage Place; NW 59th St in Bermuda Run, Clubside Pointe, Vintage Estates, Fairway Landing and Water Oak). **An MLS or map scope must use plat values or street plus number range, never street name alone.** All parcels are in the City of Boca Raton. MLS subdivision spellings were not checked (portal not touched); expect variants such as Cloister/Cloisters, Clubside Point/Pointe, Timber Mill/Timbermill, Water Oak.

### Recorded plats (V)

Plats layer: `https://services1.arcgis.com/ZWOoUZbtaYePLlPw/arcgis/rest/services/Plats/FeatureServer/0/query`, `where=SUBNAME LIKE '%...%'`, `outFields=SUBNAME,BOOK,PAGE`.

| Plat | Book/Page |
|---|---|
| Arvida Country Club Pl 1 of University Park (common/golf) | 50/178 |
| Pl 2 (Water Oak Estates homes are here) | 51/124 |
| Pl 3 / Pl 5 (common, golf) | 51/179, 66/179 |
| Pl 6 PUD (Courtside homes are here) | 71/1 |
| Arvida Country Club Par 3 (Bent Creek) | 59/64 |
| Fairway Landing / Bermuda Run Par 5 / Whisper Trace Par 8 | 54/46, 54/48, 54/184 |
| Cloister Par 4 / Cloister replat | 55/109, 60/171 |
| Willow Greens | 55/179 |
| Cedar Cay / Tanglewood Pl 4 | 56/47, 57/24 |
| Fairway Bend / Timber Mill | 59/166, 60/153 |
| Vintage Place / Oak Run replat | 61/133, 61/182 |
| Banyans / Grand Oaks | 62/21, 62/28 |
| Par 29 (Laurel Pointe attached) / Par 13-B (Fairway Lake) | 63/126, 64/145 |
| Laurel Pointe 2 / Par 18 (Fairway Pointe) | 67/70, 67/110 |
| Vintage Estates / Par 28 (Bay Isle) | 68/40, 68/66 |
| Harbour Green / Par 17 (Bridgepointe) | 68/150, 68/154 |
| Bay Pointe / Banyans Pl 2 / Vintage Isle | 69/112, 69/117, 69/114 |
| Broken Sound Club (clubhouse) | 113/97 |

Condominiums (Bridgepointe, Clubside Pointe, Nassau Bay I and II) are identified by declaration name in county data. Nassau Bay declarations: filed 1988-06-30 and 1990-01-03 (from the county value text).

### Exclude from the listing scope and map outline

| Item | Why |
|---|---|
| `COLONY POINT` (24 homes, north of Clint Moore, east of Banyans) | Not a Broken Sound village on any club list |
| Le Lac, Royal Palm Polo, Patch Reef Estates, Polo Club, Boca Golf & Tennis | Neighbouring communities |
| Broken Sound Residences (6600 N Military Trl) and The Manor at Broken Sound (5300-5400 Broken Sound Blvd) | Rentals, no club membership (S: https://brokensoundclubrealestate.com/blog/broken-sound-now-has-three-addresses-in-boca-raton-and-only-one-comes-with-a-membership) |
| `BROKEN SOUND CORP CENTER COND`, `BROKEN SOUND PLAZA SOUTH`, `BROKEN SOUND PAR 24`, Arvida Park of Commerce plats | Office, retail, medical |

### Entrances and landmarks

Club map legend (V) shows three community entrances and one service entrance. Gate coordinates are from OpenStreetMap gate nodes (S, ODbL, fetched via api.openstreetmap.org; matched to the map by position, so spot-check before publishing).

| Point | Location (lat, lon) | Basis |
|---|---|---|
| Main entrance: St. Andrews Blvd north of Yamato Road, to Willow Springs Drive | 26.3962, -80.1378 | map + OSM lift gates |
| Clint Moore Road gate, Banyans (north side) | 26.4074, -80.1361 | map + OSM |
| Clint Moore Road gate, Timbermill / Bay Pointe (south side) | 26.4060, -80.1273 | map + OSM |
| Service entrance, Jog Road; BSMA office 2701 NW 64th Blvd | about 26.4026, -80.1457 | map + county parcel + OSM |
| Main clubhouse, 2401 Willow Springs Drive | 26.3977, -80.1353 (parcel centroid) | county, club |
| Moonstone spa, fitness and racquets building | south of Willow Springs Dr at the main entrance, west of Courtside | club map page 2 |
| Club Course | interior fairways between Jog Road and Military Trail, south of Clint Moore; county golf parcels owned by Broken Sound Club Inc on the Arvida plats and `BROKEN SOUND CLUB` | county + map |
| Old Course and its clubhouse, 1401 W Yamato Road (138-acre golf parcel; also 5325 Broken Sound Blvd NW, 12.9 acres) | parcel centroid 26.3997, -80.1171; entrance by Old Course Way off Yamato | county, club map |

**How the Old Course relates to the main community (V).** It is a separate, non-residential site east of Military Trail, outside the gates, inside the office park (bounded broadly by Yamato Road, Military Trail, Broken Sound Parkway and Clint Moore Road). The Park Place shopping plaza and office buildings sit between it and Military Trail on the club map. It is roughly 1.1 miles in a straight line from the main clubhouse. No villages line it.

Roads on the club map: Yamato Road (south), Jog Road (west), Clint Moore Road (crosses the north), Military Trail (east edge of the residential area), NW 67th Street and Le Lac Road (Banyans). Schools shown beside the community are map labels only; per site rules, do not add school names or assignments to the page.

## 4. The two courses

| | The Old Course | The Club Course |
|---|---|---|
| Original architect, year | Joe Lee, 1978 (timeline also says 1977: CONFLICT) | Joe Lee; 1985 (brochure) vs 1987 (timeline): CONFLICT |
| Redesigns | Gene Bates 2004; Rees Jones, dated 2022 on the Old Course page and 2023 elsewhere (work vs reopening) | 2001 by Gene Bates, Matt Swanson and Johnny Miller (brochure only); 2017 renovation (brochure; timeline credits Bates and Swanson) |
| Length / par | 7,200 yds from longest tees (club text); 2025 scorecard shows 7,150 and par 72, 7 tee sets: CONFLICT on length | up to 7,025 yds, par 72 (brochure) |
| Grass | TifEagle greens; fairways "Champion" (history page) vs "Celebration" (brochure) Bermuda: CONFLICT | TifEagle greens; "latitude" Bermuda fairways, tees and rough (brochure wording) |
| Character | Stand-alone course with no homes, wooded, stone bridges, lakes, elevation change, 83 bunkers (club compares it to Pinehurst) | Runs through the villages, wide fairways, raised greens, lakes and lagoons |
| Practice | Renovated double-sided range of 300+ yds, short game area with chipping, pitching and putting greens, practice bunkers, lessons | Range and practice area, Golf Academy, golf simulator, hitting bays with TrackMan (2026 map; the timeline says TopTracer: CONFLICT) |
| Clubhouse / dining | Own clubhouse; 1401 East (Italian steakhouse style) | Main clubhouse |
| Who plays | Old Course members | New (Club) Course and Old Course members |

Sources: https://www.brokensoundclub.org/oc (+ scorecard https://www.brokensoundclub.org/files/OC%20Scorecard%202025.pdf), /ochistory, /cc, /golf, brochure, timeline.

**Access by category (V, Rules s.10.04.C, amended through 2024-01-17)**
- Old Course member: all facilities; golf on both courses (cart fees apply).
- New (Club) Course member: priority on the Club Course; may play The Old Course June 1 to October 15 for cart fees. The fee sheet says June-October.
- Sports member: tennis without court fees; Club Course 6 times September-May and unlimited June-August, paying fees; Old Course only as an Old Course member's guest.
- Social (legacy, pre-2017 joiners only): 6 Club Course rounds and 6 tennis plays in season; Old Course only as a guest.
- All members may dine at 1401 East except Old Course-only and in-season golf events.
- Caps: 350 Old Course, 475 New Course (s.10.07). Old Course exclusive season **CONFLICT**: Oct 1-May 31 (Rules s.10.07.C) vs Oct 1-May 15 (Bylaws Art. X s.2.a). Old Course and New Course have waiting lists; a brokerage summary of a 2025-26 schedule says buyers are first offered Sports because golf is at capacity (S, not verified).

## 5. Amenities

| Amenity | Detail | Source / conflict |
|---|---|---|
| Main clubhouse | about 130,000 sq ft after 2023 work; Illuminations ballroom, card rooms, billiards, lifestyle shop, private rooms | brochure, /events |
| Dining | CIRQ Grille and Bar, Zest, Bistro (poolside), Moonstone Cafe, 1401 East (Old Course). Five venues. Older map says 7 "dining outlets" | /dining, 2026 map |
| Spa and salon | Moonstone Spa, 13,100 sq ft, treatment rooms, salon and barber | /spa (also says six treatment rooms; brochure says 2 facial + 4 massage) |
| Fitness | 7,000 sq ft center, exercise studios, spin, Pilates, personal training, physical therapy. The 38,000 sq ft figure is the whole LEED Moonstone building | /fitness, /about |
| Aquatics | 2-acre pool area: resort pool with grotto, 5-lane lap pool, children's water play and slide, whirlpool | /aquatics |
| Tennis | Har-Tru. **CONFLICT**: 22 courts (about, tennis, brochure; 18 lit per timeline) vs 23 (2024 and 2026 maps) | /tennis |
| Pickleball | **CONFLICT**: 8 courts (about, pickleball, 2026 map) vs 4 (older map); timeline says 4 more under construction | /pickleball |
| Other | half basketball court, playground, game room, toddler room, card rooms, three shops, walking and bike paths, 152 acres of water and open space | 2026 map |
| Social and family | interest clubs, entertainment, trips, youth camps and after-school programs, charitable foundation | /membership, /family, /Broken-Sound-Charitable-Foundation |

Three "clubhouses" on the 2026 map means main, Moonstone and Old Course; the older map says two.

## 6. Ownership, obligations and rules

### Four layers
1. **Broken Sound Club, Inc.** Member-owned not-for-profit, Board of Governors. Owns clubhouses and golf (county owner records). (V)
2. **Broken Sound Master Association** (county owner records also show "Country Club Maintenance Assn", apparently its maintenance-association name; inferred). Common property, roads, landscaping, architectural review; 2701 NW 64th Blvd, 561-998-5813. (V)
3. **Village association** (HOA) for each village. (V)
4. **Condo association** for Bridgepointe, Clubside Pointe, Nassau Bay I and II. (V, county condo coding)

### Membership rules (V, Rules Art. X-XI and Bylaws Art. X-XI)
- Categories for new buyers: Sports (formerly "Tennis"; the /membership page still says Social/Tennis), New/Club Course, Old Course. Minimum is Sports. Social is closed to new joiners.
- One membership per residence. Buyers apply after contract; no membership issues before closing; criteria are ministerial.
- Membership ends on sale. It can only go back to the club, not be sold privately. A member may move it to another Broken Sound home; six months are allowed between homes.
- Second home: second membership at Sports or higher, with a partial contribution and a 12-month window to sell the first.
- Passes to a surviving spouse or heir who takes the home; divorce follows the home.
- Upgrades to golf go through waiting lists; downgrade from Old Course needs two full fiscal years, and golf joiners have a two-year downgrade limit.
- Exceptions: village associations taking title by foreclosure; owner-builder agreements; grandfathered members.
- Non-resident Old Course memberships exist only in legacy or limited forms; no new non-equity non-resident ones after 2023-02-03.

### Leasing (V for club side)
- A member may name a tenant as user of the membership, with club approval; owner keeps voting and keeps paying dues, and owes unpaid tenant charges.
- Up to two lessees per membership year. A given tenant gets club use once, for at most 12 months, ever.
- The lease must also satisfy master and village association rules; a background check may apply.
- **Village and master lease minimums, frequency limits and first-year rental bans: U.** Recorded documents not obtained.

### Pets (U)
No pet rule found in the club rules, ARB FAQ or public master pages. Village and condo documents control; ask for them.

### Architectural review (V, https://brokensoundmaster.communitysite.com/p/ARB-FAQ-2026)
Most exterior changes need ARB approval plus village sign-off; review can take up to 30 days; completion deadlines apply; starting early can draw a fine.

### Condo inspections and reserves
- Florida milestone inspections apply to condo and co-op buildings of three or more habitable stories, due at 30 years (V, s.553.899, https://www.flsenate.gov/Laws/Statutes/2026/553.899). Structural integrity reserve studies use a similar three-story threshold (U here; s.718.112 not read).
- The golf-villa condos date from 1988-1993. **Story count of their buildings: U.** Do not state either way; phrase as "ask the association for any inspection report, reserve study and pending special assessment".
- Club: capital replacement fund by annual assessment; other capital assessments over a set size need a member vote; Old Course capital assessments need Old Course member approval (V, Bylaws Art. XVII). Club states a ten-year capital plan backed by reserve studies (V, timeline).

### Dollar figures (record only, DO NOT PUBLISH)

| Item | Figure | As of | Source / status |
|---|---|---|---|
| Capital contribution, Sports / Club / Old (non-refundable) | 130,000 / 175,000 / 225,000 | 2025-10-01 | Club fee sheet FY2026 mirrored at https://www.echofineproperties.com/wp-content/uploads/2017/06/Broken-Sound-2026-Member-Dues.pdf (S host, club document) |
| Same, later increase | 150,000 / 200,000 / 300,000 | effective 2026-04-01 per article | S: https://theentelgroup.com/blog/do-higher-broken-sound-membership-fees-increase-home-values **CONFLICT; get the current club sheet** |
| Operating dues per year, Sports / Club / Old (+tax) | 24,887 / 27,537 / 32,237 | FY2026 | fee sheet |
| Capital replacement per year | 2,731 / 4,333 / 7,583 | FY2026 | fee sheet |
| Service charge per year (+tax) | 2,400 | FY2026 | fee sheet |
| Master plan and renovation assessments per year | 2,328 | FY2026 | fee sheet |
| Golf cart usage / per round; unlimited family / individual | 1,400 / 40; 2,750 / 2,450 | FY2026 | fee sheet |
| Application fee (+tax) | 500 | FY2026 | fee sheet |
| BSMA working capital contribution at closing | 7,500 | undated, current on club site | https://www.brokensoundclub.org/files/BSMA%20Info%20Sheet.pdf (V) |
| BSMA certificate of compliance fee | 250 | same | V; **CONFLICT**: the Entel article reports 4,000 |
| ARB fine for starting early; resubmission fee | 500; 25 | 2026 | ARB FAQ |
| Village, condo and master periodic assessments | not found | | U |

**Refundability CONFLICT to resolve with the club:** the fee sheets call contributions non-refundable; the bylaws copy describes a partial refund (25% for memberships bought from 2010-12-01, with older tiers) for memberships acquired before 2017-02-01. Read together, newer buyers get no refund and some sellers hold legacy refund rights. Confirm before writing anything about refunds.

## 7. Open items before publishing
1. Current fee sheet and Old/Club Course waiting-list status from the membership office.
2. Recorded master declaration and amendments, and the current bylaws and rules (the copies used are dated through January 2024).
3. Village and condo lease, pet and vehicle rules; condo building stories.
4. Pickleball and tennis court counts.
5. MLS subdivision aliases for the 28 villages.
6. Club photos: none were collected; no licence reviewed.

Pages that refused automated fetches (not retried, nothing above relies on them): law.justia.com, usga.org, golfdigest.com, therealdeal.com, pgatour.com.
