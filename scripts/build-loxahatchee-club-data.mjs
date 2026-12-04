// Builds the county-record data and the static map for /communities/loxahatchee-club.
// Every count, street setting and shape comes from Palm Beach County GIS on the
// day the script runs.
//
//   node scripts/build-loxahatchee-club-data.mjs
//
// Writes:
//   src/lib/loxahatcheeClubData.generated.json
//   public/images/loxahatchee-club/loxahatchee-club-map.svg
//
// HOW THE COMMUNITY IS DEFINED
//   Every Property Appraiser parcel whose recorded plat (SUBDIV_NAME) begins
//   "LOXAHATCHEE CLUB AT MAPLEWOOD". Neighbouring Maplewood plats (Stonebriar,
//   Egret Cove, Hamptons, Colony, Maple Isle) are not part of the club and are
//   left out on purpose.
//
// STREET SETTINGS
//   "Lake": any corner or edge of the lot is within LAKE_M metres of a county
//   mapped LAKE or POND polygon. "Golf": within GOLF_M metres of the parcel the
//   county codes as the club's golf course. That parcel also carries the club's
//   buildings, so a lot counted as golf may face a practice area or facility
//   rather than a hole. Neither says what a given window sees. Both are
//   starting points to verify at the address.
//
// LANDMARKS (checked 2026-12-04, not derived from parcels)
//   Clubhouse: the club's published address, 1350 Echo Drive, matched to the
//   building on current aerial imagery. Pool and tennis courts: aerial imagery
//   and OpenStreetMap tennis pitches, on land the county shows as Loxahatchee
//   Club Inc. The club names an Activities Center but publishes no location for
//   it, so no building is labelled with that name.
import { mkdirSync, writeFileSync } from 'node:fs'

const GIS = 'https://gis.pbcgov.org/arcgis/rest/services'
const PARCELS = `${GIS}/Parcels/PARCEL_INFO/MapServer/4`
const WATER = `${GIS}/ENG/WATER/MapServer/34`
const CENTERLINE = `${GIS}/ENG/CENTERLINE/MapServer/0`

const WEST = -80.1274
const EAST = -80.111
const SOUTH = 26.9137
const NORTH = 26.9272
const envelope = { geometry: `${WEST},${SOUTH},${EAST},${NORTH}`, geometryType: 'esriGeometryEnvelope', inSR: '4326', spatialRel: 'esriSpatialRelIntersects' }

const CLUBHOUSE = [-80.11877, 26.92175]
const POOL_AND_COURTS = [-80.11392, 26.92292]

const LAKE_M = 10
const GOLF_M = 4

async function query(base, params) {
  const all = []
  for (let offset = 0; ; ) {
    const body = new URLSearchParams({ f: 'json', outSR: '4326', geometryPrecision: '6', resultOffset: String(offset), resultRecordCount: '1000', orderByFields: 'OBJECTID', ...params })
    const res = await fetch(`${base}/query`, { method: 'POST', body })
    if (!res.ok) throw new Error(`${res.status} ${base}`)
    const json = await res.json()
    if (json.error) throw new Error(`${base}: ${JSON.stringify(json.error)}`)
    all.push(...json.features)
    if (json.features.length < 1000) break
    offset += json.features.length
  }
  return all
}

const [parcels, water, roads] = await Promise.all([
  query(PARCELS, { where: "UPPER(SUBDIV_NAME) LIKE 'LOXAHATCHEE CLUB AT MAPLEWOOD%'", outFields: 'PARCEL_NUMBER,ACRES,OWNER_NAME1,STREET_NUMBER,STREET_NAME,STREET_SUFFIX_ABBR,MUNICIPALITY,SUBDIV_NAME,PROPERTY_USE', returnGeometry: 'true' }),
  query(WATER, { ...envelope, where: '1=1', outFields: 'OBJECTID,TYPE', returnGeometry: 'true' }),
  query(CENTERLINE, { ...envelope, where: '1=1', outFields: 'STREET', returnGeometry: 'true' }),
])

const homes = parcels.filter((p) => p.attributes.PROPERTY_USE === 'SINGLE FAMILY')
const vacant = parcels.filter((p) => p.attributes.PROPERTY_USE === 'VACANT')
const golfParcels = parcels.filter((p) => p.attributes.PROPERTY_USE === 'GOLF COURSE')
if (homes.length < 270 || !golfParcels.length) throw new Error(`Only ${homes.length} homes and ${golfParcels.length} golf parcels; the county layer or the plat filter has changed`)
const lakes = water.filter((f) => /^(LAKE|POND)$/.test(f.attributes.TYPE))

