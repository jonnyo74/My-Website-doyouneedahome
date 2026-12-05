// Builds the county-record data and the static map for /communities/jupiter-country-club.
// Every count, size, street setting and shape comes from Palm Beach County GIS
// and the Property Appraiser on the day the script runs.
//
//   node scripts/build-jupiter-country-club-data.mjs [pao-cache.json]
//
// The Property Appraiser pages are read one parcel at a time (about four
// minutes). Pass a cache file to resume or to rebuild the map without re-reading.
//
// Writes:
//   src/lib/jupiterCountryClubData.generated.json
//   public/images/jupiter-country-club/jupiter-country-club-map.svg
//
// HOW THE COMMUNITY IS DEFINED
//   Every parcel whose recorded plat (SUBDIV_NAME) begins "JUPITER COUNTRY CLUB",
//   plus three parcels north of Indiantown Road that the county shows as owned by
//   the club company (the Grand Clubhouse, practice ground and golf holes).
//   The homes north of Indiantown beside those parcels are Sonoma Isles and are
//   not part of this community.
//
// LANDMARKS (checked 2026-12-04 on the county's 2026 aerial, not derived from
// parcels): gatehouse on Cortona Boulevard; Grand Clubhouse at the club's
// published address, 300 Marsala Court; the practice ground east of it; the
// Sports Club building and pools beside the southern roundabout; the Har-Tru and
// pickleball courts next to them.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const GIS = 'https://gis.pbcgov.org/arcgis/rest/services'
const PARCELS = `${GIS}/Parcels/PARCEL_INFO/MapServer/4`
const WATER = `${GIS}/ENG/WATER/MapServer/34`
const CENTERLINE = `${GIS}/ENG/CENTERLINE/MapServer/0`
const PAO = 'https://pbcpao.gov/Property/Details?parcelId='

const WEST = -80.1682
const EAST = -80.1512
const SOUTH = 26.9162
const NORTH = 26.9428
const envelope = { geometry: `${WEST},${SOUTH},${EAST},${NORTH}`, geometryType: 'esriGeometryEnvelope', inSR: '4326', spatialRel: 'esriSpatialRelIntersects' }
const NORTH_PARCELS = ['30424032020000020', '30424032020040010', '30424032020180000']

const LANDMARKS = {
  gate: [-80.16216, 26.9337],
  clubhouse: [-80.16165, 26.93964],
  practice: [-80.15945, 26.93946],
  sportsClub: [-80.15818, 26.92392],
  courts: [-80.1596, 26.92318],
}

async function query(base, params) {
  const all = []
  for (let offset = 0; ; ) {
    const body = new URLSearchParams({ f: 'json', outSR: '4326', geometryPrecision: '6', resultOffset: String(offset), resultRecordCount: '1000', orderByFields: 'OBJECTID', ...params })
    const res = await fetch(`${base}/query`, { method: 'POST', body })
    if (!res.ok) throw new Error(`${res.status} ${base}`)
    const json = await res.json()
    if (json.error) throw new Error(`${base}: ${JSON.stringify(json.error)}`)
    all.push(...json.features)
    if (!json.exceededTransferLimit) break
    offset += json.features.length
  }
  return all
}

const parcelFields = 'PARCEL_NUMBER,ACRES,OWNER_NAME1,STREET_NUMBER,STREET_NAME,STREET_SUFFIX_ABBR,MUNICIPALITY,SUBDIV_NAME,PROPERTY_USE'
const [parcels, north, water, roads] = await Promise.all([
  query(PARCELS, { where: "UPPER(SUBDIV_NAME) LIKE 'JUPITER COUNTRY CLUB%'", outFields: parcelFields, returnGeometry: 'true' }),
  query(PARCELS, { where: `PARCEL_NUMBER IN (${NORTH_PARCELS.map((p) => `'${p}'`)})`, outFields: parcelFields, returnGeometry: 'true' }),
  query(WATER, { ...envelope, where: '1=1', outFields: 'OBJECTID,TYPE', returnGeometry: 'true' }),
  query(CENTERLINE, { ...envelope, where: '1=1', outFields: 'STREET', returnGeometry: 'true' }),
])

