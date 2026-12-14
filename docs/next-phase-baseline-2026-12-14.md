# Next development phase: Phase 0 baseline (December 14, 2026)

Scope: DYNAH homepage, all DYNAH city pages, the Schools & Education section, and the CondoWPB pages a private school directory would touch.
Read from a clean worktree at `origin/main` ad0b43c (PR #276). Production checked with curl on December 14.
Nothing below is estimated unless it says so. No GA4 or Search Console figures are included, because none were read in this pass.

## 1. Where the previous assignment stands

- `docs/final-phase-qa-2026-12-14.md` (PR #274) closes the neighborhood phase at a self-assessed 95/100: 0 P0, 0 P1 on 379 sitemap URLs.
- Its two blockers were Palm Beach Lakes and Downtown WPB. Both were settled later the same day:
  - PR #275 retires Palm Beach Lakes and gives Downtown WPB an overview with a CondoWPB hand-off.
  - PR #276 adds John's own photos to Downtown WPB.
- Open items it leaves (optional): mobile performance (TBT 0.7–2.0 s), 15 pages without a review date, 104 P3 title and description lengths.
- **Repo hygiene.** The main DYNAH folder is on `fix/legacy-404-redirects`, 327 commits behind `main`, with untracked WIP. The CondoWPB folder is 41 commits behind `origin/main`. All work in this phase runs in fresh worktrees cut from `origin/main`.

## 2. What exists that this phase builds on

| Asset | Where | Status |
|---|---|---|
| Schools & Education section | `src/components/SchoolsEducation.tsx`, `src/lib/schools.ts`, `docs/schools-education.md` | Live on every community page (verified on 12 city URLs: one `#schools-education` each). Two cards: GreatSchools and the official district locator. County is stated per place, with `alsoCheck` for Jupiter, Tequesta and Hobe Sound. Guarded by `scripts/schools-section.test.mjs` and `npm run audit:schools`. |
| Homepage research section | `src/app/page.tsx` `RESEARCH` | Added in PR #274: six tiles (neighborhood guides, country clubs, Sun & Shade, kayak access, market reports, buyer checklists). |
| Sitewide audit | `npm run audit:site` | Crawls the sitemap; exits 1 on P0/P1. |
| Lead events | `src/lib/analytics.ts` | GA4 `generate_lead` plus about 30 form and CTA events. No research-navigation or outbound-school events yet. |
| Private school directory | — | Does not exist on either site. `/private-schools` returns 404 on both. |

## 3. DYNAH city inventory

23 city pages, all on the generic template `src/app/communities/[slug]/page.tsx`. The legacy `/[city]` hubs are noindexed and 308 to `/communities/[city]`. 105 neighborhood pages sit under them (42 PGA National and 11 Avenir guides attach through their hubs, not the city page).

Counts come from `communities.ts` on `main`. "Fresh news" means a `whatsNew` item under 365 days old.

| City | Neighborhood pages linked | Quick searches | FAQs | Fresh news | Photos | City articles | District |
|---|---|---|---|---|---|---|---|
| Jupiter | 22 | 6 | 0 | — | 6 | 13 | Palm Beach (+ Martin check) |
| West Palm Beach | 18 | 6 | 0 | yes | 6 | 11 | Palm Beach |
| Palm Beach Gardens | 10 (+53 via PGA/Avenir hubs) | 6 | 0 | yes | 6 | 11 | Palm Beach |
| Boca Raton | 5 | 6 | 0 | — | 4 | 13 | Palm Beach |
| Delray Beach | 3 | 6 | 0 | yes | 7 | 11 | Palm Beach |
| Juno Beach | 2 | 6 | 0 | — | 6 | 10 | Palm Beach |
| North Palm Beach | 1 | 6 | 0 | — | 6 | 10 | Palm Beach |
| Boynton Beach | 1 | 6 | 0 | — | 0 | 10 | Palm Beach |
| Hobe Sound | 1 | 0 | 0 | — | 8 | 11 | Martin (+ Palm Beach check) |
| Wellington | 0 | 6 | 0 | — | 6 | 10 | Palm Beach |
| Palm Beach | 0 | 6 | 0 | — | 11 | 0 | Palm Beach |
| Singer Island | 0 | 6 | 0 | — | 7 | 10 | Palm Beach |
| Royal Palm Beach | 0 | 6 | 0 | — | 0 | 10 | Palm Beach |
| Lake Worth Beach | 0 | 4 | 0 | yes | 6 | 11 | Palm Beach |
| Loxahatchee | 0 | 5 | 7 | — | 0 | 10 | Palm Beach |
| Port Salerno | 0 | 3 | 6 | — | 3 | 10 | Martin |
| Tequesta | 0 | 0 | 0 | — | 0 | 10 | Palm Beach (+ Martin check) |
| Port St. Lucie | 0 | 0 | 0 | — | 6 | 13 | St. Lucie |
| Stuart | 0 | 0 | 0 | — | 0 | 10 | Martin |
| Westlake | 0 | 0 | 0 | yes | 6 | 10 | Palm Beach |
| Palm City | 0 | 0 | 0 | — | 0 | 10 | Martin |
| Ocean Ridge | 0 | 0 | 0 | — | 0 | 0 | Palm Beach |
| Manalapan | 0 | 0 | 0 | — | 5 | 0 | Palm Beach |

IDX: the Ylopo results widget is present in the production HTML of every city checked. Its rendering, result counts and city filters were **not** tested in a browser in this pass.

## 4. Grades

### Scoring rules

The same rules apply to every city, so a re-run after the work is comparable.

| Criterion | Points | How it was scored |
|---|---|---|
| Research | 20 | 8 for an overview of 900+ characters (6 below that, 3 for a stub under 300). +2 each: place notes, fresh news, FAQs, 4+ price bands, 5+ commute times, 8+ local links. |
| IDX | 20 | 10 for the live widget. +6 for 6 quick searches (+4 for 3–5). +2 for 3+ price-band searches. No city has a sold or comparables component, so no city gets the last 2. |
| Linking | 15 | 12 for 10+ linked neighborhoods, 10 for 3–9, 7 for 1–2, 4 for none. +1 for a sister-site hand-off, +2 for 10+ city articles. |
| Conversion | 15 | 11 for every city: hero CTA, ask form, lead magnet, mobile bar and bottom banner. Lost points: no seller or valuation path in the body, and the inquiry form sits above the listings. |
| Technical SEO | 15 | 9 base (canonical, indexable, breadcrumbs, JSON-LD, per the QA audit). +2 custom title, +2 FAQPage, +2 non-thin overview. Stubs get 5. |
| Mobile | 10 | 6 for all. Palm Beach Gardens was measured: performance 74, accessibility 92 (100 after PR #274), TBT 1,240 ms. The other cities share that template but were not measured. |
| Design | 5 | 4 with photos, 3 without, 2 for stubs. |

### DYNAH city pages

| City | Research | IDX | Links | Conv | SEO | Mobile | Design | **Total** |
|---|---|---|---|---|---|---|---|---|
| Jupiter | 14 | 18 | 14 | 11 | 11 | 6 | 4 | **78** |
| Delray Beach | 16 | 18 | 12 | 11 | 11 | 6 | 4 | **78** |
| West Palm Beach | 14 | 18 | 15 | 11 | 9 | 6 | 4 | **77** |
| Palm Beach Gardens | 14 | 18 | 14 | 11 | 9 | 6 | 4 | **76** |
| Boca Raton | 14 | 18 | 12 | 11 | 11 | 6 | 4 | **76** |
| Loxahatchee | 16 | 16 | 6 | 11 | 15 | 6 | 3 | **73** |
| Juno Beach | 12 | 18 | 9 | 11 | 13 | 6 | 4 | **73** |
| North Palm Beach | 14 | 18 | 9 | 11 | 11 | 6 | 4 | **73** |
| Boynton Beach | 14 | 18 | 9 | 11 | 11 | 6 | 3 | **72** |
| Port Salerno | 14 | 16 | 6 | 11 | 15 | 6 | 4 | **72** |
| Wellington | 14 | 18 | 6 | 11 | 11 | 6 | 4 | **70** |
| Lake Worth Beach | 14 | 16 | 6 | 11 | 13 | 6 | 4 | **70** |
| Palm Beach | 14 | 18 | 5 | 11 | 11 | 6 | 4 | **69** |
| Singer Island | 10 | 18 | 6 | 11 | 11 | 6 | 4 | **66** |
| Royal Palm Beach | 10 | 16 | 6 | 11 | 13 | 6 | 3 | **65** |
| Port St. Lucie | 14 | 12 | 6 | 11 | 11 | 6 | 4 | **64** |
| Stuart | 14 | 12 | 6 | 11 | 11 | 6 | 3 | **63** |
| Hobe Sound | 10 | 12 | 9 | 11 | 11 | 6 | 4 | **63** |
| Westlake | 12 | 12 | 6 | 11 | 11 | 6 | 4 | **62** |
| Tequesta | 12 | 12 | 6 | 11 | 11 | 6 | 3 | **61** |
| Palm City | 12 | 12 | 6 | 11 | 11 | 6 | 3 | **61** |
| Ocean Ridge | 3 | 10 | 4 | 11 | 5 | 6 | 2 | **41** |
| Manalapan | 3 | 10 | 4 | 11 | 5 | 6 | 2 | **41** |

**Average: 67.1.** For comparison, the upgraded neighborhood guides were graded about 95 on the QA report's own scale. That scale is not this rubric, so the gap is directional rather than exact.

### After Batch 6 (city template)

Same rubric. Two rows move for every city: IDX +2 (the recent-sales list is the sold component no city had) and Conversion 11 → 15 (the two named losses are fixed: a seller path now sits in the body, and the inquiry form follows the listings and recent sales). Nothing else moves under the rubric as written; the neighborhood groups and the market-trends labels are improvements the rubric does not score.

| City | Before | After |
|---|---|---|
| Jupiter | 78 | 84 |
| Delray Beach | 78 | 84 |
| West Palm Beach | 77 | 83 |
| Palm Beach Gardens | 76 | 82 |
| Boca Raton | 76 | 82 |
| Loxahatchee | 73 | 79 |
| Juno Beach | 73 | 79 |
| North Palm Beach | 73 | 79 |
| Boynton Beach | 72 | 78 |
| Port Salerno | 72 | 78 |
| Wellington | 70 | 76 |
| Lake Worth Beach | 70 | 76 |
| Palm Beach | 69 | 75 |
| Singer Island | 66 | 72 |
| Royal Palm Beach | 65 | 71 |
| Port St. Lucie | 64 | 70 |
| Stuart | 63 | 69 |
| Hobe Sound | 63 | 69 |
| Westlake | 62 | 68 |
| Tequesta | 61 | 67 |
| Palm City | 61 | 67 |
| Ocean Ridge | 41 | 47 |
| Manalapan | 41 | 47 |

**Average: 73.1** (was 67.1). Mobile stays at 6: Lighthouse on Palm Beach Gardens swung too much between runs on one machine (branch 0.60–0.67, live 0.53–0.70) to claim a change. The sold list does not load until it nears the screen, so it adds no requests at page load.

### After Batch 7 (priority-city content)

Same rubric. Cities not listed are unchanged. Linking is unchanged: no city outside the three grouped in Batch 6 links more than five neighborhoods, so no new groups were added.

| City | After Batch 6 | After Batch 7 | What moved |
|---|---|---|---|
| West Palm Beach | 83 | 91 | FAQs, overview past 900 characters, FAQPage schema |
| Palm Beach Gardens | 82 | 90 | Same |
| Jupiter | 84 | 88 | FAQs and FAQPage schema |
| North Palm Beach | 79 | 83 | FAQs and schema |
| Juno Beach | 79 | 83 | FAQs and schema |
| Tequesta | 67 | 77 | FAQs, schema, 6 quick searches |
| Stuart | 69 | 75 | 6 quick searches |
| Port St. Lucie | 70 | 76 | 6 quick searches |
| Palm City | 67 | 71 | 5 quick searches |
| Hobe Sound | 69 | 73 | 5 quick searches |
| Westlake | 68 | 72 | 4 quick searches |
| Ocean Ridge | 47 | 69 | Full page: 900+ overview, FAQs, custom title, 3 quick searches |
| Manalapan | 47 | 56 | Full page and FAQs; IDX drops from 12 to 2 because the old widget, which only ever showed an empty search, is replaced by a note |

**Average: 77.1** (was 73.1 after Batch 6, 67.1 at baseline).

### DYNAH homepage: 73 / 100

| Criterion | Score | Basis |
|---|---|---|
| Research | 13/20 | The research section (six tiles) and the county report CTA are good. There are no featured master communities beyond four text links, no lifestyle discovery, and no relocation or education entry. |
| IDX | 16/20 | The Ylopo search widget is in the hero (present in production HTML; not rendered and tested here). Own featured listings and recently sold are shown, plus a search card. |
| Linking | 11/15 | Cards for all 23 cities in one flat grid, research tiles and a CondoWPB line. The completed hubs (PGA National, Avenir, Abacoa, Alton, Artistry, Sonoma Isles) get no visual promotion. |
| Conversion | 12/15 | Buy, sell and valuation cards, report magnet, team and bottom CTA. The seller card copy is generic ("maximum exposure and top dollar"). |
| Technical SEO | 12/15 | Canonical, Organization + RealEstateAgent JSON-LD with sameAs. The title is the site default. Lighthouse SEO 100. |
| Mobile | 5/10 | Measured: performance 71, LCP 2.0 s, **TBT 2,010 ms** (the worst of the pages measured), accessibility 98. |
| Design | 4/5 | Consistent with the guides. |

**Strengths to keep:** the hero with the search widget, John and Christine above the fold, own listings with verified statuses, the research section, the report magnet, and real testimonials.

## 5. Deficiencies

### Template-level (fix once in `communities/[slug]/page.tsx`)

1. No private school path in Schools & Education (two cards, not three).
2. City inquiry form renders **above** the live listings (`{isCity && inquiry}`, line ~812). This was a deliberate earlier choice and is kept unless John approves moving it.
3. No sold or comparables block on city pages. The neighborhood guides have `CommunitySoldSection`.
4. Linked neighborhoods are a flat list. There is no grouping into master communities, clubs, waterfront, historic and new construction.
5. No seller or valuation path in the page body.
6. FAQs exist on 2 of 23 cities. Custom titles exist on 5 of 23.
7. The market trends block is third-party (Ylopo). Its source, period and scope labeling was not verified in this pass.

### City-specific (data in `communities.ts`)

- **No quick searches:** Tequesta, Port St. Lucie, Stuart, Westlake, Hobe Sound, Palm City, Ocean Ridge, Manalapan.
- **No linked neighborhoods, although guides exist that belong there:**
  - Wellington: none built.
  - Palm Beach and Singer Island: condo coverage lives on CondoWPB.
  - Tequesta: none built.
- **Thin and indexed:** Ocean Ridge and Manalapan have 150-character overviews and 7 sections. They need either a build-out or `noindex` until built. This needs John's decision.
- **Stale:** 14 cities store no review date, and 18 have no news newer than a year.

## 6. Schools & Education audit

- DYNAH: the section renders exactly once on every city checked. `schools.ts` states county per place. These are already correct: Jupiter Island → Martin, Pennock Preserve (Jupiter mailing) → Martin, Jupiter Yacht Club → Palm Beach. Adding the third card is a one-file change, plus tests.
- CondoWPB: no district locator. A single "Nearby Schools" GreatSchools card is hardcoded to **West Palm Beach** on every building, neighborhood and guide page. That includes Singer Island buildings, which GreatSchools files under Riviera Beach. **This is a verified defect,** fixed in the CondoWPB batch.

## 7. Not tested in this pass

- Ylopo widget rendering, result counts and city filters in a browser (desktop and mobile).
- Lighthouse on any city other than Palm Beach Gardens.
- GA4 and Search Console data (not read).
- Lead submission (no test lead sent, per standing rule).
- Accuracy of city overview copy (not fact-checked line by line).

## 8. Proposed batches

| # | Batch | Repo | Output |
|---|---|---|---|
| 1 | Private school dataset | DYNAH (source of truth) | `src/data/private-schools.json`, every record sourced from the official site and the Florida DOE private school directory, with a verification date. Link checker script. Maintenance doc. |
| 2 | DYNAH `/private-schools` | DYNAH | Directory by area and city, client-side filters (area, grades, model, affiliation), disclaimer, ItemList JSON-LD, sitemap entry. |
| 3 | Schools & Education third card | DYNAH | Third card linking to the directory, anchored to the page's area; tests updated; `outbound_school_click` and `school_directory_click` events. |
| 4 | CondoWPB `/private-schools` + schools fix | CondoWPB | WPB, Palm Beach and northern-county emphasis from a synced subset of the same dataset. Replace the hardcoded WPB card with the three-card section, Singer Island → Riviera Beach. |
| 5 | Homepage | DYNAH | Featured master communities (existing hub photos), explore-by-lifestyle (existing searches and hubs only), relocation and education row, seller copy. No new tools. |
| 6 | City template | DYNAH | Grouped neighborhood discovery, sold block where a feed exists, seller path, FAQ slot, private school card. |
| 7 | Priority cities | DYNAH | Palm Beach Gardens, Jupiter, West Palm Beach, North Palm Beach, Tequesta, Juno Beach. Then Hobe Sound, Palm Beach, Wellington and the rest. |
| 8 | QA and report | both | `audit:site`, `audit:schools`, link check, build, tests, mobile checks, before/after grades with these same rules. |

Each batch ships as its own PR for John to merge. Pushes to `main` are blocked.
