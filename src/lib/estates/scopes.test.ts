// Run with: node --test src/lib/estates/scopes.test.ts (also in npm test)
//
// Fixture: scripts/fixtures/estates-ylopo-2026-12-15.json holds trimmed live
// Ylopo rows read on 2026-12-15 by sweeping ZIPs 33412 and 33418 (every active
// row, homes and land, and the newest sold rows). `inside` is every row whose
// feed position falls inside one of the five community outlines; `outside` is
// every row within 300 m of an outline, or carrying a look-alike name. No network.

import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import fixture from '../../../scripts/fixtures/estates-ylopo-2026-12-15.json' with { type: 'json' }
import {
  classifyProbe,
  inRing,
  inScope,
  insideLine,
  isEligibleFor,
  scopeFullSearchUrl,
  MAX_SCOPE_PAGES,
  readScopePages,
  scopePageUrl,
  scopeProbeUrl,
  scopeSearch,
  type AbacoaScope,
  type PageAnswer,
  type PagedOutcome,
  type ProviderListing,
} from '../abacoaScopes.ts'
import { acceptSold, soldSearches, type SoldRowLike } from '../communitySold.ts'
import { BAY_HILL_ESTATES_OUTER } from './geometry/bay-hill-estates.ts'
import { HORSESHOE_ACRES_OUTER } from './geometry/horseshoe-acres.ts'
import { PRESERVE_AT_BAY_HILL_ESTATES_OUTER } from './geometry/preserve-at-bay-hill-estates.ts'
import { RUSTIC_LAKES_OUTER } from './geometry/rustic-lakes.ts'
import { STEEPLECHASE_OUTER } from './geometry/steeplechase.ts'
import { ESTATE_SCOPE_SLUGS, ESTATE_SCOPES, inEstateScope, soldFullSearchUrl } from './scopes.ts'

type Row = ProviderListing & SoldRowLike & {
  mode: 'active' | 'active-land' | 'sold' | 'sold-land'
  mlsNumber: string
  address: { fullStreetAddress: string; city: string; mlsLatitude: string | null; mlsLongitude: string | null }
  addressStandard: { communityName: string | null; neighborhoodName: string | null; latitude: string | null; longitude: string | null }
  listingAttribute: { subdivisionInfo: string[] }
}

const SLUGS = ['steeplechase', 'horseshoe-acres', 'bay-hill-estates', 'preserve-at-bay-hill-estates', 'rustic-lakes'] as const
type Slug = (typeof SLUGS)[number]
const OUTER: Record<Slug, [number, number][]> = {
  steeplechase: STEEPLECHASE_OUTER,
  'horseshoe-acres': HORSESHOE_ACRES_OUTER,
  'bay-hill-estates': BAY_HILL_ESTATES_OUTER,
  'preserve-at-bay-hill-estates': PRESERVE_AT_BAY_HILL_ESTATES_OUTER,
  'rustic-lakes': RUSTIC_LAKES_OUTER,
}

const inside = (slug: Slug) => (fixture.inside as unknown as Record<Slug, Row[]>)[slug]
const outside = fixture.outside as unknown as (Row & { nearestM: number })[]
const all = [...SLUGS.flatMap((s) => inside(s)), ...outside]
const row = (mls: string, mode?: Row['mode']) => {
  const r = all.find((x) => x.mlsNumber === mls && (!mode || x.mode === mode))
  assert.ok(r, `fixture row ${mls} ${mode ?? ''}`)
  return r
}
const isLand = (r: Row) => r.mode.endsWith('land')
const street = (r: Row) => r.address.fullStreetAddress
const TODAY = '2026-12-15'

/** The same row with its feed position moved (both position fields, so insideLine reads the new one). */
function movedTo(r: Row, [lng, lat]: [number, number]): Row {
  return {
    ...r,
    address: { ...r.address, mlsLatitude: String(lat), mlsLongitude: String(lng) },
    addressStandard: { ...r.addressStandard, latitude: String(lat), longitude: String(lng) },
  }
}

/** The same row with no usable feed position at all. */
function noPosition(r: Row): Row {
  return {
    ...r,
    address: { ...r.address, mlsLatitude: null, mlsLongitude: null },
    addressStandard: { ...r.addressStandard, latitude: null, longitude: null },
  }
}

