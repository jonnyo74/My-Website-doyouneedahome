# Historic West Palm Beach hub: build report (2026-12-12)

Branch `feat/historic-wpb-hub`, cut from `origin/main` at `915c8cd`. The research, playbook, CLAUDE.md standard and tracker are on `docs/historic-wpb-research`, committed separately.

## What was built

- `/communities/historic-west-palm-beach`. Sections in order: hero, H1 and introduction, quick facts, jump links, live listings, district map, the 15 residential district cards, comparison table, timeline, Mizner and the architects, illustrated style guide (12 styles), materials glossary, people, homes of distinction, buying, designation, insurance/flood/inspection, renovation, location, recently sold, selling, schools links, FAQs, related reading with one CondoWPB link, inquiry form, authors, sources and disclaimer. Then & Now is built but stays hidden until a cleared pair exists.
- `/api/historic-wpb-listings`: active houses and recent sales whose MLS map position falls inside a City district polygon. See `map-data.md`.
- A Leaflet map of the City's 19 districts and 47 individual sites, colored by National Register status, with a jump list for each district.
- Structured data: BreadcrumbList, WebPage and FAQPage. Plus a canonical URL, Open Graph image, a `communities.ts` entry (so it routes and reaches the sitemap) and a link from the West Palm Beach city page.

## Tests actually run

| Check | Result |
|---|---|
| `node --test src/lib/historicWpb.test.ts` (13 tests: boundaries, polygon matching, listing and sale filters, price bands, survey data, citations, copy rules, metadata, internal links) | 13 pass |
| `npm test` (full suite, 626 tests) | 624 pass, 2 fail. Both failures (content-integrity "extractor finds article bodies" and Panther National "three inquiry topics") fail the same way on untouched `origin/main` in a clean worktree. |
| `npx tsc --noEmit` | Clean apart from the generated `RouteContext` types, which a build creates |
| ESLint on the new files | Clean |
| `next build` | Succeeds; 398 pages |
| Live API read (production build, port 3415, Follow Up Boss key removed) | 200; 80 active houses in 14 districts, 12 sales; cache header correct |
| Known properties | 700 Upland Road and 720 Park Place both matched Flamingo Park (HD-12) |
| ZIP coverage sweep: 33403, 33404, 33406, 33409 | No active house inside any district |
| Source links (42) | All return 200 or 202. The eCFR link sends scripts to a bot check but opens in a browser. |
| Browser: desktop | Section order, filters (district, price, pool), Show all, map polygons, district jump list and popups checked |
| Browser: mobile (375 px) | No horizontal overflow. Listings moved up about 300 px after compacting the hero facts and jump links. |

Not run:

- A live inquiry form submission. The form is the shared `ClubInquiry` component, already verified live on the club pages, and no new Follow Up Boss test lead was created.
- A Search Console keyword check.

## QA score: 90 / 100 (target 95)

The category weights below are this report's own. They follow the brief's priorities: accuracy first, then IDX and conversion.

| Area | Points | Score | Notes |
|---|---|---|---|
| Historical accuracy and attribution | 20 | 20 | Every claim is cited. There are no Mizner attributions, and the uncertain items from the research files (Fatio–Norton, Gwen Cherry, first-designated) are left out. Tests enforce the copy rules. |
| Sourcing and citations | 10 | 10 | 42 sources, each cited at least once; all links answer |
| IDX scope and conversion | 20 | 19 | Polygon matching with no substitution, a real empty state, alerts, Ylopo detail pages and inquiry types kept. −1: no live form test this round. |
| Map and geographic data | 10 | 10 | City GIS boundaries, documented refresh steps, coverage sweep |
| Structure, SEO and links | 15 | 14 | Required order, schema, canonical, OG, sitemap, internal links checked by test. −1: keywords not checked against Search Console. |
| Photography | 10 | 5 | No owned photo inside any district (GPS scan of 6,728 files). The hero is a labeled Unsplash photo from St. Petersburg. Then & Now is hidden. |
| Accessibility and mobile | 10 | 9 | Labeled regions, keyboard-usable map controls, live status text, no overflow. −1: the listings still sit about one and a half screens down on a phone because of the required intro order. |
| Documentation and tracking | 5 | 3 | Map data, roadmap and tracker are done. −2: the neighborhood pages can't reuse the El Cid framework until Batch 1 merges. |

The gap to 95 is photography. Five of the missing points need John's own street photos and cleared archival images; neither can be supplied from here. The shot list is in `public/images/historic-west-palm-beach/SOURCES.md`.

## Open items

1. **Photos:** the shot list in `public/images/historic-west-palm-beach/SOURCES.md`. A district photo replaces the illustrative hero.
2. **Then & Now:** needs written permission for archival images (Historical Society, Preservation Foundation or Florida Memory).
3. **El Cid:** this branch links to the current `/communities/el-cid` and does not touch it. Neighborhood batches wait for the Batch 1 El Cid layout to merge.
4. **Neighborhood batches:** `roadmap.md`.