const M_LAT = 111_320
const M_LNG = M_LAT * Math.cos((((SOUTH + NORTH) / 2) * Math.PI) / 180)
const m = ([x, y]) => [x * M_LNG, y * M_LAT]
const segs = (features) => features.flatMap((f) => f.geometry.rings.flatMap((r) => r.slice(1).map((p, i) => [m(r[i]), m(p)])))
const distSeg = ([px, py], [[x1, y1], [x2, y2]]) => {
  const dx = x2 - x1
  const dy = y2 - y1
  const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / (dx * dx + dy * dy || 1)))
  return Math.hypot(px - x1 - t * dx, py - y1 - t * dy)
}
/** Points every ~5 m along the lot line, so a long straight edge is not missed. */
const outline = (rings) => rings.flatMap((r) => r.slice(1).flatMap((p, i) => {
  const [a, b] = [m(r[i]), m(p)]
  const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 5))
  return Array.from({ length: n }, (_, k) => [a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n])
}))
const touches = (rings, segments, within) => outline(rings).some((pt) => segments.some((s) => distSeg(pt, s) <= within))
const lakeSegs = segs(lakes)
const golfSegs = segs(golfParcels)

const SUFFIX = { DR: 'Drive', LN: 'Lane', CIR: 'Circle', TRL: 'Trail', WAY: 'Way' }
const title = (s) => s.toLowerCase().replace(/\b[a-z]/g, (c) => c.toUpperCase())
const streetName = (a) => `${title(a.STREET_NAME)} ${SUFFIX[a.STREET_SUFFIX_ABBR] ?? title(a.STREET_SUFFIX_ABBR ?? '')}`.trim()
/** "…AT MAPLEWOOD  PL 1B PH 2" is recorded plat 1B, phase 2. */
const platNo = (s) => s.match(/\bPL\s*([0-9]+[A-Z]?)\b/)?.[1] ?? null
const platSort = (a, b) => parseInt(a, 10) - parseInt(b, 10) || a.localeCompare(b)

const streets = new Map()
for (const p of homes) {
  const a = p.attributes
  if (!a.STREET_NAME) continue
  const name = streetName(a)
  const row = streets.get(name) ?? { name, homes: 0, lake: [], golf: [], both: [], neither: [], plats: new Set() }
  const n = Number(a.STREET_NUMBER)
  const lake = touches(p.geometry.rings, lakeSegs, LAKE_M)
  const golf = touches(p.geometry.rings, golfSegs, GOLF_M)
  row.homes++
  row[lake && golf ? 'both' : lake ? 'lake' : golf ? 'golf' : 'neither'].push(n)
  const pl = platNo(a.SUBDIV_NAME)
  if (pl) row.plats.add(pl)
  streets.set(name, row)
}
const num = (a, b) => a - b
const streetRows = [...streets.values()]
  .map((s) => ({ ...s, lake: s.lake.sort(num), golf: s.golf.sort(num), both: s.both.sort(num), neither: s.neither.sort(num), plats: [...s.plats].sort(platSort) }))
  .sort((a, b) => b.homes - a.homes || a.name.localeCompare(b.name))

const total = (k) => streetRows.reduce((n, s) => n + s[k].length, 0)
const retrieved = new Date().toISOString().slice(0, 10)
const data = {
  retrieved,
  sources: { parcels: PARCELS, water: WATER, centerline: CENTERLINE },
  municipalities: [...new Set(homes.map((p) => p.attributes.MUNICIPALITY))],
  homes: homes.length,
  vacant: vacant.length,
  golfAcres: Math.round(golfParcels.reduce((n, p) => n + Number(p.attributes.ACRES), 0)),
  settings: { lakeOnly: total('lake'), golfOnly: total('golf'), both: total('both'), neither: total('neither') },
  plats: [...new Set(parcels.map((p) => platNo(p.attributes.SUBDIV_NAME)).filter(Boolean))].sort(platSort),
  streets: streetRows,
  /** Every county house address, for checking listing feeds against. */
  addresses: homes.filter((p) => p.attributes.STREET_NAME).map((p) => `${Number(p.attributes.STREET_NUMBER)} ${streetName(p.attributes)}`).sort(),
}
writeFileSync(new URL('../src/lib/loxahatcheeClubData.generated.json', import.meta.url), JSON.stringify(data) + '\n')

