// Builds src/lib/privateSchools.json from the research files in
// scripts/data/private-schools/:
//   candidates.json   DOE survey rows in scope (plus the two supplementary schools)
//   results/*.json    one verification record per candidate, read from official sites
//   overrides.json    hand corrections made during review, keyed by school id
//
// Only records with status "verified" are published. Candidates that share an
// official website (the DOE lists some campuses separately) become one school.
//
//   node scripts/build-private-schools.mjs [--verified-on YYYY-MM-DD]
import fs from 'node:fs'

const dir = new URL('./data/private-schools/', import.meta.url)
// Some research files were written with stray Windows-1252 bytes (an en dash as
// 0x96). Keep valid UTF-8 sequences and map any lone high byte through cp1252.
const CP1252 = { 0x91: '\u2018', 0x92: '\u2019', 0x93: '\u201c', 0x94: '\u201d', 0x96: '\u2013', 0x97: '\u2014', 0x85: '\u2026' }
function decode(buf) {
  let out = ''
  for (let i = 0; i < buf.length; ) {
    const b = buf[i]
    const len = b < 0x80 ? 1 : (b & 0xe0) === 0xc0 ? 2 : (b & 0xf0) === 0xe0 ? 3 : (b & 0xf8) === 0xf0 ? 4 : 0
    const ok = len > 0 && i + len <= buf.length && [...buf.subarray(i + 1, i + len)].every((x) => (x & 0xc0) === 0x80)
    if (ok) { out += buf.subarray(i, i + len).toString('utf8'); i += len } else { out += CP1252[b] ?? String.fromCharCode(b); i += 1 }
  }
  return out
}
const read = (p) => JSON.parse(decode(fs.readFileSync(new URL(p, dir))))
const gradeName = (g) => (g === -1 ? 'PK' : g === 0 ? 'K' : String(g))
const gradeLabel = (lo, hi) => (lo === hi ? gradeName(lo) : `${gradeName(lo)}\u2013${gradeName(hi)}`)
const verifiedOnIdx = process.argv.indexOf('--verified-on')
const VERIFIED_ON = verifiedOnIdx > -1 ? process.argv[verifiedOnIdx + 1] : new Date().toISOString().slice(0, 10)

const candidates = new Map(read('candidates.json').map((c) => [c.key, c]))
// batch*.json is the first pass; recheck*.json re-verifies some of the same
// schools and wins for any key it covers.
const resultFiles = fs.readdirSync(new URL('results/', dir)).filter((f) => /^(batch|recheck)\w*\.json$/.test(f))
  .sort((a, b) => (a.startsWith('recheck') - b.startsWith('recheck')) || a.localeCompare(b))
const byKey = new Map()
for (const f of resultFiles) for (const r of read(`results/${f}`)) byKey.set(r.key, r)
const results = [...byKey.values()]
const overrides = fs.existsSync(new URL('overrides.json', dir)) ? read('overrides.json') : {}

