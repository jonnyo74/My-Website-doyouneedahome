// Builds the neighborhood data and the map for /communities/ibis. No count, lot
// figure, setting or distance is typed in: everything comes from Palm Beach
// County GIS, the Property Appraiser and OpenStreetMap on the day it runs.
//
//   node scripts/build-ibis-data.mjs          county data fresh, saved OSM snapshot
//   node scripts/build-ibis-data.mjs --osm    refresh the OSM snapshot too
//
// Writes:
//   src/lib/ibisData.generated.json                  one record per neighborhood
//   public/images/ibis/ibis-neighborhood-map.svg     the map
//
// HOW THE 33 NEIGHBORHOODS ARE DEFINED
//   By county plat ("IBIS GOLF & COUNTRY CLUB PL 21") and, for the one plat that
//   holds three neighborhoods (PL 2, the Egrets), by street. Each plat was tied
//   to its neighborhood name three ways on 2026-12-04: the homeowners
//   association that owns the plat's common tracts on the county roll, the name
//   agents give listings on that plat in the MLS, and the club's 2025 community
//   map. Plat 23 (Ibis Reserve, an apartment parcel) is not a club neighborhood.
//
// LOT SETTINGS (measured from the lot line, not surveyed views)
//   lake      a lot line within 20 m of a county water polygon, no road between
//   golf      within 45 m of an OpenStreetMap tee, fairway or green, no road between
//   preserve  within 30 m of a City of West Palm Beach parcel of five acres or
//             more (the Grassy Waters side), no road between
//   None of these says what can be seen from a window.
//
// ROAD DISTANCES
//   Shortest path along county road centerlines inside the gates, from the road
//   point nearest each lot. The figure is the median across the neighborhood's
//   lots. Reference points: Ibis Boulevard beside the club's 14-acre parcel, and
//   the two gates mapped in OpenStreetMap. It says nothing about cart paths.
//
// HOME SIZE AND AGE
//   Property Appraiser detail pages for up to SAMPLE homes per neighborhood,
//   spaced evenly through the parcel list. A sample, labelled as one on the page.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const GIS = 'https://gis.pbcgov.org/arcgis/rest/services'
const PARCELS = `${GIS}/Parcels/PARCEL_INFO/MapServer/4`
const WATER = `${GIS}/ENG/WATER/MapServer/34`
const CENTERLINE = `${GIS}/ENG/CENTERLINE/MapServer/0`
const OVERPASS = ['https://overpass-api.de/api/interpreter', 'https://overpass.private.coffee/api/interpreter']
const PAO = 'https://pbcpao.gov/Property/Details?parcelId='
const SAMPLE = 6

const W = -80.2165
const E = -80.1955
const S = 26.7645
const N = 26.8135
const envelope = { geometry: `${W},${S},${E},${N}`, geometryType: 'esriGeometryEnvelope', inSR: '4326', spatialRel: 'esriSpatialRelIntersects' }

