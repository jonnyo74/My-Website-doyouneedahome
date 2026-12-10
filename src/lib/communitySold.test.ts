// Run with: npm test
// Guards the shared "Recently Sold" standard: what may be shown, in what order, and that every
// Avenir page is wired to it with the right filters.

import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { readFileSync } from 'node:fs'
import { acceptSold, pickSold, soldDay, soldSearches, streetKey, streetOwner, type SoldConfig, type SoldRowLike } from './communitySold.ts'
import { AVENIR_SOLD, AVENIR_STREETS, avenirHoodSold } from './avenirSold.ts'
import { HOODS } from './avenirHoods/index.ts'

const TODAY = '2026-12-10'
const read = (rel: string) => readFileSync(new URL(rel, import.meta.url), 'utf8')

const idx = { WINGSPAN: 'apex', 'CORAL ISLES': 'coral-isles', 'REGENCY': 'regency' }
const apexCfg: SoldConfig = {
  id: 't', name: 'Apex', locations: [], propertyTypes: ['house'], fullSearchUrl: 'x',
  streets: { index: idx, owner: 'apex' },
}
const row = (street: string, date: string | null, price: string | null = '1500000.00', type = 'Residential'): SoldRowLike => ({
  soldDate: date, soldPrice: price, listingPropertyType: { displayPropertyType: type }, address: { fullStreetAddress: street, city: 'Palm Beach Gardens' },
})

describe('street keys', () => {
  it('drops number, unit and lot marks, and only a trailing street type', () => {
    assert.equal(streetKey('12873 Wingspan Court'), 'WINGSPAN')
    assert.equal(streetKey('9120 Coral Isles Circle {Lot 06}'), 'CORAL ISLES')
    assert.equal(streetKey('9196 Coral Isles { 25} Circle'), 'CORAL ISLES')
    assert.equal(streetKey('9513 St Germain Drive'), 'ST GERMAIN')
  })
  it('places an address by the county street index', () => {
    assert.equal(streetOwner('13110 Florida Crane Drive', AVENIR_STREETS), 'apex')
    assert.equal(streetOwner('1 Nowhere Road', AVENIR_STREETS), null)
  })
  it('reads the provider’s ISO dates', () => {
    assert.equal(soldDay('2026-12-07T00:00:00.000Z'), '2026-12-07')
    assert.equal(soldDay('nonsense'), null)
  })
})

describe('what may be shown', () => {
  it('requires a real closing date that is not in the future, and a price', () => {
    assert.equal(acceptSold(row('1 Wingspan Court', '2026-12-07'), apexCfg, TODAY), true)
    assert.equal(acceptSold(row('1 Wingspan Court', '2026-12-11'), apexCfg, TODAY), false)
    assert.equal(acceptSold(row('1 Wingspan Court', null), apexCfg, TODAY), false)
    assert.equal(acceptSold(row('1 Wingspan Court', '2026-12-07', '0'), apexCfg, TODAY), false)
    assert.equal(acceptSold(row('1 Wingspan Court', '2026-12-07', null), apexCfg, TODAY), false)
  })
  it('keeps land and rentals out of a homes widget', () => {
    assert.equal(acceptSold(row('1 Wingspan Court', '2026-12-07', '500000', 'Vacant Land'), apexCfg, TODAY), false)
    assert.equal(acceptSold(row('1 Wingspan Court', '2026-12-07', '5000', 'Residential Rental'), apexCfg, TODAY), false)
  })
  it('never lets another neighborhood’s street through, however the MLS filed it', () => {
    assert.equal(acceptSold(row('9120 Coral Isles Circle', '2026-12-07'), apexCfg, TODAY), false)
    assert.equal(acceptSold(row('10178 Regency Way', '2026-12-07'), apexCfg, TODAY), false)
  })
  it('drops a street no neighborhood owns unless the MLS names the neighborhood', () => {
    assert.equal(acceptSold(row('1 Nowhere Road', '2026-12-07'), apexCfg, TODAY), false)
  })
  it('sorts newest closing first, one row per home, and never pads', () => {
    const rows = [
      row('3 Wingspan Court', '2026-07-01'),
      row('1 Wingspan Court', '2026-12-07'),
      row('1 Wingspan Court', '2026-12-07'),
      row('2 Wingspan Court', '2026-10-01'),
      row('9 Coral Isles Circle', '2026-12-09'),
    ]
    const out = pickSold(rows, apexCfg, TODAY, 6)
    assert.deepEqual(out.map((r) => r.address!.fullStreetAddress), ['1 Wingspan Court', '2 Wingspan Court', '3 Wingspan Court'])
    assert.equal(pickSold([], apexCfg, TODAY).length, 0)
  })
  it('the same house number on a different street is a different home', () => {
    const out = pickSold([row('1 Wingspan Court', '2026-12-07'), row('1 Florida Crane Drive', '2026-12-06')], { ...apexCfg, streets: { index: { ...idx, 'FLORIDA CRANE': 'apex' }, owner: 'apex' } }, TODAY)
    assert.equal(out.length, 2)
  })
})

