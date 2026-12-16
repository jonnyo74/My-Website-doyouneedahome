// Sitewide consistency audit: crawls every URL in the sitemap of a running
// site (production by default) and checks the rendered HTML, not the source.
//
//   node scripts/audit-site.mjs                              # production
//   node scripts/audit-site.mjs http://localhost:3000        # local build
//   node scripts/audit-site.mjs <base> --out <dir>           # also write JSON + Markdown
//
// What it checks, and the priority each finding gets:
//   P0  page in the sitemap does not return 200; page in the sitemap is noindex;
//       broken internal link on more than five pages
//   P1  missing/duplicate title, missing canonical or canonical pointing elsewhere,
//       missing or multiple H1, broken internal link, broken image, staging or
//       localhost URL, placeholder text, invalid JSON-LD; on neighborhood pages:
//       no listings section, no fallback search link, no Schools & Education
//       block, no link to a city guide, orphaned (nothing on the site links to it)
//   P2  duplicate meta description, missing description/og:image/breadcrumbs,
//       a section heading above the listings, internal link to a redirect,
//       review date missing or older than a year, a long paragraph shared by
//       two or three neighborhood pages
//   P3  title or description length outside the usual range
//
// Exits 1 when any P0 or P1 is found. Read-only: it only issues GET requests.

import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const args = process.argv.slice(2)
const outIdx = args.indexOf('--out')
const outDir = outIdx >= 0 ? args[outIdx + 1] : null
const base = (args.find((a, i) => !a.startsWith('--') && (outIdx < 0 || i !== outIdx + 1)) ?? 'https://www.doyouneedahome.com').replace(/\/$/, '')
const PROD = 'https://www.doyouneedahome.com'
const CONCURRENCY = 6
const UA = 'dynah-site-audit/1.0'

const findings = []
const add = (priority, check, url, detail) => findings.push({ priority, check, url, detail })

async function get(url, { redirect = 'follow' } = {}) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, { redirect, headers: { 'user-agent': UA } })
      return res
    } catch (err) {
      if (attempt === 2) return { ok: false, status: 0, error: String(err), headers: new Headers(), text: async () => '' }
      await new Promise((r) => setTimeout(r, 500 * (attempt + 1)))
    }
  }
}

async function pool(items, fn) {
  const out = new Array(items.length)
  let i = 0
  await Promise.all(
    Array.from({ length: CONCURRENCY }, async () => {
      while (i < items.length) {
        const n = i++
        out[n] = await fn(items[n], n)
      }
    }),
  )
  return out
}

const decode = (s) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
const stripScripts = (html) => html.replace(/<script\b[\s\S]*?<\/script>/g, '').replace(/<style\b[\s\S]*?<\/style>/g, '')
const text = (html) => decode(html.replace(/<!-- -->/g, '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()
const attr = (tag, name) => tag.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1]

function toPath(href, pageUrl) {
  if (!href || /^(mailto|tel|sms|javascript|data):/i.test(href) || href.startsWith('#')) return null
  let u
  try {
    u = new URL(decode(href), pageUrl)
  } catch {
    return null
  }
  const host = u.host.replace(/^www\./, '')
  const ours = new Set([new URL(base).host.replace(/^www\./, ''), 'doyouneedahome.com'])
  if (!ours.has(host)) return null
  return u.pathname.replace(/\/$/, '') || '/'
}

// ------------------------------------------------------------------ crawl --

const sitemapRes = await get(`${base}/sitemap.xml`)
if (!sitemapRes.ok) throw new Error(`sitemap.xml returned ${sitemapRes.status}`)
const sitemap = await sitemapRes.text()
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname.replace(/\/$/, '') || '/')
if (paths.length < 100) throw new Error(`sitemap has only ${paths.length} URLs; refusing to report a clean audit on a partial crawl`)
console.log(`Crawling ${paths.length} sitemap URLs from ${base} ...`)

