// Builds the county-record counts, the closed-sale snapshot, the community map
// and the aerial crops for /communities/trump-national-jupiter.
//
//   node scripts/build-trump-national-data.mjs
//
// Writes:
//   src/lib/trumpNationalData.generated.json
//   scripts/fixtures/trump-national-ylopo.json         the listing rows used
//   public/images/trump-national-jupiter/*.svg|webp|jpg
//
// HOW THE COMMUNITY IS DEFINED
//   The 82 homes are the Property Appraiser's SINGLE FAMILY parcels in the plats
//   "EAGLE TREE VILLAS PUD" and "RITZ CARLTON GOLF CLUB & SPA ...". The Eagle
//   Tree Condominium parcels (Royal Tern Court, Green Heron Way and the south
//   end of White Pelican Way) are outlined apart and are NOT counted: they are
//   the condominium side of the project, not one of the 82 homes.
//
// COLLECTIONS
//   Villas = the Villas PUD plat. Residences = Red Hawk Drive. Estates = Bald
//   Eagle Drive. The one larger White Pelican Way lot outside the Villas plat is
//   drawn on its own: the association's 2020 dues table lists it separately.
//
// AMENITY PINS
//   Positions were read from the county's 2026 aerial; the county does not map
//   them. Nothing is pinned that could not be seen there (so no guest villas,
//   no spa).
import { mkdirSync, writeFileSync } from 'node:fs'
import sharp from 'sharp'

const GIS = 'https://gis.pbcgov.org/arcgis/rest/services'
const PARCELS = `${GIS}/Parcels/PARCEL_INFO/MapServer/4`
const WATER = `${GIS}/ENG/WATER/MapServer/34`
const CENTERLINE = `${GIS}/ENG/CENTERLINE/MapServer/0`
const FLOOD = `${GIS}/FEMA/SFHA_2023/MapServer/57`
const AERIAL = 'https://gis.pbcgov.org/image/rest/services/Aerialphotgraphy_2026_WebMercator/ImageServer/exportImage'
const FEED = 'https://portal.ylopo.com/api/1.0/listings?partyWebsite=search.doyouneedahome.com&callback=cb&s='

const MAIN = { w: -80.0966, e: -80.0836, s: 26.8822, n: 26.8981 }
const envelope = (b) => ({ geometry: `${b.w},${b.s},${b.e},${b.n}`, geometryType: 'esriGeometryEnvelope', inSR: '4326', spatialRel: 'esriSpatialRelIntersects' })