/** A row as a recent home sale, so only position and name decide acceptSold. */
const asSold = (r: Row): Row => ({ ...r, soldDate: '2026-11-01', soldPrice: '1000000', listingPropertyType: { displayPropertyType: 'Residential' } })

/** A point `metres` due west of the ring's westernmost vertex: outside the ring by at least that much. */
function westOf(ring: [number, number][], metres: number): [number, number] {
  const [lng, lat] = ring.reduce((a, b) => (b[0] < a[0] ? b : a))
  return [lng - metres / (111_320 * Math.cos((lat * Math.PI) / 180)), lat]
}

/** A point well inside the ring: the first fixture row of that community. */
const insidePoint = (slug: Slug): [number, number] => {
  const r = inside(slug)[0]
  return [Number(r.addressStandard.longitude), Number(r.addressStandard.latitude)]
}

const homes = (s: Slug) => ESTATE_SCOPES[s].homes
const land = (s: Slug) => ESTATE_SCOPES[s].land
const sold = (s: Slug) => ESTATE_SCOPES[s].sold
/** The scope a fixture row would be shown in, for its own mode. */
const scopeFor = (s: Slug, r: Row): AbacoaScope => (isLand(r) ? land(s) : homes(s))

describe('estates listing scopes: shape', () => {
  it('has homes, land and sold for each of the five communities', () => {
    assert.deepEqual([...ESTATE_SCOPE_SLUGS].sort(), [...SLUGS].sort())
    for (const s of SLUGS) {
      assert.ok(ESTATE_SCOPES[s].homes && ESTATE_SCOPES[s].land && ESTATE_SCOPES[s].sold, s)
    }
  })

  it('sets every homes, land and sold scope to its own community outline', () => {
    for (const s of SLUGS) {
      assert.equal(homes(s).within, OUTER[s], `${s} homes`)
      assert.equal(land(s).within, OUTER[s], `${s} land`)
      assert.equal(sold(s).within, OUTER[s], `${s} sold`)
    }
  })

  it('land scopes request only land; homes scopes never request land', () => {
    for (const s of SLUGS) {
      assert.deepEqual(land(s).propertyTypes, ['land'], `${s} land`)
      assert.deepEqual(scopeSearch(land(s)).propertyTypes, ['land'])
      assert.match(scopeFullSearchUrl(land(s)), /&s\[propertyTypes\]\[0\]=land/)
      assert.ok(!(homes(s).propertyTypes ?? []).includes('land'), `${s} homes`)
      assert.ok(!JSON.stringify(scopeSearch(homes(s))).includes('land'), `${s} homes search`)
      assert.doesNotMatch(scopeFullSearchUrl(homes(s)), /land/)
      // Recently Sold stays homes-only (spec, open question 4).
      assert.ok(!(sold(s).propertyTypes as string[]).includes('land'), `${s} sold`)
      for (const q of soldSearches(sold(s))) assert.ok(!JSON.stringify(q).includes('"land"'), `${s} sold search`)
    }
  })

  it('no scope carries a price floor', () => {
    for (const s of SLUGS) {
      assert.equal(sold(s).minPrice, undefined, s)
      for (const sc of [homes(s), land(s)]) {
        assert.ok(!('minPrice' in scopeSearch(sc)), sc.slug)
        assert.doesNotMatch(scopeFullSearchUrl(sc), /minPrice/)
        assert.doesNotMatch(scopeProbeUrl(sc, 'cb'), /minPrice/)
      }
      for (const q of soldSearches(sold(s))) assert.ok(!('minPrice' in q), `${s} sold`)
      assert.doesNotMatch(sold(s).fullSearchUrl, /minPrice/)
    }
  })

  it('gives every widget its own cache key and every sold block its own id', () => {
    const keys = SLUGS.flatMap((s) => [homes(s).slug, land(s).slug])
    assert.equal(new Set(keys).size, keys.length)
    const ids = SLUGS.map((s) => sold(s).id)
    assert.equal(new Set(ids).size, ids.length)
  })

  it('carries a dated probe count in its evidence', () => {
    for (const s of SLUGS) {
      for (const sc of [homes(s), land(s)]) {
        assert.ok(sc.evidence.some((e) => /^2026-12-15: /.test(e) && /\d+ active/.test(e)), `${sc.slug} evidence`)
      }
    }
  })

  it('is verified only where nothing is open', () => {
    // Bay Hill Estates and The Preserve were 'provider-evidence' until Task 4's
    // bounded paging (their shared names could fill the widget's one page with the
    // neighbour's hidden homes). Paging closed it; flipped deliberately, here.
    for (const s of SLUGS) {
      for (const sc of [homes(s), land(s)]) {
        assert.equal(sc.status, 'verified', sc.slug)
        assert.ok(!sc.evidence.some((e) => /^Open: /.test(e)), `${sc.slug} has an open item`)
      }
    }
    for (const s of ['bay-hill-estates', 'preserve-at-bay-hill-estates'] as const) {
      for (const sc of [homes(s), land(s)]) {
        assert.ok(sc.evidence.some((e) => /^2026-12-15 \(paged read\): /.test(e)), `${sc.slug} records the paged read`)
      }
    }
  })

  it('keeps every search link and probe under the provider URL limit', () => {
    for (const s of SLUGS) {
      for (const sc of [homes(s), land(s)]) {
        assert.ok(scopeFullSearchUrl(sc).length < 8000, sc.slug)
        assert.ok(scopeProbeUrl(sc, 'cb').length < 8000, sc.slug)
        assert.ok(scopePageUrl(sc, MAX_SCOPE_PAGES, '__abacoaPage999').length < 8000, sc.slug)
      }
      assert.ok(sold(s).fullSearchUrl.length < 8000, `${s} sold`)
    }
  })

  it('sold full-search link is the homes search, sorted by closing date, sold only', () => {
    for (const s of SLUGS) {
      assert.equal(sold(s).fullSearchUrl, soldFullSearchUrl(homes(s)))
      assert.match(sold(s).fullSearchUrl, /s\[orderBy\]=soldDate%2Cdesc/)
      assert.match(sold(s).fullSearchUrl, /&s\[soldOnly\]=true/)
    }
  })
})

