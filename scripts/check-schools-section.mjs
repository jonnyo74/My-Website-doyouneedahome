// Crawl a running site and check the Schools & Education section on every
// community page: exactly one per page, all three links present, and each page
// points at the district, GreatSchools city and directory area its slug maps to.
//
//   npm run audit:schools -- http://localhost:3000          # structure on every page
//   npm run audit:schools -- http://localhost:3000 --live   # also fetch every outbound URL
//
// Exits non-zero on any failure, so it can gate a deploy.
import fs from 'node:fs'
import { spawnSync } from 'node:child_process'
import { CITY_PLACES, DISTRICTS, allSchoolsUrls, greatSchoolsUrl, privateDirectoryHref, schoolsPlace } from '../src/lib/schools.ts'

const args = process.argv.slice(2)
const base = (args.find((a) => a.startsWith('http')) ?? 'http://localhost:3000').replace(/\/$/, '')
const live = args.includes('--live')
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'

const src = fs.readFileSync(new URL('../src/lib/communities.ts', import.meta.url), 'utf8')
const parentOf = new Map()
for (const m of src.matchAll(/^    slug: '([^']+)',[\s\S]*?^    linkedNeighborhoods: \[([^\]]*)\]/gm))
  if (CITY_PLACES[m[1]]) for (const k of m[2].matchAll(/'([^']+)'/g)) parentOf.set(k[1], m[1])

const sitemap = await (await fetch(`${base}/sitemap.xml`)).text()
const slugs = [...new Set([...sitemap.matchAll(/\/communities\/([a-z0-9-]+)<\/loc>/g)].map((m) => m[1]))]
console.log(`${slugs.length} community pages in the sitemap`)

const problems = []
const rows = []
let ok = 0
for (const slug of slugs) {
  const res = await fetch(`${base}/communities/${slug}`, { headers: { 'user-agent': UA } })
  const html = await res.text()
  if (!res.ok) { problems.push(`${slug}: HTTP ${res.status}`); continue }
  const n = (html.match(/id="schools-education"/g) ?? []).length
  if (n !== 1) { problems.push(`${slug}: section appears ${n} times`); continue }
  const place = schoolsPlace(slug, parentOf.get(slug))
  if (!place) { problems.push(`${slug}: no place mapped in src/lib/schools.ts`); continue }
  const block = html.slice(html.indexOf('id="schools-education"'))
  const section = block.slice(0, block.indexOf('</section>'))
  const hrefs = [...section.matchAll(/href="([^"]+)"/g)].map((m) => m[1].replace(/&amp;/g, '&'))
  const wantGs = greatSchoolsUrl(place)
  const wantDistrict = DISTRICTS[place.district].locatorUrl
  if (!hrefs.includes(wantGs)) problems.push(`${slug}: missing GreatSchools link ${wantGs}`)
  else if (!hrefs.includes(wantDistrict)) problems.push(`${slug}: missing district link ${wantDistrict}`)
  else if (!hrefs.includes(privateDirectoryHref(place))) problems.push(`${slug}: missing private directory link ${privateDirectoryHref(place)}`)
  else if (!/target="_blank"[^>]*rel="noopener noreferrer"|rel="noopener noreferrer"[^>]*target="_blank"/.test(section)) problems.push(`${slug}: links lack target/rel`)
  else { ok++; rows.push([slug, place.district, wantGs]) }
}

if (live) {
  // curl, not fetch: palmbeachschools.org and browardschools.com answer 403 to Node's TLS fingerprint
  // but serve curl and real browsers normally.
  console.log(`fetching ${allSchoolsUrls().length} outbound URLs`)
  for (const url of allSchoolsUrls()) {
    const r = spawnSync('curl', ['-s', '-o', process.platform === 'win32' ? 'NUL' : '/dev/null', '-L', '-m', '30', '-A', UA, '-w', '%{http_code} %{url_effective}', url], { encoding: 'utf8' })
    const [code, finalUrl = ''] = (r.stdout ?? '').trim().split(' ')
    const generic = /greatschools\.org\/florida\/[a-z.-]+\/$/.test(url) && finalUrl.replace(/\/$/, '') === 'https://www.greatschools.org/florida'
    if (code !== '200') problems.push(`${url} -> HTTP ${code || 'no response'}`)
    else if (generic) problems.push(`${url} redirects to the generic Florida page`)
    else console.log(`  ok 200 ${url}${finalUrl !== url ? `  -> ${finalUrl.slice(0, 90)}` : ''}`)
  }
}

console.log(`${ok}/${slugs.length} pages have exactly one correct section`)
if (problems.length) { console.error(problems.map((p) => `FAIL ${p}`).join('\n')); process.exit(1) }