// The county's services fail now and then; try a few times before giving up.
async function query(base, params) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await queryOnce(base, params)
    } catch (error) {
      if (attempt >= 5) throw error
      await new Promise((r) => setTimeout(r, attempt * 2000))
    }
  }
}
async function queryOnce(base, params) {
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

// ── County records ───────────────────────────────────────────────────────

const FIELDS = 'PARCEL_NUMBER,ACRES,STREET_NUMBER,STREET_NAME,SITE_ADDR_STR,SUBDIV_NAME,PROPERTY_USE'
const [parcels, water, roads, bears] = await Promise.all([
  query(PARCELS, { where: "SUBDIV_NAME LIKE 'RITZ CARLTON GOLF CLUB%' OR SUBDIV_NAME LIKE 'EAGLE TREE%' OR SUBDIV_NAME LIKE 'TRUMP NATIONAL GOLF CLUB JUPITER%'", outFields: FIELDS, returnGeometry: 'true' }),
  query(WATER, { ...envelope(MAIN), where: '1=1', outFields: 'OBJECTID,TYPE', returnGeometry: 'true' }),
  query(CENTERLINE, { ...envelope(MAIN), where: '1=1', outFields: 'STREET', returnGeometry: 'true' }),
  query(PARCELS, { ...envelope(MAIN), where: "SUBDIV_NAME LIKE 'BEAR%S CLUB%'", outFields: 'PARCEL_NUMBER', returnGeometry: 'true' }),
])

const use = (p) => p.attributes.PROPERTY_USE
const homes = parcels.filter((p) => use(p) === 'SINGLE FAMILY')
const groupOf = (p) => {
  const a = p.attributes
  if (a.SUBDIV_NAME === 'EAGLE TREE VILLAS PUD') return 'villas'
  if (a.STREET_NAME === 'RED HAWK') return 'residences'
  if (a.STREET_NAME === 'BALD EAGLE') return 'estates'
  return 'separateLot'
}
const byGroup = Object.groupBy(homes, groupOf)
const median = (list) => {
  const s = [...list].sort((a, b) => a - b)
  if (!s.length) return null
  return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2
}
const lots = (list) => {
  const sf = list.map((p) => p.attributes.ACRES * 43_560)
  const r = (n) => Math.round(n / 100) * 100
  return { count: list.length, lotMin: r(Math.min(...sf)), lotMedian: r(median(sf)), lotMax: r(Math.max(...sf)) }
}
const counts = {
  homes: homes.length,
  villas: lots(byGroup.villas),
  residences: lots(byGroup.residences),
  estates: lots(byGroup.estates),
  separateLot: lots(byGroup.separateLot ?? []),
}
if (counts.homes !== 82 || counts.villas.count !== 17 || counts.residences.count !== 34) {
  throw new Error(`Home counts moved: ${JSON.stringify(counts)}. Re-read the county and the association before publishing.`)
}

// Flood zone at the middle of each home lot.
const centre = (rings) => {
  const ring = rings[0]
  const sum = ring.reduce((a, [x, y]) => [a[0] + x, a[1] + y], [0, 0])
  return [sum[0] / ring.length, sum[1] / ring.length]
}
const zonePolys = await query(FLOOD, { ...envelope(MAIN), where: '1=1', outFields: 'FLD_ZONE,SFHA_TF', returnGeometry: 'true' })
// Even-odd rule across every ring, so holes are honoured.
const inside = ([x, y], rings) => {
  let hit = false
  for (const ring of rings) {
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [xi, yi] = ring[i]
      const [xj, yj] = ring[j]
      if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit
    }
  }
  return hit
}
const flood = {}
for (const p of homes) {
  const at = centre(p.geometry.rings)
  const zone = zonePolys.find((z) => inside(at, z.geometry.rings))
  const key = zone ? `${zone.attributes.FLD_ZONE}${zone.attributes.SFHA_TF === 'T' ? ' (high-risk)' : ''}` : 'not returned'
  flood[key] = (flood[key] ?? 0) + 1
}

// ── MLS closed sales and actives ─────────────────────────────────────────

const J = { city: 'Jupiter', state: 'FL' }
const LOCATIONS = [
  { community: 'Eagle Tree At Trump National Jupiter', ...J },
  { community: 'Trump National Golf Club', ...J },
  { community: 'Trump National Jupiter', ...J },
  { subdivision: 'Trump National Jupiter', ...J },
  { subdivision: 'Ritz Carlton Golf Club & Spa', ...J },
  { subdivision: 'Ritz Carlton Golf Club & Spa Pod B', ...J },
  { subdivision: 'Eagle Tree Villas Pud', ...J },
]
async function feed(search) {
  const text = await (await fetch(FEED + encodeURIComponent(JSON.stringify(search)))).text()
  const body = JSON.parse(text.slice(text.lastIndexOf('cb(') + 3, text.lastIndexOf(')')))
  if (!Array.isArray(body)) throw new Error('Listing feed did not return a list')
  return body
}
async function pages(search) {
  const rows = []
  for (let page = 1; page <= 30; page++) {
    const batch = await feed({ ...search, limit: 10, page })
    if (!batch.length) break
    rows.push(...batch)
  }
  return rows
}
const parcelAddress = new Map(homes.map((p) => [`${p.attributes.STREET_NUMBER} ${p.attributes.STREET_NAME}`, groupOf(p)]))
const keyOf = (r) => {
  const m = (r.address?.fullStreetAddress ?? '').toUpperCase().match(/^(\d+)\s+(RED HAWK|BALD EAGLE|WHITE PELICAN)\b/)
  return m ? `${m[1]} ${m[2]}` : null
}
const slim = (r) => ({
  mlsNumber: r.mlsNumber,
  address: { fullStreetAddress: r.address.fullStreetAddress, city: r.address.city, postalCode: r.address.postalCode },
  addressStandard: { communityName: r.addressStandard?.communityName ?? null, neighborhoodName: r.addressStandard?.neighborhoodName ?? null },
  listingAttribute: { subdivisionInfo: r.listingAttribute?.subdivisionInfo ?? [] },
  price: r.price, soldPrice: r.soldPrice ?? null, soldDate: r.soldDate ?? null, onMarketDate: r.onMarketDate ?? null,
  daysOnMarketUntilSold: r.daysOnMarketUntilSold ?? null, livingAreaSqFt: r.livingAreaSqFt, bedrooms: r.bedrooms,
})
const [activeRows, soldRows] = [await pages({ locations: LOCATIONS }), await pages({ locations: LOCATIONS, soldOnly: true })]

