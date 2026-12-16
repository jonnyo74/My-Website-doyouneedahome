# Sandalwood Estates (Palm Beach Gardens), research notes

Built 2026-12-15 on `feat/sandalwood-page`. Page: `/communities/sandalwood-estates`
(`lib/localGuides/sandalwoodEstates.ts`, plat line in `sandalwoodEstatesGeometry.ts`,
aerial hero from `scripts/build-guide-aerials.mjs sandalwood-estates`).

## Verified and on the page

| Fact | Source |
|---|---|
| 364 townhouse parcels + 2 common-area parcels (7.75 and 23.48 acres), one plat, about 46 acres | County parcel layer, Plats layer (Plat Book 32, Page 167, SUBID 5243420718) |
| Every unit built 1977; each unit parcel is 1,346 sq ft; 15 numbered courts, house numbers 101 to 1526 | County parcel layer (`YRBLT`, `ACRES`, `STREET_NAME`) |
| All 364 lot centroids fall inside the plat ring | Point-in-polygon check against the plat |
| Buildings are four townhouse units each (364 / 4 = 91, derived) | Recorded declaration, section 3 |
| Roof taken out of the owner's duties and given to the Association, cost shared equally | Amendment dated December 2019, CFN 20200003261, OR Book 31134 Pages 279 to 281, recorded 2020-01-06 (Exhibit A, Items 1 and 2) |
| Owners insure the unit, Association insures common property and adjusts casualty losses as the owners' agent | Recorded declaration (amended), insurance paragraph |
| Assessment $248 a month per unit; special assessments appear in 2026 financials | Association 2026/2027 budget and 2026 financials, supplied with the 603 6th Court listing |
| Sale approval $100 per adult applicant plus background check, up to 30 days; lease 365-day minimum, one a year, no short-term; up to two pets at 40 lb each; no boats, RVs or trailers | Association sale/lease procedure and Rules and Regulations, supplied with the listing |
| 43 closed sales 2024-02-06 to 2026-12-11, all 2 bed, 2.5 bath, 1,236 sq ft, 2 floors, built 1977; $260,000 to $389,000; median 58 days listing to closing | MLS feed (Ylopo), probed 2026-12-15 |
| Zone X almost entirely, one shaded-X polygon; panel 12099C0379G, effective 2024-12-20 | FEMA NFHL layers 28 and 3 |
| Straight-line distances from the plat centroid: Burns Rd 0.19 mi, Alternate A1A 0.47, I-95 0.98, PGA Blvd 1.18, Northlake Blvd 1.35, Military Trail 1.49, hospital about 0.3 | County centerlines; hospital is OSM way 125706485 (Palm Beach Gardens Medical Center, 3360 Burns Road) |

MLS scope: community and subdivision "Sandalwood Estates", Palm Beach Gardens (Ylopo autocomplete).
Active and sold rows were all on numbered courts. The plat line is kept as a filter.

## Left out on purpose

- School names, ratings and assignments (site rule).
- Owner names, per-parcel sale prices and taxes (seen in county data, never used).
- Listing agents' private remarks and showing instructions.
- Court and playground photos (none owned; the listing's own photos stay with the listing).

## Open items for John

- 603 6th Court (B26110570, listed 2026-12-14) was not in the MLS feed at build time. It should
  appear in the page's active-listings box once the feed catches up.
- Court, playground and hospital marker positions are eyeballed from the 2026 aerial (about 10 m).
- The roof reading comes from the recorded amendment's marked-up exhibit (additions underlined,
  deletions struck). Worth one look at the recorded copy before relying on it with a buyer.
- Whether the roof was replaced building by building after 2019, and what is left in reserves,
  is something to get from the Association, not the page.
- No buyer-guide PDF, no owned ground photography.
