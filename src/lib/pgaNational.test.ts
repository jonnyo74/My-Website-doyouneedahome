// Run with: npm test
//
// Guards the PGA National hub and its 42 neighborhood pages: the dataset built
// by scripts/build-pga-national-data.py, the copy in pgaNational.ts, the entries
// in communities.ts that route and index the pages, and the address matching
// that decides which listing belongs to which neighborhood. Offline: it reads
// the committed files, never the county or the MLS.

import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { describe, it } from 'node:test'
import addressIndex from './pgaNationalAddresses.generated.json' with { type: 'json' }
import {
  AMENITIES,
  COURSES,
  GOLF_NOTES,
  GUIDE_COPY,
  GUIDE_GROUPS,
  GUIDE_LIST,
  HEROES,
  HUB_FAQS,
  HUB_INTRO,
  HUB_META,
  HUB_SLUG,
  MEMBERSHIP,
  NEARBY,
  countySummary,
  getGuide,
} from './pgaNational.ts'
import { selectRows, type CompareRow } from './pgaCompare.ts'
import { bandsFrom, inBand, looseIndex, neighborhoodFor, normalizeAddress, toPgaListings } from './pgaNationalListings.ts'
import { BOUNDARY, GUIDES, MAP_ENTRANCES, NEIGHBORHOODS, RESORT_PIN, boundsOf, getNeighborhood, viewBounds, type LngLat } from './pgaNationalMap.ts'

const TEN = [
  'preston-estates-pga-national',
  'grand-cay-pga-national',
  'marlwood-estates-pga-national',
  'the-island-pga-national',
  'thurston-estates-pga-national',
  'burwick-pga-national',
  'glengary-pga-national',
  'eagleton-estates-pga-national',
  'eagleton-cove-pga-national',
  'general-pointe-pga-national',
]

/** The second ten (the high-transaction brief): townhomes, cottages, condos and smaller single-family homes. */
const SECOND_TEN = [
  'golf-villas-pga-national',
  'glenwood-pga-national',
  'barclay-club-pga-national',
  'club-cottages-pga-national',
  'lexington-green-pga-national',
  'eagleton-lakes-pga-national',
  'villa-deste-pga-national',
  'bristol-club-pga-national',
  'prestwick-chase-pga-national',
  'windermere-pga-national',
]
/** The third ten: villas, three condominiums, four single-family streets and the Marlwood townhomes. */
const THIRD_TEN = [
  'monterey-pointe',
  'patio-homes',
  'legends',
  'dunbar-woods',
  'meadow-brook',
  'ironwood',
  'augusta-pointe',
  'canterbury',
  'heather-run',
  'townhomes-of-marlwood',
].map((k) => `${k}-pga-national`)
/** The final twelve, which complete the directory. */
const FINAL_TWELVE = [
  'diamond-head',
  'the-masters',
  'pinehurst',
  'coventry',
  'preston-courts',
  'fairway-villas',
  'villas-of-burwick-and-thurston',
  'villas-of-glengary',
  'resort-villas',
  'ryder-cup-villas',
  'cypress-point',
  'the-lakes',
].map((k) => `${k}-pga-national`)
const ALL = [...TEN, ...SECOND_TEN, ...THIRD_TEN, ...FINAL_TWELVE]

const communities = readFileSync(new URL('./communities.ts', import.meta.url), 'utf8')
const INDEX = addressIndex as Record<string, string>
const LOOSE = looseIndex(INDEX)
// A frame around PGA National; anything outside it is a data error.
const inFrame = ([lng, lat]: LngLat) => lng > -80.19 && lng < -80.11 && lat > 26.8 && lat < 26.86

