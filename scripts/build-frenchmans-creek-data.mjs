// Builds the county-record counts and the two static maps for
// /communities/frenchmans-creek. Counts and shapes come from Palm Beach County
// GIS on the day the script runs.
//
//   node scripts/build-frenchmans-creek-data.mjs
//
// Writes:
//   src/lib/frenchmansCreekData.generated.json
//   public/images/frenchmans-creek/frenchmans-creek-map.svg        community map
//   public/images/frenchmans-creek/frenchmans-creek-beach-inset.svg  Juno Beach inset
//
// HOW THE COMMUNITY IS DEFINED
//   Every Property Appraiser parcel whose recorded plat (SUBDIV_NAME) starts
//   "FRENCHMANS CREEK". The "MARINA" and "YACHT CLUB" parcels on Donald Ross Road
//   carry the name but belong to a different owner, so they are outlined and
//   labelled apart. The Azure condominium, Frenchman's Reserve and Frenchman's
//   Harbor are not in these plats.
//
// CANAL LOTS
//   A home lot is shaded as a canal lot when it is in the northeast part of the
//   community and a corner of its parcel is within 8 metres of a county-mapped
//   CANAL or ICWW polygon. It does NOT say the lot has a dock or what boat the
//   water will take.
//
// COURSE LABELS
//   The county maps the golf land without course names. North and South label
//   positions follow third-party GPS hole coordinates (18Birdies, checked
//   against published scorecards): the North Course lies generally north of the
//   clubhouse, the South Course generally south. They are labels, not outlines.
import { mkdirSync, writeFileSync } from 'node:fs'

const GIS = 'https://gis.pbcgov.org/arcgis/rest/services'
const PARCELS = `${GIS}/Parcels/PARCEL_INFO/MapServer/4`
const WATER = `${GIS}/ENG/WATER/MapServer/34`
const CENTERLINE = `${GIS}/ENG/CENTERLINE/MapServer/0`

const MAIN = { w: -80.0962, e: -80.0680, s: 26.8668, n: 26.8845 }
const INSET = { w: -80.0985, e: -80.0440, s: 26.8625, n: 26.8870 }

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

const FIELDS = 'PARCEL_NUMBER,ACRES,OWNER_NAME1,SITE_ADDR_STR,STREET_NAME,MUNICIPALITY,SUBDIV_NAME,PROPERTY_USE'
const [parcels, beachClub, water, roads, insetWater, insetRoads, shoreParcels] = await Promise.all([
  query(PARCELS, { where: "SUBDIV_NAME LIKE 'FRENCHMANS CREEK%'", outFields: FIELDS, returnGeometry: 'true' }),
  query(PARCELS, { where: "SITE_ADDR_STR LIKE '400 CELESTIAL%'", outFields: FIELDS, returnGeometry: 'true' }),
  query(WATER, { ...envelope(MAIN), where: '1=1', outFields: 'OBJECTID,TYPE', returnGeometry: 'true' }),
  query(CENTERLINE, { ...envelope(MAIN), where: '1=1', outFields: 'STREET', returnGeometry: 'true' }),
  query(WATER, { ...envelope(INSET), where: '1=1', outFields: 'OBJECTID,TYPE', returnGeometry: 'true' }),
  query(CENTERLINE, { ...envelope(INSET), where: '1=1', outFields: 'STREET', returnGeometry: 'true' }),
  // Parcels near the ocean: their eastern edge draws the shoreline in the inset.
  query(PARCELS, { ...envelope({ ...INSET, w: -80.0580 }), where: '1=1', outFields: 'PARCEL_NUMBER', returnGeometry: 'true' }),
])
if (parcels.length < 600) throw new Error(`Only ${parcels.length} parcels returned; the county layer or the plat filter has changed`)
const club = beachClub.find((p) => /FRENCHMANS CREEK/.test(p.attributes.OWNER_NAME1 ?? ''))
if (!club) throw new Error('400 Celestial Way is no longer recorded to Frenchman’s Creek')

// ── Counts ───────────────────────────────────────────────────────────────

