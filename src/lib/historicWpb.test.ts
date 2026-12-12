import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { inShape, districtAt, toHistoricListings, toHistoricSales, saleDay, inBand, PRICE_BANDS, type DistrictShape, type LngLat } from './historicWpb/listings.ts'
import {
  DISTRICTS, RESIDENTIAL, META, FAQS, TIMELINE, ARCHITECTS, MIZNER, STYLES, MATERIALS, PEOPLE, HOMES_OF_DISTINCTION, DESIGNATION, INSURANCE, RENOVATION, BUYING,
  SELLER_POINTS, QUICK_FACTS, ARTICLE_LINKS, THEN_AND_NOW, surveyFor,
} from './historicWpb/content.ts'
import { SOURCES } from './historicWpb/sources.ts'

const shapesFile = JSON.parse(readFileSync(new URL('./historicWpb/districtShapes.generated.json', import.meta.url), 'utf8')) as { districts: DistrictShape[]; sites: LngLat[][] }
const SHAPES = shapesFile.districts

/** A point inside a district, found on a grid over its first ring. */
function insidePoint(s: DistrictShape): LngLat {
  const ring = s.rings[0]
  const xs = ring.map((p) => p[0])
  const ys = ring.map((p) => p[1])
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
  for (let i = 1; i < 40; i++)
    for (let j = 1; j < 40; j++) {
      const p: LngLat = [x0 + ((x1 - x0) * i) / 40, y0 + ((y1 - y0) * j) / 40]
      if (inShape(p, s.rings)) return p
    }
  throw new Error(`no interior point for ${s.id}`)
}

const row = (o: { id: number; lng: number; lat: number; street?: string; price?: number; status?: string; soon?: boolean; type?: string; sold?: { price: number; date: string } }) => ({
  id: o.id,
  price: o.price ?? 900000,
  listingStatus: { displayStatus: o.status ?? 'Active', isComingSoonStatus: o.soon ?? false },
  listingPropertyType: { displayPropertyType: o.type ?? 'Residential' },
  address: { fullStreetAddress: o.street ?? `${o.id} Test Street`, city: 'West Palm Beach', postalCode: '33405', mlsLongitude: o.lng, mlsLatitude: o.lat },
  ...(o.sold ? { soldPrice: o.sold.price, soldDate: o.sold.date } : {}),
})

test('every district in the content has a City boundary, and every boundary has content', () => {
  assert.equal(SHAPES.length, 19)
  assert.deepEqual(new Set(SHAPES.map((s) => s.id)), new Set(DISTRICTS.map((d) => d.id)))
  assert.equal(RESIDENTIAL.length, 15)
  assert.ok(shapesFile.sites.length > 0)
})

test('a point inside each district matches that district and no other', () => {
  for (const s of SHAPES) {
    const p = insidePoint(s)
    assert.equal(districtAt(p, SHAPES)?.id, s.id, s.id)
  }
})

test('points outside every district, and missing positions, match nothing', () => {
  assert.equal(districtAt([-80.0956, 26.6832], SHAPES), undefined, 'PBI airport')
  assert.equal(districtAt([-80.03, 26.70], SHAPES), undefined, 'Atlantic, east of Palm Beach')
  assert.equal(districtAt([0, 0], SHAPES), undefined)
  assert.equal(districtAt([NaN, 26.7], SHAPES), undefined)
})

test('active listings: only Active, not coming soon, not land, numbered, inside a district, deduped, price desc', () => {
  const elCid = SHAPES.find((s) => s.name === 'El Cid')!
  const [lng, lat] = insidePoint(elCid)
  const out = toHistoricListings(
    [
      row({ id: 1, lng, lat, price: 1_200_000, street: '100 Test Road' }),
      row({ id: 2, lng, lat, price: 2_500_000, street: '200 Test Road' }),
      row({ id: 3, lng, lat, street: '100 Test Road', price: 1_150_000 }), // same address as 1
      row({ id: 4, lng, lat, soon: true }),
      row({ id: 5, lng, lat, status: 'Pending' }),
      row({ id: 6, lng, lat, type: 'Vacant Land' }),
      row({ id: 7, lng, lat, street: 'Undisclosed Address' }),
      row({ id: 8, lng: -80.0956, lat: 26.6832 }),
    ],
    SHAPES,
  )
  assert.deepEqual(out.map((l) => l.id), [2, 1])
  assert.ok(out.every((l) => l.district === elCid.id))
})

test('recent sales: closed on or before today, priced, inside a district, newest first', () => {
  const fp = SHAPES.find((s) => s.name === 'Flamingo Park')!
  const [lng, lat] = insidePoint(fp)
  const sold = (id: number, date: string, price = 800000) => ({ ...row({ id, lng, lat, status: 'Sold' }), soldPrice: price, soldDate: date })
  const out = toHistoricSales([sold(1, '2026-10-01'), sold(2, '2026-11-20'), sold(3, '2027-01-01'), sold(4, '2026-11-01', 0), { ...sold(5, '2026-11-25'), address: { fullStreetAddress: '5 Far Street', mlsLongitude: -80.0956, mlsLatitude: 26.6832 } }], SHAPES, '2026-12-12')
  assert.deepEqual(out.map((s) => s.id), [2, 1])
  assert.equal(saleDay('2026-11-20T05:00:00Z'), '2026-11-20')
})

test('price bands cover every price once', () => {
  for (const p of [1, 749_999, 750_000, 1_499_999, 1_500_000, 2_999_999, 3_000_000, 40_000_000]) {
    assert.equal(PRICE_BANDS.filter((b) => inBand(p, b)).length, 1, String(p))
  }
})

