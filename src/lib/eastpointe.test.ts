// Run with: npm test
//
// Fixture: scripts/fixtures/eastpointe-ylopo-2026-12-04.json is a trimmed copy
// of the live Ylopo listings found inside Eastpointe on 2026-12-04 by a ZIP
// 33418 sweep matched to county parcel addresses, plus nearby listings that are
// NOT in the community (PGA National, Mirasol, BallenIsles, Alton). No network.

import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { describe, it } from 'node:test'
import fixture from '../../scripts/fixtures/eastpointe-ylopo-2026-12-04.json' with { type: 'json' }
import { classifyProbe, inScope, scopeSearch, type ProviderListing } from './abacoaScopes.ts'
import {
  EASTPOINTE_SCOPE as SCOPE,
  EASTPOINTE_SEARCHES,
  eastpointeSearchUrl,
  eastpointeSoldSearch,
  eastpointeSoldSearchUrl,
} from './eastpointeScope.ts'
import * as guide from './eastpointe.ts'
import { publishableFees } from './clubFees.ts'
import { CLUB_INQUIRY_TYPES, inquiryClassification, isClubInquiryType } from './clubInquiry.ts'

type Row = ProviderListing & { address: { fullStreetAddress: string; city: string } }
const active = fixture.active as unknown as Row[]
const sold = fixture.sold as unknown as Row[]
const nearby = fixture.nearby as unknown as Row[]
const street = (l: Row) => l.address.fullStreetAddress

describe('Eastpointe listing scope', () => {
  it('keeps every listing found inside the gates, active and sold, and no neighbor', () => {
    assert.equal(active.length, 26)
    assert.ok(sold.length >= 30)
    for (const l of [...active, ...sold]) assert.ok(inScope(l, SCOPE), `${street(l)} should be in scope`)
    assert.ok(nearby.length >= 5)
    for (const l of nearby) assert.equal(inScope(l, SCOPE), false, `${street(l)} is not Eastpointe`)
  })

  it('asks for every plat name in both feed cities and never in Riviera Beach', () => {
    const cities = new Set(SCOPE.locations.map((l) => l.city))
    assert.deepEqual([...cities].sort(), ['Palm Beach Gardens', 'West Palm Beach'])
    for (const plat of ['Eastpointe Country Club 7', 'Eastpointe Sub 12-A', 'Eastpointe', 'Pinewood Condos']) {
      const found = SCOPE.locations.filter((l) => l.subdivision === plat).map((l) => l.city).sort()
      assert.deepEqual(found, ['Palm Beach Gardens', 'West Palm Beach'], plat)
    }
    assert.equal(/old marsh|marsh pointe|trevi|riviera|singer/i.test(JSON.stringify(SCOPE.locations)), false)
  })

  it('classifies results, a true empty and an out-of-scope answer differently', () => {
    assert.equal(classifyProbe(active, SCOPE).state, 'results')
    assert.deepEqual(classifyProbe([], SCOPE), { state: 'empty' })
    assert.deepEqual(classifyProbe([active[0], nearby[0]], SCOPE), { state: 'unavailable', reason: 'out-of-scope' })
  })

  it('uses one scope for active listings, sold cards and every search link', () => {
    assert.deepEqual(eastpointeSoldSearch().locations, SCOPE.locations)
    assert.equal(eastpointeSoldSearch().soldOnly, true)
    assert.equal('minPrice' in scopeSearch(SCOPE), false)
    const count = (u: string) => (decodeURIComponent(u).match(/\[city\]=/g) ?? []).length
    assert.equal(count(eastpointeSearchUrl()), SCOPE.locations.length)
    assert.equal(count(eastpointeSoldSearchUrl()), SCOPE.locations.length)
    assert.ok(decodeURIComponent(eastpointeSoldSearchUrl()).includes('s[soldOnly]=true'))
    for (const s of EASTPOINTE_SEARCHES) {
      const url = eastpointeSearchUrl(s.options)
      assert.ok(count(url) === SCOPE.locations.length || s.key === 'reserve', s.key)
      assert.ok(url.length < 12000, `${s.key} url is ${url.length} characters`)
    }
    assert.equal(count(eastpointeSearchUrl(EASTPOINTE_SEARCHES.find((s) => s.key === 'reserve')!.options)), 3)
  })

  it('price bands meet without a gap or an overlap in intent', () => {
    const o = (k: string) => EASTPOINTE_SEARCHES.find((s) => s.key === k)!.options
    assert.equal(o('under-600').maxPrice, o('600-1m').minPrice)
    assert.equal(o('600-1m').maxPrice, o('over-1m').minPrice)
  })
})