const PL = (n) => `IBIS GOLF & COUNTRY CLUB PL ${n}`
// id, name as the club's map prints it, county plats, county STREET_NAME filter (only where a plat is shared).
const HOODS = [
  ['bay-pointe', 'Bay Pointe', [PL(31)]],
  ['bent-creek', 'Bent Creek', [PL(30)]],
  ['blue-heron-bay', 'Blue Heron Bay', [PL(21)]],
  ['cascaya', 'Cascaya', [PL(17)]],
  ['cranes-pointe', 'Crane’s Pointe', [PL(26), 'IBIS MINOR SUBDIVISION PLAT']],
  ['eagles-isle', 'Eagle’s Isle', [PL(13), 'IBIS MINOR SUB PL LTS 8 THRU 11 OF IBIS']],
  ['egret-lakes', 'Egret Lakes', [PL(2)], ['EGRET LAKES']],
  ['egret-meadows', 'Egret Meadows', [PL(2)], ['EGRET MEADOW']],
  ['egret-pointe', 'Egret Pointe', [PL(2)], ['EGRET POINT']],
  ['falcon-green', 'Falcon Green', [PL(15)]],
  ['hawks-landing', 'Hawk’s Landing', [PL(19)]],
  ['heritage-club', 'Heritage Club', [PL(10)]],
  ['herongate', 'Herongate', [PL(4)]],
  ['ibis-isle', 'Ibis Isle', [PL(9)]],
  ['ibis-lakes', 'Ibis Lakes', [PL(6)]],
  ['isla-vista', 'Isla Vista', [PL(29)]],
  ['la-strada', 'La Strada', [PL(34)]],
  ['larkspur-landing', 'Larkspur Landing', [PL(22)]],
  ['legend-club', 'Legend Club', [PL(11)]],
  ['monte-verde', 'Monte Verde', [PL(20)]],
  ['orchid-hammock', 'Orchid Hammock', ['ORCHID HAMMOCK AT IBIS GOLF & COUNTRY CL']],
  ['orchid-reserve', 'Orchid Reserve', ['ORCHID RESERVE CONDOMINIUM']],
  ['osprey-creek', 'Osprey Creek', [PL(5)]],
  ['quail-meadow', 'Quail Meadow', [PL(3)]],
  ['sand-cay', 'Sand Cay', [PL(25)]],
  ['sandhill-trace', 'Sandhill Trace', [PL(16), PL('16A')]],
  ['sandpiper-cove', 'Sandpiper Cove', [PL(12), PL('12A')]],
  ['terra-lago', 'Terra Lago', [PL(28)]],
  ['the-grande', 'The Grande', [PL(18)]],
  ['the-preserve', 'The Preserve', [PL(7)]],
  ['the-woodlands', 'The Woodlands', [PL(33)]],
  ['tradition-cove', 'Tradition Cove', [PL(27)]],
  ['villagio', 'Villagio', [PL(24)]],
]
const COURSES = ['Legend', 'Heritage', 'Tradition']
// Roads outside the gates, never part of a route.
const PUBLIC_ROADS = /NORTHLAKE|STATE ROAD 7|IBIS RESERVE| (AVE|ST|LN|PL|CT|RD) N$|ARBOR CREST|LYNWOOD|MEMORIAL PARK|OLDHAM|ORANGE BLVD|ROCKLEDGE|TANGERINE|MAYWOOD/

const retry = async (fn, tries = 4) => {
  for (let i = 1; ; i++) {
    try { return await fn() } catch (e) { if (i === tries) throw e }
    await new Promise((r) => setTimeout(r, i * 5000))
  }
}

async function query(base, params) {
  const all = []
  for (let offset = 0; ; ) {
    const body = new URLSearchParams({ f: 'json', outSR: '4326', geometryPrecision: '6', resultOffset: String(offset), resultRecordCount: '1000', orderByFields: 'OBJECTID', ...params })
    const json = await retry(async () => {
      const res = await fetch(`${base}/query`, { method: 'POST', body })
      if (!res.ok) throw new Error(`${res.status} ${base}`)
      return res.json()
    })
    if (json.error) throw new Error(`${base}: ${JSON.stringify(json.error)}`)
    all.push(...json.features)
    // The server can cut a page short of the count asked for; only this flag says it is done.
    if (!json.features.length || (json.features.length < 1000 && !json.exceededTransferLimit)) break
    offset += json.features.length
  }
  return all
}