/**
 * Rows the sweep placed inside an outline that are not in the community. Each
 * has its own test below; nothing else may be added here without one.
 */
const NOT_IN_COMMUNITY: Record<string, string> = {
  B26071959: 'nameless 1.15-acre Acreage lot; only the feed fallback geocode is in Rustic Lakes',
}

describe('estates listing scopes: every listing the sweep found inside an outline', () => {
  it('belongs to its own community and to no other', () => {
    for (const s of SLUGS) {
      assert.ok(inside(s).length > 0, `${s} has fixture rows`)
      for (const r of inside(s).filter((x) => !NOT_IN_COMMUNITY[x.mlsNumber])) {
        assert.ok(inEstateScope(r, scopeFor(s, r)), `${street(r)} (${r.mode}) should be in ${s}`)
        for (const other of SLUGS.filter((o) => o !== s)) {
          assert.equal(inEstateScope(r, scopeFor(other, r)), false, `${street(r)} must not be in ${other}`)
        }
      }
    }
  })

  it('shows each community its own sold homes and no one else’s', () => {
    for (const s of SLUGS) {
      for (const r of inside(s).filter((x) => x.mode === 'sold')) {
        assert.ok(acceptSold(r, sold(s), TODAY), `${street(r)} sold in ${s}`)
        for (const other of SLUGS.filter((o) => o !== s)) assert.equal(acceptSold(r, sold(other), TODAY), false, `${street(r)} not sold in ${other}`)
      }
      for (const r of inside(s).filter((x) => x.mode === 'sold-land')) assert.equal(acceptSold(r, sold(s), TODAY), false, `${street(r)} is land`)
    }
  })
})

