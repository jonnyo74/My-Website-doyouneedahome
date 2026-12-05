// Builds the county-record counts and the static map for /communities/eastpointe.
// Counts and shapes come from Palm Beach County GIS on the day the script runs.
//
//   node scripts/build-eastpointe-data.mjs
//
// Writes:
//   src/lib/eastpointeData.generated.json
//   public/images/eastpointe/eastpointe-map.svg
//
// HOW THE COMMUNITY IS DEFINED
//   Every Property Appraiser parcel whose recorded plat (SUBDIV_NAME) starts
//   "EASTPOINTE" (the Singer Island "EASTPOINTE COND" towers in Riviera Beach are
//   a different place and are excluded), plus the two condominiums inside the
//   gates: BRIARWOOD COND and PINEWOOD CONDS I & II.
//
// THE RESERVE
//   Plat "EASTPOINTE COUNTRY CLUB PUD PL 16". A lot counts as built when the
//   county classes it SINGLE FAMILY, and as builder-owned when the owner of
//   record is Pulte Home Company.
//
// LABELS THAT ARE NOT COUNTY DATA
//   * The county maps the golf land without course names. EAST and WEST label
//     positions follow the two published course addresses (East: the main
//     clubhouse, 13535 Eastpointe Boulevard; West: 13462 Crosspointe Drive).
//     They are labels, not outlines.
//   * Entrances are where a community street meets Donald Ross Road, Hood Road
//     or North Jog Road in the county centerline layer. The map does not say
//     which are staffed, resident-only or closed.
import { mkdirSync, writeFileSync } from 'node:fs'

const GIS = 'https://gis.pbcgov.org/arcgis/rest/services'
const PARCELS = `${GIS}/Parcels/PARCEL_INFO/MapServer/4`
const WATER = `${GIS}/ENG/WATER/MapServer/34`
const CENTERLINE = `${GIS}/ENG/CENTERLINE/MapServer/0`

const MAIN = { w: -80.1478, e: -80.1262, s: 26.8636, n: 26.8846 }
const envelope = (b) => ({ geometry: `${b.w},${b.s},${b.e},${b.n}`, geometryType: 'esriGeometryEnvelope', inSR: '4326', spatialRel: 'esriSpatialRelIntersects' })

async function query(base, params) {
  const all = []
  for (let offset = 0; ; ) {
    const body = new URLSearchParams({ f: 'json', outSR: '4326', geometryPrecision: '6', resultOffset: String(offset), resultRecordCount: '1000', orderByFields: 'OBJECTID', ...params })
    const res = await fetch(`${base}/query`, { method: 'POST', body })
    if (!res.ok) throw new Error(`${res.status} ${base}`)
    const json = await res.json()
    if (json.error) throw new Error(`${base}: ${JSON.stringify(json.error)}`)
    all.push(...json.features)
    if (!json.features.length || !json.exceededTransferLimit) break
    offset += json.features.length
  }
  return all
}

// ── Fetch ────────────────────────────────────────────────────────────────

const WHERE = "(SUBDIV_NAME LIKE 'EASTPOINTE%' AND SUBDIV_NAME NOT LIKE 'EASTPOINTE COND%') OR SUBDIV_NAME LIKE 'BRIARWOOD COND%' OR SUBDIV_NAME LIKE 'PINEWOOD CONDS I %'"
const FIELDS = 'PARCEL_NUMBER,ACRES,OWNER_NAME1,SITE_ADDR_STR,STREET_NAME,SUBDIV_NAME,PROPERTY_USE'
const [parcels, water, roads] = await Promise.all([
  query(PARCELS, { where: WHERE, outFields: FIELDS, returnGeometry: 'true' }),
  query(WATER, { ...envelope(MAIN), where: '1=1', outFields: 'OBJECTID,TYPE', returnGeometry: 'true' }),
  query(CENTERLINE, { ...envelope(MAIN), where: '1=1', outFields: 'STREET', returnGeometry: 'true' }),
])
if (parcels.length < 900) throw new Error(`Only ${parcels.length} parcels returned; the county layer or the plat filter has changed`)

