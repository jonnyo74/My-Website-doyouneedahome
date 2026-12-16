// County-record lot statistics and plat boundaries for the estates & acreage
// pages (batch 1), plus the same lot statistics for two existing club pages.
//
//   node scripts/build-estates-data.mjs
//
// Writes:
//   src/lib/estates/estatesData.generated.json
//   src/lib/estates/geometry/<slug>.ts   (batch-1 communities only)
//
// SOURCES (Palm Beach County open data, ArcGIS Online copy; the county's own
// gis.pbcgov.org server has reset connections before)
//   Parcels  Parcels_and_Property_Details_WebMercator  (Property Appraiser)
//   Plats    Plats (layer "Subdivisions_wLink")         (recorded plat outlines)
//   Cities   PBC_Municipal_Boundaries
//
// HOW EACH COMMUNITY IS DEFINED (research and sources: docs/estates-acreage-research.md)
//   By recorded plat name (Property Appraiser SUBDIV_NAME, which is the plat
//   name cut to 40 characters), except Rustic Lakes, which is an unrecorded
//   subdivision ("Kramers Sub Unrec" in the legal descriptions): every parcel
//   in Section 23-42-41 with no plat name, plus the one plat inside it
//   ("Rustic Lakes Lots 28 & 29"). The Ibis plats in the same section carry
//   plat names and so fall out; one parcel whose legal description places it
//   south of the subdivision is left out. This membership is inferred from the
//   legal descriptions, not from a recorded plat (see the research file).
//   The county's records name the original Bay Hill Estates plats "STONEWAL
//   ESTATES" (the course opened as Stonewall) and The Preserve at Bay Hill
//   Estates plat "BAYHILL ESTATES PUD". The two share no plat and no parcel.
//
// WHAT IS COUNTED
//   parcels  every distinct parcel number in the plats (lots, roads, common
//            areas, lakes, golf, district land)
//   lots     parcels whose land use is single family, vacant (residential) or
//            an agricultural classification; common areas, golf, district,
//            commercial and utility parcels are not lots, nor are condominium
//            units, nor a vacant parcel drawn in more than one piece (a tract),
//            nor a parcel named in NOT_HOMESITES (a tract a City approval places
//            in a site plan)
//   homes    lots with a recorded year built
//   vacant   lots without one
//   acres    quartiles of lot acreage (a lot-size statistic, not a sale statistic)
//   yearBuilt  oldest and newest recorded year built among homes
//   jurisdiction  point-in-polygon of each lot's centroid against the municipal
//            boundary layer; never the parcel's MUNICIPALITY field, which can
//            hold the mailing city
//
// GEOMETRY
//   The community's plat outlines (for Rustic Lakes, its parcels) are dissolved
//   by cancelling the edges two outlines share. <NAME>_BOUNDARY holds every
//   resulting ring, [lng, lat], outer rings first, then holes: a point is inside
//   when it falls inside an odd number of rings. <NAME>_OUTER is written only
//   when the dissolve leaves exactly one outer ring. Never a convex hull.
import { mkdirSync, renameSync, writeFileSync } from 'node:fs'

const AGOL = 'https://services1.arcgis.com/ZWOoUZbtaYePLlPw/arcgis/rest/services'
const PARCELS = `${AGOL}/Parcels_and_Property_Details_WebMercator/FeatureServer/0`
const PLATS = `${AGOL}/Plats/FeatureServer/0`
const CITIES = `${AGOL}/PBC_Municipal_Boundaries/FeatureServer/0`

