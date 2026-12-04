// Run with: npm test
//
// Fixture: scripts/fixtures/panther-national-ylopo-2026-12-04.json is a trimmed
// copy of the live Ylopo answers for the Panther National scope on 2026-12-04
// (homes and land, active and sold) plus Avenir listings that are NOT Panther
// National. No network.

import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { describe, it } from 'node:test'
import fixture from '../../scripts/fixtures/panther-national-ylopo-2026-12-04.json' with { type: 'json' }
import { classifyProbe, inScope, scopeFullSearchUrl, scopeSearch, type ProviderListing } from './abacoaScopes.ts'
import { CLUB_INQUIRY_TYPES, inquiryClassification, isClubInquiryType } from './clubInquiry.ts'
import {
  HOME_PRICE_BANDS,
  PANTHER_HOMES_SCOPE,
  PANTHER_LAND_SCOPE,
  PANTHER_LOCATIONS,
  PANTHER_STREETS,
  SOLD_NOTES,
  pantherSearchUrl,
  pantherSoldSearch,
  pantherSoldSearchUrl,
} from './pantherNationalScope.ts'

type Row = ProviderListing & { address: { fullStreetAddress: string; city: string } }
const rows = (k: 'activeHomes' | 'activeLand' | 'soldHomes' | 'soldLand' | 'otherAvenir') => fixture[k] as unknown as Row[]
const street = (r: Row) => r.address.fullStreetAddress
const onPantherStreet = (r: Row) => /Bernina|Monte Rosa|Panther National/.test(street(r))
const landing = readFileSync(new URL('../components/PantherNationalLanding.tsx', import.meta.url), 'utf8')
const guide = readFileSync(new URL('./pantherNational.ts', import.meta.url), 'utf8')
const mapData = JSON.parse(readFileSync(new URL('./pantherNationalData.generated.json', import.meta.url), 'utf8'))

describe('Panther National listing scope', () => {
  it('keeps every Panther National home and homesite, active and sold', () => {
    for (const k of ['activeHomes', 'activeLand', 'soldHomes', 'soldLand'] as const) {
      assert.ok(rows(k).length > 0, `${k} has rows`)
      for (const r of rows(k)) {
        assert.ok(inScope(r, PANTHER_HOMES_SCOPE), `${street(r)} should be in scope`)
        assert.ok(onPantherStreet(r), `${street(r)} should be on a Panther National street`)
      }
    }
  })

  it('leaves the rest of Avenir out, and will not show it if the feed ever returns it', () => {
    assert.ok(rows('otherAvenir').length >= 10)
    for (const r of rows('otherAvenir')) assert.equal(inScope(r, PANTHER_HOMES_SCOPE), false, `${street(r)} is not Panther National`)
    assert.deepEqual(classifyProbe(rows('otherAvenir'), PANTHER_HOMES_SCOPE), { state: 'unavailable', reason: 'out-of-scope' })
  })

  it('asks for homes and homesites separately, under separate cache keys', () => {
    assert.deepEqual(scopeSearch(PANTHER_HOMES_SCOPE).propertyTypes, ['house'])
    assert.deepEqual(scopeSearch(PANTHER_LAND_SCOPE).propertyTypes, ['land'])
    assert.notEqual(PANTHER_HOMES_SCOPE.slug, PANTHER_LAND_SCOPE.slug)
    assert.equal(classifyProbe(rows('activeLand'), PANTHER_LAND_SCOPE).state, 'results')
    assert.deepEqual(classifyProbe([], PANTHER_LAND_SCOPE), { state: 'empty' })
    assert.equal(classifyProbe(null, PANTHER_LAND_SCOPE, 'timeout').state, 'unavailable')
  })

  it('puts every alias and the property type on every full-search, price and sold link', () => {
    const links = [
      pantherSearchUrl({ propertyType: 'house' }),
      pantherSearchUrl({ propertyType: 'land' }),
      ...HOME_PRICE_BANDS.map((b) => pantherSearchUrl(b.filter)),
      pantherSoldSearchUrl('house'),
      pantherSoldSearchUrl('land'),
      scopeFullSearchUrl(PANTHER_HOMES_SCOPE),
      scopeFullSearchUrl(PANTHER_LAND_SCOPE),
    ]
    for (const url of links) {
      const decoded = decodeURIComponent(url)
      PANTHER_LOCATIONS.forEach((loc, i) => {
        const [k, v] = Object.entries(loc)[0]
        assert.ok(decoded.includes(`s[locations][${i}][${k}]=${v}`), `${v} missing from ${decoded}`)
      })
      assert.match(decoded, /s\[propertyTypes\]\[0\]=(house|land)/)
    }
    assert.match(pantherSoldSearchUrl('land'), /soldOnly\]=true/)
    assert.deepEqual(pantherSoldSearch('land').propertyTypes, ['land'])
    assert.equal(pantherSoldSearch('house').soldOnly, true)
    // Never the whole city.
    for (const loc of PANTHER_LOCATIONS) assert.ok(loc.subdivision || loc.community, 'no bare city entry')
    assert.ok(PANTHER_STREETS.length >= 4)
  })

  it('keys each card caution to a closing the feed really returned', () => {
    const sold = new Set([...rows('soldHomes'), ...rows('soldLand')].map((r) => r.mlsNumber))
    for (const mls of Object.keys(SOLD_NOTES)) assert.ok(sold.has(mls), `${mls} is not in the sold rows`)
  })
})