// ── Counts ───────────────────────────────────────────────────────────────

const use = (p) => p.attributes.PROPERTY_USE
const plat = (p) => p.attributes.SUBDIV_NAME ?? ''
const isReserve = (p) => /PUD PL 16$/.test(plat(p)) && (use(p) === 'SINGLE FAMILY' || use(p) === 'VACANT')
const isCondo = (p) => use(p) === 'CONDOMINIUM'
const houses = parcels.filter((p) => use(p) === 'SINGLE FAMILY' && !isReserve(p))
const townhomes = parcels.filter((p) => use(p) === 'TOWNHOUSE')
const condos = parcels.filter(isCondo)
const reserve = parcels.filter(isReserve)
const golf = parcels.filter((p) => use(p) === 'GOLF COURSE')
const common = parcels.filter((p) => use(p) === 'RESIDENTIAL COMMON AREA/ELEMENT' && Number(p.attributes.ACRES) >= 1)

const counts = {
  houses: houses.length,
  townhomes: townhomes.length,
  briarwoodCondos: condos.filter((p) => /^BRIARWOOD/.test(plat(p))).length,
  pinewoodCondos: condos.filter((p) => /^PINEWOOD/.test(plat(p))).length,
  reserveLots: reserve.length,
  reserveBuilt: reserve.filter((p) => use(p) === 'SINGLE FAMILY').length,
  reserveBuilderOwned: reserve.filter((p) => /^PULTE/.test(p.attributes.OWNER_NAME1 ?? '')).length,
  golfAcres: Math.round(golf.reduce((s, p) => s + (Number(p.attributes.ACRES) || 0), 0)),
}
counts.residences = counts.houses + counts.townhomes + counts.briarwoodCondos + counts.pinewoodCondos + counts.reserveLots
if (counts.reserveLots < 60 || counts.reserveLots > 90) throw new Error(`Reserve plat returned ${counts.reserveLots} lots`)

writeFileSync(
  new URL('../src/lib/eastpointeData.generated.json', import.meta.url),
  JSON.stringify({ retrieved: new Date().toISOString().slice(0, 10), sources: { parcels: PARCELS, water: WATER, centerline: CENTERLINE }, counts }, null, 1) + '\n',
)

// ── Drawing ──────────────────────────────────────────────────────────────

const M_LAT = 111_320
const M_LNG = M_LAT * Math.cos((26.874 * Math.PI) / 180)
const W = 1000
const scale = W / ((MAIN.e - MAIN.w) * M_LNG)
const H = Math.round((MAIN.n - MAIN.s) * M_LAT * scale)
const X = (lng) => (lng - MAIN.w) * M_LNG * scale
const Y = (lat) => (MAIN.n - lat) * M_LAT * scale
const point = ([lng, lat]) => `${X(lng).toFixed(1)} ${Y(lat).toFixed(1)}`
const path = (line) => line.map((c, i) => `${i ? 'L' : 'M'}${point(c)}`).join('')
const shapes = (features) => [...new Set(features.flatMap((f) => f.geometry.rings.map((r) => path(r) + 'Z')))].join('')
const text = (lng, lat, label, extra = '', deg = 0) =>
  `<text x="${X(lng).toFixed(1)}" y="${Y(lat).toFixed(1)}"${deg ? ` transform="rotate(${deg} ${X(lng).toFixed(1)} ${Y(lat).toFixed(1)})"` : ''} ${extra}>${label}</text>`
const FONT = `font-family="ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"`

