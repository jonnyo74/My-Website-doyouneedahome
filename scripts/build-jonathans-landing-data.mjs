// Builds the county-record data, the market snapshot and the maps for
// /communities/jonathans-landing. Nothing is hand-drawn except the two things
// the county does not publish (gate and racquet-centre pins, marked as
// approximate), and no figure is typed in.
//
//   node scripts/build-jonathans-landing-data.mjs
//
// Writes:
//   src/lib/jonathansLandingData.generated.json
//   public/images/jonathans-landing/jonathans-landing-map.svg
//   public/images/jonathans-landing/old-trail-inset.svg
//
// SOURCES
//   Parcels, water, streets, flood: Palm Beach County GIS.
//   Year built and living area: Florida statewide cadastral (Department of
//   Revenue tax roll), joined on the county parcel number.
//   Sales snapshot: the MLS feed behind the site's own search (Ylopo), closed
//   sales in the 365 days before the run.
//
// VILLAGES are the county's recorded plats, one list per village below.
//
// WATER
//   Salt water = the county's ICWW polygon and the two canal polygons that open
//   onto it inside the community. Every other mapped lake or canal is treated
//   as inland water. A lot "adjoins" water when a corner of its parcel is within
//   8 m of the polygon. That says the lot backs onto water. It does NOT say the
//   lot has a dock, a right to build one, or depth for any boat.
import { mkdirSync, writeFileSync } from 'node:fs'
import { JL_SCOPE, VILLAGE_ALIASES } from '../src/lib/jonathansLandingScope.ts'

const GIS = 'https://gis.pbcgov.org/arcgis/rest/services'
const PARCELS = `${GIS}/Parcels/PARCEL_INFO/MapServer/4`
const WATER = `${GIS}/ENG/WATER/MapServer/34`
const CENTERLINE = `${GIS}/ENG/CENTERLINE/MapServer/0`
const FLOOD = `${GIS}/FEMA/SFHA_2023/MapServer/57`
const CADASTRAL = 'https://services9.arcgis.com/Gh9awoU677aKree0/arcgis/rest/services/Florida_Statewide_Cadastral/FeatureServer/0'
const YLOPO = 'https://portal.ylopo.com/api/1.0/listings?partyWebsite=search.doyouneedahome.com&callback=cb&s='

const WEST = -80.0952
const EAST = -80.0762
const SOUTH = 26.9142
const NORTH = 26.9345
const envelope = { geometry: `${WEST},${SOUTH},${EAST},${NORTH}`, geometryType: 'esriGeometryEnvelope', inSR: '4326', spatialRel: 'esriSpatialRelIntersects' }
const SALT_WATER_IDS = new Set([13369, 221, 22573])

const J = 'AT JONATHANS LANDING'
/** slug → short number on the map, map group, and the county plats that make the village up. */
export const VILLAGE_PLATS = [
  ['barrow-island', 'estate', [`BARROW ISLAND ${J}`]],
  ['bay-head', 'estate', [`BAY HEAD ${J}`]],
  ['baytowne', 'single', ['BAYTOWNE OF JONATHANS LANDING']],
  ['bridgegate', 'single', [`BRIDGEGATE NORTH ${J}`, `BRIDGEGATE SOUTH ${J}`, 'BRIDGEGATE NORTH AT JONATHANS  LANDING R', 'BRIDGEGATE SOUTH AT JONATHANS  LANDING R']],
  ['cape-pointe', 'attached', ['CAPE POINTE OF JONATHANS LANDING']],
  ['casseekey-island', 'estate', [`CASSEEKEY ISLAND ${J}`, `CASSEEKEY ISLAND ${J} RE`, 'CASSEEKEY ISLAND REPL 3 AT JONATHANS LAN', 'CASSEEKEY ISLAND REPL 4 AT JONATHANS LAN']],
  ['cresson-island', 'single', [`CRESSON ISLAND ${J}`]],
  ['crosswinds', 'single', [`CROSSWINDS ${J}`]],
  ['greens-cay', 'single', ['GREENS CAY OF JONATHANS LANDING']],
  ['hidden-cove', 'single', [`HIDDEN COVE ${J}`]],
  ['jonathans-island', 'estate', [`JONATHANS ISLAND ${J}`]],
  ['lantern-bay', 'single', [`LANTERN BAY ${J}`]],
  ['longshore', 'single', [`LONGSHORE ${J}`]],
  ['passage-island', 'estate', ["JONATHAN'S LANDING-PASSAGE ISLANDS PL 5"]],
  ['port-dickinson', 'attached', [`PORT DICKINSON ${J}`]],
  ['riverwind', 'single', [`RIVERWIND ${J}`]],
  ['shearwater', 'single', [`SHEARWATER ${J}`]],
  ['southern-cay', 'single', [`SOUTHERN CAY ${J}`, `SOUTHERN CAY ${J} REPL`]],
  ['southporte', 'condo', [`SOUTHPORTE ONE ${J} COND`]],
  ['the-anchorage', 'condo', [`ANCHORAGE EAST ${J} COND`, `ANCHORAGE NORTH ${J} CON`]],
  ['the-harbour', 'estate', [`HARBOUR ${J}`]],
  ['the-narrows', 'single', [`NARROWS ${J}`]],
  ['traders-crossing', 'condo', [`TRADERS CROSSING ${J} C`]],
  ['waterbend', 'condo', [`WATERBEND ${J} COND DECL`]],
  ['west-bay', 'condo', ['WEST BAY AT JONATHANS LANDING  COND DECL']],
  ['windrift', 'single', [`WINDRIFT ${J}`]],
  ['windward-village', 'attached', ['WINDWARD AT JONATHANS LANDING REPL']],
]
const DOCK_PLATS = { 'Casseekey Island Dock Condominium': 'CASSEEKEY ISLAND DOCK COND DECL FILED 2-', "Jonathan's Landing Marina Condominium": 'JONATHANS LANDING MARINA COND' }