const use = (p) => p.attributes.PROPERTY_USE
const owner = (p) => String(p.attributes.OWNER_NAME1)
const single = parcels.filter((p) => use(p) === 'SINGLE FAMILY')
const condos = parcels.filter((p) => use(p) === 'CONDOMINIUM')
const golfParcels = parcels.filter((p) => use(p) === 'GOLF COURSE')
const clubLand = [...parcels.filter((p) => owner(p).startsWith('JUPITER CC') && use(p) !== 'GOLF COURSE'), ...north]
const hoaLand = parcels.filter((p) => owner(p).startsWith('JUPITER COUNTRY CLUB HOA'))
if (single.length < 400 || condos.length < 140 || !golfParcels.length || north.length !== NORTH_PARCELS.length)
  throw new Error(`Got ${single.length} single-family, ${condos.length} condo, ${golfParcels.length} golf, ${north.length} north parcels; the county layer or the plat filter has changed`)
if (north.some((p) => !/JUPITER (COUNTRY CLUB )?CC|JUPITER COUNTRY CLUB/.test(owner(p))))
  throw new Error(`A north parcel is no longer owned by the club company: ${north.map(owner)}`)
const lakes = water.filter((f) => /^(LAKE|POND)$/.test(f.attributes.TYPE))
const canals = water.filter((f) => f.attributes.TYPE === 'CANAL')

// ── Property Appraiser: living area and year built ───────────────────────

const cacheFile = process.argv[2]
const cache = cacheFile && existsSync(cacheFile) ? JSON.parse(readFileSync(cacheFile)) : {}
const wait = (ms) => new Promise((r) => setTimeout(r, ms))
let read = 0
for (const p of [...single, ...condos]) {
  const id = p.attributes.PARCEL_NUMBER
  if (cache[id]) continue
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const html = await (await fetch(PAO + id)).text()
      const text = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, '\n').replace(/\n\s*\n+/g, '\n').replace(/^\s+/gm, '')
      const get = (label) => (text.match(new RegExp(`${label}\n([^\n]+)`)) ?? [])[1]?.trim()
      const row = { area: Number(String(get('Area Under Air')).replace(/,/g, '')) || null, year: Number(get('Year Built')) || null, stories: Number(get('Stories')) || null }
      if (!row.area && attempt < 3) { await wait(3000); continue }
      cache[id] = row
      break
    } catch { await wait(5000) }
  }
  if (cacheFile && ++read % 25 === 0) writeFileSync(cacheFile, JSON.stringify(cache))
  await wait(350)
}
if (cacheFile) writeFileSync(cacheFile, JSON.stringify(cache))

// ── Geometry ─────────────────────────────────────────────────────────────

const M_LAT = 111_320
const M_LNG = M_LAT * Math.cos((((SOUTH + NORTH) / 2) * Math.PI) / 180)

// ── Street rows ──────────────────────────────────────────────────────────

const SUFFIX = { DR: 'Drive', CT: 'Court', BLVD: 'Boulevard' }
const title = (s) => s.toLowerCase().replace(/\b[a-z]/g, (c) => c.toUpperCase())
const streetName = (a) => `${title(a.STREET_NAME)} ${SUFFIX[a.STREET_SUFFIX_ABBR] ?? title(a.STREET_SUFFIX_ABBR ?? '')}`.trim()
const num = (a, b) => a - b
const median = (list) => {
  const s = [...list].sort(num)
  const h = s.length >> 1
  return s.length % 2 ? s[h] : Math.round((s[h - 1] + s[h]) / 2)
}

function summarize(features) {
  const rows = features.map((p) => cache[p.attributes.PARCEL_NUMBER]).filter(Boolean)
  const areas = rows.map((r) => r.area).filter(Boolean)
  const years = rows.map((r) => r.year).filter(Boolean)
  return {
    parcels: features.length,
    sized: areas.length,
    areaMin: Math.min(...areas),
    areaMedian: median(areas),
    areaMax: Math.max(...areas),
    yearMin: Math.min(...years),
    yearMax: Math.max(...years),
    oneStory: rows.filter((r) => r.stories === 1).length,
    twoStory: rows.filter((r) => r.stories === 2).length,
  }
}