const MAJOR = /^(Donald Ross Rd|Hood Rd|N Jog Rd)$/
const HIGHWAY = /Floridas Tpke|Interstate 95|95 (from|to) /
const SUFFIX = / (Dr|Ln|Way|Ct|Cir|Pl|St|Blvd|Rd|Ave)$/
const communityStreets = new Set(parcels.map((p) => p.attributes.STREET_NAME).filter(Boolean))
for (const s of ['EASTPOINTE', 'CROSS POINTE', 'S PINE', 'CELADON']) communityStreets.add(s)
const isInternal = (name) => !MAJOR.test(name) && !HIGHWAY.test(name) && communityStreets.has(name.replace(SUFFIX, '').toUpperCase())
const roadPaths = (test) => roads.filter((f) => test(f.attributes.STREET ?? '')).flatMap((f) => f.geometry.paths.map(path)).join('')

// Entrances: an internal street vertex within 25 m of a perimeter road.
const metres = (a, b) => Math.hypot((a[0] - b[0]) * M_LNG, (a[1] - b[1]) * M_LAT)
const majorPts = roads.filter((f) => MAJOR.test(f.attributes.STREET ?? '')).flatMap((f) => f.geometry.paths.flat())
const entrances = []
for (const f of roads.filter((r) => isInternal(r.attributes.STREET ?? ''))) {
  for (const line of f.geometry.paths) for (const end of [line[0], line.at(-1)]) {
    if (majorPts.some((m) => metres(m, end) < 25) && !entrances.some((e) => metres(e.at, end) < 80)) entrances.push({ at: end, street: f.attributes.STREET })
  }
}
if (entrances.length < 3) throw new Error(`Only ${entrances.length} entrances found`)

const CLUBHOUSE = [-80.13537, 26.87717] // 13535 Eastpointe Boulevard (building position, OpenStreetMap)
const centre = (rings) => { const r = rings[0]; const s = r.reduce((a, [x, y]) => [a[0] + x, a[1] + y], [0, 0]); return [s[0] / r.length, s[1] / r.length] }
// The pools on the 13462 Cross Pointe Drive club parcel (position from OpenStreetMap,
// checked against the county parcel at that address).
const WEST_CLUB = [-80.13824, 26.87412]
const reserveCentre = centre([reserve.flatMap((p) => p.geometry.rings[0])])

const street = (lng, lat, label, deg = 0) => text(lng, lat, label, 'text-anchor="middle"', deg)
const pin = (pt, lines, dx, dy, anchor = 'start') => `
  <rect x="${(X(pt[0]) - 7).toFixed(1)}" y="${(Y(pt[1]) - 7).toFixed(1)}" width="14" height="14" fill="#0B1929" stroke="#fff" stroke-width="2" paint-order="normal"/>
  ${lines.map((l, i) => `<text x="${(X(pt[0]) + dx).toFixed(1)}" y="${(Y(pt[1]) + dy + i * 19).toFixed(1)}" text-anchor="${anchor}" font-weight="${i ? 500 : 700}" font-size="${i ? 14 : 16}">${l}</text>`).join('')}`