async function query(base, params) {
  const all = []
  for (let offset = 0; ; ) {
    const body = new URLSearchParams({ f: 'json', outSR: '4326', geometryPrecision: '6', resultOffset: String(offset), resultRecordCount: '1000', orderByFields: 'OBJECTID', ...params })
    let json
    // The county server fails a query now and then and answers it on the next try.
    for (let attempt = 1; ; attempt++) {
      const res = await fetch(`${base}/query`, { method: 'POST', body })
      json = res.ok ? await res.json() : { error: res.status }
      if (!json.error) break
      if (attempt === 4) throw new Error(`${base}: ${JSON.stringify(json.error)}`)
      await new Promise((r) => setTimeout(r, 3000 * attempt))
    }
    all.push(...json.features)
    offset += json.features.length
    if (!json.features.length || (!json.exceededTransferLimit && json.features.length < 1000)) break
  }
  return all
}

// ── Fetch ────────────────────────────────────────────────────────────────

const FIELDS = 'PARCEL_NUMBER,ACRES,OWNER_NAME1,SITE_ADDR_STR,STREET_NAME,STREET_SUFFIX_ABBR,MUNICIPALITY,SUBDIV_NAME,PROPERTY_USE'
const quote = (s) => `'${s.replace(/'/g, "''")}'`
const [all, water, roads, flood] = await Promise.all([
  query(PARCELS, { where: "(UPPER(SUBDIV_NAME) LIKE '%JONATHAN%' OR UPPER(SUBDIV_NAME) LIKE 'CASSEEKEY ISLAND%') AND SUBDIV_NAME NOT IN ('JONATHANS CREEK','JONATHANS GROVE','SHOPPES OF JONATHANS LANDING')", outFields: FIELDS, returnGeometry: 'true' }),
  query(WATER, { ...envelope, where: '1=1', outFields: 'OBJECTID,TYPE', returnGeometry: 'true' }),
  query(CENTERLINE, { ...envelope, where: '1=1', outFields: 'STREET', returnGeometry: 'true' }),
  query(FLOOD, { ...envelope, where: '1=1', outFields: 'FLD_ZONE,ZONE_SUBTY', returnGeometry: 'true' }),
])
if (all.length < 1300) throw new Error(`Only ${all.length} parcels returned; the county layer or the plat filter has changed`)
for (const id of SALT_WATER_IDS) if (!water.some((w) => w.attributes.OBJECTID === id)) throw new Error(`Salt water polygon ${id} is gone`)

const DWELLING = { 'SINGLE FAMILY': 'house', CONDOMINIUM: 'condo', TOWNHOUSE: 'townhouse' }
const byPlat = new Map()
for (const p of all) {
  const k = p.attributes.SUBDIV_NAME
  if (!byPlat.has(k)) byPlat.set(k, [])
  byPlat.get(k).push(p)
}

// ── Geometry ─────────────────────────────────────────────────────────────

const M_LAT = 111_320
const M_LNG = M_LAT * Math.cos((((SOUTH + NORTH) / 2) * Math.PI) / 180)
const segmentsOf = (features) => {
  const out = []
  for (const f of features) for (const ring of f.geometry.rings) for (let i = 1; i < ring.length; i++) out.push([ring[i - 1][0] * M_LNG, ring[i - 1][1] * M_LAT, ring[i][0] * M_LNG, ring[i][1] * M_LAT])
  return out
}
function metres(rings, segments) {
  let best = Infinity
  for (const [lng, lat] of rings[0]) {
    const px = lng * M_LNG
    const py = lat * M_LAT
    for (const [x1, y1, x2, y2] of segments) {
      const dx = x2 - x1
      const dy = y2 - y1
      const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / (dx * dx + dy * dy || 1)))
      const d = Math.hypot(px - x1 - t * dx, py - y1 - t * dy)
      if (d < best) best = d
    }
  }
  return best
}
const salt = water.filter((f) => SALT_WATER_IDS.has(f.attributes.OBJECTID))
const inland = water.filter((f) => !SALT_WATER_IDS.has(f.attributes.OBJECTID))
const golfParcels = all.filter((p) => p.attributes.PROPERTY_USE === 'GOLF COURSE')
const saltSeg = segmentsOf(salt)
const inlandSeg = segmentsOf(inland)
const golfSeg = segmentsOf(golfParcels)

