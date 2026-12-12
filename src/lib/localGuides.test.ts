import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import test from 'node:test'
import { classifyProbe } from './abacoaScopes.ts'
import { acceptSold, inRing, soldSearches } from './communitySold.ts'
import { LOCAL_GUIDES, getLocalGuide } from './localGuides/index.ts'

const CITY: Record<string, string> = { prado: 'Jupiter', 'sea-oats': 'Juno Beach', 'bay-colony': 'Juno Beach', 'el-cid': 'West Palm Beach' }

test('every guide has a route slug and a pinned mailing city', () => {
  assert.deepEqual(LOCAL_GUIDES.map((g) => g.slug).sort(), Object.keys(CITY).sort())
  for (const g of LOCAL_GUIDES) assert.equal(getLocalGuide(g.slug), g)
})

test('active, sold and View All searches stay inside the community, with no price floor', () => {
  for (const g of LOCAL_GUIDES) {
    for (const scope of [g.listings.scope, g.sold]) {
      assert.ok(scope.locations.length > 0)
      for (const l of scope.locations) {
        assert.equal(l.city, CITY[g.slug], `${g.slug} city pin`)
        assert.ok(l.community || l.neighborhood || l.subdivision, `${g.slug} must never search a bare city`)
      }
    }
    assert.deepEqual(g.sold.locations, g.listings.scope.locations)
    for (const url of [g.sold.fullSearchUrl, ...(g.searches ?? []).map((s) => s.href)]) {
      assert.doesNotMatch(url, /minPrice/)
      assert.match(decodeURIComponent(url), /\[(community|neighborhood|subdivision)\]=/)
    }
  }
})

test('condo pages do not filter sold rows by sub-type', () => {
  for (const slug of ['sea-oats', 'bay-colony']) {
    for (const s of soldSearches(getLocalGuide(slug)!.sold)) assert.equal('propertyTypes' in s, false)
  }
})

test('El Cid sold rows outside the district line are dropped', () => {
  const cfg = getLocalGuide('el-cid')!.sold
  const row = (latitude: number, longitude: number) => ({
    soldDate: '2026-05-15', soldPrice: '1000000', address: { fullStreetAddress: '1 Test Road', city: 'West Palm Beach' }, addressStandard: { latitude, longitude },
  })
  assert.equal(acceptSold(row(26.695244, -80.051299), cfg, '2026-12-12'), true)
  assert.equal(acceptSold(row(26.700796, -80.053872), cfg, '2026-12-12'), false)
  assert.equal(inRing([0.5, 0.5], [[0, 0], [1, 0], [1, 1], [0, 1]]), true)
})

test('images exist, are credited, and carry no placeholder text', () => {
  for (const g of LOCAL_GUIDES) {
    for (const p of [g.hero, ...g.sections.flatMap((s) => s.photos ?? [])]) {
      assert.ok(existsSync(`public${p.src}`), p.src)
      assert.ok(p.alt && p.credit)
    }
    assert.doesNotMatch(JSON.stringify(g), /"PENDING"|unconfirmed|could not verify/i)
    assert.ok(g.meta.description.length <= 170, `${g.slug} description length ${g.meta.description.length}`)
  }
})

test('the El Cid hero is captioned by city, since its district is not certain', () => {
  const { caption = '', alt, credit } = getLocalGuide('el-cid')!.hero
  assert.match(caption, /West Palm Beach/)
  assert.doesNotMatch(`${caption} ${alt}`, /El Cid|Flamingo Park/)
  assert.equal(credit, 'Photo by John Oliver')
})

test('false claims are gone from the directory entries', () => {
  const src = readFileSync('src/lib/communities.ts', 'utf8')
  for (const bad of ['canal-front homes, private docks', 'canal-side neighborhood with boat access', 'Resort pool, clubhouse, fitness, walking paths']) {
    assert.equal(src.includes(bad), false, bad)
  }
})

// The Prado has a Jupiter address but sits in Martin County. The routing module
// uses path aliases, so this reads its source instead of importing it.
test('the Prado is routed to the Martin County report', () => {
  const src = readFileSync('src/lib/leadMagnetRouting.ts', 'utf8')
  assert.match(src, /MARTIN_COUNTY_COMMUNITY_SLUGS = \['prado'\]/)
  assert.match(src, /MARTIN_COUNTY_COMMUNITY_SLUGS\.some[^\n]*\n\s*\? 'martin'/)
})

test('El Cid hides active rows that sit outside the district line', () => {
  const scope = getLocalGuide('el-cid')!.listings.scope!
  const row = (id: number, latitude: number, longitude: number) => ({
    id,
    listingStatus: { displayStatus: 'Active' },
    address: { city: 'West Palm Beach' },
    addressStandard: { latitude, longitude },
    listingAttribute: { subdivisionInfo: ['LAFAYETTE PARK'] },
  })
  const outcome = classifyProbe([row(1, 26.69524, -80.0513), row(2, 26.67, -80.05)], scope)
  assert.equal(outcome.state, 'results')
  assert.deepEqual(outcome.state === 'results' && [outcome.active, outcome.hiddenIds], [1, ['2']])
})
