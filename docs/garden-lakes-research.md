# Garden Lakes (Palm Beach Gardens 33418): research and editorial notes (private)

Page: `/communities/garden-lakes`, `src/lib/localGuides/gardenLakes.ts`. Rewritten 2026-12-16
under `docs/editorial-standards.md`, in the team voice. It is the editorial benchmark.

## What went wrong before (2026-12-15)

A draft labelled "do not merge until every TODO is resolved" was merged (PR #299). The template
rendered `[TODO]` text and photo placeholder boxes as designed, the guide test explicitly
allowed placeholders, and nothing checked copy before a build. Fixed by: removing placeholder
support from the template, and `scripts/check-editorial.mjs`, which now fails the build.

## Sources

| Fact | Source |
|---|---|
| 584 townhomes; all year built 1978; City of Palm Beach Gardens | Palm Beach County parcel layer (`Parcels_and_Property_Details_WebMercator`), 2026-12-16 |
| Living area, bedrooms, baths, stories | Property Appraiser parcel pages, all 584 tallied 2026-12-16 |
| Plat "Garden Lakes & Garden Square Shops"; shopping center 10911 N Military Trl, built 1979 | Same parcel layer |
| 20 warranty-deed sales Dec 2025 onward, $349,000 to $450,000, middle $412,000 | Same parcel layer (`SALE_DATE`, `PRICE`, instrument WD, over $100,000) |
| Association, insurance split, rules, leasing, amenities | Garden Lakes HOA documents John holds: declaration, rules, 2025 reserve study component list, 2025-26 budget, proposed 2026-27 budget |
| Publix, CVS, mall, park, roads | OpenStreetMap |
| Drive distances and times | OSRM routing, no traffic |
| City incorporated 1959 | Already published on the city page |
| John: PBC since June 2007, Garden Lakes since April 2009 | John |

## Kept off the page on purpose

- Dues, application fee and tenant deposit amounts (house rule).
- Reserve funding percentage, special-assessment recommendations, reserve balances,
  delinquencies, board names, conflict-of-interest forms, audit letters, the owner tracker
  (these feed the gated HOA breakdown).
- School names and assignments.

## MLS scope (probed 2026-12-15)

Community "Garden Lakes" and subdivision "Garden Lakes", both pinned to Palm Beach Gardens:
4 active and 31 sold rows together, every one ZIP 33418 on a numbered Lane street.

## Questions for John (each would improve the page; none is published until answered)

1. What made you choose Garden Lakes in 2009, and why have you stayed?
2. Where do you actually go in the neighborhood: a walking loop, the courts, a favorite spot by a lake?
3. How do you use your courtyard?
4. What has visibly improved since 2009 (roofs, paint, paving, playground, landscaping)?
5. How noticeable is I-95 noise, and in which parts of the community?
6. How long is purchase approval taking lately, and when does the welcome meeting happen?
7. How is parking in the evenings and in season, and where do guests go?
8. Anything that surprises new neighbors?
9. Do you want the HOA management company name and phone published?
10. Photos: a lake with the footbridge, a courtyard, the courts or playground, and a street view.
    None are in `Doyouneedphotos` yet.

## Please confirm as a resident

- The first-person line "Here is the part I think matters most" (insurance) was removed: it was
  drafted for you, not quoted from you.
- Which fee year is current, for the gated breakdown (2025-26 adopted, 2026-27 proposed).
- "No community pool" rests on the reserve study component list.