const dedupe = (rows) => [...new Map(rows.map((r) => [`${keyOf(r)}|${(r.soldDate ?? '').slice(0, 10)}`, r])).values()]
const today = new Date().toISOString().slice(0, 10)
const from = `${Number(today.slice(0, 4)) - 3}${today.slice(4)}`
const sold = dedupe(soldRows.filter((r) => parcelAddress.has(keyOf(r)) && (r.soldDate ?? '').slice(0, 10) >= from && Number(r.soldPrice) > 0))
const active = dedupe(activeRows.filter((r) => parcelAddress.has(keyOf(r))))
if (sold.length < 3) throw new Error(`Only ${sold.length} closed sales matched; check the listing names`)

function summarise(list) {
  const price = list.map((r) => Number(r.soldPrice))
  const perFoot = list.filter((r) => Number(r.livingAreaSqFt) > 0).map((r) => Number(r.soldPrice) / Number(r.livingAreaSqFt))
  // A listing entered after it had already sold carries no real time on market.
  const days = list.filter((r) => r.onMarketDate && r.onMarketDate < r.soldDate && Number(r.daysOnMarketUntilSold) > 0).map((r) => Number(r.daysOnMarketUntilSold))
  return {
    count: list.length,
    low: price.length ? Math.min(...price) : null,
    high: price.length ? Math.max(...price) : null,
    medianPrice: median(price),
    medianPerSqFt: perFoot.length ? Math.round(median(perFoot)) : null,
    medianDays: days.length ? Math.round(median(days)) : null,
    daysCount: days.length,
  }
}
const group = (g) => sold.filter((r) => parcelAddress.get(keyOf(r)) === g || (g === 'villas' && parcelAddress.get(keyOf(r)) === 'separateLot'))
const years = [...new Set(sold.map((r) => r.soldDate.slice(0, 4)))].sort()
const market = {
  retrieved: today,
  from,
  activeHomes: active.length,
  all: summarise(sold),
  villas: summarise(group('villas')),
  residences: summarise(group('residences')),
  estates: summarise(group('estates')),
  byYear: years.map((y) => ({ year: y, ...summarise(sold.filter((r) => r.soldDate.startsWith(y))) })),
}

writeFileSync(
  new URL('./fixtures/trump-national-ylopo.json', import.meta.url),
  JSON.stringify({ retrieved: today, sold: sold.map(slim), active: active.map(slim) }, null, 1) + '\n',
)

// ── Community map ────────────────────────────────────────────────────────

const M_LAT = 111_320
const M_LNG = M_LAT * Math.cos((26.89 * Math.PI) / 180)
const W = 900
const scale = W / ((MAIN.e - MAIN.w) * M_LNG)
const H = Math.round((MAIN.n - MAIN.s) * M_LAT * scale)
const X = (lng) => (lng - MAIN.w) * M_LNG * scale
const Y = (lat) => (MAIN.n - lat) * M_LAT * scale
// Douglas-Peucker in drawing pixels, so the inline map stays light.
function simplify(pts, tol) {
  if (pts.length < 3) return pts
  const [ax, ay] = pts[0]
  const [bx, by] = pts[pts.length - 1]
  const dx = bx - ax
  const dy = by - ay
  const len = Math.hypot(dx, dy)
  let far = 0
  let at = 0
  for (let i = 1; i < pts.length - 1; i++) {
    const [px, py] = pts[i]
    const d = len ? Math.abs(dy * px - dx * py + bx * ay - by * ax) / len : Math.hypot(px - ax, py - ay)
    if (d > far) [far, at] = [d, i]
  }
  if (far <= tol) return [pts[0], pts[pts.length - 1]]
  return [...simplify(pts.slice(0, at + 1), tol).slice(0, -1), ...simplify(pts.slice(at), tol)]
}
const path = (line) =>
  simplify(line.map(([lng, lat]) => [X(lng), Y(lat)]), 0.9)
    .map(([x, y], i) => `${i ? 'L' : 'M'}${Math.round(x * 10) / 10} ${Math.round(y * 10) / 10}`)
    .join('')
