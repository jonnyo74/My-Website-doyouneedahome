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

describe('Bay Hill Estates homesites (Task 6c deep dive)', () => {
  const TRACT_R = '52414226010150000'
  it('counts 297 homesites (254 homes, 43 vacant) from 308 parcels, all in Palm Beach Gardens', () => {
    const d = data['bay-hill-estates'] as Stats & { jurisdictionLots: Record<string, number> }
    assert.equal(d.parcels, 308)
    assert.equal(d.homes, 254)
    assert.equal(d.vacant, 43)
    assert.deepEqual(d.jurisdictionLots, { 'Palm Beach Gardens': 297 })
  })
  it('keeps Tract R of Plat 2 in the parcel set but never as a homesite (largest homesite 1.36 acres)', () => {
    const d = data['bay-hill-estates']
    assert.ok(d.parcelIds.includes(TRACT_R), 'Tract R is still a parcel in the plats')
    assert.equal(d.acres.max, 1.36)
    assert.equal(d.acres.min, 0.99)
  })
  it('names the exclusion in the build script, citing Resolution 46, 2025', () => {
    const src = readFileSync(new URL('../../../scripts/build-estates-data.mjs', import.meta.url), 'utf8')
    const at = src.indexOf('const NOT_HOMESITES')
    assert.ok(at > 0, 'NOT_HOMESITES constant')
    assert.match(src.slice(at, src.indexOf('\n', at)), new RegExp(TRACT_R))
    const comment = src.slice(src.lastIndexOf('// Parcels the county codes', at), at)
    assert.match(comment, /Resolution 46,\s*(\/\/\s*)?2025/)
    assert.match(src, /!NOT_HOMESITES\.has\(p\.attributes\.PARCEL_NUMBER\)/)
  })
})

describe('Rustic Lakes selection (inferred from legal descriptions, so held to a range)', () => {
  it('keeps 60 to 75 parcels', () => {
    const n = data['rustic-lakes'].parcels
    assert.ok(n >= 60 && n <= 75, `${n} parcels`)
  })
  it('dissolves to 320 to 335 acres (the east half of Section 23 plus the Section 24 strips)', async () => {
    const { RUSTIC_LAKES_OUTER } = await import('./geometry/rustic-lakes.ts')
    const ac = acres(RUSTIC_LAKES_OUTER)
    assert.ok(ac >= 320 && ac <= 335, `${ac.toFixed(1)} acres`)
  })
  it('leaves out the parcel described as lying south of the subdivision', () => {
    assert.ok(!data['rustic-lakes'].parcelIds.includes('52414223000005320'))
  })
})

// ── Overlap between two outlines ─────────────────────────────────────────────
// Two methods. (1) Exact: any proper crossing between the outlines' edges, or a
// vertex of one more than 0.1 m inside the other. Shared edges and shared
// vertices are neither. (2) Area: a grid with 2 m spacing over the intersection
// of the two bounding boxes; each point inside both outlines counts 4 m².
type Ring = [number, number][]
const LAT = 26.8
const KX = 111_320 * Math.cos((LAT * Math.PI) / 180)
const KY = 111_320
function acres(r: Ring) {
  let s = 0
  for (let i = 0; i < r.length - 1; i++) s += (r[i][0] * r[i + 1][1] - r[i + 1][0] * r[i][1]) * KX * KY
  return Math.abs(s / 2) / 4046.856
}
function inside([x, y]: [number, number], rings: Ring[]) {
  let c = false
  for (const r of rings) {
    for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
      const [xi, yi] = r[i]
      const [xj, yj] = r[j]
      if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c
    }
  }
  return c
}
function edgeDistance(p: [number, number], rings: Ring[]) {
  let d = Infinity
  for (const r of rings) {
    for (let i = 0; i < r.length - 1; i++) {
      const ax = (r[i][0] - p[0]) * KX, ay = (r[i][1] - p[1]) * KY
      const bx = (r[i + 1][0] - p[0]) * KX, by = (r[i + 1][1] - p[1]) * KY
      const dx = bx - ax, dy = by - ay
      const t = Math.max(0, Math.min(1, -(ax * dx + ay * dy) / (dx * dx + dy * dy || 1)))
      d = Math.min(d, Math.hypot(ax + t * dx, ay + t * dy))
    }
  }
  return d
}
const orient = (a: number[], b: number[], c: number[]) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
function exactOverlap(A: Ring[], B: Ring[]) {
  let crossings = 0
  for (const r of A) for (let i = 0; i < r.length - 1; i++) for (const s of B) for (let j = 0; j < s.length - 1; j++) {
    const [a, b, c, d] = [r[i], r[i + 1], s[j], s[j + 1]]
    if (orient(a, b, c) * orient(a, b, d) < 0 && orient(c, d, a) * orient(c, d, b) < 0) crossings++
  }
  const deep = (X: Ring[], Y: Ring[]) => X.flat().filter((p) => inside(p, Y) && edgeDistance(p, Y) > 0.1).length
  return { crossings, verticesInside: deep(A, B) + deep(B, A) }
}
function overlapSquareMetres(A: Ring[], B: Ring[], stepM = 2) {
  const box = (rs: Ring[]) => {
    const xs = rs.flat().map((p) => p[0]), ys = rs.flat().map((p) => p[1])
    return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]
  }
  const [a, b] = [box(A), box(B)]
  const [x0, y0, x1, y1] = [Math.max(a[0], b[0]), Math.max(a[1], b[1]), Math.min(a[2], b[2]), Math.min(a[3], b[3])]
  let hits = 0
  for (let x = x0; x <= x1; x += stepM / KX) for (let y = y0; y <= y1; y += stepM / KY) if (inside([x, y], A) && inside([x, y], B)) hits++
  return hits * stepM * stepM
}

describe('Bay Hill Estates and The Preserve never share a map', () => {
  it('their outlines do not overlap (and the check finds the Bay Hill / Rustic Lakes sliver)', async () => {
    const { BAY_HILL_ESTATES_BOUNDARY: bay } = await import('./geometry/bay-hill-estates.ts')
    const { PRESERVE_AT_BAY_HILL_ESTATES_BOUNDARY: preserve } = await import('./geometry/preserve-at-bay-hill-estates.ts')
    const { RUSTIC_LAKES_BOUNDARY: rustic } = await import('./geometry/rustic-lakes.ts')

    // Positive control: Bay Hill Estates (drawn from plats) and Rustic Lakes
    // (drawn from parcels) overlap by a sliver of roughly 0.08 to 0.1 acre.
    const control = exactOverlap(bay, rustic)
    assert.ok(control.crossings + control.verticesInside > 0, 'exact method finds the known overlap')
    const controlArea = overlapSquareMetres(bay, rustic)
    assert.ok(controlArea >= 100, `grid finds the known overlap (${controlArea} m²)`)

    // The rule: Bay Hill Estates and The Preserve share edges but no ground.
    assert.deepEqual(exactOverlap(bay, preserve), { crossings: 0, verticesInside: 0 })
    assert.equal(overlapSquareMetres(bay, preserve), 0)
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
