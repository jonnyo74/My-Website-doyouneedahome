// Run with: npm test
//
// Fixture: scripts/fixtures/bears-club-ylopo-2026-12-04.json is a trimmed copy
// of the live Ylopo answers for the Bear's Club scope on 2026-12-04 (active and
// sold) plus Admirals Cove listings that are NOT Bear's Club. No network.

import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { describe, it } from 'node:test'
import fixture from '../../scripts/fixtures/bears-club-ylopo-2026-12-04.json' with { type: 'json' }
import data from './bearsClubData.generated.json' with { type: 'json' }
import { COLLECTIONS, COMPARE, FAQS, MAP_PINS, MEMBERSHIP_KNOWN, META, STREET_NOTES } from './bearsClub.ts'
import { BEARS_LOCATIONS, BEARS_SCOPE, PRICE_BANDS, SOLD_NOTES, bearsSearchUrl, bearsSoldSearch, bearsSoldSearchUrl } from './bearsClubScope.ts'
import { inScope, scopeFullSearchUrl, type ProviderListing } from './abacoaScopes.ts'
import { CLUB_INQUIRY_TYPES, inquiryClassification } from './clubInquiry.ts'

type Row = ProviderListing & { mlsNumber: string; address: { fullStreetAddress: string } }
const rows = (k: 'active' | 'sold' | 'other') => fixture[k] as unknown as Row[]
const read = (p: string) => readFileSync(new URL(p, import.meta.url), 'utf8')
const landing = read('../components/BearsClubLanding.tsx')
const facts = read('./bearsClub.ts').replace(/^\/\/.*$/gm, '')
const quotes = read('./agentQuotes.ts')
const quoteEntry = quotes.slice(quotes.indexOf("'bears-club'"), quotes.indexOf("'panther-national'"))
const communities = read('./communities.ts')
const entry = communities.slice(communities.indexOf("slug: 'bears-club'"), communities.indexOf("slug: 'panther-national'"))

describe('Bear’s Club listing scope', () => {
  it('keeps every Bear’s Club row, active and sold, on a Bear’s Club street', () => {
    for (const k of ['active', 'sold'] as const) {
      assert.ok(rows(k).length >= 5, `${k} has rows`)
      for (const r of rows(k)) {
        assert.ok(inScope(r, BEARS_SCOPE), `${r.address.fullStreetAddress} should be in scope`)
        assert.match(r.address.fullStreetAddress, /Bears? Club|Via Del Orso|Villa/i)
      }
    }
  })

  it('leaves the neighbouring club out', () => {
    assert.ok(rows('other').length >= 10)
    for (const r of rows('other')) assert.equal(inScope(r, BEARS_SCOPE), false, r.address.fullStreetAddress)
  })

  it('puts every alias on the full-search, price and sold links', () => {
    const links = [bearsSearchUrl(), ...PRICE_BANDS.map((b) => bearsSearchUrl(b.filter)), bearsSoldSearchUrl(), scopeFullSearchUrl(BEARS_SCOPE)]
    for (const url of links) {
      const decoded = decodeURIComponent(url)
      BEARS_LOCATIONS.forEach((loc, i) => {
        const [k, v] = Object.entries(loc)[0]
        assert.ok(decoded.includes(`s[locations][${i}][${k}]=${v}`), `${v} missing from ${decoded}`)
      })
    }
    assert.match(bearsSoldSearchUrl(), /soldOnly\]=true/)
    assert.equal(bearsSoldSearch().soldOnly, true)
  })

  it('keys each card caution to a closing the feed really returned', () => {
    const sold = new Set(rows('sold').map((r) => r.mlsNumber))
    for (const mls of Object.keys(SOLD_NOTES)) assert.ok(sold.has(mls), `${mls} is not in the sold rows`)
  })
})

