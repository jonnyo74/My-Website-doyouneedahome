# Jupiter Country Club page: implementation notes

Page: `/communities/jupiter-country-club`. Rebuilt December 4, 2026.

## Refreshing

- Map and county figures: `node scripts/build-jupiter-country-club-data.mjs [pao-cache.json]`
- Market table: `node scripts/build-jupiter-country-club-market.mjs` (the table is a dated snapshot, not live)
- Renovation status, membership table and drive distances: edit `src/lib/jupiterCountryClub.ts`, and change `REVIEWED` only after re-checking.

## Verified sources (read December 4, 2026)

The full list, with what each was used for, is `SOURCES` in `src/lib/jupiterCountryClub.ts` and prints on the page. In short: Invited's club pages (membership, golf, course, dining, racquets, fitness, swimming); Pizá Golf (June 30, 2026) and The Golf Wire (May 5, 2026); Toll Brothers brochure (2006), release (2010) and feature sheets (2014); Palm Beach County parcel, appraiser, water and road data and the 2026 aerial; OpenStreetMap/OSRM for distances; the MLS feed behind search.doyouneedahome.com; John Oliver's confirmation that membership is required.

## Still to research

- Current initiation, dues and club charges (kept off the page by policy even once known, unless entered in `clubFees.ts`).
- Minimum membership level by address, golf waitlist, transfer and refund terms, approval timing.
- Which holes and practice areas are open; temporary arrangements; second-phase closure dates.
- Association and condominium documents: fees, coverage, pets, leasing, golf carts, approval.
- Total acreage; the Toll-to-ClubCorp sale date.
- Builder floor plans, golf villa streets, and whether "Heritage" or "Signature" were ever official collection names.
- Current clubhouse and fitness improvement scope.

## Photography needed

The hero and share image are Palm Beach County 2026 aerials of the community (`scripts/build-jupiter-country-club-aerial.mjs`). There is still no ground photograph in the repo or in the local photo folders that carry GPS data (cloud-only files were not scanned). No other club's photos or stock were substituted, so there is no gallery. Wanted, with permission where on club property:

1. Hero: gatehouse or clubhouse from the course, landscape, 2400 px wide or more.
2. Entrance and streets: Cortona Boulevard gate, one cul-de-sac, Tresana Boulevard.
3. Golf: two or three reopened holes, practice ground.
4. Clubhouse and dining: Grand Clubhouse exterior, Sway, Cay.
5. Sports and recreation: pools, Har-Tru and pickleball courts, fitness center.
6. Architecture: one carriage home, one golf villa, two single-family exteriors.
7. Lakes, landscaping and views.
