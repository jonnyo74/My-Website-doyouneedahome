# Next development phase: final report (December 14, 2026)

Batch 8 of the plan in `docs/next-phase-baseline-2026-12-14.md`. Grades use that document's rules unchanged. Every check below was run on December 14 against `main` at b1a019f (PR #284) or the live sites. The school click tracking in section 3 was re-checked on `main` at 21cf27e (PR #286). Nothing is estimated unless it says so. No GA4 or Search Console figures are included, because none were read.

## 1. What shipped

| Batch | PR | What it did |
|---|---|---|
| 1 | DYNAH #277 | Private school dataset: K–12 campuses with a verifiable official site, each sourced and dated. Link checker and maintenance doc. |
| 2 | DYNAH #278 | `/private-schools`: directory by area and city with filters, disclaimer, ItemList JSON-LD and a sitemap entry. |
| 3 | DYNAH #279 | Third Schools & Education card linking to the directory at the page's area (by county, not mailing city). |
| 4 | CondoWPB #55 | CondoWPB `/private-schools` and the three-link Schools & Education card replacing the hard-coded West Palm Beach card. |
| 5 | DYNAH #280 | Homepage: featured master communities, explore by lifestyle, relocation and education row, rewritten seller copy, custom title. |
| — | DYNAH #281, #282 | Ylopo filter-name fixes (ignored filter names replaced) and Port Salerno searches. |
| 6 | DYNAH #283 | City template: recent sales, seller section, inquiry form below the listings, grouped neighborhoods for West Palm Beach, Palm Beach Gardens and Jupiter, labeled market trends. |
| 7 | DYNAH #284 | Sourced FAQs on 8 cities, quick searches on 7, Ocean Ridge and Manalapan built out, Manalapan's listings note. |
| — | DYNAH #285, #286; CondoWPB #56, #57 | Directory polish from a parallel session: hero image, the schools card on CondoWPB's Singer Island building pages and buyer guides, and one school click tracker per site with matching event names. |
| 8 | this PR, CondoWPB `fix/singer-island-schools` | QA, one label fix (section 3) and this report. |

## 2. QA results

### DYNAH (`main` b1a019f, production build and live site)

| Check | Result |
|---|---|
| `npm test` | 677 of 679 pass. The 2 failures predate this phase (article extractor; Panther National). |
| `tsc --noEmit` | Clean. |
| `npm run build` | Compiles. |
| `npm run lint` | 52 errors, 11 warnings, all present before this phase (mostly unescaped apostrophes and `any`). The city page went from 6 errors to 5. Not fixed: cosmetic, and the brief says not to rework working code for cosmetics. |
| `audit:site` | 0 P0, 0 P1. P2 26 and P3 105, both unchanged from the baseline. |
| `audit:schools` (live) | 139 of 139 community pages have exactly one correct Schools & Education section. With `--live`, every GreatSchools and district link returns 200. |
| `audit:private-schools` | 260 school links: 246 OK, 0 broken, 0 moved. 14 links on 5 school sites return 403 to automated requests (Cardinal Newman, Oxbridge Academy, Palm Beach Day Academy, Saint Andrew's, The King's Academy). These are bot blocks, not dead pages, but a person should open them once. |
| `audit:links` | 216 articles, 1,009 body links: no dead links, no redirect hops. |
| `audit:listings` (live) | 116 community and neighborhood pages compliant. The two without a feed (Dakota, Orchid Isles at Avenir) are documented exceptions. |
| `audit:images`, `audit:discover` | Pass. North Palm Beach photo venues are still marked provisional by the script, as before. |

### CondoWPB (live site and `origin/main` 66cc2be)

| Check | Result |
|---|---|
| `/private-schools` | 200. ItemList, 88 School entries and FAQPage JSON-LD. |
| Building and neighborhood pages | Olara and Flagler Drive: GreatSchools West Palm Beach, the district's address lookup, and the directory at the Central area. |
| Singer Island building pages | No schools section on the live site at the time of the sweep. PR #56 has since added it; see section 3. |
| Tests | `privateSchools.test.ts` 9 of 9. 40 failures, all in `singerIslandGuides.test.ts`, come from this Windows checkout's CRLF line endings (the guide parser miscounts headings). They are unrelated to this phase and were not checked on Linux. |
| Build | Compiles. |

### Mobile

Lighthouse mobile, two runs per page on the live sites:

| Page | Accessibility | SEO | CLS | LCP |
|---|---|---|---|---|
| DYNAH homepage | 100 | 100 | 0 | 1.7–1.8 s |
| DYNAH Palm Beach Gardens | 100 | 100 | 0 | 2.3–4.7 s |
| DYNAH `/private-schools` | 100 | 100 | 0 | 1.2–1.9 s |
| CondoWPB `/private-schools` | 100 | 100 | 0 | 1.7–2.0 s |

