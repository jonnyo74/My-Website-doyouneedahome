import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { HERO, COMPARE, FAQS, META, OVERVIEW, QUICK_FACTS, PLANS, BUYER_POINTS, SELLER_POINTS, LOCATION, AMENITIES, HOMES } from './sonomaIsles.ts'
import { SONOMA_HOMES_SCOPE, SONOMA_LOCATIONS, sonomaSearchUrl } from './sonomaIslesScope.ts'
import { SONOMA_SOLD } from './sonomaIslesSold.ts'
import { MAP_PLATS, TOTAL_LOTS, TOTAL_WATER_TOUCHING, mapBounds } from './sonomaIslesMap.ts'

const publicText = JSON.stringify({ OVERVIEW, QUICK_FACTS, FAQS, COMPARE, PLANS, BUYER_POINTS, SELLER_POINTS, LOCATION, AMENITIES, HOMES })

test('metadata fits search results', () => {
  assert.ok(META.title.length <= 70, `title ${META.title.length}`)
  assert.ok(META.description.length >= 120 && META.description.length <= 165, `description ${META.description.length}`)
})

test('copy stores no prices, dues, school names or stale "newest community" claims', () => {
  assert.doesNotMatch(publicText, /\$\s?\d/, 'no hardcoded prices or fees')
  assert.doesNotMatch(publicText, /newest (large-scale )?(gated )?community/i)
  assert.doesNotMatch(publicText, /Jerry Thomas|Independence Middle|Jupiter Community High|Jupiter Christian|Benjamin School/i)
  assert.doesNotMatch(publicText, /A-rated|top-rated|best schools|zoned to/i)
  assert.doesNotMatch(publicText, /24-hour|manned/i, 'gate staffing is not verified')
})

test('county counts are 275 lots, lakes in the large majority, plats 1 to 4', () => {
  assert.equal(TOTAL_LOTS, 275)
  assert.ok(TOTAL_WATER_TOUCHING / TOTAL_LOTS > 0.85)
  assert.deepEqual(MAP_PLATS.map((p) => p.label), ['Plat 1', 'Plat 2', 'Plat 3', 'Plat 4'])
  const [[s, w], [n, e]] = mapBounds()
  assert.ok(s < 26.94 && n > 26.945 && w < -80.165 && e > -80.158)
})

test('every plan row carries a builder source and the builder figures', () => {
  assert.equal(PLANS.length, 3)
  for (const p of PLANS) assert.ok(p.source && p.living.endsWith('sq ft') && p.beds && p.baths && p.garage && p.stories)
})

test('FAQ answers the brief and every question is substantive', () => {
  for (const f of FAQS) assert.ok(f.q.endsWith('?') && f.a.length > 60, f.q)
  for (const must of [/gated/i, /developed/i, /types of homes/i, /amenities/i, /waterfront/i, /golf/i, /HOA/, /fees and assessments/i, /orientation and privacy/i, /worth/i])
    assert.ok(FAQS.some((f) => must.test(f.q)), String(must))
})

test('listing scope is pinned to Jupiter and the sold list shares it', () => {
  assert.ok(SONOMA_LOCATIONS.every((l) => l.city === 'Jupiter' && l.state === 'FL'))
  assert.deepEqual(SONOMA_HOMES_SCOPE.propertyTypes, ['house'])
  assert.equal(SONOMA_SOLD.locations, SONOMA_LOCATIONS)
  assert.match(sonomaSearchUrl(), /Sonoma%20Isles/)
  assert.match(sonomaSearchUrl({ sold: true }), /soldOnly/)
})

test('comparison links go to pages that exist', () => {
  const slugs = readFileSync(new URL('./communities.ts', import.meta.url), 'utf8')
  for (const r of COMPARE.filter((c) => c.href)) {
    const slug = r.href!.replace('/communities/', '')
    assert.match(slugs, new RegExp(`slug: '${slug}'`), r.href)
  }
})

test('hero is the pool photograph and the listings sit directly after the introduction', () => {
  const page = readFileSync(new URL('../components/SonomaIslesLanding.tsx', import.meta.url), 'utf8')
  assert.match(HERO.src, /resort-pool/)
  assert.ok(page.indexOf('id="sonoma-hero"') < page.indexOf('id="listings"'))
  for (const later of ['id="overview"', 'id="map"', 'id="amenities"', '<CommunitySoldSection', 'id="faqs"'])
    assert.ok(page.indexOf('id="listings"') < page.indexOf(later), later)
  assert.equal(page.split('YLOPO_resultsWidget').length, 2, 'one active widget')
})