describe('Bear’s Club page', () => {
  it('has the required H1, hero actions and jump links', () => {
    assert.match(landing, /The Bear’s Club Jupiter — Luxury Homes for Sale &amp; Private Golf Community Guide/)
    assert.match(landing, /Explore Available Residences/)
    assert.match(landing, /Request a Private Consultation/)
    for (const [, id] of landing.matchAll(/\['#([a-z-]+)', '/g)) assert.ok(landing.includes(`id="${id}"`), `section #${id}`)
  })

  it('answers at least fifteen distinct questions and compares nine clubs', () => {
    assert.ok(FAQS.length >= 15)
    assert.equal(new Set(FAQS.map((f) => f.q)).size, FAQS.length)
    assert.equal(COMPARE.length, 9)
    for (const c of COMPARE) {
      if (c.href) assert.ok(communities.includes(`slug: '${c.href.split('/').pop()}'`), `${c.href} has no page`)
    }
  })

  it('says membership is required for homeowners on the page and in the guide offer', () => {
    assert.match(MEMBERSHIP_KNOWN.join(' '), /Membership is required for homeowners/)
    assert.match(FAQS.find((f) => /mandatory for homeowners/.test(f.q))!.a, /^Yes\. Membership is required for homeowners/)
    assert.match(COMPARE[0].membership, /^Required for homeowners/)
    // leadMagnets imports through the '@/' alias, which node cannot resolve: read it as text.
    const magnets = read('./leadMagnets.ts')
    assert.match(magnets.slice(magnets.indexOf("key: 'bears-club-buyer-guide'")), /summary:\s+'Membership is required for homeowners at The Bear’s Club/)
  })

  it('prints no fee figure and no dollar amount in its copy', () => {
    for (const text of [facts, entry, quoteEntry]) assert.doesNotMatch(text, /\$\s?\d/)
  })

  it('carries no off-market, transaction-history, stale-range or unverified amenity claim', () => {
    for (const text of [facts, landing, entry, quoteEntry]) {
      assert.doesNotMatch(text, /off[- ]market|never reaches|significant transactions|pre-market|within 24 hours|\$4M/i)
    }
    assert.doesNotMatch(entry, /pickleball|resort pool|widely regarded|premier/i)
  })

  it('shares John’s own photo, naming the person and no venue', () => {
    assert.match(facts, /url: '\/images\/bears-club\/john-oliver-backswing-og\.jpg'/)
    assert.match(facts, /alt: 'John Oliver of DO Homes Group mid-backswing on a tee box'/)
  })

  it('does not link to the club’s own site outside the source list', () => {
    assert.doesNotMatch(landing, /thebearsclub\.com/)
  })

  it('matches the directory entry and the generated county data', () => {
    assert.ok(entry.includes(META.title))
    assert.ok(entry.includes(META.description))
    assert.ok(META.title.length <= 60 && META.description.length <= 160)
    assert.deepEqual(data.streets.map((s) => s.name).sort(), Object.keys(STREET_NOTES).sort())
    assert.equal(COLLECTIONS.length, 5)
    const script = read('../../scripts/build-bears-club-data.mjs')
    assert.equal(MAP_PINS.length, script.slice(script.indexOf('const PINS'), script.indexOf('const swatch')).match(/^\s+\['/gm)?.length)
    for (const p of data.sales) assert.equal(p.estate.count + p.golfVilla.count + p.cottage.count, p.homes)
  })

  it('offers only inquiry topics the server knows, and a guide that exists', () => {
    const types = landing.match(/types=\{\[([^\]]+)\]\}/)![1].match(/[a-z-]+/g)!
    assert.equal(types.length, 7)
    for (const t of types) assert.ok(t in CLUB_INQUIRY_TYPES, t)
    assert.equal(inquiryClassification('The Bear’s Club', 'estate-valuation'), 'The Bear’s Club — Estate Valuation (Owner)')
    assert.ok(existsSync(new URL('../../private/reports/bears-club-buyer-membership-guide-2026.pdf', import.meta.url)))
    assert.ok(existsSync(new URL('../app/bears-club-buyer-membership-guide/page.tsx', import.meta.url)))
  })
})
