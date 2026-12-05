// Builds the county-record data, the dated closed-sales summary and the static
// map for /communities/bears-club.
//
//   node scripts/build-bears-club-data.mjs
//
// Writes:
//   src/lib/bearsClubData.generated.json
//   public/images/bears-club/bears-club-map.svg
//
// HOW THE COMMUNITY IS DEFINED
//   Every Property Appraiser parcel whose recorded plat (SUBDIV_NAME) begins
//   "BEARS CLUB". No owner name is written to either output.
//
// CLOSED SALES
//   MLS closings (the same feed the page's widgets read) for the union of names
//   in src/lib/bearsClubScope.ts, over rolling 24 and 36 month windows ending on
//   the run date. A median is only produced for a group of MIN_FOR_MEDIAN or
//   more. Days on market is not computed: the feed's figure does not stop at
//   closing.
//
// LANDMARKS (read off the county's 2026 aerial on 2026-12-04, not parcels)
//   Clubhouse (county address 250 Bears Club Drive), practice range, par-3
//   course (on the 2002 addition's golf parcel), and the six-residence site by
//   the clubhouse that the Town of Jupiter approved in June 2023.
//   Gatehouses, maintenance areas and access points are deliberately not drawn.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const GIS = 'https://gis.pbcgov.org/arcgis/rest/services'
const PARCELS = `${GIS}/Parcels/PARCEL_INFO/MapServer/4`
const WATER = `${GIS}/ENG/WATER/MapServer/34`
const CENTERLINE = `${GIS}/ENG/CENTERLINE/MapServer/0`

const WEST = -80.0912
const EAST = -80.0738
const SOUTH = 26.8806
const NORTH = 26.8992
const envelope = { geometry: `${WEST},${SOUTH},${EAST},${NORTH}`, geometryType: 'esriGeometryEnvelope', inSR: '4326', spatialRel: 'esriSpatialRelIntersects' }

const CLUBHOUSE = [-80.08584, 26.89064]
const COTTAGES = [-80.08494, 26.89055]
const NEW_RESIDENCES = [-80.08516, 26.88955]
const GOLF_VILLAS = [-80.08612, 26.88878]
const PRACTICE = [-80.08575, 26.89345]
const PAR_THREE = [-80.08742, 26.89418]

const MIN_FOR_MEDIAN = 5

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
  query(PARCELS, { where: "UPPER(SUBDIV_NAME) LIKE 'BEARS CLUB%'", outFields: 'PARCEL_NUMBER,ACRES,STREET_NUMBER,STREET_NAME,STREET_SUFFIX_ABBR,PRE_DIR,MUNICIPALITY,SUBDIV_NAME,PROPERTY_USE', returnGeometry: 'true' }),
  query(WATER, { ...envelope, where: '1=1', outFields: 'OBJECTID,TYPE', returnGeometry: 'true' }),
  query(CENTERLINE, { ...envelope, where: '1=1', outFields: 'STREET', returnGeometry: 'true' }),
])

const A = (p) => p.attributes
const homes = parcels.filter((p) => A(p).PROPERTY_USE === 'SINGLE FAMILY')
const vacant = parcels.filter((p) => A(p).PROPERTY_USE === 'VACANT')
const condos = parcels.filter((p) => A(p).PROPERTY_USE === 'CONDOMINIUM')
const golf = parcels.filter((p) => A(p).PROPERTY_USE === 'GOLF COURSE')
const district = parcels.filter((p) => A(p).PROPERTY_USE === 'DISTRICTS')
if (homes.length < 60 || condos.length < 20 || !golf.length) throw new Error(`Unexpected parcel mix: ${homes.length} homes, ${condos.length} condos, ${golf.length} golf`)

