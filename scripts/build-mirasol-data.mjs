// Builds the street data and map geometry for /communities/mirasol. Nothing is
// hand-drawn and no count, lot figure or distance is typed in: everything comes
// from Palm Beach County GIS, the Property Appraiser and OpenStreetMap on the
// day the script runs.
//
//   node scripts/build-mirasol-data.mjs          county data fresh, saved OSM snapshot
//   node scripts/build-mirasol-data.mjs --osm    refresh the OSM snapshot too
//
// Writes:
//   src/lib/mirasolStreets.generated.json   one record per street guide entry
//   src/lib/mirasolMap.generated.json       map geometry (loaded with the map only)
//
// HOW THE VILLAGES ARE DEFINED
//   By county street name on parcels in a Mirasol or Villa Vasari plat. The
//   county plats are numbered parcels ("MIRASOL PAR 8"), not marketing names, so
//   a village name is attached to a street in VILLAGES below only where the
//   home count and the MLS name agree. Mirabella, Portofino at Mirasol and the
//   town of Palm Beach's "El Mirasol" are left out.
//
// LOT SETTINGS (measured from the lot line, not surveyed views)
//   lake      a lot line within 20 m (about 65 ft) of a county water polygon, with
//             no road in between. Lake tracts leave a bank between lot and water;
//             on these plats the distances cluster below 18 m with a gap after.
//   golf      within 45 m of an OpenStreetMap tee, fairway or green, with no
//             road centerline in between
//   preserve  within 15 m of land the county codes as park / forest (owned by
//             the Northern Palm Beach County Improvement District)
//   None of these says what can be seen from a window.
//
// ROUTE DISTANCES
//   Shortest path along county road centerlines inside the community, from where
//   the village's street meets its connecting road. Reference points: Mirasol
//   Way beside the clubhouse parcel, and the two gates mapped in OpenStreetMap.
//   Road distance only. It says nothing about sidewalks or cart paths.
//
// HOME SIZE AND AGE
//   Property Appraiser detail pages for up to SAMPLE homes per street, spaced
//   evenly by house number. A sample, labelled as one on the page.
import { readFileSync, writeFileSync } from 'node:fs'

const GIS = 'https://gis.pbcgov.org/arcgis/rest/services'
const PARCELS = `${GIS}/Parcels/PARCEL_INFO/MapServer/4`
const WATER = `${GIS}/ENG/WATER/MapServer/34`
const CENTERLINE = `${GIS}/ENG/CENTERLINE/MapServer/0`
const OVERPASS = 'https://overpass-api.de/api/interpreter'
const PAO = 'https://pbcpao.gov/Property/Details?parcelId='
const SAMPLE = 8

const W = -80.1673
const E = -80.131
const S = 26.8397
const N = 26.866
const envelope = { geometry: `${W},${S},${E},${N}`, geometryType: 'esriGeometryEnvelope', inSR: '4326', spatialRel: 'esriSpatialRelIntersects' }

// id, village name (null when no source names it), county STREET_NAME values.
const VILLAGES = [
  ['via-verde', 'Via Verde', ['VIA VERDE']],
  ['playa-rienta', 'Playa Rienta', ['PLAYA RIENTA']],
  ['porto-vecchio', 'Porto Vecchio', ['PORTO VECCHIO']],
  ['vizcaya-estates', 'Vizcaya Estates', ['VIZCAYA ESTATES', 'VIA EMILIA', 'TRIESTE']],
  ['villa-vizcaya', 'Villa Vizcaya', ['VIZCAYA', 'VIA TOLEDO', 'VIA PLACITA']],
  ['villa-vasari', 'Villa Vasari', ['VILLA VASARI']],
  ['via-capri', 'Capri', ['VIA CAPRI']],
  ['via-palacio', 'Palacio', ['VIA PALACIO']],
  ['terra-linda', 'Terra Linda', ['TERRA LINDA']],
  ['via-mariposa', 'Mariposa', ['VIA MARIPOSA']],
  ['talavera', 'Talavera', ['TALAVERA']],
  ['via-quantera', 'Quantera', ['VIA QUANTERA']],
  ['remo-place', 'San Remo', ['REMO']],
  ['olivera-way', 'Olivera', ['OLIVERA']],
  ['esperanza-way', 'Esperanza', ['ESPERANZA']],
  ['via-paradisio', 'Paradisio', ['VIA PARADISIO']],
  ['via-florenza', null, ['VIA FLORENZA']],
  ['bianca-drive', 'Bianca', ['BIANCA']],
  ['viera-drive', 'Riviera', ['VIERA']],
  ['andalusia', 'Andalusia', ['ANDALUSIA']],
  ['dalena-way', 'Magdalena', ['DALENA']],
  ['siesta-way', 'Siesta', ['SIESTA']],
  ['tranquilla-drive', null, ['TRANQUILLA']],
  ['monte-carlo-drive', 'Monte Carlo', ['MONTE CARLO']],
]
const WATER_M = 20
const FOCUS = ['via-verde', 'playa-rienta', 'porto-vecchio']
// Roads outside the gates, never part of a route.
const PUBLIC_ROADS = /JOG|PGA|HOOD|BEELINE|TURNPIKE|BONNETTE|PORTOFINO|MIRABELLA|SEDONA|CONDADO|CASA GRANDE|ISLE VERDE|VILLA NUEVA|SAN VINCENTE|LA VIDA|ALEGRIA/

