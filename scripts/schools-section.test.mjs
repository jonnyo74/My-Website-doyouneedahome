// Guards the Schools & Education section: every community page gets exactly one,
// it links to the right place, and no page carries school names, ratings or
// assignments of its own. See docs/schools-education.md.
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {
  CITY_PLACES, DISTRICTS, PLACE_OVERRIDES, allSchoolsUrls, greatSchoolsUrl, privateDirectoryHref, schoolsPlace, GREATSCHOOLS_FLORIDA,
} from '../src/lib/schools.ts'

const read = (p) => fs.readFileSync(new URL(`../${p}`, import.meta.url), 'utf8')
const communitiesSrc = read('src/lib/communities.ts')

// Slugs and parent cities straight from the data file, so a new community that is
// not mapped fails here rather than shipping without a section.
const slugs = [...communitiesSrc.matchAll(/^    slug: '([^']+)',/gm)].map((m) => m[1])
const parentOf = new Map()
for (const m of communitiesSrc.matchAll(/^    slug: '([^']+)',[\s\S]*?^    linkedNeighborhoods: \[([^\]]*)\]/gm)) {
  // only trust the nearest linkedNeighborhoods after a city slug
  const kids = [...m[2].matchAll(/'([^']+)'/g)].map((k) => k[1])
  if (CITY_PLACES[m[1]]) for (const k of kids) parentOf.set(k, m[1])
}

test('community data was parsed', () => {
  assert.ok(slugs.length >= 110, `found ${slugs.length} slugs`)
  assert.ok(parentOf.get('abacoa') === 'jupiter')
})

test('every community page resolves to a school place', () => {
  const missing = slugs.filter((s) => !schoolsPlace(s, parentOf.get(s)))
  assert.deepEqual(missing, [], `add these to src/lib/schools.ts: ${missing.join(', ')}`)
})

test('county is explicit, never inferred from a mailing address', () => {
  assert.equal(schoolsPlace('stuart').district, 'martin')
  assert.equal(schoolsPlace('palm-city').district, 'martin')
  assert.equal(schoolsPlace('hobe-sound').district, 'martin')
  assert.equal(schoolsPlace('port-salerno').district, 'martin')
  assert.equal(schoolsPlace('port-st-lucie').district, 'st-lucie')
  // Jupiter Island is a Martin County town even though its parent city here is Jupiter.
  assert.equal(schoolsPlace('jupiter-island', 'jupiter').district, 'martin')
  assert.equal(schoolsPlace('abacoa', 'jupiter').district, 'palm-beach')
  assert.equal(schoolsPlace('preston-estates-pga-national').district, 'palm-beach')
  assert.equal(schoolsPlace('apex-avenir').district, 'palm-beach')
  for (const slug of ['tequesta', 'jupiter', 'hobe-sound']) assert.ok(schoolsPlace(slug).alsoCheck, `${slug} sits near a county line`)
})

test('links go to the city page when GreatSchools has one, and the Florida page otherwise', () => {
  assert.equal(greatSchoolsUrl(CITY_PLACES['palm-beach-gardens']), 'https://www.greatschools.org/florida/palm-beach-gardens/')
  assert.equal(greatSchoolsUrl(CITY_PLACES['port-st-lucie']), 'https://www.greatschools.org/florida/port-st.-lucie/')
  assert.equal(greatSchoolsUrl(CITY_PLACES['singer-island']), 'https://www.greatschools.org/florida/riviera-beach/')
  for (const slug of ['westlake', 'port-salerno', 'ocean-ridge', 'manalapan']) assert.equal(greatSchoolsUrl(CITY_PLACES[slug]), GREATSCHOOLS_FLORIDA)
  assert.equal(greatSchoolsUrl(PLACE_OVERRIDES['jupiter-island']), GREATSCHOOLS_FLORIDA)
})