const SNAPSHOT = new URL('./data/ibis-osm.json', import.meta.url)
async function openStreetMap() {
  if (!process.argv.includes('--osm')) return JSON.parse(readFileSync(SNAPSHOT, 'utf8')).elements
  const bb = `${S},${W},${N},${E}`
  const q = `[out:json][timeout:90];(nwr["golf"](${bb});node["barrier"~"gate|lift_gate"](${bb}););out geom tags;`
  for (const host of OVERPASS) {
    const res = await fetch(host, { method: 'POST', headers: { 'User-Agent': 'map-build-script/1.0', 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'data=' + encodeURIComponent(q) }).catch(() => null)
    if (!res?.ok) continue
    const { elements } = await res.json()
    writeFileSync(SNAPSHOT, JSON.stringify({ retrieved: new Date().toISOString().slice(0, 10), attribution: 'Map data (c) OpenStreetMap contributors, ODbL', elements }))
    return elements
  }
  throw new Error('No Overpass server answered')
}

const FIELDS = 'PARCEL_NUMBER,ACRES,OWNER_NAME1,STREET_NUMBER,STREET_NAME,STREET_SUFFIX_ABBR,POST_DIR,MUNICIPALITY,SUBDIV_NAME,PROPERTY_USE'
const [allParcels, water, roads, osm] = await Promise.all([
  query(PARCELS, { ...envelope, where: '1=1', outFields: FIELDS, returnGeometry: 'true' }),
  query(WATER, { ...envelope, where: '1=1', outFields: 'OBJECTID,TYPE', returnGeometry: 'true' }),
  query(CENTERLINE, { ...envelope, where: '1=1', outFields: 'STREET', returnGeometry: 'true' }),
  openStreetMap(),
])

// ── Geometry helpers (metres on a local flat grid) ───────────────────────

const M_LAT = 111_320
const M_LNG = M_LAT * Math.cos((((S + N) / 2) * Math.PI) / 180)
const m = ([lng, lat]) => [(lng - W) * M_LNG, (lat - S) * M_LAT]
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1])
const mean = (pts) => pts.reduce((s, p) => [s[0] + p[0] / pts.length, s[1] + p[1] / pts.length], [0, 0])
const segs = (line) => line.slice(1).map((p, i) => [line[i], p])
const project = (p, [a, b]) => {
  const dx = b[0] - a[0]
  const dy = b[1] - a[1]
  const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1)))
  return [a[0] + t * dx, a[1] + t * dy]
}
const crosses = ([a, b], [c, d]) => {
  const o = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]))
  return o(a, b, c) !== o(a, b, d) && o(c, d, a) !== o(c, d, b)
}
const densify = (ring, step = 4) => segs(ring).flatMap(([a, b]) => {
  const n = Math.max(1, Math.ceil(dist(a, b) / step))
  return Array.from({ length: n }, (_, i) => [a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n])
})
function closest(points, segments, within) {
  let best = [Infinity]
  for (const p of points) for (const s of segments) {
    if (Math.min(s[0][0], s[1][0]) - p[0] > within || p[0] - Math.max(s[0][0], s[1][0]) > within) continue
    if (Math.min(s[0][1], s[1][1]) - p[1] > within || p[1] - Math.max(s[0][1], s[1][1]) > within) continue
    const q = project(p, s)
    const d = dist(p, q)
    if (d < best[0]) best = [d, p, q]
  }
  return best
}
function simplify(pts, tolerance = 1.5) {
  if (pts.length < 3) return pts
  const closed = dist(pts[0], pts[pts.length - 1]) < 0.5
  if (closed && pts.length > 4) {
    const half = pts.length >> 1
    return [...simplify(pts.slice(0, half + 1), tolerance), ...simplify(pts.slice(half), tolerance).slice(1)]
  }
  let at = 0
  let worst = 0
  for (let i = 1; i < pts.length - 1; i++) {
    const d = dist(pts[i], project(pts[i], [pts[0], pts[pts.length - 1]]))
    if (d > worst) { worst = d; at = i }
  }
  if (worst <= tolerance) return [pts[0], pts[pts.length - 1]]
  return [...simplify(pts.slice(0, at + 1), tolerance), ...simplify(pts.slice(at), tolerance).slice(1)]
}

// ── Parcels ──────────────────────────────────────────────────────────────