describe('estates listing scopes: Bay Hill Estates and The Preserve never share a listing', () => {
  // The MLS names cross over: Preserve homes are filed as "BAYHILL ESTATES",
  // "Bay Hill Estates" and community "BAY HILL ESTATES"; a Bay Hill home is filed
  // as "Bayhill Estates". The plat line decides.
  it('a Preserve row is out of the Bay Hill scope and in the Preserve scope', () => {
    const cross = [row('B26077381', 'active'), row('B26016532', 'sold'), row('R11066265', 'sold')]
    for (const r of cross) assert.match([r.addressStandard.communityName, ...r.listingAttribute.subdivisionInfo].join(' '), /BAY ?HILL/i)
    for (const r of [...cross, ...inside('preserve-at-bay-hill-estates')]) {
      assert.ok(inEstateScope(r, scopeFor('preserve-at-bay-hill-estates', r)), `${street(r)} in Preserve`)
      assert.equal(inEstateScope(r, scopeFor('bay-hill-estates', r)), false, `${street(r)} not in Bay Hill`)
    }
  })

  it('a Bay Hill row is out of the Preserve scope and in the Bay Hill scope', () => {
    const cross = row('R11111487', 'sold') // 11699 Blackwoods Lane, filed "Bayhill Estates"
    assert.deepEqual(cross.listingAttribute.subdivisionInfo, ['Bayhill Estates'])
    for (const r of [cross, ...inside('bay-hill-estates')]) {
      assert.ok(inEstateScope(r, scopeFor('bay-hill-estates', r)), `${street(r)} in Bay Hill`)
      assert.equal(inEstateScope(r, scopeFor('preserve-at-bay-hill-estates', r)), false, `${street(r)} not in Preserve`)
    }
  })

  it('a feed answer that mixes the two shows each page only its own homes', () => {
    const mixed = [...inside('bay-hill-estates'), ...inside('preserve-at-bay-hill-estates')].filter((r) => r.mode === 'active')
    const bay = classifyProbe(mixed, homes('bay-hill-estates'))
    const pre = classifyProbe(mixed, homes('preserve-at-bay-hill-estates'))
    assert.equal(bay.state, 'results')
    assert.equal(pre.state, 'results')
    if (bay.state !== 'results' || pre.state !== 'results') return
    const bayIds = inside('bay-hill-estates').filter((r) => r.mode === 'active').map((r) => String(r.id))
    const preIds = inside('preserve-at-bay-hill-estates').filter((r) => r.mode === 'active').map((r) => String(r.id))
    for (const id of preIds) assert.ok(bay.hiddenIds.includes(id), `Preserve ${id} hidden on Bay Hill`)
    for (const id of bayIds) assert.ok(pre.hiddenIds.includes(id), `Bay Hill ${id} hidden on Preserve`)
    assert.equal(bay.total, bayIds.length)
    assert.equal(pre.total, preIds.length)
  })

  it('Pod 3 (Stonewal Estates PUD Plat 3A) belongs to Bay Hill; a Bayhill Estates PUD row is The Preserve’s (Task 6c)', () => {
    // 11899 Eagles Crossing, a vacant Pod 3 lot: parcel centroid from the county layer (2026-12-15).
    const pod3: [number, number] = [-80.226301, 26.786558]
    assert.ok(inRing(pod3, BAY_HILL_ESTATES_OUTER), 'Pod 3 lies inside the Bay Hill outline')
    assert.ok(!inRing(pod3, PRESERVE_AT_BAY_HILL_ESTATES_OUTER), 'and outside The Preserve’s')
    const base = inside('bay-hill-estates').find((r) => r.mode === 'active')!
    const named = (r: Row, sub: string): Row => ({ ...r, listingAttribute: { ...r.listingAttribute, subdivisionInfo: [sub] } })
    const pod3Home = movedTo(named(base, 'STONEWAL ESTATES PUD PL 3A'), pod3)
    const pod3Lot: Row = { ...pod3Home, mode: 'active-land' }
    assert.ok(inEstateScope(pod3Home, homes('bay-hill-estates')), 'a Pod 3 home shows on Bay Hill')
    assert.ok(inEstateScope(pod3Lot, land('bay-hill-estates')), 'a Pod 3 lot shows in Bay Hill’s land section')
    assert.equal(inEstateScope(pod3Home, homes('preserve-at-bay-hill-estates')), false)
    assert.equal(inEstateScope(pod3Lot, land('preserve-at-bay-hill-estates')), false)
    // A row printed with The Preserve's plat name, placed in The Preserve, never shows on Bay Hill.
    const preRow = movedTo(named(base, 'BAYHILL ESTATES PUD'), insidePoint('preserve-at-bay-hill-estates'))
    assert.equal(inEstateScope(preRow, homes('bay-hill-estates')), false)
    const preLot: Row = { ...preRow, mode: 'active-land' }
    assert.equal(inEstateScope(preLot, land('bay-hill-estates')), false)
    assert.ok(inEstateScope(preRow, homes('preserve-at-bay-hill-estates')))
    // The City's joint PUD label is no listing name for either scope.
    for (const s of ['bay-hill-estates', 'preserve-at-bay-hill-estates'] as const) {
      assert.doesNotMatch(JSON.stringify([homes(s).locations, homes(s).prefixes, land(s).locations]), /Bay Hill Estates PUD/i, s)
    }
  })

  it('uses different scopes, ids and outlines', () => {
    const a = ESTATE_SCOPES['bay-hill-estates']
    const b = ESTATE_SCOPES['preserve-at-bay-hill-estates']
    assert.notEqual(a.homes, b.homes)
    assert.notEqual(a.homes.slug, b.homes.slug)
    assert.notEqual(a.land.slug, b.land.slug)
    assert.notEqual(a.sold.id, b.sold.id)
    assert.notEqual(a.homes.within, b.homes.within)
  })
})