// ── Static map ───────────────────────────────────────────────────────────

const W = 1000
const SCALE = W / ((EAST - WEST) * M_LNG)
const H = Math.round((NORTH - SOUTH) * M_LAT * SCALE)
const X = (lng) => +((lng - WEST) * M_LNG * SCALE).toFixed(1)
const Y = (lat) => +((NORTH - lat) * M_LAT * SCALE).toFixed(1)
const ringPath = (r) => r.map(([x, y], i) => `${i ? 'L' : 'M'}${X(x)} ${Y(y)}`).join('') + 'Z'
const linePath = (l) => l.map(([x, y], i) => `${i ? 'L' : 'M'}${X(x)} ${Y(y)}`).join('')
const shapes = (features) => [...new Set(features.flatMap((f) => f.geometry.rings.map(ringPath)))].join('')

const INSIDE = new Set(['Loxahatchee Club Dr', 'Echo Dr', 'Echo Ln', 'Locha Dr', 'Sota Dr', 'Terrapin Trl', 'Birkdale Ln', 'Hawksbill Way', 'Nocossa Cir', 'Micmac Ln', 'Chinook Ln', 'Weomi Ln', 'Lanitee Cir', 'Toteka Cir', 'Micco Cir', 'Caballo Ln'])
const MAJOR = new Set(['Toney Penna Dr', 'Maplewood Dr', 'Central Blvd', 'S Central Blvd', 'W Indiantown Rd'])
const roadPaths = (names) => roads.filter((f) => names.has(f.attributes.STREET)).flatMap((f) => f.geometry.paths.map(linePath)).join('')

// The entrance: where Loxahatchee Club Drive meets Toney Penna Drive.
const pts = (name) => roads.filter((f) => f.attributes.STREET === name).flatMap((f) => f.geometry.paths.flat())
let entrance = null
let gap = Infinity
for (const a of pts('Loxahatchee Club Dr')) for (const b of pts('Toney Penna Dr')) {
  const d = Math.hypot((a[0] - b[0]) * M_LNG, (a[1] - b[1]) * M_LAT)
  if (d < gap) { gap = d; entrance = a }
}
if (!entrance || gap > 60) throw new Error(`Loxahatchee Club Dr no longer meets Toney Penna Dr in the centerline layer (gap ${gap})`)

const FONT = 21
const text = (x, y, s, extra = '') => `<text x="${x}" y="${y}" ${extra}>${s}</text>`
const at = (lng, lat, s, extra = '') => text(X(lng), Y(lat), s, extra)

// Street labels: [county street name, label, lng, lat, degrees]. Positions are
// set by hand on the county centerline; the build fails if a street disappears.
const STREET_LABELS = [
  ['Echo Dr', 'Echo Dr', -80.11975, 26.92318, 12],
  ['Locha Dr', 'Locha Dr', -80.12385, 26.9184, 62],
  ['Sota Dr', 'Sota Dr', -80.1144, 26.9194, 34],
  ['Terrapin Trl', 'Terrapin Trl', -80.1196, 26.9199, 0],
  ['Hawksbill Way', 'Hawksbill Way', -80.1178, 26.92372, 14],
  ['Birkdale Ln', 'Birkdale Ln', -80.1155, 26.92168, 4],
]
for (const [street] of STREET_LABELS) if (!pts(street).length) throw new Error(`No centerline for ${street}`)

const pin = (n, [lng, lat]) => `<circle cx="${X(lng)}" cy="${Y(lat)}" r="17" fill="#0B1929" stroke="#fff" stroke-width="3"/><text x="${X(lng)}" y="${Y(lat) + 7}" text-anchor="middle" fill="#fff" stroke="none" font-weight="700" font-size="20">${n}</text>`