describe('Panther National page', () => {
  it('has the required H1, hero actions and jump links', () => {
    assert.match(landing, /Panther National Homes &amp; Homesites for Sale/)
    assert.match(landing, /See Homes &amp; Homesites/)
    assert.match(landing, /Request Current Availability/)
    for (const id of ['listings', 'map', 'buying', 'amenities', 'costs', 'sales', 'faqs']) {
      assert.ok(landing.includes(`['#${id}',`), `jump link to #${id}`)
      assert.ok(landing.includes(`id="${id}"`), `section #${id}`)
    }
  })

  it('offers exactly the three inquiry topics, each known to the server', () => {
    assert.match(landing, /types=\{\['current-inventory', 'membership-ownership', 'private-tour'\]\}/)
    assert.equal(CLUB_INQUIRY_TYPES['current-inventory'].label, 'Request Current Homes & Homesites')
    assert.equal(CLUB_INQUIRY_TYPES['membership-ownership'].label, 'Get Membership & Ownership Costs')
    assert.equal(CLUB_INQUIRY_TYPES['private-tour'].label, 'Arrange a Private Tour')
    for (const t of ['current-inventory', 'membership-ownership', 'private-tour']) assert.ok(isClubInquiryType(t))
    assert.equal(inquiryClassification('Panther National', 'private-tour'), 'Panther National — Private Tour')
  })

  it('carries no appreciation or VIP-access language and no old AI-edited photos', () => {
    const quotes = readFileSync(new URL('./agentQuotes.ts', import.meta.url), 'utf8')
    const entry = quotes.slice(quotes.indexOf("'panther-national'"), quotes.indexOf("'sonoma-isles'"))
    for (const text of [landing, guide.replace(/^\/\/.*$/gm, ''), entry]) {
      assert.doesNotMatch(text, /appreciation curve|VIP|pre-market|early positioning/i)
      assert.doesNotMatch(text, /public\/Panther National/)
    }
  })

  it('says membership is required and never calls it optional or undecided', () => {
    assert.match(guide, /Is club membership required in Panther National?/)
    assert.match(landing, /Membership is required in Panther National/)
    assert.doesNotMatch(guide + landing, /whether a given home or lot must join|required to carry a membership|any particular home or lot must carry/i)
  })

  it('keeps membership copy evergreen and asks for an inquiry', () => {
    assert.doesNotMatch(guide.replace(/^\/\/.*$/gm, '') + landing, /not published|does not publish|300 members|cap of 300/i)
    assert.match(landing, /<InquiryLink type="membership-ownership" \/>/)
  })

  it('shows both agent quotes with their authors', () => {
    assert.match(landing, /<ReviewedBy [^>]*quotes=\{getAgentQuotes\(PANTHER_SLUG\)\}/)
  })

  it('agrees with the generated county data', () => {
    const lots = mapData.settings.reduce((n: number, s: { lots: number }) => n + s.lots, 0)
    assert.equal(mapData.homeLots, 191)
    assert.ok(lots < mapData.homeLots, 'some platted lots carry no setting')
    assert.deepEqual(mapData.settings.map((s: { key: string }) => s.key), ['lake', 'preserve', 'golf'])
  })
})