describe('estates listing scopes: neighbours stay out', () => {
  it('an Ibis row is in neither Bay Hill, Preserve nor Rustic Lakes scope', () => {
    const ibis = outside.filter((r) => /IBIS/i.test([r.addressStandard.communityName, r.addressStandard.neighborhoodName, ...r.listingAttribute.subdivisionInfo].join(' ')))
    assert.ok(ibis.length >= 10, 'fixture has Ibis rows')
    // Includes community "THE PRESERVE" in Pineapple Park / Ibis (6123 Wildcat Run).
    assert.ok(ibis.some((r) => r.addressStandard.communityName === 'THE PRESERVE'))
    for (const s of ['bay-hill-estates', 'preserve-at-bay-hill-estates', 'rustic-lakes'] as const) {
      for (const r of ibis) {
        assert.equal(inScope(r, scopeFor(s, r)), false, `${street(r)} by name, ${s}`)
        // Even moved inside the outline, the name keeps it out.
        assert.equal(inEstateScope(movedTo(r, insidePoint(s)), scopeFor(s, r)), false, `${street(r)} moved into ${s}`)
      }
      // And a feed that returned Ibis rows would be treated as unverifiable, not shown.
      assert.deepEqual(classifyProbe(ibis.filter((r) => !isLand(r)), homes(s)), { state: 'unavailable', reason: 'out-of-scope' })
    }
  })

  it('a row with a matching name but coordinates 50 m outside the ring is hidden', () => {
    for (const s of SLUGS) {
      const r = inside(s).find((x) => x.mode === 'active' && x.listingStatus?.displayStatus === 'Active') ?? inside(s)[0]
      const sc = scopeFor(s, r)
      const out = movedTo(r, westOf(OUTER[s], 50))
      assert.equal(inRing(westOf(OUTER[s], 50), OUTER[s]), false)
      assert.ok(inScope(out, sc), `${s}: the name still matches`)
      assert.equal(insideLine(out, sc), false, `${s}: outside the line`)
      assert.equal(inEstateScope(out, sc), false, `${s}: hidden`)
      const probe = classifyProbe([{ ...out, listingStatus: { displayStatus: 'Active' } }], sc)
      assert.deepEqual(probe.state === 'results' && { active: probe.active, total: probe.total, hidden: probe.hiddenIds }, { active: 0, total: 0, hidden: [String(r.id)] })
      // Sold uses the same line.
      assert.equal(acceptSold({ ...out, soldDate: '2026-11-01', soldPrice: '1000000', listingPropertyType: { displayPropertyType: 'Residential' } }, sold(s), TODAY), false)
    }
  })

  it('Woodbine, Hidden Hollow, Vintage Oaks, Avenir, Acreage and Square Lake rows stay out even inside an outline', () => {
    // Task 1 found Woodbine lots inside Steeplechase's east edge, Hidden Hollow
    // parcels inside Horseshoe Acres and Vintage Oaks townhouses inside the Bay
    // Hill plat. Their listings carry their own names.
    const cases: [RegExp, Slug][] = [
      [/WOODBINE/, 'steeplechase'],
      [/HIDDEN HOLLOW/, 'horseshoe-acres'],
      [/SQUARE LAKE/, 'horseshoe-acres'],
      [/VINTAGE OAKS/, 'bay-hill-estates'],
      [/VINTAGE OAKS/, 'rustic-lakes'],
      [/AVENIR/, 'bay-hill-estates'],
      [/ACREAGE/, 'bay-hill-estates'],
      [/ACREAGE/, 'preserve-at-bay-hill-estates'],
    ]
    for (const [name, s] of cases) {
      const rows = outside.filter((r) => name.test([r.addressStandard.communityName, ...r.listingAttribute.subdivisionInfo].join(' ').toUpperCase()))
      assert.ok(rows.length > 0, `fixture has ${name} rows`)
      for (const r of rows) {
        assert.equal(inEstateScope(r, scopeFor(s, r)), false, `${street(r)} not in ${s}`)
        assert.equal(inEstateScope(movedTo(r, insidePoint(s)), scopeFor(s, r)), false, `${street(r)} moved into ${s}`)
      }
    }
  })

  it('a nameless lot the map service places inside Rustic Lakes stays out', () => {
    // 86th N Road, MLS B26071959: no community, subdivision "n/a", 1.15 acres. The
    // feed's fallback geocode puts it on Rustic Lakes' 86th Road North; its MLS
    // position is about 3.6 km west, in The Acreage.
    const r = row('B26071959', 'active-land')
    assert.ok(inRing([Number(r.addressStandard.longitude), Number(r.addressStandard.latitude)], RUSTIC_LAKES_OUTER))
    assert.equal(inEstateScope(r, land('rustic-lakes')), false)
  })

  it('Steeplechase rows filed "Horseshoe Acres West" never show in Horseshoe Acres', () => {
    const west = inside('steeplechase').filter((r) => r.listingAttribute.subdivisionInfo.some((n) => /HORSESHOE ACRES WEST/i.test(n)))
    assert.ok(west.length >= 4)
    for (const r of west) {
      assert.ok(inEstateScope(r, scopeFor('steeplechase', r)), street(r))
      assert.equal(inScope(r, scopeFor('horseshoe-acres', r)), false, `${street(r)} by name`)
    }
  })

  it('a position-less Bay Hill-family row is shown on neither Bay Hill nor The Preserve', () => {
    // Both scopes accept the whole name family, so without a position nothing
    // could say which page it belongs to: it must fail closed on both.
    const family = [row('B26077381', 'active'), row('B26099261', 'active'), row('R11111487', 'sold'), row('R10948363', 'sold-land')].map(noPosition)
    for (const s of ['bay-hill-estates', 'preserve-at-bay-hill-estates'] as const) {
      for (const r of family) {
        const sc = scopeFor(s, r)
        assert.ok(inScope(r, sc), `${street(r)}: the name still matches ${s}`)
        assert.equal(insideLine(r, sc), false, `${street(r)} ${s} line`)
        assert.equal(inEstateScope(r, sc), false, `${street(r)} ${s}`)
        for (const k of [homes(s), land(s)]) assert.equal(inEstateScope(r, k), false, `${street(r)} ${k.slug}`)
        assert.equal(acceptSold(asSold(r), sold(s), TODAY), false, `${street(r)} ${s} sold`)
      }
      const active = { ...family[0], listingStatus: { displayStatus: 'Active' } }
      const probe = classifyProbe([active], homes(s))
      assert.deepEqual(probe.state === 'results' && { active: probe.active, total: probe.total, hidden: probe.hiddenIds }, { active: 0, total: 0, hidden: [String(active.id)] })
    }
  })

  it('a position-less row is rejected by the other three scopes too', () => {
    for (const s of ['steeplechase', 'horseshoe-acres', 'rustic-lakes'] as const) {
      const rows = inside(s).filter((x) => !NOT_IN_COMMUNITY[x.mlsNumber]).map(noPosition)
      assert.ok(rows.length > 0)
      for (const r of rows) {
        assert.ok(inScope(r, scopeFor(s, r)), `${street(r)} name`)
        assert.equal(inEstateScope(r, homes(s)), false, `${street(r)} homes`)
        assert.equal(inEstateScope(r, land(s)), false, `${street(r)} land`)
        assert.equal(acceptSold(asSold(r), sold(s), TODAY), false, `${street(r)} sold`)
      }
    }
  })

  it('leaves position-less rows alone on scopes without a line (other pages unchanged)', () => {
    const r = noPosition(row('B26099261', 'active'))
    const noLine: AbacoaScope = { ...homes('bay-hill-estates'), within: undefined, requirePosition: undefined }
    assert.equal(insideLine(r, noLine), true)
    const lineOnly: AbacoaScope = { ...homes('bay-hill-estates'), requirePosition: undefined }
    assert.equal(insideLine(r, lineOnly), true, 'a line without the flag keeps the old behaviour')
    assert.equal(acceptSold(asSold(r), { ...sold('bay-hill-estates'), requirePosition: undefined }, TODAY), true, 'sold without the flag keeps the old behaviour')
  })

  it('no fixture row belongs to two communities', () => {
    for (const r of all) {
      const hits = SLUGS.filter((s) => inEstateScope(r, scopeFor(s, r)))
      assert.ok(hits.length <= 1, `${street(r)}: ${hits.join(', ')}`)
    }
  })
})

