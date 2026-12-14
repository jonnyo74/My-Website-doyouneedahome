// Link audit for the private school directory.
//
//   npm run audit:private-schools              # every website, admissions and tuition link
//   npm run audit:private-schools -- --out dir # also writes private-schools-links.json there
//
// GETs each URL with a plain, self-identifying User-Agent, follows redirects, and reports:
//   broken   4xx/5xx (other than 401/403/429) or a network error -> exit 1
//   blocked  401/403/429: bot protection, needs a manual check in a browser
//   moved    a homepage that now lands on a different domain -> exit 1 (school may have rebranded or closed)
// See docs/private-schools-directory.md for what to do with each.
import fs from 'node:fs'
import path from 'node:path'
import { allSchoolLinks } from '../src/lib/privateSchools.ts'

const UA = 'doyouneedahome-link-audit/1.0' // honest UA: never pose as a browser to get past bot protection
const outIdx = process.argv.indexOf('--out')
const outDir = outIdx > -1 ? process.argv[outIdx + 1] : null
const root = (u) => new URL(u).hostname.replace(/^www\./, '').split('.').slice(-2).join('.')

async function check(url) {
  const ctl = new AbortController()
  const t = setTimeout(() => ctl.abort(), 25000)
  try {
    const r = await fetch(url, { redirect: 'follow', signal: ctl.signal, headers: { 'user-agent': UA, accept: 'text/html,*/*' } })
    return { status: r.status, finalUrl: r.url }
  } catch (e) {
    return { status: 0, finalUrl: url, error: String(e.cause?.code ?? e.name ?? e) }
  } finally {
    clearTimeout(t)
  }
}

const links = allSchoolLinks()
const results = []
let i = 0
async function worker() {
  while (i < links.length) {
    const l = links[i++]
    let r = await check(l.url)
    if (r.status === 0 || r.status >= 500) r = await check(l.url) // one retry for flaky hosts
    const blocked = [401, 403, 429].includes(r.status)
    const broken = !blocked && (r.status === 0 || r.status >= 400)
    const moved = !broken && !blocked && l.kind === 'website' && root(r.finalUrl) !== root(l.url)
    results.push({ ...l, ...r, verdict: broken ? 'broken' : blocked ? 'blocked' : moved ? 'moved' : 'ok' })
  }
}
await Promise.all(Array.from({ length: 8 }, worker))

results.sort((a, b) => a.id.localeCompare(b.id) || a.kind.localeCompare(b.kind))
const count = (v) => results.filter((r) => r.verdict === v)
console.log(`Checked ${results.length} links: ok ${count('ok').length}, blocked ${count('blocked').length}, moved ${count('moved').length}, broken ${count('broken').length}`)
for (const v of ['broken', 'moved', 'blocked']) {
  for (const r of count(v)) console.log(`${v.toUpperCase().padEnd(8)} ${r.id} ${r.kind} ${r.status} ${r.url}${r.finalUrl !== r.url ? ` -> ${r.finalUrl}` : ''}${r.error ? ` (${r.error})` : ''}`)
}
if (outDir) {
  fs.mkdirSync(outDir, { recursive: true })
  fs.writeFileSync(path.join(outDir, 'private-schools-links.json'), JSON.stringify({ checkedAt: new Date().toISOString(), results }, null, 2))
}
process.exit(count('broken').length || count('moved').length ? 1 : 0)
