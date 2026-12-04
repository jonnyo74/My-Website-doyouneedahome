// Builds the county-record data and the static map for
// /communities/panther-national.
//
//   node scripts/build-panther-national-map.mjs
//
// Writes:
//   src/lib/pantherNationalData.generated.json
//   public/images/panther-national/panther-national-map.svg
//
// SOURCES, IN ORDER OF WEIGHT
//   1. Palm Beach County GIS on the day the script runs: parcels (plat names,
//      street, acreage, lot number), road centerlines and the county water layer.
//   2. scripts/panther-national-lakes.json: lake outlines traced from the
//      county's 2026 aerial. Approximate.
//   3. The developer's site plan dated November 23, 2026, for two things only:
//      which lot NUMBERS it colours as Lake, Preserve or Golf Estates (SETTINGS
//      below), and where it places the clubhouse and other facilities
//      (FACILITIES below). The drawing itself is not reproduced.
//
// HOW THE PLAN WAS MATCHED TO THE COUNTY (2026-12-04)
//   The lot number is the last four digits of the county parcel number, divided
//   by ten. Twenty-six lot numbers printed on the developer plan were fitted to
//   those county parcels (affine fit; 24 of 26 within 17 m, the other two within
//   50 m). Each county lot was then projected onto the plan and read for its
//   colour. The result fell into unbroken runs of lot numbers, which is what is
//   recorded below. Facility positions come from the same fit; the clubhouse
//   lands on the building under construction in the county aerial.
//
// THE COMMUNITY IS the parcels whose plat name starts "PANTHER NATIONAL AT
// AVENIR": Pod 12 (Bernina Drive and Court), Pod 14 (Monte Rosa Drive and
// Court) and the base plat (Panther National Boulevard tracts).
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const GIS = 'https://gis.pbcgov.org/arcgis/rest/services'
const PARCELS = `${GIS}/Parcels/PARCEL_INFO/MapServer/4`
const WATER = `${GIS}/ENG/WATER/MapServer/34`
const CENTERLINE = `${GIS}/ENG/CENTERLINE/MapServer/0`

// Lot-number runs by setting, read from the developer plan dated 2026-11-23.
// Every other platted lot is drawn on that plan without a setting.
const SETTINGS = [
  { key: 'lake', name: 'Lake Estates', runs: [[13, 46], [188, 210]], fill: '#7FB2B8', stroke: '#2F6670' },
  { key: 'preserve', name: 'Preserve Estates', runs: [[47, 64]], fill: '#B7D3A8', stroke: '#4F7340' },
  { key: 'golf', name: 'Golf Estates', runs: [[142, 165], [180, 187]], fill: '#EBCB7E', stroke: '#8A6E33' },
]

// Positions read from the same plan. `planned` = not open on the check date.
const FACILITIES = [
  { n: 1, name: 'Clubhouse (under construction; opening projected December 2027)', at: [-80.25655, 26.83207], planned: true },
  { n: 2, name: 'Lifestyle Club and Racquet Center site (planned or phasing)', at: [-80.25575, 26.82987], planned: true },
  { n: 3, name: 'Design Gallery and South Gatehouse, 10391 Panther National Blvd', at: [-80.25773, 26.82948] },
  { n: 4, name: 'East Gatehouse, 10991 Panther National Blvd', at: [-80.24487, 26.83305] },
  { n: 5, name: 'Practice area', at: [-80.25989, 26.83339] },
  { n: 6, name: 'Nine-hole short course', at: [-80.24557, 26.8352] },
  { n: 7, name: 'Putting course', at: [-80.24542, 26.83385] },
  { n: 8, name: 'Red Door 14, on-course dining', at: [-80.24852, 26.83313] },
]
const CHAMPIONSHIP = [-80.2538, 26.8338]
const CHECK_CLUBHOUSE = FACILITIES[0].at

const WEST = -80.2712
const EAST = -80.2352
const SOUTH = 26.8208
const NORTH = 26.8436
const envelope = { geometry: `${WEST},${SOUTH},${EAST},${NORTH}`, geometryType: 'esriGeometryEnvelope', inSR: '4326', spatialRel: 'esriSpatialRelIntersects' }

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

const FIELDS = 'PARCEL_NUMBER,ACRES,OWNER_NAME1,SITE_ADDR_STR,STREET_NAME,STREET_SUFFIX_ABBR,SUBDIV_NAME,PROPERTY_USE'
const [pn, around, water, roads] = await Promise.all([
  query(PARCELS, { where: "SUBDIV_NAME LIKE 'PANTHER NATIONAL AT AVENIR%'", outFields: FIELDS, returnGeometry: 'true' }),
  query(PARCELS, { ...envelope, where: "SUBDIV_NAME LIKE 'AVENIR%'", outFields: FIELDS, returnGeometry: 'true' }),
  query(WATER, { ...envelope, where: '1=1', outFields: 'OBJECTID', returnGeometry: 'true' }),
  query(CENTERLINE, { ...envelope, where: '1=1', outFields: 'STREET', returnGeometry: 'true' }),
])
if (pn.length < 190) throw new Error(`Only ${pn.length} Panther National parcels; the county layer or the plat names have changed`)

