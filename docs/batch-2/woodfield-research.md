# Woodfield (Boca Raton) research

All sources accessed **2026-12-12**. Research only. Dollar figures are recorded for internal use and are not for publication. Waitlist and "sold out" statements are point-in-time.

Source grades: **[Club]** club's own site or document. **[HOA]** woodfieldhoa.com. **[County]** public parcel data. **[2nd]** broker, title-company, directory or blog. **UNVERIFIED** means not confirmed by a primary source.

## Source key

| Key | URL |
|---|---|
| C-MEM | https://woodfield.org/membership |
| C-GOLF | https://woodfield.org/Sports/Golf |
| C-ABOUT | https://www.woodfield.org/Membership/Membership_%281%29 |
| C-DEMO | https://www.woodfield.org/Membership/Demographics |
| C-MAP | https://www.woodfield.org/getmedia/efbb4aa0-73bc-468d-ae2c-e95271eb754c/Woodfield_Country_Club_Map.aspx (PDF, undated) |
| C-FEES | "Schedule of Fees 2024-2025", a club document hosted by a broker: https://www.echofineproperties.com/wp-content/uploads/2017/06/Woodfield-Boca-FY-24-25-Schedule-of-Fees-5-30-25.pdf |
| C-FAQ | Club FAQ FY24-25, same host: https://www.echofineproperties.com/wp-content/uploads/2017/06/Woodfield-Boca-Raton-FAQ-FY24-25.pdf |
| HOA | https://www.woodfieldhoa.com/ and /map |
| BT | https://bayittitle.com/communities/woodfield-country-club (title company; cites recorded instruments; one subpage per neighborhood) |
| KOOLIK | https://koolik.com/blog/woodfield-country-club-boca-raton-the-complete-community-guide-2026/ |
| ENTEL | https://theentelgroup.com/blog/do-higher-woodfield-country-club-membership-fees-increase-home-values (dated 2026-08-31) |
| CAD | https://services9.arcgis.com/Gh9awoU677aKree0/arcgis/rest/services/Florida_Statewide_Cadastral/FeatureServer/0 (FDOR statewide tax roll) |
| SITUS | https://maps.co.palm-beach.fl.us/arcgis/rest/services/OpenData/open_data_v2/MapServer/0 (county situs addresses) |

## 0. Key findings and corrections

1. **Hunt Club and Carriage Homes are south of Yamato Road, west of Jog Road.** [County: parcel coordinates against OpenStreetMap road lines; ZIP 33434]. BT says they are across Jog Road, which the county data does not support.
2. **All 20 primary neighborhoods are confirmed** by the club map and by one or two county plats each. ZIP 33496.
3. **A street-only listing scope will leak.** Several streets are shared between neighborhoods, and "Windsor", "St James" and "Hampton" names also occur in Hunt Club (section 4).
4. **Home counts differ:** club says 1,297 [C-FAQ, BT]; the per-neighborhood counts below total 1,290.
5. The existing record in `src/lib/countryClubs.ts` (slug `woodfield-country-club`) matches what was found. No correction required.

## 1. The three communities

| | Woodfield Boca Raton | Woodfield Hunt Club | Carriage Homes at Woodfield (Hunt Club) |
|---|---|---|---|
| Location | North of Yamato, south of Clint Moore, between the Turnpike and Jog Road [C-MAP] | South of Yamato, west of Jog [County] | East edge of Hunt Club, beside Jog [County] |
| ZIP | 33496 | 33434 | 33434 |
| Size | 20 neighborhoods, 1,297 homes, 830 acres [C-ABOUT, C-FAQ] | Two plats, I and II: 127 + 193 = 320 dwellings on the roll [County]. Brokers say about 320 or 328 [2nd] | 27 dwellings [County; 2nd agrees] |
| Built | 1987 onward | 1981-2025 (I), 1984-2008 (II) [County] | 1988-1995 [County] |
| Associations | Master: Woodfield Country Club Homeowners' Association, Inc. Plus one association per neighborhood [BT] | Separate from the Woodfield master. Own HOA; brokers describe I and II with their own facilities. Legal names UNVERIFIED | Sub-community of Hunt Club. Association name UNVERIFIED |
| Club membership | **Mandatory** for buyers [C-MEM] | Not required [2nd]. One-year Trial membership offered [C-MEM] | Same as Hunt Club [C-MEM; 2nd] |