// ── Task 4: bounded paging and the shared full search ─────────────────────────

describe('estates listing scopes: bounded paging (Task 4)', () => {
  const active = (s: Slug) => inside(s).filter((r) => r.mode === 'active')
  /** n rows of a community, cloned with new MLS numbers where the fixture has fewer: same names, same positions. */
  const fill = (s: Slug, n: number): Row[] =>
    Array.from({ length: n }, (_, i) => {
      const r = active(s)[i % active(s).length]
      return i < active(s).length ? r : { ...r, id: `${r.id}-${i}`, mlsNumber: `${r.mlsNumber}-${i}` }
    })
  const feed = (pages: Row[][]) => {
    const asked: number[] = []
    const fetchPage = async (n: number): Promise<PageAnswer> => {
      asked.push(n)
      return { raw: pages[n - 1] ?? [] }
    }
    return { asked, fetchPage }
  }
  const cardIds = (o: PagedOutcome) => (o.state === 'results' ? o.cards.map((c) => c.mlsNumber) : [])

  it('every estate homes and land scope reads its listings in bounded pages', () => {
    for (const s of SLUGS) for (const sc of [homes(s), land(s)]) assert.equal(sc.paged, true, sc.slug)
  })

  it('Bay Hill Estates: a first page of ten Preserve homes still shows Bay Hill\'s own, never the empty state', async () => {
    assert.equal(active('bay-hill-estates').length, 9)
    const { asked, fetchPage } = feed([fill('preserve-at-bay-hill-estates', 10), active('bay-hill-estates')])
    const out = await readScopePages(homes('bay-hill-estates'), fetchPage)
    assert.equal(out.state, 'results')
    assert.deepEqual(cardIds(out), active('bay-hill-estates').slice(0, 6).map((r) => r.mlsNumber))
    assert.ok(out.state === 'results' && out.count === out.cards.length)
    assert.deepEqual(asked, [1, 2])
  })

  it('The Preserve: a first page of ten Bay Hill homes still shows the Preserve\'s own, never the empty state', async () => {
    assert.equal(active('preserve-at-bay-hill-estates').length, 4)
    const { asked, fetchPage } = feed([fill('bay-hill-estates', 10), active('preserve-at-bay-hill-estates')])
    const out = await readScopePages(homes('preserve-at-bay-hill-estates'), fetchPage)
    assert.deepEqual(cardIds(out), active('preserve-at-bay-hill-estates').map((r) => r.mlsNumber))
    assert.ok(out.state === 'results' && out.count === 4)
    assert.deepEqual(asked, [1, 2])
  })

  it('a feed of nothing but the neighbour\'s homes up to the page cap shows the empty state on both pages', async () => {
    for (const [own, other] of [['bay-hill-estates', 'preserve-at-bay-hill-estates'], ['preserve-at-bay-hill-estates', 'bay-hill-estates']] as const) {
      const pages = Array.from({ length: MAX_SCOPE_PAGES + 2 }, (_, p) => fill(other, 10).map((r) => ({ ...r, mlsNumber: `${r.mlsNumber}-p${p}` })))
      const { asked, fetchPage } = feed(pages)
      const out = await readScopePages(homes(own), fetchPage)
      assert.deepEqual(out, { state: 'empty', comingSoon: 0, pagesRead: MAX_SCOPE_PAGES }, own)
      assert.equal(asked.length, MAX_SCOPE_PAGES, own)
    }
  })

  it('land rows become cards in the land section and never in the homes section', async () => {
    const steeple = inside('steeplechase').filter((r) => r.mode === 'active' || r.mode === 'active-land')
    const mixed = feed([steeple])
    const landOut = await readScopePages(land('steeplechase'), mixed.fetchPage)
    const homesOut = await readScopePages(homes('steeplechase'), feed([steeple]).fetchPage)
    const landIds = steeple.filter(isLand).map((r) => r.mlsNumber)
    assert.ok(landIds.length >= 2)
    assert.deepEqual(cardIds(landOut).sort(), [...landIds].sort())
    assert.ok(!cardIds(homesOut).some((id) => landIds.includes(id!)), 'no land row in the homes section')
    assert.equal(cardIds(homesOut).length, 6)
  })
})

