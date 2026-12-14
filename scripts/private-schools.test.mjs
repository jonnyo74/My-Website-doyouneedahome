// Guards the private school dataset (src/lib/privateSchools.json).
// Facts only, official links only, no rankings or quality words, no tuition
// figures. See docs/private-schools-directory.md.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import {
  DATA, SCHOOLS, AREAS, areaOf, knownCity, describe, servesBand, affiliationGroup, allSchoolLinks, formatStreet,
} from '../src/lib/privateSchools.ts'

const MODELS = new Set([
  'independent college-prep', 'faith-based', 'Montessori', 'Waldorf', 'classical', 'International Baccalaureate',
  'bilingual / international', 'learning differences / special education', 'arts-focused',
  'small-group / individualized', 'boarding', 'single-sex', 'STEM-focused', 'athletics-focused',
])

// Words that rank or praise. A directory that uses them stops being neutral.
const LOADED = /\b(best|top[- ]rated|top|elite|premier|prestigious|finest|leading (school|academy|provider|institution)|excellent|excellence|superior|desirable|exclusive|award[- ]winning|#1|number one|highly rated|rated|ranking|ranked|world[- ]class)\b/i

// Hosts that schools use for admissions and tuition forms on their behalf.
const PLATFORMS = /(^|\.)(ravennahub\.com|ravenna-hub\.com|myschoolapp\.com|blackbaud\.com|finalsite\.com|finalsite\.net|factsmgt\.com|factsmgt\.net|schooladmin\.com|smart\.tuition|smarttuition\.com|sycamoreschool\.com|veracross\.com|opennetworks\.org|schoolmint\.net|jotform\.com|google\.com|wufoo\.com|praxi\.com|sycamoreeducation\.com|gomembers\.com|campusschoolsoftware\.com|schoolsoftware\.com|renweb\.com|geniussis\.com)$/

const root = (u) => new URL(u).hostname.replace(/^www\./, '').split('.').slice(-2).join('.')
const sameSiteOrPlatform = (u, site) => root(u) === root(site) || PLATFORMS.test(new URL(u).hostname)
const iso = /^\d{4}-\d{2}-\d{2}$/
const TODAY = new Date().toISOString().slice(0, 10)

test('dataset has records and a verification date', () => {
  assert.match(DATA.verifiedOn, iso)
  assert.ok(SCHOOLS.length >= 50, `only ${SCHOOLS.length} schools`)
})

test('ids are unique and URL-safe', () => {
  const ids = SCHOOLS.map((s) => s.id)
  assert.equal(new Set(ids).size, ids.length, 'duplicate id')
  for (const id of ids) assert.match(id, /^[a-z0-9]+(-[a-z0-9]+)*$/)
})

test('every record is complete, in scope and dated', () => {
  for (const s of SCHOOLS) {
    const at = `${s.id}:`
    assert.ok(s.name.trim(), `${at} name`)
    assert.ok(['Palm Beach', 'Martin'].includes(s.county), `${at} county ${s.county}`)
    assert.ok(s.campuses.length >= 1, `${at} campus`)
    for (const c of s.campuses) assert.ok(c.street && c.city, `${at} campus street/city`)
    if (s.county === 'Palm Beach') assert.ok(knownCity(s.campuses[0].city), `${at} unmapped city "${s.campuses[0].city}" — add it to PBC_AREA_BY_CITY`)
    assert.ok(areaOf(s), `${at} no area`)
    assert.ok(Number.isInteger(s.gradeMin) && Number.isInteger(s.gradeMax), `${at} grades`)
    assert.ok(s.gradeMin >= -1 && s.gradeMin <= s.gradeMax && s.gradeMax <= 12, `${at} grade span`)
    // Scope: K–12 schools. A pre-K-only program is out of scope.
    assert.ok(s.gradeMax >= 1, `${at} pre-K/K only is out of scope`)
    assert.ok(s.gradeLabel.trim(), `${at} gradeLabel`)
    for (const m of s.models) assert.ok(MODELS.has(m), `${at} unknown model "${m}"`)
    assert.match(s.verifiedOn, iso, `${at} verifiedOn`)
    assert.ok(s.verifiedOn <= TODAY, `${at} verifiedOn in the future`)
    assert.ok(s.doeIds.length > 0 || s.note, `${at} not in the DOE list and no note saying why it is included`)
    assert.ok(s.sourceUrls.length >= 1, `${at} sourceUrls`)
  }
})

test('links are https and official', () => {
  const errors = []
  const check = (ok, msg) => { if (!ok) errors.push(msg) }
  for (const s of SCHOOLS) {
    const at = `${s.id}:`
    check(/^https:\/\//.test(s.website), `${at} website not https`)
    for (const [k, u] of [['admissions', s.admissionsUrl], ['tuition', s.tuitionUrl]]) {
      if (!u) continue
      check(/^https:\/\//.test(u), `${at} ${k} not https`)
      check(sameSiteOrPlatform(u, s.website), `${at} ${k} URL ${u} is not on the school's site or a known admissions platform`)
    }
    for (const p of s.programs) check(sameSiteOrPlatform(p.sourceUrl, s.website), `${at} program source ${p.sourceUrl} is not the school's own site`)
    for (const u of s.sourceUrls) check(!/greatschools|niche\.com|privateschoolreview|facebook|yelp|usnews/.test(new URL(u).hostname), `${at} third-party source ${u}`)
  }
  assert.deepEqual(errors, [])
})

test('no rankings, praise or tuition figures anywhere in published text', () => {
  const errors = []
  for (const s of SCHOOLS) {
    const text = [describe(s), s.affiliation ?? '', s.gradeLabel, ...s.programs.map((p) => p.label), s.note ?? ''].join(' | ')
    if (LOADED.test(text)) errors.push(`${s.id}: loaded wording "${text.match(LOADED)[0]}" in "${text}"`)
    if (/\$\s?\d/.test(text)) errors.push(`${s.id}: dollar figure`)
  }
  assert.deepEqual(errors, [])
})

test('helpers: bands, affiliation groups and areas behave', () => {
  const k12 = { gradeMin: -1, gradeMax: 12 }
  assert.ok(servesBand(k12, 'elementary') && servesBand(k12, 'middle') && servesBand(k12, 'high'))
  assert.ok(!servesBand({ gradeMin: 9, gradeMax: 12 }, 'middle'))
  assert.equal(affiliationGroup({ affiliation: 'Catholic (Diocese of Palm Beach)' }), 'Catholic')
  assert.equal(affiliationGroup({ affiliation: null }), 'none')
  assert.equal(Object.keys(AREAS).length, 6)
  // County comes from the record: a Martin County school is never filed under a Palm Beach area.
  for (const s of SCHOOLS.filter((x) => x.county === 'Martin')) assert.equal(areaOf(s), 'martin')
})

test('every published link is listed for the audit', () => {
  const links = allSchoolLinks()
  assert.ok(links.length >= SCHOOLS.length)
  assert.equal(links.filter((l) => l.kind === 'website').length, SCHOOLS.length)
})

test('DOE capitals are printed as ordinary addresses', () => {
  assert.equal(formatStreet('2481 NW 2ND AVE.'), '2481 NW 2nd Ave.')
  assert.equal(formatStreet('4101 PGA BLVD'), '4101 PGA Blvd')
  assert.equal(formatStreet("1 O'BRIEN WAY"), "1 O'Brien Way")
  assert.equal(formatStreet('6100 Hypoluxo Rd'), '6100 Hypoluxo Rd')
  for (const s of SCHOOLS) for (const c of s.campuses) assert.doesNotMatch(c.street, /&#|\n/, `${s.id}: encoded character in "${c.street}"`)
})

// The directory page and its filter component carry their own copy. Brand names
// are the only allowed exception to the loaded-word list.
test('directory page copy is neutral and the page is linked', () => {
  for (const f of ['src/app/private-schools/page.tsx', 'src/components/privateSchools/PrivateSchoolDirectory.tsx']) {
    const copy = readFileSync(f, 'utf8')
      .replace(/className=(?:"[^"]*"|\{[^}]*\})/g, '')
      .replace(/Premier\s+Brokers\s+International/g, '')
    const hit = copy.match(LOADED)
    assert.equal(hit, null, `${f}: loaded wording "${hit?.[0]}"`)
    assert.doesNotMatch(copy, /\$\s?\d/, `${f}: dollar figure`)
  }
  assert.match(readFileSync('src/app/sitemap.ts', 'utf8'), /\/private-schools`/)
  assert.match(readFileSync('src/components/Footer.tsx', 'utf8'), /href: '\/private-schools'/)
})