const shapes = (features) => [...new Set(features.flatMap((f) => f.geometry.rings.map((r) => path(r) + 'Z')))].join('')
const roadPaths = (test) => roads.filter((f) => test(f.attributes.STREET)).flatMap((f) => f.geometry.paths.map(path)).join('')
const text = (lng, lat, label, extra = '', deg = 0) =>
  `<text x="${X(lng).toFixed(1)}" y="${Y(lat).toFixed(1)}"${deg ? ` transform="rotate(${deg} ${X(lng).toFixed(1)} ${Y(lat).toFixed(1)})"` : ''} ${extra}>${label}</text>`

export const COLOURS = { villas: ['#E8B4A0', '#9C4F36'], residences: ['#F2DC9B', '#8A6D1F'], estates: ['#B9C8EA', '#35508F'], separateLot: ['#D9C2E8', '#6B4488'] }
const HOME_LAYER = (g) => `<path d="${shapes(byGroup[g] ?? [])}" fill="${COLOURS[g][0]}" stroke="${COLOURS[g][1]}" stroke-width="1"/>`

const golf = parcels.filter((p) => use(p) === 'GOLF COURSE' || use(p) === 'R/W - BUFFER')
const common = parcels.filter((p) => use(p) === 'RESIDENTIAL COMMON AREA/ELEMENT')
const condo = parcels.filter((p) => p.attributes.SUBDIV_NAME === 'EAGLE TREE CONDOMINIUM')
const lakes = parcels.filter((p) => use(p) === 'RIVER/LAKES')
const INTERNAL = /^(Trump National Blvd|Eagle Tree Ter|White Pelican Way|Red Hawk Dr|Bald Eagle Dr|Royal Tern Ct|Green Heron Way|Night Hawk Dr)$/
const MAJOR = /^(Donald Ross Rd|Alternate A1A|S Alternate A1A|W Frederick Small Rd|E Frederick Small Rd)$/
for (const name of ['Trump National Blvd', 'Eagle Tree Ter', 'White Pelican Way', 'Red Hawk Dr', 'Bald Eagle Dr', 'Donald Ross Rd']) {
  if (!roads.some((f) => f.attributes.STREET === name)) throw new Error(`County centerline no longer has ${name}`)
}

// Read from the county 2026 aerial.
export const PINS = {
  clubhouse: [-80.0896, 26.88718],
  pool: [-80.08867, 26.8872],
  tennis: [-80.08773, 26.88758],
  range: [-80.08883, 26.89007],
}
const pin = (n, [lng, lat]) => `<circle cx="${X(lng).toFixed(1)}" cy="${Y(lat).toFixed(1)}" r="13" fill="#0B1929" stroke="#fff" stroke-width="2.5"/><text x="${X(lng).toFixed(1)}" y="${(Y(lat) + 5).toFixed(1)}" text-anchor="middle" fill="#fff" stroke="none" font-size="14" font-weight="700">${n}</text>`

// Clickable collection areas: plain SVG links, so the map works without script.
const hit = (anchor, label, g) =>
  `<a href="#${anchor}" aria-label="${label}"><title>${label}: jump to the section</title>${HOME_LAYER(g)}</a>`