const isHome = (a) => /^(SINGLE FAMILY|TOWNHOUSE|CONDOMINIUM|VACANT)$/.test(a.PROPERTY_USE ?? '')
const ibis = allParcels.filter((f) => /^(IBIS GOLF & COUNTRY CLUB|IBIS MINOR|ORCHID (HAMMOCK AT IBIS|RESERVE CONDOMINIUM))/.test(f.attributes.SUBDIV_NAME ?? '') && f.attributes.MUNICIPALITY === 'WEST PALM BEACH')
const homes = ibis.filter((f) => isHome(f.attributes) && f.attributes.STREET_NAME)
const hoodOf = (a) => HOODS.find(([, , plats, streets]) => plats.includes(a.SUBDIV_NAME) && (!streets || streets.includes(a.STREET_NAME)))
const orphans = homes.filter((f) => !hoodOf(f.attributes))
if (orphans.length) throw new Error(`Ibis homes on a plat or street with no neighborhood: ${[...new Set(orphans.map((f) => `${f.attributes.SUBDIV_NAME} / ${f.attributes.STREET_NAME}`))].join('; ')}`)

const waterSegs = water.flatMap((f) => f.geometry.rings.flatMap((r) => segs(r.map(m))))
const cityLand = allParcels.filter((f) => /^WEST PALM BEACH CITY OF/.test(f.attributes.OWNER_NAME1 ?? '') && Number(f.attributes.ACRES) >= 5)
const preserveSegs = cityLand.flatMap((f) => f.geometry.rings.flatMap((r) => segs(r.map(m))))
const roadSegs = roads.flatMap((f) => f.geometry.paths.flatMap((p) => segs(p.map(m))))

// Golf: each hole line is named "Legend 7"; every tee, fairway and green goes to the nearest hole line.
const way = (x) => (x.geometry ? x.geometry.map((g) => m([g.lon, g.lat])) : [])
const holes = osm
  .filter((x) => x.tags.golf === 'hole' && COURSES.includes((x.tags.name ?? '').split(' ')[0]))
  .map((x) => ({ course: x.tags.name.split(' ')[0], n: Number(x.tags.ref), line: way(x) }))
for (const c of COURSES) if (holes.filter((h) => h.course === c).length !== 18) throw new Error(`Expected 18 ${c} holes in OpenStreetMap, found ${holes.filter((h) => h.course === c).length}`)
const holeSegs = holes.map((h) => segs(h.line))
const turf = osm.filter((x) => /^(tee|fairway|green)$/.test(x.tags.golf ?? '') && x.type === 'way' && x.geometry).map((x) => {
  const ring = way(x)
  const c = mean(ring)
  let hole = null
  let best = 150
  holes.forEach((h, i) => {
    const d = closest([c], holeSegs[i], 400)[0]
    if (d < best) { best = d; hole = h }
  })
  return hole && { hole, kind: x.tags.golf, ring, segments: segs(ring) }
}).filter(Boolean)

function settings(f) {
  const edge = densify(f.geometry.rings[0].map(m))
  const clear = ([d, from, to], within) => d <= within && !roadSegs.some((s) => crosses([from, to], s))
  const golf = new Set()
  for (const t of turf) {
    const hit = closest(edge, t.segments, 45)
    if (clear(hit, 45)) golf.add(t.hole.course)
  }
  return { lake: clear(closest(edge, waterSegs, 20), 20), preserve: clear(closest(edge, preserveSegs, 30), 30), golf: [...golf] }
}

// ── Road graph and distances ─────────────────────────────────────────────