const inRing = (pt, ring) => {
  let inside = false
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i]
    const [xj, yj] = ring[j]
    if (yi > pt[1] !== yj > pt[1] && pt[0] < ((xj - xi) * (pt[1] - yi)) / (yj - yi) + xi) inside = !inside
  }
  return inside
}
const inPolygon = (pt, rings) => rings.reduce((inside, ring) => (inRing(pt, ring) ? !inside : inside), false)
const centre = (rings) => {
  const ring = rings[0]
  const sum = ring.reduce((a, [x, y]) => [a[0] + x, a[1] + y], [0, 0])
  return [sum[0] / ring.length, sum[1] / ring.length]
}

// ── Tax roll: year built and living area ─────────────────────────────────

const ids = VILLAGE_PLATS.flatMap(([, , plats]) => plats.flatMap((n) => (byPlat.get(n) ?? []).filter((p) => DWELLING[p.attributes.PROPERTY_USE]).map((p) => p.attributes.PARCEL_NUMBER)))
const roll = new Map()
for (let i = 0; i < ids.length; i += 150) {
  const rows = await query(CADASTRAL, { where: `CO_NO=60 AND PARCEL_ID IN (${ids.slice(i, i + 150).map(quote).join(',')})`, outFields: 'PARCEL_ID,ACT_YR_BLT,TOT_LVG_AR,ASMNT_YR', returnGeometry: 'false', orderByFields: 'OBJECTID' })
  for (const r of rows) roll.set(r.attributes.PARCEL_ID, r.attributes)
}
if (roll.size < ids.length * 0.9) throw new Error(`Tax roll matched only ${roll.size} of ${ids.length} dwellings`)
const rollYear = Math.max(...[...roll.values()].map((r) => r.ASMNT_YR || 0))

const quantile = (sorted, q) => sorted[Math.min(sorted.length - 1, Math.max(0, Math.round(q * (sorted.length - 1))))]

// ── Villages ─────────────────────────────────────────────────────────────

const villages = VILLAGE_PLATS.map(([slug, group, plats]) => {
  for (const n of plats.slice(0, 1)) if (!byPlat.has(n)) throw new Error(`No county plat "${n}"`)
  const parcels = plats.flatMap((n) => byPlat.get(n) ?? [])
  const homes = parcels.filter((p) => DWELLING[p.attributes.PROPERTY_USE])
  const types = {}
  for (const p of homes) types[DWELLING[p.attributes.PROPERTY_USE]] = (types[DWELLING[p.attributes.PROPERTY_USE]] ?? 0) + 1
  const rows = homes.map((p) => roll.get(p.attributes.PARCEL_NUMBER)).filter(Boolean)
  const years = rows.map((r) => r.ACT_YR_BLT).filter((y) => y > 1970).sort((a, b) => a - b)
  const areas = rows.map((r) => r.TOT_LVG_AR).filter((a) => a > 300).sort((a, b) => a - b)
  // Condominium units have no lot line of their own, so adjacency is a lot measure only.
  const lots = homes.filter((p) => p.attributes.PROPERTY_USE !== 'CONDOMINIUM')
  const adjacent = (seg) => (lots.length ? lots.filter((p) => metres(p.geometry.rings, seg) <= 8).length : null)
  const zones = {}
  for (const p of homes) {
    const f = flood.find((z) => inPolygon(centre(p.geometry.rings), z.geometry.rings))
    const label = !f ? 'unmapped' : f.attributes.FLD_ZONE === 'X' ? (/0\.2/.test(f.attributes.ZONE_SUBTY ?? '') ? 'X-shaded' : 'X') : f.attributes.FLD_ZONE
    zones[label] = (zones[label] ?? 0) + 1
  }
  return {
    slug,
    group,
    countyHomes: homes.length,
    vacant: parcels.filter((p) => p.attributes.PROPERTY_USE === 'VACANT').length,
    types,
    built: years.length ? { first: years[0], last: years.at(-1), median: quantile(years, 0.5) } : null,
    livingArea: areas.length ? { low: quantile(areas, 0.1), median: quantile(areas, 0.5), high: quantile(areas, 0.9), count: areas.length } : null,
    lots: lots.length,
    saltLots: adjacent(saltSeg),
    inlandLots: adjacent(inlandSeg),
    golfLots: adjacent(golfSeg),
    streets: [...new Set(homes.map((p) => `${p.attributes.STREET_NAME ?? ''} ${p.attributes.STREET_SUFFIX_ABBR ?? ''}`.trim()).filter(Boolean))],
    flood: zones,
    parcels,
    homes,
  }
})
if (villages.length !== 27) throw new Error('There must be 27 villages')
const homeTotal = villages.reduce((s, v) => s + v.countyHomes, 0)
if (homeTotal < 1150 || homeTotal > 1300) throw new Error(`County dwellings ${homeTotal} are far from the association's figure`)

const docks = Object.entries(DOCK_PLATS).map(([name, plat]) => {
  const rows = byPlat.get(plat) ?? []
  if (!rows.length) throw new Error(`No parcels for ${name}`)
  return { name, units: rows.length }
})
const marinaOwner = [...new Set(all.filter((p) => p.attributes.PROPERTY_USE === 'AIRPORT/MARINA' || p.attributes.PROPERTY_USE === 'WORKING WATERFRONT').map((p) => p.attributes.OWNER_NAME1))]