test('the City survey gives every residential district a building count', () => {
  for (const d of RESIDENTIAL) {
    const s = surveyFor(d)
    assert.ok(s && s.buildings > 0 && s.contributing <= s.buildings, d.id)
  }
})

const allCited = [
  ...DISTRICTS.flatMap((d) => d.cite),
  ...TIMELINE.flatMap((t) => t.cite),
  ...ARCHITECTS.flatMap((a) => a.cite),
  ...MIZNER.cite,
  ...STYLES.flatMap((s) => s.cite),
  ...MATERIALS.flatMap((m) => m.cite),
  ...PEOPLE.flatMap((p) => p.cite),
  ...HOMES_OF_DISTINCTION.flatMap((h) => h.cite),
  ...[DESIGNATION, INSURANCE, RENOVATION, BUYING, SELLER_POINTS].flat().flatMap((g) => g.cite ?? []),
]

test('every citation points at a listed source, and every source is cited', () => {
  for (const k of allCited) assert.ok(k in SOURCES, k)
  const used = new Set(allCited)
  for (const k of Object.keys(SOURCES)) assert.ok(used.has(k as never), `unused source ${k}`)
})

const publicText = JSON.stringify({ DISTRICTS, TIMELINE, ARCHITECTS, MIZNER, STYLES, MATERIALS, PEOPLE, HOMES_OF_DISTINCTION, DESIGNATION, INSURANCE, RENOVATION, BUYING, SELLER_POINTS, FAQS, QUICK_FACTS })

test('copy follows the historic accuracy rules', () => {
  assert.doesNotMatch(publicText, /unconfirmed|could not (be )?verif|not verified|unverified/i, 'no hedging language on the page')
  assert.doesNotMatch(publicText, /(?<!“|called )Mizner-designed|designed by (Addison )?Mizner/i)
  assert.doesNotMatch(publicText, /\$\s?\d/, 'no static prices')
  assert.doesNotMatch(publicText, /(?<!material is )immune|termite-proof|rot-proof|never (rots|leaks)/i)
  assert.doesNotMatch(publicText, /Fatio[–-]Norton|Gwen Cherry/i)
  assert.doesNotMatch(publicText, /best (district|neighborhood)|safest|top-rated|A-rated|zoned to/i)
})

test('metadata fits search results', () => {
  assert.ok(META.title.length <= 70, `title ${META.title.length}`)
  assert.ok(META.description.length >= 120 && META.description.length <= 165, `description ${META.description.length}`)
})

test('internal links go to pages that exist', () => {
  const articles = readFileSync(new URL('./articles.ts', import.meta.url), 'utf8')
  const hrefs = [...ARTICLE_LINKS.map((a) => a.href), ...DISTRICTS.flatMap((d) => (d.guide ? [d.guide.href] : []))]
  for (const h of hrefs) {
    if (h.startsWith('/blog/')) assert.ok(articles.includes(`'${h.slice(6)}'`) || articles.includes(`"${h.slice(6)}"`), h)
    else if (h.startsWith('/communities/')) assert.ok(readFileSync(new URL('./communities.ts', import.meta.url), 'utf8').includes(`slug: '${h.slice(13)}'`), h)
    else assert.ok(existsSync(new URL(`../app${h}/page.tsx`, import.meta.url)), h)
  }
})

test('every residential district links to its built guide (El Cid plus batches 1 to 3)', () => {
  assert.deepEqual(
    DISTRICTS.filter((d) => d.guide).map((d) => d.name).sort(),
    ['Belair', 'Central Park', 'El Cid', 'Flamingo Park', 'Grandview Heights', 'Historic Northwest', 'Mango Promenade', 'Northboro Park', 'Northwood Harbor', 'Northwood Hills', 'Old Northwood', 'Prospect Park / Southland Park', 'Sunshine Park', 'Vedado-Hillcrest', 'West Northwood'],
  )
})

test('sales are capped per district, so a quiet district keeps its own', () => {
  const at = (id: string): LngLat => {
    const ring = SHAPES.find((s) => s.id === id)!.rings[0]
    for (let i = 0; i < ring.length; i++) {
      const [a, b, c] = [ring[0], ring[(i + 1) % ring.length], ring[(i + 2) % ring.length]]
      const p: LngLat = [(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3]
      if (districtAt(p, SHAPES)?.id === id) return p
    }
    throw new Error(id)
  }
  const [busy, quiet] = [at('HD-11'), at('HD-14')]
  const row = (n: number, day: string, [lng, lat]: LngLat) => ({ id: n, soldDate: day, soldPrice: '900000', address: { fullStreetAddress: `${n} Test Road`, mlsLongitude: lng, mlsLatitude: lat } })
  const rows = [...Array.from({ length: 20 }, (_, i) => row(i + 1, `2026-11-${String(i + 1).padStart(2, '0')}`, busy)), row(99, '2026-01-05', quiet)]
  const out = toHistoricSales(rows, SHAPES, '2026-12-12', Infinity, 12)
  assert.equal(out.filter((s) => s.district === 'HD-11').length, 12)
  assert.equal(out.filter((s) => s.district === 'HD-14').length, 1)
  assert.equal(toHistoricSales(rows, SHAPES, '2026-12-12').length, 12)
})

test('Then & Now stays empty until cleared image pairs exist', () => {
  for (const p of THEN_AND_NOW) {
    for (const img of [p.then, p.now]) {
      assert.ok(img.credit.length > 0, 'credit')
      assert.ok(existsSync(new URL(`../../public${img.src}`, import.meta.url)), img.src)
    }
  }
})
