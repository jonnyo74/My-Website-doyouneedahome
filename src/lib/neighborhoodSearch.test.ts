import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { CITYWIDE_ONLY, neighborhoodSearch } from './neighborhoodSearch.ts'

const locationsIn = (url: string) =>
  [...new URL(url).searchParams]
    .filter(([k]) => k.startsWith('s[locations]'))
    .map(([k, v]) => `${k}=${v}`)

test('a neighborhood link carries the listings widget locations and no price floor', () => {
  const s = neighborhoodSearch({ slug: 'seven-bridges', name: 'Seven Bridges', city: 'Delray Beach', neighborhood: 'Seven Bridges' })
  assert.equal(s.citywide, false)
  assert.deepEqual(locationsIn(s.url()), [
    's[locations][0][community]=Seven Bridges',
    's[locations][0][city]=Delray Beach',
    's[locations][0][state]=FL',
    's[locations][1][neighborhood]=Seven Bridges',
    's[locations][1][city]=Delray Beach',
    's[locations][1][state]=FL',
    's[locations][2][subdivision]=Seven Bridges',
    's[locations][2][city]=Delray Beach',
    's[locations][2][state]=FL',
  ])
  assert.ok(!s.url().includes('minPrice'))
})

test('a neighborhood filed under another city keeps its hand-built locations', () => {
  const url = neighborhoodSearch({ slug: 'jupiter-island', name: 'Jupiter Island', city: 'Jupiter', neighborhood: 'Jupiter Island' }).url()
  assert.ok(locationsIn(url).includes('s[locations][0][city]=Hobe Sound'))
  assert.ok(!locationsIn(url).some((l) => l.endsWith('=Jupiter')))
  assert.ok(!url.includes('minPrice'))
})

test('a neighborhood the feed cannot resolve links to the city and says it is citywide', () => {
  CITYWIDE_ONLY.add('test-unresolved')
  const s = neighborhoodSearch({ slug: 'test-unresolved', name: 'Test Unresolved', city: 'Boynton Beach', neighborhood: 'Test Unresolved' })
  CITYWIDE_ONLY.delete('test-unresolved')
  assert.equal(s.citywide, true)
  assert.deepEqual(locationsIn(s.url()), ['s[locations][0][city]=Boynton Beach', 's[locations][0][state]=FL'])
  assert.ok(!s.url().includes('minPrice'))
})

test('a price-band link keeps the neighborhood and only the band it advertises', () => {
  const url = neighborhoodSearch({ slug: 'jupiter-yacht-club', name: 'Jupiter Yacht Club', city: 'Jupiter', neighborhood: 'Jupiter Yacht Club' })
    .url({ minPrice: 700000, maxPrice: 1500000, propertyTypes: ['condo'] })
  assert.ok(url.includes('Jupiter%20Yacht%20Club'))
  assert.ok(url.includes('s[minPrice]=700000') && url.includes('s[maxPrice]=1500000') && url.includes('s[propertyTypes][0]=condo'))
})

test('every citywide-only slug is a real community page', () => {
  const communities = readFileSync(new URL('./communities.ts', import.meta.url), 'utf8')
  for (const slug of CITYWIDE_ONLY) assert.ok(communities.includes(`slug: '${slug}'`), slug)
})