// ── MLS snapshot: closed sales, last 365 days ────────────────────────────

async function listings(search) {
  const text = await (await fetch(YLOPO + encodeURIComponent(JSON.stringify(search)))).text()
  return JSON.parse(text.slice(text.indexOf('(') + 1, text.lastIndexOf(')')))
}
const now = new Date()
const retrieved = now.toISOString().slice(0, 10)
const from = new Date(Date.UTC(now.getUTCFullYear() - 1, now.getUTCMonth(), now.getUTCDate() + 1)).toISOString().slice(0, 10)
const sold = []
for (let page = 1; page <= 80; page++) {
  const batch = await listings({ locations: JL_SCOPE.locations, limit: 10, page, soldOnly: true })
  if (!Array.isArray(batch)) throw new Error('The listing feed did not answer with a list')
  sold.push(...batch)
  if (batch.length < 10 || (batch.at(-1).soldDate ?? '').slice(0, 10) < from) break
}
const norm = (v) => (v ?? '').toUpperCase().replace(/[^A-Z0-9]+/g, ' ').trim()
const aliasOf = new Map(Object.entries(VILLAGE_ALIASES).flatMap(([slug, v]) => v.names.map((n) => [norm(n), slug])))
const streetVillage = new Map()
for (const v of villages) for (const p of v.homes) {
  const street = norm(p.attributes.STREET_NAME)
  if (!streetVillage.has(street)) streetVillage.set(street, new Set())
  streetVillage.get(street).add(v.slug)
}
/** The listing's own plat name first; failing that, a street only one village uses. */
function villageOf(l) {
  for (const n of l.listingAttribute?.subdivisionInfo ?? []) if (aliasOf.has(norm(n))) return aliasOf.get(norm(n))
  const street = norm(l.address?.fullStreetAddress)
  for (const [name, set] of streetVillage) if (name && set.size === 1 && ` ${street} `.includes(` ${name} `)) return [...set][0]
  return null
}
/** One sale per street number + unit + closing date, however many MLSs carry it. */
function saleKey(l) {
  const words = norm(l.address?.fullStreetAddress).split(' ')
  const unit = words.length > 2 && /\d/.test(words.at(-1)) ? words.at(-1) : ''
  return `${words[0]}|${unit}|${(l.soldDate ?? '').slice(0, 10)}`
}
const seen = new Set()
const closed = []
for (const l of sold) {
  const date = (l.soldDate ?? '').slice(0, 10)
  const price = Number(l.soldPrice)
  if (date < from || date > retrieved || !(price > 100_000)) continue
  if (/rental|lease|land|vacant|commercial/i.test(l.listingPropertyType?.displayPropertyType ?? '')) continue
  const key = saleKey(l)
  if (seen.has(key)) continue
  seen.add(key)
  const village = villageOf(l)
  const area = Number(l.livingAreaSqFt)
  const days = l.onMarketDate ? Math.round((Date.parse(l.soldDate) - Date.parse(l.onMarketDate)) / 86_400_000) : null
  // Type from the village where the county settles it; the MLS entry otherwise.
  const group = villages.find((v) => v.slug === village)?.group
  const sub = l.listingPropertySubType?.displayPropertySubType ?? ''
  const type = group ? (group === 'condo' ? 'condo' : group === 'attached' ? 'attached' : 'single') : /condo/i.test(sub) ? 'condo' : /town|villa|attached/i.test(sub) && !/detached/i.test(sub) ? 'attached' : /single|detached/i.test(sub) ? 'single' : 'other'
  closed.push({ date, price, ppsf: area > 300 ? price / area : null, days: days != null && days >= 0 ? days : null, village, type })
}
if (closed.length < 20) throw new Error(`Only ${closed.length} closed sales found; refusing to publish a thin snapshot`)
const med = (xs) => {
  const s = xs.filter((x) => x != null).sort((a, b) => a - b)
  if (!s.length) return null
  const m = Math.floor(s.length / 2)
  return Math.round(s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2)
}
const summary = (rows) => ({
  count: rows.length,
  medianPrice: med(rows.map((r) => r.price)),
  low: rows.length ? Math.min(...rows.map((r) => r.price)) : null,
  high: rows.length ? Math.max(...rows.map((r) => r.price)) : null,
  medianPpsf: med(rows.map((r) => r.ppsf)),
  medianDays: med(rows.map((r) => r.days)),
})
/** A village figure needs at least this many sales to be shown. */
const MIN_SAMPLE = 5
const market = {
  from,
  to: retrieved,
  all: summary(closed),
  byType: Object.fromEntries(['single', 'attached', 'condo'].map((t) => [t, summary(closed.filter((r) => r.type === t))])),
  unassigned: closed.filter((r) => !r.village).length,
  minSample: MIN_SAMPLE,
  villages: Object.fromEntries(
    villages.map((v) => {
      const rows = closed.filter((r) => r.village === v.slug)
      return [v.slug, rows.length >= MIN_SAMPLE ? summary(rows) : { count: rows.length }]
    }),
  ),
}

