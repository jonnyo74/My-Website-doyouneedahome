// Run with: npm test
//
// Fixture: scripts/fixtures/ibis-ylopo-2026-12-04.json is a trimmed copy of the
// live Ylopo answer for the Ibis scope on 2026-12-04 (all 47 active, the 40
// newest sold) plus ZIP 33412 listings beside the gates that are NOT Ibis
// (Bayhill Estates, Rustic Lakes, Carleton Oaks). No network.

import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import fixture from '../../scripts/fixtures/ibis-ylopo-2026-12-04.json' with { type: 'json' }
import data from './ibisData.generated.json' with { type: 'json' }
import { classifyProbe, inScope, scopeProbeUrl, scopeSearch, type AbacoaScope, type ProviderListing } from './abacoaScopes.ts'
import {
  IBIS_SCOPE,
  MLS_NEIGHBORHOODS,
  NEIGHBORHOOD_IDS,
  PRICE_BANDS,
  TYPE_SEARCHES,
  ibisNeighborhoodLocations,
  ibisNeighborhoodSearchUrl,
  ibisSearchUrl,
  ibisSoldSearch,
  ibisSoldSearchUrl,
} from './ibisScope.ts'
import * as guide from './ibis.ts'
import { publishableFees } from './clubFees.ts'
import { CLUB_INQUIRY_TYPES, inquiryClassification, isClubInquiryType } from './clubInquiry.ts'

type Row = ProviderListing & { address: { fullStreetAddress: string; city: string } }
const active = fixture.active as unknown as Row[]
const sold = fixture.sold as unknown as Row[]
const nearby = fixture.nearby33412 as unknown as Row[]
const street = (l: Row) => l.address.fullStreetAddress
const key = (l: { community?: string; subdivision?: string }) => `${l.community ? 'c' : 's'}|${l.community ?? l.subdivision}`

describe('Ibis listing scope', () => {
  it('keeps every Ibis listing, active and sold, and no nearby one', () => {
    assert.equal(active.length, 47)
    for (const l of [...active, ...sold]) assert.ok(inScope(l, IBIS_SCOPE), `${street(l)} should be in scope`)
    assert.ok(nearby.length >= 6, 'the fixture covers the communities that share the ZIP')
    for (const l of nearby) assert.equal(inScope(l, IBIS_SCOPE), false, `${street(l)} is not Ibis`)
  })

  it('classifies results, a true empty and an out-of-scope answer differently', () => {
    assert.equal(classifyProbe(active, IBIS_SCOPE).state, 'results')
    assert.deepEqual(classifyProbe([], IBIS_SCOPE), { state: 'empty' })
    assert.deepEqual(classifyProbe([active[0], nearby[0]], IBIS_SCOPE), { state: 'unavailable', reason: 'out-of-scope' })
  })

  it('pins every location to West Palm Beach, names each once, and asks for no price floor', () => {
    for (const l of IBIS_SCOPE.locations) assert.equal(l.city, 'West Palm Beach')
    assert.deepEqual(IBIS_SCOPE.cities, ['WEST PALM BEACH'])
    assert.equal(new Set(IBIS_SCOPE.locations.map(key)).size, IBIS_SCOPE.locations.length)
    assert.equal('minPrice' in scopeSearch(IBIS_SCOPE), false)
    assert.equal(/minPrice|maxPrice|propertyTypes|amenities/.test(decodeURIComponent(ibisSearchUrl())), false)
  })

  it('leaves out the names that return homes outside the gates', () => {
    const names = IBIS_SCOPE.locations.map((l) => (l.community ?? l.subdivision ?? '').toLowerCase())
    for (const bad of ['the preserve', 'osprey isles', 'bayhill estates', 'rustic lakes', 'carleton oaks', 'ibis reserve']) assert.equal(names.includes(bad), false, bad)
    assert.equal(IBIS_SCOPE.locations.some((l) => 'neighborhood' in l), false, 'the "Pineapple Park / Ibis" neighborhood key returns Bayhill Estates and Rustic Lakes')
    assert.equal(IBIS_SCOPE.locations.some((l) => l.subdivision === 'Ibis Golf And Country Club 23'), false, 'plat 23 is the apartments')
  })

  it('stays under the provider’s request-length limit (about 16,000 characters)', () => {
    assert.ok(scopeProbeUrl(IBIS_SCOPE, 'cb_0123456789').length < 15_000, 'widget and probe request')
    assert.ok(ibisSoldSearchUrl().length < 15_000, 'longest search-site link')
    const soldApi = `https://portal.ylopo.com/api/1.0/listings?partyWebsite=search.doyouneedahome.com&s=${encodeURIComponent(JSON.stringify(ibisSoldSearch()))}&callback=cb_0123456789`
    assert.ok(soldApi.length < 15_000, 'sold cards request')
  })

  it('links only filters the provider honors, and price bands with no gap', () => {
    for (const t of TYPE_SEARCHES) assert.ok(/s\[propertyTypes\]\[0\]=(house|condo)$/.test(decodeURIComponent(ibisSearchUrl(t.filter))))
    for (const b of PRICE_BANDS) assert.ok(/s\[(min|max)Price\]=\d+/.test(ibisSearchUrl(b.filter)))
    for (let i = 1; i < PRICE_BANDS.length; i++) assert.equal(PRICE_BANDS[i].filter.minPrice, PRICE_BANDS[i - 1].filter.maxPrice)
  })

  it('shows sold homes across the whole scope, newest first', () => {
    const s = ibisSoldSearch()
    assert.equal(s.soldOnly, true)
    assert.deepEqual(s.locations, IBIS_SCOPE.locations)
    const url = decodeURIComponent(ibisSoldSearchUrl())
    assert.ok(url.includes('s[soldOnly]=true') && url.includes('s[orderBy]=soldDate,desc'))
  })
})

