# Estate and acreage communities, phase one: design

Date: 2026-12-15. Branch `feat/estate-acreage-phase1`, worktree `C:\Users\johno\dev\estates`.
Owner: John Oliver. Approved approach: option 1 (shared fact table rendered through the
existing community guide template).

## Intent

Buyers looking for space in Palm Beach County search in two very different ways: by
lifestyle ("gated one-acre lots", "horse property", "no HOA land") and by name
("Steeplechase homes for sale", "Jupiter Farms vs Palm Beach Country Estates"). The site
has nothing for either today apart from the Loxahatchee area page and its ten blog
articles. Phase one builds an estate and acreage section that answers both searches with
verified, parcel-level facts, puts active listings first, and turns visits into tagged
CRM leads the way the country club hub does.

## Scope

### Ten flagship community pages (`/communities/<slug>`)

| Batch | Community | Proposed slug |
|---|---|---|
| 1 | Steeplechase | `steeplechase` |
| 1 | Horseshoe Acres | `horseshoe-acres` |
| 1 | Bay Hill Estates (original) | `bay-hill-estates` |
| 1 | The Preserve at Bay Hill Estates | `preserve-at-bay-hill-estates` |
| 1 | Rustic Lakes | `rustic-lakes` |
| 2 | Caloosa | `caloosa` |
| 2 | Palm Beach Country Estates | `palm-beach-country-estates` |
| 2 | Jupiter Farms | `jupiter-farms` |
| 2 | The Acreage | `the-acreage` |
| 2 | Town of Loxahatchee Groves | `loxahatchee-groves` |

Each name, boundary and slug is confirmed against county plats before any copy is
written. A slug changes only if the county record says the place is called something else.

### The hub: `/palm-beach-county-estates-and-acreage`

- Six lifestyle categories, used as filters: rural and flexible acreage; luxury gated
  estate communities; equestrian properties; large-lot golf communities; established
  residential acreage; vacant land and custom home opportunities. A community can carry
  several. Each assignment has to be supported by a verified fact (for example,
  "equestrian" requires zoning or recorded restrictions that allow horses).
- A comparison table that can be sorted and filtered on: gated or not; mandatory or
  voluntary association; golf membership requirement; equestrian use; custom estate
  construction; typical lot size; public water availability; community amenities;
  active listings; recent sales.
- A "send me listings" form with community and lifestyle checkboxes. It tags the lead in
  Follow Up Boss with the existing `Channel:` / `Community:` / `Intent:` scheme.
- Cross-links to the country club hub, PGA National, Ibis, BallenIsles, Avenir, Old Palm
  and the Loxahatchee area page where they are genuinely relevant.

### Nine comparison pages (under the hub)

Head-to-head, at `/palm-beach-county-estates-and-acreage/<a>-vs-<b>`:

1. Steeplechase vs Bay Hill Estates (batch 1)
2. Steeplechase vs Horseshoe Acres (batch 1)
3. Bay Hill Estates vs The Preserve at Bay Hill Estates (batch 1)
4. Steeplechase vs Palm Beach Country Estates (batch 2)
5. Bay Hill Estates vs Caloosa (batch 2)
6. Caloosa vs Palm Beach Country Estates (batch 2)
7. Jupiter Farms vs Palm Beach Country Estates (batch 2)

Themes, at the same level:

8. Gated vs non-gated acreage (batch 2, once both kinds have pages)
9. Luxury estate communities without mandatory golf membership (batch 1, extended in batch 2)

Each comparison must carry content a reader cannot get from the two community pages
side by side: what the differences mean for a buyer (cost of ownership drivers, what you
can build, horses, utilities, drive times), drawn from the same fact records.

### Changes to existing pages

- `/communities/loxahatchee` stays the area page (ZIP 33470, "three different things").
  It gains links down to The Acreage and Loxahatchee Groves. Its own copy is checked for
  any claim the new pages contradict (for example "1.25-acre-and-up parcels") and fixed
  if the county record disagrees.
- Palm Beach Gardens and Jupiter city pages list the new communities; Ibis, BallenIsles,
  Avenir and PGA National pages get a cross-link only where the relationship is real
  (adjacent, shared course or road).
