// Run with: npm test
//
// Fixture: scripts/fixtures/frenchmans-creek-ylopo-2026-12-04.json is a trimmed
// copy of the live Ylopo answer for the Frenchman's Creek scope on 2026-12-04,
// plus nearby listings that are NOT in the club community (Azure, Frenchman's
// Reserve and Harbor, Frenchmen's Landing). No network.

import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { describe, it } from 'node:test'
import fixture from '../../scripts/fixtures/frenchmans-creek-ylopo-2026-12-04.json' with { type: 'json' }
import { classifyProbe, inScope, scopeSearch, type ProviderListing } from './abacoaScopes.ts'
import {
  FRENCHMANS_CREEK_SCOPE as SCOPE,
  frenchmansCreekSearchUrl,
  frenchmansCreekSoldSearch,
  frenchmansCreekSoldSearchUrl,
} from './frenchmansCreekScope.ts'
import * as guide from './frenchmansCreek.ts'
import { publishableFees } from './clubFees.ts'
import { CLUB_INQUIRY_TYPES, inquiryClassification, isClubInquiryType } from './clubInquiry.ts'

type Row = ProviderListing & { address: { fullStreetAddress: string; city: string } }
const active = fixture.active as unknown as Row[]
const sold = fixture.sold as unknown as Row[]
const nearby = fixture.nearby as unknown as Row[]
const street = (l: Row) => l.address.fullStreetAddress

describe('Frenchman’s Creek listing scope', () => {
  it('keeps every scoped listing, active and sold, and no neighbor', () => {
    assert.ok(active.length >= 5 && sold.length >= 5)
    for (const l of [...active, ...sold]) assert.ok(inScope(l, SCOPE), `${street(l)} should be in scope`)
    assert.ok(nearby.length >= 5)
    for (const l of nearby) assert.equal(inScope(l, SCOPE), false, `${street(l)} is not Frenchman’s Creek`)
  })

  it('names no neighboring community in the scope', () => {
    assert.equal(/reserve|harbo|landing|azure/i.test(JSON.stringify(SCOPE.locations)), false)
    for (const l of SCOPE.locations) assert.equal(l.city, 'Palm Beach Gardens')
  })

  it('classifies results, a true empty and an out-of-scope answer differently', () => {
    assert.equal(classifyProbe(active, SCOPE).state, 'results')
    assert.deepEqual(classifyProbe([], SCOPE), { state: 'empty' })
    assert.deepEqual(classifyProbe([active[0], nearby[0]], SCOPE), { state: 'unavailable', reason: 'out-of-scope' })
  })

  it('uses one scope for active listings, sold cards and both search links, with no price filter', () => {
    assert.deepEqual(frenchmansCreekSoldSearch().locations, SCOPE.locations)
    assert.equal(frenchmansCreekSoldSearch().soldOnly, true)
    assert.equal('minPrice' in scopeSearch(SCOPE), false)
    const count = (u: string) => (decodeURIComponent(u).match(/\[city\]=/g) ?? []).length
    assert.equal(count(frenchmansCreekSearchUrl()), SCOPE.locations.length)
    assert.equal(count(frenchmansCreekSoldSearchUrl()), SCOPE.locations.length)
    assert.ok(decodeURIComponent(frenchmansCreekSoldSearchUrl()).includes('s[soldOnly]=true'))
    assert.equal(/minPrice|maxPrice/.test(frenchmansCreekSearchUrl()), false)
    assert.ok(frenchmansCreekSoldSearchUrl().length < 8000)
  })
})

describe('Frenchman’s Creek copy rules', () => {
  const copy = JSON.stringify([
    guide.QUICK_FACTS, guide.GOLF_TABLE, guide.GOLF_NOTES, guide.CLUBHOUSE_POINTS, guide.BEACH_POINTS, guide.MAP_DESCRIPTION,
    guide.HOME_TYPES, guide.LOT_CHECKS, guide.DOCK_CHECKS, guide.SECURITY, guide.COSTS, guide.ADDRESS_QUESTIONS,
    guide.INCLUDED_IN_DUES, guide.COMPARE, guide.FAQS, guide.NOT_VERIFIED,
  ])

  it('prints one dollar figure only: the project amount, labelled as announced in 2022', () => {
    const figures = copy.match(/\$\s?\d[\d,.]*( million)?/g) ?? []
    assert.deepEqual(figures, ['$74 million'])
    assert.match(copy, /February 2022 at \$74 million/)
    assert.deepEqual(publishableFees('frenchmans-creek'), [])
  })

  it('omits the unsupported total, square footage and “no fixed bridge” claims', () => {
    assert.equal(/150 million|square (feet|foot)|sq\.? ?ft|no fixed bridge|apprecia|sought-after/i.test(copy), false)
  })

  it('compares the three named clubs', () => {
    assert.deepEqual(guide.COMPARE.map((c) => c.href), ['/communities/admirals-cove', '/communities/ballen-isles', '/communities/mirasol', '/communities/old-palm'])
  })

  it('says the stock photo is not the club, wherever it is used', () => {
    assert.match(guide.PHOTOS.hero.caption, /^Stock photo .*not Frenchman’s Creek\.$/)
    assert.match(guide.PHOTOS.og.alt, /^Stock photo .*not Frenchman’s Creek$/)
  })

  it('ships both maps', () => {
    for (const f of ['frenchmans-creek-map.svg', 'frenchmans-creek-beach-inset.svg']) {
      assert.ok(existsSync(new URL(`../../public/images/frenchmans-creek/${f}`, import.meta.url)), f)
    }
  })
})

describe('Frenchman’s Creek inquiry topics', () => {
  it('registers the three intents the page preselects', () => {
    for (const t of ['membership-fees', 'home-costs', 'private-tour']) assert.ok(isClubInquiryType(t))
    assert.equal(CLUB_INQUIRY_TYPES['home-costs'].label, 'Check Costs for a Specific Home')
    assert.equal(CLUB_INQUIRY_TYPES['private-tour'].label, 'Arrange a Private Tour')
    assert.equal(inquiryClassification('Frenchman’s Creek', 'home-costs'), 'Frenchman’s Creek — Costs for a Specific Home')
  })
})
