# Estates & Acreage, Batch 1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship the estates & acreage hub, five Northlake flagship pages (Steeplechase, Horseshoe Acres, Bay Hill Estates, The Preserve at Bay Hill Estates, Rustic Lakes), comparisons 1–3 and theme 9, as one PR.

**Architecture:** One typed, sourced fact record per community (`src/lib/estates/facts.ts`, fed partly by a county-parcel build script) drives each page's quick facts, the hub's comparison table and every comparison. Flagship pages are `LocalGuide` records rendered by the existing `LocalGuideLanding` (extended with a second, land-only listings widget). The hub and comparisons are new App Router routes reading the same facts.

**Tech Stack:** Next.js (this repo's version: read `node_modules/next/dist/docs/` before route work), TypeScript, Tailwind, `node --test` on `.ts` files, Ylopo feed via `AbacoaScope`, county open-data ArcGIS.

**Spec:** `docs/superpowers/specs/2026-12-15-estate-acreage-phase1-design.md`

**Worktree:** `C:\Users\johno\dev\estates`, branch `feat/estate-acreage-phase1`. Never work in the shared OneDrive checkout. Stage by path only.

## Global Constraints

- Active homes widget directly after the hero, `id="listings"`; Recently Sold lower; `scripts/listing-placement.test.mjs` must pass.
- Sold homes only through `CommunitySoldSection` (newest first, sold price). No medians, sale counts or sales tables anywhere.
- No HOA, dues, assessment or initiation dollar figures in copy (John, 2026-12-15: "no figures"). No `$` in estate copy.
- No "unconfirmed", "could not verify", "we found no" or similar wording. Unverified → drop it or phrase it as a buyer question.
- No links to clubs, brokerages or builders; outside links through `components/ExtLink.tsx`; new competitor domains go in `src/lib/outbound.ts`.
- No school names, ratings, "zoned to" or "good schools" copy; schools block is links-only; private-school directory link allowed.
- Every rendered fact has a source id and an `asOf` date (YYYY-MM-DD). A fact with no source does not render.
- Lifestyle categories: `rural-acreage`, `gated-estate`, `equestrian`, `large-lot-golf`, `established-acreage`, `land-custom`, labelled exactly: "Rural and flexible acreage", "Luxury gated estate communities", "Equestrian properties", "Large-lot golf communities", "Established residential acreage", "Vacant land and custom home opportunities".
- Hub path `/palm-beach-county-estates-and-acreage`; lead page name `Palm Beach County Estates & Acreage`.
- CRM: hub form behaves like the country club hub form (`ClubShortlistInquiry` → `ClubInquiry` → `ContactForm`), plus `Community: <name>` per ticked community and `Lifestyle: <label>` per ticked category. No new automation. No live CRM submission without John's go-ahead.
- Bay Hill Estates and The Preserve never share a scope, map, association fact or listing.
- Photos: `Website Folders\Doyouneedphotos\<community>` first; else a Palm Beach County aerial (method as `public/images/harbour-isles/`, credit "Aerial: Palm Beach County, <year>"); nothing captioned as a place it isn't.
- Verify before writing: research → verify → write → build → one PR → live check.

## Review Focus

1. A community with no active homes or no land listings: the page shows the listing-alert empty state, never a blank box. (Test in Task 4.)
2. A listing whose MLS name matches but whose map position falls just outside the plat (Bay Hill/Preserve/Ibis/Rustic Lakes are neighbours): hidden by `within`. (Test in Task 3.)
3. A fact with no source: the page omits it and the hub cell shows an "Ask us" link, not a blank, "unknown" or "unconfirmed". (Test in Task 2 and Task 8.)
4. A tampered form post (unknown community slug, unknown lifestyle, HTML in the value): produces no tag. (Test in Task 9.)
5. Hub filters that match nothing (e.g. equestrian + large-lot golf): the table shows a "No community matches all of these" line with a reset button, and the table scrolls sideways at 375 px. (Test in Task 8.)

---

### Task 1: Research file and county data build

**Files:**
- Create: `docs/estates-acreage-research.md`
- Create: `scripts/build-estates-data.mjs`
- Create: `src/lib/estates/estatesData.generated.json`
- Create: `src/lib/estates/geometry/<slug>.ts` (one per batch-1 community; plus `ibis` comparison ring only if Task 3 needs it)
- Test: `src/lib/estates/data.test.ts`

**Interfaces:**
- Produces: `estatesData.generated.json` shaped as `Record<slug, { plats: { name: string; book: string; page: string }[]; parcels: number; homes: number; vacant: number; acres: { min: number; p25: number; median: number; p75: number; max: number }; yearBuilt: { min: number; max: number }; jurisdiction: string; asOf: string }>` (median of lot acreage is a lot-size statistic, not a sale statistic, and is allowed).
- Produces: `export const <SLUG>_BOUNDARY: [number, number][][]` in each geometry file (outer rings, [lng, lat]).

- [ ] **Step 1: Write the research file skeleton.** One heading per community with the brief's field list copied from the spec's "Research list from the brief". Each finding gets: claim, source URL or layer + query, date checked. A "Not on the page" list per community for anything unverified.
- [ ] **Step 2: Identify plats.** Query the county Plats layer (`services1.arcgis.com/ZWOoUZbtaYePLlPw`) for names LIKE `%STEEPLECHASE%`, `%HORSESHOE ACRES%`, `%BAY HILL%`/`%BAYHILL%`, `%PRESERVE%BAY%HILL%`, `%RUSTIC LAKES%`. Record every plat name, book/page, and which community it belongs to in the research file. Separate original Bay Hill Estates plats from Preserve plats explicitly.
- [ ] **Step 3: Write the failing test** `data.test.ts`: for each of the five slugs, `parcels > 0`, `homes + vacant <= parcels`, `acres.min <= acres.median <= acres.max`, `asOf` matches `/^\d{4}-\d{2}-\d{2}$/`, `jurisdiction` is one of `'Palm Beach Gardens' | 'Unincorporated Palm Beach County' | 'West Palm Beach'`; and no parcel id appears in both `bay-hill-estates` and `preserve-at-bay-hill-estates` (the script writes `parcelIds` to a sidecar the test reads, or the JSON carries a `parcelIdsHash` per slug plus an `overlap` count that must be 0).
- [ ] **Step 4: Run** `node --test src/lib/estates/data.test.ts`. Expected: FAIL (file missing).
- [ ] **Step 5: Implement `scripts/build-estates-data.mjs`.** Selects parcels by plat name (Step 2 list), reads acreage, land use (vacant vs improved), year built; derives jurisdiction by point-in-polygon against `PBC_Municipal_Boundaries`, never the parcel's mailing-city field; dissolves plat polygons into the geometry files. Re-runnable; prints counts.
- [ ] **Step 6: Run the script, then the test.** `node scripts/build-estates-data.mjs` then `node --test src/lib/estates/data.test.ts`. Expected: PASS. Paste the printed counts into the research file.
- [ ] **Step 7: Primary-source research per community** (history, developer, gates, association legal name and type via Sunbiz and recorded declaration, architectural review, golf course ownership/operator for Bay Hill, utilities provider by service-area map, Northlake access, drive time to downtown Palm Beach Gardens via a stated method). Record in the research file. Anything without a primary source goes on "Not on the page".
- [ ] **Step 8: Photo check.** List `Doyouneedphotos` folders for the five; if none, export one county aerial per community into `public/images/<slug>/<slug>-aerial.jpg` (≤ 2000 px wide) and add a `public/images/<slug>/SOURCES.md`.
- [ ] **Step 9: Commit** `docs/estates-acreage-research.md scripts/build-estates-data.mjs src/lib/estates/ public/images/<five slugs>/` — "Estates batch 1: county data and research".

### Task 2: Fact table and source register

**Files:**
- Create: `src/lib/estates/sources.ts`, `src/lib/estates/facts.ts`, `src/lib/estates/hub.ts`
- Test: `src/lib/estates/facts.test.ts`
- Modify: `package.json` (add new test files to `test`)

**Interfaces:**
- Consumes: `estatesData.generated.json` (Task 1).
- Produces (`hub.ts`): `HUB_PATH = '/palm-beach-county-estates-and-acreage'`, `HUB_LEAD_NAME = 'Palm Beach County Estates & Acreage'`, `type Lifestyle` (six keys above), `LIFESTYLES: { key: Lifestyle; label: string; blurb: string }[]`.
- Produces (`sources.ts`): `type SourceId = string`, `SOURCES: Record<SourceId, { label: string; url: string }>`.
- Produces (`facts.ts`):
  ```ts
  export interface Sourced<T> { value: T; source: SourceId; asOf: string }
  export interface EstateCommunity {
    slug: string; name: string; kind: 'flagship' | 'club'; batch: 1 | 2
    href: string                         // '/communities/<slug>'
    jurisdiction: Sourced<string>; mailingCity: string; zip: string
    lifestyles: { key: Lifestyle; because: keyof EstateFacts }[]
    facts: EstateFacts
  }
  export interface EstateFacts {
    gate?: Sourced<'guard' | 'gate' | 'none'>
    association?: Sourced<{ type: 'mandatory' | 'voluntary' | 'none'; legalName?: string }>
    golf?: Sourced<{ requirement: 'required' | 'optional' | 'none'; course?: string }>
    equestrian?: Sourced<'allowed' | 'restricted' | 'not-allowed'>
    customBuild?: Sourced<boolean>
    lots?: Sourced<{ typicalAcres: [number, number]; minAcres: number; maxAcres: number; homes: number; vacant: number }>
    water?: Sourced<'public' | 'well' | 'mixed'>
    sewer?: Sourced<'public' | 'septic' | 'mixed'>
    amenities?: Sourced<string[]>
    access?: Sourced<string>
  }
  export const ESTATES: EstateCommunity[]
  export function getEstate(slug: string): EstateCommunity | undefined
  export function renderable<K extends keyof EstateFacts>(c: EstateCommunity, k: K): NonNullable<EstateFacts[K]> | undefined  // undefined when the source id is unknown
  ```
- Club rows (`kind: 'club'`): only clubs whose lot sizes Task 1's script verifies as large-lot (threshold: typical lot ≥ 0.5 acre). Their `association` and `golf` are derived from `CLUBS` in `src/lib/countryClubs.ts` via `export function clubRow(slug: string, extra: Pick<EstateFacts, 'lots' | 'water' | 'equestrian'>): EstateCommunity` (in `facts.ts`; `href` is the club's existing `/communities/<slug>`), never retyped; `facts.ts` adds only `lots`, `water`, `equestrian`.