const COMMUNITIES = [
  { slug: 'steeplechase', name: 'STEEPLECHASE', plats: ['HORSESHOE ACRES WEST REPL'], geometry: true },
  { slug: 'horseshoe-acres', name: 'HORSESHOE_ACRES', plats: ['HORSESHOE ACRES UNREC ON AM-95', 'HORSESHOE ACRES SHENANDOAH ADD CORRECTIVE PL'], geometry: true },
  { slug: 'bay-hill-estates', name: 'BAY_HILL_ESTATES', plats: ['STONEWAL ESTATES', 'STONEWAL ESTATES PL 2', 'STONEWAL ESTATES PL 3', 'STONEWAL ESTATES PUD PL 3A'], geometry: true },
  { slug: 'preserve-at-bay-hill-estates', name: 'PRESERVE_AT_BAY_HILL_ESTATES', plats: ['BAYHILL ESTATES PUD'], geometry: true },
  {
    slug: 'rustic-lakes',
    name: 'RUSTIC_LAKES',
    plats: ['RUSTIC LAKES LOTS 28 & 29'],
    unrecorded: {
      name: 'KRAMERS SUB UNREC (Rustic Lakes)',
      where: "PARCEL_NUMBER LIKE '__414223%' AND SUBDIV_NAME IS NULL",
      // Every unnamed parcel must be described as a piece of Section 23 (or the
      // strip of Section 24 west of the agreement line) measured within the east
      // half: the aliquot strips of the unrecorded Kramers Sub.
      member: /^\s*23(\/24)?[- ]42[- ]4[13],.*(E 1\/2|NE 1\/4|KRAMER|OF E \d)/i,
      // Excluded on the legal description's own words: the triangular parcel
      // "lying between the S line of Kramers Unrec Sub & S section line".
      outside: /S LI OF KRAMERS/i,
    },
    geometry: true,
  },
  // Existing club pages: lot statistics only (ruling R1).
  { slug: 'old-palm', plats: ['OLD PALM PL 2', 'OLD PALM PL 3', 'OLD PALM PL 3 REPL OF LTS 123 THRU 143', 'OLD PALM PL 4', 'OLD PALM PL 4 PARTIAL REPL', 'OLD PALM PL 5', 'OLD PALM EAST'] },
  { slug: 'bears-club', platPrefix: 'BEARS CLUB' },
]

// Parcels the county codes as a residential use that are tracts, not homesites.
// They stay in the community's parcel set (and parcelIds) but are never lots.
//   52414226010150000  Tract R of Stonewal Estates Plat 2 (PB 61/3), 10.42 acres,
//                      coded VACANT by the Property Appraiser. City Resolution 46,
//                      2025 (Bay Hill Estates Pod 3 site plan, adopted 2025-07-10)
//                      takes it into the Pod 3 site plan as a tract, not a lot.
const NOT_HOMESITES = new Set(['52414226010150000'])

const JURISDICTION = { 'PALM BEACH GARDENS': 'Palm Beach Gardens', 'WEST PALM BEACH': 'West Palm Beach' }
const UNINCORPORATED = 'Unincorporated Palm Beach County'
const title = (s) => s.toLowerCase().replace(/\b[a-z]/g, (ch) => ch.toUpperCase())

// ── County queries ─────────────────────────────────────────────────────────

async function post(url, body) {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(url, { method: 'POST', body, signal: AbortSignal.timeout(120_000) })
      if (!res.ok) throw new Error(`${res.status} ${url}`)
      const json = await res.json()
      if (json.error) throw new Error(`${url}: ${JSON.stringify(json.error)}`)
      return json
    } catch (e) {
      if (attempt >= 4) throw e
      console.warn(`retry ${attempt}: ${e.message}`)
      await new Promise((r) => setTimeout(r, 2000 * attempt))
    }
  }
}

async function query(layer, params) {
  const all = []
  for (let offset = 0; ; ) {
    const body = new URLSearchParams({ f: 'json', outSR: '4326', resultOffset: String(offset), resultRecordCount: '2000', orderByFields: 'OBJECTID', ...params })
    const json = await post(`${layer}/query`, body)
    all.push(...json.features)
    if (!json.exceededTransferLimit) break
    offset += json.features.length
  }
  return all
}

