// Run with: npm test
//
// Guards the Avenir hub: registry integrity, link safety (only live pages are
// linked), CDD figures matching the district budget numbers, scope and search
// URL construction, and copy rules. No network.

import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { describe, it } from 'node:test'
import { AVENIR_LOCATIONS, PRICE_BANDS, avenirSearchUrl } from './avenirScope.ts'

const read = (p: string) => readFileSync(new URL(p, import.meta.url), 'utf8')
const registry = read('./avenirNeighborhoods.ts')
const copy = read('./avenir.ts')
const landing = read('../components/AvenirLanding.tsx')
const communities = read('./communities.ts')
const generated = JSON.parse(read('./avenirData.generated.json'))
const marketJson = JSON.parse(read('./avenirMarket.generated.json'))

const keys = [...registry.matchAll(/^\s+key: '([a-z-]+)', name:/gm)].map((m) => m[1])
const pages = [...registry.matchAll(/page: ('[^']+'|null), plannedSlug: '([a-z-]+)'/g)].map((m) => ({ page: m[1], planned: m[2] }))

describe('registry', () => {
  it('has 18 unique neighborhoods and one page entry each', () => {
    assert.equal(keys.length, 18)
    assert.equal(new Set(keys).size, 18)
    assert.equal(pages.length, 18)
  })
  it('links Panther National and the eight Phase 2 pages, and every linked slug is a real route', () => {
    const live = pages.filter((p) => p.page !== 'null')
    assert.equal(live.length, 9)
    assert.ok(live.some((p) => p.page === "'/communities/panther-national'"))
    assert.match(communities, /slug: 'panther-national'/)
    const hoodDir = new URL('./avenirHoods/', import.meta.url)
    const hoodSrc = readdirSync(hoodDir).filter((f) => f.endsWith('.ts')).map((f) => readFileSync(new URL(f, hoodDir), 'utf8')).join('\n')
    for (const p of live.filter((x) => !x.page.includes('panther'))) {
      assert.match(hoodSrc, new RegExp(`slug: '${p.planned}'`), p.planned)
      assert.equal(p.page, `'/communities/${p.planned}'`)
    }
  })
  it('does not make a planned slug live for neighborhoods that still have no page', () => {
    for (const p of pages.filter((x) => x.page === 'null')) {
      assert.doesNotMatch(communities, new RegExp(`slug: '${p.planned}'`), p.planned)
    }
  })
  it('draws only neighborhoods that have county plats', () => {
    const drawn = Object.keys(generated.neighborhoods)
    for (const k of drawn) assert.ok(keys.includes(k), k)
    assert.ok(!drawn.includes('lumiere') && !drawn.includes('le-rivage'))
  })
})

describe('CDD figures', () => {
  const budget: Record<string, number[]> = {
    watermark: [5673.02], 'la-terre': [5578.6], windgate: [5484.19], 'coral-isles': [5767.43],
    regency: [3310.99, 3405.4], essex: [4659.72], avondale: [5917.89, 6149.89], 'solana-bay': [5293.2],
    longview: [7051.69], 'stone-gate': [5909.03], 'panther-national': [6524.69, 7681.69, 9333.69],
    apex: [3311.69, 3405.69], esprit: [4879.69, 5571.69, 6608.69], 'orchid-isles': [5669.15],
    lambiance: [3357.69, 3452.69], 'lake-ridge': [5277.47],
  }
  for (const [k, totals] of Object.entries(budget)) {
    it(`${k} matches the FY 2026/27 budget`, () => {
      const at = registry.indexOf(`key: '${k}'`)
      const block = registry.slice(at, registry.indexOf('page:', at))
      const found = [...block.matchAll(/total: ([0-9.]+)/g)].map((m) => Number(m[1]))
      assert.deepEqual(found, totals)
    })
  }
})

describe('scope and search links', () => {
  it('uses only Palm Beach Gardens, FL provider names', () => {
    assert.ok(AVENIR_LOCATIONS.length >= 50)
    for (const l of AVENIR_LOCATIONS) {
      assert.equal(l.city, 'Palm Beach Gardens')
      assert.equal(l.state, 'FL')
      assert.ok(l.community || l.subdivision)
    }
  })
  it('price bands are contiguous with no gap or overlap', () => {
    for (let i = 1; i < PRICE_BANDS.length; i++) {
      assert.equal((PRICE_BANDS[i].filter.minPrice ?? 0) - 1, PRICE_BANDS[i - 1].filter.maxPrice)
    }
    assert.equal(PRICE_BANDS[0].filter.minPrice, undefined)
    assert.equal(PRICE_BANDS.at(-1)?.filter.maxPrice, undefined)
  })
  it('builds filtered search URLs with only honored filters', () => {
    const u = avenirSearchUrl({ minPrice: 1_000_000, maxPrice: 1_499_999 })
    assert.match(u, /s\[minPrice\]=1000000/)
    assert.match(u, /s\[maxPrice\]=1499999/)
    assert.match(u, /s\[propertyTypes\]\[0\]=house/)
    assert.doesNotMatch(u, /newConstruction|resale/i)
    assert.match(avenirSearchUrl({ seniorOnly: true }), /sa_is_senior_community/)
    assert.match(avenirSearchUrl({ sold: true }), /soldOnly\]=true/)
  })
})

describe('copy rules', () => {
  it('meta title and description fit search snippets', () => {
    const title = /title: '([^']+)'/.exec(copy)![1]
    const desc = /description:\s*'([^']+)'/.exec(copy)![1]
    assert.ok(title.length <= 70, `${title.length}`)
    assert.ok(desc.length >= 120 && desc.length <= 160, `${desc.length}`)
  })
  it('has the 13 requested FAQs', () => {
    assert.equal([...copy.matchAll(/^\s+q: '/gm)].length, 13)
  })
  it('makes no unsupported promises', () => {
    for (const bad of [/get in early/i, /pre-?buildout/i, /guarantee[ds]? (a )?(lower|price|discount)/i, /save \$|savings of/i, /commission/i, /minutes? (from|to|away)/i]) {
      const body = (copy + landing).split('\n').filter((l) => !/^\s*(\/\/|\{\/\*)/.test(l)).join('\n')
      assert.doesNotMatch(body, bad, String(bad))
    }
  })
  it('does not reuse the stale Avenir agent quotes', () => {
    assert.doesNotMatch(landing, /getAgentQuotes/)
  })
  it('does not link any neighborhood or similar-community page that does not exist', () => {
    for (const m of copy.matchAll(/href: '(\/communities\/[a-z-]+)'/g)) {
      assert.match(communities, new RegExp(`slug: '${m[1].split('/').pop()}'`), m[1])
    }
    assert.doesNotMatch(copy, /old-marsh|artistry/i)
  })
})

describe('market snapshot', () => {
  it('is dated and flags small samples', () => {
    assert.match(marketJson.generated, /^\d{4}-\d{2}-\d{2}$/)
    for (const h of Object.values(marketJson.neighborhoods) as { sold: { n: number } | null; smallSample: boolean }[]) {
      const n = h.sold?.n ?? 0
      assert.equal(h.smallSample, n < 8 || h.smallSample, 'small samples stay flagged')
    }
  })
})