- [ ] **Step 1: Write the failing tests** in `facts.test.ts`:
  - `every rendered fact cites a known source and a date` — for every community and every present fact, `SOURCES[f.source]` exists and `asOf` matches the date pattern.
  - `every lifestyle is backed by a present fact` — for each `lifestyles` entry, `c.facts[because]` is defined.
  - `equestrian category requires equestrian allowed or restricted` and `large-lot-golf requires a golf fact and typical lot ≥ 0.5 acre`.
  - `lot facts match the county build` — `facts.lots.value.homes` and `.vacant` equal `estatesData.generated.json`.
  - `club rows read membership from countryClubs` — for every `kind: 'club'`, `golf.value.requirement` equals the mapping of `CLUBS.find(slug).group` (`required`→`required`, `optional`→`optional`, `invitation` and `ask` → fact absent, so the hub shows "Ask us").
  - `Bay Hill and The Preserve are separate records with different lot facts`.
  - `renderable returns undefined for an unknown source id` (Review Focus 3).
  - `no dollar sign or banned phrase in any string value` — banned: `/unconfirm|could not (verify|confirm)|we found no|zoned to|good schools|a-rated/i`.
- [ ] **Step 2: Run** `node --test src/lib/estates/facts.test.ts`. Expected: FAIL.
- [ ] **Step 3: Implement** `sources.ts`, `hub.ts`, `facts.ts` from the research file. Only verified facts; leave a field out rather than guess.
- [ ] **Step 4: Run** the test. Expected: PASS. Add `src/lib/estates/data.test.ts src/lib/estates/facts.test.ts` to `package.json` `test`; run `npm test` (note the two pre-existing failures named in memory: content-integrity CRLF extractor and Panther inquiry topics; nothing new may fail).
- [ ] **Step 5: Commit** — "Estates batch 1: sourced fact table".