// ── Map ──────────────────────────────────────────────────────────────────

const W = 1000
const SCALE = W / ((EAST - WEST) * M_LNG)
const H = Math.round((NORTH - SOUTH) * M_LAT * SCALE)
const X = (lng) => ((lng - WEST) * M_LNG * SCALE).toFixed(1)
const Y = (lat) => ((NORTH - lat) * M_LAT * SCALE).toFixed(1)
const ringPath = (ring) => ring.map(([lng, lat], i) => `${i ? 'L' : 'M'}${X(lng)} ${Y(lat)}`).join('') + 'Z'
const linePath = (line) => line.map(([lng, lat], i) => `${i ? 'L' : 'M'}${X(lng)} ${Y(lat)}`).join('')
const shapes = (features) => {
  const seen = new Set()
  for (const f of features) for (const ring of f.geometry.rings) seen.add(ringPath(ring))
  return [...seen].join('')
}
const STYLE = {
  condo: ['#E4B7A0', '#9C5B3C', 'Condominium village'],
  attached: ['#D9C4E4', '#76508F', 'Villas and townhomes'],
  single: ['#F1DFAE', '#8A6E33', 'Single-family village'],
  estate: ['#F6C95F', '#7A5200', 'Single-family with salt-water frontage'],
}
/** The point deepest inside a ring, found on a grid: for large irregular condo parcels, whose average corner can fall outside. */
function deepest(ring) {
  const xs = ring.map((p) => p[0])
  const ys = ring.map((p) => p[1])
  let best = null
  let depth = -1
  for (let i = 1; i < 40; i++) for (let j = 1; j < 40; j++) {
    const pt = [Math.min(...xs) + ((Math.max(...xs) - Math.min(...xs)) * i) / 40, Math.min(...ys) + ((Math.max(...ys) - Math.min(...ys)) * j) / 40]
    if (!inPolygon(pt, [ring])) continue
    const d = Math.min(...ring.map((q) => Math.hypot((pt[0] - q[0]) * M_LNG, (pt[1] - q[1]) * M_LAT)))
    if (d > depth) {
      depth = d
      best = pt
    }
  }
  return best
}
const area = (ring) => Math.abs(ring.reduce((a, p, i) => a + p[0] * ring[(i + 1) % ring.length][1] - ring[(i + 1) % ring.length][0] * p[1], 0))
/** Where the number sits: inside the largest condo parcel, or on the home parcel nearest the average of them all. */
function anchor(v) {
  if (v.group === 'condo') {
    const largest = v.homes.flatMap((p) => p.geometry.rings).sort((a, b) => area(b) - area(a))[0]
    const pt = deepest(largest)
    if (pt) return pt
  }
  const pts = v.homes.map((p) => centre(p.geometry.rings))
  const mean = pts.reduce((a, p) => [a[0] + p[0] / pts.length, a[1] + p[1] / pts.length], [0, 0])
  return pts.reduce((best, p) => (Math.hypot(p[0] - mean[0], p[1] - mean[1]) < Math.hypot(best[0] - mean[0], best[1] - mean[1]) ? p : best))
}
const placed = []
const markers = villages.map((v, i) => {
  const [lng, lat] = anchor(v)
  let x = +X(lng)
  let y = +Y(lat)
  // Nudge apart any two numbers that would overlap.
  while (placed.some(([a, b]) => Math.hypot(a - x, b - y) < 27)) y += 9
  placed.push([x, y])
  return { slug: v.slug, n: i + 1, x, y }
})
const nameOf = (slug) => slug.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ').replace('Jonathans', "Jonathan's").replace('Traders', "Trader's")
const villageLayer = villages
  .map((v, i) => {
    const m = markers[i]
    const [fill, stroke] = STYLE[v.group]
    return `<a href="/communities/jonathans-landing#village-${v.slug}" target="_top" aria-label="${i + 1}. ${nameOf(v.slug)}, ${STYLE[v.group][2].toLowerCase()}">
<title>${i + 1}. ${nameOf(v.slug)}</title>
<path d="${shapes(v.homes)}" fill="${fill}" stroke="${stroke}" stroke-width="0.7"/>
<circle cx="${m.x}" cy="${m.y}" r="13" fill="#0B1929" stroke="#fff" stroke-width="2"/>
<text x="${m.x}" y="${(m.y + 4.5).toFixed(1)}" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">${i + 1}</text>
</a>`
  })
  .join('\n')

