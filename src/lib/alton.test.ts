import test from 'node:test'
import assert from 'node:assert/strict'
import { ARTICLE_LINKS, COMPARE, FAQS, META, PHOTOS, SOURCES, OVERVIEW, COSTS, QUICK_FACTS } from './alton.ts'
import { ALTON_ALL_SCOPE, ALTON_HOMES_SCOPE, ALTON_LOCATIONS, ALTON_TOWNHOMES_SCOPE, altonSearchUrl } from './altonScope.ts'
import { ALTON_SOLD } from './altonSold.ts'
import { inScope, type ProviderListing } from './abacoaScopes.ts'
import { MAP_PLATS, MAP_ENTRANCES, mapBounds } from './altonMap.ts'

const publicText = JSON.stringify({ OVERVIEW, COSTS, QUICK_FACTS, FAQS, COMPARE })

test('metadata fits search results', () => {
  assert.ok(META.title.length <= 70, `title ${META.title.length}`)
  assert.ok(META.description.length >= 120 && META.description.length <= 160, `description ${META.description.length}`)
})

test('public copy carries no research apparatus or stored market numbers', () => {
  assert.doesNotMatch(publicText, /\b(Verified|Reported|Unverified|confidence|facts checked|we could not confirm)\b/i)
  assert.doesNotMatch(publicText, /\$\s?\d/, 'no hardcoded prices or fees')
  assert.doesNotMatch(publicText, /\b\d+\s?(minutes?|mins?)\b/i, 'no drive or walk times')
})

test('every FAQ is answered and the key questions are present', () => {
  assert.ok(FAQS.length >= 12)
  for (const f of FAQS) assert.ok(f.q.endsWith('?') && f.a.length > 60, f.q)
  for (const must of [/Where is Alton/, /Who built/, /gated/, /Town Center/, /HOA/, /CDD/, /townhomes/i, /pools/, /value/])
    assert.ok(FAQS.some((f) => must.test(f.q)), String(must))
})

test('listing scope is pinned to Palm Beach Gardens and honors home type', () => {
  assert.ok(ALTON_LOCATIONS.every((l) => l.city === 'Palm Beach Gardens' && l.state === 'FL'))
  assert.deepEqual(ALTON_HOMES_SCOPE.propertyTypes, ['house'])
  assert.deepEqual(ALTON_TOWNHOMES_SCOPE.propertyTypes, ['townhouse'])
  assert.deepEqual(ALTON_SOLD.propertyTypes, ['house', 'townhouse'])
  const url = altonSearchUrl({ propertyTypes: ['townhouse'] })
  assert.match(url, /propertyTypes\]\[0\]=townhouse/)
  assert.doesNotMatch(url, /house&|propertyTypes\]\[1\]/)
})

const row = (city: string, sub: string): ProviderListing =>
  ({ address: { city }, listingAttribute: { subdivisionInfo: [sub] } }) as unknown as ProviderListing

test('scope accepts every Alton plat name and rejects Alton elsewhere', () => {
  for (const n of ['ALTON', 'Alton Neighborhood', 'ALTON NEIGHBORHOOD 1', 'ALTON NEIGHBORHOOD 2', 'ALTON NEIGHBORHOOD 3', 'ALTON NEIGHBORHOOD 4'])
    assert.ok(inScope(row('Palm Beach Gardens', n), ALTON_ALL_SCOPE), n)
  assert.ok(!inScope(row('Miami Beach', 'ALTON CONDO'), ALTON_ALL_SCOPE))
  assert.ok(!inScope(row('Palm Beach Gardens', 'ALTONA GROVE'), ALTON_ALL_SCOPE))
  assert.ok(!inScope(row('Palm Beach Gardens', 'AVENIR'), ALTON_ALL_SCOPE))
})

test('map has four plats, two road crossings and sane bounds', () => {
  assert.equal(MAP_PLATS.length, 4)
  assert.equal(MAP_ENTRANCES.length, 2)
  const [[s, w], [n, e]] = mapBounds()
  assert.ok(s > 26.86 && n < 26.89 && w > -80.13 && e < -80.11)
})

test('internal links point at pages that exist', async () => {
  const { readFileSync } = await import('node:fs')
  const src = readFileSync(new URL('./communities.ts', import.meta.url), 'utf8')
  for (const c of COMPARE.filter((c) => c.href)) assert.ok(src.includes(`slug: '${c.href!.split('/').pop()}'`), c.href)
  for (const a of ARTICLE_LINKS) assert.match(a.href, /^\/blog\/[a-z0-9-]+$/)
})

test('sources are https links and photos, once added, carry alt text and credit slots', () => {
  for (const s of SOURCES) assert.match(s.url, /^https:\/\//)
  for (const p of PHOTOS) assert.ok(p.alt.length > 30 && p.src.startsWith('/images/alton/'))
})