### Task 3: Listing scopes (homes and land)

**Files:**
- Create: `src/lib/estates/scopes.ts`
- Test: `src/lib/estates/scopes.test.ts`

**Interfaces:**
- Consumes: geometry rings (Task 1); `AbacoaScope`, `inScope`, `insideLine`, `scopeFullSearchUrl` from `src/lib/abacoaScopes.ts`; `SoldConfig` from `src/lib/communitySold.ts`.
- Produces: `ESTATE_SCOPES: Record<slug, { homes: AbacoaScope; land: AbacoaScope; sold: SoldConfig }>`; `land` sets `propertyTypes: ['land']`; all three set `within` to the community's outer ring.

- [ ] **Step 1: Probe names.** For each community, query `https://portal.ylopo.com/api/1.0/autocomplete?q=<name>&partyWebsite=search.doyouneedahome.com` (variants: "Bay Hill", "Bayhill", "Preserve at Bayhill", "Rustic Lakes", "Steeplechase", "Horseshoe Acres"). Record the exact community/subdivision/neighborhood strings and mailing cities in the research file. Note: "Pineapple Park / Ibis" returns Bay Hill and Rustic Lakes (`src/lib/ibisScope.ts` comment), so never use it.
- [ ] **Step 2: Write the failing tests** in `scopes.test.ts`, with fixture `ProviderListing` rows built from real probe rows (addresses + coordinates recorded in Step 1):
  - `a Preserve row is out of the Bay Hill scope and in the Preserve scope` and the reverse.
  - `an Ibis row is in neither Bay Hill, Preserve nor Rustic Lakes scope`.
  - `a row with a matching name but coordinates 50 m outside the ring is hidden` (Review Focus 2; use `insideLine`).
  - `land scopes request only land; homes scopes never request land`.
  - `no scope carries a price floor` (`minPrice` unset).