- The redirect `/new-communities/jupiter-farms-real-estate` → `/communities/jupiter`
  (next.config.ts) is repointed to `/communities/jupiter-farms`.
- The Loxahatchee blog articles link to the two new west-county pages where they mention
  them. No article is rewritten.
- Communities index, sitemap and homepage sections include the hub.

## Goals

- Ten pages, one hub and nine comparisons, each fact traceable to a source.
- Bay Hill Estates and The Preserve are never mixed: separate pages, maps, association
  facts and listing scopes.
- Active listings scoped to the exact community on every page, directly under the hero.
- Leads from the hub and pages arrive in Follow Up Boss with the community and lifestyle
  tagged.

## Non-goals

- Wellington, Westlake, Martin County and anything outside north and west-central Palm
  Beach County. Those are a later phase.
- Rewriting the Loxahatchee blog articles or the country club pages.
- Market statistics: no medians, price-per-acre figures, sale counts or sales tables.

## Anti-goals (fail even if it technically works)

- A fact that differs between a page, the hub table and a comparison.
- A listings box that shows Ibis homes on the Bay Hill page, or Bay Hill homes on The
  Preserve's page.
- Copy that advertises research gaps ("unconfirmed", "we could not verify").
- Links that send buyers to a competing brokerage, builder or club site.
- Comparison pages that are two community summaries pasted together.

## Constraints (house rules that apply)

- **Listings first** (`docs/community-page-standard.md`): active listings directly after
  the hero; the guard test `scripts/listing-placement.test.mjs` and
  `npm run audit:listings` must pass.
- **Sold homes**: shown only through the existing sold widget
  (`components/clubCommunity/SoldListings.tsx`, newest first, sold price). No recorded
  sales tables, medians or counts. The hub's "recent sales" column links to each page's
  sold widget rather than printing numbers.
- **Fees**: no HOA, dues, initiation or assessment dollar figures in page copy. Explain
  the structure (mandatory or voluntary, what it covers, who approves building plans) and
  send fee questions to the form. John confirmed this on 2026-12-15 ("no figures").
- **No "unconfirmed" wording**: drop an unverified claim, or phrase it as what a buyer
  should ask. Open research goes in `docs/estates-acreage-research.md`.
- **No competitor links**: outside links through `components/ExtLink.tsx` and
  `src/lib/outbound.ts`. Government, owners' associations, parks and utilities stay
  linked.
- **Schools**: the links-only Schools & Education block. No school names, ratings or
  "zoned to" copy. Communities without a parent city need an entry in `src/lib/schools.ts`.
  The private-school directory may be linked.
- **Verify before writing** (`city_pass_one_shot`): research, verify, write, build, one
  PR per batch, live check. No post-launch fix cycle.
- **Photos**: check `Website Folders\Doyouneedphotos\<community>` first (only a
  Loxahatchee folder exists today). Otherwise county aerials, as on the Jupiter Country
  Club and Trump National pages, or captioned stock that says where it is not. Nothing
  presented as a place it isn't. No club or gate-house photos taken inside private
  property.
- **Git**: this worktree only. Stage by path. No pushes to main; John merges from a
  compare link (`gh` is not signed in).
- **Next.js**: read `node_modules/next/dist/docs/` before writing route code (AGENTS.md).

## Approaches considered

1. **Shared fact table plus the existing guide template (chosen).** One typed record per
   community feeds the page's at-a-glance panel, the hub table and every comparison. Pages
   render through `LocalGuideLanding`, whose type comment already names "an estate
   community" as a use. Trade-off: the pages share a skeleton. Chosen because a fact can
   only be stated once, which is the failure `communities.ts` keeps showing.
2. **Ten independent guide pages plus a separate hub dataset.** Fastest to start, but every
   fact lives in two or three places and they drift.
3. **Bespoke club-style pages.** Richest, but about a day of research each, and the hub
   would still need a shared table.

## Design

### Data

(See also "Open questions for John" for the answered rulings on club rows, CRM tags and
land listings.)

- `src/lib/estates/facts.ts`: one `EstateCommunity` record per community. Fields cover
  identity (name, aliases, plats, jurisdiction, mailing city and ZIP), the ten comparison
  attributes, lifestyle categories, home and parcel counts, lot-size distribution
  (typical and exceptional), utilities (water, sewer, drainage district), access roads,
  association(s) with legal name and type, architectural review, golf relationship,
  equestrian rules and amenities.