const pts = (name) => roads.filter((f) => f.attributes.STREET === name).flatMap((f) => f.geometry.paths.flat())
function meet(a, b, within = 60) {
  let best = null
  let gap = Infinity
  for (const p of pts(a)) for (const q of pts(b)) {
    const d = Math.hypot((p[0] - q[0]) * M_LNG, (p[1] - q[1]) * M_LAT)
    if (d < gap) {
      gap = d
      best = p
    }
  }
  if (!best || gap > within) throw new Error(`${a} no longer meets ${b} (${Math.round(gap)} m)`)
  return best
}
const streetNames = [...new Set(roads.map((r) => r.attributes.STREET).filter(Boolean))]
const need = (re) => {
  const hit = streetNames.find((n) => re.test(n))
  if (!hit) throw new Error(`No street like ${re}; have ${streetNames.join(', ')}`)
  return hit
}
const A1A = need(/^S Alternate A1A/)
const INDIANTOWN = need(/^E Indiantown Rd/)
const towardMid = (p, name, m) => {
  // A point on `name`, `m` metres inside the community from the junction.
  const list = pts(name)
  return list.reduce((best, q) => (Math.abs(Math.hypot((q[0] - p[0]) * M_LNG, (q[1] - p[1]) * M_LAT) - m) < Math.abs(Math.hypot((best[0] - p[0]) * M_LNG, (best[1] - p[1]) * M_LAT) - m) ? q : best))
}
const gates = [
  ['North gate', towardMid(meet(need(/^Jonathan Dr/), INDIANTOWN, 200), need(/^Jonathan Dr/), 90)],
  ['Central gate', towardMid(meet(need(/^Jonathan Dickinson|^Dickinson/), A1A), need(/^Jonathan Dickinson|^Dickinson/), 90)],
  ['South gate', towardMid(meet(need(/^Barrow Island/), need(/^Casseekey Island/)), need(/^Barrow Island/), 40)],
]
const major = new Set(streetNames.filter((n) => /Alternate A1A|Indiantown/.test(n)))
const roadPaths = (test) => roads.filter((f) => test(f.attributes.STREET)).flatMap((f) => f.geometry.paths.map(linePath)).join('')
// Streets the county files homes on, plus the community's spine roads.
const insideStreets = new Set(villages.flatMap((v) => v.streets.map((s) => s.toUpperCase())))
const isInside = (n) => n && !major.has(n) && (insideStreets.has(n.toUpperCase()) || /Captain Kirle|Dickinson|Jonathan|Casseekey|Barrow Island|Bridgegate|Passage|Bay St/.test(n))

const parcelCentre = (test, what) => {
  const hits = all.filter((p) => test(p.attributes)).sort((a, b) => b.attributes.ACRES - a.attributes.ACRES)
  if (!hits.length) throw new Error(`No parcel for ${what}`)
  return centre(hits[0].geometry.rings)
}
const facilities = [
  { key: 'A', label: 'Village golf clubhouse', approx: false, at: parcelCentre((a) => a.SITE_ADDR_STR === '16823 CAPTAIN KIRLE DR', 'clubhouse') },
  // Position read from the association's own map; the county has no separate parcel for it.
  { key: 'B', label: 'Tennis, pickleball and fitness (approximate)', approx: true, at: [-80.0877, 26.9256] },
  { key: 'C', label: 'Marina', approx: false, at: parcelCentre((a) => a.SITE_ADDR_STR === '3238 CASSEEKEY ISLAND RD' && a.PROPERTY_USE === 'AIRPORT/MARINA', 'marina') },
  { key: 'D', label: 'Property owners association office', approx: false, at: parcelCentre((a) => a.SITE_ADDR_STR === '3755 BARROW ISLAND RD' && /OWNERS/.test(a.OWNER_NAME1 ?? ''), 'POA office') },
]
const facilityLayer = facilities
  .map((f) => `<g><rect x="${(+X(f.at[0]) - 11).toFixed(1)}" y="${(+Y(f.at[1]) - 11).toFixed(1)}" width="22" height="22" rx="4" fill="#fff" stroke="#0B1929" stroke-width="2.5"${f.approx ? ' stroke-dasharray="4 3"' : ''}/><text x="${X(f.at[0])}" y="${(+Y(f.at[1]) + 5).toFixed(1)}" text-anchor="middle" font-size="13" font-weight="700">${f.key}</text></g>`)
  .join('')
const gateLayer = gates
  .map(([label, at]) => `<circle cx="${X(at[0])}" cy="${Y(at[1])}" r="7" fill="#C9A961" stroke="#0B1929" stroke-width="2"/><text x="${(+X(at[0]) + 11).toFixed(1)}" y="${(+Y(at[1]) - 8).toFixed(1)}" font-size="15" font-weight="700" paint-order="stroke" stroke="#F8FAFC" stroke-width="4">${label}</text>`)
  .join('')
