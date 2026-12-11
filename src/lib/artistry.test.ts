// Run with: npm test
// No network. Checks the Artistry scope, the sold config and the public copy.

import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { describe, it } from 'node:test'
import { acceptSold, soldSearches, streetKey } from './communitySold.ts'
import { scopeSearch } from './abacoaScopes.ts'
import { ARTISTRY_HOMES_SCOPE, ARTISTRY_LOCATIONS, ARTISTRY_STREETS, artistrySearchUrl, artistrySoldSearchUrl } from './artistryScope.ts'
import { ARTISTRY_SOLD, ARTISTRY_STREET_INDEX } from './artistrySold.ts'
import { COMPARE, COSTS, FAQS, FLOOR_PLANS, MORE_READING } from './artistry.ts'

const landing = readFileSync(new URL('../components/ArtistryLanding.tsx', import.meta.url), 'utf8')
const data = readFileSync(new URL('./artistry.ts', import.meta.url), 'utf8')
const publicCopy = JSON.stringify({ FAQS, COSTS, FLOOR_PLANS, COMPARE }) + landing

describe('Artistry scope', () => {
  it('pins every name to Palm Beach Gardens, FL', () => {
    for (const loc of ARTISTRY_LOCATIONS) {
      assert.equal(loc.city, 'Palm Beach Gardens')
      assert.equal(loc.state, 'FL')
      assert.match(String(loc.subdivision ?? loc.community), /^Artistry/)
    }
  })
  it('covers the three subdivision spellings and both community names', () => {
    const names = ARTISTRY_LOCATIONS.map((l) => `${l.subdivision ? 'sub' : 'com'}:${l.subdivision ?? l.community}`)
    for (const n of ['sub:Artistry', 'sub:Artistry Palm Beach', 'sub:Artistry Replat', 'com:Artistry', 'com:Artistry Palm Beach']) assert.ok(names.includes(n), n)
  })
  it('asks the provider for homes only', () => {
    assert.deepEqual(scopeSearch(ARTISTRY_HOMES_SCOPE).propertyTypes, ['house'])
  })
  it('builds search links with every location and the right sort', () => {
    const url = artistrySearchUrl()
    assert.equal((url.match(/s\[locations\]\[\d\]\[(subdivision|community)\]/g) ?? []).length, ARTISTRY_LOCATIONS.length)
    assert.match(artistrySoldSearchUrl(), /soldDate%2Cdesc/)
    assert.match(artistrySoldSearchUrl(), /soldOnly\]=true/)
  })
})

describe('Artistry recent sales', () => {
  it('indexes all six streets and nothing else', () => {
    for (const street of ARTISTRY_STREETS) assert.equal(ARTISTRY_STREET_INDEX[streetKey(`100 ${street}`)], 'artistry', street)
    assert.equal(Object.keys(ARTISTRY_STREET_INDEX).length, ARTISTRY_STREETS.length)
  })
  it('searches homes only, newest first', () => {
    for (const s of soldSearches(ARTISTRY_SOLD)) {
      assert.equal(s.soldOnly, true)
      assert.deepEqual(s.propertyTypes, ['house'])
    }
  })
  const row = (addr: string, extra = {}) => ({ soldPrice: '1500000', soldDate: '2026-11-01', listingPropertyType: { displayPropertyType: 'Residential' }, address: { fullStreetAddress: addr, city: 'Palm Beach Gardens' }, ...extra })
  it('accepts a closing on an Artistry street', () => assert.equal(acceptSold(row('13086 Artisan Circle'), ARTISTRY_SOLD, '2026-12-11'), true))
  it('rejects a closing on another community’s street', () => assert.equal(acceptSold(row('10428 Bernina Drive'), ARTISTRY_SOLD, '2026-12-11'), false))
  it('rejects a closing with no price or a future date', () => {
    assert.equal(acceptSold(row('13086 Artisan Circle', { soldPrice: null }), ARTISTRY_SOLD, '2026-12-11'), false)
    assert.equal(acceptSold(row('13086 Artisan Circle', { soldDate: '2027-01-01' }), ARTISTRY_SOLD, '2026-12-11'), false)
  })
})

describe('Artistry internal links', () => {
  const communities = readFileSync(new URL('./communities.ts', import.meta.url), 'utf8')
  const articles = readFileSync(new URL('./articles.ts', import.meta.url), 'utf8')
  it('links only pages that exist', () => {
    for (const l of [...MORE_READING, ...COMPARE]) {
      const href = 'href' in l ? l.href : ''
      if (href.startsWith('/communities/')) assert.match(communities, new RegExp(`slug: '${href.split('/').pop()}'`), href)
      if (href.startsWith('/blog/')) assert.match(articles, new RegExp(`slug: '${href.split('/').pop()}'`), href)
    }
  })
})

describe('Artistry public copy', () => {
  it('has the sixteen requested FAQs', () => assert.equal(FAQS.length, 16))
  it('shows no research apparatus', () => {
    assert.doesNotMatch(publicCopy, /facts checked|verified|confidence|not verified|could not confirm|we found/i)
  })
  it('hardcodes no market statistics', () => {
    assert.doesNotMatch(publicCopy, /\d+ (active|homes for sale|closed sales)|median|days on market|incentive|Make Your Move/i)
  })
  it('lists documented plans only', () => {
    assert.deepEqual(FLOOR_PLANS.map((p) => p.name), ['Michelangelo', 'Mondrian', 'Trumbull', 'Vasari', 'West'].sort((a, b) => FLOOR_PLANS.findIndex((p) => p.name === a) - FLOOR_PLANS.findIndex((p) => p.name === b)))
  })
  it('does not claim golf membership', () => assert.match(data, /No golf membership/))
  it('only uses the vetted model-home photos', () => {
    const files = [...landing.matchAll(/file: '([^']+)'/g)].map((m) => m[1])
    assert.equal(files.length, 18)
    for (const f of files) assert.match(f, /^artistry-model-[a-z0-9-]+\.jpg$/)
  })
})