describe('the complete directory', () => {
  it('gives every mapped neighborhood data, copy and a guide', () => {
    assert.deepEqual([...GUIDE_LIST.map((g) => g.slug)].sort(), [...ALL].sort())
    assert.deepEqual([...GUIDES.map((g) => g.key)].sort(), [...ALL].sort())
    assert.equal(ALL.length, 42)
    assert.deepEqual([...NEIGHBORHOODS.map((n) => n.key)].sort(), [...ALL].sort())
    for (const slug of ALL) {
      assert.ok(GUIDE_COPY[slug], `${slug} copy`)
      assert.ok(getGuide(slug), `${slug} guide`)
      assert.ok((getNeighborhood(slug)?.homes ?? 0) > 0, `${slug} homes`)
    }
  })

  it('has a communities.ts entry for the hub and each guide, so they route and reach the sitemap', () => {
    for (const slug of [HUB_SLUG, ...ALL]) {
      assert.equal(communities.split(`\n    slug: '${slug}',`).length, 2, `${slug} appears once in communities.ts`)
    }
  })

  it('gives every page a unique title and description of a sane length', () => {
    const metas = [HUB_META, ...GUIDE_LIST.map((g) => ({ title: g.metaTitle, description: g.metaDescription }))]
    assert.equal(new Set(metas.map((m) => m.title)).size, 43)
    assert.equal(new Set(metas.map((m) => m.description)).size, 43)
    for (const m of metas) {
      assert.ok(m.title.length <= 70, m.title)
      assert.ok(m.description.length >= 120 && m.description.length <= 160, `${m.title}: ${m.description.length}`)
    }
  })

  it('has six to ten FAQs per neighborhood and links only to neighborhoods that have a page', () => {
    for (const g of GUIDE_LIST) {
      assert.ok(g.allFaqs.length >= 6 && g.allFaqs.length <= 10, `${g.slug} has ${g.allFaqs.length} FAQs`)
      assert.equal(new Set(g.allFaqs.map((f) => f.q)).size, g.allFaqs.length, `${g.slug} repeats a question`)
      for (const r of g.related) assert.ok(ALL.includes(r) && r !== g.slug, `${g.slug} related ${r}`)
    }
    assert.ok(HUB_FAQS.length >= 6)
  })

  it('suggests four to six comparable neighborhoods and leaves none without an inbound link', () => {
    const inbound = new Map(ALL.map((s) => [s, 0]))
    for (const g of GUIDE_LIST) {
      assert.ok(g.related.length >= 4 && g.related.length <= 6, `${g.slug} has ${g.related.length}`)
      assert.equal(new Set(g.related).size, g.related.length, `${g.slug} repeats a link`)
      for (const r of g.related) inbound.set(r, inbound.get(r)! + 1)
    }
    for (const [slug, n] of inbound) assert.ok(n >= 2, `${slug} has ${n} inbound`)
  })

  it('never sends a condo buyer to an estate, or an estate buyer to a condo', () => {
    for (const g of GUIDE_LIST) {
      for (const r of g.related.map((s) => getGuide(s)!)) {
        const pair = [g, r]
        assert.ok(!(pair.some((x) => x.form === 'condo') && pair.some((x) => x.n.category === 'estate')), `${g.slug} -> ${r.slug}`)
      }
    }
  })
})