describe('Eastpointe copy rules', () => {
  const copy = JSON.stringify([
    guide.AT_A_GLANCE, guide.QUICK_FACTS, guide.OVERVIEW, guide.GOLF_TABLE, guide.GOLF_NOTES, guide.POINTE_POINTS,
    guide.MAP_DESCRIPTION, guide.AREAS, guide.HOME_TYPES, guide.RESERVE_POINTS, guide.NEW_VS_OLD, guide.MEMBERSHIP_SETTLED,
    guide.CATEGORIES, guide.COSTS, guide.ADDRESS_QUESTIONS, guide.FEE_DISCLAIMER, guide.DISTANCES, guide.COMPARE,
    guide.COMPARE_PGA, guide.FAQS, guide.NOT_VERIFIED,
  ])

  it('prints one dollar figure only: The Pointe project amount, as announced', () => {
    const figures = [...new Set(copy.match(/\$\s?\d[\d,.]*( million)?/g) ?? [])]
    assert.deepEqual(figures, ['$12 million'])
    assert.match(copy, /announced The Pointe as a \$12 million addition/)
    assert.deepEqual(publishableFees('eastpointe'), [])
  })

  it('makes no ranking, appreciation or unverified-architect claim', () => {
    assert.equal(/apprecia|sought-after|best value|most affordable|cheaper than|schulties|#1|top-rated/i.test(copy), false)
  })

  it('states the membership rule as the club words it: new homeowners, social, golf optional', () => {
    assert.match(copy, /all new Eastpointe homeowners are required to hold a Resident Social Membership/)
    assert.match(copy, /Full Golf is optional|full golf membership is optional/i)
  })

  it('home counts come from the county file and add up', () => {
    const c = guide.COUNTS
    assert.equal(c.houses + c.townhomes + c.briarwoodCondos + c.pinewoodCondos + c.reserveLots, c.residences)
    assert.equal(c.reserveLots, 75)
  })

  it('compares the six named clubs and links only the four with guides here', () => {
    assert.deepEqual(guide.COMPARE.map((c) => c.name), ['BallenIsles', 'Mirasol', 'PGA National', 'Ibis', 'Old Marsh', 'Frenchman’s Reserve'])
    assert.deepEqual(guide.COMPARE.map((c) => c.href).filter(Boolean), ['/communities/ballen-isles', '/communities/mirasol', '/communities/pga-national', '/communities/ibis'])
  })

  it('answers the thirteen buyer questions and ships the map', () => {
    assert.equal(guide.FAQS.length, 13)
    assert.ok(existsSync(new URL('../../public/images/eastpointe/eastpointe-map.svg', import.meta.url)))
  })

  it('the hero and share photos exist and are captioned with the person, not a course', () => {
    for (const u of [guide.HERO_PHOTO.src, guide.OG_IMAGE.url]) assert.ok(existsSync(new URL(`../../public${u}`, import.meta.url)), u)
    assert.match(guide.HERO_PHOTO.caption, /John Oliver/)
    assert.equal(/eastpointe|course|club/i.test(guide.HERO_PHOTO.caption + guide.HERO_PHOTO.alt + guide.OG_IMAGE.alt), false)
  })
})

describe('Eastpointe inquiry topics', () => {
  it('registers the five intents the page offers', () => {
    for (const t of ['membership-fees', 'private-tour', 'listing-alerts', 'club-options', 'market-report']) assert.ok(isClubInquiryType(t))
    assert.equal(CLUB_INQUIRY_TYPES['market-report'].tag, 'Market Report Request')
    assert.equal(inquiryClassification('Eastpointe', 'market-report'), 'Eastpointe — Market Report')
  })
})