- Every field value carries a `source` id and an `asOf` date. A value with no source does
  not render.
- `src/lib/estates/sources.ts`: the source register (county parcel and plat layers,
  Sunbiz filings, recorded declarations, municipal and county code, utility service maps,
  association sites).
- `scripts/build-estates-data.mjs`: pulls parcel counts, lot sizes, year built and
  jurisdiction from the county open-data ArcGIS copy
  (`services1.arcgis.com/ZWOoUZbtaYePLlPw`: Parcels_and_Property_Details_WebMercator,
  Plats, PBC_Municipal_Boundaries). It writes `estatesData.generated.json`, which
  `facts.ts` reads. Jurisdiction is checked against the boundary layer, not the parcel's
  mailing-city field.
- Plat boundaries become the map polygons (`GuideMapData`).

### Listings

- One scope per community in `src/lib/estates/scopes.ts`, built from the MLS subdivision
  names that match the county plats, checked with the Ylopo autocomplete. The known trap:
  Ylopo's "Pineapple Park / Ibis" also returns Bay Hill Estates and Rustic Lakes
  (`ibisScope.ts`), so those scopes must exclude each other and Ibis.
- Each scope is tested to return only homes inside its plats. Where a feed is empty, the
  page shows the existing listing-alert request (`NeighborhoodListings`).
- The hub's active-listings column comes from the same scopes. Exact mechanism is left to
  the builder (live count from the feed, or a link with no count if a count is not
  reliable).

### Pages

- Each flagship is a `LocalGuide` (`src/lib/localGuides/<name>.ts`) with its own
  sections, map and photos. Its quick facts and comparison rows come from `facts.ts`, not
  hand-typed text.
- Section topics follow John's brief (pasted 2026-12-15; the research lists are
  reproduced in "Research list from the brief" below). A topic with nothing verified is
  left off rather than padded.
- Page length follows the club-page pattern: an at-a-glance strip and reference material
  in tap-to-open panels.
- Bay Hill Estates covers the PGA National relationship (the course and its operator, as
  sourced) and links to the PGA National hub without repeating it.

### Hub and comparisons

- New route `src/app/palm-beach-county-estates-and-acreage/page.tsx`, plus
  `[comparison]/page.tsx` for the nine comparison pages, statically generated from a list
  in `src/lib/estates/comparisons.ts`.
- The comparison table is a client component reading `facts.ts`.
- Each comparison has a written narrative (decision-oriented, sourced) plus a generated
  side-by-side table.
- Lead form reuses the country club hub's inquiry plumbing (`clubInquiry.ts`,
  `clubInterests.ts`) with an estates interest list and stable tag names.

### Tests

- `src/lib/estates/facts.test.ts`: every rendered value has a source and date; categories
  are backed by facts; no `$` in copy; no banned phrases (unconfirmed, could not verify,
  school names, "zoned to").
- Scope tests that pin the Bay Hill / Preserve / Rustic Lakes / Ibis separation.
- Existing guards: listing placement, schools section, outbound links, content integrity.

### Delivery

- Batch 1: hub (showing the batch 1 communities, with the Loxahatchee area page as the
  rural entry), five Northlake flagships, comparisons 1–3 and theme 9. One PR. Verified
  live before batch 2 starts.
- Batch 2: the other five flagships, comparisons 4–8, theme 9 extended, existing-page
  link updates and the Jupiter Farms redirect. One PR. Verified live.
- Lead form: tested locally without the CRM key. A live CRM submission only with John's
  go-ahead.
- Research notes, sources and anything not verified go to
  `docs/estates-acreage-research.md`, and are reported to John.

## Research list from the brief

John's brief (2026-12-15) asks for each community to be researched independently, with
its classification, boundaries, lot sizes and association structure verified.

**Steeplechase** (flagship luxury estate page): development history; original developers
and platting; number of homes and parcels; typical and exceptional lot sizes; guard-gated
access; architectural diversity; custom estate construction; renovations and replacement
construction; HOA structure and current verified obligations; architectural review
requirements; amenities; golf membership requirement or its absence; Northlake Boulevard
access; proximity to downtown Palm Beach Gardens; nearby private schools (link to the
private-school directory only, per the schools rule); utilities and infrastructure;
resale and redevelopment considerations; active listings and recent sales.