const sqlList = (xs) => xs.map((x) => `'${x.replace(/'/g, "''")}'`).join(',')
const FIELDS = 'PARCEL_NUMBER,SUBDIV_NAME,PROPERTY_USE,ACRES,YRBLT,LEGAL1,LEGAL2,LEGAL3'

// ── Geometry helpers ───────────────────────────────────────────────────────

const signedArea = (r) => {
  let s = 0
  for (let i = 0; i < r.length - 1; i++) s += r[i][0] * r[i + 1][1] - r[i + 1][0] * r[i][1]
  return s / 2
}
const M_LAT = 111_320
const acresOf = (r, lat) => (Math.abs(signedArea(r)) * M_LAT * M_LAT * Math.cos((lat * Math.PI) / 180)) / 4046.856

function centroid(rings) {
  // Area-weighted centroid of the largest ring.
  const r = [...rings].sort((a, b) => Math.abs(signedArea(b)) - Math.abs(signedArea(a)))[0]
  let a = 0, cx = 0, cy = 0
  for (let i = 0; i < r.length - 1; i++) {
    const f = r[i][0] * r[i + 1][1] - r[i + 1][0] * r[i][1]
    a += f
    cx += (r[i][0] + r[i + 1][0]) * f
    cy += (r[i][1] + r[i + 1][1]) * f
  }
  return a ? [cx / (3 * a), cy / (3 * a)] : r[0]
}