const isAddition = (p) => /ADDN/.test(A(p).SUBDIV_NAME)
const isCottageTract = (p) => /COTTAGE TR/.test(A(p).SUBDIV_NAME)
const vacantLots = vacant.filter((p) => !isCottageTract(p))
const newSite = vacant.filter(isCottageTract)
const golfVillas = condos.filter((p) => /GOLF VILLAS/.test(A(p).SUBDIV_NAME))
const cottages = condos.filter((p) => !/GOLF VILLAS/.test(A(p).SUBDIV_NAME))

const round = (n) => Math.round(n * 100) / 100
const median = (xs) => {
  const s = [...xs].sort((a, b) => a - b)
  const m = s.length >> 1
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2
}
const lotStats = (set) => {
  const acres = set.map((p) => Number(A(p).ACRES))
  return { count: set.length, min: round(Math.min(...acres)), median: round(median(acres)), max: round(Math.max(...acres)) }
}

const title = (s) => s.toLowerCase().replace(/\b[a-z]/g, (c) => c.toUpperCase())
const streetOf = (a) => {
  const base = `${a.PRE_DIR === 'W' ? 'West ' : ''}${title(a.STREET_NAME)} ${{ DR: 'Drive' }[a.STREET_SUFFIX_ABBR] ?? title(a.STREET_SUFFIX_ABBR ?? '')}`
  return base.replace('Bears Club', 'Bear’s Club').trim()
}
const streetMap = new Map()
for (const p of [...homes, ...vacantLots, ...condos]) {
  const a = A(p)
  if (!a.STREET_NAME) continue
  const name = streetOf(a)
  const row = streetMap.get(name) ?? { name, houses: 0, vacant: 0, condos: 0, numbers: [], acres: [] }
  if (a.PROPERTY_USE === 'CONDOMINIUM') row.condos++
  else {
    row[a.PROPERTY_USE === 'VACANT' ? 'vacant' : 'houses']++
    row.acres.push(Number(a.ACRES))
  }
  row.numbers.push(Number(a.STREET_NUMBER))
  streetMap.set(name, row)
}
const streets = [...streetMap.values()]
  .map(({ numbers, acres, ...r }) => ({
    ...r,
    from: Math.min(...numbers),
    to: Math.max(...numbers),
    lotAcres: acres.length ? { min: round(Math.min(...acres)), median: round(median(acres)), max: round(Math.max(...acres)) } : null,
  }))
  .sort((a, b) => b.houses + b.condos - (a.houses + a.condos))

// ── Closed sales (MLS) ───────────────────────────────────────────────────

