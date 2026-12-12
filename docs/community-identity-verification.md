# Community identity verification — 17 generic neighborhood pages

Reviewed 2026-12-12. This site's own copy was not used as evidence.

## Applied in this pass

- **Harbour Islands → Harbour Isles.** New slug `harbour-isles`, permanent redirect from
  `harbour-islands`, parent city moved from West Palm Beach to North Palm Beach, unsupported
  copy ("luxury condos", "minutes from downtown West Palm Beach") removed, listing scope set.
- The identity verification standard is in `CLAUDE.md`.

John approved all eight retirements on 2026-12-12; they are applied. Wellington Estates and Delray Beach
Harbor redirect to their city pages; the other six return 404. Boynton Beach Gardens and the Palm Beach
Lakes rename are still open.

## Decision table

"Feed" is the Ylopo MLS autocomplete and listings, checked 2026-12-12. "Parcels" is the
county appraiser's parcel data as published on the county's open-data service (updated
2026-12-07). All are Palm Beach County except Jupiter Island (Martin).

| Existing name | Verified name | Municipality | Identity evidence | Sample addresses | MLS names | Action | URL treatment |
|---|---|---|---|---|---|---|---|
| Jupiter Island | Jupiter Island | Town of Jupiter Island (Martin County) | Feed returns the town's addresses with county "Martin" | 292 S Beach Rd; 100 Harbor Way | Jupiter Island (Hobe Sound, Jupiter Island) | Retain (Batch 3) | Keep. Fix the Jupiter/Palm Beach framing at rebuild |
| Jupiter Yacht Club | Jupiter Yacht Club | Town of Jupiter | Recorded condos: Marina, Pointe, Mariner, Admiral (P7) | 348, 340, 400, 500 S US Highway 1 | None found by autocomplete | Retain (Batch 3) | Keep. Listing scope unresolved |
| Delaire Country Club | Delaire Country Club | City of Delray Beach | Plats "Del-Aire Golf Club", 1st and 2nd additions | 4645 White Cedar Ln; 4369 Live Oak Blvd | Delaire Country Club | Retain (Batch 3) | Keep |
| Seven Bridges | Seven Bridges | **Unincorporated** (Delray Beach mailing) | Plats "Hyder AGR PUD"; association-owned parcels carry the Seven Bridges name | 16465 Cabernet Dr; 16625 Cabernet Dr | Seven Bridges | Retain (Batch 3) | Keep. Do not say "City of Delray Beach" |
| Seagate | Seagate | City of Delray Beach | Plats Seagate Sec A (PB 20/48), Sec B (PB 21/56), Extension (PB 24/67); City neighborhood layer "Seagate" | 410 Venetian Dr; 1033 Lewis Cove Rd; 725 Seagate Dr | Seagate; Seagate Sec A | Retain (Batch 3) | Keep. Exclude the Seagate condos in Boynton Beach and Highland Beach and, unless wanted, Seagate Towers |
| Harbour Islands | **Harbour Isles** | Village of North Palm Beach | Plat PB 86/111; 98 single-family parcels; inside the Village boundary | 804, 749, 809 Harbour Isles Pl | Harbour Isles (indexed under West Palm Beach) | **Renamed** | 301 done |
| Boynton Beach Gardens | Boynton Gardens (if this is what was meant) | **Unincorporated** (Boynton Beach mailing) | Plat Boynton Gardens Replat, PB 77/181: 38 townhouses, 7 single-family | 5556 Boynton Gardens Dr; 9954 Boynton Gardens Way | Boynton Gardens. 0 active, 8 closed sales in the feed | **John to confirm**: rename or retire | Rename: 301 to `boynton-gardens`. Retire: 404 |
| Palm Beach Lakes | Recommended: **Palm Beach Lakes South** | City of West Palm Beach | Plats PB 26/96 and 26/153 plus replats | 207 Ontario Pl; 311 Elaine Cir W; 212 Laken Dr | Palm Beach Lakes South, Palm Beach Lakes South 2, Palm Beach Lakes S Tr X | Retain; rename at its rebuild once John agrees | If renamed: 301 to `palm-beach-lakes-south` |
| Delray Beach Harbor | None. Two different places: Del Harbour and Delray Harbor Club | City of Delray Beach (both) | Del Harbour plat PB 25/148; Delray Harbor Club condo, 50 units; both in the City neighborhood layer | 1015 Del Harbour Dr; 1035 SE 6th Ave | Delray Harbor Club (1 active, 11 closed). Nothing for Del Harbour | Retire | 301 to `/communities/delray-beach`, or 404 |
| Ocean Side | No "Ocean Side". The City has an **Ocean Neighborhood** | City of Delray Beach | City page for the Beach Property Owners Design Manual names "North Beach, Seagate, and Ocean Neighborhoods" | Not established | None found | Retire, unless John means the Ocean Neighborhood | See note 1 |
| East Palm Bay | None | — | No plat, parcel, owner or feed match. Nearest: Palm Bay Club, a condo inside BallenIsles | (Palm Bay Club: 112 Palm Bay Dr) | Palm Bay Club Condo | Retire | 404 |
| The Lake Club | None in Wellington | — | No plat, parcel, owner or feed match. The known Lake Club is in Lakewood Ranch | — | None | Retire | 404 |
| Wellington Estates | None as described | — | No plat by that name. Nearest are the Wellington Countryplace Estates plats (PB 122/166, PB 138/141), the equestrian-zoned "Estates of Wellington Countryplace" parcels on Gene Mische Way and an unrelated LLC name | — | None | Retire | 301 to `/communities/wellington` (see note 2) |
| Hammock Park | None in Boynton Beach | — | No plat or parcel. Hammock Park Rd is in West Palm Beach (Renaissance Section 7). A 10-unit "Hammocks at Boynton Beach" proposal is not a marina neighborhood | — | None | Retire | 404 |
| Water Crest | None | — | No plat, parcel, owner or feed match in the county | — | None | Retire | 404 |
| Shelborne | None | — | No match under either spelling in plats, legal descriptions, owners or the City neighborhood layer | — | None | Retire | 404 |
| Downtown West Palm Beach | Downtown (City of West Palm Beach district) | City of West Palm Beach | A recognized downtown district, not a subdivision | Condo towers; see CondoWPB | Downtown | Retain as a short gateway | Keep. Already links the CondoWPB downtown page and building directory (both return 200) |