describe('estates listing scopes: full-search links say what they open (Task 4, B)', () => {
  const BOTH = 'Bay Hill Estates and The Preserve at Bay Hill Estates'
  it('Bay Hill Estates and The Preserve label their full search as covering both communities', () => {
    for (const s of ['bay-hill-estates', 'preserve-at-bay-hill-estates'] as const) {
      assert.equal(homes(s).fullSearchCovers, BOTH, `${s} homes`)
      assert.equal(land(s).fullSearchCovers, BOTH, `${s} land`)
      assert.equal(sold(s).fullSearchCovers, BOTH, `${s} sold`)
    }
    assert.ok(BOTH.includes(homes('bay-hill-estates').name) && BOTH.includes(homes('preserve-at-bay-hill-estates').name))
  })

  it('the other three keep a community-only full search with no wider label', () => {
    for (const s of ['steeplechase', 'horseshoe-acres', 'rustic-lakes'] as const) {
      for (const x of [homes(s), land(s), sold(s)]) assert.equal(x.fullSearchCovers, undefined, s)
    }
  })
})

// Task 5b (R15). 8288 Man O War Road is in the feed twice: B26063803 as Land and
// B26067768 as "Residential". The Residential row carries the lot's card fields,
// bedrooms 0 and no living area (live read 2026-12-15, kept in the fixture), so a
// homes section showed a vacant lot as a house.
describe('estates listing scopes: a lot filed as a home (Task 5b)', () => {
  const LOT_AS_HOME = 'B26067768'
  const LOT_AS_LAND = 'B26063803'
  const steeple = () => inside('steeplechase').filter((r) => r.mode === 'active' || r.mode === 'active-land')
  const page = (rows: Row[]) => async (): Promise<PageAnswer> => ({ raw: rows })
  const streets = (o: PagedOutcome) => (o.state === 'results' ? o.cards.map((c) => c.address?.fullStreetAddress) : [])

  it('the fixture keeps the card fields that mark it: Residential, bedrooms 0, no living area', () => {
    const r = row(LOT_AS_HOME, 'active')
    assert.equal(r.listingPropertyType?.displayPropertyType, 'Residential')
    assert.equal(r.bedrooms, 0)
    assert.equal(r.livingAreaSqFt, null)
    assert.equal(street(r), '8288 Man O War Road')
  })

  it('is not eligible for the Steeplechase homes section', () => {
    assert.equal(isEligibleFor(row(LOT_AS_HOME, 'active'), homes('steeplechase')), false)
  })

  it('a home with bedrooms and living area is still eligible', () => {
    const home = row('B26009242', 'active')
    assert.ok(Number(home.bedrooms) > 0 && Number(home.livingAreaSqFt) > 0, 'fixture home has card fields')
    assert.equal(isEligibleFor(home, homes('steeplechase')), true)
  })

  it('a row without those fields is judged by type alone, as before', () => {
    const { bedrooms: _b, livingAreaSqFt: _s, ...trimmed } = row(LOT_AS_HOME, 'active')
    assert.equal(isEligibleFor(trimmed, homes('steeplechase')), true)
    // Only one of the two sent, or one of them filled: still a home (a studio has 0 bedrooms).
    assert.equal(isEligibleFor({ ...trimmed, bedrooms: 0 }, homes('steeplechase')), true)
    assert.equal(isEligibleFor({ ...trimmed, bedrooms: 0, livingAreaSqFt: 640 }, homes('steeplechase')), true)
    assert.equal(isEligibleFor({ ...trimmed, bedrooms: 3, livingAreaSqFt: null }, homes('steeplechase')), true)
  })

  it('the land scope still takes the same lot filed as Land', () => {
    assert.equal(isEligibleFor(row(LOT_AS_LAND, 'active-land'), land('steeplechase')), true)
  })

  it('the paged homes read drops 8288 Man O War Road; the land read still shows it', async () => {
    const homesOut = await readScopePages(homes('steeplechase'), page(steeple()))
    const landOut = await readScopePages(land('steeplechase'), page(steeple()))
    assert.equal(homesOut.state, 'results')
    assert.ok(!streets(homesOut).includes('8288 Man O War Road'), `homes: ${streets(homesOut).join(', ')}`)
    assert.ok(streets(landOut).includes('8288 Man O War Road'), `land: ${streets(landOut).join(', ')}`)
  })
})