const scope = readFileSync(new URL('../src/lib/bearsClubScope.ts', import.meta.url), 'utf8')
const block = scope.slice(scope.indexOf('export const BEARS_LOCATIONS'), scope.indexOf('export const GOLF_VILLA_LOCATIONS'))
const J = { city: 'Jupiter', state: 'FL' }
const locations = [...block.matchAll(/(comm|sub)\('([^']+)'\)/g)].map(([, kind, name]) => ({ [kind === 'comm' ? 'community' : 'subdivision']: name, ...J }))
if (locations.length < 8) throw new Error('Could not read BEARS_LOCATIONS')

async function listings(search) {
  const url = `https://portal.ylopo.com/api/1.0/listings?partyWebsite=search.doyouneedahome.com&callback=cb&s=${encodeURIComponent(JSON.stringify(search))}`
  const t = await (await fetch(url)).text()
  const i = t.indexOf('cb([')
  if (i < 0) throw new Error('Listing feed returned no array')
  return JSON.parse(t.slice(i + 3, t.lastIndexOf(')')))
}
// The union plus each name alone, merged by MLS number: the union can drop a second sale of one address.
const sold = new Map()
for (const set of [locations, ...locations.map((l) => [l])]) {
  // The provider returns homes only unless land is asked for by name.
  const found = [
    ...(await listings({ locations: set, limit: 100, soldOnly: true })),
    ...(await listings({ locations: set, limit: 100, soldOnly: true, propertyTypes: ['land'] })),
  ]
  for (const r of found) {
    if (r.soldDate && Number(r.soldPrice) > 0) sold.set(r.mlsNumber, r)
  }
}
const kind = (r) => {
  const s = r.address?.fullStreetAddress ?? ''
  if (/land|lot/i.test(r.listingPropertyType?.displayPropertyType ?? '') || !(Number(r.livingAreaSqFt) > 0)) return 'homesite'
  if (/orso/i.test(s)) return 'golfVilla'
  if (/villa dr/i.test(s)) return 'cottage'
  if (/bears club/i.test(s)) return 'estate'
  throw new Error(`Closing on an unexpected street: ${s}`)
}
const rows = [...sold.values()].map((r) => ({ kind: kind(r), date: r.soldDate.slice(0, 10), price: Number(r.soldPrice), sqft: Number(r.livingAreaSqFt) || 0 }))

const retrieved = new Date().toISOString().slice(0, 10)
const monthsBack = (n) => {
  const d = new Date(`${retrieved}T12:00:00Z`)
  d.setUTCMonth(d.getUTCMonth() - n)
  return d.toISOString().slice(0, 10)
}
const summarize = (set) => {
  if (!set.length) return { count: 0 }
  const prices = set.map((r) => r.price)
  const ppsf = set.filter((r) => r.sqft).map((r) => r.price / r.sqft)
  return {
    count: set.length,
    low: Math.min(...prices),
    high: Math.max(...prices),
    ...(set.length >= MIN_FOR_MEDIAN && { median: Math.round(median(prices)), medianPerSqFt: Math.round(median(ppsf)) }),
  }
}
const windowStats = (months) => {
  const from = monthsBack(months)
  const set = rows.filter((r) => r.date >= from)
  return {
    months,
    from,
    to: retrieved,
    homes: set.filter((r) => r.kind !== 'homesite').length,
    homesites: set.filter((r) => r.kind === 'homesite').length,
    estate: summarize(set.filter((r) => r.kind === 'estate')),
    golfVilla: summarize(set.filter((r) => r.kind === 'golfVilla')),
    cottage: summarize(set.filter((r) => r.kind === 'cottage')),
  }
}

const data = {
  retrieved,
  sources: { parcels: PARCELS, water: WATER, centerline: CENTERLINE },
  municipalities: [...new Set(homes.map((p) => A(p).MUNICIPALITY).filter(Boolean))],
  counts: { houses: homes.length, vacantLots: vacantLots.length, golfVillas: golfVillas.length, cottages: cottages.length },
  golfAcres: Math.round(golf.reduce((n, p) => n + Number(A(p).ACRES), 0)),
  lots: { original: lotStats(homes.filter((p) => !isAddition(p))), addition: lotStats(homes.filter(isAddition)) },
  streets,
  sales: [windowStats(24), windowStats(36)],
}
if (data.sales[1].homes < 10) throw new Error(`Only ${data.sales[1].homes} closings in 36 months; check the feed`)
writeFileSync(new URL('../src/lib/bearsClubData.generated.json', import.meta.url), JSON.stringify(data, null, 1) + '\n')

// ── Static map ───────────────────────────────────────────────────────────

const M_LAT = 111_320
const M_LNG = M_LAT * Math.cos((((SOUTH + NORTH) / 2) * Math.PI) / 180)
const W = 1000
const SCALE = W / ((EAST - WEST) * M_LNG)
const H = Math.round((NORTH - SOUTH) * M_LAT * SCALE)
const X = (lng) => +((lng - WEST) * M_LNG * SCALE).toFixed(1)
const Y = (lat) => +((NORTH - lat) * M_LAT * SCALE).toFixed(1)
const ringPath = (r) => r.map(([x, y], i) => `${i ? 'L' : 'M'}${X(x)} ${Y(y)}`).join('') + 'Z'
const linePath = (l) => l.map(([x, y], i) => `${i ? 'L' : 'M'}${X(x)} ${Y(y)}`).join('')
const shapes = (features) => [...new Set(features.flatMap((f) => f.geometry.rings.map(ringPath)))].join('')

const lakes = water.filter((f) => /^(LAKE|POND)$/.test(A(f).TYPE))
const bigWater = water.filter((f) => /ICWW|CANAL|RIVER|OCEAN/.test(A(f).TYPE))
const roadNames = [...new Set(roads.map((f) => A(f).STREET))]
const isInside = (n) => /BEARS CLUB|DEL ORSO|^VILLA DR/i.test(n ?? '')
const isMajor = (n) => /DONALD ROSS|FREDERICK SMALL|US HIGHWAY|PALMWOOD|ALTERNATE A1A/i.test(n ?? '')
const insideRoads = roadNames.filter(isInside)
if (!insideRoads.length || !roadNames.some((n) => /DONALD ROSS/i.test(n))) throw new Error(`Road names changed: ${roadNames.join(', ')}`)
const roadPaths = (test) => roads.filter((f) => test(A(f).STREET)).flatMap((f) => f.geometry.paths.map(linePath)).join('')

const FONT = 21
const text = (x, y, s, extra = '') => `<text x="${x}" y="${y}" ${extra}>${s}</text>`
const at = (lng, lat, s, extra = '') => text(X(lng), Y(lat), s, extra)
const pin = (n, [lng, lat]) => `<circle cx="${X(lng)}" cy="${Y(lat)}" r="15" fill="#0B1929" stroke="#fff" stroke-width="3"/><text x="${X(lng)}" y="${Y(lat) + 6.5}" text-anchor="middle" fill="#fff" stroke="none" font-weight="700" font-size="18">${n}</text>`

const PINS = [
  ['Clubhouse', CLUBHOUSE],
  ['Practice range', PRACTICE],
  ['Nine-hole par-3 course', PAR_THREE],
  ['Golf villas (Via Del Orso Drive)', GOLF_VILLAS],
  ['Cottages (Villa Drive)', COTTAGES],
  ['Six new residences by the clubhouse', NEW_RESIDENCES],
]
const swatch = (fill, stroke = 'none') => `<rect width="26" height="17" fill="${fill}" stroke="${stroke}"/>`
const LEGEND = [
  [swatch('#F1DFAE', '#8A6E33'), 'Estate lots, original plats'],
  [swatch('#E8C48C', '#8A5A2B'), 'Estate lots, 2002 addition (West)'],
  [swatch('#D9B6CF', '#7A4A6B'), 'Golf villa and cottage condominiums'],
  [swatch('#C4DCAE'), 'Golf course parcels'],
  [swatch('#8FB28A'), 'Improvement district land'],
  [swatch('#A9CBE3'), 'Water'],
  ['<path d="M0 9h26" stroke="#8A6E33" stroke-width="3"/>', 'Community streets'],
  ['<path d="M0 9h26" stroke="#64748B" stroke-width="7"/>', 'Public roads'],
]
const FOOT = 330

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H + FOOT}" width="${W}" height="${H + FOOT}" font-family="ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="${FONT}" fill="#0B1929">
<title>The Bear’s Club, Jupiter: clubhouse, golf, residential areas and surrounding roads</title>
<rect width="${W}" height="${H + FOOT}" fill="#fff"/>
<clipPath id="w"><rect width="${W}" height="${H}"/></clipPath>
<g clip-path="url(#w)">
<rect width="${W}" height="${H}" fill="#F1F5F9"/>
<path d="${shapes(district)}" fill="#8FB28A" fill-rule="evenodd"/>
<path d="${shapes(golf)}" fill="#C4DCAE" fill-rule="evenodd"/>
<path d="${shapes([...lakes, ...bigWater])}" fill="#A9CBE3"/>
<path d="${shapes([...homes, ...vacantLots].filter((p) => !isAddition(p)))}" fill="#F1DFAE" stroke="#B8975A" stroke-width="0.8"/>
<path d="${shapes([...homes, ...vacantLots].filter(isAddition))}" fill="#E8C48C" stroke="#8A5A2B" stroke-width="0.8"/>
<path d="${shapes([...condos, ...newSite])}" fill="#D9B6CF" stroke="#7A4A6B" stroke-width="1"/>
<path d="${roadPaths(isMajor)}" fill="none" stroke="#64748B" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
<path d="${roadPaths(isInside)}" fill="none" stroke="#8A6E33" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
<g paint-order="stroke" stroke="#fff" stroke-width="5" stroke-linejoin="round" font-weight="600" text-anchor="middle">
  <g fill="#334155">
    ${at(-80.0829, 26.88135, 'Donald Ross Road')}
    ${at(-80.0829, 26.89845, 'Frederick Small Road')}
  </g>
  ${at(-80.07935, 26.88622, 'Bear’s Club Drive', 'font-size="19"')}
  ${at(-80.08925, 26.89345, 'West Bear’s Club Dr', `font-size="19" transform="rotate(-55 ${X(-80.08925)} ${Y(26.89345)})"`)}
  <g fill="#2F5D23" font-size="22" letter-spacing="1">
    ${at(-80.0807, 26.8932, 'CHAMPIONSHIP COURSE')}
  </g>
  <g fill="#475569" font-size="18" font-style="italic">
    ${at(-80.08975, 26.8862, 'Trump National Jupiter', `transform="rotate(-80 ${X(-80.08975)} ${Y(26.8862)})"`)}
    ${at(-80.0873, 26.89885, 'Admirals Cove (north)')}
    ${at(-80.0829, 26.88083, 'Frenchman’s Creek (south)')}
  </g>