const byStreet = new Map()
for (const p of [...single, ...condos]) {
  const name = streetName(p.attributes)
  byStreet.set(name, [...(byStreet.get(name) ?? []), p])
}
const streets = [...byStreet].map(([name, list]) => {
  const type = use(list[0]) === 'CONDOMINIUM' ? 'condo' : 'single'
  const numbers = list.map((p) => Number(p.attributes.STREET_NUMBER)).filter(Boolean)
  const row = { name, type, ...summarize(list), numberMin: Math.min(...numbers), numberMax: Math.max(...numbers) }
  return row
}).sort((a, b) => b.parcels - a.parcels || a.name.localeCompare(b.name))

const retrieved = new Date().toISOString().slice(0, 10)
const data = {
  retrieved,
  sources: { parcels: PARCELS, water: WATER, centerline: CENTERLINE, appraiser: PAO },
  municipalities: [...new Set([...single, ...condos].map((p) => p.attributes.MUNICIPALITY))],
  singleFamily: summarize(single),
  condominium: summarize(condos),
  homes: single.length + condos.length,
  golfAcres: Math.round([...golfParcels].reduce((n, p) => n + Number(p.attributes.ACRES), 0)),
  northClubAcres: Math.round(north.reduce((n, p) => n + Number(p.attributes.ACRES), 0)),
  streets,
  /** Every county home address, for checking listing feeds against. */
  addresses: [...new Set([...single, ...condos].map((p) => `${Number(p.attributes.STREET_NUMBER)} ${streetName(p.attributes)}`))].sort(),
}
writeFileSync(new URL('../src/lib/jupiterCountryClubData.generated.json', import.meta.url), JSON.stringify(data) + '\n')

// ── Static map ───────────────────────────────────────────────────────────

const W = 1000
const SCALE = W / ((EAST - WEST) * M_LNG)
const H = Math.round((NORTH - SOUTH) * M_LAT * SCALE)
const X = (lng) => +((lng - WEST) * M_LNG * SCALE).toFixed(1)
const Y = (lat) => +((NORTH - lat) * M_LAT * SCALE).toFixed(1)
const ringPath = (r) => r.map(([x, y], i) => `${i ? 'L' : 'M'}${X(x)} ${Y(y)}`).join('') + 'Z'
const linePath = (l) => l.map(([x, y], i) => `${i ? 'L' : 'M'}${X(x)} ${Y(y)}`).join('')
const shapes = (features) => [...new Set(features.flatMap((f) => f.geometry.rings.map(ringPath)))].join('')

const INSIDE = ['Cortona Blvd', 'Tresana Blvd', 'Marsala Ct', 'Carina Dr', 'Carmela Ct', 'Rosalia Ct', 'Sonata Dr', 'Lucia Ct', 'Elena Ct', 'Carrara Ct', 'Partisan Ct', 'Castalina Ct', 'Lunata Ct']
const MAJOR = ['W Indiantown Rd']
const HIGHWAY = ['N Floridas Tpke', 'S Floridas Tpke', 'N Interstate 95', 'S Interstate 95']
const roadPaths = (names) => roads.filter((f) => names.includes(f.attributes.STREET)).flatMap((f) => f.geometry.paths.map(linePath)).join('')
for (const s of [...INSIDE, ...MAJOR]) if (!roads.some((f) => f.attributes.STREET === s)) throw new Error(`No centerline for ${s}`)

const FONT = 19
const text = (x, y, s, extra = '') => `<text x="${x}" y="${y}" ${extra}>${s}</text>`
const at = (lng, lat, s, extra = '') => text(X(lng), Y(lat), s, extra)
const turned = (lng, lat, s, deg, extra = '') => at(lng, lat, s, `transform="rotate(${deg} ${X(lng)} ${Y(lat)})" ${extra}`)

