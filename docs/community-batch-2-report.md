# Community batch 2: Boca Raton luxury communities (2026-12-12)

Branch `feat/community-batch-2`. Nothing is live until the branch is merged and Vercel deploys it.

All five pages moved from the generic template to `LocalGuideLanding` (`src/lib/localGuides/`).

## Why the old links went citywide

The generic template builds its hero and View All links from the parent city with a $600,000 minimum
(`community.listingsSearchUrl ?? searchUrl(city, { minPrice: 600000 })`). The Lotus MLS aliases from
commit `d297b80` were only used by the listings widget and saved-search button. The guide template
builds every link from the same locations as the widget, with no price floor. Other generic-template
pages still have the citywide links.

## Grades

Rubric: accuracy 20, IDX 20, placement 15, buyer utility 15, hero 10, SEO and linking 10, map and
tools 5, mobile and performance 5. None of the five reaches its brief target.

| Community | Before | After | Target | What holds it back |
|---|---|---|---|---|
| Lotus | 67 | 91 | 98+ | No floor-plan drawings or builder total area per model; model figures come from broker pages; recorded declaration not read; map has no streets or lake lots |
| Boca West | 36 | 87 | 95+ | Stock hero; village styles from the on-site brokerage; 6 villages without their own search |
| Broken Sound | 34 | 89 | 95+ | Stock hero; 5 villages without their own search; village settings read from the club map |
| Royal Palm | 38 | 88 | 97+ | Stock hero; canal depths, slip eligibility and club categories are not published; map is an outline only |
| Woodfield | 32 | 85 | 95+ | Stock hero; neighborhood counts and rules lean on a title company; 7 neighborhoods without their own search |

Performance was not measured (no Lighthouse run).

## Listing scopes (active and recently sold use the same list)

| Community | Scope | Check on 2026-12-12 |
|---|---|---|
| Lotus | community `Lotus`; subdivision `Lotus` plus the Bridges Mizner plat spellings | 10 active, 126 sold, all original Lotus |
| Boca West | community `Boca West`, `Boca West Country Club`; subdivision `Boca West` plus 8 village names | 22 of 22 matched active returned; 284 of 347 matched sold (the rest older than the returned window) |
| Broken Sound | community `Broken Sound`, `Broken Sound Country Club`; subdivision names listed in `brokenSound.ts` | 19 of 19 active, 188 of 188 sold |
| Royal Palm | community and subdivision spellings of the one plat | 27 of 27 active, 85 of 85 sold in the returned window |
| Woodfield | community `Woodfield Country Club`, `Woodfield`; neighborhood plat names | 23 of 23 active, 90 of 90 sold; none on a Hunt Club or Carriage Homes parcel |

All are pinned to Boca Raton. Comparison listings were pulled by ZIP code, so a home entered with the wrong ZIP would not show as missed.

## Directories and maps

- Broken Sound: 28 villages, 23 with a search. Boca West: 38, 32 with a search. Woodfield: 20, 13 with a search.
- Maps are approximate outlines from county parcels, with village points (Broken Sound, Boca West,
  Woodfield), gate and clubhouse (Lotus, Broken Sound, Woodfield) or the golf course (Royal Palm).

## Photo provenance

| Page | Hero | Source |
|---|---|---|
| Lotus | `lotus-resort-pool.jpg` | John Oliver (`public/images/lotus/SOURCES.md`); three 2022 photos added |
| Boca West | `golf-course-oaks-stock.jpg` | Unsplash, Tom Schaeffer (folder `SOURCES.md`), labelled not Boca West |
| Broken Sound | `golf-flag-pond-stock.jpg` | Unsplash, Brandon Williams, labelled |
| Royal Palm | `florida-canal-neighborhood-aerial.webp` | Unsplash, Matt Paul, https://unsplash.com/photos/ZqXI8foTBu8 (Indian Rocks Beach), labelled |
| Woodfield | `stock-golf-fairway-sunset.jpg` | Unsplash, Derick McKinney, id `dlzCGn5LndM`, labelled |

The four stock files were already in the repository. No new downloads.

**Photos still needed:** Boca West clubhouse, courses and a village streetscape; Broken Sound
clubhouse and both courses; a Royal Palm waterfront home, the marina and a street; a Woodfield
entrance, clubhouse and fairway; a Lotus model exterior and lakefront.

## Facts and sources

Each page's research file is in `docs/batch-2/`, with URLs, access date (2026-12-12) and conflicts.

Membership: Boca West, Broken Sound and Woodfield require membership of buyers; Royal Palm is by
invitation and separate from the home; Lotus has none. No fee figures are printed.

Corrections made elsewhere: Lotus Palm no longer described as under construction; Broken Sound
membership cites the club rules; Royal Palm "a third on the Intracoastal" removed (county maps show
far fewer direct lots); Boca West "55 villages" is now 38 named villages and 56 associations;
Woodfield golf credits Joe Lee's original design.

## Testing

| Check | Result |
|---|---|
| TypeScript | Clean apart from two `RouteContext` errors in untouched API routes (generated types) |
| ESLint, changed files | Clean |
| `npm test` | 637 of 639. The two failures are in files this branch does not change (Panther National inquiry types; article extractor on CRLF checkouts) |
| `npm run build`, `audit:links`, `audit:listings` | Pass |
| Browser, local production build | Live listings and sold rows on the pages, village filter, maps, phone width without sideways scroll |
| Inquiry form | Payload checked with sending intercepted in the page. No lead was submitted |
| Follow Up Boss | No API route changed. Live delivery not tested |
| Ylopo | The Royal Palm View All link opened the same 28 homes with Save this Search. Registration was not exercised |

## Open items

- Phrase-level checks for John: Lotus page shows features of 8804 Skyward (under contract) with a
  link to its listing page, without price or contract detail.
- Waterfront and golf-front search links were not added: the MLS filters were not verified.
- Boca West village notes rely on a brokerage site (bocawest.com).
- Lotus Palm and Lotus Edge pages: roadmap only, not built.
