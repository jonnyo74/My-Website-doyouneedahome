// Run with: npm test
// Guards the city pages' "Recently Sold" list: scope, price floor and the
// special location sets.

import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { acceptSold, soldSearches } from './communitySold.ts'
import { CITY_SOLD_MIN_PRICE, citySoldConfig, citySoldScope } from './citySold.ts'

const TODAY = '2026-12-14'

describe('city sold config', () => {
  it('searches the plain MLS city, every residential type, from the floor', () => {
    const cfg = citySoldConfig('Jupiter', 'jupiter')
    assert.deepEqual(cfg.locations, [{ city: 'Jupiter', state: 'FL' }])
    assert.deepEqual(cfg.propertyTypes, [])
    const [search] = soldSearches(cfg)
    assert.equal(search.soldOnly, true)
    assert.equal(search.minPrice, CITY_SOLD_MIN_PRICE)
    assert.equal('propertyTypes' in search, false)
    assert.match(cfg.fullSearchUrl, /orderBy\]=soldDate%2Cdesc/)
    assert.match(cfg.fullSearchUrl, /soldOnly\]=true/)
    assert.match(cfg.fullSearchUrl, /\[city\]=Jupiter&/)
  })

  it('uses the hand-built set where a plain city search is wrong', () => {
    const ps = citySoldConfig('Port Salerno', 'port-salerno')
    assert.ok(ps.locations.length > 1)
    assert.ok(ps.locations.every((l) => l.city === 'Stuart'))
    assert.doesNotMatch(ps.fullSearchUrl, /\[city\]=Port%20Salerno/)
    assert.ok(citySoldConfig('Singer Island', 'singer-island').locations.length > 1)
  })

  it('drops sales under the floor by sale price, and land', () => {
    const cfg = citySoldConfig('Stuart', 'stuart')
    const row = (soldPrice: string, type = 'Single Family Residence') => ({ soldPrice, soldDate: '2026-12-01', listingPropertyType: { displayPropertyType: type } })
    assert.equal(acceptSold(row('400000'), cfg, TODAY), true)
    assert.equal(acceptSold(row('399999'), cfg, TODAY), false)
    assert.equal(acceptSold(row('900000', 'Land'), cfg, TODAY), false)
    assert.equal(acceptSold(row('900000', 'Condominium'), cfg, TODAY), true)
  })

  it('states the scope in plain words', () => {
    assert.match(citySoldScope('Jupiter'), /mailing address/)
    assert.match(citySoldScope('Port Salerno'), /Stuart/)
    assert.match(citySoldScope('Singer Island'), /Palm Beach Isles/)
  })
})