// The county server drops a connection now and then.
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
    const res = await retry(() => fetch(`${base}/query`, { method: 'POST', body }))
    if (!res.ok) throw new Error(`${res.status} ${base}`)
    const json = await res.json()
    if (json.error) throw new Error(`${base}: ${JSON.stringify(json.error)}`)
    all.push(...json.features)
    // The server can cut a page short of the count asked for; only this flag says it is done.
    if (!json.features.length || (json.features.length < 1000 && !json.exceededTransferLimit)) break
    offset += json.features.length
  }
  return all
}

// OpenStreetMap is read from the saved snapshot, so a rebuild does not depend on
// the public Overpass server. Run with --osm to fetch a new snapshot.
const SNAPSHOT = new URL('./data/mirasol-osm.json', import.meta.url)
async function openStreetMap() {
  if (!process.argv.includes('--osm')) return JSON.parse(readFileSync(SNAPSHOT, 'utf8')).elements
  const bb = `${S},${W},${N},${E}`
  const q = `[out:json][timeout:60];(nwr["golf"](${bb});node["barrier"~"gate|lift_gate"](${bb});way["leisure"~"pitch|swimming_pool"](${bb}););out geom tags;`
  const res = await fetch(OVERPASS, { method: 'POST', headers: { 'User-Agent': 'map-build-script/1.0', 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'data=' + encodeURIComponent(q) })
  if (!res.ok) throw new Error(`Overpass ${res.status}`)
  const { elements } = await res.json()
  writeFileSync(SNAPSHOT, JSON.stringify({ retrieved: new Date().toISOString().slice(0, 10), attribution: 'Map data (c) OpenStreetMap contributors, ODbL', elements }))
  return elements
}

const FIELDS = 'PARCEL_NUMBER,ACRES,OWNER_NAME1,STREET_NUMBER,STREET_NAME,MUNICIPALITY,SUBDIV_NAME,PROPERTY_USE'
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
const deg = ([x, y]) => [+(x / M_LNG + W).toFixed(5), +(y / M_LAT + S).toFixed(5)]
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
/** Points every few metres along a ring, so a long straight lot line is measured too. */
const densify = (ring, step = 4) => segs(ring).flatMap(([a, b]) => {
  const n = Math.max(1, Math.ceil(dist(a, b) / step))
  return Array.from({ length: n }, (_, i) => [a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n])
})
/** Closest approach from a lot's edge points to a set of segments: [metres, from, to]. */
function closest(points, segments, within) {
  let best = [Infinity]
  for (const p of points) for (const s of segments) {
    if (Math.min(s[0][0], s[1][0]) - p[0] > within || p[0] - Math.max(s[0][0], s[1][0]) > within) continue
    const q = project(p, s)
    const d = dist(p, q)
    if (d < best[0]) best = [d, p, q]
  }
  return best
}

// ── Parcels ──────────────────────────────────────────────────────────────

const mirasol = allParcels.filter((f) => {
  const a = f.attributes
  return /MIRASOL|VILLA VASARI/.test(a.SUBDIV_NAME ?? '') && !/MIRABELLA|PORTOFINO|EL MIRASOL/.test(a.SUBDIV_NAME) && a.MUNICIPALITY === 'PALM BEACH GARDENS'
})
const isHome = (a) => /^(SINGLE FAMILY|CONDOMINIUM|VACANT)$/.test(a.PROPERTY_USE)
const homes = mirasol.filter((f) => isHome(f.attributes) && f.attributes.STREET_NAME)
const known = new Set(VILLAGES.flatMap((v) => v[2]))
const unknown = [...new Set(homes.map((f) => f.attributes.STREET_NAME).filter((s) => !known.has(s)))]
if (unknown.length) throw new Error(`Mirasol homes on streets with no village entry: ${unknown.join(', ')}`)

const waterSegs = water.flatMap((f) => f.geometry.rings.flatMap((r) => segs(r.map(m))))
const preserve = allParcels.filter((f) => f.attributes.PROPERTY_USE === 'FOREST/PK/REC' && /NORTHERN PALM BEACH/.test(f.attributes.OWNER_NAME1 ?? ''))
const preserveSegs = preserve.flatMap((f) => f.geometry.rings.flatMap((r) => segs(r.map(m))))
const roadSegs = roads.flatMap((f) => f.geometry.paths.flatMap((p) => segs(p.map(m))))

// Golf: hole lines carry the course name and number; every tee, fairway and
// green is assigned to the nearest hole line.
const way = (x) => (x.geometry ? x.geometry.map((g) => m([g.lon, g.lat])) : [])
const holes = osm.filter((x) => x.tags.golf === 'hole' && /^(Sunrise|Sunset)$/.test(x.tags['golf:course:name'] ?? '')).map((x) => ({ course: x.tags['golf:course:name'], n: Number(x.tags.ref), par: Number(x.tags.par), line: way(x) }))
if (holes.length !== 36) throw new Error(`Expected 36 Mirasol holes in OpenStreetMap, found ${holes.length}`)
const holeSegs = holes.map((h) => segs(h.line))
const turf = osm.filter((x) => /^(tee|fairway|green)$/.test(x.tags.golf ?? '') && x.geometry).map((x) => {
  const ring = way(x)
  const c = mean(ring)
  let hole = null
  let best = 120
  holes.forEach((h, i) => {
    const d = closest([c], holeSegs[i], 400)[0]
    if (d < best) { best = d; hole = h }
  })
  return hole && { hole, segments: segs(ring) }
}).filter(Boolean)

function settings(f) {
  const edge = densify(f.geometry.rings[0].map(m))
  const clear = ([d, from, to], within) => d <= within && !roadSegs.some((s) => crosses([from, to], s))
  const lake = clear(closest(edge, waterSegs, WATER_M), WATER_M)
  const preserveSide = clear(closest(edge, preserveSegs, 15), 15)
  const golf = new Set()
  for (const t of turf) {
    const [d, from, to] = closest(edge, t.segments, 45)
    if (d <= 45 && !roadSegs.some((s) => crosses([from, to], s))) golf.add(`${t.hole.course} ${t.hole.n}`)
  }
  return { lake, preserve: preserveSide, golf: [...golf] }
}

/** Douglas-Peucker, to keep the map file small: nothing moves more than `tolerance` metres. */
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
const thin = (lngLat, tolerance) => simplify(lngLat.map(m), tolerance).map(deg)

// ── Road graph and route distances ───────────────────────────────────────

const inside = roads.filter((f) => f.attributes.STREET && !PUBLIC_ROADS.test(f.attributes.STREET.toUpperCase()))
const lines = inside.flatMap((f) => f.geometry.paths.map((p) => ({ street: f.attributes.STREET.toUpperCase(), pts: p.map(m) })))
// Split a through road where a side street ends against the middle of a segment.
for (const l of lines) for (const end of [l.pts[0], l.pts[l.pts.length - 1]]) for (const other of lines) {
  if (other === l) continue
  for (let i = 1; i < other.pts.length; i++) {
    const q = project(end, [other.pts[i - 1], other.pts[i]])
    if (dist(q, end) < 4 && dist(q, other.pts[i - 1]) > 4 && dist(q, other.pts[i]) > 4) { other.pts.splice(i, 0, end); break }
  }
}
const nodes = []
const nodeAt = (p) => {
  let i = nodes.findIndex((n) => dist(n.p, p) < 4)
  if (i < 0) i = nodes.push({ p, to: new Map(), streets: new Set() }) - 1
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
const nearestNode = (p) => nodes.reduce((best, n, i) => (dist(n.p, p) < dist(nodes[best].p, p) ? i : best), 0)

const gatePoints = osm.filter((x) => x.type === 'node' && x.tags.barrier).map((x) => m([x.lon, x.lat]))
function gateOn(street, lat, lng, what) {
  const want = m([lng, lat])
  const near = gatePoints.filter((p) => dist(p, want) < 60)
  if (!near.length) throw new Error(`No OpenStreetMap gate near the ${what}`)
  const p = mean(near)
  const road = lines.filter((l) => l.street.startsWith(street)).flatMap((l) => segs(l.pts))
  if (closest([p], road, 40)[0] > 40) throw new Error(`The ${what} is no longer on ${street}`)
  return p
}
const westGate = gateOn('MIRASOL BLVD', 26.84364, -80.15292, 'Mirasol Blvd gate')
const eastGate = gateOn('MIRASOL WAY', 26.85095, -80.13313, 'Mirasol Way gate')
const clubParcel = mirasol.filter((f) => f.attributes.SUBDIV_NAME.startsWith('MIRASOL CLUBHOUSE') && /MIRASOL CLUB/.test(f.attributes.OWNER_NAME1 ?? '')).sort((a, b) => b.attributes.ACRES - a.attributes.ACRES)[0]
if (!clubParcel) throw new Error('Clubhouse parcel not found')
const clubhouse = mean(clubParcel.geometry.rings[0].map(m))
const wayNodes = nodes.map((n, i) => [n, i]).filter(([n]) => n.streets.has('MIRASOL WAY'))
const clubNode = wayNodes.reduce((a, b) => (dist(b[0].p, clubhouse) < dist(a[0].p, clubhouse) ? b : a))[1]
const from = { clubhouse: distancesFrom(clubNode), westGate: distancesFrom(nearestNode(westGate)), eastGate: distancesFrom(nearestNode(eastGate)) }
const miles = (metres) => +(metres / 1609.344).toFixed(1)

const COUNTY_NAME = (streets) => inside.map((f) => f.attributes.STREET).filter((s, i, all) => all.indexOf(s) === i && streets.some((k) => new RegExp(`^${k}( (Dr|Way|Pl|Cir|Ct|Ln))?$`, 'i').test(s))).sort()

function routes(streets) {
  const mine = new Set(COUNTY_NAME(streets).map((s) => s.toUpperCase()))
  const entrances = nodes.map((n, i) => [n, i]).filter(([n]) => [...n.streets].some((s) => mine.has(s)) && [...n.streets].some((s) => !mine.has(s))).map(([, i]) => i)
  if (!entrances.length) throw new Error(`No entrance found for ${streets.join()}`)
  // The reference point is the entrance closest to the clubhouse by road.
  const at = entrances.reduce((a, b) => (from.clubhouse[b] < from.clubhouse[a] ? b : a))
  if (![from.clubhouse[at], from.westGate[at], from.eastGate[at]].every(Number.isFinite)) throw new Error(`No road path for ${streets.join()}`)
  return {
    entrance: deg(nodes[at].p),
    connectsTo: [...nodes[at].streets].filter((s) => !mine.has(s)).map((s) => inside.find((f) => f.attributes.STREET.toUpperCase() === s).attributes.STREET),
    miles: { clubhouse: miles(from.clubhouse[at]), westGate: miles(from.westGate[at]), eastGate: miles(from.eastGate[at]) },
  }
}

// ── Property Appraiser sample ────────────────────────────────────────────

async function appraiser(pcn) {
  const html = await retry(async () => (await fetch(PAO + pcn, { headers: { 'User-Agent': 'map-build-script/1.0' } })).text())
  const text = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, '\n').replace(/\n\s*\n+/g, '\n').replace(/^\s+/gm, '')
  const get = (label) => (text.match(new RegExp(label + '\\n([^\\n]+)')) ?? [])[1]?.trim()
  return { area: Number(get('Area Under Air')) || null, year: Number(get('Year Built')) || null, stories: Number(get('Stories')) || null, beds: Number(get('Bed Rooms')) || null }
}
const range = (values) => (values.length ? [Math.min(...values), Math.max(...values)] : null)
const median = (values) => { const s = [...values].sort((a, b) => a - b); return s[s.length >> 1] }

const streets = []
const mapVillages = []
for (const [id, village, keys] of VILLAGES) {
  const rows = homes.filter((f) => keys.includes(f.attributes.STREET_NAME)).sort((a, b) => a.attributes.STREET_NUMBER - b.attributes.STREET_NUMBER)
  if (!rows.length) throw new Error(`No parcels for ${id}`)
  const condo = rows.every((f) => f.attributes.PROPERTY_USE === 'CONDOMINIUM')
  const set = condo ? null : rows.map(settings)
  const golf = {}
  for (const s of set ?? []) for (const h of s.golf) golf[h] = (golf[h] ?? 0) + 1
  const picks = Array.from({ length: Math.min(SAMPLE, rows.length) }, (_, i) => rows[Math.floor(((i + 0.5) * rows.length) / Math.min(SAMPLE, rows.length))])
  const sample = []
  for (const f of picks) {
    sample.push(await appraiser(f.attributes.PARCEL_NUMBER))
    await new Promise((r) => setTimeout(r, 400))
  }
  const sized = sample.filter((s) => s.area)
  // Every unit in a condominium repeats the whole parcel's shape and acreage.
  const acres = condo ? [] : rows.map((f) => Number(f.attributes.ACRES)).filter(Boolean)
  const position = deg(mean(rows.map((f) => mean(f.geometry.rings[0].map(m)))))
  streets.push({
    id,
    village,
    streets: COUNTY_NAME(keys),
    plats: [...new Set(rows.map((f) => f.attributes.SUBDIV_NAME))].sort(),
    homes: rows.length,
    condo,
    lotAcres: condo ? null : { median: +median(acres).toFixed(2), min: +Math.min(...acres).toFixed(2), max: +Math.max(...acres).toFixed(2) },
    settings: set && {
      lake: set.filter((s) => s.lake).length,
      golf: set.filter((s) => s.golf.length).length,
      preserve: set.filter((s) => s.preserve).length,
      holes: Object.entries(golf).filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1]).map(([hole, lots]) => ({ hole, lots })),
    },
    sample: { homes: sized.length, area: range(sized.map((s) => s.area)), year: range(sample.map((s) => s.year).filter(Boolean)), stories: range(sample.map((s) => s.stories).filter(Boolean)) },
    position,
    // Lot-by-lot measurements for the streets Street Watch compares.
    lots: FOCUS.includes(id) ? rows.map((f, i) => ({ number: Number(f.attributes.STREET_NUMBER), acres: +Number(f.attributes.ACRES).toFixed(2), ...set[i] })) : undefined,
    ...routes(keys),
  })
  const seen = new Set()
  mapVillages.push({ id, lots: rows.map((f) => thin(f.geometry.rings[0])).filter((r) => { const k = JSON.stringify(r); return !seen.has(k) && seen.add(k) }) })
  console.log(id, streets.at(-1).homes, JSON.stringify(streets.at(-1).miles), JSON.stringify(streets.at(-1).settings), JSON.stringify(streets.at(-1).sample))
}