describe('Ibis neighborhoods', () => {
  const hoods = data.neighborhoods
  // "8810 Lakes Boulevard" and the county's "Lakes Boulevard" agree on their leading words.
  const SUFFIX = /\s(Drive|Lane|Way|Place|Terrace|Court|Boulevard|Trace|Run|Circle|North|South|East|West|Dr|Ln|Pl|Ter|Ct|Blvd|Trce|N|S|E|W)$/i
  const base = (s: string) => {
    // Agents sometimes repeat the house number after the street ("10685 La Strada 10685").
    // Unit numbers ("Drive 6a") go the same way.
    let v = s.replace(/\S*\d\S*/g, ' ').replace(/\s+/g, ' ').trim()
    while (SUFFIX.test(v)) v = v.replace(SUFFIX, '')
    return v.toUpperCase().replace(/[^A-Z ]/g, '').replace('POINTE', 'POINT')
  }

  it('has exactly 33, matching the directory ids, the MLS names and the map markers', () => {
    assert.equal(hoods.length, 33)
    assert.deepEqual(hoods.map((n) => n.id).sort(), [...NEIGHBORHOOD_IDS].sort())
    assert.equal(MLS_NEIGHBORHOODS.length, 33)
    assert.deepEqual(hoods.map((n) => n.marker), Array.from({ length: 33 }, (_, i) => i + 1))
    assert.equal(new Set(hoods.map((n) => n.name)).size, 33)
  })

  it('adds up to the county total, with every home in one neighborhood', () => {
    assert.equal(hoods.reduce((s, n) => s + n.homes, 0), data.homes)
    assert.equal(data.uses.single + data.uses.townhouse + data.uses.condo + data.uses.vacant, data.homes)
    assert.ok(data.homes > 1800 && data.homes < 1900)
    for (const n of hoods) {
      assert.ok(n.streets.length > 0, `${n.name} has no street`)
      assert.ok(n.miles.clubhouse > 0 && n.miles.clubhouse < 5, `${n.name} distance`)
      assert.ok(n.position[0] > 0 && n.position[0] < 100 && n.position[1] > 0 && n.position[1] < 100, `${n.name} marker is on the map`)
      if (n.type !== 'condo') assert.ok(n.settings && n.lotAcres, `${n.name} has lot data`)
    }
  })

  it('records the home types the county does: two condominiums and two townhouse neighborhoods', () => {
    assert.deepEqual(hoods.filter((n) => n.type === 'condo').map((n) => n.id), ['orchid-hammock', 'orchid-reserve'])
    assert.deepEqual(hoods.filter((n) => n.type === 'townhouse').map((n) => n.id), ['larkspur-landing', 'sandpiper-cove'])
    for (const t of new Set(hoods.map((n) => n.type))) assert.ok(guide.TYPE_LABEL[t], t)
  })

  it('gives every neighborhood a search made only of names in the verified scope', () => {
    const scope = new Set(IBIS_SCOPE.locations.map(key))
    for (const id of NEIGHBORHOOD_IDS) {
      const locs = ibisNeighborhoodLocations(id)
      for (const l of locs) assert.ok(scope.has(key(l)), `${id}: ${key(l)} is not in the Ibis scope`)
      assert.ok(ibisNeighborhoodSearchUrl(id).includes('s[locations][0][community]=Ibis%20-%20'))
    }
    assert.equal(ibisNeighborhoodLocations('egret-lakes').some((l) => l.subdivision === 'Ibis Golf And Country Club 2'), false, 'plat 2 is shared by the three Egrets')
  })

  it('returns only that neighborhood’s streets for each neighborhood search', () => {
    let matched = 0
    for (const n of hoods) {
      const scope: AbacoaScope = { ...IBIS_SCOPE, prefixes: undefined, locations: ibisNeighborhoodLocations(n.id) }
      const streets = n.streets.map(base)
      for (const l of [...active, ...sold].filter((l) => inScope(l, scope))) {
        matched++
        assert.ok(streets.includes(base(street(l))), `${street(l)} came back for ${n.name} (${n.streets.join(', ')})`)
      }
    }
    assert.ok(matched >= 60, `only ${matched} fixture listings matched a neighborhood search`)
  })

  it('keeps notes only for real neighborhoods', () => {
    for (const id of Object.keys(guide.NEIGHBORHOOD_NOTES)) assert.ok(NEIGHBORHOOD_IDS.includes(id), id)
  })
})

