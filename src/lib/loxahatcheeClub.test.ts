// Run with: npm test
//
// Fixture: scripts/fixtures/loxahatchee-club-ylopo-2026-12-04.json is a trimmed
// copy of the live Ylopo answer for the club scope on 2026-12-04 (15 active, 35
// sold) plus ZIP 33458 listings from neighbouring places that are NOT the club
// (Stonebriar, Egret Cove, the other Maplewood neighbourhoods, Pennock Point and
// others). No network.

import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import fixture from '../../scripts/fixtures/loxahatchee-club-ylopo-2026-12-04.json' with { type: 'json' }
import { classifyProbe, inScope, scopeSearch, type ProviderListing } from './abacoaScopes.ts'
import {
  LOXCLUB_SCOPE,
  PRICE_BANDS,
  loxClubSearchUrl,
  loxClubSoldSearch,
  loxClubSoldSearchUrl,
} from './loxahatcheeClubScope.ts'
import * as guide from './loxahatcheeClub.ts'
import { publishableFees } from './clubFees.ts'
import { CLUB_INQUIRY_TYPES, inquiryClassification, isClubInquiryType } from './clubInquiry.ts'

type Row = ProviderListing & { address: { fullStreetAddress: string; city: string } }
const active = fixture.active as unknown as Row[]
const sold = fixture.sold as unknown as Row[]
const nearby = fixture.nearby33458 as unknown as Row[]
const street = (l: Row) => l.address.fullStreetAddress
const countyAddresses = new Set(guide.COUNTY.addresses)

describe('Loxahatchee Club listing scope', () => {
  it('keeps every club listing, active and sold, each at a county club-plat address', () => {
    assert.equal(active.length, 15)
    assert.equal(sold.length, 35)
    for (const l of [...active, ...sold]) {
      assert.ok(inScope(l, LOXCLUB_SCOPE), `${street(l)} should be in scope`)
      assert.ok(countyAddresses.has(street(l)), `${street(l)} should be on a club plat`)
    }
  })

  it('rejects neighbouring Jupiter communities', () => {
    assert.ok(nearby.length >= 10)
    for (const l of nearby) {
      assert.equal(countyAddresses.has(street(l)), false, `${street(l)} is on a club plat`)
      assert.equal(inScope(l, LOXCLUB_SCOPE), false, `${street(l)} is not the club`)
    }
  })

  it('classifies results, a true empty and an out-of-scope answer differently', () => {
    assert.equal(classifyProbe(active, LOXCLUB_SCOPE).state, 'results')
    assert.deepEqual(classifyProbe([], LOXCLUB_SCOPE), { state: 'empty' })
    assert.deepEqual(classifyProbe([active[0], nearby[0]], LOXCLUB_SCOPE), { state: 'unavailable', reason: 'out-of-scope' })
  })

  it('pins every location to Jupiter, with no price floor and no town-wide search', () => {
    for (const l of LOXCLUB_SCOPE.locations) {
      assert.equal(l.city, 'Jupiter')
      assert.ok(l.community || l.subdivision || l.neighborhood, 'a bare city location would search all of Jupiter')
    }
    assert.equal('minPrice' in scopeSearch(LOXCLUB_SCOPE), false)
    assert.equal(/minPrice|maxPrice|propertyTypes|amenities/.test(decodeURIComponent(loxClubSearchUrl())), false)
  })

  it('keeps the club boundary on every shortcut, with price bands that leave no gap', () => {
    const urls = [loxClubSearchUrl(), loxClubSoldSearchUrl(), ...PRICE_BANDS.map((b) => loxClubSearchUrl(b.filter))]
    for (const u of urls) {
      const plain = decodeURIComponent(u)
      LOXCLUB_SCOPE.locations.forEach((loc, i) => {
        for (const [k, v] of Object.entries(loc)) assert.ok(plain.includes(`s[locations][${i}][${k}]=${v}`))
      })
      assert.ok(u.length < 8000, 'search URL stays under the provider limit')
    }
    for (const b of PRICE_BANDS) assert.ok(/s\[(min|max)Price\]=\d+/.test(loxClubSearchUrl(b.filter)))
    for (let i = 1; i < PRICE_BANDS.length; i++) assert.equal(PRICE_BANDS[i].filter.minPrice, PRICE_BANDS[i - 1].filter.maxPrice)
  })

  it('asks for sold homes across the same boundary, newest first', () => {
    const s = loxClubSoldSearch()
    assert.equal(s.soldOnly, true)
    assert.deepEqual(s.locations, LOXCLUB_SCOPE.locations)
    const url = decodeURIComponent(loxClubSoldSearchUrl())
    assert.ok(url.includes('s[soldOnly]=true') && url.includes('s[orderBy]=soldDate,desc'))
  })
})