const LEGEND = [
  ['<rect width="26" height="17" fill="#F1DFAE" stroke="#8A6E33"/>', 'Club home lots (county plats)'],
  ['<rect width="26" height="17" fill="#C4DCAE"/>', 'Club golf course parcel'],
  ['<rect width="26" height="17" fill="#A9CBE3"/>', 'Lakes'],
  ['<path d="M0 9h26" stroke="#8A6E33" stroke-width="3"/>', 'Streets inside the club'],
  ['<path d="M0 9h26" stroke="#64748B" stroke-width="7"/>', 'Public roads'],
]
const KEY = ['Entrance from Toney Penna Drive', 'Clubhouse, 1350 Echo Drive', 'Pool and tennis courts']
const FOOT = 218

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H + FOOT}" width="${W}" height="${H + FOOT}" font-family="ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="${FONT}" fill="#0B1929">
<title>The Loxahatchee Club, Jupiter: entrance, clubhouse, golf course, lakes and streets</title>
<rect width="${W}" height="${H + FOOT}" fill="#fff"/>
<clipPath id="w"><rect width="${W}" height="${H}"/></clipPath>
<g clip-path="url(#w)">
<rect width="${W}" height="${H}" fill="#F1F5F9"/>
<path d="${shapes(golfParcels)}" fill="#C4DCAE" fill-rule="evenodd"/>
<path d="${shapes(lakes)}" fill="#A9CBE3"/>
<path d="${shapes([...homes, ...vacant])}" fill="#F1DFAE" stroke="#B8975A" stroke-width="0.8"/>
<path d="${roadPaths(MAJOR)}" fill="none" stroke="#64748B" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
<path d="${roadPaths(INSIDE)}" fill="none" stroke="#8A6E33" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
<g paint-order="stroke" stroke="#fff" stroke-width="5" stroke-linejoin="round" font-weight="600" text-anchor="middle">
  ${STREET_LABELS.map(([, label, lng, lat, deg]) => at(lng, lat, label, `transform="rotate(${deg} ${X(lng)} ${Y(lat)})"`)).join('\n  ')}
  <g fill="#334155">
    ${at(-80.1188, 26.92618, 'Toney Penna Drive')}
    ${at(-80.12638, 26.9213, 'Maplewood Drive', `transform="rotate(-80 ${X(-80.12638)} ${Y(26.9213)})"`)}
  </g>
  <g fill="#1E4E79" font-style="italic">
    ${at(-80.12305, 26.92035, 'West lake', `transform="rotate(68 ${X(-80.12305)} ${Y(26.92035)})"`)}
    ${at(-80.11452, 26.92098, 'East lake')}
  </g>
  <g fill="#2F5D23" font-size="24" letter-spacing="1">
    ${at(-80.12015, 26.92118, 'GOLF COURSE')}
  </g>
</g>
${pin(1, entrance)}
${pin(2, CLUBHOUSE)}
${pin(3, POOL_AND_COURTS)}
<g transform="translate(46 ${H - 92})"><path d="M0 -34 L13 8 L0 -1 L-13 8 Z" fill="#0B1929" stroke="#fff" stroke-width="2"/><text y="34" text-anchor="middle" font-weight="700">N</text></g>
</g>
<path d="M0 ${H}h${W}" stroke="#CBD5E1" stroke-width="2"/>
<g>
${KEY.map((k, i) => `  <circle cx="34" cy="${H + 36 + i * 42}" r="16" fill="#0B1929"/><text x="34" y="${H + 43 + i * 42}" text-anchor="middle" fill="#fff" font-weight="700" font-size="19">${i + 1}</text>${text(60, H + 43 + i * 42, k)}`).join('\n')}
${LEGEND.map(([mark, label], i) => `  <g transform="translate(600 ${H + 24 + i * 34})">${mark}${text(38, 16, label)}</g>`).join('\n')}
  ${text(18, H + 170, 'Drawn from Palm Beach County parcel, water and road data.', 'font-size="18" fill="#475569"')}
  ${text(18, H + 196, `Built ${retrieved}. Boundaries approximate; not a survey.`, 'font-size="18" fill="#475569"')}
</g>
</svg>
`
mkdirSync(new URL('../public/images/loxahatchee-club/', import.meta.url), { recursive: true })
writeFileSync(new URL('../public/images/loxahatchee-club/loxahatchee-club-map.svg', import.meta.url), svg)

console.log(`${homes.length} homes, ${vacant.length} vacant, golf ${data.golfAcres} ac, ${data.municipalities}`)
console.log(data.settings, data.plats.join(','))
for (const s of streetRows) console.log(s.name, s.homes, 'lake', s.lake.length, 'golf', s.golf.length, 'both', s.both.length, 'neither', s.neither.length, 'plats', s.plats.join(','))
console.log(`map ${W}x${H + FOOT}, ${(svg.length / 1024).toFixed(0)} KB, entrance ${entrance}`)