const inside = roads.filter((f) => f.attributes.STREET && !PUBLIC_ROADS.test(f.attributes.STREET.toUpperCase()))
const lines = inside.flatMap((f) => f.geometry.paths.map((p) => ({ street: f.attributes.STREET, pts: p.map(m) })))
for (const l of lines) for (const end of [l.pts[0], l.pts[l.pts.length - 1]]) for (const other of lines) {
  if (other === l) continue
  for (let i = 1; i < other.pts.length; i++) {
    const q = project(end, [other.pts[i - 1], other.pts[i]])
    if (dist(q, end) < 4 && dist(q, other.pts[i - 1]) > 4 && dist(q, other.pts[i]) > 4) { other.pts.splice(i, 0, end); break }
  }
}
const nodes = []
const grid = new Map()
const cell = (p) => `${Math.round(p[0] / 8)},${Math.round(p[1] / 8)}`
const nodeAt = (p) => {
  const [cx, cy] = cell(p).split(',').map(Number)
  for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) for (const i of grid.get(`${cx + dx},${cy + dy}`) ?? []) if (dist(nodes[i].p, p) < 4) return i
  const i = nodes.push({ p, to: new Map(), streets: new Set() }) - 1
  grid.set(cell(p), [...(grid.get(cell(p)) ?? []), i])
  return i
}
for (const l of lines) {
  let prev = null
  for (const p of l.pts) {
    const i = nodeAt(p)
    nodes[i].streets.add(l.street)
    if (prev !== null && prev !== i) { const d = dist(nodes[i].p, nodes[prev].p); nodes[i].to.set(prev, d); nodes[prev].to.set(i, d) }
    prev = i
  }
}
function distancesFrom(start) {
  const d = new Array(nodes.length).fill(Infinity)
  const todo = new Set(nodes.keys())
  d[start] = 0
  while (todo.size) {
    let u = null
    for (const i of todo) if (u === null || d[i] < d[u]) u = i
    if (d[u] === Infinity) break
    todo.delete(u)
    for (const [v, w] of nodes[u].to) if (d[u] + w < d[v]) d[v] = d[u] + w
  }
  return d
}
const nearestNode = (p, test = () => true) => nodes.reduce((best, n, i) => (test(n) && (best < 0 || dist(n.p, p) < dist(nodes[best].p, p)) ? i : best), -1)

const gatePoints = osm.filter((x) => x.type === 'node' && x.tags.barrier).map((x) => m([x.lon, x.lat]))
function gateNear(lat, lng, what) {
  const want = m([lng, lat])
  const near = gatePoints.filter((p) => dist(p, want) < 80)
  if (!near.length) throw new Error(`No OpenStreetMap gate near the ${what}`)
  const p = mean(near)
  const i = nearestNode(p)
  if (dist(nodes[i].p, p) > 60) throw new Error(`The ${what} is not on an internal road`)
  return { p, node: i, street: [...nodes[i].streets][0] }
}
const mainGate = gateNear(26.8093, -80.2066, 'main gate')
const eastGate = gateNear(26.801, -80.1985, 'east gate')
// The club's address is 8225 Ibis Boulevard. The county's largest club-owned parcel on Ibis Boulevard holds it.
const clubParcel = ibis.filter((f) => f.attributes.STREET_NAME === 'IBIS' && /^CLUB AT IBIS/.test(f.attributes.OWNER_NAME1 ?? '') && Number(f.attributes.ACRES) > 10).sort((a, b) => b.attributes.ACRES - a.attributes.ACRES)[0]
if (!clubParcel) throw new Error('Club parcel on Ibis Boulevard not found')
const clubhouse = mean(clubParcel.geometry.rings[0].map(m))
const clubNode = nearestNode(clubhouse, (n) => n.streets.has('Ibis Blvd'))
const from = { clubhouse: distancesFrom(clubNode), mainGate: distancesFrom(mainGate.node), eastGate: distancesFrom(eastGate.node) }
const miles = (metres) => +(metres / 1609.344).toFixed(1)
const median = (values) => { const s = [...values].sort((a, b) => a - b); return s[s.length >> 1] }
const range = (values) => (values.length ? [Math.min(...values), Math.max(...values)] : null)

// ── Property Appraiser sample ────────────────────────────────────────────

async function appraiser(pcn) {
  const html = await retry(async () => (await fetch(PAO + pcn, { headers: { 'User-Agent': 'map-build-script/1.0' } })).text())
  const text = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, '\n').replace(/\n\s*\n+/g, '\n').replace(/^\s+/gm, '')
  const get = (label) => (text.match(new RegExp(label + '\\n([^\\n]+)')) ?? [])[1]?.trim()
  return { area: Number((get('Area Under Air') ?? '').replace(/,/g, '')) || null, year: Number(get('Year Built')) || null }
}