const label = (lng, lat, text, extra = '') => `<text x="${X(lng)}" y="${Y(lat)}" ${extra}>${text}</text>`
const rot = (lng, lat, deg) => `transform="rotate(${deg} ${X(lng)} ${Y(lat)})"`
const QUARTER = 402.336 * SCALE
const legend = [
  ...Object.values(STYLE).map(([fill, stroke, text]) => `<rect x="0" y="0" width="18" height="12" fill="${fill}" stroke="${stroke}"/><text x="26" y="11">${text}</text>`),
  `<rect width="18" height="12" fill="#D5E5C8"/><text x="26" y="11">Golf course land</text>`,
  `<rect width="18" height="12" fill="#7FB2D9"/><text x="26" y="11">Salt water: Intracoastal and canals</text>`,
  `<rect width="18" height="12" fill="#DCEBF3" stroke="#7FA9C4" stroke-dasharray="3 2"/><text x="26" y="11">Lakes and inland canals (no ocean access)</text>`,
  `<circle cx="9" cy="6" r="6" fill="#C9A961" stroke="#0B1929"/><text x="26" y="11">Gate (approximate)</text>`,
]
const LEGEND_H = legend.length * 22 + 20

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H + LEGEND_H}" font-family="ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="15" fill="#0B1929" role="group" aria-label="Map of the 27 villages of Jonathan's Landing">
<rect width="${W}" height="${H + LEGEND_H}" fill="#F8FAFC"/>
<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<path d="${shapes(inland)}" fill="#DCEBF3" stroke="#7FA9C4" stroke-width="0.8" stroke-dasharray="3 2"/>
<path d="${shapes(salt)}" fill="#7FB2D9" fill-rule="evenodd"/>
<path d="${shapes(golfParcels)}" fill="#D5E5C8"/>
<path d="${roadPaths((n) => major.has(n))}" fill="none" stroke="#64748B" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
<path d="${roadPaths(isInside)}" fill="none" stroke="#94A3B8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
${villageLayer}
<path d="${shapes(all.filter((p) => ['AIRPORT/MARINA', 'AIRPORT/MARINA CONDO', 'WORKING WATERFRONT'].includes(p.attributes.PROPERTY_USE)))}" fill="none" stroke="#0B1929" stroke-width="1.5" stroke-dasharray="5 4"/>
${gateLayer}
${facilityLayer}
<g paint-order="stroke" stroke="#F8FAFC" stroke-width="4" stroke-linejoin="round" font-weight="600">
${label(-80.0775, 26.9283, 'Intracoastal Waterway', `text-anchor="middle" font-style="italic" fill="#23465F" font-size="18" ${rot(-80.0775, 26.9283, 72)}`)}
${label(-80.0944, 26.9232, 'Alternate A1A', `text-anchor="middle" fill="#475569" ${rot(-80.0944, 26.9232, -89)}`)}
${label(-80.0858, 26.93385, 'Indiantown Road', 'text-anchor="middle" fill="#475569"')}
${label(-80.0883, 26.9276, 'Captain Kirle Dr', `text-anchor="middle" fill="#475569" font-size="12" ${rot(-80.0883, 26.9276, 62)}`)}
${label(-80.0800, 26.9205, 'Casseekey Island Rd', `text-anchor="middle" fill="#475569" font-size="12" ${rot(-80.0800, 26.9205, 80)}`)}
${label(-80.0868, 26.9199, 'Barrow Island Rd', 'text-anchor="middle" fill="#475569" font-size="12"')}
${label(-80.0764, 26.9330, 'To Jupiter Inlet by water ↑', 'text-anchor="end" font-size="13"')}
</g>
<g stroke="#0B1929"><path d="M34 52 l9 26 h-18 z"/><text x="34" y="40" text-anchor="middle" stroke="none" font-weight="700">N</text>
<path d="M${(W - 40 - QUARTER).toFixed(1)} ${H - 24} h${QUARTER.toFixed(1)}" stroke-width="3"/><text x="${(W - 40 - QUARTER).toFixed(1)}" y="${H - 34}" stroke="none">¼ mile</text></g>
</svg>
<g font-size="15" transform="translate(24 ${H + 14})">
${legend.map((row, i) => `<g transform="translate(0 ${i * 22})">${row}</g>`).join('')}
<g transform="translate(520 0)" font-size="15">${facilities.map((f, i) => `<text x="0" y="${11 + i * 22}"><tspan font-weight="700">${f.key}</tspan>  ${f.label}</text>`).join('')}<text x="0" y="${11 + 4 * 22}">Dashed outline: marina and deeded-slip parcels</text></g>
</g>
</svg>
`

// ── Regional inset: the two golf campuses ────────────────────────────────

const OLD_TRAIL = [-80.2041, 26.9764] // 18505 SE Clubhouse Dr; census and Esri geocoders agree within about 0.5 mi.
const VILLAGE = [-80.0897, 26.923]
const iw = 900
const ih = 420
const IX = (lng) => (((lng - -80.235) / 0.185) * iw).toFixed(1)
const IY = (lat) => (((27.0 - lat) / 0.1) * ih).toFixed(1)
const miles = Math.hypot((OLD_TRAIL[0] - VILLAGE[0]) * M_LNG, (OLD_TRAIL[1] - VILLAGE[1]) * M_LAT) / 1609.34
const COUNTY_LINE = 26.9709
const inset = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${iw} ${ih}" font-family="ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="15" fill="#0B1929">
<title>The two Jonathan's Landing golf campuses: the Village campus in the residential community and the Old Trail campus to the west</title>
<rect width="${iw}" height="${ih}" fill="#F8FAFC"/>
<rect x="${IX(-80.0765)}" y="0" width="${(iw - +IX(-80.0765)).toFixed(1)}" height="${ih}" fill="#DCEBF3"/>
<path d="M${IX(-80.0815)} 0 L${IX(-80.0815)} ${ih}" stroke="#7FB2D9" stroke-width="9"/>
<path d="M0 ${IY(26.934)} H${IX(-80.0765)}" stroke="#94A3B8" stroke-width="5"/>
<path d="M${IX(-80.128)} 0 L${IX(-80.118)} ${ih}" stroke="#64748B" stroke-width="5"/>
<path d="M${IX(-80.178)} 0 L${IX(-80.134)} ${ih}" stroke="#64748B" stroke-width="5" stroke-dasharray="12 5"/>
<path d="M0 ${IY(COUNTY_LINE)} H${IX(-80.13)}" stroke="#0B1929" stroke-width="1.5" stroke-dasharray="3 4"/>
<text x="16" y="${+IY(COUNTY_LINE) - 8}" font-size="13">Martin County</text><text x="16" y="${+IY(COUNTY_LINE) + 18}" font-size="13">Palm Beach County</text>
<path d="M${IX(OLD_TRAIL[0])} ${IY(OLD_TRAIL[1])} L${IX(VILLAGE[0])} ${IY(VILLAGE[1])}" stroke="#8A6E33" stroke-width="2" stroke-dasharray="6 6"/>
<circle cx="${IX(OLD_TRAIL[0])}" cy="${IY(OLD_TRAIL[1])}" r="12" fill="#D5E5C8" stroke="#0B1929" stroke-width="2.5"/>
<text x="${+IX(OLD_TRAIL[0]) + 20}" y="${+IY(OLD_TRAIL[1]) + 2}" font-weight="700" font-size="17" paint-order="stroke" stroke="#F8FAFC" stroke-width="5">Old Trail campus</text>
<text x="${+IX(OLD_TRAIL[0]) + 20}" y="${+IY(OLD_TRAIL[1]) + 22}" paint-order="stroke" stroke="#F8FAFC" stroke-width="5">Medal and Match courses · no homes of this community</text>
<circle cx="${IX(VILLAGE[0])}" cy="${IY(VILLAGE[1])}" r="12" fill="#F6C95F" stroke="#0B1929" stroke-width="2.5"/>
<text x="${+IX(VILLAGE[0]) - 20}" y="${+IY(VILLAGE[1]) + 34}" text-anchor="end" font-weight="700" font-size="17" paint-order="stroke" stroke="#F8FAFC" stroke-width="5">Village campus</text>
<text x="${+IX(VILLAGE[0]) - 20}" y="${+IY(VILLAGE[1]) + 54}" text-anchor="end" paint-order="stroke" stroke="#F8FAFC" stroke-width="5">The 27 villages and the Village course</text>
<text x="${IX(-80.152)}" y="${+IY(26.947)}" text-anchor="middle" font-weight="700" paint-order="stroke" stroke="#F8FAFC" stroke-width="5">about ${Math.round(miles)} miles apart in a straight line · about 12 by road</text>
<g font-size="13" font-weight="600" fill="#475569"><text x="${+IX(-80.2) }" y="${+IY(26.934) - 8}">Indiantown Road</text><text x="${+IX(-80.1225) + 8}" y="40">I-95</text><text x="${+IX(-80.168) - 8}" y="40" text-anchor="end">Florida’s Turnpike</text><text x="${+IX(-80.072)}" y="40" fill="#23465F">Atlantic</text></g>
<text x="16" y="${ih - 14}" font-size="12">Schematic. Roads and the county line are indicative; do not navigate by it.</text>
</svg>
`