- [ ] **Step 3: Run** `node --test src/lib/estates/scopes.test.ts`. Expected: FAIL.
- [ ] **Step 4: Implement `scopes.ts`.** `status: 'verified'` only after Step 5; `evidence` lists the probe date and active/sold counts.
- [ ] **Step 5: Live probe.** Run each scope's probe URL (`scopeProbeUrl`) and confirm every returned row's address is inside its plat. Record counts in `evidence` and the research file.
- [ ] **Step 6: Run** the test and `npm test`. Expected: PASS. Add the file to `package.json` `test`.
- [ ] **Step 7: Commit** — "Estates batch 1: listing scopes with plat lines".

### Task 4: Land widget in the guide template

**Files:**
- Modify: `src/lib/localGuides/types.ts` (add to `LocalGuide`: `land?: { scope: AbacoaScope; intro: string; noun: string }`)
- Modify: `src/components/LocalGuideLanding.tsx` (render a second `AbacoaListings` section `id="land"` after the first content section, before sold; jump link "Land & homesites")
- Test: `src/lib/localGuides.test.ts`

**Interfaces:**
- Consumes: `ESTATE_SCOPES[slug].land` (Task 3).
- Produces: `guide.land` rendering; existing guides unchanged.

- [ ] **Step 1: Write the failing tests** in `localGuides.test.ts`: `land widget never precedes active listings` (render order from the component source, matching how `listing-placement.test.mjs` checks order) and `a land scope is land-only and shares the homes scope's within ring`. Also assert the empty state: `AbacoaListings` with no rows renders the listing-alert request (Review Focus 1; if this is already covered for homes, extend the existing test to the land section).
- [ ] **Step 2: Run** `node --test src/lib/localGuides.test.ts scripts/listing-placement.test.mjs`. Expected: FAIL on the new tests.
- [ ] **Step 3: Implement** the type field and the section.
- [ ] **Step 4: Run** the same command. Expected: PASS.
- [ ] **Step 5: Commit** — "Guide template: optional land and homesites widget".