describe('copy rules', () => {
  it('prints no dollar figure for dues, initiation or association fees', () => {
    // Recorded sale prices come from the dataset, never from typed copy, so no
    // hand-written passage should carry a dollar sign at all.
    const typed = [
      ...Object.values(GUIDE_COPY).flatMap((c) => [c.tagline, c.distinguishing, c.gate, c.story, c.golfNote, c.location, JSON.stringify(c.faqs), JSON.stringify(c.ownership ?? {}), c.checklist ?? []].flat(2)),
      ...HUB_INTRO,
      ...GOLF_NOTES,
      JSON.stringify(MEMBERSHIP),
      JSON.stringify(AMENITIES),
    ]
    for (const t of typed) assert.ok(!String(t).includes('$'), String(t).slice(0, 90))
  })

  it('says nothing is unconfirmed or could not be verified', () => {
    const banned = /unconfirmed|not (been )?confirmed|(could|can) ?not (confirm|verify|place)|couldn.t (confirm|verify)|we (have not|haven.t) (confirmed|seen)|we (found|did not find)|(document|source)s? we found|not verif|we could (draw|map|tie)|(some|online|rental) (listings|directories)|listings (mention|disagree|contradict)|listing site/i
    const files = ['./pgaNational.ts', './pgaCompare.ts', '../components/pga/PgaCompare.tsx', '../components/PgaNationalLanding.tsx', '../components/PgaNeighborhoodLanding.tsx', '../components/pgaMap/PgaMapSection.tsx']
    for (const f of files) {
      const hit = readFileSync(new URL(f, import.meta.url), 'utf8').match(banned)
      assert.equal(hit, null, `${f}: ${hit?.[0]}`)
    }
  })

  it('labels every stock hero as illustrative and not PGA National', () => {
    for (const [key, h] of Object.entries(HEROES)) {
      const caption = (h as { caption: string }).caption
      if (key === 'bearTrap') continue
      assert.match(caption, /illustrative/i, key)
      assert.match(caption, /not PGA National/i, key)
    }
  })

  it('lists five courses on site and says the sixth is off site', () => {
    const onSite = COURSES.filter((c) => c.where === 'On site').map((c) => c.name)
    assert.deepEqual(onSite, ['The Champion', 'The Palmer', 'The Fazio', 'The Match', 'The Wee Bear'])
    assert.equal(COURSES.length, 6)
    assert.match(COURSES[5].where, /^Off site/)
  })

  it('links nearby communities that exist', () => {
    for (const c of NEARBY) assert.ok(communities.includes(`\n    slug: '${c.slug}',`), c.slug)
  })
})

describe('condos, townhomes and cottages', () => {
  const second = () => [...SECOND_TEN, ...THIRD_TEN, ...FINAL_TWELVE].map((slug) => getGuide(slug)!)

  it('never talks about lots or golf frontage on a condominium page', () => {
    const condos = second().filter((g) => g.form === 'condo')
    assert.equal(condos.length, 8)
    for (const g of condos) {
      assert.ok(!g.facts.some((f) => /^(Lot size|Golf and water)$/.test(f.label)), g.slug)
      assert.ok(!countySummary(g.n, 'condo').includes('lot'), g.slug)
      assert.ok(g.n.livingArea, `${g.slug} has a size`)
      for (const f of g.allFaqs) assert.ok(!/under air|single-family|undefined|NaN/.test(f.a), `${g.slug}: ${f.q}`)
      assert.ok(g.ownership!.items.some((i) => /habitable stories/.test(i.text)), `${g.slug} states the three-story rule`)
    }
  })

  it('does not call a townhome or cottage a single-family home', () => {
    for (const g of second().filter((x) => x.form)) {
      assert.ok(!g.facts.some((f) => f.value.includes('single-family')), g.slug)
    }
  })

  it('gives each new page its own ownership notes', () => {
    for (const g of second()) {
      assert.ok(g.ownership && g.ownership.items.length >= 6, g.slug)
    }
  })

  it('asks no hand-written question on two pages, and repeats no hand-written answer', () => {
    const faqs = Object.values(GUIDE_COPY).flatMap((c) => c.faqs)
    assert.equal(new Set(faqs.map((f) => f.q)).size, faqs.length)
    assert.equal(new Set(faqs.map((f) => f.a)).size, faqs.length)
  })

  it('prints the third ten with the county figures from the brief', () => {
    const brief: Record<string, [number, number, number]> = {
      'monterey-pointe': [157, 728, 13], 'patio-homes': [140, 510, 13], legends: [78, 637, 13], 'dunbar-woods': [88, 311, 14],
      'meadow-brook': [76, 320, 13], ironwood: [87, 584, 12], 'augusta-pointe': [60, 913, 10], canterbury: [100, 628, 10],
      'heather-run': [112, 510, 10], 'townhomes-of-marlwood': [75, 550, 10],
    }
    for (const [k, [homes, median, sales]] of Object.entries(brief)) {
      const n = getNeighborhood(`${k}-pga-national`)!
      assert.deepEqual([n.homes, Math.round(n.sales.median! / 1000), n.sales.n], [homes, median, sales], k)
    }
  })

  it('writes a plain sentence when no lot touches golf', () => {
    const g = getGuide('heather-run-pga-national')!
    assert.ok(!g.allFaqs.some((f) => /none lots/i.test(f.a)))
    assert.match(countySummary(g.n, 'villa', g.noun), /No lots touch a golf course/)
  })

  it('prints the final twelve with the county figures they were built from', () => {
    const brief: Record<string, [number, number]> = {
      'diamond-head': [49, 8], 'the-masters': [62, 8], pinehurst: [30, 5], coventry: [58, 8], 'preston-courts': [25, 2],
      'fairway-villas': [46, 4], 'villas-of-burwick-and-thurston': [71, 5], 'villas-of-glengary': [48, 3],
      'resort-villas': [45, 6], 'ryder-cup-villas': [42, 9], 'cypress-point': [90, 10], 'the-lakes': [16, 4],
    }
    for (const [k, [homes, sales]] of Object.entries(brief)) {
      const n = getNeighborhood(`${k}-pga-national`)!
      assert.deepEqual([n.homes, n.sales.n], [homes, sales], k)
    }
  })

  it('offers the five home types of the brief', () => {
    assert.deepEqual(GUIDE_GROUPS.map((g) => g.label), ['Luxury and estate homes', 'Single-family homes', 'Patio and villa homes', 'Townhomes', 'Condominiums'])
  })

  it('shows every guide once in the hub groups', () => {
    assert.deepEqual(GUIDE_GROUPS.flatMap((g) => g.guides.map((x) => x.slug)).sort(), [...ALL].sort())
  })
})