const propertyUse = (p) => p.attributes.PROPERTY_USE
const isHome = (p) => propertyUse(p) === 'SINGLE FAMILY' || propertyUse(p) === 'TOWNHOUSE'
const townhomes = parcels.filter((p) => propertyUse(p) === 'TOWNHOUSE')
const centre = (rings) => {
  const ring = rings[0]
  const sum = ring.reduce((a, [x, y]) => [a[0] + x, a[1] + y], [0, 0])
  return [sum[0] / ring.length, sum[1] / ring.length]
}

const M_LAT = 111_320
const M_LNG = M_LAT * Math.cos((26.875 * Math.PI) / 180)
const metres = (a, b) => Math.hypot((a[0] - b[0]) * M_LNG, (a[1] - b[1]) * M_LAT)

const golfParcels = parcels.filter((p) => propertyUse(p) === 'GOLF COURSE')
const mainGolf = golfParcels.sort((a, b) => b.attributes.ACRES - a.attributes.ACRES)[0]
const CLUBHOUSE = [-80.0870, 26.8753] // building position read from the county 2026 aerial
const BRIDGE = [-80.075425, 26.880147] // National Bridge Inventory 934135

const beach = centre(club.geometry.rings)
const beachMiles = Math.round((metres(CLUBHOUSE, beach) / 1609.344) * 10) / 10

const counts = {
  homes: parcels.filter(isHome).length,
  townhomes: townhomes.length,
  vacant: parcels.filter((p) => propertyUse(p) === 'VACANT').length,
  golfAcres: Math.round(golfParcels.reduce((s, p) => s + (Number(p.attributes.ACRES) || 0), 0)),
  beachMiles,
}
if (!mainGolf) throw new Error('No golf course parcel')

// ── Canal lots ───────────────────────────────────────────────────────────

const navigable = water.filter((f) => /^(CANAL|ICWW)$/.test(f.attributes.TYPE))
const segments = []
for (const f of navigable) for (const ring of f.geometry.rings) for (let i = 1; i < ring.length; i++) segments.push([ring[i - 1], ring[i]])
function metresToWater(rings) {
  let best = Infinity
  for (const pt of rings[0]) {
    const px = pt[0] * M_LNG
    const py = pt[1] * M_LAT
    for (const [a, b] of segments) {
      const x1 = a[0] * M_LNG
      const y1 = a[1] * M_LAT
      const dx = b[0] * M_LNG - x1
      const dy = b[1] * M_LAT - y1
      const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / (dx * dx + dy * dy || 1)))
      best = Math.min(best, Math.hypot(px - x1 - t * dx, py - y1 - t * dy))
    }
  }
  return best
}
const canalLot = new Set(
  parcels
    .filter((p) => {
      if (!isHome(p) && propertyUse(p) !== 'VACANT') return false
      const [x, y] = centre(p.geometry.rings)
      return x > -80.0808 && y > 26.8745 && metresToWater(p.geometry.rings) <= 8
    })
    .map((p) => p.attributes.PARCEL_NUMBER),
)
counts.canalLots = canalLot.size

writeFileSync(
  new URL('../src/lib/frenchmansCreekData.generated.json', import.meta.url),
  JSON.stringify({ retrieved: new Date().toISOString().slice(0, 10), sources: { parcels: PARCELS, water: WATER, centerline: CENTERLINE }, counts }, null, 1) + '\n',
)

// ── Drawing helpers ──────────────────────────────────────────────────────

function projection(b, W) {
  const scale = W / ((b.e - b.w) * M_LNG)
  const H = Math.round((b.n - b.s) * M_LAT * scale)
  const X = (lng) => (lng - b.w) * M_LNG * scale
  const Y = (lat) => (b.n - lat) * M_LAT * scale
  const point = ([lng, lat]) => `${X(lng).toFixed(1)} ${Y(lat).toFixed(1)}`
  const path = (line) => line.map((c, i) => `${i ? 'L' : 'M'}${point(c)}`).join('')
  const shapes = (features) => [...new Set(features.flatMap((f) => f.geometry.rings.map((r) => path(r) + 'Z')))].join('')
  const text = (lng, lat, label, extra = '', deg = 0) =>
    `<text x="${X(lng).toFixed(1)}" y="${Y(lat).toFixed(1)}"${deg ? ` transform="rotate(${deg} ${X(lng).toFixed(1)} ${Y(lat).toFixed(1)})"` : ''} ${extra}>${label}</text>`
  return { scale, W, H, X, Y, path, shapes, text }
}
const FONT = `font-family="ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"`
const roadPaths = (list, p, test) => list.filter((f) => test(f.attributes.STREET)).flatMap((f) => f.geometry.paths.map(p.path)).join('')