</g>
${PINS.map(([, ll], i) => pin(i + 1, ll)).join('\n')}
<g transform="translate(956 ${H - 70})"><path d="M0 -34 L13 8 L0 -1 L-13 8 Z" fill="#0B1929" stroke="#fff" stroke-width="2"/><text y="34" text-anchor="middle" font-weight="700">N</text></g>
</g>
<path d="M0 ${H}h${W}" stroke="#CBD5E1" stroke-width="2"/>
<g>
${PINS.map(([label], i) => `  <circle cx="32" cy="${H + 32 + i * 38}" r="14" fill="#0B1929"/><text x="32" y="${H + 38 + i * 38}" text-anchor="middle" fill="#fff" font-weight="700" font-size="17">${i + 1}</text>${text(56, H + 39 + i * 38, label, 'font-size="19"')}`).join('\n')}
${LEGEND.map(([mark, label], i) => `  <g transform="translate(560 ${H + 20 + i * 31})">${mark}${text(38, 16, label, 'font-size="19"')}</g>`).join('\n')}
  ${text(18, H + 290, 'Drawn from Palm Beach County parcel, water and road data; landmarks read from the county 2026 aerial.', 'font-size="17" fill="#475569"')}
  ${text(18, H + 315, `Built ${retrieved}. Approximate; not a survey. Independent map, not published by the club.`, 'font-size="17" fill="#475569"')}
</g>
</svg>
`
mkdirSync(new URL('../public/images/bears-club/', import.meta.url), { recursive: true })
writeFileSync(new URL('../public/images/bears-club/bears-club-map.svg', import.meta.url), svg)

console.log(data.counts, 'golf ac', data.golfAcres, data.municipalities)
console.log(data.lots)
console.log(data.streets)
console.log(JSON.stringify(data.sales))
console.log('roads', roadNames.filter((n) => isInside(n) || isMajor(n)).join(', '), '| water types', [...new Set(water.map((f) => A(f).TYPE))].join(','))
console.log(`map ${W}x${H + FOOT}, ${(svg.length / 1024).toFixed(0)} KB`)