const title = (s) => s.toLowerCase().replace(/\b([a-z])/g, (m) => m.toUpperCase()).replace(/\bFl\b/, 'FL')
const slug = (s) => s.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/&/g, ' and ').replace(/['’.]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const normUrl = (u) => (u ? u.replace(/^http:\/\//, 'https://').replace(/#.*$/, '') : null)
const siteKey = (u) => normUrl(u).replace(/^https:\/\/(www\.)?/, '').replace(/\/+$/, '').toLowerCase()

/** "123 Main St, Boca Raton, FL 33431" or the DOE pair -> { street, city, zip } */
function parseAddress(raw, fallbackCsz) {
  // Some DOE rows carry an encoded line break ("Way North&#xA;Suite 150").
  const text = raw && raw.replace(/&#x?(?:a|10);|\r?\n/gi, ', ').replace(/\s*,\s*,\s*/g, ', ')
  const m = text && text.match(/^(.*?),\s*([A-Za-z .'-]+?),?\s+(?:FL|Florida)\.?\s*(\d{5})?/)
  if (m) return { street: m[1].trim(), city: title(m[2].trim()), zip: m[3] }
  const f = (fallbackCsz || '').match(/^(.*?)\s+FL\.?\s*F?L?\s*(\d{5})/i)
  return { street: text ? text.trim() : '', city: f ? title(f[1].trim()) : '', zip: f?.[2] }
}
const CITY_FIX = { 'Royal Palm Bch': 'Royal Palm Beach', 'Lakeworth Beach': 'Lake Worth Beach', 'West Palm Beach Fl': 'West Palm Beach' }

const groups = new Map()
const skipped = []
for (const r of results) {
  const c = candidates.get(r.key)
  if (!c) throw new Error(`result ${r.key} has no candidate`)
  if (r.status === 'verified' && Number.isInteger(r.gradeMax) && r.gradeMax < 1) r.status = 'not-k12'
  if (r.status !== 'verified' || !r.website) {
    skipped.push({ key: r.key, doeName: c.doeName, status: r.status, notes: r.notes })
    continue
  }
  const k = siteKey(r.website)
  if (!groups.has(k)) groups.set(k, [])
  groups.get(k).push({ r, c })
}

const schools = []
for (const members of groups.values()) {
  // The fullest grade span names the group.
  members.sort((a, b) => (b.r.gradeMax - b.r.gradeMin) - (a.r.gradeMax - a.r.gradeMin))
  const { r, c } = members[0]
  const campuses = []
  for (const m of members) {
    const listed = m.r.campuses?.length ? m.r.campuses.map((x) => ({ label: x.label, ...parseAddress(x.address, m.c.cityStateZip) })) : [parseAddress(m.r.campusAddress || m.c.street + ', ' + m.c.cityStateZip, m.c.cityStateZip)]
    for (const cp of listed) {
      cp.city = CITY_FIX[cp.city] ?? cp.city
      if (!campuses.some((x) => x.street.toLowerCase() === cp.street.toLowerCase())) campuses.push(Object.fromEntries(Object.entries(cp).filter(([, v]) => v)))
    }
  }
  const rec = {
    id: slug(r.name),
    name: r.name.trim(),
    doeIds: [...new Set(members.map((m) => m.r.doeId || m.c.doeId).filter(Boolean))],
    county: c.county,
    campuses,
    gradeMin: Math.min(...members.map((m) => m.r.gradeMin)),
    gradeMax: Math.max(...members.map((m) => m.r.gradeMax)),
    models: [...new Set(members.flatMap((m) => m.r.model ?? []))],
    affiliation: r.affiliation ?? null,
    programs: (r.programs ?? []).slice(0, 4),
    website: normUrl(r.website),
    admissionsUrl: normUrl(r.admissionsUrl),
    tuitionUrl: normUrl(r.tuitionUrl),
    verifiedOn: VERIFIED_ON,
    sourceUrls: [...new Set(members.flatMap((m) => m.r.sourceUrls ?? []).map(normUrl))],
  }
  // The school's site refused automated reads, so the facts come from search-engine
  // snippets of its own pages. Published, but listed for a manual browser check.
  if (members.some((m) => /snippet/i.test(`${m.r.notes ?? ''}`))) rec.verifiedVia = 'search-snippets'
  // A uniform label from the numbers; the schools' own wording varies too much to publish as is.
  rec.gradeLabel = gradeLabel(rec.gradeMin, rec.gradeMax)
  if (c.supplementary) rec.note = c.supplementary
  Object.assign(rec, overrides[rec.id] ?? {})
  // An override of null removes the field (a note that no longer applies).
  for (const [k, v] of Object.entries(rec)) if (v === null && k === 'note') delete rec[k]
  if (rec.exclude) { skipped.push({ key: members.map((m) => m.r.key).join('+'), doeName: rec.name, status: 'excluded in review', notes: rec.exclude }); continue }
  schools.push(rec)
}

schools.sort((a, b) => a.name.localeCompare(b.name))
const out = { verifiedOn: VERIFIED_ON, schools }
fs.writeFileSync(new URL('../src/lib/privateSchools.json', import.meta.url), JSON.stringify(out, null, 2) + '\n')
fs.writeFileSync(new URL('skipped.json', dir), JSON.stringify(skipped, null, 2) + '\n')
console.log(`published ${schools.length} schools from ${results.length} research records; skipped ${skipped.length}`)
const by = {}
for (const s of skipped) by[s.status] = (by[s.status] ?? 0) + 1
console.log('skipped by status', by)