- Naming: the club brands the main community "Woodfield Boca Raton" [C-MEM]. The club entity is The Country Club at Woodfield, Inc. [C-FEES]. "Woodfield Country Club" is the common and MLS-style name.
- BT reports that the master declaration requires the club to offer membership to Hunt Club and Carriage Homes residents [2nd; instrument not read].
- Hunt Club amenities, broker-reported only: clubhouse, fitness, five Har-Tru courts, playgrounds, basketball, 24-hour security (https://soldbuyberk.com/neighborhood/woodfield-hunt-club). UNVERIFIED.
- Hunt Club HOA dues reported by brokers range from about $565 to about $700 a month [2nd, search-result summaries; UNVERIFIED].

## 2. History

| Fact | Source | Status |
|---|---|---|
| Master declaration recorded 1986-10-14 (OR 5037/1571) | BT | 2nd, cites record |
| Earliest dwellings: 1981 in Hunt Club, 1987 in the Hamptons | CAD ACT_YR_BLT | County (roll year built) |
| Development "began in 1985" | https://stephaniekaufman.com/woodfield-country-club-boca-raton/ | 2nd |
| Club founded "1987" or "1988" or "late 1980s" or "mid-1980s" | privateiq.golf, hoaguideflorida.com, KOOLIK | **Conflict** |
| Developer George Barbar / The Barbar Group (Hunt Club, then the club) | https://woodfieldhuntclubbocaratonneighborhood.org/ (seen in search summary; page fetch named no developer) | **UNVERIFIED. Do not publish** |
| Builder entity "CTB Woodfield Limited" in Regents Square from 1988 | BT /regents-square | 2nd |
| Original developer donated the Omni Middle School land | C-DEMO | Club |
| Club now member-owned equity club | KOOLIK, hoaguideflorida.com | 2nd |
| 830 acres, 20 neighborhoods | C-ABOUT | Club. Acreage not measured in GIS |

**Phasing (inferred from roll years, not a documented phase plan):** 1987-1992 Hamptons, Devon Place, Princeton Estates, Regents Square, Cambridge Park; 1988-1997 Victoria Isles, Hamilton Place, Stratford Green; 1993-1996 Windsor Bay, Clubside; 1994-1999 Avalon Pointe, Bay Creek, Carlton Place, Somerset, Mayfair, Kensington, Briarcliff, Coventry; 1996-2000 Enclave, Landings. Later years are rebuilds or infill.

**Architecture:** community-wide claims only: English-village (brick streets, gas lamps), Tuscan and Key West themes [HOA; 2nd]. No per-neighborhood style is documented, so do not assign one.

**Golf course**
- Original 18 holes by Joe Lee (https://www.golfcoursearchitecture.net/content/kipp-schulties-oversees-us8m-redesign-at-woodfield-cc; HOA).
- Redesign by Bob Cupp, 2002, then at least two smaller revisions (same article).
- Kipp Schulties: master plan 2017, construction March 2020, reopening targeted November 2020. Scope: drainage, irrigation, bigger greens, new tees, hole 12 moved away from the Turnpike (same article).
- Cost: **conflict**, $7.9 million [C-GOLF] vs about $8 million [article].
- 7,200 yards from the back tee, island green at 17 [C-GOLF]. Par 72 [2nd].

**Clubhouse and campus**
- 2014: members had approved a $23.75 million plan (card rooms, dining, fitness, aquatics, kids building, pools, practice area), construction from 2015 over up to three years (https://clubandresortbusiness.com/woodfield-cc-plans-24m-renovation/). This is an announcement, not proof of final scope or cost. Another broker says $26.5 million in 2016-17. **Conflict**.
- Clubhouse size: 97,000 sq ft [KOOLIK] vs a 33,000 sq ft "golf clubhouse" [stephaniekaufman.com]. **UNVERIFIED**.

## 3. Neighborhood directory (primary community)

Machine-readable copy: `woodfield-villages.json` (same folder).

Built years, built counts, and living area (median, 10th-90th percentile, sq ft) are county tax roll [CAD]. Home totals and type are BT [2nd], checked against the roll (Windsor Bay from the BT master page). Settings are read from the undated club map [C-MAP], which may predate the 2020 reroute, and describe the neighborhood, not any lot. Pet and lease columns are BT summaries [2nd]; where "master says 6 months", the 2022 master amendment may override the older local rule, so confirm with both associations. Manager is from HOA /map. Every neighborhood: fee-simple platted lots, its own HOA (BT describes Chapter 720 associations) plus the master.

| Neighborhood | Type | Style | Built | Homes | Setting | Living sq ft | Pets | Lease (local) | Manager |
|---|---|---|---|---|---|---|---|---|---|
| Avalon Pointe | Single-family | not documented | 1994-1997 (most 1995-1997) | 23 (roll: 23 built) | Golf (near hole 8) and lake | 3,453 (3,105-4,608) | Lease applicant with a dog can be refused | 12 months minimum | Campbell |
| Bay Creek | Single-family | not documented | 1994-1997 (most 1995-1996) | 33 (roll: 33 built) | Lake; golf to the west (hole 7) | 3,682 (3,402-4,407) | Not stated | Master rule applies | Lang |
| Briarcliff | Single-family | not documented | 1994-1999 (most 1996-1999) | 99 (roll: 99 built) | Central lake; golf holes 9 and 10 | 2,900 (2,585-3,672) | Not stated | 6 to 12 months, once per 12 | Campbell |
| Cambridge Park | Townhouse | not documented | 1988-1994 (most 1988-1994) | 94 (roll: 94 built) | Interior; hole 10 to the north | 2,374 (1,918-2,575) | Amended 1992, rule not stated | 3 months minimum (master says 6) | Superior |
| Carlton Place (Carlton Estates) | Single-family | not documented | 1994-2019 (most 1995-2001) | 23 (roll: 22 built) | Lake and golf (near hole 1) | 6,500 (5,676-8,218) | Not stated | 3 months minimum (master says 6) | Lang |
| Clubside | Single-family | not documented | 1994-1996 (most 1995-1996) | 70 (roll: 70 built) | Lake; golf holes 2 and 3 to the west | 3,451 (3,410-4,084) | Not stated | 6 months, after 12 months of ownership | Campbell |
| Coventry | Single-family | not documented | 1995-2015 (most 1996-2000) | 56 (roll: 56 built) | Lake; golf holes 3, 4, 5 | 5,692 (4,616-7,549) | Not stated | 6 to 12 months | Mahogany |
| Devon Place | Single-family | not documented | 1988-2018 (most 1989-1995) | 49 (roll: 48 built) | Golf (holes 14, 15) | 4,538 (3,790-6,833) | Not stated | No declared minimum; master rule applies | Campbell |
| Enclave | Single-family | not documented | 1996-2000 (most 1997-1999) | 42 (roll: 42 built) | Golf (holes 8, 9) and lake | 4,548 (3,775-5,112) | Not stated | 6 months, once per 24 months | Lang |
| Hamilton Place | Single-family | not documented | 1988-1997 (most 1992-1996) | 80 (roll: 80 built) | Central lake; golf holes 12 to 14 | 3,040 (2,320-3,236) | Not stated | 6 to 12 months | Campbell |
| The Hamptons | Single-family | not documented | 1987-2025 (most 1987-2005) | 150 (roll: 149 built) | Lakes; no golf hole adjoins; near the Jog Road gate | 3,618 (2,871-5,995) | Not stated | Exactly 12 months, once per 12 | Mahogany |
| Kensington | Single-family | not documented | 1995-1998 (most 1996-1998) | 108 (roll: 107 built) | Interior, west side along the Turnpike; north gate | 2,313 (1,607-3,196) | Two dogs or two cats; breed limits | 2 years of ownership before leasing | Campbell |
| The Landings | Single-family | not documented | 1997-2000 (most 1997-1999) | 47 (roll: 47 built) | Lake; golf to the north (holes 5, 6) | 4,204 (3,499-4,861) | Not stated | 6 months, after 1 year of ownership | Lang |
| Mayfair | Single-family | not documented | 1995-1998 (most 1996-1998) | 84 (roll: 84 built) | West side, by the maintenance area and Turnpike | 2,998 (2,127-3,946) | Not stated | 30 days in 1995 declaration (master says 6 months) | Mahogany |
| Princeton Estates | Single-family | not documented | 1988-2025 (most 1988-2024) | 18 (roll: 17 built) | Golf (holes 15 to 17) and lake | 9,534 (7,835-14,541) | Not stated | No declared minimum; master rule applies | Lang |
| Regents Square | Single-family | not documented | 1988-2017 (most 1989-1995) | 59 (roll: 59 built) | Central lake; golf (hole 18) | 2,622 (2,317-3,721) | Not stated | 6 to 12 months | Mahogany |
| Somerset | Single-family | not documented | 1995-1998 (most 1995-1997) | 45 (roll: 45 built) | Clint Moore Road side; hole 7 to the east | 3,087 (3,086-3,637) | One dog or two cats, 25 lb max | 90 days (master says 6 months) | Campbell |
| Stratford Green | Single-family | not documented | 1989-1997 (most 1989-1996) | 94 (roll: 94 built) | Lake and preserve; near hole 16 and the Yamato gate | 2,878 (2,349-3,048) | Not stated | 6 to 12 months | Mahogany |
| Victoria Isles | Single-family | not documented | 1989-1995 (most 1991-1994) | 64 (roll: 64 built) | Golf (holes 11, 12) | 2,252 (1,979-2,471) | Not stated | 6 months, after 1 year of ownership | Campbell |
| Windsor Bay | Single-family | not documented | 1993-2017 (most 1994-1997) | 52 (roll: 52 built) | Lake; golf near hole 17 | 4,967 (4,117-6,274) | Not stated | Board lease approval (since 2001) | Campbell |

Notes
- The club map spells "Victoria Isle" and "Carlton Estates"; the county, HOA map and BT use "Victoria Isles", and the HOA uses "Carlton Place". Windsor Bay is platted as **St. James Park**. The Hamptons is platted only as **Woodfield Country Club**.
- Carlton Place: 23 homes [BT] vs 22 residential roll records. Kensington: 108 [BT, SITUS] vs 107.
- Princeton Estates is described by one broker as having its own guarded entry. UNVERIFIED.
- Managers: Campbell also manages the master [BT, HOA].

## 4. GIS: plats, streets, scope and map

`gis.pbcgov.org` (PARCEL_INFO, used by earlier repo builds) reset every connection on 2026-12-12, so this uses CAD and SITUS. No parcel geometry was saved into the repo.

### Rule for telling the communities apart
The parcel number (PCN) prefix is exclusive to each plat.
- Woodfield Boca Raton: `06424703 01`, `06424703 05` and `06424704 xx` (exact 10-digit prefixes in the table below)
- Hunt Club I: `0642471006`; Hunt Club II: `0642471008`; Carriage Homes: `0642471015`
- Do **not** use `064247%` or all of `06424703%`: those include unrelated communities (for example Seasons, `0642470304`).

### Query patterns (both tested)
- SITUS: `.../MapServer/0/query?where=PCN LIKE '0642470407%'&outFields=PCN,STREET_NO,STREET_NAME,STREET_SUFFIX,ZIP_CODE&returnGeometry=false&f=json`
- CAD: `.../FeatureServer/0/query?where=CO_NO=60 AND PARCEL_ID LIKE '0642470407%'&outFields=PARCEL_ID,PHY_ADDR1,S_LEGAL,ACT_YR_BLT,TOT_LVG_AR,DOR_UC&f=json` (add `returnGeometry=true&outSR=4326` for polygons)
- CAD by plat: `where=CO_NO=60 AND S_LEGAL LIKE 'VICTORIA ISLES REPL%'`. S_LEGAL is cut at 35 characters, so prefer the PCN.
- `DOR_UC`: 001 residence, 000 vacant, 009 common area, 038 golf/recreation.

### Primary community: prefixes, roll plat names, streets with house-number ranges
| Neighborhood | PCN prefixes | S_LEGAL values | Streets (range) |
|---|---|---|---|
| Avalon Pointe | 0642470413 | AVALON POINTE AT WOODFIELD; AVALON POINTE AT WOODFIELD COU | AVALON POINTE DR 4004-4095; NW 40TH CT 6318-6399 |
| Bay Creek | 0642470414 | BAY CREEK AT WOODFIELD | NW 39TH TER 6501-6578 |
| Briarcliff | 0642470420, 0642470425 | BRIARCLIFF AT WOODFIELD; BRIARCLIFF AT WOODFIELD COUNTR | NW BRIARCLIFF CIR 4074-4198 |
| Cambridge Park | 0642470403 | CAMBRIDGE PARK | NW 39TH AVE 5601-5890; NW 39TH WAY 5738-5792; NW 40TH AVE 5600-5678; NW 40TH TER 5755-5885; NW 40TH WAY 5735-5799; NW 57TH ST 3912-4094; NW 58TH PL 3917-4099; NW 58TH ST 3901-4095 |
| Carlton Place (Carlton Estates) | 0642470410 | CARLTON ESTS AT WOODFIELD; CARLTON ESTS AT WOODFIELD COUN | NW 62ND ST 3600-3689 |
| Clubside | 0642470411 | CLUBSIDE AT WOODFIELD; CLUBSIDE AT WOODFIELD COUNTRY | NW CLUBSIDE CIR 3500-3599 |
| Coventry | 0642470419, 0642470422 | COVENTRY AT WOODFIELD; COVENTRY AT WOODFIELD COUNTRY | COVENTRY LN 3747-3815 |
| Devon Place | 0642470402 | DEVON PLACE | NW 52ND PL 3986-3998; NW 52ND ST 3712-3984; NW 53RD ST 3710-3985 |
| Enclave | 0642470421 | ENCLAVE AT WOODFIELD; ENCLAVE AT WOODFIELD COUNTRY C | ENCLAVE WAY 6451-6499 |
| Hamilton Place | 0642470404 | HAMILTON PLACE | NW 41ST TER 5402-5496; NW 42ND AVE 5411-5499; NW 53RD ST 4104-4193; NW 55TH PL 4114-4190 |
| The Hamptons | 0642470301 | WOODFIELD COUNTRY CLUB | HAMILTON WAY 5700-5895; HARRINGTON DR 3100-3301; HARRINGTON WAY 5735-5874; PADDINGTON LN 3212-3223; PADDINGTON WAY 5705-5890; ST ANNES DR 3119-3299; ST ANNES PL 3131-3164; ST ANNES WAY 5600-5896; WESTMINSTER AVE 5686-5686; WESTMINSTER DR 3100-3290 |
| Kensington | 0642470418, 0642470424 | KENSINGTON AT WOODFIELD | NW 42ND WAY 6414-6678; NW 43RD TER 6411-6671; NW 64TH DR 4236-4296; NW 64TH LN 4235-4295; NW 65TH PL 4238-4298; NW 65TH RD 4239-4297; NW 66TH DR 4240-4290; NW 66TH LN 4211-4281; NW 66TH PL 4237-4290 |
| The Landings | 0642470423 | LANDINGS AT WOODFIELD | NW 38TH CT 6501-6585; NW 65TH DR 3843-3879 |
| Mayfair | 0642470416 | MAYFAIR AT WOODFIELD | NW 42ND WAY 6020-6320; NW 43RD TER 6011-6295; NW 60TH DR 4214-4302; NW 61ST LN 4263-4303; NW 62ND RD 4266-4298; NW 63RD PL 4273-4305 |
| Princeton Estates | 0642470401 | PRINCETON ESTATES | NW 37TH AVE 5211-5292; NW 52ND ST 3612-3678 |
| Regents Square | 0642470405 | REGENTS SQUARE OF WOODFIELD CC | NW 38TH AVE 5600-5798; NW 38TH TER 5603-5799; NW 56TH RD 3809-3896; NW 58TH ST 3823-3895 |
| Somerset | 0642470417 | SOMERSET AT WOODFIELD | NW 40TH CT 6502-6585 |
| Stratford Green | 0642470305 | STRATFORD GREEN | NW 51ST PL 3401-3422; NW 53RD CIR 3285-3398 |
| Victoria Isles | 0642470407 | VICTORIA ISLES REPL | NW 42ND CT 5700-5760; NW 42ND TER 5805-5895; NW 42ND WAY 5805-5875; NW 58TH LN 4055-4290 |
| Windsor Bay | 0642470408 | ST JAMES PARK | WINDSOR CT 5804-5895; WINDSOR PL 3405-3535; WINDSOR TER 5802-5898 |

### Listing-scope traps
| Street | Appears in |
|---|---|
| NW 40th Ct | Avalon Pointe (6318-6399), Somerset (6502-6585) |
| NW 42nd Way | Victoria Isles (5805-5875), Mayfair (6020-6320), Kensington (6414-6678) |
| NW 43rd Ter | Mayfair (6011-6295), Kensington (6411-6671) |
| NW 52nd St | Princeton Estates (3612-3678), Devon Place (3712-3984) |
| NW 53rd St | Devon Place (3710-3985), Hamilton Place (4104-4193) |
| NW 58th St | Regents Square (3823-3895), Cambridge Park (3901-4095) |
| Windsor Pl | Hunt Club II (3035-3075), Windsor Bay (3405-3535) |

- "St James" (Hunt Club I streets) is also the plat name of Windsor Bay (St. James Park).
- "Hampton Pl / Cir" are in Hunt Club II, not the Hamptons.
- The club map shows numbered street names in places where the roll now has names (Clubside Cir, Briarcliff Cir, Coventry Ln, Enclave Way, Windsor Ct). Use the roll.
- MLS subdivision field values were **not** checked (the listing hosts were off limits). The scope owner must test the aliases.

### Hunt Club and Carriage Homes
| Community | PCN prefix | S_LEGAL | Dwellings | Built | Median sq ft | Streets (range) |
|---|---|---|---|---|---|---|
| Woodfield Hunt Club I | 0642471006 | WOODFIELD HUNT CLUB | 127 | 1981-2025 | 3,354 | CANTERBURY CT 3700-3765; CANTERBURY DR 3005-3260; CANTERBURY WAY 3715-3795; EQUESTRIAN DR 3010-3285; KINGS WAY 3709-3865; QUEENS WAY 3840-3880; ST JAMES CT 3840-3860; ST JAMES DR 3005-3270; ST JAMES WAY 3750-3885; VICTORIA WAY 3735-3735 |
| Woodfield Hunt Club II | 0642471008 | WOODFIELD HUNT CLUB II (one record misspelled UOODFIELD) | 193 | 1984-2008 | 3,858 | ANDREWS PL 3010-3030; GEORGES WAY 4085-4155; HAMPTON CIR 3005-3020; HAMPTON PL 3030-3075; HUNTERS WAY 4845-4885; HYDE CIR 3230-3240; OXFORD CIR 4905-4915; OXFORD WAY 4855-4895; REGENCY CIR 4900-4915; REGENCY CT 4840-4895; ST CHARLES CIR 3305-3320; ST CHARLES PL 3205-3250; ST CHARLES WAY 3260-4455; TRAFALGER CIR 3265-3265; WINDSOR CIR 3005-3020; WINDSOR PL 3035-3075; WOODFIELD BLVD 4402-4504 |
| Carriage Homes | 0642471015 | CARRIAGE HOMES REPL | 27 | 1988-1995 | 2,304 | NW 29TH WAY 4110-4484; NW 41ST ST 2920-2998 |

SITUS shows one more Hunt Club II address than residential roll records (194 vs 193).

### Map reference points (approximate, WGS84)
| Feature | Location | Basis |
|---|---|---|
| Clubhouse / recreation parcel | 26.4005, -80.1598; PCN 06424704260010020, roll address 3600 Club Pl (club uses 3650 Club Place) | CAD |
| Golf-coded parcels (not the whole course) | PCN 06424703010200022 (26.3981, -80.1588), 06424703010200021 (26.3952, -80.1518), 06424704260010030 (26.4002, -80.1590) | CAD DOR_UC 038 |
| Yamato Road entrance (NW 55th Diagonal) | near 26.3958, -80.1507 | C-MAP; OSM gate node, attribution inferred |
| Jog Road entrance (NW 55th Street, beside Omni Middle) | near 26.3975, -80.1493 | C-MAP; OSM gate node, attribution inferred |
| Clint Moore Road entrance (north-west, by Kensington) | about longitude -80.169; no gate node found | C-MAP only |
| Main loop | Woodfield Circle (plats WOODFIELD CIRCLE PL 1-3) | C-MAP, CAD |
| Neighbors | Turnpike west; Omni Middle and Woodfield Plaza shops (PCN 064247031400/1426) on the Jog side | C-MAP, CAD |
| Hunt Club entrances | not established | UNVERIFIED |

Course hole layout is only available from C-MAP (pre-renovation risk). Trace from current aerials before drawing fairways.

## 5. Membership

**Categories and obligation [C-MEM]**
- Membership is by invitation, limited to Woodfield property owners. Every Woodfield Boca Raton buyer becomes a member.
- Full Equity: golf, tennis and social. Standard Equity: tennis, social and limited golf. Both include dining, fitness, pickleball and pool.
- **Mandatory minimum** is therefore Standard Equity (inferred from the two categories and the mandatory rule; confirm).
- Within Standard, the 2024-25 fee schedule distinguishes **Standard (Sport)** and **Social** dues classes [C-FEES]. Social has limited tennis. The website does not mention this split; ask whether it is still offered and who qualifies.

**Golf availability (as of 2026-12-12 page reading; not permanent)**
- C-MEM shows Full Equity golf as sold out, with a waitlist. A home whose seller holds "Transferability" lets the buyer skip it.
- Full Equity is capped at 425; a Standard member may upgrade when one is open [C-FAQ].
- 2024-25 rules [C-FEES]: Full has unrestricted golf, tee requests up to 14 days out. Standard (Sport) 3 usages in season (Oct 15-May 15) and 7 off season; Social 2 and 4; one-day advance booking; no leagues or tournaments. Golf Upgrade Waitlist members got 4 in-season usages and wider summer access.
- **Conflict:** some broker pages say Standard golf is three per week. The club document says usages are per season.

**Transfer and resale [C-FAQ, FY24-25]**
- Equity contribution, initiation and prorated dues are due in full at closing.
- On sale the seller gets back 25% of the then Standard equity price. A Full member's golf portion is returned only with transferability and a buyer who takes golf; otherwise the member waits on a Golf Reissue List while dues continue.
- An Equity Exchange Program allows some Full members to move down to Standard.
- **Conflict:** KOOLIK says equity is refundable on resignation, without the 25% limit.
- Coverage: member, spouse or single designee, unmarried children under 26 at home or full-time students. Fiscal year Nov 1-Oct 31. Legacy (family) access exists [C-FEES].

**Hunt Club / Carriage Homes:** one-year Trial membership [C-MEM]. Terms of joining after the trial are not published.

**Verification steps for a buyer**
1. Ask the Membership Office (561-989-7272) in writing which categories are open and where the waitlist stands.
2. For the exact address, ask whether the seller holds Full Equity transferability and whether it has been purchased.
3. Get the current fee schedule, the food and beverage minimum, any assessments and the equity refund terms.
4. Confirm with a Club account statement, a master estoppel and a neighborhood estoppel [BT].

Fee figures are left out of the repository; request the current schedule from the club.

## 6. Amenities

| Area | Facts | Source |
|---|---|---|
| Golf practice | Driving range, Toptracer, lessons, clinics, junior golf | C-FEES, C-GOLF, https://www.woodfield.org/Family_Kids |
| Clubhouse | Four card rooms; size unverified (section 2) | https://www.woodfield.org/Social |
| Dining | The Grille, Primrose, O Bar, Waterside (poolside), Sandwedges, a seasonal food truck, Blendz smoothie bar | https://www.woodfield.org/Dining_Woodfield |
| Tennis | **Conflict:** 20 lit courts (18 HydroGrid, 1 red clay, 1 hard) on the club page; 22 Har-Tru, 18 lit (HOA); 22 (KOOLIK). Use the club page | https://www.woodfield.org/Sports/Tennis |
| Pickleball | 8 lit courts, shade pavilion | https://www.woodfield.org/Sports/Pickleball |
| Fitness | 38,000 sq ft Cascades Fitness Complex, Pilates studio, 60+ classes weekly | https://www.woodfield.org/Wellness/Fitness |
| Spa and salon | Massage, facials, body treatments, hair and nails | https://www.woodfield.org/Wellness/Spa_Salon |
| Aquatics | 12,000 sq ft heated lagoon pool, lap pool, fenced children's water playground, fire pit | https://www.woodfield.org/Wellness/Aquatics |
| Family | About 3,000 sq ft children's clubhouse, teen game room, camps, three playgrounds | https://www.woodfield.org/Family_Kids |
| Social | Year-round events, lectures, card lessons | https://www.woodfield.org/Social |

## Rental, pet and resale restrictions (BT [2nd]; read the recorded documents before relying)
- Master leasing (amended 2022-03-22, OR 33401/264): approval by neighborhood then master; 6 to 12 months; one lease in any 12 months; no subleasing, partial-home or short-term rentals; a neighborhood may set a waiting period for owners who took title after that date.
- Sales: neighborhood approval (within 30 days), then master approval and a Certificate of Compliance; apply at least 30 days ahead.
- Capital contributions vary by neighborhood, from one quarter's to six months' assessments (BT master page).
- Pets: only Kensington, Somerset and Avalon Pointe rules were found (table above). No community-wide pet rule found.
- Hunt Club and Carriage Homes: listing data conflicts on pets and leasing. UNVERIFIED.
- Age restriction: none reported [2nd].

## Open items
- Current fee schedule, waitlist position, whether the November 2026 increase took effect, and whether the Social dues class still exists.
- Developer and founding year.
- Hunt Club and Carriage Homes association names, rules and entrances.
- MLS subdivision names; current course routing and complete course geometry.
- Pet rules for the other neighborhoods.