const data = {
  retrieved,
  rollYear,
  totals: {
    countyHomes: homeTotal,
    types: villages.reduce((a, v) => (Object.entries(v.types).forEach(([k, n]) => (a[k] = (a[k] ?? 0) + n)), a), {}),
    vacant: villages.reduce((s, v) => s + v.vacant, 0),
  },
  docks,
  marinaOwner,
  oldTrailMiles: Math.round(miles * 10) / 10,
  facilities: facilities.map(({ key, label, approx }) => ({ key, label, approx })),
  villages: villages.map(({ parcels, homes, ...v }, i) => ({ ...v, n: i + 1 })),
  market,
}
writeFileSync(new URL('../src/lib/jonathansLandingData.generated.json', import.meta.url), JSON.stringify(data, null, 1) + '\n')
mkdirSync(new URL('../public/images/jonathans-landing/', import.meta.url), { recursive: true })
writeFileSync(new URL('../public/images/jonathans-landing/jonathans-landing-map.svg', import.meta.url), svg)
writeFileSync(new URL('../public/images/jonathans-landing/old-trail-inset.svg', import.meta.url), inset)

console.log(`${all.length} parcels; ${homeTotal} dwellings`, data.totals.types, `tax roll ${rollYear}; docks`, docks, marinaOwner)
for (const v of data.villages) console.log(String(v.n).padStart(2), v.slug.padEnd(17), v.countyHomes, JSON.stringify(v.types), v.built && `${v.built.first}-${v.built.last}`, v.livingArea && `${v.livingArea.low}-${v.livingArea.high}`, `salt ${v.saltLots} inland ${v.inlandLots} golf ${v.golfLots}/${v.lots}`, JSON.stringify(v.flood))
console.log('market', market.from, market.to, market.all, market.byType, 'unassigned', market.unassigned)
console.log(Object.entries(market.villages).map(([k, v]) => `${k}:${v.count}`).join(' '))
console.log(`map ${(svg.length / 1024).toFixed(0)} KB`)