describe('searches', () => {
  it('asks the provider for closed homes only, newest first, in 50-row pages', () => {
    const q = soldSearches(AVENIR_SOLD)
    assert.equal(q.length, 2)
    for (const s of q) {
      assert.equal(s.soldOnly, true)
      assert.deepEqual(s.propertyTypes, ['house'])
      assert.equal(s.limit, 50)
    }
    assert.deepEqual(q.map((s) => s.page), [1, 2])
  })
})

describe('Avenir configuration', () => {
  it('has a street index that matches the county dataset', () => {
    const county = JSON.parse(read('./avenirData.generated.json')).streetIndex
    assert.deepEqual(AVENIR_STREETS, county)
  })
  it('gives every neighborhood page a config, except where the MLS has no name', () => {
    for (const h of HOODS) {
      const cfg = avenirHoodSold(h.key)
      if (h.key === 'orchid-isles') {
        assert.equal(cfg, null)
        continue
      }
      assert.ok(cfg, h.key)
      assert.deepEqual(cfg!.propertyTypes, ['house'], `${h.key}: homes only`)
      assert.equal(cfg!.streets?.owner, h.key)
      assert.ok(Object.values(AVENIR_STREETS).includes(h.key), `${h.key} has county streets`)
      assert.ok(cfg!.nameScope && cfg!.nameScope.locations.length > 0)
      assert.ok(cfg!.fullSearchUrl.includes('soldOnly%5D=true') || cfg!.fullSearchUrl.includes('s[soldOnly]=true'), 'full search is the sold search')
      assert.equal(avenirHoodSold(h.key), cfg, 'config is a stable module-level object')
    }
  })
  it('hub is community-wide, homes only', () => {
    assert.deepEqual(AVENIR_SOLD.propertyTypes, ['house'])
    assert.equal(AVENIR_SOLD.streets, undefined)
  })
})

describe('page wiring and structure', () => {
  const pages: [string, string][] = [
    ['hub', '../components/AvenirLanding.tsx'],
    ['neighborhood template', '../components/AvenirHoodLanding.tsx'],
    ['Panther National', '../components/PantherNationalLanding.tsx'],
  ]
  for (const [label, rel] of pages) {
    it(`${label}: homes for sale, then recently sold, then the valuation section`, () => {
      const src = read(rel)
      const a = src.indexOf('Homes for Sale in')
      const b = src.indexOf('<CommunitySoldSection')
      const c = src.indexOf('Home Worth?')
      assert.ok(a > -1 && b > a && c > b, `${label}: ${a} ${b} ${c}`)
    })
  }
  it('Panther National keeps homes and homesites as separate lists', () => {
    const src = read('./pantherSold.ts')
    assert.match(src, /propertyTypes: \['house'\]/)
    assert.match(src, /propertyTypes: \['land'\]/)
  })
})