describe('Loxahatchee Club county map data', () => {
  it('counts each house in exactly one setting', () => {
    for (const s of guide.COUNTY.streets) {
      assert.equal(s.lake.length + s.golf.length + s.both.length + s.neither.length, s.homes, s.name)
    }
    assert.equal(guide.COUNTY.streets.reduce((n, s) => n + s.homes, 0), guide.COUNTY.homes)
  })
})

describe('Loxahatchee Club copy rules', () => {
  const marketing = JSON.stringify([
    guide.GLANCE, guide.FACILITIES, guide.HISTORY_LEAD, guide.NICKLAUS_QUOTE, guide.HISTORY, guide.RECOGNITION, guide.MAP_DESCRIPTION, guide.SETTING_GUIDE,
    guide.LOT_ORIENTATION, guide.MEMBERSHIP_SETTLED, guide.MEMBERSHIP_QUESTIONS, guide.MEMBERSHIP_ANSWER,
    guide.COSTS, guide.BEFORE_OFFER, guide.COMPARE, guide.FAQS,
  ])

  it('keeps dollar figures out of the copy, and publishes no fee record', () => {
    assert.equal(/\$\s?\d/.test(marketing), false, 'a dollar figure is hard-coded in the copy')
    assert.deepEqual(publishableFees('loxahatchee-club'), [])
  })

  it('makes no Platinum, referral, scarcity or appreciation claim', () => {
    assert.equal(/platinum|referral|sought-after|extremely limited|apprecia|hold(s)? (their|its) value/i.test(marketing), false)
  })

  it('claims no member-recommendation requirement, which could not be confirmed', () => {
    assert.equal(/recommended by|member’s recommendation/i.test(marketing + JSON.stringify(guide.SOURCES)), false)
  })

  it('states that membership is required for homeowners', () => {
    for (const s of [guide.MEMBERSHIP_ANSWER, guide.MEMBERSHIP_SETTLED.join(' '), guide.FAQS[0].a]) {
      assert.match(s, /Membership is required for homeowners/)
    }
  })

  it('tells the club history with both published opening years', () => {
    const opening = guide.HISTORY.find((h) => h.when === '1984–85')
    assert.ok(opening)
    assert.match(opening.what, /Nicklaus Design dates the opening to 1984; LINKS Magazine writes 1985/)
    assert.ok(guide.HISTORY.some((h) => h.when === '1992' && /U\.S\. Senior Amateur/.test(h.what)))
  })

  it('says the stock photo is not the club, wherever it is used', () => {
    assert.match(guide.PHOTOS.hero.caption, /^Stock photo .*not The Loxahatchee Club\.$/)
    assert.match(guide.PHOTOS.og.alt, /^Stock photo .*not The Loxahatchee Club$/)
  })

  it('attributes and dates the Forbes listing', () => {
    const forbes = guide.RECOGNITION.filter((r) => /Forbes/.test(r))
    assert.equal(forbes.length, 1)
    assert.match(forbes[0], /club’s website states/)
    assert.match(forbes[0], /2025/)
  })
})

describe('Loxahatchee Club inquiry intents', () => {
  it('offers the three intents the CRM already knows', () => {
    for (const k of ['membership-fees', 'membership-check', 'private-showing']) {
      assert.ok(isClubInquiryType(k), k)
    }
    assert.equal(CLUB_INQUIRY_TYPES['membership-fees'].label, 'Request Current Membership Fees')
    assert.equal(CLUB_INQUIRY_TYPES['membership-check'].label, 'Check Membership for a Specific Home')
    assert.match(inquiryClassification('The Loxahatchee Club', 'membership-check'), /^The Loxahatchee Club — /)
  })
})