### Task 5: Steeplechase and Horseshoe Acres pages

**Files (per community):**
- Create: `src/lib/localGuides/steeplechase.ts`, `src/lib/localGuides/horseshoeAcres.ts`
- Modify: `src/lib/localGuides/index.ts` (register under a comment "Estates & acreage batch 1 (2026-12-15)")
- Modify: `src/lib/communities.ts` (a `type: 'Neighborhood'` entry per slug, minimal like `harbour-isles`; add both slugs to Palm Beach Gardens `linkedNeighborhoods` if Task 1 put them in the city, else to the right parent per `ylopo_widget_resolution` rules)
- Modify: `src/lib/schools.ts` only if the parent is not a city in `CITY_PLACES`
- Test: `src/lib/localGuides.test.ts` (add both to `CITY`), `src/lib/estates/pages.test.ts` (new)

**Interfaces:**
- Consumes: `getEstate(slug)`, `renderable` (Task 2); `ESTATE_SCOPES` (Task 3); `guide.land` (Task 4); `HUB_PATH`.
- Produces: `STEEPLECHASE`, `HORSESHOE_ACRES: LocalGuide`; helper `estateQuickFacts(slug): { label: string; value: string }[]` in `src/lib/estates/quickFacts.ts` (create here, reused by Tasks 6–7) that formats only `renderable` facts.

- [ ] **Step 1: Write the failing tests** in `pages.test.ts` (covering every batch-1 flagship slug as they land; start with these two):
  - `quick facts come from the fact table` — `guide.quickFacts` deep-equals `estateQuickFacts(slug)` plus at most the jurisdiction row.
  - `every page links to the hub and to at least one comparison`.
  - `listings use the estate scopes` — `guide.listings.scope === ESTATE_SCOPES[slug].homes`, `guide.land.scope === …land`, `guide.sold === …sold`.
  - `no dollar sign or banned phrase in any guide string` (same regex as Task 2).
  - `Steeplechase and Horseshoe Acres link to each other and to BallenIsles only through /communities/ballenisles` (internal, no club site).
- [ ] **Step 2: Run** `node --test src/lib/estates/pages.test.ts src/lib/localGuides.test.ts`. Expected: FAIL.
- [ ] **Step 3: Write the two guides** from the research file only. Sections in the brief's order where verified; reference material in tap-to-open panels; page length ≈ 3,000–3,500 visible words max; `sell`, `faqs`, `sources`, `disclaimer` filled; schools via the existing block (no school names). Steeplechase's "nearby private schools" topic is a single link to the private-school directory.
- [ ] **Step 4: Run** the tests, then `npm test`. Expected: PASS.
- [ ] **Step 5: Commit** — "Estates batch 1: Steeplechase and Horseshoe Acres".

### Task 6: Bay Hill Estates and The Preserve pages

Same file pattern and tests as Task 5 (`bayHillEstates.ts`, `preserveAtBayHillEstates.ts`), plus:

