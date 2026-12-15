// Link audit for the private school directory.
//
//   npm run audit:private-schools              # every website, admissions and tuition link
//   npm run audit:private-schools -- --out dir # also writes private-schools-links.json there
//
// GETs each URL with a plain, self-identifying User-Agent, follows redirects, and reports:
//   broken   4xx/5xx (other than 401/403/429) or a network error -> exit 1
//   blocked  401/403/429: bot protection, needs a manual check in a browser
//   moved    a homepage that now lands on a different domain -> exit 1 (school may have rebranded or closed)
//   suspect  a 200 that reads like a soft 404 or a parked/for-sale domain, or an admissions or
//            tuition link that now drops to the homepage -> exit 1 (open it and fix or remove the link)
// See docs/private-schools-directory.md for what to do with each.
import fs from 'node:fs'
import path from 'node:path'
import { allSchoolLinks } from '../src/lib/privateSchools.ts'

const UA = 'doyouneedahome-link-audit/1.0' // honest UA: never pose as a browser to get past bot protection
const outIdx = process.argv.indexOf('--out')
const outDir = outIdx > -1 ? process.argv[outIdx + 1] : null
const root = (u) => new URL(u).hostname.replace(/^www\./, '').split('.').slice(-2).join('.')

// Words that mean the page is not the page: a soft 404, or a domain that lapsed.
const SOFT_404 = /<title[^>]*>[^<]*(page not found|404|not found|error)[^<]*<\/title>/i
const PARKED = /(this domain (is|may be) for sale|buy this domain|domain parking|parkingcrew|sedoparking|hugedomains|godaddy\.com\/domainsearch)/i
function softReason(html) {
  if (!html) return undefined
  if (SOFT_404.test(html)) return 'page reads as not found'
  if (PARKED.test(html)) return 'domain looks parked or for sale'
  return undefined
}

async function check(url) {
  const ctl = new AbortController()
  const t = setTimeout(() => ctl.abort(), 25000)
  try {
    const r = await fetch(url, { redirect: 'follow', signal: ctl.signal, headers: { 'user-agent': UA, accept: 'text/html,*/*' } })
    const html = r.ok && /html/i.test(r.headers.get('content-type') ?? '') ? (await r.text()).slice(0, 300000) : ''
    return { status: r.status, finalUrl: r.url, soft: softReason(html) }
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
    const toHome = l.kind !== 'website' && new URL(l.url).pathname.length > 1 && new URL(r.finalUrl).pathname === '/'
    const suspect = !broken && !blocked && !moved && (r.soft || toHome)
    if (toHome && !r.soft) r.soft = 'now redirects to the homepage'
    results.push({ ...l, ...r, verdict: broken ? 'broken' : blocked ? 'blocked' : moved ? 'moved' : suspect ? 'suspect' : 'ok' })
  }
}
await Promise.all(Array.from({ length: 8 }, worker))

results.sort((a, b) => a.id.localeCompare(b.id) || a.kind.localeCompare(b.kind))
const count = (v) => results.filter((r) => r.verdict === v)
console.log(`Checked ${results.length} links: ok ${count('ok').length}, blocked ${count('blocked').length}, moved ${count('moved').length}, suspect ${count('suspect').length}, broken ${count('broken').length}`)
for (const v of ['broken', 'moved', 'suspect', 'blocked']) {
  for (const r of count(v)) console.log(`${v.toUpperCase().padEnd(8)} ${r.id} ${r.kind} ${r.status} ${r.url}${r.finalUrl !== r.url ? ` -> ${r.finalUrl}` : ''}${r.error ? ` (${r.error})` : ''}${r.soft ? ` (${r.soft})` : ''}`)
}
if (outDir) {
  fs.mkdirSync(outDir, { recursive: true })
  fs.writeFileSync(path.join(outDir, 'private-schools-links.json'), JSON.stringify({ checkedAt: new Date().toISOString(), results }, null, 2))
}
process.exit(count('broken').length || count('moved').length || count('suspect').length ? 1 : 0)