describe('map data', () => {
  it('keeps every shape, label, entrance and pin inside the PGA National frame', () => {
    const [[s, w], [n, e]] = boundsOf([BOUNDARY])
    assert.ok(inFrame([w, s]) && inFrame([e, n]), 'boundary')
    for (const nb of NEIGHBORHOODS) {
      assert.ok(inFrame(nb.position), `${nb.key} label`)
      const [[s2, w2], [n2, e2]] = boundsOf([nb.outline])
      assert.ok(inFrame([w2, s2]) && inFrame([e2, n2]), `${nb.key} outline`)
    }
    for (const en of MAP_ENTRANCES) assert.ok(inFrame(en.position), en.label)
    assert.ok(inFrame(RESORT_PIN.position))
  })

  it('frames a neighborhood view around the neighborhood, inside the hub view', () => {
    const [[hs, hw], [hn, he]] = viewBounds({ view: 'hub' })
    for (const slug of ALL) {
      const [[s, w], [n, e]] = viewBounds({ view: 'neighborhood', slug })
      const [lng, lat] = getNeighborhood(slug)!.position
      assert.ok(lat > s && lat < n && lng > w && lng < e, slug)
      assert.ok(n - s < hn - hs + 0.02 && e - w < he - hw + 0.02, slug)
    }
  })

  it('counts every address in the index toward a known neighborhood', () => {
    const keys = new Set(NEIGHBORHOODS.map((n) => n.key))
    for (const k of Object.values(INDEX)) assert.ok(keys.has(k), k)
    assert.ok(Object.keys(INDEX).length > 4000)
  })
})

