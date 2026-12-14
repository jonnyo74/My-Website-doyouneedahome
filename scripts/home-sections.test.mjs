// Guards the home page's discovery sections (src/lib/homeSections.ts and
// src/app/page.tsx): every link goes to a page that exists, every search uses
// a Ylopo filter that was checked to narrow results, every city appears once,
// and the copy stays factual.
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {
  CITY_REGIONS, FEATURED_COMMUNITIES, IGNORED_AMENITIES, LIFESTYLE, VERIFIED_AMENITIES, YLOPO_COUNTY_SEARCH,
} from '../src/lib/homeSections.ts'

const read = (p) => fs.readFileSync(new URL(`../${p}`, import.meta.url), 'utf8').replace(/\r\n/g, '\n')
const exists = (p) => fs.existsSync(new URL(`../${p}`, import.meta.url))
const communitiesSrc = read('src/lib/communities.ts')
const page = read('src/app/page.tsx')

const citySlugs = (() => {
  const start = communitiesSrc.indexOf('export const cities')
  const end = communitiesSrc.indexOf('\n]\n', start)
  return [...communitiesSrc.slice(start, end).matchAll(/^    slug: '([^']+)',/gm)].map((m) => m[1])
})()
const allSlugs = new Set([...communitiesSrc.matchAll(/^    slug: '([^']+)',/gm)].map((m) => m[1]))

// An internal path resolves if it is a community page or has its own route folder.
function resolves(href) {
  const path = href.split('#')[0]
  const community = path.match(/^\/communities\/([^/]+)$/)
  if (community) return allSlugs.has(community[1])
  const blog = path.match(/^\/blog\/([^/]+)$/)
  if (blog) return new RegExp(`slug: '${blog[1]}',[\\s\\S]{0,20000}?published: true`).test(read('src/lib/articles.ts'))
  return exists(`src/app${path}/page.tsx`)
}

test('every city page is on the home page exactly once', () => {
  assert.equal(citySlugs.length, 23, `cities parsed: ${citySlugs.length}`)
  const grouped = CITY_REGIONS.flatMap((r) => r.slugs)
  assert.deepEqual([...grouped].sort(), [...citySlugs].sort())
  assert.equal(new Set(grouped).size, grouped.length, 'a city is listed twice')
})

test('featured communities link to built pages with published photos', () => {
  assert.equal(FEATURED_COMMUNITIES.length, 6)
  for (const c of FEATURED_COMMUNITIES) {
    assert.ok(allSlugs.has(c.slug), `${c.slug} has no community page`)
    assert.ok(exists(`public${c.photo}`), `${c.photo} missing`)
    assert.ok(c.photoAlt.length > 10, `${c.slug} needs alt text`)
  }
})

test('lifestyle searches use only filters checked to narrow results', () => {
  for (const l of LIFESTYLE) {
    if (!l.external) {
      assert.ok(resolves(l.href), `${l.id}: ${l.href} does not resolve`)
      continue
    }
    assert.ok(l.href.startsWith(`${YLOPO_COUNTY_SEARCH}&s[amenities][0]=`), `${l.id} is not a county search`)
    const amenity = l.href.split('s[amenities][0]=')[1]
    assert.ok(amenity in VERIFIED_AMENITIES, `${l.id} uses unchecked filter ${amenity}`)
    if (l.more) assert.ok(resolves(l.more.href), `${l.id}: ${l.more.href} does not resolve`)
  }
  for (const bad of IGNORED_AMENITIES) {
    assert.ok(!page.includes(bad) && !read('src/lib/homeSections.ts').split('IGNORED_AMENITIES')[0].includes(`${bad}:`), `${bad} is used`)
  }
  // A bare state filter makes Ylopo return nothing; a missing location makes it guess a city.
  assert.match(YLOPO_COUNTY_SEARCH, /s\[locations\]\[0\]\[county\]=Palm%20Beach/)
})

test('research tiles and other home links resolve', () => {
  const hrefs = [...page.matchAll(/href: '(\/[^']*)'/g)].map((m) => m[1])
  assert.ok(hrefs.includes('/private-schools'), 'private school directory tile missing')
  assert.ok(hrefs.length >= 15, `only ${hrefs.length} research hrefs parsed`)
  for (const h of hrefs) assert.ok(resolves(h), `${h} does not resolve`)
})

test('the hero search loads its script and the strip is gone', () => {
  assert.match(page, /<HeroSearch fallbackHref=\{SEARCH_URL\} \/>/)
  const hero = read('src/components/HeroSearch.tsx')
  assert.match(hero, /className="YLOPO_searchWidget/)
  assert.match(hero, /build\/js\/widgets-1\.0\.0\.js/)
  assert.doesNotMatch(page, /stripPhotos/)
  assert.match(page, /<HomeClickTracker \/>/)
})

test('home copy is factual: no superlatives or result promises', () => {
  const copy = [
    ...FEATURED_COMMUNITIES.map((c) => c.text),
    ...LIFESTYLE.map((l) => `${l.title} ${l.text}`),
    // Testimonials are clients' own words and stay as they gave them.
    page.replace(/const testimonials = \[[\s\S]*?\n\]\n/, '').replace(/className="[^"]*"/g, ''),
  ].join(' ')
  assert.doesNotMatch(copy, /\b(top dollar|maximum exposure|best|elite|exclusive|premier(?!\s+Brokers)|prestigious|guarantee[ds]?)\b/i)
})

test('the click event sends labels only', () => {
  const tracker = read('src/components/HomeClickTracker.tsx')
  assert.match(tracker, /trackEvent\('home_research_click', \{\s*section:[^}]*item:[^}]*\}\)/s)
  assert.doesNotMatch(tracker, /href|location|pathname/)
})

// Ylopo ignores these two filter names and returns every listing, so a
// "waterfront" or "new construction" link built on them shows all homes.
// Only the list that records them, and comments, may mention them.
test('no search on the site uses a filter name Ylopo ignores', () => {
  const bad = /sa_has_waterfront(?![a-z_])|(?<![a-z_])sa_new_construction/
  const files = []
  const walk = (dir) => {
    for (const e of fs.readdirSync(new URL(`../${dir}`, import.meta.url), { withFileTypes: true })) {
      const p = `${dir}/${e.name}`
      if (e.isDirectory()) walk(p)
      else if (/\.(ts|tsx)$/.test(e.name) && p !== 'src/lib/homeSections.ts') files.push(p)
    }
  }
  walk('src')
  const hits = files.flatMap((f) =>
    read(f).split('\n').filter((l) => bad.test(l) && !/^\s*(\/\/|\*|\/\*)/.test(l)).map((l) => `${f}: ${l.trim().slice(0, 90)}`),
  )
  assert.deepEqual(hits, [])
})

// Ylopo has no Port Salerno city (its homes are Stuart listings), so a
// city=Port Salerno search shows nothing. Links use YLOPO_CITY_SEARCHES instead.
test('no search link asks Ylopo for a Port Salerno city', () => {
  const files = ['src/lib/communities.ts', 'src/lib/articles.ts']
  for (const f of files) assert.doesNotMatch(read(f), /\[city\]=Port%20Salerno/, f)
})