**Bay Hill Estates** (flagship large-lot golf estate page): history and development
phases; original Bay Hill Estates; The Preserve at Bay Hill Estates; differences between
the two; PGA National relationship; golf course ownership and operation; membership
options and obligations; golf course frontage; typical lot sizes by section; HOA
structures (no fee figures); security and gate access; amenities by section; municipal
jurisdiction and mailing address; utilities and infrastructure; Northlake Boulevard
access; nearby development including Avenir; custom construction and resale
considerations. Original Bay Hill Estates and The Preserve must be distinguished in
content, maps, association information and listing filters.

**Horseshoe Acres**: its position as an established acreage community within the Palm
Beach Gardens market; history; equestrian use; property sizes; gates; association
restrictions; utilities; redevelopment; location.

**Rustic Lakes, Caloosa, Palm Beach Country Estates, Jupiter Farms, The Acreage,
Loxahatchee Groves**: the brief gives no separate list; use the same field set as
Steeplechase and Horseshoe Acres, adapted to each (for example, drainage district and
road maintenance in The Acreage, town government and code in Loxahatchee Groves).

## Calls made by the designer (check these)

- **Boundaries of the non-platted places.** Loxahatchee Groves is its town limits
  (county municipal boundary layer). The Acreage is the Indian Trail Improvement District
  residential area, excluding anything inside the Town of Loxahatchee Groves and the City
  of Westlake. Jupiter Farms has no legal boundary: use the county's own definition if a
  county plan or overlay names one; otherwise the commonly used roads-and-river edges,
  stated on the page as an approximate area. Palm Beach Country Estates and Caloosa are
  checked against plats first; if either is not a single plat, the same rule applies.
- **Listing exactness.** Scoped feeds remain a hard rule (page standard). Name scopes are
  used where the MLS names match the area cleanly. Where a name scope leaks homes from
  outside the boundary, the builder generalizes the existing position-matching used by
  the historic WPB guides (`/api/historic-wpb-listings`) to these boundaries, rather than
  accepting a loose feed.
- **The Loxahatchee area page vs The Acreage page.** `/communities/loxahatchee` is
  retargeted to its real search demand ("Loxahatchee, FL", which county, the 33470 naming
  question); its "Palm Beach County Acreage & Land" meta title moves to the hub/The
  Acreage so the pages do not compete.

## Open questions for John

None open. Answered (John, 2026-12-15):

2. **Existing club communities in the hub: only large-lot clubs.** Existing club pages
   whose large lots are verified from county parcel data (candidates: Old Palm, The Bear's
   Club, others as the data shows) get hub rows and can join the large-lot golf category
   and theme 9. Their facts are read from `src/lib/countryClubs.ts` (and the club's own
   data files), never retyped into `facts.ts`; `facts.ts` holds only the estate-specific
   fields (lot-size distribution, water, equestrian) for them. All other clubs stay on the
   country club hub, which theme 9 links to.
3. **CRM tagging: mirror the country club hub.** The estates form behaves like the club
   hub form does in production (the builder reads the current code and the 2026-12-04
   live test notes in memory: CALL NOW task, same automation enrolment). Added on top:
   one `Community: <name>` tag per ticked community and one `Lifestyle: <category>` tag
   per ticked category. No new automation. Tag names are fixed before launch and listed
   in `docs/estates-acreage-research.md`.
4. **Land listings: yes, a second widget.** Each page keeps the homes widget directly
   under the hero and adds a separate "Land & homesites" widget lower down (scoped the
   same way). The hub shows homes and land counts separately. The sold widget stays
   homes-only unless land is requested later.

1. HOA fees (John, 2026-12-15): "no figures". The club-page rule applies to these
   associations: no HOA, assessment or dues dollar amounts in copy. Pages describe the
   structure and obligations and send fee questions to the form.

## Left to the builder

Section order per page; the exact hub UI; how the active-listings column is produced; map
styling; which county aerial or stock photo is used where no owned photo exists; how
comparisons are phrased, within the rules above.