- [ ] **Step 1: Add failing tests** to `pages.test.ts`: `Bay Hill and The Preserve have different maps, scopes and association facts`; `each links to the other and to the Bay Hill vs Preserve comparison`; `Bay Hill links to /communities/pga-national for the course relationship and does not restate PGA National's own facts` (assert no PGA National hub fact strings appear: reuse two distinctive strings from `src/lib/pgaNational.ts`).
- [ ] **Step 2: Run.** Expected: FAIL.
- [ ] **Step 3: Write both guides.** Golf course ownership/operator and membership options only as sourced in Task 1; anything else as a buyer question. Avenir mentioned only as nearby development with a link to `/communities/avenir` if that slug exists (check `communities.ts`).
- [ ] **Step 4: Run** tests and `npm test`. Expected: PASS.
- [ ] **Step 5: Commit** — "Estates batch 1: Bay Hill Estates and The Preserve".

### Task 7: Rustic Lakes page

Same pattern as Task 5 (`rusticLakes.ts`). Extra failing test: `Rustic Lakes is classed equestrian only if its equestrian fact is allowed or restricted` (already enforced by Task 2; assert the page's eyebrow/h1 don't say "equestrian" unless the fact supports it). Commit — "Estates batch 1: Rustic Lakes".

### Task 8: Hub page with comparison table and filters

**Files:**
- Read first: `node_modules/next/dist/docs/` (App Router pages, metadata, static params) and `src/app/palm-beach-county-country-clubs/page.tsx` + `src/components/CountryClubHub.tsx` as the pattern.
- Create: `src/app/palm-beach-county-estates-and-acreage/page.tsx`, `src/components/estates/EstatesHub.tsx`, `src/components/estates/EstatesTable.tsx` (client), `src/components/estates/ListingCounts.tsx` (client), `src/lib/estates/table.ts`
- Test: `src/lib/estates/table.test.ts`

**Interfaces:**
- Consumes: `ESTATES`, `renderable`, `LIFESTYLES`, `HUB_PATH`, `HUB_LEAD_NAME`.
- Produces (`table.ts`): `type Filters = { lifestyles: Lifestyle[]; gated?: boolean; association?: 'mandatory' | 'voluntary' | 'none'; golfRequired?: boolean; equestrian?: boolean; publicWater?: boolean }`; `filterRows(rows: EstateCommunity[], f: Filters): EstateCommunity[]` (AND across filters, a row missing the fact does not match a filter on it); `cell(c: EstateCommunity, column: ColumnKey): { text: string; askUs: boolean }` where `ColumnKey = 'gate' | 'association' | 'golf' | 'equestrian' | 'customBuild' | 'lots' | 'water' | 'amenities' | 'listings' | 'sold'`. `listings` cell links to `<href>#listings` and `<href>#land`; `sold` links to `<href>#sold` (no sale counts, see Global Constraints).
- Produces: client component `src/components/estates/ListingCounts.tsx` — `ListingCounts({ homes, land, href }: { homes: AbacoaScope; land: AbacoaScope; href: string })` shows "N homes · M land" (John, 2026-12-15: hub shows homes and land counts separately), counted with the existing probe (`scopeProbeUrl` + `selectCards`/`inScope`/`insideLine`, so the count matches what the page shows). While loading or if the probe fails it shows only the two links, never "0". Club rows without an estate scope show only a link.

- [ ] **Step 1: Write the failing tests** in `table.test.ts`: `filterRows` AND logic; `a missing fact yields askUs: true and no "unknown" text` (Review Focus 3); `equestrian + large-lot-golf on batch-1 data returns [] ` and the component's empty-state string is exported as `NO_MATCH = 'No community matches all of these.'` (Review Focus 5); `sold cell never contains a digit`; `countListings(rows, scope)` (exported from `table.ts`, used by `ListingCounts`) counts only rows passing `inScope` and `insideLine` — fixture with one in-ring and one out-of-ring row returns 1.
- [ ] **Step 2: Run** `node --test src/lib/estates/table.test.ts`. Expected: FAIL.
- [ ] **Step 3: Implement** `table.ts`, then `EstatesTable` (filter chips for the six lifestyles plus the toggles; table inside `clubCommunity/ScrollTable` so it scrolls at 375 px; `NO_MATCH` + "Clear filters" button) and `EstatesHub` (hero, short intro, six category explainers, the table, the two theme links, cross-links to `/palm-beach-county-country-clubs`, `/communities/loxahatchee` as the rural entry until batch 2, sources register, the form from Task 9, `ReviewedBy`). Page metadata title "Palm Beach County Estates & Acreage Communities | Gated, Equestrian & Large-Lot Homes".
- [ ] **Step 4: Run** tests and `npm test`. Expected: PASS.
- [ ] **Step 5: Commit** — "Estates hub: comparison table and lifestyle filters".

