// Run with: npm test
//
// Fixture: scripts/fixtures/old-palm-ylopo-2026-12-04.json is a trimmed copy of
// the live Ylopo answers for the Old Palm names on 2026-12-04 (active and sold)
// plus BallenIsles listings that are NOT Old Palm. No network.

import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { describe, it } from 'node:test'
import fixture from '../../scripts/fixtures/old-palm-ylopo-2026-12-04.json' with { type: 'json' }
import { classifyProbe, inScope } from './abacoaScopes.ts'
import { CLUB_INQUIRY_TYPES, inquiryClassification, isClubInquiryType } from './clubInquiry.ts'
import * as guide from './oldPalm.ts'
import {
  OLDPALM_LOCATIONS,
  OLDPALM_SCOPE,
  PRICE_BANDS,
  collectionOfAddress,
  oldPalmActiveSearch,
  oldPalmSearchUrl,
  oldPalmSoldSearch,
  oldPalmSoldSearchUrl,
  salesWithin,
  soldFigures,
  uniqueSales,
  type MarketRow,
} from './oldPalmScope.ts'

const rows = (k: 'active' | 'sold' | 'ballenIsles') => fixture[k] as unknown as MarketRow[]
const street = (r: MarketRow) => r.address!.fullStreetAddress!
const landing = readFileSync(new URL('../components/OldPalmLanding.tsx', import.meta.url), 'utf8')
const mapData = JSON.parse(readFileSync(new URL('./oldPalmData.generated.json', import.meta.url), 'utf8'))
const svg = readFileSync(new URL('../../public/images/old-palm/old-palm-map.svg', import.meta.url), 'utf8')
/** Every string the page and the PDF can print from the content record. */
const copy = JSON.stringify(Object.entries(guide).filter(([k]) => k !== 'URLS' && k !== 'SOURCES').map(([, v]) => v))

describe('Old Palm listing scope', () => {
  it('keeps every Old Palm listing, active and sold, and sorts each into a collection', () => {
    for (const k of ['active', 'sold'] as const) {
      assert.ok(rows(k).length > 0)
      for (const r of rows(k)) {
        assert.ok(inScope(r, OLDPALM_SCOPE), `${street(r)} should be in scope`)
        assert.ok(collectionOfAddress(street(r)), `${street(r)} should be on a residential street`)
      }
    }
  })

  it('leaves BallenIsles out, including Grand Palm Way', () => {
    for (const r of rows('ballenIsles')) {
      assert.equal(inScope(r, OLDPALM_SCOPE), false, `${street(r)} is not Old Palm`)
      assert.equal(collectionOfAddress(street(r)), undefined)
    }
    assert.deepEqual(classifyProbe(rows('ballenIsles'), OLDPALM_SCOPE), { state: 'unavailable', reason: 'out-of-scope' })
  })

  it('reads both spellings of Belladonna Court', () => {
    assert.equal(collectionOfAddress('11745 Bella Donna Court'), 'grand')
    assert.equal(collectionOfAddress('11745 Belladonna Ct'.replace('Ct', 'Court')), 'grand')
  })

  it('never searches a bare city, and keeps limits the provider honors', () => {
    for (const loc of OLDPALM_LOCATIONS) assert.ok(loc.subdivision || loc.community)
    assert.ok((oldPalmSoldSearch(100).limit as number) <= 100)
    assert.ok((oldPalmActiveSearch().limit as number) <= 100)
    for (const url of [oldPalmSearchUrl(), ...PRICE_BANDS.map((b) => oldPalmSearchUrl(b.filter)), oldPalmSoldSearchUrl()]) {
      assert.ok(decodeURIComponent(url).includes('s[locations][0][community]=Old Palm'))
      assert.ok(decodeURIComponent(url).includes('s[propertyTypes][0]=house'))
    }
    assert.match(oldPalmSoldSearchUrl(), /soldOnly\]=true/)
  })
})