describe('matching a listing to its neighborhood', () => {
  // Any real address from the index, so the test follows the data.
  const sample = (key: string) => Object.entries(INDEX).find(([, k]) => k === key)![0]

  it('normalizes case, punctuation and street-type words the same way the build script does', () => {
    assert.equal(normalizeAddress('12 Alnwick Rd.'), normalizeAddress('12 ALNWICK ROAD'))
    for (const slug of ALL) assert.equal(neighborhoodFor(sample(slug), INDEX, LOOSE), slug)
  })

  it('matches when the MLS adds a street directional the county leaves out', () => {
    const cambria = Object.keys(INDEX).find((a) => / CAMBRIA /.test(` ${a} `))
    assert.ok(cambria, 'a Cambria address is in the index')
    const [num, ...rest] = cambria.split(' ')
    assert.equal(neighborhoodFor(`${num} ${rest[0]} W ${rest.slice(1).join(' ')}`, INDEX, LOOSE), INDEX[cambria])
  })

  it('refuses a withheld address and an address outside PGA National', () => {
    assert.equal(neighborhoodFor('.. Alford Court', INDEX, LOOSE), undefined)
    assert.equal(neighborhoodFor('100 Bears Club Drive', INDEX, LOOSE), undefined)
    assert.equal(neighborhoodFor('', INDEX, LOOSE), undefined)
  })

  it('keeps only active homes, once each, most expensive first', () => {
    const [a1, a2, a3, a4] = Object.entries(INDEX).filter(([, k]) => k === 'burwick-pga-national').map(([a]) => a)
    const row = (id: number, price: number, street: string, displayStatus: string, isComingSoonStatus = false) => ({
      id,
      price,
      listingStatus: { displayStatus, isComingSoonStatus },
      address: { fullStreetAddress: street, city: 'Palm Beach Gardens', postalCode: '33418' },
    })
    const out = toPgaListings(
      [row(1, 900_000, a1, 'Active'), row(2, 1_500_000, a2, 'Active'), row(5, 1_500_000, a2, 'Active'), row(3, 2_000_000, a3, 'Pending'), row(4, 3_000_000, a4, 'Active', true), row(6, 800_000, '1 Nowhere Lane', 'Active')],
      INDEX,
      LOOSE,
    )
    assert.deepEqual(out.map((l) => l.id), [2, 1])
    for (const l of out) assert.equal(l.neighborhood, 'burwick-pga-national')
  })
})

describe('price bands', () => {
  it('covers every price exactly once', () => {
    const bands = bandsFrom([1_000_000, 1_250_000, 1_750_000])
    assert.equal(bands.length, 4)
    for (const p of [1, 999_999, 1_000_000, 1_249_999, 1_250_000, 1_750_000, 9_000_000]) {
      assert.equal(bands.filter((b) => inBand(p, b)).length, 1, String(p))
    }
  })

  it('gives each neighborhood its own bands in rising order', () => {
    for (const g of GUIDE_LIST) {
      assert.ok(g.bands.length >= 3, g.slug)
      assert.deepEqual([...g.priceCuts].sort((a, b) => a - b), g.priceCuts, g.slug)
    }
  })
})

describe('comparison table', () => {
  const row = (slug: string, group: number, median: number | null, size: number, sales: number): CompareRow => ({
    slug, path: `/communities/${slug}`, name: slug, group, homes: '', median, salesRange: '', salesNote: '', sizeMedian: size,
    sizeText: '', sizeNote: '', lotText: '', golfWater: '', gate: '', association: '', distinguishing: '', sales,
  })
  const rows = [row('c', 1, 400_000, 900, 3), row('a', 0, 1_500_000, 3000, 9), row('b', 1, null, 1500, 0), row('d', 0, 800_000, 2000, 5)]
  const slugs = (o: Partial<Parameters<typeof selectRows>[1]>) => selectRows(rows, { group: null, budget: null, sort: 'type', ...o }).map((r) => r.slug)

  it('sorts by type, name, price, size and sales, with missing prices last', () => {
    assert.deepEqual(slugs({}), ['a', 'd', 'c', 'b'])
    assert.deepEqual(slugs({ sort: 'name' }), ['a', 'b', 'c', 'd'])
    assert.deepEqual(slugs({ sort: 'price-low' }), ['c', 'd', 'a', 'b'])
    assert.deepEqual(slugs({ sort: 'price-high' }), ['a', 'd', 'c', 'b'])
    assert.deepEqual(slugs({ sort: 'size' }), ['a', 'd', 'b', 'c'])
    assert.deepEqual(slugs({ sort: 'sales' }), ['a', 'd', 'c', 'b'])
  })

  it('filters by type and budget without changing the input', () => {
    assert.deepEqual(slugs({ group: 0 }), ['a', 'd'])
    assert.deepEqual(slugs({ budget: 0 }), ['c'])
    assert.deepEqual(slugs({ budget: 2 }), ['d'])
    assert.deepEqual(slugs({ group: 1, budget: 3 }), [])
    assert.deepEqual(rows.map((r) => r.slug), ['c', 'a', 'b', 'd'])
  })
})
