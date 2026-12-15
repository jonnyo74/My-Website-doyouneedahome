// Run with: node --test src/lib/estates/data.test.ts
//
// Checks the county-record build (scripts/build-estates-data.mjs) for the
// estates & acreage batch-1 communities. No network: it reads the generated
// JSON and the geometry files.

import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { describe, it } from 'node:test'

type Stats = {
  plats: { name: string; book: string; page: string }[]
  parcels: number
  homes: number
  vacant: number
  acres: { min: number; p25: number; median: number; p75: number; max: number }
  yearBuilt: { min: number; max: number }
  jurisdiction: string
  asOf: string
  parcelIds: string[]
}

const data = JSON.parse(readFileSync(new URL('./estatesData.generated.json', import.meta.url), 'utf8')) as Record<string, Stats>

const BATCH_1 = ['steeplechase', 'horseshoe-acres', 'bay-hill-estates', 'preserve-at-bay-hill-estates', 'rustic-lakes']
const CLUBS = ['old-palm', 'bears-club']
const JURISDICTIONS = ['Palm Beach Gardens', 'Unincorporated Palm Beach County', 'West Palm Beach']

describe('estates county data', () => {
  for (const slug of [...BATCH_1, ...CLUBS]) {
    describe(slug, () => {
      const d = data[slug]
      it('is present', () => assert.ok(d, `${slug} missing from estatesData.generated.json`))
      it('has parcels, and homes plus vacant lots do not exceed them', () => {
        assert.ok(d.parcels > 0)
        assert.ok(d.homes + d.vacant <= d.parcels, `${d.homes} + ${d.vacant} > ${d.parcels}`)
        assert.equal(d.parcelIds.length, d.parcels)
        assert.equal(new Set(d.parcelIds).size, d.parcels, 'parcel ids are unique')
      })
      it('has ordered lot-size statistics', () => {
        const a = d.acres
        assert.ok(a.min > 0)
        assert.ok(a.min <= a.p25 && a.p25 <= a.median && a.median <= a.p75 && a.p75 <= a.max, JSON.stringify(a))
      })
      it('has a plausible build-year range', () => {
        assert.ok(d.yearBuilt.min >= 1900 && d.yearBuilt.min <= d.yearBuilt.max && d.yearBuilt.max <= 2030, JSON.stringify(d.yearBuilt))
      })
      it('names its plats with book and page', () => {
        assert.ok(d.plats.length > 0)
        for (const p of d.plats) assert.ok(p.name && typeof p.book === 'string' && typeof p.page === 'string')
      })
      it('has a dated record and a known jurisdiction', () => {
        assert.match(d.asOf, /^\d{4}-\d{2}-\d{2}$/)
        if (BATCH_1.includes(slug)) assert.ok(JURISDICTIONS.includes(d.jurisdiction), d.jurisdiction)
      })
    })
  }

  it('never puts one parcel in both Bay Hill Estates and The Preserve at Bay Hill Estates', () => {
    const bay = new Set(data['bay-hill-estates'].parcelIds)
    const shared = data['preserve-at-bay-hill-estates'].parcelIds.filter((id) => bay.has(id))
    assert.deepEqual(shared, [])
  })

  it('never puts one parcel in two batch-1 communities', () => {
    const seen = new Map<string, string>()
    for (const slug of BATCH_1) {
      for (const id of data[slug].parcelIds) {
        assert.ok(!seen.has(id), `${id} is in ${seen.get(id)} and ${slug}`)
        seen.set(id, slug)
      }
    }
  })
})

describe('estates geometry', () => {
  const names: Record<string, string> = {
    steeplechase: 'STEEPLECHASE',
    'horseshoe-acres': 'HORSESHOE_ACRES',
    'bay-hill-estates': 'BAY_HILL_ESTATES',
    'preserve-at-bay-hill-estates': 'PRESERVE_AT_BAY_HILL_ESTATES',
    'rustic-lakes': 'RUSTIC_LAKES',
  }
  for (const [slug, NAME] of Object.entries(names)) {
    it(`${slug} exports closed [lng, lat] rings in Palm Beach County`, async () => {
      const mod = (await import(`./geometry/${slug}.ts`)) as Record<string, unknown>
      const rings = mod[`${NAME}_BOUNDARY`] as [number, number][][]
      assert.ok(Array.isArray(rings) && rings.length > 0, `${NAME}_BOUNDARY`)
      for (const r of rings) {
        assert.ok(r.length >= 4)
        assert.deepEqual(r[0], r[r.length - 1], 'ring is closed')
        for (const [lng, lat] of r) assert.ok(lng > -80.9 && lng < -79.9 && lat > 26.3 && lat < 27.0, `${lng},${lat}`)
      }
      const outer = mod[`${NAME}_OUTER`] as [number, number][] | undefined
      if (outer) assert.deepEqual(outer, rings[0])
    })
  }
})
