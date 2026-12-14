# Schools & Education section

Every community page carries one Schools & Education section. It is two ordinary
outbound links, a link to this site's private school directory, and a disclaimer. It
is the only place a community page talks about schools.

Component: `src/components/SchoolsEducation.tsx`. Routing table: `src/lib/schools.ts`.
Guard: `scripts/schools-section.test.mjs` (in `npm test`). Live check:
`scripts/check-schools-section.mjs` (`npm run audit:schools`).

## What it is

- **GreatSchools.org** card: links to the GreatSchools page for the city the area
  sits in ("Explore Palm Beach Gardens schools on GreatSchools.org").
- **Official School District Locator** card: links to the school district's own
  address lookup ("Check an address with the School District of Palm Beach County").
- **Private School Directory** card: links to `/private-schools`, opened at the
  directory area the page is in ("Explore Our Private School Directory").
  `privateDirectoryHref()` in `schools.ts` picks the area from the place's district
  and city: Martin County places (Hobe Sound, Stuart, Jupiter Island, Pennock
  Preserve...) open the Martin County area whatever their mailing city; Palm Beach
  County places open the area their city is grouped under; St. Lucie and Broward
  places open the top of the directory, which does not cover those counties. The
  directory's own scope and data: `docs/private-schools-directory.md`.
- The fixed disclaimer: attendance boundaries and enrollment eligibility change;
  buyers verify by property address with the applicable district. A second sentence
  says private school admission is decided by each school, not by property address.

The cards respond to the width of the section, not the window (a container
query), because the inline variant sits in a narrower column: three across from
42rem, two with the directory card full width underneath from 32rem, stacked
below that. `schools.ts` imports only `privateSchoolAreas.ts`, never the school records:
some page templates are client components, and the dataset must stay out of the
browser bundle.

## What never goes on a community page

No school names, no assignments ("zoned to", "feeds into"), no grades or ratings,
no rankings, no "good", "top", "A-rated", "sought-after" or "quality" schools, no
guarantee of enrollment. Each one goes stale, and school-quality language aimed at
a neighborhood reads as steering under the Fair Housing Act. The section links to
sources that carry the facts and keeps none of its own.

That covers copy in `communities.ts`, `agentQuotes.ts`, the bespoke landing
libraries (`avenir.ts`, `alton.ts`, club pages) and any new `highlights`,
`quickFacts`, `lifestyle` or FAQ text. A neutral pointer to the district locator
("check the address with the district's Find My School tool") is fine; a named school
is not. `schoolList` and `schoolOverview` no longer exist on `CommunityItem`.

Not covered by this rule: blog articles (`articles.ts`), which have their own
editorial pass, and listing pages (`/listings/[slug]`), which show the assigned
schools the MLS record carries for that one address with a verify-with-the-district
note. If either is rewritten, keep the same two rules: no ratings, no steering.

## Adding a community page

1. Add the community to `communities.ts` as usual. If it has a parent city,
   put it in that city's `linkedNeighborhoods`. The generic template at
   `src/app/communities/[slug]/page.tsx` then renders the section on its own.
2. If the page is not in `linkedNeighborhoods` and its slug does not end in
   `-pga-national` or `-avenir`, add it to `PLACE_OVERRIDES` or `SUFFIX_CITIES` in
   `src/lib/schools.ts`. `npm test` fails with the slug name until you do.
3. If you build a bespoke landing component, render
   `<SchoolsEducation slug="..." parentCitySlug="..." />` once, before the FAQs
   (or before the inquiry form if there are no FAQs), and add the component name
   to `BESPOKE` in `scripts/schools-section.test.mjs`. The test fails if a landing
   in the community route is missing from that list or renders the section other
   than once.

## Idempotency

The section has one fixed id, `schools-education`. The test asserts each template
renders `<SchoolsEducation` exactly once, and the live check counts the id on every
page. To re-run the rollout, run those; never paste the section in by hand.

## County and district

County is stated per place in `schools.ts`, never inferred from a mailing address.
A Jupiter or Tequesta mailing address can sit in Martin County, and the Town of
Jupiter Island is in Martin County although its parent city here is Jupiter. Places
near a county line (`alsoCheck`) show a second locator with a plain note that the
district follows where the property sits.

| District | Locator |
|---|---|
| School District of Palm Beach County | https://www.palmbeachschools.org/students-parents/find-my-school |
| Martin County School District | https://www.martinschools.org/page/attendance-boundaries |
| St. Lucie Public Schools | https://www.stlucie.k12.fl.us/departments/student-assignment/ |
| Broward County Public Schools | https://www.browardschools.com/School-locator |

No community page is in Broward today; it is mapped so the next one needs no code.

The Palm Beach URL redirects to the district's Planning GIS lookup, which is why it is
used instead of the portal URL: the portal's id can change. The district site
returns 403 to a request with no browser User-Agent; with one, it answers.

## GreatSchools

URLs are `https://www.greatschools.org/florida/<city>/`. A city GreatSchools does not
have does not 404: it 301s to the generic Florida page. So the slug map in
`schools.ts` is explicit and was checked against live responses, and
`npm run audit:schools -- <base-url> --live` fails any city URL that now redirects to
the Florida page. Known cases: Port St. Lucie is `port-st.-lucie` (with the period),
Singer Island is filed under `riviera-beach`. Westlake, Port Salerno, Ocean Ridge,
Manalapan and Jupiter Island have no GreatSchools page and use the Florida page; we do
not point them at a neighbouring city, which would assert a school relationship we
cannot support.

No scraping, no embedded widget, no API: plain links only.

## Maintenance

Re-run `npm run audit:schools -- https://www.doyouneedahome.com --live` after any
change to `schools.ts`, after a district redesigns its site, and once a quarter. A
failing locator is fixed in the `DISTRICTS` table in one place.