// ── Community map ────────────────────────────────────────────────────────

const m = projection(MAIN, 1000)
const residential = parcels.filter((p) => isHome(p) || propertyUse(p) === 'VACANT')
const canalHomes = residential.filter((p) => canalLot.has(p.attributes.PARCEL_NUMBER))
const townHomes = residential.filter((p) => propertyUse(p) === 'TOWNHOUSE' && !canalLot.has(p.attributes.PARCEL_NUMBER))
const otherHomes = residential.filter((p) => !canalHomes.includes(p) && !townHomes.includes(p))
const marina = parcels.filter((p) => /MARINA|YACHT CLUB/.test(p.attributes.SUBDIV_NAME))

const MAJOR = /^(Donald Ross Rd|Alternate A1A|S Alternate A1A|Prosperity Farms Rd|Hood Rd)$/
const communityStreets = new Set(residential.map((p) => p.attributes.STREET_NAME).filter(Boolean))
communityStreets.add('TOURNAMENT')
communityStreets.add('FRENCHMANS CREEK')
const SUFFIX = / (Dr|Ln|Way|Ct|Cir|Isle|Ter|Blvd|Rd)( [NSEW])?$/
const isInternal = (name) => communityStreets.has(name.replace(SUFFIX, '').toUpperCase()) && !MAJOR.test(name) && !/Monet Ter|Calais Cir|Monaco (Ter|Cir)|Savoie/.test(name)

const street = (lng, lat, label, deg = 0) => m.text(lng, lat, label, 'text-anchor="middle"', deg)
const pinMain = (pt, label, dx, dy, anchor = 'start') => `
  <rect x="${(m.X(pt[0]) - 7).toFixed(1)}" y="${(m.Y(pt[1]) - 7).toFixed(1)}" width="14" height="14" fill="#0B1929" stroke="#fff" stroke-width="2" paint-order="normal"/>
  <text x="${(m.X(pt[0]) + dx).toFixed(1)}" y="${(m.Y(pt[1]) + dy).toFixed(1)}" text-anchor="${anchor}" font-weight="700" font-size="17">${label}</text>`
