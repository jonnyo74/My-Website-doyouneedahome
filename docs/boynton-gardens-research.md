# Boynton Gardens (formerly "Boynton Beach Gardens"): fact sheet

John approved the rename with a 301 on 2026-12-14. Old URL `/communities/boynton-beach-gardens` redirects to `/communities/boynton-gardens` (`next.config.ts`). Everything below was read on 2026-12-14.

Labels: **VERIFIED** = official record. **DERIVED** = our calculation on official data. **NOT FOUND** = no source located.

## Sources
- PLATS: https://services1.arcgis.com/ZWOoUZbtaYePLlPw/ArcGIS/rest/services/Plats/FeatureServer/0 (`SUBID='0042452323'`; old plat `SUBID='0042452301'`)
- PARCELS: https://services1.arcgis.com/ZWOoUZbtaYePLlPw/ArcGIS/rest/services/Parcels_and_Property_Details_WebMercator/FeatureServer/0 (`SUBDIV_NAME LIKE 'BOYNTON GARDENS REPL%'`)
- NFHL zones: https://hazards.fema.gov/arcgis/rest/services/public/NFHL/MapServer/28; panels: .../MapServer/3
- Ylopo autocomplete and listings (`partyWebsite=search.doyouneedahome.com`)

## Boundary and homes (VERIFIED, PARCELS and PLATS)

| Item | Value |
|---|---|
| Plat | BOYNTON GARDENS REPLAT, Plat Book 77, Page 181 (subdivision 0042452323). Plat area about 7.9 acres (Shape area 344,374 sq ft) |
| Older plat of the same name | BOYNTON GARDENS, Plat Book 6, Page 32 (0042452301). Its numbered tracts ("BOYNTON GARDENS TR 66", "TR 73", "TR 47") appear in neighboring legal descriptions |
| Parcels | 50: 38 TOWNHOUSE, 7 SINGLE FAMILY, 5 RESIDENTIAL COMMON AREA |
| Jurisdiction | Every PCN starts with 00 and CITY_CODE is 00 (unincorporated). The MUNICIPALITY field reads "BOYNTON BEACH" on most rows: that is the postal city, as the identity check (`docs/community-identity-verification.md`, Census geocoder) confirmed |
| Streets | Boynton Gardens Drive (30 townhouses), Boynton Gardens Way (8 townhouses), Boynton Gardens Lane (7 houses) |
| Year built | Townhouses: 1998 (6), 2001 (20), 2002 (12). Houses: all 2001 |
| Lots | Townhouses median 0.0452 ac (about 1,970 sq ft), range 0.0433 to 0.1485. Houses about 0.14 ac (about 6,100 sq ft) |
| Homestead | 30 of 38 townhouses, 6 of 7 houses (36 of 45) |
| 2026 market value | Townhouses $325,740 to $422,707; houses $332,474 to $339,857 |
| HOA tracts | Owner BOYNTON GARDENS HMOWNERS ASSN: Tract E (recreation area, 5549 Boynton Gardens Dr), Tract G (streets), Tract I (water management), Tract P (parking), Tracts D, F, H, K, L, M, N (open space and landscape). All conveyed 2002-11-21 (quit-claim) |
| Flood | Whole plat envelope in Zone X, area of minimal flood hazard. FIRM panel 12099C0770F, effective 2017-10-05 |
| Location | South edge on West Boynton Beach Boulevard. S Military Trail parcels front about 0.5 mi east (DERIVED, straight line) |

## Sales

County last-sale fields, arm's-length warranty deeds since 2022: $360,000 to $550,000 (townhouses), one house $480,000 (2022-11-09). The MLS feed returned 8 sold rows from 2024-02 to 2026-11 ($360,000 to $550,000).

## MLS scope

- Autocomplete: "Boynton Gardens" as a community and as a subdivision, both city Boynton Beach. "Boynton Gardens Repl" returns nothing.
- Community + subdivision: 0 active, 8 sold, every row on Boynton Gardens Drive or Way and inside the replat line.
- The plat ring is a filter on both widgets because the name is shared with the much larger Plat Book 6 plat.

## Owner-dependent and not found

- **Photography:** none of John's GPS-tagged photos fall within about 1 km. Hero is the county's 2026 aerial (`scripts/build-guide-aerials.mjs`). Wanted: the entrance, a townhouse row, the houses on Boynton Gardens Lane.
- **Governing documents:** declaration, rules, budget and assessment not obtained, so the page states no fee, leasing, pet or gate rule. The aerial shows a small pool in the community's northwest corner; not stated on the page.
- **Plat recording dates** for both plats: in the Clerk's images, not opened.