const pages = await pool(paths, async (path) => {
  const url = base + path
  const res = await get(url)
  const html = res.ok ? await res.text() : ''
  return { path, url, status: res.status, html }
})

// ------------------------------------------------------------- per page --

const titles = new Map()
const descriptions = new Map()
const inbound = new Map(paths.map((p) => [p, new Set()]))
const linkSources = new Map() // target path -> Set(source path)
const images = new Map() // src -> Set(source path)
const cityPaths = new Set()
const records = []

for (const page of pages) {
  const { path, url, status, html } = page
  if (status !== 200) {
    add('P0', 'status', path, `HTTP ${status}`)
    continue
  }
  const body = stripScripts(html)
  const head = html.slice(0, html.indexOf('</head>') + 7)
  const isCommunity = path.startsWith('/communities/')
  const isCity = isCommunity && />City(<!-- -->)? · /.test(body)
  if (isCity) cityPaths.add(path)

  const title = decode(head.match(/<title>([^<]*)<\/title>/)?.[1] ?? '').trim()
  const description = decode(head.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '').trim()
  const canonical = head.match(/<link rel="canonical" href="([^"]*)"/)?.[1]
  const robots = head.match(/<meta name="robots" content="([^"]*)"/)?.[1] ?? ''
  const ogImage = head.match(/<meta property="og:image" content="([^"]*)"/)?.[1]
  const h1s = [...body.matchAll(/<h1\b[\s\S]*?<\/h1>/g)].map((m) => text(m[0]))

  if (!title) add('P1', 'title', path, 'missing <title>')
  else {
    titles.set(title, [...(titles.get(title) ?? []), path])
    if (title.length > 70 || title.length < 20) add('P3', 'title-length', path, `${title.length} chars: ${title}`)
  }
  if (!description) add('P2', 'description', path, 'missing meta description')
  else {
    descriptions.set(description, [...(descriptions.get(description) ?? []), path])
    if (description.length > 170 || description.length < 70) add('P3', 'description-length', path, `${description.length} chars`)
  }
  if (!canonical) add('P1', 'canonical', path, 'missing canonical')
  else if (canonical.replace(/\/$/, '') !== (PROD + path).replace(/\/$/, '') && !(path === '/' && canonical === PROD))
    add('P1', 'canonical', path, `canonical points to ${canonical}`)
  if (/noindex/i.test(robots)) add('P0', 'robots', path, `sitemap page carries robots "${robots}"`)
  if (!ogImage) add('P2', 'og-image', path, 'no og:image')
  if (h1s.length === 0) add('P1', 'h1', path, 'no H1')
  if (h1s.length > 1) add('P1', 'h1', path, `${h1s.length} H1s: ${h1s.map((h) => h.slice(0, 50)).join(' | ')}`)

  // Structured data
  const ldBlocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1])
  const ldTypes = new Set()
  for (const raw of ldBlocks) {
    try {
      const walk = (o) => {
        if (Array.isArray(o)) return o.forEach(walk)
        if (o && typeof o === 'object') {
          if (o['@type']) [].concat(o['@type']).forEach((t) => ldTypes.add(t))
          Object.values(o).forEach(walk)
        }
      }
      walk(JSON.parse(raw))
    } catch {
      add('P1', 'json-ld', path, 'a JSON-LD block does not parse')
    }
  }
  for (const t of ['AggregateRating', 'Review']) if (ldTypes.has(t)) add('P2', 'json-ld', path, `JSON-LD carries ${t}: confirm it is supported by on-page content`)

  // Staging hosts and placeholders (visible text and attributes, scripts excluded)
  const staging = body.match(/https?:\/\/(localhost|127\.0\.0\.1|[a-z0-9-]+\.vercel\.app)[^"' <]*/i)
  if (staging) add('P1', 'staging-url', path, staging[0])
  const visible = text(body)
  const placeholder = visible.match(/lorem ipsum|\bTODO\b|\bTBD\b|\bFIXME\b|\[object Object\]|\bundefined\b|\bNaN\b|\{\{[^}]*\}\}|XX,XXX|\$X+\b/i)
  if (placeholder) {
    const at = visible.indexOf(placeholder[0])
    add('P1', 'placeholder', path, `"${visible.slice(Math.max(0, at - 50), at + 50)}"`)
  }

  // Links and images
  for (const m of body.matchAll(/<a\b[^>]*>/g)) {
    const target = toPath(attr(m[0], 'href'), url)
    if (!target || target === path) continue
    if (!linkSources.has(target)) linkSources.set(target, new Set())
    linkSources.get(target).add(path)
    if (inbound.has(target)) inbound.get(target).add(path)
  }
  for (const m of body.matchAll(/<img\b[^>]*>/g)) {
    let src = attr(m[0], 'src')
    if (!src) continue
    src = decode(src)
    if (src.startsWith('/_next/image')) src = decodeURIComponent(new URL(src, PROD).searchParams.get('url') ?? '')
    if (!src.startsWith('/')) continue
    if (!images.has(src)) images.set(src, new Set())
    images.get(src).add(path)
  }

  const record = { path, title, description, h1: h1s[0] ?? '', isCity, ldTypes: [...ldTypes] }
  records.push(record)

  if (!isCommunity || isCity) continue

  // ------------------------------------------- neighborhood-page standard --
  const listingsAt = body.search(/<section[^>]*\bid="listings"/)
  const hasFeed = /YLOPO_resultsWidget|Loading homes for sale/.test(html)
  record.hasListings = listingsAt >= 0
  record.hasFeed = hasFeed
  if (listingsAt < 0) add('P1', 'listings', path, 'no listings section (id="listings")')
  else {
    const h2Before = body.slice(0, listingsAt).match(/<h2\b/g)?.length ?? 0
    if (h2Before) add('P2', 'listings-position', path, `${h2Before} section heading(s) above the listings`)
    const region = body.slice(listingsAt, listingsAt + 60000)
    if (!/search\.doyouneedahome\.com/.test(region)) add('P1', 'listings-fallback', path, 'no search.doyouneedahome.com link near the listings')
  }
  if (!hasFeed) add('P2', 'listings-feed', path, 'no Ylopo widget in the page (documented exception?)')
  if (!/GreatSchools/i.test(body)) add('P1', 'schools', path, 'no Schools & Education block')
  if (!ldTypes.has('BreadcrumbList')) add('P2', 'breadcrumbs', path, 'no BreadcrumbList')

  const reviewed = visible.match(/(?:Last reviewed|Reviewed|Last updated|Updated|Checked|Verified|were read|was read|records read|as of)\s*:?\s*(?:on\s+)?((?:January|February|March|April|May|June|July|August|September|October|November|December)(?:\s+\d{1,2},)?\s+20\d\d)/)
  if (!reviewed) add('P2', 'review-date', path, 'no review or source date in the page')
  else {
    const d = new Date(reviewed[1].includes(',') ? reviewed[1] : `1 ${reviewed[1]}`)
    if (Date.now() - d.getTime() > 365 * 864e5) add('P2', 'review-date', path, `reviewed ${reviewed[1]}`)
    record.reviewed = reviewed[1]
  }
  record.paragraphs = [...body.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)].map((m) => text(m[1])).filter((t) => t.length > 220)
}

