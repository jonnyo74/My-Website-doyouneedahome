// Run with: npm test
//
// Fixture: scripts/fixtures/mirasol-ylopo-2026-12-04.json is a trimmed copy of
// the live Ylopo answer for the Mirasol scope on 2026-12-04 (12 active, 123
// sold) plus listings from the same ZIP codes that are NOT Mirasol (Mirabella,
// PGA National, BallenIsles, Old Palm and others). No network.

import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import fixture from '../../scripts/fixtures/mirasol-ylopo-2026-12-04.json' with { type: 'json' }
import { classifyProbe, inScope, scopeSearch, type ProviderListing } from './abacoaScopes.ts'
import { CLUB_INQUIRY_TYPES, inquiryClassification } from './clubInquiry.ts'
import * as guide from './mirasol.ts'
import {
  MIRASOL_SCOPE,
  PRICE_BANDS,
  mirasolSearchUrl,
  mirasolSoldSearch,
  mirasolSoldSearchUrl,
} from './mirasolScope.ts'
import { CURRENT } from './mirasolStreetWatch.ts'

type Row = ProviderListing & { address: { fullStreetAddress?: string; city?: string } }
const active = fixture.active as unknown as Row[]
const sold = fixture.sold as unknown as Row[]
const nearby = fixture.nearby as unknown as Row[]
const street = (l: Row) => l.address.fullStreetAddress

describe('Mirasol listing scope', () => {
  it('keeps every Mirasol listing, active and sold, and no neighbor', () => {
    assert.equal(active.length, 12)
    for (const l of [...active, ...sold]) assert.ok(inScope(l, MIRASOL_SCOPE), `${street(l)} should be in scope`)
    assert.ok(nearby.some((l) => /mirabella/i.test(l.addressStandard?.communityName ?? '')), 'the fixture covers Mirabella')
    for (const l of nearby) assert.equal(inScope(l, MIRASOL_SCOPE), false, `${street(l)} is not Mirasol`)
  })

  it('classifies results, a true empty and an out-of-scope answer differently', () => {
    assert.equal(classifyProbe(active, MIRASOL_SCOPE).state, 'results')
    assert.deepEqual(classifyProbe([], MIRASOL_SCOPE), { state: 'empty' })
    assert.deepEqual(classifyProbe([active[0], nearby[0]], MIRASOL_SCOPE), { state: 'unavailable', reason: 'out-of-scope' })
  })

  it('pins every location to Palm Beach Gardens and asks for no price floor', () => {
    for (const l of MIRASOL_SCOPE.locations) assert.equal(l.city, 'Palm Beach Gardens')
    assert.equal('minPrice' in scopeSearch(MIRASOL_SCOPE), false)
    assert.equal(/minPrice|maxPrice|propertyTypes|amenities/.test(decodeURIComponent(mirasolSearchUrl())), false)
  })

  it('offers price bands with no gap, under the provider URL limit', () => {
    for (const b of PRICE_BANDS) assert.ok(/s\[(min|max)Price\]=\d+/.test(mirasolSearchUrl(b.filter)))
    for (let i = 1; i < PRICE_BANDS.length; i++) assert.equal(PRICE_BANDS[i].filter.minPrice, PRICE_BANDS[i - 1].filter.maxPrice)
    assert.ok(mirasolSoldSearchUrl().length < 8000)
  })

  it('shows sold homes across the whole scope, newest first', () => {
    assert.equal(mirasolSoldSearch().soldOnly, true)
    const url = decodeURIComponent(mirasolSoldSearchUrl())
    assert.ok(url.includes('s[orderBy]=soldDate,desc'))
    assert.ok(url.includes('s[soldOnly]=true'))
  })
})

describe('Mirasol street guide', () => {
  it('covers every county street entry once, and the totals agree', () => {
    assert.equal(guide.STREETS.length, 24)
    assert.equal(new Set(guide.STREETS.map((s) => s.anchor)).size, 24)
    assert.equal(guide.STREETS.reduce((n, s) => n + s.homes, 0), guide.HOMES_TOTAL)
    assert.deepEqual(guide.STREETS.slice(0, 6).map((s) => s.id), guide.FEATURED)
  })

  it('gives each entry what a buyer needs to decide on a tour', () => {
    for (const s of guide.STREETS) {
      for (const v of [s.knownFor, s.types, s.market, s.confirm, guide.lotText(s), guide.settingsText(s)]) assert.ok(v, `${s.id} is missing text`)
      for (const m of Object.values(s.miles)) assert.ok(m >= 0 && m < 5, `${s.id} distance`)
    }
  })

  it('has at least one street for every priority', () => {
    for (const p of guide.PRIORITIES) assert.ok(guide.STREETS.some((s) => p.test(s)), p.id)
  })

  it('publishes no dollar figure in the page copy', () => {
    const { SOURCES, URLS, STREETS, ...copy } = guide
    void URLS
    const text = JSON.stringify([copy, SOURCES.map((g) => g.items.map((i) => i.used)), STREETS])
    assert.equal(text.includes('$'), false)
  })
})

describe('Mirasol Street Watch', () => {
  it('lists dated sales inside the stated period for the three first streets', () => {
    assert.deepEqual(CURRENT.streets.map((s) => s.id), ['via-verde', 'playa-rienta', 'porto-vecchio'])
    for (const s of CURRENT.streets) {
      assert.ok(s.sales.length > 0)
      for (const r of s.sales) {
        assert.ok(r.date >= CURRENT.from && r.date <= CURRENT.to, `${s.id} ${r.number}`)
        assert.ok(r.price > 100_000 && r.area > 0)
      }
    }
  })
})

describe('Mirasol lead intents', () => {
  it('tags the four intents for the CRM', () => {
    for (const k of ['membership-fees', 'membership-check', 'private-showing', 'street-sales'] as const) {
      assert.ok(CLUB_INQUIRY_TYPES[k].tag)
      assert.ok(inquiryClassification('Mirasol', k).startsWith('Mirasol'))
    }
    assert.equal(CLUB_INQUIRY_TYPES['street-sales'].label, 'What Have Homes on My Street Sold For?')
  })
})
