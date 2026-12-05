// Run with: npm test
//
// Fixture: scripts/fixtures/jupiter-country-club-ylopo-2026-12-04.json is a
// trimmed copy of the live Ylopo answer for the community scope on 2026-12-04
// (14 active, 94 sold). No network.

import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { describe, it } from 'node:test'
import fixture from '../../scripts/fixtures/jupiter-country-club-ylopo-2026-12-04.json' with { type: 'json' }
import loxFixture from '../../scripts/fixtures/loxahatchee-club-ylopo-2026-12-04.json' with { type: 'json' }
import { inScope, scopeSearch, type ProviderListing } from './abacoaScopes.ts'
import { HOME_TYPE_SEARCHES, JCC_SCOPE, PRICE_BANDS, jccSearchUrl, jccSoldSearch, jccSoldSearchUrl } from './jupiterCountryClubScope.ts'
import * as guide from './jupiterCountryClub.ts'
import { publishableFees } from './clubFees.ts'
import { isClubInquiryType, inquiryClassification } from './clubInquiry.ts'

type Row = ProviderListing & { address: { fullStreetAddress: string; city: string } }
const rows = [...fixture.active, ...fixture.sold] as unknown as Row[]
const street = (l: Row) => l.address.fullStreetAddress
const countyStreets = new Set(guide.COUNTY.streets.map((s) => s.name.split(' ')[0].toLowerCase()))

describe('Jupiter Country Club listing scope', () => {
  it('keeps every community listing, each on a county community street', () => {
    assert.equal(fixture.active.length, 14)
    assert.equal(fixture.sold.length, 94)
    for (const l of rows) {
      assert.ok(inScope(l, JCC_SCOPE), `${street(l)} should be in scope`)
      assert.ok(countyStreets.has(street(l).split(' ')[1].toLowerCase()), `${street(l)} is not a community street`)
    }
  })

  it('rejects listings from another Jupiter club', () => {
    for (const l of loxFixture.active as unknown as Row[]) assert.equal(inScope(l, JCC_SCOPE), false, street(l))
  })

  it('pins every location to Jupiter, with no price floor and no town-wide search', () => {
    for (const l of JCC_SCOPE.locations) {
      assert.equal(l.city, 'Jupiter')
      assert.ok(l.community || l.subdivision, 'a bare city location would search all of Jupiter')
    }
    assert.equal('minPrice' in scopeSearch(JCC_SCOPE), false)
    assert.equal(/minPrice|maxPrice|propertyTypes/.test(decodeURIComponent(jccSearchUrl())), false)
  })

  it('keeps the community boundary on every shortcut', () => {
    const urls = [jccSearchUrl(), jccSoldSearchUrl(), ...[...HOME_TYPE_SEARCHES, ...PRICE_BANDS].map((b) => jccSearchUrl(b.filter))]
    for (const u of urls) {
      const plain = decodeURIComponent(u)
      JCC_SCOPE.locations.forEach((loc, i) => {
        for (const [k, v] of Object.entries(loc)) assert.ok(plain.includes(`s[locations][${i}][${k}]=${v}`))
      })
      assert.ok(u.length < 8000)
    }
    assert.ok(decodeURIComponent(jccSearchUrl({ propertyTypes: ['condo'] })).includes('s[propertyTypes][0]=condo'))
    for (let i = 1; i < PRICE_BANDS.length; i++) assert.equal(PRICE_BANDS[i].filter.minPrice, PRICE_BANDS[i - 1].filter.maxPrice)
  })

  it('asks for sold homes across the same boundary', () => {
    assert.equal(jccSoldSearch().soldOnly, true)
    assert.deepEqual(jccSoldSearch().locations, JCC_SCOPE.locations)
  })
})