const SUFFIX = { DR: 'Drive', LN: 'Lane', WAY: 'Way', PL: 'Place', TER: 'Terrace', CT: 'Court', BLVD: 'Boulevard', TRCE: 'Trace', RUN: 'Run', CIR: 'Circle', RD: 'Road', TRL: 'Trail', PT: 'Point', CV: 'Cove', PATH: 'Path', PKWY: 'Parkway', AVE: 'Avenue', ST: 'Street' }
const DIR = { N: 'North', S: 'South', E: 'East', W: 'West' }
const titleCase = (t) => t.toLowerCase().split(' ').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
// The county's own street name, suffix and direction for the parcel, spelled out.
function streetName(a) {
  const suffix = (a.STREET_SUFFIX_ABBR ?? '').trim().toUpperCase()
  const dir = (a.POST_DIR ?? '').trim().toUpperCase()
  return [titleCase(a.STREET_NAME.trim()), SUFFIX[suffix] ?? titleCase(suffix), DIR[dir]].filter(Boolean).join(' ')
}

// ── Neighborhood records ─────────────────────────────────────────────────

const out = []
const lotShapes = []
for (const [id, name, , ] of HOODS) {
  const rows = homes.filter((f) => hoodOf(f.attributes)[0] === id).sort((a, b) => String(a.attributes.STREET_NAME).localeCompare(b.attributes.STREET_NAME) || a.attributes.STREET_NUMBER - b.attributes.STREET_NUMBER)
  if (!rows.length) throw new Error(`No parcels for ${id}`)
  const countUse = (u) => rows.filter((f) => f.attributes.PROPERTY_USE === u).length
  const condo = countUse('CONDOMINIUM') === rows.length
  const set = condo ? null : rows.map(settings)
  const picks = Array.from({ length: Math.min(SAMPLE, rows.length) }, (_, i) => rows[Math.floor(((i + 0.5) * rows.length) / Math.min(SAMPLE, rows.length))]).filter((f) => f.attributes.PROPERTY_USE !== 'VACANT')
  const sample = []
  for (const f of picks) {
    sample.push(await appraiser(f.attributes.PARCEL_NUMBER))
    await new Promise((r) => setTimeout(r, 350))
  }
  const sized = sample.filter((s) => s.area)
  const acres = condo ? [] : rows.map((f) => Number(f.attributes.ACRES)).filter(Boolean)
  const centers = rows.map((f) => mean(f.geometry.rings[0].map(m)))
  const lotNodes = centers.map((c) => nearestNode(c))
  const med = (table) => { const v = lotNodes.map((i) => table[i]).filter(Number.isFinite); if (v.length < lotNodes.length * 0.8) throw new Error(`No road path for ${id}`); return miles(median(v)) }
  const byCourse = Object.fromEntries(COURSES.map((c) => [c, (set ?? []).filter((s) => s.golf.includes(c)).length]))
  const position = mean(centers)
  const type = condo ? 'condo' : countUse('TOWNHOUSE') > rows.length / 2 ? 'townhouse' : median(acres) >= 0.33 ? 'estate' : 'single'
  out.push({
    id,
    name,
    type,
    homes: rows.length,
    uses: { single: countUse('SINGLE FAMILY'), townhouse: countUse('TOWNHOUSE'), condo: countUse('CONDOMINIUM'), vacant: countUse('VACANT') },
    streets: [...new Set(rows.map((f) => streetName(f.attributes)))].sort(),
    plats: [...new Set(rows.map((f) => f.attributes.SUBDIV_NAME))].sort(),
    lotAcres: condo ? null : { median: +median(acres).toFixed(2), min: +Math.min(...acres).toFixed(2), max: +Math.max(...acres).toFixed(2) },
    settings: set && { lake: set.filter((s) => s.lake).length, golf: set.filter((s) => s.golf.length).length, preserve: set.filter((s) => s.preserve).length, courses: Object.entries(byCourse).filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1]).map(([course, lots]) => ({ course, lots })) },
    sample: { homes: sized.length, area: range(sized.map((s) => s.area)), year: range(sample.map((s) => s.year).filter(Boolean)) },
    miles: { clubhouse: med(from.clubhouse), mainGate: med(from.mainGate), eastGate: med(from.eastGate) },
    position,
  })
  const seen = new Set()
  for (const f of rows) {
    const ring = simplify(f.geometry.rings[0].map(m), 1.2)
    const k = ring.map((p) => p.map(Math.round).join()).join(' ')
    if (!seen.has(k)) { seen.add(k); lotShapes.push({ type, ring }) }
  }
  console.log(id, type, rows.length, JSON.stringify(out.at(-1).miles), JSON.stringify(out.at(-1).settings), JSON.stringify(out.at(-1).sample), JSON.stringify(out.at(-1).lotAcres))
}