const mapBody = (links) => `<rect width="${W}" height="${H}" fill="#F8FAFC"/>
<path d="${shapes(bears)}" fill="#E2E8F0"/>
<path d="${shapes(common)}" fill="#C3D5B4"/>
<path d="${shapes(golf)}" fill="#D9EACB"/>
<path d="${shapes(lakes)}" fill="#9CC3DF"/>
<path d="${shapes(water)}" fill="#9CC3DF"/>
<path d="${shapes(condo)}" fill="#E5E7EB" fill-opacity="0.35" stroke="#475569" stroke-width="1.6" stroke-dasharray="6 4"/>
${links
  ? hit('the-villas', 'The Villas, White Pelican Way', 'villas') + hit('the-residences', 'The Residences, Red Hawk Drive', 'residences') + hit('the-estates', 'The Estates, Bald Eagle Drive', 'estates') + HOME_LAYER('separateLot')
  : ['villas', 'residences', 'estates', 'separateLot'].map(HOME_LAYER).join('')}
<g pointer-events="none">
<path d="${roadPaths((n) => MAJOR.test(n))}" fill="none" stroke="#64748B" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
<path d="${roadPaths((n) => INTERNAL.test(n))}" fill="none" stroke="#7C5E22" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
<g paint-order="stroke" stroke="#F8FAFC" stroke-width="4.5" stroke-linejoin="round">
  <g fill="#334155" font-weight="700" font-size="17">
    ${text(-80.0899, 26.88262, 'Donald Ross Road', 'text-anchor="middle"')}
    ${text(-80.09572, 26.8902, 'Alternate A1A', 'text-anchor="middle"', -90)}
    ${text(-80.0901, 26.89776, 'Frederick Small Road', 'text-anchor="middle"')}
  </g>
  <g fill="#4A3812" font-size="15" font-weight="700">
    ${text(-80.09268, 26.8939, 'Bald Eagle Dr', 'text-anchor="middle"', -90)}
    ${text(-80.08975, 26.89385, 'Red Hawk Dr', 'text-anchor="middle"', -70)}
    ${text(-80.09245, 26.88985, 'White Pelican Way', 'text-anchor="middle"', -88)}
    ${text(-80.08755, 26.89128, 'Trump National Blvd', 'text-anchor="middle"', 48)}
    ${text(-80.08838, 26.88822, 'Eagle Tree Ter', 'text-anchor="middle"', -12)}
    ${text(-80.08622, 26.88655, 'Royal Tern Ct', 'text-anchor="end"')}
    ${text(-80.08722, 26.88612, 'Green Heron Way', 'text-anchor="middle"', -4)}
    ${text(-80.09315, 26.8845, 'Night Hawk Dr', 'text-anchor="middle"')}
  </g>
  <g font-size="19" font-weight="800" letter-spacing="0.5">
    ${text(-80.09325, 26.89592, 'ESTATES', 'text-anchor="middle" fill="#27407A"')}
    ${text(-80.0884, 26.89668, 'RESIDENCES', 'text-anchor="middle" fill="#6B5310"')}
    ${text(-80.09372, 26.88965, 'VILLAS', 'text-anchor="middle" fill="#7E3C27"')}
  </g>
  <g font-style="italic" fill="#2F4A1E" font-size="15" font-weight="600">
    ${text(-80.0943, 26.88675, 'Championship', 'text-anchor="middle"')}
    ${text(-80.0943, 26.8865, 'golf course', 'text-anchor="middle"')}
    ${text(-80.0923, 26.89135, 'Preserve', 'text-anchor="middle"')}
    ${text(-80.08495, 26.89325, 'The Bear’s Club', 'text-anchor="middle" fill="#334155"')}
    ${text(-80.08495, 26.89297, '(separate)', 'text-anchor="middle" fill="#334155"')}
    ${text(-80.0874, 26.8826 + 0.00105, 'Shared entrance ↓', 'text-anchor="middle" fill="#334155"')}
    ${text(-80.09183, 26.88795, 'Condominium', 'text-anchor="middle" fill="#334155" font-size="13"')}
    ${text(-80.08668, 26.88705, 'Condo', 'text-anchor="middle" fill="#334155" font-size="13"')}
    ${text(-80.08868, 26.88455, 'Condominium', 'text-anchor="middle" fill="#334155" font-size="13"')}
  </g>
  ${pin(1, PINS.clubhouse)}${pin(2, PINS.pool)}${pin(3, PINS.tennis)}${pin(4, PINS.range)}
</g>
<g font-size="15" stroke="#0B1929" fill="#0B1929">
  <path d="M${W - 34} ${H - 118} l9 26 h-18 z"/><text x="${W - 34}" y="${H - 126}" text-anchor="middle" stroke="none" font-weight="700">N</text>
  <path d="M${(W - 24 - 201.2 * scale).toFixed(1)} ${H - 58} h${(201.2 * scale).toFixed(1)}" stroke-width="3"/>
  <text x="${(W - 24 - 201.2 * scale).toFixed(1)}" y="${H - 67}" stroke="none">⅛ mile</text>
</g>
</g>`