const quarter = 402.336 * scale

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" ${FONT} font-size="14" fill="#0B1929">
<title>Eastpointe Country Club, Palm Beach Gardens: golf land, clubhouses, the Reserve, condominiums, streets, lakes and entrances</title>
<rect width="${W}" height="${H}" fill="#F8FAFC"/>
<path d="${shapes(common)}" fill="#E6EFDD"/>
<path d="${shapes(golf)}" fill="#CFE2BF"/>
<path d="${shapes(water)}" fill="#BCD7EA"/>
<path d="${shapes(houses)}" fill="#F1DFAE" stroke="#B8975A" stroke-width="0.6"/>
<path d="${shapes(townhomes)}" fill="#E6B8A2" stroke="#A8664A" stroke-width="0.6"/>
<path d="${shapes(condos)}" fill="#C9B8DC" stroke="#6B4E96" stroke-width="0.8"/>
<path d="${shapes(reserve)}" fill="#BFD0EA" stroke="#3F5C99" stroke-width="0.8"/>
<path d="${roadPaths((n) => HIGHWAY.test(n))}" fill="none" stroke="#94A3B8" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
<path d="${roadPaths((n) => MAJOR.test(n))}" fill="none" stroke="#64748B" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="${roadPaths(isInternal)}" fill="none" stroke="#8A6E33" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" opacity="0.8"/>
${entrances.map((e) => `<circle cx="${X(e.at[0]).toFixed(1)}" cy="${Y(e.at[1]).toFixed(1)}" r="8" fill="#C9A961" stroke="#0B1929" stroke-width="2.5"/>`).join('')}
<g paint-order="stroke" stroke="#F8FAFC" stroke-width="4" stroke-linejoin="round">
  <g fill="#475569" font-weight="600" font-size="15">
    ${street(-80.1372, 26.8838, 'Donald Ross Road')}
    ${street(-80.1372, 26.8642, 'Hood Road')}
    ${street(-80.1462, 26.8712, 'North Jog Road', -90)}
    ${street(-80.1296, 26.8752, 'Florida’s Turnpike', -78)}
    ${street(-80.1271, 26.8790, 'I-95', -70)}
  </g>
  <g fill="#5B471C" font-size="12.5" font-weight="600">
    ${street(-80.1352, 26.8700, 'Eastpointe Blvd', -62)}
    ${street(-80.1329, 26.8792, 'Eastpointe Way', -72)}
    ${street(-80.1404, 26.8762, 'Cross Pointe Dr', -78)}
    ${street(-80.1383, 26.8762, 'Eastpointe Pines St', -20)}
    ${street(-80.1392, 26.8693, 'Touchstone Pl', -32)}
    ${street(-80.1419, 26.8672, 'Briarlake')}
    ${street(-80.1331, 26.8722, 'Brandon St')}
    ${street(-80.1318, 26.8696, 'Bonnette Dr', -70)}
    ${street(-80.1373, 26.8800, 'Sand Crane Dr', -40)}
    ${street(-80.1447, 26.8792, 'Dalrada Ave', -90)}
  </g>
  <g font-size="21" font-weight="700" letter-spacing="1" fill="#2F4A1E">
    ${text(-80.1352, 26.8748, 'EAST COURSE', 'text-anchor="middle"')}
    ${text(-80.1408, 26.8716, 'WEST COURSE', 'text-anchor="middle"')}
  </g>
  ${pin(CLUBHOUSE, ['Main clubhouse', '13535 Eastpointe Blvd'], 13, 4)}
  ${pin(WEST_CLUB, ['The Pointe area', '13462 Crosspointe Dr'], -13, -18, 'end')}
  ${text(reserveCentre[0] + 0.0012, reserveCentre[1] + 0.0003, 'Reserve at', 'text-anchor="start" font-weight="700" font-size="15" fill="#2B4378"')}
  ${text(reserveCentre[0] + 0.0012, reserveCentre[1] - 0.00022, 'Eastpointe', 'text-anchor="start" font-weight="700" font-size="15" fill="#2B4378"')}
</g>
<g font-size="14" stroke="#0B1929">
  <path d="M${W - 34} ${H - 120} l9 26 h-18 z"/><text x="${W - 34}" y="${H - 128}" text-anchor="middle" stroke="none" font-weight="700">N</text>
  <path d="M${(W - 30 - quarter).toFixed(1)} ${H - 56} h${quarter.toFixed(1)}" stroke-width="3"/>
  <text x="${(W - 30 - quarter).toFixed(1)}" y="${H - 65}" stroke="none">¼ mile</text>
</g>
</svg>
`

const dir = new URL('../public/images/eastpointe/', import.meta.url)
mkdirSync(dir, { recursive: true })
writeFileSync(new URL('eastpointe-map.svg', dir), svg)
console.log(counts, `map ${W}x${H} ${(svg.length / 1024) | 0} KB`)
console.log('entrances', entrances.map((e) => `${e.street} ${e.at.map((v) => v.toFixed(4))}`))
console.log('west club pin', WEST_CLUB, 'reserve', reserveCentre)