// ── Counts ───────────────────────────────────────────────────────────────

const isLot = (a) => /^(VACANT|SINGLE FAMILY)$/.test(a.PROPERTY_USE) && /POD 1[24]$/.test(a.SUBDIV_NAME)
const median = (v) => v[Math.floor(v.length / 2)]
function pod(number) {
  const rows = pn.filter((p) => isLot(p.attributes) && p.attributes.SUBDIV_NAME.endsWith(`POD ${number}`)).map((p) => p.attributes)
  const acres = rows.map((a) => a.ACRES).sort((a, b) => a - b)
  const streets = {}
  for (const a of rows) {
    const s = `${a.STREET_NAME} ${a.STREET_SUFFIX_ABBR}`
    streets[s] = (streets[s] ?? 0) + 1
  }
  const round = (n) => Math.round(n * 100) / 100
  return {
    pod: number,
    lots: rows.length,
    countyHomes: rows.filter((a) => a.PROPERTY_USE === 'SINGLE FAMILY').length,
    acres: { min: round(acres[0]), median: round(median(acres)), max: round(acres.at(-1)) },
    streets,
  }
}
const pods = [pod(12), pod(14)]

const lotNumber = (a) => Number(a.PARCEL_NUMBER.slice(-4)) / 10
const settingOf = (a) => SETTINGS.find((s) => s.runs.some(([from, to]) => lotNumber(a) >= from && lotNumber(a) <= to))
const homeParcels = pn.filter((p) => isLot(p.attributes))
function centroid(feature) {
  const ring = feature.geometry.rings[0].slice(0, -1)
  return ring.reduce(([x, y], [lng, lat]) => [x + lng / ring.length, y + lat / ring.length], [0, 0])
}
const miles = ([lng, lat]) =>
  Math.hypot((lng - CHECK_CLUBHOUSE[0]) * 111_320 * Math.cos((lat * Math.PI) / 180), (lat - CHECK_CLUBHOUSE[1]) * 111_320) / 1609.344
const settings = SETTINGS.map((s) => {
  const rows = homeParcels.filter((p) => settingOf(p.attributes)?.key === s.key)
  const expected = s.runs.reduce((n, [from, to]) => n + to - from + 1, 0)
  if (rows.length !== expected) throw new Error(`${s.name}: ${rows.length} parcels for ${expected} lot numbers`)
  const acres = rows.map((p) => p.attributes.ACRES).sort((a, b) => a - b)
  const distance = rows.map((p) => miles(centroid(p))).sort((a, b) => a - b)
  const round = (n) => Math.round(n * 100) / 100
  return {
    key: s.key,
    name: s.name,
    lots: rows.length,
    runs: s.runs,
    acres: { min: round(acres[0]), median: round(median(acres)), max: round(acres.at(-1)) },
    underHalfAcre: acres.filter((a) => a < 0.42).length,
    aboutHalfAcre: acres.filter((a) => a >= 0.42 && a < 0.75).length,
    aboutOneAcre: acres.filter((a) => a >= 0.75).length,
    streets: [...new Set(rows.map((p) => `${p.attributes.STREET_NAME} ${p.attributes.STREET_SUFFIX_ABBR}`))].sort(),
    milesToClubhouse: { min: round(distance[0]), max: round(distance.at(-1)) },
  }
})

// ── Map ──────────────────────────────────────────────────────────────────

const M_LAT = 111_320
const M_LNG = M_LAT * Math.cos((((SOUTH + NORTH) / 2) * Math.PI) / 180)
const W = 1000
const SCALE = W / ((EAST - WEST) * M_LNG)
const H = Math.round((NORTH - SOUTH) * M_LAT * SCALE)
const X = (lng) => ((lng - WEST) * M_LNG * SCALE).toFixed(1)
const Y = (lat) => ((NORTH - lat) * M_LAT * SCALE).toFixed(1)
const ringPath = (ring) => ring.map(([lng, lat], i) => `${i ? 'L' : 'M'}${X(lng)} ${Y(lat)}`).join('') + 'Z'
const linePath = (line) => line.map(([lng, lat], i) => `${i ? 'L' : 'M'}${X(lng)} ${Y(lat)}`).join('')
const shapes = (features) => features.map((f) => f.geometry.rings.map(ringPath).join('')).join('')