Accessibility on the homepage is up from 98 at baseline. **Performance and TBT are not reported.** This machine measured TBT at 2.8–13.5 s, against 0.7–2.0 s at baseline on the same pages, so the runs are measuring local CPU load, not the sites. PageSpeed Insights' daily quota was used up, so there was no clean second source. The mobile grades below stay where they were.

## 3. Gaps found, and where they were fixed

The sweep found two gaps. A parallel session fixed both in PRs that merged while this batch was in progress (DYNAH #285, CondoWPB #56). This batch's own code was dropped so nothing is duplicated.

1. **School click tracking.** The baseline plan put the school click events in Batch 3, but they were never built, so no Schools & Education link was counted. This batch's tracker and PR #285's tracker both landed as `SchoolsClickTracker.tsx`. PR #286 kept this batch's version and removed the other, so each click counts once. CondoWPB #57 uses the same event names:
   - `outbound_school_click` sends `resource` (`greatschools` or `district_locator`) and `page_url`.
   - `school_directory_click` sends `area` and `page_url`.
   - CondoWPB adds `page_type`.
   - No visitor data is sent.

   Checked on the production build of DYNAH `main` 21cf27e: the Jupiter card's four links fired one event each. Not checked: arrival in GA4. Look in Realtime after deploy. The directory's own clicks out to schools are counted as `private_school_outbound`.
2. **Singer Island schools card (CondoWPB).** The Singer Island building template never got the card in Batch 4. PR #56 added it, fed by each building's recorded municipality.

   One piece remained, on `fix/singer-island-schools`. Palm Beach Shores has no GreatSchools city page (it redirects to the Florida page, checked December 14). So on HAVN and the other Palm Beach Shores buildings, the card's link said "Explore Palm Beach Shores schools" but opened the Florida page. A city without a checked GreatSchools page is now labeled "Florida". No West Palm Beach or Lake Park page changes.

## 4. Grades, before and after

### City pages

Average **67.1 → 77.1**. Per-city rows are in the baseline document under "After Batch 6" and "After Batch 7".

| What moved | Batch |
|---|---|
| IDX +2 for every city (recent sales) | 6 |
| Conversion 11 → 15 for every city (seller path; form below the listings) | 6 |
| Research and Technical SEO for 8 cities (FAQs, FAQPage, overview length) | 7 |
| IDX for 7 cities (quick searches) | 7 |
| Ocean Ridge 41 → 69 and Manalapan 41 → 56 | 7 |

Manalapan's IDX score drops because its widget is replaced by a note. The widget only ever showed an empty search: the feed files Manalapan's listings under Lantana.

Mobile stays at 6 for every city: not re-measured, as explained above.

### Homepage: 73 → 84

| Criterion | Before | After | Basis |
|---|---|---|---|
| Research | 13 | 19 | The baseline named three gaps: featured master communities, lifestyle discovery, and a relocation or education entry. All three are live, so +2 each. |
| IDX | 16 | 16 | Unchanged. The widget was not re-tested. |
| Linking | 11 | 13 | The completed hubs (PGA National, Avenir, Abacoa, Alton, Artistry, Sonoma Isles) are now featured. The city grid is still flat. |
| Conversion | 12 | 13 | The generic seller copy ("maximum exposure and top dollar") is gone. |
| Technical SEO | 12 | 14 | Custom title replaces the site default. |
| Mobile | 5 | 5 | Accessibility 98 → 100, but TBT could not be measured. |
| Design | 4 | 4 | |

## 5. What the brief asked for that this phase did not do

- **CRM (phase 10):** Follow Up Boss was not touched. No automations changed and no messages sent, as the brief requires without authorization.
- **Analytics data:** no GA4 or Search Console figures were read, so nothing here claims traffic or conversion changes.
- **Photos (phase 11):** no new photography. Tequesta, Stuart, Palm City, Royal Palm Beach, Boynton Beach, Loxahatchee and Ocean Ridge still have no city photos.
- **Lead submission:** never tested with a real submission, per standing rule.

## 6. Open items for John

1. Merge this PR (this report) and CondoWPB `fix/singer-island-schools` (the Palm Beach Shores label).
2. After deploy, confirm `outbound_school_click` and `school_directory_click` appear in GA4 Realtime on both sites.
3. Open the 5 bot-blocked school sites once by hand.
4. Photos for the cities listed in section 5.
5. Decision still open from earlier: how Meta Pixel and GA load (affects mobile TBT).
6. Re-measure mobile performance from a quiet machine or PageSpeed Insights.
7. Time-sensitive facts deliberately left out of the city pages:
   - Manalapan FDEP emergency order (deadline December 29, 2026).
   - Ocean Ridge's rename year (sources disagree: 1937 or 1939).
   - Juno Beach's sea turtle code section number (the Town form and FWC disagree).