// Street labels: [county street name, label, lng, lat, degrees]. Set by hand on
// the county centerline.
const STREET_LABELS = [
  ['Rosalia Ct', 'Rosalia Ct', -80.1637, 26.93228, 6],
  ['Carmela Ct', 'Carmela Ct', -80.1643, 26.92985, 2],
  ['Elena Ct', 'Elena Ct', -80.1642, 26.92727, 0],
  ['Sonata Dr', 'Sonata Dr', -80.15835, 26.92915, 38],
  ['Partisan Ct', 'Partisan Ct', -80.1561, 26.93042, 8],
  ['Tresana Blvd', 'Tresana Blvd', -80.15605, 26.92705, -27],
  ['Lucia Ct', 'Lucia Ct', -80.1631, 26.92385, -4],
  ['Lunata Ct', 'Lunata Ct', -80.1652, 26.9233, 0],
  ['Carina Dr', 'Carina Dr', -80.1623, 26.92083, -38],
  ['Carrara Ct', 'Carrara Ct', -80.1658, 26.92145, 66],
  ['Castalina Ct', 'Castalina Ct', -80.1655, 26.91862, 0],
  ['Cortona Blvd', 'Cortona Blvd', -80.16055, 26.93005, 74],
  ['Marsala Ct', 'Marsala Ct', -80.16102, 26.93772, -62],
]

const pin = (n, [lng, lat]) => `<circle cx="${X(lng)}" cy="${Y(lat)}" r="17" fill="#0B1929" stroke="#fff" stroke-width="3"/><text x="${X(lng)}" y="${Y(lat) + 7}" text-anchor="middle" fill="#fff" stroke="none" font-weight="700" font-size="20">${n}</text>`

const LEGEND = [
  ['<rect width="26" height="17" fill="#F1DFAE" stroke="#8A6E33"/>', 'Single-family lots'],
  ['<rect width="26" height="17" fill="#E3AE93" stroke="#8C4A2F"/>', 'Condominiums (carriage homes)'],
  ['<rect width="26" height="17" fill="#C4DCAE"/>', 'Golf and club-owned land'],
  ['<rect width="26" height="17" fill="#93B98B"/>', 'Association common land'],
  ['<rect width="26" height="17" fill="#A9CBE3"/>', 'Lakes and canal'],
  ['<path d="M0 9h26" stroke="#8A6E33" stroke-width="3"/>', 'Community streets'],
]
const KEY = ['Gatehouse, Cortona Boulevard entrance', 'Grand Clubhouse and Sway, 300 Marsala Ct', 'Golf practice ground', 'Sports Club, Cay dining and pools', 'Tennis and pickleball courts']
const FOOT = 262

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H + FOOT}" width="${W}" height="${H + FOOT}" font-family="ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="${FONT}" fill="#0B1929">
<title>Jupiter Country Club, Jupiter: entrance, clubhouses, golf course, lakes, streets and home sections</title>
<rect width="${W}" height="${H + FOOT}" fill="#fff"/>
<clipPath id="w"><rect width="${W}" height="${H}"/></clipPath>
<g clip-path="url(#w)">
<rect width="${W}" height="${H}" fill="#F1F5F9"/>
<path d="${shapes([...golfParcels, ...clubLand])}" fill="#C4DCAE" fill-rule="evenodd"/>
<path d="${shapes(hoaLand)}" fill="#93B98B" fill-rule="evenodd"/>
<path d="${shapes([...lakes, ...canals])}" fill="#A9CBE3"/>
<path d="${shapes(single)}" fill="#F1DFAE" stroke="#B8975A" stroke-width="0.8"/>
<path d="${shapes(condos)}" fill="#E3AE93" stroke="#8C4A2F" stroke-width="0.8"/>
<path d="${roadPaths(HIGHWAY)}" fill="none" stroke="#94A3B8" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
<path d="${roadPaths(MAJOR)}" fill="none" stroke="#64748B" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
<path d="${roadPaths(INSIDE)}" fill="none" stroke="#8A6E33" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
<g paint-order="stroke" stroke="#fff" stroke-width="5" stroke-linejoin="round" font-weight="600" text-anchor="middle">
  ${STREET_LABELS.map(([, label, lng, lat, deg]) => turned(lng, lat, label, deg)).join('\n  ')}
  <g fill="#334155">
    ${at(-80.1655, 26.93555, 'W Indiantown Road')}
    ${turned(-80.15332, 26.9329, "Florida's Turnpike", 70)}
    ${turned(-80.1565, 26.92025, 'Canal', -42, 'fill="#1E4E79" font-style="italic"')}
  </g>
  <g fill="#8C4A2F" font-size="21">
    ${at(-80.15474, 26.92725, 'CARRIAGE HOMES')}
  </g>
  <g fill="#2F5D23" font-size="21" letter-spacing="1">
    ${at(-80.1638, 26.9258, 'GOLF')}
    ${at(-80.1546, 26.9318, 'GOLF')}
    ${at(-80.1587, 26.9317, 'WOODS')}
    ${at(-80.1664, 26.9407, 'Sonoma Isles', 'fill="#64748B" letter-spacing="0" font-style="italic"')}
  </g>