// Even-odd ray cast across every ring (so holes and enclaves count).
function inside([x, y], rings) {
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

// Dissolve polygons (Esri rings: outer clockwise, holes counter-clockwise) by
// cancelling shared edges. Vertices within TOL of each other are merged and
// edges are split where another outline's vertex lies on them, so neighbours
// that share a boundary with different vertex sets still cancel.
const TOL = 2e-6 // degrees, about 0.2 m
function dissolve(ringSets) {
  const reps = []
  const snap = ([x, y]) => {
    for (const p of reps) if (Math.abs(p[0] - x) <= TOL && Math.abs(p[1] - y) <= TOL) return p
    const p = [x, y]
    reps.push(p)
    return p
  }
  const rings = ringSets.flat().map((r) => r.map(snap))
  const onSegment = (p, a, b) => {
    const dx = b[0] - a[0], dy = b[1] - a[1]
    const len2 = dx * dx + dy * dy
    if (!len2) return null
    const t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / len2
    if (t <= 1e-9 || t >= 1 - 1e-9) return null
    const qx = a[0] + t * dx, qy = a[1] + t * dy
    return Math.hypot(p[0] - qx, p[1] - qy) <= TOL ? t : null
  }
  const edges = new Map() // "a|b" -> count
  const key = (a, b) => `${a[0]},${a[1]}|${b[0]},${b[1]}`
  const pt = new Map(reps.map((p) => [`${p[0]},${p[1]}`, p]))
  for (const r of rings) {
    for (let i = 0; i < r.length - 1; i++) {
      const a = r[i], b = r[i + 1]
      if (a === b) continue
      const cuts = []
      for (const p of reps) {
        if (p === a || p === b) continue
        const t = onSegment(p, a, b)
        if (t !== null) cuts.push([t, p])
      }
      const seq = [a, ...cuts.sort((m, n) => m[0] - n[0]).map((c) => c[1]), b]
      for (let k = 0; k < seq.length - 1; k++) {
        const fwd = key(seq[k], seq[k + 1])
        const back = key(seq[k + 1], seq[k])
        if (edges.get(back) > 0) edges.set(back, edges.get(back) - 1)
        else edges.set(fwd, (edges.get(fwd) ?? 0) + 1)
      }
    }
  }
  const out = new Map() // start -> [end, ...]
  for (const [k, n] of edges) {
    if (!n) continue
    const [s, e] = k.split('|')
    for (let i = 0; i < n; i++) out.set(s, [...(out.get(s) ?? []), e])
  }
  const result = []
  for (const start of [...out.keys()]) {
    while (out.get(start)?.length) {
      const ring = [start]
      let cur = start
      for (let guard = 0; guard < 1e6; guard++) {
        const next = out.get(cur).pop()
        if (!out.get(cur).length) out.delete(cur)
        ring.push(next)
        cur = next
        if (cur === start) break
        if (!out.get(cur)) throw new Error('dissolve: open chain')
      }
      result.push(ring.map((s) => pt.get(s)))
    }
  }
  // Drop collinear vertices, round, and order: outer rings (clockwise in Esri
  // terms, negative signed area here) largest first, then holes.
  const tidy = (r) => {
    const open = r.slice(0, -1)
    const kept = open.filter((p, i) => {
      const a = open[(i - 1 + open.length) % open.length], b = open[(i + 1) % open.length]
      return Math.abs((p[0] - a[0]) * (b[1] - a[1]) - (p[1] - a[1]) * (b[0] - a[0])) > 1e-13
    })
    const rounded = kept.map(([x, y]) => [+x.toFixed(6), +y.toFixed(6)])
    return [...rounded, rounded[0]]
  }
  const all = result.map(tidy).filter((r) => r.length >= 4)
  const outers = all.filter((r) => signedArea(r) < 0).sort((a, b) => signedArea(a) - signedArea(b))
  const holes = all.filter((r) => signedArea(r) > 0).sort((a, b) => signedArea(b) - signedArea(a))
  return { outers, holes }
}

// ── Statistics ─────────────────────────────────────────────────────────────

const round2 = (n) => Math.round(n * 100) / 100
function quantile(sorted, q) {
  const pos = (sorted.length - 1) * q
  const lo = Math.floor(pos)
  const hi = Math.ceil(pos)
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (pos - lo)
}
const isLot = (use) => /^(SINGLE FAMILY|VACANT|AG Classification .*)$/.test(use ?? '')
const yearOf = (a) => {
  const y = Number.parseInt(a.YRBLT, 10)
  return y > 1800 ? y : null
}
const normBook = (s) => String(s ?? '').trim().replace(/^0+(?=\d)/, '')

// ── Build ──────────────────────────────────────────────────────────────────

const asOf = new Date().toISOString().slice(0, 10)
const platRows = await query(PLATS, { where: '1=1', outFields: 'SUBNAME,BOOK,PAGE', returnGeometry: 'false', orderByFields: 'FID' })
const platBook = new Map()
for (const { attributes: a } of platRows) if (!platBook.has(a.SUBNAME)) platBook.set(a.SUBNAME, { book: normBook(a.BOOK), page: normBook(a.PAGE) })

const result = {}
const summary = []
const geometryFiles = [] // [slug, contents], written only after every community has built
for (const c of COMMUNITIES) {
  // Parcel names are plat names cut to 40 characters.
  const where = c.platPrefix
    ? `SUBDIV_NAME LIKE '${c.platPrefix}%'`
    : [`SUBDIV_NAME IN (${sqlList(c.plats.map((p) => p.slice(0, 40)))})`, c.unrecorded && `(${c.unrecorded.where})`].filter(Boolean).join(' OR ')
  const raw = await query(PARCELS, { where, outFields: FIELDS, returnGeometry: 'true' })
  // The layer holds one feature per polygon part, each with its own ACRES:
  // merge the parts of a parcel and add up their acreage.
  const byId = new Map()
  for (const f of raw) {
    const id = f.attributes.PARCEL_NUMBER
    if (!id || !f.geometry) continue
    const p = byId.get(id)
    if (p) {
      p.rings.push(...f.geometry.rings)
      p.acres += Number(f.attributes.ACRES) || 0
    } else byId.set(id, { attributes: f.attributes, rings: [...f.geometry.rings], acres: Number(f.attributes.ACRES) || 0 })
  }
  let parcels = [...byId.values()]
  if (!parcels.length) throw new Error(`${c.slug}: no parcels`)

  if (c.unrecorded) {
    const legal = (p) => [p.attributes.LEGAL1, p.attributes.LEGAL2, p.attributes.LEGAL3].filter(Boolean).join(' ').replace(/\s+/g, ' ')
    const excluded = parcels.filter((p) => !p.attributes.SUBDIV_NAME && c.unrecorded.outside.test(legal(p)))
    parcels = parcels.filter((p) => !excluded.includes(p))
    if (excluded.length) console.log(`${c.slug}: left out ${excluded.map((p) => p.attributes.PARCEL_NUMBER).join(', ')} (legal description places it outside the subdivision)`)
    const odd = parcels.filter((p) => !p.attributes.SUBDIV_NAME && !c.unrecorded.member.test(legal(p)))
    if (odd.length) throw new Error(`${c.slug}: parcels outside the unrecorded subdivision: ${odd.map((p) => p.attributes.PARCEL_NUMBER).join(', ')}`)
  }

  const platNames = c.plats ?? [...new Set(parcels.map((p) => p.attributes.SUBDIV_NAME))].sort()
  const plats = platNames.map((name) => {
    const full = platBook.has(name) ? name : [...platBook.keys()].find((k) => k.slice(0, 40) === name) ?? name
    return { name: full, ...(platBook.get(full) ?? { book: '', page: '' }) }
  })
  if (c.unrecorded) plats.push({ name: c.unrecorded.name, book: '', page: '' })
  if (!c.platPrefix) for (const p of c.plats) if (!parcels.some((x) => x.attributes.SUBDIV_NAME === p.slice(0, 40))) throw new Error(`${c.slug}: plat ${p} has no parcels`)

  // A vacant parcel drawn in several pieces is a tract (Old Palm has one of 28
  // acres in four pieces), not a homesite; nor is a parcel in NOT_HOMESITES.
  const lots = parcels.filter(
    (p) =>
      isLot(p.attributes.PROPERTY_USE) &&
      !NOT_HOMESITES.has(p.attributes.PARCEL_NUMBER) &&
      !(p.attributes.PROPERTY_USE === 'VACANT' && p.rings.filter((r) => signedArea(r) < 0).length > 1),
  )
  const homes = lots.filter((p) => yearOf(p.attributes))
  const vacant = lots.filter((p) => !yearOf(p.attributes))
  const acres = lots.map((p) => p.acres).filter((n) => n > 0).sort((a, b) => a - b)
  const years = homes.map((p) => yearOf(p.attributes)).sort((a, b) => a - b)

  // Jurisdiction from the municipal boundary layer, by lot centroid.
  const pts = lots.map((p) => centroid(p.rings))
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1])
  const cities = await query(CITIES, {
    where: '1=1',
    outFields: 'MUNINAME',
    returnGeometry: 'true',
    geometry: `${Math.min(...xs)},${Math.min(...ys)},${Math.max(...xs)},${Math.max(...ys)}`,
    geometryType: 'esriGeometryEnvelope',
    inSR: '4326',
    spatialRel: 'esriSpatialRelIntersects',
    orderByFields: 'FID',
  })
  const counts = {}
  for (const p of pts) {
    const hit = cities.find((m) => inside(p, m.geometry.rings))
    const name = hit ? JURISDICTION[hit.attributes.MUNINAME] ?? title(hit.attributes.MUNINAME) : UNINCORPORATED
    counts[name] = (counts[name] ?? 0) + 1
  }
  const ranked = Object.entries(counts).sort((a, b) => b[1] - a[1])

  result[c.slug] = {
    plats,
    parcels: parcels.length,
    homes: homes.length,
    vacant: vacant.length,
    acres: {
      min: round2(acres[0]),
      p25: round2(quantile(acres, 0.25)),
      median: round2(quantile(acres, 0.5)),
      p75: round2(quantile(acres, 0.75)),
      max: round2(acres.at(-1)),
    },
    yearBuilt: { min: years[0], max: years.at(-1) },
    jurisdiction: ranked[0][0],
    jurisdictionLots: counts,
    asOf,
    parcelIds: parcels.map((p) => p.attributes.PARCEL_NUMBER).sort(),
  }

  // Boundary geometry (batch-1 only).
  let geo = ''
  if (c.geometry) {
    // Platted communities: the plat outlines. The unrecorded one: its parcels
    // (the plat and parcel layers are drawn separately and do not share vertices).
    let ringSets
    if (c.unrecorded) ringSets = parcels.map((p) => p.rings)
    else {
      const platFeatures = await query(PLATS, { where: `SUBNAME IN (${sqlList(c.plats)})`, outFields: 'SUBNAME', returnGeometry: 'true', orderByFields: 'FID' })
      for (const p of c.plats) if (!platFeatures.some((f) => f.attributes.SUBNAME === p)) throw new Error(`${c.slug}: plat outline ${p} missing`)
      ringSets = platFeatures.map((f) => f.geometry.rings)
    }
    const { outers, holes } = dissolve(ringSets)
    const lat = ys[0]
    const boundary = [...outers, ...holes].map((r) => r.map(([x, y]) => [x, y]))
    const single = outers.length === 1
    const file = [
      `// Generated by scripts/build-estates-data.mjs on ${asOf}. Do not edit.`,
      `// ${c.slug}: dissolved outline of ${plats.map((p) => p.name + (p.book ? ` (PB ${p.book}/${p.page})` : '')).join(', ')}.`,
      `// Rings are [lng, lat]; outer rings first, then holes. A point is inside when it`,
      `// falls inside an odd number of rings.${single ? '' : ' The plats dissolve to more than one polygon, so there is no _OUTER.'}`,
      '',
      `export const ${c.name}_BOUNDARY: [number, number][][] = ${JSON.stringify(boundary)}`,
      single ? `\nexport const ${c.name}_OUTER: [number, number][] = ${c.name}_BOUNDARY[0]` : '',
      '',
    ].join('\n')
    geometryFiles.push([c.slug, file])
    const bx = outers.flat().map((p) => p[0]), by = outers.flat().map((p) => p[1])
    geo = `${outers.length} outer ring(s) [${outers.map((r) => acresOf(r, lat).toFixed(1) + ' ac').join(', ')}], ${holes.length} hole(s) [${holes.map((r) => acresOf(r, lat).toFixed(2) + ' ac').join(', ')}]; bbox ${Math.min(...bx)},${Math.min(...by)},${Math.max(...bx)},${Math.max(...by)}`
  }

  const d = result[c.slug]
  summary.push(
    `${c.slug}: ${d.parcels} parcels, ${d.homes} homes, ${d.vacant} vacant lots; lot acres min ${d.acres.min} / p25 ${d.acres.p25} / median ${d.acres.median} / p75 ${d.acres.p75} / max ${d.acres.max}; built ${d.yearBuilt.min}-${d.yearBuilt.max}; jurisdiction ${ranked.map(([k, v]) => `${k} ${v}`).join(', ')}${geo ? `\n    geometry: ${geo}` : ''}`,
  )
}

// Every query has succeeded: write the outputs together, each to a temporary
// file first and then renamed over the old one, so a failed run leaves the
// previous geometry and JSON untouched and in step.
const outputs = [
  ...geometryFiles.map(([slug, text]) => [new URL(`../src/lib/estates/geometry/${slug}.ts`, import.meta.url), text]),
  [new URL('../src/lib/estates/estatesData.generated.json', import.meta.url), JSON.stringify(result, null, 1) + '\n'],
]
mkdirSync(new URL('../src/lib/estates/geometry/', import.meta.url), { recursive: true })
for (const [url, text] of outputs) writeFileSync(new URL(`${url.href}.tmp`), text)
for (const [url] of outputs) renameSync(new URL(`${url.href}.tmp`), url)
console.log(`County records as of ${asOf}`)
for (const s of summary) console.log(s)