// --------------------------------------------------------- cross-page --

for (const [title, ps] of titles) if (ps.length > 1) add('P1', 'duplicate-title', ps.join(', '), title)
for (const [d, ps] of descriptions) if (ps.length > 1) add('P2', 'duplicate-description', ps.join(', '), d.slice(0, 90))

const neighborhoodRecords = records.filter((r) => r.path.startsWith('/communities/') && !r.isCity)
for (const r of neighborhoodRecords) {
  const linksToCity = [...cityPaths].some((c) => linkSources.get(c)?.has(r.path))
  if (!linksToCity) add('P1', 'parent-city-link', r.path, 'does not link to any city guide')
  if ((inbound.get(r.path)?.size ?? 0) === 0) add('P1', 'orphan', r.path, 'no other sitemap page links here')
}

const shared = new Map()
for (const r of neighborhoodRecords) for (const p of new Set(r.paragraphs ?? [])) shared.set(p, [...(shared.get(p) ?? []), r.path])
for (const [p, ps] of shared) if (ps.length >= 2 && ps.length <= 3) add('P2', 'duplicate-block', ps.join(', '), `"${p.slice(0, 100)}..."`)

// Internal links: every unique target, redirects not followed.
const targets = [...linkSources.keys()]
const linkResults = await pool(targets, async (t) => {
  const res = await get(base + t, { redirect: 'manual' })
  return { t, status: res.status, location: res.headers.get('location') }
})
for (const { t, status, location } of linkResults) {
  const from = [...linkSources.get(t)]
  if (status >= 400 || status === 0) {
    add(from.length > 5 ? 'P0' : 'P1', 'broken-link', t, `HTTP ${status}, linked from ${from.length}: ${from.slice(0, 5).join(', ')}`)
  } else if (status >= 300) {
    add('P2', 'redirect-link', t, `${status} -> ${location}, linked from ${from.length}: ${from.slice(0, 3).join(', ')}`)
  }
}