</g>
${pin(1, LANDMARKS.gate)}
${pin(2, LANDMARKS.clubhouse)}
${pin(3, LANDMARKS.practice)}
${pin(4, LANDMARKS.sportsClub)}
${pin(5, LANDMARKS.courts)}
<g transform="translate(954 64)"><path d="M0 -34 L13 8 L0 -1 L-13 8 Z" fill="#0B1929" stroke="#fff" stroke-width="2"/><text y="34" text-anchor="middle" font-weight="700">N</text></g>
</g>
<path d="M0 ${H}h${W}" stroke="#CBD5E1" stroke-width="2"/>
<g>
${KEY.map((k, i) => `  <circle cx="32" cy="${H + 34 + i * 38}" r="15" fill="#0B1929"/><text x="32" y="${H + 40 + i * 38}" text-anchor="middle" fill="#fff" font-weight="700" font-size="18">${i + 1}</text>${text(58, H + 41 + i * 38, k)}`).join('\n')}
${LEGEND.map(([mark, label], i) => `  <g transform="translate(610 ${H + 22 + i * 31})">${mark}${text(38, 16, label)}</g>`).join('\n')}
  ${text(18, H + 228, 'Drawn from Palm Beach County parcel, water and road data. Facility positions read from the county 2026 aerial.', 'font-size="16" fill="#475569"')}
  ${text(18, H + 250, `Built ${retrieved}. Boundaries approximate; not a survey or an official club map.`, 'font-size="16" fill="#475569"')}
</g>
</svg>
`
mkdirSync(new URL('../public/images/jupiter-country-club/', import.meta.url), { recursive: true })
writeFileSync(new URL('../public/images/jupiter-country-club/jupiter-country-club-map.svg', import.meta.url), svg)

// ── Social share image: the same map beside the name ─────────────────────
const { default: sharp } = await import('sharp')
const mapCrop = await sharp(Buffer.from(svg), { density: 96 })
  .resize({ width: 560 })
  .toBuffer()
  .then((b) => sharp(b).extract({ left: 0, top: Math.round(Y(26.9353) * 0.56), width: 560, height: 630 }).toBuffer())
const card = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" font-family="Georgia, serif">
<rect width="1200" height="630" fill="#0B1929"/>
<g fill="#fff" font-size="58" font-weight="700"><text x="56" y="230">Jupiter</text><text x="56" y="302">Country Club</text></g>
<text x="56" y="372" font-size="30" fill="#E2C581">Homes for sale and real estate guide</text>
<text x="56" y="560" font-size="24" fill="#CBD5E1" font-family="Arial, sans-serif">DO Homes Group · Map drawn from county records</text>
</svg>`
await sharp(Buffer.from(card)).composite([{ input: mapCrop, left: 640, top: 0 }]).png({ palette: true }).toFile(
  (await import('node:url')).fileURLToPath(new URL('../public/images/jupiter-country-club/jupiter-country-club-og.png', import.meta.url)),
)

console.log(`${single.length} single-family, ${condos.length} condo, golf ${data.golfAcres} ac, north ${data.northClubAcres} ac, ${data.municipalities}`)
console.log(data.singleFamily, data.condominium)
for (const s of streets) console.log(s.name, s.parcels, s.sized, s.areaMin, s.areaMedian, s.areaMax, s.yearMin, s.yearMax, s.oneStory, s.twoStory)
console.log(`map ${W}x${H + FOOT}, ${(svg.length / 1024).toFixed(0)} KB; north owners ${north.map(owner)}`)