describe('Jupiter Country Club county data and market snapshot', () => {
  it('adds up by street and home type', () => {
    const by = (type: string) => guide.COUNTY.streets.filter((s) => s.type === type).reduce((n, s) => n + s.parcels, 0)
    assert.equal(by('single'), guide.COUNTY.singleFamily.parcels)
    assert.equal(by('condo'), guide.COUNTY.condominium.parcels)
    assert.equal(guide.COUNTY.homes, by('single') + by('condo'))
    for (const s of guide.STREETS) assert.ok(s.note, `${s.name} has no description`)
  })

  it('splits the market by home type and withholds medians on small samples', () => {
    const m = guide.MARKET
    assert.equal(m.single.sold + m.condo.sold, m.all.sold)
    assert.equal(m.single.active + m.condo.active, m.all.active)
    for (const s of [m.all, m.single, m.condo]) {
      if (s.sold < m.minForMedian) assert.equal(s.medianSoldPrice, null)
    }
  })

  it('captions the hero as a county aerial', () => {
    assert.match(guide.HERO.caption, /Aerial: Palm Beach County, 2026\.$/)
  })

  it('ships the map, hero and share image', () => {
    for (const p of [guide.MAP.src, guide.OG.url, guide.HERO.src, guide.HERO.small]) assert.ok(existsSync(new URL(`../../public${p}`, import.meta.url)), p)
    const svg = readFileSync(new URL(`../../public${guide.MAP.src}`, import.meta.url), 'utf8')
    for (const label of ['Gatehouse', 'Grand Clubhouse', 'practice ground', 'Sports Club', 'pickleball', 'Tresana Blvd', 'CARRIAGE HOMES']) {
      assert.ok(svg.includes(label), label)
    }
  })
})

describe('Jupiter Country Club copy rules', () => {
  const copy = JSON.stringify([
    guide.META, guide.QUICK_FACTS, guide.OVERVIEW, guide.TIMELINE, guide.OWNERSHIP_MODEL, guide.SEASONAL, guide.STREETS,
    guide.HOME_TYPES, guide.COLLECTION_NAMES_NOTE, guide.GOLF_STATS, guide.GOLF_PROGRAM, guide.RENOVATION, guide.MEMBERSHIP_ANSWER,
    guide.MEMBERSHIP_TABLE, guide.NETWORK_NOTE, guide.MEMBERSHIP_QUESTIONS, guide.COSTS, guide.AMENITIES, guide.DRIVES,
    guide.TRADE_OFFS, guide.COMPARE, guide.SELLER_STEPS, guide.FAQS,
  ])

  it('keeps dollar figures out of the copy, and publishes no fee record', () => {
    assert.equal(/\$\s?\d/.test(copy), false)
    assert.deepEqual(publishableFees('jupiter-country-club'), [])
  })

  it('states that membership is required', () => {
    assert.match(guide.MEMBERSHIP_ANSWER, /membership is required/i)
    assert.match(guide.FAQS[0].a, /Membership is required with ownership/)
  })

  it('keeps unverified collection names out of the home types', () => {
    assert.equal(/Heritage|Signature Collection/.test(JSON.stringify(guide.HOME_TYPES)), false)
    assert.match(guide.COLLECTION_NAMES_NOTE, /not an official classification/)
  })

  it('dates the renovation status and promises no finish date', () => {
    assert.equal(guide.RENOVATION.asOf, guide.REVIEWED.facts)
    assert.match(guide.RENOVATION.caution, /not guarantees/)
  })

  it('answers at least fifteen distinct questions', () => {
    assert.ok(guide.FAQS.length >= 15)
    assert.equal(new Set(guide.FAQS.map((f) => f.q)).size, guide.FAQS.length)
  })

  it('makes no ranking, appreciation or who-should-live-here claim', () => {
    assert.equal(/\b(best|premier community|#1|top-ranked|appreciat|perfect for|ideal for|families will|retirees|safe neighborhood|exclusive enclave)/i.test(copy.replace(/Premier Brokers/g, '')), false)
  })

  it('compares all seven requested clubs and links each guide', () => {
    const names = guide.COMPARE.map((c) => c.name)
    for (const n of ['Admirals Cove', 'The Loxahatchee Club', 'Jonathan’s Landing', 'Mirasol', 'BallenIsles', 'PGA National', 'Panther National']) assert.ok(names.includes(n), n)
    for (const c of guide.COMPARE.slice(1)) assert.ok(c.href?.startsWith('/communities/') && c.link, c.name)
  })
})

describe('Jupiter Country Club lead routing', () => {
  it('has a CRM intent for each requested lead type', () => {
    for (const k of ['membership-fees', 'recent-sales', 'private-tour', 'listing-alerts', 'club-options', 'home-valuation'] as const) {
      assert.ok(isClubInquiryType(k), k)
      assert.match(inquiryClassification('Jupiter Country Club', k), /^Jupiter Country Club — /)
    }
  })

  it('shows no sitewide pop-up offer on the page', () => {
    const routing = readFileSync(new URL('./leadMagnetRouting.ts', import.meta.url), 'utf8')
    assert.ok(routing.includes("'/communities/jupiter-country-club',"))
  })
})
