# Historic West Palm Beach: neighborhood and blog roadmap

Batches 1 and 2 are live (2026-12-12). Batch 3 is built (branch feat/historic-batch-3, 2026-12-12). With it, all 15 residential City districts have a guide; the 4 commercial and institutional districts get none. Each neighborhood page follows `docs/historic-neighborhood-playbook.md` and reuses the El Cid guide layout from the Batch 1 refurbishment once it is merged. These pages are tracked in the "Historic West Palm Beach" section of `COMMUNITY-AUDIT-TRACKER.md`, separately from the 27-page refurbishment backlog.

When a page is built, add its `guide` link to its district in `src/lib/historicWpb/content.ts`. The hub card and comparison row then link to it, and the guide-link test in `src/lib/historicWpb.test.ts` must list it in the same PR.

**How a district guide is built (batch 1 pattern):** a data file in `src/lib/localGuides/` rendered by the El Cid layout (`LocalGuideLanding`), with `historicDistrict` set to the City id (HD-xx) and no `listings.scope` or `sold`. The page then reads `/api/historic-wpb-listings` and shows only homes whose MLS map position is inside that district line; it never falls back to an MLS name search. Shared parts (preservation rules, old-house checks, interim hero, City boundary rings) are in `src/lib/localGuides/historicWpbShared.ts`. Parcel figures come from the Florida statewide cadastral layer and FEMA's flood layer, read for the parcels whose centroid falls inside the City line.

## Neighborhood pages, in batches of five

| Batch | Pages | Research on file | Notes |
|---|---|---|---|
| 1 (live, PR #252) | Flamingo Park, Grandview Heights, Old Northwood, Prospect Park / Southland Park, Mango Promenade | Files 02, 03, 04 | Built 2026-12-12. On that day the feed held 7, 4, 8, 14 and 2 active homes in these districts. Mango Promenade has only 46 single-family houses, so its listings block is often empty and says so. All five use the hub's illustrative Unsplash hero until John's street photos exist. |
| 2 (live, PR #254) | Central Park, Belair, Sunshine Park, Northwood Hills, Northboro Park | Files 03, 04, plus City agendas | Built 2026-12-12. Active homes that day: 3, 5, 2, 7 and 5. Belair, Sunshine Park and Northwood Hills have no nomination of their own; their history is attributed source by source (state marker; the marker text approved by Resolution 108-25 and the 2024 Karl Riddle House agenda; two nominations plus the neighborhood association). The City's designation ordinances and staff reports were not online (Legistar 403); get them from the City clerk before expanding these pages. Central Park's sales sat past the fourth sold page in 33405, so that ZIP now reads 8. |
| 3 (built) | Historic Northwest, Northwood Harbor, West Northwood, Vedado-Hillcrest | Files 03, 04, the two nominations, Historical Society pages, City 2007 Northwood Harbor draft | Built 2026-12-12. Active homes that day: 5, 7, 1 and 0. West Northwood (18 houses) has no written history online; ask the City preservation office for its 1993 designation report before expanding it. Historic Northwest and Vedado need their own hero photos: the shared stucco-house stand-in does not match frame or post-war houses. |

El Cid already has a page (`/communities/el-cid`) and is being refurbished in Batch 1 by another session. Do not change it from this project.

**Before writing any batch:**

- Confirm the City boundary and the listing scope with `/api/historic-wpb-listings` (filter by district ID).
- Look for John's own street photos. Per the 2026-12-12 GPS scan, none of his library is inside a district yet; see the shot list in `public/images/historic-west-palm-beach/SOURCES.md`.
- Clear any archival image in writing before use.

## Blog roadmap

Ideas only; not written. Each one links back to the hub and to the relevant district page once it exists. Condo buildings belong to CondoWPB.com, so keep these to houses.

1. **Buying a house in a West Palm Beach historic district: the Certificate of Appropriateness explained.** Walk through the City's process from its FAQ: what needs review, staff versus board review, and timelines as the City states them.
2. **Mission Revival vs. Mediterranean Revival: how to tell them apart on a West Palm Beach street.** Uses the style guide drawings, with John's own street photos once shot.
3. **Insuring a 1920s house in Palm Beach County.** Covers the FEMA historic-structure exclusion, wind mitigation on older roofs, and four-point inspections. Must cite current carrier and Citizens rules, with no premium figures.
4. **The 10-year historic property tax exemption in West Palm Beach: who qualifies and when to apply.** The key point is applying before the work starts.
5. **Old Northwood's alleys and garage apartments: what to check before you buy.** Cover permits, the zoning status of the apartment, and the rental rules as the City states them.
6. **A short history of the 1920s land boom in West Palm Beach, told through its neighborhoods.** Draws on the timeline research in file 01.
7. **Historic Northwest: the Sunset Lounge, the Mickens House and the neighborhood's documented history.** Written with sources from the CRA, the Historical Society and the nominations.

## Then & Now

The hub's Then & Now section stays hidden until at least one pair is cleared:

- The archival half needs written permission from the Historical Society of Palm Beach County, the Preservation Foundation or the State Archives (Florida Memory). An image confirmed as public domain also qualifies.
- The current half needs to be John's own photo from the same viewpoint.

Add pairs to `THEN_AND_NOW` in `content.ts` with the credit and licence recorded in `public/images/historic-west-palm-beach/SOURCES.md`.