const FONT = `font-family="ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"`
const TITLE = 'Eagle Tree and Trump National Golf Club Jupiter: the three home collections, streets, golf land, lakes and clubhouse'
const standalone = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" ${FONT} fill="#0B1929">
<title>${TITLE}</title>
${mapBody(false)}
</svg>
`
const inline = `<svg viewBox="0 0 ${W} ${H}" role="group" aria-label="${TITLE}" class="h-auto w-full" ${FONT} fill="#0B1929">${mapBody(true)}</svg>`

const dir = new URL('../public/images/trump-national-jupiter/', import.meta.url)
mkdirSync(dir, { recursive: true })
writeFileSync(new URL('eagle-tree-community-map.svg', dir), standalone)

// ── Aerial crops (Palm Beach County orthophotography, flown Dec 2025 – Jan 2026) ──

const R = 6378137
const merc = (lng, lat) => [(lng * Math.PI * R) / 180, R * Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360))]
async function aerial(lng, lat, widthM, w, h) {
  const [cx, cy] = merc(lng, lat)
  const k = 1 / Math.cos((lat * Math.PI) / 180)
  const wm = widthM * k
  const hm = (wm * h) / w
  const url = `${AERIAL}?bbox=${cx - wm / 2},${cy - hm / 2},${cx + wm / 2},${cy + hm / 2}&bboxSR=3857&imageSR=3857&size=${w},${h}&format=png&f=image`
  const res = await fetch(url)
  if (!res.ok || !String(res.headers.get('content-type')).startsWith('image')) throw new Error(`Aerial export failed: ${res.status}`)
  return Buffer.from(await res.arrayBuffer())
}
const CROPS = [
  // file, centre lng, centre lat, ground width in metres, pixel width, pixel height
  ['aerial-community', -80.0902, 26.8895, 1300, 2000, 1250],
  ['aerial-clubhouse', -80.08885, 26.88735, 300, 1600, 1067],
  ['aerial-estates', -80.09195, 26.89395, 330, 1600, 1067],
  ['aerial-residences', -80.08925, 26.89475, 400, 1600, 1067],
  ['aerial-villas', -80.09235, 26.88965, 340, 1600, 1067],
  ['aerial-practice', -80.0889, 26.89005, 380, 1600, 1067],
  ['aerial-golf-lakes', -80.09215, 26.8869, 430, 1600, 1067],
  ['aerial-preserve', -80.0911, 26.89155, 340, 1600, 1067],
]
for (const [file, lng, lat, m, w, h] of CROPS) {
  const png = await aerial(lng, lat, m, w, h)
  await sharp(png).webp({ quality: 72 }).toFile(new URL(`${file}.webp`, dir).pathname.replace(/^\/(\w:)/, '$1'))
  await sharp(png).resize({ width: 800 }).webp({ quality: 70 }).toFile(new URL(`${file}-800.webp`, dir).pathname.replace(/^\/(\w:)/, '$1'))
  if (file === 'aerial-community') await sharp(png).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 78 }).toFile(new URL('og-aerial.jpg', dir).pathname.replace(/^\/(\w:)/, '$1'))
}

writeFileSync(
  new URL('../src/lib/trumpNationalData.generated.json', import.meta.url),
  JSON.stringify({ retrieved: today, sources: { parcels: PARCELS, water: WATER, centerline: CENTERLINE, flood: FLOOD, aerial: AERIAL }, counts, flood, market, map: { width: W, height: H, svg: inline } }) + '\n',
)
console.log(JSON.stringify({ counts, flood, market }, null, 1), `map ${W}x${H} ${(inline.length / 1024) | 0} KB`)