## Outstanding uncertainty

1. **Ocean Neighborhood limits.** The City page confirms the name. The design manual PDF was
   not opened, and the City's GIS neighborhood layer has no "Ocean" polygon, so boundaries
   are not established. A page needs them first.
2. **Search signal.** The 2026-12-08 report shows 48 impressions, 0 clicks, position 26 for
   `wellington-estates` (query "estates of wellington") and impressions up 111 for
   `ocean-side` (no clicks). The other names were not surfaced in it. That is one report,
   not a full Search Console export.
3. **Backlinks and traffic.** No backlink tool is connected and Vercel Web Analytics is not
   enabled on the project, so neither was checked.
4. **Records not reached.** Sunbiz and Wellington's GIS refused requests. MLS closed sales
   were checked only for the names the feed recognizes. A marketing or sub-HOA name not
   recorded anywhere above could still exist.
5. **Intent.** All 12 questioned names date from the first deploy (commit `508fa45`,
   2026-05-30), so repository history does not say what was meant.
6. **Palm Beach Lakes South vs. Villages.** The Villages of Palm Beach Lakes is a separate
   planned development with its own property owners association. Do not merge them. The
   current page's feed (a plain "Palm Beach Lakes" search) returns South addresses but is not
   an exact South scope.

## Sources

- County open data, parcels: https://services1.arcgis.com/ZWOoUZbtaYePLlPw/ArcGIS/rest/services/Parcels_and_Property_Details_WebMercator/FeatureServer/0
- County open data, recorded plats: https://services1.arcgis.com/ZWOoUZbtaYePLlPw/ArcGIS/rest/services/Plats/FeatureServer/0
- County municipal boundaries: https://services1.arcgis.com/ZWOoUZbtaYePLlPw/ArcGIS/rest/services/PBC_Municipal_Boundaries/FeatureServer/0
- US Census geocoder (second check on Boynton Gardens): https://geocoding.geo.census.gov/geocoder/
- City of Delray Beach, Beach Property Owners: https://www.delraybeachfl.gov/government/city-departments/development-services/zoning-current-planning/beach-property-owners
- City of Delray Beach neighborhoods layer: https://utility.arcgis.com/usrsvcs/servers/19aa626c3c3243d6ad65686886031e1f/rest/services/EnterpriseGIS_View/GIS_View/FeatureServer/30
- Villages of Palm Beach Lakes POA document: https://www.grsmgt.com/wp-content/uploads/2019/10/e9dccb73-4737-470e-8313-f3764bbcfd9d.pdf
- Lake Club (Lakewood Ranch): https://www.lakeclublife.com/contact
- MLS feed: `portal.ylopo.com/api/1.0/autocomplete` and `/listings`, partyWebsite `search.doyouneedahome.com`