### Task 9: Hub form and CRM tags

**Files:**
- Create: `src/lib/estates/leadTags.ts`, `src/components/estates/EstatesShortlistInquiry.tsx`
- Modify: `src/lib/contactRequestHelpers.ts` (append `estateInterestAnswers` tags at line ~127 and note lines at ~151, next to `interestAnswers`)
- Test: `src/lib/estates/leadTags.test.ts`

**Interfaces:**
- Consumes: `ESTATES`, `LIFESTYLES`, `HUB_LEAD_NAME`; `ClubInquiry` props as used by `ClubShortlistInquiry` (`community`, `defaultType`, `types`, `messagePrefix`); `ContactForm`'s `interests: Record<string, string>`.
- Produces: `estateInterestAnswers(pageName: string | undefined, interests: unknown): { tag: string; line: string }[]` — only when `pageName === HUB_LEAD_NAME` or a batch-1 community page name; reads `interests.communities` and `interests.lifestyles` as comma-separated slugs/keys; whitelists against `ESTATES` slugs and `LIFESTYLES` keys; returns `Community: <name>` and `Lifestyle: <label>` (labels from the data, never the input).

- [ ] **Step 1: Write the failing tests:** valid picks produce the exact tags (`'Community: Steeplechase'`, `'Lifestyle: Equestrian properties'`); unknown slug, unknown key, `<script>` value, non-string, array input → no tag (Review Focus 4); wrong pageName → `[]`; duplicates collapse.
- [ ] **Step 2: Run** `node --test src/lib/estates/leadTags.test.ts`. Expected: FAIL.
- [ ] **Step 3: Implement** `leadTags.ts`; wire into `contactRequestHelpers.ts`; build `EstatesShortlistInquiry` as `ClubShortlistInquiry` with two checkbox groups writing the comma strings into `interests`, and `messagePrefix` "Communities being compared: …". Confirm by reading the code that the club hub path produces the same task/automation behaviour (it goes through the same `ContactForm` → `/api/contact-requests`); do not add anything that creates an automation.
- [ ] **Step 4: Run** tests and `npm test`. Expected: PASS.
- [ ] **Step 5: Local form check (no CRM):** start the worktree preview without the FUB key (add a `.claude/launch.json` entry `estates-dev`, port 3390, `npm run dev -- -p 3390` with `--prefix C:/Users/johno/dev/estates`, after `npm ci` in the worktree), submit the hub form, and confirm in the server log the outgoing payload's tags include the ticked `Community:`/`Lifestyle:` tags.
- [ ] **Step 6: Commit** — "Estates hub: shortlist form with community and lifestyle tags".

### Task 10: Comparisons 1–3 and theme 9

**Files:**
- Read first: `node_modules/next/dist/docs/` on dynamic segments and `generateStaticParams`.
- Create: `src/lib/estates/comparisons.ts`, `src/app/palm-beach-county-estates-and-acreage/[comparison]/page.tsx`, `src/components/estates/ComparisonPage.tsx`
- Test: `src/lib/estates/comparisons.test.ts`