describe('Old Palm market arithmetic', () => {
  const now = new Date('2026-12-04T12:00:00Z')

  it('counts a closing once', () => {
    const doubled = [...rows('sold'), ...rows('sold')]
    assert.equal(uniqueSales(doubled).length, uniqueSales(rows('sold')).length)
  })

  it('limits sales to the period and computes figures from them', () => {
    const all = uniqueSales(rows('sold'))
    const year = salesWithin(all, 12, now)
    const three = salesWithin(all, 36, now)
    assert.ok(year.length > 0 && year.length < three.length)
    for (const r of year) assert.ok(r.soldDate! >= '2025-12-04')
    const f = soldFigures(year)
    assert.ok(f.count > 0 && f.medianPrice! > 1_000_000 && f.avgPricePerSqFt! > 100)
    assert.ok(f.medianDays === undefined || f.medianDays > 0)
    assert.deepEqual(soldFigures([]), { count: 0, medianPrice: undefined, avgPricePerSqFt: undefined, medianDays: undefined })
  })
})

describe('Old Palm page', () => {
  it('has the required H1, hero actions and jump targets', () => {
    assert.equal(guide.H1, 'Old Palm Golf Club Homes for Sale & Luxury Community Guide')
    assert.match(landing, /View Old Palm Homes for Sale/)
    assert.match(landing, /Request Current Membership Information/)
    for (const [, id] of landing.matchAll(/\['#([a-z-]+)', /g)) assert.ok(landing.includes(`id="${id}"`), `section #${id}`)
    for (const c of guide.COLLECTIONS) assert.ok(c.lots > 0)
  })

  it('prints no fee or market dollar figure in its copy', () => {
    assert.doesNotMatch(copy, /\$/)
    assert.doesNotMatch(copy, /median sale|average price/i)
  })

  it('keeps the facts it was asked to get right', () => {
    assert.doesNotMatch(copy + landing, /(?<!just )west of (Florida’s |the )Turnpike/i)
    assert.match(copy, /east of Florida’s Turnpike/)
    assert.match(guide.STREET_NOTE, /Grand Palm Way.*BallenIsles/)
    assert.ok(!guide.STREETS.some((s) => s.street === 'Grand Palm Way'))
    assert.match(guide.AWARD, /second/)
    assert.equal(guide.LIFESTYLE_SIZES.length, 4)
    assert.match(guide.NOT_ADVERTISED, /do not offer it as a benefit/)
  })

  it('has at least twenty FAQs and flags the property-specific ones', () => {
    assert.ok(guide.FAQS.length >= 20)
    assert.ok(guide.FAQS.some((f) => f.specific))
    assert.equal(new Set(guide.FAQS.map((f) => f.q)).size, guide.FAQS.length)
  })

  it('does not combine guest casitas with the homes', () => {
    assert.equal(mapData.homeLots, 314)
    assert.equal(mapData.collections.reduce((n: number, c: { lots: number }) => n + c.lots, 0), 314)
    assert.match(guide.POOLS_CASITAS, /not counted/)
  })

  it('names no owner on the map', () => {
    assert.doesNotMatch(svg, /owner|trust\b|LLC/i)
    for (const label of ['Golf Estates', 'Isle Estates', 'Grand Estates', 'Custom Estates', 'PGA', 'Central', 'Turnpike']) {
      assert.ok(svg.includes(label), `map label ${label}`)
    }
  })

  it('offers inquiry topics the server knows, tagged by community', () => {
    const types = landing.match(/const TYPES = \[([^\]]+)\]/)![1].match(/[a-z-]+/g)!.filter((t) => t !== 'const')
    assert.ok(types.length >= 6)
    for (const t of types) assert.ok(isClubInquiryType(t), t)
    // Sold cards offer an owner's street question, so the form must carry that topic.
    assert.ok(types.includes('street-sales'))
    assert.equal(guide.MEMBERSHIP_CTA, 'Request Current Old Palm Membership & Ownership Information')
    assert.equal(CLUB_INQUIRY_TYPES['estate-valuation'].tag, 'Estate Valuation Request')
    assert.equal(inquiryClassification('Old Palm', 'closed-sales'), 'Old Palm — Closed Sales Request')
  })
})
