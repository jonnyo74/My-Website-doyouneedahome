# Private school directory: data and maintenance

The directory is the only place on either site that names private schools. It
publishes facts that each school states about itself and links to the school's
own pages. It never ranks, rates or recommends, and never publishes tuition
figures.

| Piece | Where |
|---|---|
| Dataset | `src/lib/privateSchools.json` (one record per school) |
| Types, areas, filters, description builder | `src/lib/privateSchools.ts` |
| Guard (in `npm test`) | `scripts/private-schools.test.mjs` |
| Link audit | `npm run audit:private-schools` (`scripts/check-private-schools.mjs`) |
| Build-time import from research | `scripts/build-private-schools.mjs` |
| CondoWPB copy | `src/data/privateSchools.json` in the CondoWPB repo, synced from this file. See "CondoWPB" below. |

## Scope (decided by John, December 14, 2026)

Included:
- **Every school in the Florida DOE private school survey list** for the Palm Beach and Martin districts (<https://web09.fldoe.org/PrivateSchoolDirectory/>) that meets all of these:
  - serves at least one grade from 1 to 12, and
  - has an in-person campus in Palm Beach or Martin County, and
  - has an official website that confirms it is operating.

Excluded:
- Pre-K-only and kindergarten-only programs.
- Online and virtual schools.
- Tutoring centers that file as schools.
- Home-education umbrella schools.
- Entries with an out-of-county address.
- Schools with no official website. A Facebook page does not count.
- Closed schools.

**Two schools are included although they are not on the DOE Palm Beach list.** Each record carries a `note` saying why:
- Saint Andrew's School (Boca Raton) does not appear in the survey list.
- Pine Crest School files one survey entry under its Fort Lauderdale campus, so its Boca Raton campus is not listed separately.

The DOE states that it does not verify survey data, and that inclusion does not mean approval or accreditation. We therefore never rely on DOE fields on their own: every published fact comes from the school's own site.

## A record

| Field | Rule |
|---|---|
| `name` | As the school writes it. |
| `doeIds` | DOE survey numbers. More than one when the DOE lists campuses separately. |
| `county` | Stated, never inferred from a mailing city. Martin County schools always file under the Martin area. |
| `campuses` | Street and city as the school's site shows them. |
| `gradeLabel`, `gradeMin`, `gradeMax` | From the school's site. PK = -1, K = 0. |
| `models` | Only labels from the fixed list in `privateSchools.ts`, and only when the school's site supports them. |
| `affiliation` | Only when the school's own site states one, in its wording. |
| `programs` | Up to four named academic programs (IB, AP, dual enrollment, Montessori levels), each with the official page it came from. |
| `website`, `admissionsUrl`, `tuitionUrl` | Official pages only. The admissions and tuition links may sit on the school's admissions platform (Ravenna, Blackbaud, FACTS and similar). `null` when the school publishes none. |
| `verifiedOn` | The date the record was last checked against the school's site. |
| `sourceUrls` | The official pages read. Third-party directories are not sources. |

Descriptions are not stored. `describe()` composes one plain sentence from the fields, so the wording is original and follows the facts.

## Never

- **Rank, rate or praise.** "Best", "top", "elite", "prestigious", "desirable", "award-winning" and similar words are blocked by the test.
- **Put tuition amounts in the dataset.** Link to the school's tuition page instead.
- **Copy school marketing copy, logos or photographs.**
- **Link a school to a neighborhood, or a neighborhood to a school.**
  - Community pages keep the rule in `docs/schools-education.md`: no school names.
  - The directory is reached from the Schools & Education card and the site navigation.
  - It is not reached from copy that pairs a school with a place to live.
- **Imply that private school admission depends on where a buyer lives.** Public attendance boundaries are a separate question, answered only by the district locator.

## Re-verification

Run quarterly, and whenever a link audit fails.

1. Run `npm run audit:private-schools -- --out tmp`.
   - **broken:** the page is gone. Find the school's current page. If the school has closed, remove the record.
   - **moved:** the homepage now lands on another domain. Check for a rebrand, a merger or a closure.
   - **blocked:** the site refused the request (401, 403 or 429). Open the URL in a browser. It usually works there, so no change is needed.
2. Re-pull the DOE lists for Palm Beach (district 50) and Martin (district 43). Compare them with `doeIds` for schools that were added or dropped.
3. For every record touched, re-read the official pages, update the fields, and set `verifiedOn` to the date of the check. Never change `verifiedOn` without re-reading.
4. Run `npm test`, then sync the CondoWPB copy.

## CondoWPB

CondoWPB publishes its own directory with its own introduction, ordering and emphasis:
- West Palm Beach and Palm Beach first.
- Then the north county.
- Then the rest of the county.

Martin County is not published there. Its data file is a copy of the records it publishes, made by its own sync script, so both sites carry the same verified facts and verification dates. When this file changes, run the CondoWPB sync and open a PR there too.