**Interfaces:**
- Consumes: `ESTATES`, `renderable`, `cell` (Task 8).
- Produces: `interface Comparison { slug: string; batch: 1 | 2; a: string; b?: string; theme?: 'no-mandatory-golf' | 'gated-vs-non-gated'; title: string; h1: string; meta: { title: string; description: string }; intro: string; takeaways: { title: string; text: string }[]; sections: { heading: string; paragraphs: string[] }[]; members?: string[] }`, `COMPARISONS: Comparison[]`, `publishedComparisons(): Comparison[]` (batch 1 only for now). Slugs: `steeplechase-vs-bay-hill-estates`, `steeplechase-vs-horseshoe-acres`, `bay-hill-estates-vs-preserve-at-bay-hill-estates`, `estates-without-mandatory-golf-membership`.

- [ ] **Step 1: Write the failing tests:** every comparison's `a`/`b`/`members` resolve to `ESTATES`; head-to-heads have ≥ 3 takeaways and ≥ 600 words of `sections` text that doesn't repeat either page's intro verbatim (no 12-word run shared with `guide.intro`); theme 9 `members` all have `golf.requirement !== 'required'` and it links to `/palm-beach-county-country-clubs`; banned-phrase/`$` check; `generateStaticParams` returns exactly `publishedComparisons()` slugs.
- [ ] **Step 2: Run.** Expected: FAIL.
- [ ] **Step 3: Write** the four comparisons from the fact table and research file; side-by-side table generated with `cell()`; each page links both community pages, the hub, and offers the hub form.
- [ ] **Step 4: Run** tests and `npm test`. Expected: PASS.
- [ ] **Step 5: Commit** — "Estates: first three comparisons and the no-mandatory-golf guide".

### Task 11: Cross-links, index, sitemap

**Files:**
- Modify: Palm Beach Gardens city entry in `src/lib/communities.ts` (already linked in Tasks 5–7; add a hub link where city pages list guides), `src/app/communities/page.tsx` (hub card next to the country club hub card), `src/lib/homeSections.ts` (hub entry where the country club hub appears), `src/app/sitemap.ts` (hub + published comparisons), `src/components/Footer.tsx` (only if the country club hub is listed there), `src/lib/countryClubs.ts`-driven hub page: one link to the estates hub, `src/lib/ibisScope.ts`-backed Ibis page, BallenIsles, PGA National and Avenir pages: one contextual link each, only where Task 1 established adjacency or a shared course/road.
- Test: `scripts/home-sections.test.mjs` / existing tests; `npm run audit:links`.

- [ ] **Step 1:** Make the edits; each cross-link sentence states the real relationship (adjacent on Northlake, same course operator, etc.).
- [ ] **Step 2: Run** `npm test` and `npm run audit:links`. Expected: PASS, no dead internal links.
- [ ] **Step 3: Commit** — "Estates: link the hub and new pages from existing pages".

### Task 12: Verify the branch and hand over

- [ ] **Step 1:** `node node_modules/typescript/bin/tsc --noEmit -p .` — only the known `RouteContext` baseline error.
- [ ] **Step 2:** `npm run build` — succeeds; the five `/communities/<slug>` pages, the hub and four comparisons are statically generated.
- [ ] **Step 3:** With `estates-dev` running: `npm run audit:listings -- http://localhost:3390`, `npm run audit:schools -- http://localhost:3390`, `npm run audit:site -- http://localhost:3390` — no new P0/P1.
- [ ] **Step 4:** Browser check at 1280 px and 375 px: hero → listings first on all five pages; land widget present; hub filters + empty state; comparison pages render; screenshot each page type.
- [ ] **Step 5:** Claim check: re-read every guide and comparison against the research file's sources (one-shot rule). Fix before pushing.
- [ ] **Step 6:** `git status --short` shows only this branch's paths; push `feat/estate-acreage-phase1`; give John `https://github.com/jonnyo74/<repo>/compare/main...feat/estate-acreage-phase1?expand=1` and a paste-ready description ending with the Claude Code attribution line.
- [ ] **Step 7:** After John merges: confirm with `git merge-base --is-ancestor <sha> origin/main`, then curl-poll the live hub and five pages for their H1s, and run `npm run audit:listings -- https://www.doyouneedahome.com`. Update memory `estate_acreage_phase1.md` with PR number and live date.