const settingLots = (key) => shapes(homeParcels.filter((p) => (settingOf(p.attributes)?.key ?? 'none') === key))
const lakes = JSON.parse(readFileSync(new URL('./panther-national-lakes.json', import.meta.url), 'utf8')).polygons.map(ringPath).join('')
// The developer entity's large tracts in the base plat: the golf course land.
const pnTracts = shapes(pn.filter((p) => !isLot(p.attributes)))
const pnLarge = pn.filter((p) => /^PN OWNER/.test(p.attributes.OWNER_NAME1 ?? '') && p.attributes.ACRES > 100)
if (pnLarge.length !== 1) throw new Error('The large Panther National tract is no longer a single developer-owned parcel')
const golfTract = shapes(pnLarge)
const cityLand = shapes(around.filter((p) => /PALM BEACH GARDENS CITY/.test(p.attributes.OWNER_NAME1 ?? '') && p.attributes.PROPERTY_USE === 'MUNICIPAL' && p.attributes.ACRES > 100))
const otherAvenir = shapes(around.filter((p) => !p.attributes.SUBDIV_NAME.startsWith('PANTHER NATIONAL') && /VACANT|SINGLE FAMILY|TOWNHOUSE/.test(p.attributes.PROPERTY_USE) && p.attributes.ACRES < 3))
const waterPath = shapes(water)

const roadPaths = (test) => roads.filter((f) => test(f.attributes.STREET)).flatMap((f) => f.geometry.paths.map(linePath)).join('')
const INSIDE = new Set(['Bernina Dr', 'Bernina Ct', 'Monte Rosa Dr', 'Monte Rosa Ct'])
const MAIN = new Set(['Northlake Blvd', 'Avenir Dr', 'Coconut Blvd', 'Panther National Blvd'])

const label = (lng, lat, text, extra = '') => `<text x="${X(lng)}" y="${Y(lat)}" ${extra}>${text}</text>`
const QUARTER_MILE = 402.336 * SCALE
const LEGEND = H + 6
const TOTAL = H + 330

const halo = 'paint-order="stroke" stroke="#F8FAFC" stroke-width="4" stroke-linejoin="round"'
const marker = (f) => {
  const [x, y] = [X(f.at[0]), Y(f.at[1])]
  return `<circle cx="${x}" cy="${y}" r="11" fill="${f.planned ? '#fff' : '#0B1929'}" stroke="#0B1929" stroke-width="2" ${f.planned ? 'stroke-dasharray="4 3"' : ''}/><text x="${x}" y="${(Number(y) + 4.5).toFixed(1)}" text-anchor="middle" font-size="13" font-weight="700" fill="${f.planned ? '#0B1929' : '#fff'}">${f.n}</text>`
}
const swatch = (x, y, fill, stroke, text, dash = '') =>
  `<rect x="${x}" y="${y}" width="18" height="12" fill="${fill}" stroke="${stroke}" ${dash}/><text x="${x + 26}" y="${y + 11}">${text}</text>`

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${TOTAL}" width="${W}" height="${TOTAL}" font-family="ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="14" fill="#0B1929">
<title>Panther National within Avenir, Palm Beach Gardens: Lake, Preserve and Golf Estates lots, golf course, lakes, preserve edge, entrances, clubhouse and lifestyle sites</title>
<rect width="${W}" height="${TOTAL}" fill="#F8FAFC"/>
<svg x="0" y="0" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" overflow="hidden">
<path d="${cityLand}" fill="#CBDABF" stroke="#6F8C5E" stroke-width="1.2"/>
<path d="${golfTract}" fill="#E4F0D3"/>
<path d="${pnTracts}" fill="none" stroke="#6E8B4E" stroke-width="1" stroke-dasharray="4 3"/>
<path d="${waterPath}" fill="#A9CBE3"/>
<path d="${lakes}" fill="#A9CBE3" stroke="#5E8FB3" stroke-width="0.8"/>
<path d="${otherAvenir}" fill="#E2E8F0" stroke="#CBD5E1" stroke-width="0.4"/>
<path d="${settingLots('none')}" fill="#fff" stroke="#94A3B8" stroke-width="0.6"/>
${SETTINGS.map((s) => `<path d="${settingLots(s.key)}" fill="${s.fill}" stroke="${s.stroke}" stroke-width="0.7"/>`).join('\n')}
<path d="${roadPaths((s) => !MAIN.has(s) && !INSIDE.has(s))}" fill="none" stroke="#CBD5E1" stroke-width="1.2"/>
<path d="${roadPaths((s) => MAIN.has(s))}" fill="none" stroke="#475569" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="${roadPaths((s) => INSIDE.has(s))}" fill="none" stroke="#0B1929" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
<g ${halo}>
  <g fill="#334155" font-weight="600">
    ${label(-80.2541, 26.8300, 'Panther National Blvd', 'text-anchor="start"')}
    ${label(-80.2362, 26.8262, 'Coconut Blvd', 'text-anchor="end"')}
    ${label(-80.2655, 26.8266, 'Avenir Drive', 'text-anchor="middle"')}
  </g>
  <g font-size="16" font-weight="700">
    ${label(-80.2662, 26.8310, 'Bernina Dr and Ct', 'text-anchor="middle"')}
    ${label(-80.2474, 26.8400, 'Monte Rosa Dr and Ct', 'text-anchor="end"')}
  </g>
  <g fill="#2F4A1F" font-weight="700">
    ${label(CHAMPIONSHIP[0], CHAMPIONSHIP[1], '18-hole championship course', 'text-anchor="middle"')}
  </g>
  <g fill="#2F4A1F" font-size="16" font-style="italic" font-weight="600">
    ${label(-80.2555, 26.8420, 'Nature preserve edge (city-owned land)', 'text-anchor="middle"')}
  </g>
  <g fill="#475569" font-weight="600">
    ${label(-80.2478, 26.8228, 'Rest of Avenir: not Panther National', 'text-anchor="middle"')}
    ${label(-80.2655, 26.8352, 'No setting shown', 'text-anchor="middle"')}
  </g>