test('every outbound URL is https and the four counties are covered', () => {
  for (const u of allSchoolsUrls()) assert.match(u, /^https:\/\//)
  assert.deepEqual(Object.keys(DISTRICTS).sort(), ['broward', 'martin', 'palm-beach', 'st-lucie'])
})

const BESPOKE = [
  'AbacoaLanding', 'AbacoaVillageLanding', 'AdmiralsCoveLanding', 'AltonLanding', 'ArtistryLanding', 'AvenirLanding', 'AvenirHoodLanding', 'BallenIslesLanding',
  'BearsClubLanding', 'EastpointeLanding', 'FrenchmansCreekLanding', 'HistoricWpbLanding', 'IbisLanding', 'JonathansLandingLanding', 'JupiterCountryClubLanding',
  'JupiterInletColonyLanding', 'LocalGuideLanding', 'LoxahatcheeClubLanding', 'MirasolLanding', 'OldPalmLanding', 'PantherNationalLanding', 'PgaNationalLanding',
  'PgaNeighborhoodLanding', 'SonomaIslesLanding', 'TrumpNationalLanding',
  'templates/CategoryPage', 'templates/CityHub', 'templates/CommunityPage', 'templates/MasterHub', 'templates/SubCommunity',
]

test('every page template renders the section exactly once (idempotent)', () => {
  for (const f of BESPOKE) {
    const src = read(`src/components/${f}.tsx`)
    assert.equal(src.match(/<SchoolsEducation\b/g)?.length, 1, `${f} renders it ${src.match(/<SchoolsEducation\b/g)?.length ?? 0} times`)
    assert.match(src, /import SchoolsEducation from '@\/components\/SchoolsEducation'/, `${f} imports it`)
  }
  const page = read('src/app/communities/[slug]/page.tsx')
  assert.equal(page.match(/<SchoolsEducation\b/g)?.length, 1, 'generic community template')
})

test('every bespoke landing in the community route is covered', () => {
  const page = read('src/app/communities/[slug]/page.tsx')
  const used = [...page.matchAll(/return <([A-Za-z]+Landing)\b/g)].map((m) => m[1])
  assert.ok(used.length >= 20)
  const uncovered = used.filter((n) => !BESPOKE.includes(n))
  assert.deepEqual(uncovered, [], 'a new landing must render <SchoolsEducation> and be listed in BESPOKE')
})

test('the component has one fixed id, opens links in a new tab safely and carries the disclaimer', () => {
  const src = read('src/components/SchoolsEducation.tsx')
  assert.match(src, /SCHOOLS_SECTION_ID = 'schools-education'/)
  assert.match(src, /target: '_blank', rel: 'noopener noreferrer'/)
  assert.match(src, /School attendance boundaries and enrollment eligibility are subject to change/)
  assert.match(src, /independently verify school\s+assignments by property address/)
  assert.match(src, /Private school admission is decided by each school, not by\s+property address/)
})

test('the private directory card opens the area the page is in, by county, not mailing city', () => {
  const href = (slug, parent) => privateDirectoryHref(schoolsPlace(slug, parent))
  assert.equal(href('jupiter'), '/private-schools#area-north-county')
  assert.equal(href('abacoa', 'jupiter'), '/private-schools#area-north-county')
  assert.equal(href('preston-estates-pga-national'), '/private-schools#area-north-county')
  assert.equal(href('singer-island'), '/private-schools#area-central')
  assert.equal(href('wellington'), '/private-schools#area-western')
  assert.equal(href('ocean-ridge'), '/private-schools#area-south-county')
  // Martin County places open the Martin County area, whatever the mailing city.
  assert.equal(href('jupiter-island', 'jupiter'), '/private-schools#area-martin')
  assert.equal(href('prado'), '/private-schools#area-martin')
  for (const slug of ['hobe-sound', 'stuart', 'palm-city', 'port-salerno']) assert.equal(href(slug), '/private-schools#area-martin', slug)
  // The directory covers Palm Beach and Martin only, so St. Lucie gets the top of the page.
  assert.equal(href('port-st-lucie'), '/private-schools')
  // Every Palm Beach County place lands on an area, so no page falls back by accident.
  for (const [k, p] of [...Object.entries(CITY_PLACES), ...Object.entries(PLACE_OVERRIDES)])
    if (p.district === 'palm-beach') assert.match(privateDirectoryHref(p), /#area-/, `${k} has no directory area`)
})

test('the component renders three cards with the directory link', () => {
  const src = read('src/components/SchoolsEducation.tsx')
  assert.equal(src.match(/className=\{(cardCls|`\$\{cardCls\}[^`]*`)\}/g)?.length, 3)
  assert.match(src, /Explore Private Schools/)
  assert.match(src, /href=\{privateDirectoryHref\(place\)\}/)
  // The card must not pull the school records into client bundles: schools.ts may
  // only import the data-free areas module.
  assert.doesNotMatch(read('src/lib/schools.ts'), /from '\.\/privateSchools(\.ts)?'/)
  assert.doesNotMatch(read('src/lib/privateSchoolAreas.ts'), /from '[^']*privateSchools(\.json|\.ts)?'/)
})

test('no community page carries school lists, ratings, rankings or assignments of its own', () => {
  assert.ok(!/schoolList|schoolOverview/.test(communitiesSrc), 'communities.ts still has school lists')
  const copy = [communitiesSrc, read('src/lib/agentQuotes.ts')].join('\n')
  assert.ok(!/A-rated|best schools?|top schools?|(top|highly)[- ]rated schools?|strongest public school|school zoning|zoned to|school pipeline|high marks|school access/i.test(copy), 'school rating language found: ' + (copy.match(/A-rated|best schools?|top schools?|(top|highly)[- ]rated schools?|strongest public school|school zoning|zoned to|school pipeline|high marks|school access/i) || [])[0])
  const comp = read('src/components/SchoolsEducation.tsx') + read('src/lib/schools.ts')
  assert.doesNotMatch(comp.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, ''), /\b(rating|ranked|ranking|best|top-rated|zoned)\b/i)
})

test('clicks on the section are counted, with the same id and no visitor data', () => {
  const tracker = read('src/components/SchoolsClickTracker.tsx')
  assert.match(tracker, /SCHOOLS_SECTION_ID = 'schools-education'/)
  assert.match(tracker, /'school_directory_click'/)
  assert.match(tracker, /'outbound_school_click'/)
  assert.doesNotMatch(tracker, /email|phone|name:/i)
  const layout = read('src/app/layout.tsx')
  assert.match(layout, /<SchoolsClickTracker \/>/)
})