const imageResults = await pool([...images.keys()], async (src) => {
  const res = await get(base + encodeURI(decodeURI(src)))
  return { src, status: res.status }
})
for (const { src, status } of imageResults) {
  if (status !== 200) add('P1', 'broken-image', src, `HTTP ${status} on ${[...images.get(src)].slice(0, 3).join(', ')}`)
}

// ------------------------------------------------------------- report --

const order = { P0: 0, P1: 1, P2: 2, P3: 3 }
findings.sort((a, b) => order[a.priority] - order[b.priority] || a.check.localeCompare(b.check) || a.url.localeCompare(b.url))
const counts = Object.fromEntries(['P0', 'P1', 'P2', 'P3'].map((p) => [p, findings.filter((f) => f.priority === p).length]))
const summary = {
  base,
  crawledAt: new Date().toISOString(),
  pages: pages.length,
  cityPages: cityPaths.size,
  neighborhoodPages: neighborhoodRecords.length,
  internalLinkTargets: targets.length,
  images: images.size,
  counts,
}
console.log(JSON.stringify(summary, null, 2))
for (const f of findings.filter((f) => f.priority <= 'P1')) console.log(`${f.priority} ${f.check.padEnd(18)} ${f.url}  ${f.detail}`)
const byCheck = {}
for (const f of findings) byCheck[`${f.priority} ${f.check}`] = (byCheck[`${f.priority} ${f.check}`] ?? 0) + 1
console.log(byCheck)

if (outDir) {
  mkdirSync(outDir, { recursive: true })
  writeFileSync(join(outDir, 'site-audit.json'), JSON.stringify({ summary, findings, pages: records.map((r) => ({ ...r, paragraphs: undefined })) }, null, 2))
  const md = [
    `# Site audit: ${base}`,
    '',
    `Crawled ${summary.crawledAt}. ${summary.pages} sitemap pages (${summary.neighborhoodPages} neighborhood, ${summary.cityPages} city), ${summary.internalLinkTargets} internal link targets, ${summary.images} images.`,
    '',
    '| Priority | Count |',
    '|---|---|',
    ...Object.entries(counts).map(([p, n]) => `| ${p} | ${n} |`),
    '',
    '| Priority | Check | URL | Detail |',
    '|---|---|---|---|',
    ...findings.map((f) => `| ${f.priority} | ${f.check} | ${f.url.replace(/\|/g, '/')} | ${f.detail.replace(/\|/g, '/')} |`),
  ].join('\n')
  writeFileSync(join(outDir, 'site-audit.md'), md + '\n')
}

process.exit(counts.P0 + counts.P1 > 0 ? 1 : 0)