</g>
${FACILITIES.map(marker).join('\n')}
<g stroke="#0B1929">
  <path d="M${W - 28} 38 l8 24 h-16 z"/><text x="${W - 28}" y="28" text-anchor="middle" stroke="none" font-weight="700">N</text>
  <path d="M${W - 24 - QUARTER_MILE} ${H - 14} h${QUARTER_MILE.toFixed(1)}" stroke-width="3"/>
  <text x="${(W - 24 - QUARTER_MILE).toFixed(1)}" y="${H - 22}" stroke="none">¼ mile</text>
</g>
</svg>
<g transform="translate(0 ${LEGEND})">
  <rect x="8" y="0" width="${W - 16}" height="316" rx="10" fill="#fff" stroke="#CBD5E1"/>
  ${SETTINGS.map((s, i) => swatch(28, 24 + i * 26, s.fill, s.stroke, s.name)).join('\n  ')}
  ${swatch(28, 102, '#fff', '#94A3B8', 'Platted, no setting shown')}
  ${swatch(28, 128, '#E4F0D3', '#6E8B4E', 'Developer golf and club land', 'stroke-dasharray="4 3"')}
  ${swatch(28, 154, '#A9CBE3', '#5E8FB3', 'Lakes and water')}
  ${swatch(28, 180, '#CBDABF', '#6F8C5E', 'City-owned preserve land')}
  ${swatch(28, 206, '#E2E8F0', '#CBD5E1', 'Other Avenir home lots')}
  ${FACILITIES.map((f, i) => `<circle cx="338" cy="${30 + i * 28}" r="10" fill="${f.planned ? '#fff' : '#0B1929'}" stroke="#0B1929" stroke-width="2" ${f.planned ? 'stroke-dasharray="4 3"' : ''}/><text x="338" y="${34.5 + i * 28}" text-anchor="middle" font-size="12" font-weight="700" fill="${f.planned ? '#0B1929' : '#fff'}">${f.n}</text><text x="358" y="${35 + i * 28}">${f.name}</text>`).join('\n  ')}
  <text x="28" y="270" font-size="13" fill="#475569">Dashed circle: not open on December 4, 2026. Facility positions and settings follow the developer plan dated November 23, 2026,</text>
  <text x="28" y="289" font-size="13" fill="#475569">matched to county lot numbers. Parcels and roads: Palm Beach County GIS. Lake outlines: traced from the county's 2026 aerial.</text>
  <text x="28" y="308" font-size="13" fill="#475569">Approximate, not a survey, and not a promise of any view.</text>
</g>
</svg>
`

const data = {
  retrieved: new Date().toISOString().slice(0, 10),
  sources: { parcels: PARCELS, water: WATER, centerline: CENTERLINE },
  platParcels: pn.length,
  pods,
  settings,
  facilities: FACILITIES.map((f) => ({ n: f.n, name: f.name, planned: Boolean(f.planned) })),
  homeLots: pods.reduce((s, p) => s + p.lots, 0),
  golfTractAcres: Math.round(pnLarge[0].attributes.ACRES),
}
writeFileSync(new URL('../src/lib/pantherNationalData.generated.json', import.meta.url), JSON.stringify(data, null, 1) + '\n')
mkdirSync(new URL('../public/images/panther-national/', import.meta.url), { recursive: true })
writeFileSync(new URL('../public/images/panther-national/panther-national-map.svg', import.meta.url), svg)
console.log(data)
console.log(JSON.stringify(settings))
console.log(`map ${W}x${TOTAL}, ${(svg.length / 1024).toFixed(0)} KB`)