describe('Ibis copy rules', () => {
  const feeCopy = JSON.stringify([
    guide.CATEGORIES, guide.MEMBERSHIP_TABLE, guide.MEMBERSHIP_ANSWER, guide.CLUB_CHARGES, guide.ASSOCIATIONS, guide.COSTS,
    guide.DUE_DILIGENCE, guide.COMPARE, guide.COMPARE_NOTE, guide.NEIGHBORHOOD_NOTES, guide.BUYER_GUIDE, guide.CTA, guide.TRADE_OFFS,
    guide.DISTANCES, guide.CLUB_LIFE, guide.COURSES, guide.PRACTICE, guide.NOT_VERIFIED,
  ])
  const allCopy = feeCopy + JSON.stringify([guide.QUICK_FACTS, guide.HISTORY, guide.CAPITAL_PLAN, guide.FAQS, guide.GOLF_NOTE, guide.AWARDS])

  it('keeps dollar figures out of the fee and cost copy, and publishes no fee record', () => {
    assert.equal(/\$\s?\d/.test(feeCopy), false, 'a dollar figure is hard-coded in the fee or cost copy')
    assert.deepEqual(publishableFees('ibis'), [])
  })

  it('uses dollars only for the club’s own capital-plan totals', () => {
    const amounts = allCopy.match(/\$\s?\d[\d,.]*( million)?(-plus)?/g) ?? []
    for (const a of amounts) assert.ok(/^\$(60 million-plus|63 million|33 million|15 million|30 million)$/.test(a), `unexpected amount ${a}`)
  })

  it('makes no appreciation, resale-demand or promise claim', () => {
    assert.equal(/hold(s)? (their|its) value|apprecia|sought-after|in demand|strong resale|guarantee|before zillow/i.test(allCopy), false)
  })

  it('never says padel is open, and dates the capital plan', () => {
    const racquets = guide.CLUB_LIFE.find((c) => /padel/i.test(c.name))!
    assert.match(racquets.open!, /Padel is listed as coming soon/)
    assert.equal(/padel/i.test(racquets.body.replace('Tennis and Padel', '')), false, 'padel is not described as an existing amenity')
    assert.ok(guide.NOT_VERIFIED.some((n) => /Whether padel is open/.test(n)))
    assert.equal(guide.CAPITAL_PLAN.verified, guide.REVIEWED.facts)
    assert.ok(guide.CAPITAL_PLAN.buyer.some((b) => /Do not assume there will be no further assessment/.test(b)))
  })

  it('lists the three published categories and fills every cell', () => {
    assert.deepEqual(guide.CATEGORIES.map((c) => c.name), ['Premier Golf', 'Signature Golf', 'Tennis'])
    for (const r of guide.MEMBERSHIP_TABLE) for (const c of guide.CATEGORIES) assert.ok(r.cells[c.key].length > 0, `${r.row} / ${c.name}`)
  })

  it('describes three par-72 courses by three designers', () => {
    assert.deepEqual(guide.COURSES.map((c) => c.key), ['Legend', 'Heritage', 'Tradition'])
    assert.equal(new Set(guide.COURSES.map((c) => c.designer)).size, 3)
    for (const c of guide.COURSES) assert.equal(c.par, '72')
  })

  it('answers at least 25 buyer questions, each once, covering the brief', () => {
    assert.ok(guide.FAQS.length >= 25, `${guide.FAQS.length} FAQs`)
    assert.equal(new Set(guide.FAQS.map((f) => f.q)).size, guide.FAQS.length)
    for (const q of ['mandatory', 'categories', 'fees', 'neighborhoods', 'capital', 'assessment', 'condos', 'hoa', 'state road 7', 'schools', 'rent', 'see a home']) {
      assert.ok(guide.FAQS.some((f) => f.q.toLowerCase().includes(q)), `no FAQ about ${q}`)
    }
  })

  it('compares Ibis with the ten clubs the brief names, linking only pages that exist', () => {
    assert.deepEqual(guide.COMPARE.map((c) => c.name), [
      'The Club at Ibis', 'BallenIsles', 'Mirasol', 'PGA National', 'Eastpointe', 'Old Marsh', 'Panther National', 'Old Palm',
      'Frenchman’s Reserve', 'Jupiter Country Club', 'Admirals Cove',
    ])
    assert.deepEqual(guide.COMPARE.filter((c) => c.href).map((c) => c.href), [
      '/communities/ballen-isles', '/communities/mirasol', '/communities/pga-national', '/communities/panther-national',
      '/communities/jupiter-country-club', '/communities/admirals-cove',
    ])
  })

  it('links the club’s own sites only from the source register', () => {
    assert.equal(/clubatibis|experienceibis|welcometoibis|ibisplatinum/i.test(allCopy), false)
    assert.ok(guide.SOURCES.flatMap((g) => g.items).length >= 30)
    assert.ok(guide.NOT_VERIFIED.length >= 10)
  })
})

describe('Ibis inquiry topics', () => {
  it('registers the neighborhood match and buyer guide requests', () => {
    assert.ok(isClubInquiryType('neighborhood-match') && isClubInquiryType('buyer-guide'))
    assert.equal(CLUB_INQUIRY_TYPES['buyer-guide'].tag, 'Buyer Guide Request')
    assert.equal(inquiryClassification('The Club at Ibis', 'neighborhood-match'), 'The Club at Ibis — Neighborhood Match')
    assert.equal(inquiryClassification('The Club at Ibis', 'membership-fees'), 'The Club at Ibis — Membership Information')
  })
})