const quarter = 402.336 * m.scale

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${m.W} ${m.H}" width="${m.W}" height="${m.H}" ${FONT} font-size="14" fill="#0B1929">
<title>Frenchman’s Creek, Palm Beach Gardens: golf courses, clubhouse, streets, canals and home lots</title>
<rect width="${m.W}" height="${m.H}" fill="#F8FAFC"/>
<path d="${m.shapes(golfParcels)}" fill="#D5E5C8"/>
<path d="${m.shapes(water.filter((f) => !/^(CANAL|ICWW)$/.test(f.attributes.TYPE)))}" fill="#D9E8F2"/>
<path d="${m.shapes(navigable)}" fill="#9CC3DF"/>
<path d="${m.shapes(otherHomes)}" fill="#F1DFAE" stroke="#B8975A" stroke-width="0.6"/>
<path d="${m.shapes(townHomes)}" fill="#E6B8A2" stroke="#A8664A" stroke-width="0.6"/>
<path d="${m.shapes(canalHomes)}" fill="#C9D3E6" stroke="#4E659A" stroke-width="0.8"/>
<path d="${m.shapes(marina)}" fill="none" stroke="#0B1929" stroke-width="1.6" stroke-dasharray="5 4"/>
<path d="${roadPaths(roads, m, (n) => MAJOR.test(n))}" fill="none" stroke="#64748B" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="${roadPaths(roads, m, isInternal)}" fill="none" stroke="#8A6E33" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" opacity="0.8"/>
<g paint-order="stroke" stroke="#F8FAFC" stroke-width="4" stroke-linejoin="round">
  <g fill="#475569" font-weight="600" font-size="15">
    ${street(-80.0800, 26.8832, 'Donald Ross Road')}
    ${street(-80.0955, 26.8725, 'Alternate A1A', -88)}
    ${street(-80.0746, 26.8716, 'Prosperity Farms Road', 74)}
  </g>
  <g fill="#5B471C" font-size="12.5" font-weight="600">
    ${street(-80.0862, 26.8789, 'Tournament Dr', -90)}
    ${street(-80.0884, 26.8811, 'Parc Dr')}
    ${street(-80.0916, 26.8801, 'Rivoli Dr')}
    ${street(-80.0905, 26.8815, 'Le Havre Dr')}
    ${street(-80.0841, 26.8826, 'Degas Dr')}
    ${street(-80.0795, 26.8820, 'Le Bateau')}
    ${street(-80.0761, 26.8793, 'Rhone Dr', -20)}
    ${street(-80.0756, 26.8755, 'Marseilles Dr')}
    ${street(-80.0746, 26.8773, 'Calais Dr', -55)}
    ${street(-80.0723, 26.8801, 'La Porte Dr')}
    ${street(-80.0806, 26.8747, 'Miro Dr')}
    ${street(-80.0815, 26.8730, 'Burgundy Dr')}
    ${street(-80.0921, 26.8678, 'Toulouse Dr')}
    ${street(-80.0928, 26.8730, 'Provence Dr')}
    ${street(-80.0897, 26.8745, 'Verdun Dr')}
    ${street(-80.0892, 26.8708, 'Loire Ln')}
    ${street(-80.0833, 26.8676, 'Monet Dr')}
  </g>
  <g font-size="22" font-weight="700" letter-spacing="1" fill="#2F4A1E">
    ${m.text(-80.0832, 26.8768, 'NORTH COURSE', 'text-anchor="middle"')}
    ${m.text(-80.0852, 26.8719, 'SOUTH COURSE', 'text-anchor="middle"')}
  </g>
  <g fill="#33526E" font-style="italic" font-weight="600" font-size="15">
    ${m.text(-80.0772, 26.8774, 'Community canals', 'text-anchor="middle"', -62)}
    ${m.text(-80.0687, 26.8745, 'Intracoastal', 'text-anchor="middle"', 80)}
  </g>
  ${pinMain(CLUBHOUSE, 'Main clubhouse', 13, 6)}
  ${pinMain([-80.0728, 26.8805], 'Marina (separate owner)', 4, -24, 'middle')}
  <circle cx="${m.X(BRIDGE[0]).toFixed(1)}" cy="${m.Y(BRIDGE[1]).toFixed(1)}" r="8" fill="#B91C1C" stroke="#fff" stroke-width="2" paint-order="normal"/>
  ${m.text(-80.0754, 26.8838, 'Fixed bridge over canal', 'text-anchor="middle" font-weight="700" fill="#8F1414" font-size="15"')}
  <path d="M${m.X(-80.0754).toFixed(1)} ${(m.Y(26.8838) + 5).toFixed(1)} L${m.X(BRIDGE[0]).toFixed(1)} ${(m.Y(BRIDGE[1]) - 10).toFixed(1)}" stroke="#8F1414" stroke-width="1.5" paint-order="normal"/>
  ${m.text(-80.0713, 26.8672, 'Beach Club: about ' + beachMiles + ' miles east →', 'text-anchor="middle" font-weight="700" font-size="14"')}
</g>
<g font-size="14" stroke="#0B1929">
  <path d="M${m.W - 34} ${m.H - 120} l9 26 h-18 z"/><text x="${m.W - 34}" y="${m.H - 128}" text-anchor="middle" stroke="none" font-weight="700">N</text>
  <path d="M${(m.W - 30 - quarter).toFixed(1)} ${m.H - 56} h${quarter.toFixed(1)}" stroke-width="3"/>
  <text x="${(m.W - 30 - quarter).toFixed(1)}" y="${m.H - 65}" stroke="none">¼ mile</text>