// ── The map ──────────────────────────────────────────────────────────────

const SCALE = 0.5 // SVG units per metre
const WIDTH = Math.round((E - W) * M_LNG * SCALE)
const HEIGHT = Math.round((N - S) * M_LAT * SCALE)
const px = ([x, y]) => [+(x * SCALE).toFixed(1), +(HEIGHT - y * SCALE).toFixed(1)]
const pathOf = (ring, close = true) => 'M' + ring.map((p) => px(p).join(' ')).join('L') + (close ? 'Z' : '')
const FILL = { single: '#c9a227', estate: '#8a5a00', townhouse: '#2f6f8f', condo: '#7a3b69' }
const COURSE_COLOR = { Legend: '#1f7a3a', Heritage: '#5b8c1a', Tradition: '#0f6e63' }
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const label = (p, text, size = 22, extra = '') => { const [x, y] = px(p); return `<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" ${extra}>${esc(text)}</text>` }
const courseAt = (c) => mean(holes.filter((h) => h.course === c).map((h) => mean(h.line)))
const northlake = roads.filter((f) => /^Northlake/i.test(f.attributes.STREET ?? '')).flatMap((f) => f.geometry.paths.map((p) => p.map(m)))
const sr7 = roads.filter((f) => /State Road 7/i.test(f.attributes.STREET ?? '')).flatMap((f) => f.geometry.paths.map((p) => p.map(m)))
const spine = lines.filter((l) => /^(Ibis Blvd|Sandhill Way)/.test(l.street))
const svg = [
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" font-family="Georgia, 'Times New Roman', serif" role="img" aria-labelledby="t d">`,
  `<title id="t">Map of The Club at Ibis: 33 neighborhoods and three golf courses</title>`,
  `<desc id="d">Recorded lots in each of the 33 neighborhoods, shaded by home type and numbered, with the Legend, Heritage and Tradition courses, lakes, the two gates, Northlake Boulevard, State Road 7 and City of West Palm Beach preserve land.</desc>`,
  `<rect width="${WIDTH}" height="${HEIGHT}" fill="#f6f4ee"/>`,
  `<g fill="#dfe9d6">${cityLand.flatMap((f) => f.geometry.rings.map((r) => `<path d="${pathOf(simplify(r.map(m), 4))}"/>`)).join('')}</g>`,
  `<g fill="#a9cfe6">${water.flatMap((f) => f.geometry.rings.map((r) => `<path d="${pathOf(simplify(r.map(m), 2.5))}"/>`)).join('')}</g>`,
  ...COURSES.map((c) => `<g fill="${COURSE_COLOR[c]}" fill-opacity=".55">${turf.filter((t) => t.hole.course === c).map((t) => `<path d="${pathOf(simplify(t.ring, 2))}"/>`).join('')}</g>`),
  `<g fill="none" stroke="#b9b3a4" stroke-width="3">${lines.map((l) => `<path d="${pathOf(simplify(l.pts, 2), false)}"/>`).join('')}</g>`,
  `<g fill="none" stroke="#1b2a41" stroke-width="5">${spine.map((l) => `<path d="${pathOf(simplify(l.pts, 2), false)}"/>`).join('')}</g>`,
  `<g fill="none" stroke="#6b7280" stroke-width="9">${[...northlake, ...sr7].map((p) => `<path d="${pathOf(simplify(p, 3), false)}"/>`).join('')}</g>`,
  ...Object.keys(FILL).map((t) => `<g fill="${FILL[t]}" stroke="#fff" stroke-width=".6">${lotShapes.filter((l) => l.type === t).map((l) => `<path d="${pathOf(l.ring)}"/>`).join('')}</g>`),
  `<g fill="#1b2a41" font-style="italic">${COURSES.map((c) => label(courseAt(c), `${c} Course`, 30, `fill="${COURSE_COLOR[c]}" font-weight="bold" stroke="#f6f4ee" stroke-width="5" paint-order="stroke"`)).join('')}</g>`,
  `<g font-family="Arial, Helvetica, sans-serif" fill="#1b2a41" stroke="#f6f4ee" stroke-width="4" paint-order="stroke" font-weight="bold">`,
  label([clubhouse[0], clubhouse[1] - 30], 'Clubhouse', 24),
  label([mainGate.p[0], mainGate.p[1] - 50], 'Main Gate', 22),
  label([eastGate.p[0] - 20, eastGate.p[1] + 40], 'East Gate', 22),
  label([(E - W) * M_LNG * 0.5, (N - S) * M_LAT - 60], 'Northlake Boulevard', 24),
  `</g>`,
  `<g fill="#b91c1c">${[clubhouse].map((p) => { const [x, y] = px(p); return `<rect x="${x - 9}" y="${y - 9}" width="18" height="18"/>` }).join('')}${[mainGate.p, eastGate.p].map((p) => { const [x, y] = px(p); return `<path d="M${x} ${y - 12}L${x + 11} ${y + 9}L${x - 11} ${y + 9}Z"/>` }).join('')}</g>`,
  `<g font-family="Arial, Helvetica, sans-serif" font-weight="bold" font-size="28" text-anchor="middle">${out.map((h, i) => { const [x, y] = px(h.position); return `<circle cx="${x}" cy="${y}" r="25" fill="#1b2a41" stroke="#fff" stroke-width="3"/><text x="${x}" y="${y + 10}" fill="#fff">${i + 1}</text>` }).join('')}</g>`,
  `</svg>`,
].join('\n')
mkdirSync(new URL('../public/images/ibis/', import.meta.url), { recursive: true })
writeFileSync(new URL('../public/images/ibis/ibis-neighborhood-map.svg', import.meta.url), svg)

const retrieved = new Date().toISOString().slice(0, 10)
const pct = (p) => { const [x, y] = px(p); return [+((x / WIDTH) * 100).toFixed(2), +((y / HEIGHT) * 100).toFixed(2)] }
const total = (u) => homes.filter((f) => f.attributes.PROPERTY_USE === u).length
writeFileSync(new URL('../src/lib/ibisData.generated.json', import.meta.url), JSON.stringify({
  retrieved,
  homes: homes.length,
  uses: { single: total('SINGLE FAMILY'), townhouse: total('TOWNHOUSE'), condo: total('CONDOMINIUM'), vacant: total('VACANT') },
  map: { width: WIDTH, height: HEIGHT, colors: FILL, courseColors: COURSE_COLOR, gates: { main: mainGate.street, east: eastGate.street } },
  neighborhoods: out.map((h, i) => ({ ...h, marker: i + 1, position: pct(h.position) })),
}, null, 1) + '\n')
console.log(`${homes.length} homes in ${out.length} neighborhoods; map ${WIDTH}x${HEIGHT}, ${(svg.length / 1024).toFixed(0)} KB; gates on ${mainGate.street} and ${eastGate.street}`)