const retrieved = new Date().toISOString().slice(0, 10)
const courts = osm.filter((x) => x.tags.leisure === 'pitch' && x.tags.sport === 'tennis' && x.geometry).map((x) => mean(way(x))).filter((p) => dist(p, clubhouse) < 350)
const pools = osm.filter((x) => x.tags.leisure === 'swimming_pool' && x.geometry).map((x) => mean(way(x))).filter((p) => dist(p, clubhouse) < 350)
if (!courts.length || !pools.length) throw new Error('Courts or pools are missing beside the clubhouse')

writeFileSync(new URL('../src/lib/mirasolStreets.generated.json', import.meta.url), JSON.stringify({ retrieved, homes: homes.length, preserveAcres: Math.round(preserve.reduce((s, f) => s + Number(f.attributes.ACRES || 0), 0)), streets }, null, 1) + '\n')
const courseLabel = (course) => deg(mean(holes.filter((h) => h.course === course).map((h) => mean(h.line))))
writeFileSync(new URL('../src/lib/mirasolMap.generated.json', import.meta.url), JSON.stringify({
  retrieved,
  places: {
    clubhouse: deg(clubhouse),
    courts: deg(mean(courts)),
    westGate: deg(westGate),
    eastGate: deg(eastGate),
    sunrise: courseLabel('Sunrise'),
    sunset: courseLabel('Sunset'),
  },
  holes: holes.sort((a, b) => a.course.localeCompare(b.course) || a.n - b.n).map((h) => ({ course: h.course, n: h.n, line: h.line.map(deg) })),
  routes: lines.filter((l) => /^MIRASOL (WAY|BLVD|DR)/.test(l.street)).map((l) => simplify(l.pts).map(deg)),
  roads: lines.map((l) => simplify(l.pts).map(deg)),
  water: water.flatMap((f) => f.geometry.rings.map((r) => thin(r, 3))),
  preserve: preserve.flatMap((f) => f.geometry.rings.map((r) => thin(r, 4))),
  villages: mapVillages,
}) + '\n')
console.log(`${homes.length} homes, ${streets.length} entries`)