</g>
</svg>
`

// ── Juno Beach inset ─────────────────────────────────────────────────────

const i = projection(INSET, 1000)
// Shoreline: the easternmost parcel vertex in each slice of latitude.
const SLICES = 40
const east = Array(SLICES).fill(null)
for (const p of shoreParcels) {
  for (const ring of p.geometry.rings) for (const [x, y] of ring) {
    const k = Math.floor(((y - INSET.s) / (INSET.n - INSET.s)) * SLICES)
    if (k >= 0 && k < SLICES && x < INSET.e && (east[k] === null || x > east[k])) east[k] = x
  }
}
const smooth = east.map((_, k) => { const w = east.slice(Math.max(0, k - 2), k + 3).filter((v) => v !== null).sort((a, b) => a - b); return w.length ? w[Math.floor(w.length / 2)] : null })
const shore = smooth.map((x, k) => (x === null ? null : [x, INSET.s + ((k + 0.5) / SLICES) * (INSET.n - INSET.s)])).filter(Boolean)
if (shore.length < SLICES * 0.8) throw new Error('Shoreline could not be drawn from parcels')
const ocean = i.path([[shore[0][0], INSET.s], ...shore, [shore.at(-1)[0], INSET.n], [INSET.e, INSET.n], [INSET.e, INSET.s]]) + 'Z'
const INSET_ROADS = /^(Donald Ross Rd|Alternate A1A|S Alternate A1A|Prosperity Farms Rd|US Highway 1|S US Highway 1|N US Highway 1|Ocean Dr|Celestial Way|Hood Rd)$/
const community = [...golfParcels, ...residential]
const cx = i.X(CLUBHOUSE[0])
const cy = i.Y(CLUBHOUSE[1])
const bx = i.X(beach[0])
const by = i.Y(beach[1])

const inset = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${i.W} ${i.H}" width="${i.W}" height="${i.H}" ${FONT} font-size="34" fill="#0B1929">
<title>Juno Beach inset: the Frenchman’s Creek community in Palm Beach Gardens and its Beach Club at 400 Celestial Way</title>
<rect width="${i.W}" height="${i.H}" fill="#F8FAFC"/>
<path d="${ocean}" fill="#9CC3DF"/>
<path d="${i.shapes(insetWater.filter((f) => /^(CANAL|ICWW)$/.test(f.attributes.TYPE)))}" fill="#9CC3DF"/>
<path d="${i.shapes(community)}" fill="#D9C58C"/>
<path d="${roadPaths(insetRoads, i, (n) => INSET_ROADS.test(n))}" fill="none" stroke="#64748B" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M${cx.toFixed(1)} ${cy.toFixed(1)} L${bx.toFixed(1)} ${by.toFixed(1)}" stroke="#0B1929" stroke-width="3" stroke-dasharray="10 8"/>
<rect x="${(cx - 10).toFixed(1)}" y="${(cy - 10).toFixed(1)}" width="20" height="20" fill="#0B1929" stroke="#fff" stroke-width="3"/>
<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="14" fill="#C9A961" stroke="#0B1929" stroke-width="4"/>
<g paint-order="stroke" stroke="#F8FAFC" stroke-width="7" stroke-linejoin="round" font-weight="700">
  ${i.text(-80.0840, 26.8727, 'Homes and golf', 'text-anchor="middle"')}
  ${i.text(-80.0840, 26.8692, 'Palm Beach Gardens', 'text-anchor="middle" font-weight="500"')}
  <text x="${(bx - 22).toFixed(1)}" y="${(by + 48).toFixed(1)}" text-anchor="end">Beach Club</text>
  <text x="${(bx - 22).toFixed(1)}" y="${(by + 86).toFixed(1)}" text-anchor="end" font-weight="500">400 Celestial Way</text>
  <text x="${(bx - 22).toFixed(1)}" y="${(by + 124).toFixed(1)}" text-anchor="end" font-weight="500">Juno Beach</text>
  <text x="${((cx + bx) / 2).toFixed(1)}" y="${((cy + by) / 2 - 16).toFixed(1)}" text-anchor="middle" font-size="30">about ${beachMiles} miles, straight line</text>
  ${i.text(-80.0780, 26.8840, 'Donald Ross Road', 'text-anchor="middle" font-size="28" font-weight="600" fill="#475569"')}
  ${i.text(-80.0444, 26.8641, 'Atlantic', 'text-anchor="end" font-style="italic" fill="#1F3B54" stroke="none"')}
</g>
</svg>
`

const dir = new URL('../public/images/frenchmans-creek/', import.meta.url)
mkdirSync(dir, { recursive: true })
writeFileSync(new URL('frenchmans-creek-map.svg', dir), svg)
writeFileSync(new URL('frenchmans-creek-beach-inset.svg', dir), inset)

console.log(counts, `main ${m.W}x${m.H} ${(svg.length / 1024) | 0} KB; inset ${i.W}x${i.H} ${(inset.length / 1024) | 0} KB`)
console.log('beach', beach, 'shore slices', shore.length)
