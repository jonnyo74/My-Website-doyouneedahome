// Builds the county-record data, the static map and the aerial photographs for
// /communities/old-palm.
//
//   node scripts/build-old-palm-map.mjs
//
// Writes:
//   src/lib/oldPalmData.generated.json
//   public/images/old-palm/old-palm-map.svg
//   public/images/old-palm/old-palm-aerial*.jpg
//
// SOURCES, IN ORDER OF WEIGHT
//   1. Palm Beach County GIS on the day the script runs: parcels (plat names,
//      street, acreage, owner of record), road centerlines, the county water
//      layer and the county's 2026 aerial photography.
//   2. An older Old Palm site plan (scan dated 2015), read for two things only:
//      which streets are grouped together, and where the clubhouse, gatehouses
//      and holes sit. The drawing itself is not reproduced or traced.
//
// HOW A STREET GETS A COLLECTION
//   The club publishes a typical homesite size for each collection (Golf 1/4
//   acre, Grand 1/2 acre, Custom 1 acre) and places Isle Estates on Plantation
//   Way. Grouped by street, the county lot sizes fall cleanly into those bands,
//   and the groups match the older plan's color groups. The totals add to the
//   314 homes the club states. The club does not publish a street list, so the
//   page says the matching is ours and to confirm it for an address.
//
// No owner names are read into the output. Owner of record is used only to
// separate association, district and club land from residential lots.
import { mkdirSync, writeFileSync } from 'node:fs'

const GIS = 'https://gis.pbcgov.org/arcgis/rest/services'
const PARCELS = `${GIS}/Parcels/PARCEL_INFO/MapServer/4`
const WATER = `${GIS}/ENG/WATER/MapServer/34`
const CENTERLINE = `${GIS}/ENG/CENTERLINE/MapServer/0`
const AERIAL = 'https://gis.pbcgov.org/image/rest/services/Aerialphotgraphy_2026_WebMercator/ImageServer/exportImage'

const COLLECTIONS = [
  {
    key: 'golf', name: 'Golf Estates', fill: '#EBCB7E', stroke: '#8A6E33',
    streets: ['GREEN BAYBERRY DR', 'ORANGE HIBISCUS LN', 'CALADIUM LN', 'PINK OLEANDER LN'],
  },
  { key: 'isle', name: 'Isle Estates', fill: '#9DB7E0', stroke: '#3C5A8A', streets: ['PLANTATION WAY'] },
  {
    key: 'grand', name: 'Grand Estates', fill: '#CDB4DB', stroke: '#6B4E86',
    streets: ['SAN SOVINO CT', 'TULIPA CT', 'CARDENA CT', 'VALEROS CT', 'BELLADONNA CT', 'ELINA CT', 'CALLA LILLY CT', 'CALLETA CT', 'CIELO CT', 'KIORA CT', 'LEUCANDRA CT', 'COROZO CT'],
  },
  { key: 'custom', name: 'Custom Estates', fill: '#E9A28B', stroke: '#8C4630', streets: ['CHARISMA WAY', 'TILLINGHAST CIR', 'HAUTREE CT'] },
  { key: 'cottage', name: 'Golf cottages', fill: '#7FB2B8', stroke: '#2F6670', streets: ['PALMA DR'] },
]

// Plats of Old Palm in the City of Palm Beach Gardens. "OLD PALM GROVE" is a
// different place, in Delray Beach, and must stay out.
const PLATS = "(SUBDIV_NAME LIKE 'OLD PALM PL %' OR SUBDIV_NAME = 'OLD PALM EAST')"

const WEST = -80.1332
const EAST = -80.1056
const SOUTH = 26.8372
const NORTH = 26.8642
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

const FIELDS = 'ACRES,OWNER_NAME1,STREET_NAME,STREET_SUFFIX_ABBR,SUBDIV_NAME,PROPERTY_USE'
const [parcels, water, roads] = await Promise.all([
  query(PARCELS, { where: PLATS, outFields: FIELDS, returnGeometry: 'true' }),
  query(WATER, { ...envelope, where: '1=1', outFields: 'OBJECTID', returnGeometry: 'true' }),
  query(CENTERLINE, { ...envelope, where: '1=1', outFields: 'STREET', returnGeometry: 'true' }),
])
if (parcels.length < 450) throw new Error(`Only ${parcels.length} Old Palm parcels; the county layer or the plat names have changed`)

// ── Counts ───────────────────────────────────────────────────────────────

const street = (a) => `${a.STREET_NAME} ${a.STREET_SUFFIX_ABBR}`
const isHomeLot = (a) => /^(VACANT|SINGLE FAMILY|TOWNHOUSE)$/.test(a.PROPERTY_USE) && !/\bCDD\b|FOUNDATION|GOLF CLUB INC/.test(a.OWNER_NAME1 ?? '')
const homeLots = parcels.filter((p) => isHomeLot(p.attributes))
const collectionOf = (a) => COLLECTIONS.find((c) => c.streets.includes(street(a)))
const unplaced = homeLots.filter((p) => !collectionOf(p.attributes))
if (unplaced.length) throw new Error(`Home lots on unassigned streets: ${[...new Set(unplaced.map((p) => street(p.attributes)))]}`)

const title = (s) => s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()).replace('Belladonna', 'Belladonna').replace(/ Ct$/, ' Court').replace(/ Dr$/, ' Drive').replace(/ Ln$/, ' Lane').replace(/ Cir$/, ' Circle')
const round = (n) => Math.round(n * 100) / 100
const stats = (rows) => {
  const acres = rows.map((p) => Number(p.attributes.ACRES)).sort((a, b) => a - b)
  return { min: round(acres[0]), median: round(acres[Math.floor(acres.length / 2)]), max: round(acres.at(-1)) }
}
const collections = COLLECTIONS.map((c) => {
  const rows = homeLots.filter((p) => collectionOf(p.attributes).key === c.key)
  return {
    key: c.key,
    name: c.name,
    lots: rows.length,
    vacant: rows.filter((p) => p.attributes.PROPERTY_USE === 'VACANT').length,
    acres: stats(rows),
    streets: c.streets.map((s) => {
      const on = rows.filter((p) => street(p.attributes) === s)
      return { name: title(s), lots: on.length, acres: stats(on) }
    }),
  }
})
const goldArea = parcels.filter((p) => p.attributes.PROPERTY_USE === 'GOLF COURSE')
const eastGolf = goldArea.filter((p) => p.attributes.SUBDIV_NAME === 'OLD PALM EAST')

// ── Map ──────────────────────────────────────────────────────────────────

// Places named on the map. Positions were read off the county 2026 aerial and
// checked against the older site plan and county owner records.
const PLACES = [
  { n: 1, name: 'Main clubhouse', at: [-80.12168, 26.85236] },
  { n: 2, name: '19th bye hole (island green)', at: [-80.12187, 26.85345] },
  { n: 3, name: 'Lifestyle Center and lap pool', at: [-80.12040, 26.85327] },
  { n: 4, name: 'Bistro pool, Bar 19 and casita area', at: [-80.12115, 26.85278] },
  { n: 5, name: 'Golf Studio, range and The Preserve short course', at: [-80.11670, 26.85273] },
  { n: 6, name: 'Central Blvd gatehouse', at: [-80.12000, 26.85098] },
  { n: 7, name: 'South entrance from PGA Blvd', at: [-80.12805, 26.84065] },
]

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
const use = (re, owner) => shapes(parcels.filter((p) => re.test(p.attributes.PROPERTY_USE) && (!owner || owner.test(p.attributes.OWNER_NAME1 ?? ''))))

const roadPaths = (test) => roads.filter((f) => test(f.attributes.STREET ?? '')).flatMap((f) => f.geometry.paths.map(linePath)).join('')
const HIGHWAY = (s) => /Tpke|Interstate/.test(s)
const MAIN = (s) => /^(PGA Blvd|Central Blvd|Hood Rd)$/.test(s)
const INSIDE_NAMES = new Set(['Old Palm Dr', 'Wild Orchid Dr', 'Schefflera Ln', 'Palma Dr', 'Tillinghast Way', ...COLLECTIONS.flatMap((c) => c.streets.map((s) => s.toLowerCase().replace(/\b\w/g, (x) => x.toUpperCase())))])
const INSIDE = (s) => INSIDE_NAMES.has(s)

const label = (lng, lat, text, extra = '') => `<text x="${X(lng)}" y="${Y(lat)}" ${extra}>${text}</text>`
const halo = 'paint-order="stroke" stroke="#F8FAFC" stroke-width="4" stroke-linejoin="round"'
const marker = (f) => {
  const [x, y] = [X(f.at[0]), Y(f.at[1])]
  return `<circle cx="${x}" cy="${y}" r="11" fill="#0B1929" stroke="#fff" stroke-width="2"/><text x="${x}" y="${(Number(y) + 5).toFixed(1)}" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">${f.n}</text>`
}
const swatch = (x, y, fill, stroke, text) => `<rect x="${x}" y="${y}" width="18" height="12" fill="${fill}" stroke="${stroke}"/><text x="${x + 26}" y="${y + 11}">${text}</text>`
const QUARTER_MILE = 402.336 * SCALE
const LEGEND = H + 6
const TOTAL = H + 290

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${TOTAL}" width="${W}" height="${TOTAL}" font-family="ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="15" fill="#0B1929">
<title>Old Palm Golf Club, Palm Beach Gardens: residential collections, golf course land, lakes, practice grounds, streets, Florida's Turnpike, PGA Boulevard and Central Boulevard</title>
<rect width="${W}" height="${TOTAL}" fill="#F8FAFC"/>
<svg x="0" y="0" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" overflow="hidden">
<path d="${use(/OUTDR REC|R\/W - BUFFER|DISTRICTS/)}" fill="#CBDABF"/>
<path d="${use(/COMMON AREA/)}" fill="#DFE7D6"/>
<path d="${use(/GOLF COURSE/)}" fill="#E4F0D3" stroke="#6E8B4E" stroke-width="0.8"/>
<path d="${shapes(water)}" fill="#A9CBE3"/>
<path d="${use(/RIVER\/LAKES/)}" fill="#A9CBE3" stroke="#5E8FB3" stroke-width="0.6"/>
${COLLECTIONS.map((c) => `<path d="${shapes(homeLots.filter((p) => collectionOf(p.attributes).key === c.key))}" fill="${c.fill}" stroke="${c.stroke}" stroke-width="0.7"/>`).join('\n')}
<path d="${roadPaths((s) => !HIGHWAY(s) && !MAIN(s) && !INSIDE(s))}" fill="none" stroke="#CBD5E1" stroke-width="1"/>
<path d="${roadPaths(INSIDE)}" fill="none" stroke="#334155" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
<path d="${roadPaths(MAIN)}" fill="none" stroke="#475569" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="${roadPaths(HIGHWAY)}" fill="none" stroke="#94A3B8" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
<g ${halo} font-weight="700">
  <g fill="#334155">
    ${label(-80.1155, 26.83775, 'PGA Boulevard', 'text-anchor="middle"')}
    <text transform="translate(${X(-80.13085)} ${Y(26.8505)}) rotate(-90)" text-anchor="middle">Florida’s Turnpike</text>
    <text transform="translate(${X(-80.11945)} ${Y(26.8442)}) rotate(-90)" text-anchor="middle">Central Boulevard</text>
    ${label(-80.1099, 26.8556, 'I-95', 'text-anchor="middle"')}
    ${label(-80.1085, 26.8631, 'Hood Road', 'text-anchor="middle"')}
  </g>
  <g font-size="16">
    ${label(-80.12335, 26.8433, 'Golf Estates', 'text-anchor="middle"')}
    ${label(-80.11585, 26.8586, 'Isle Estates', 'text-anchor="middle"')}
    ${label(-80.12735, 26.8548, 'Grand Estates', 'text-anchor="middle"')}
    ${label(-80.1219, 26.8584, 'Custom Estates', 'text-anchor="middle"')}
    ${label(-80.1228, 26.8488, 'Custom', 'text-anchor="middle"')}
  </g>
  <g fill="#475569" font-weight="600" font-size="14">
    ${label(-80.1120, 26.8432, 'Not part of Old Palm', 'text-anchor="middle"')}
  </g>
</g>
${PLACES.map(marker).join('\n')}
<g stroke="#0B1929">
  <path d="M${W - 28} 38 l8 24 h-16 z"/><text x="${W - 28}" y="28" text-anchor="middle" stroke="none" font-weight="700">N</text>
  <path d="M${W - 24 - QUARTER_MILE} ${H - 14} h${QUARTER_MILE.toFixed(1)}" stroke-width="3"/>
  <text x="${(W - 24 - QUARTER_MILE).toFixed(1)}" y="${H - 22}" stroke="none">¼ mile</text>
</g>
</svg>
<g transform="translate(0 ${LEGEND})">
  <rect x="8" y="0" width="${W - 16}" height="276" rx="10" fill="#fff" stroke="#CBD5E1"/>
  ${collections.map((c, i) => swatch(28, 20 + i * 26, COLLECTIONS[i].fill, COLLECTIONS[i].stroke, `${c.name} (${c.lots} lots)`)).join('\n  ')}
  ${swatch(28, 204, '#E4F0D3', '#6E8B4E', 'Golf course and practice land')}
  ${swatch(330, 204, '#A9CBE3', '#5E8FB3', 'Lakes')}
  ${swatch(480, 204, '#CBDABF', '#6F8C5E', 'Buffers, preserve and common land')}
  ${PLACES.map((f, i) => `<circle cx="300" cy="${26 + i * 27}" r="10" fill="#0B1929"/><text x="300" y="${30.5 + i * 27}" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">${f.n}</text><text x="320" y="${31 + i * 27}" font-size="14">${f.name}</text>`).join('\n  ')}
  <text x="28" y="246" font-size="13" fill="#475569">Lots, streets, water and golf land: Palm Beach County GIS. Streets are matched to collections by DO Homes Group from county lot sizes;</text>
  <text x="28" y="265" font-size="13" fill="#475569">confirm the collection for a specific address. County layers can lag recent construction. Approximate, not a survey.</text>
</g>
</svg>
`

// ── Aerial photographs ───────────────────────────────────────────────────

/** A view of the county's 2026 aerial: center, width in meters, output size. */
async function aerial(file, [lng, lat], widthM, w, h) {
  const R = 6378137
  const x = (R * lng * Math.PI) / 180
  const y = R * Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360))
  const k = 1 / Math.cos((lat * Math.PI) / 180)
  const dx = (widthM * k) / 2
  const dy = (dx * h) / w
  const url = `${AERIAL}?bbox=${x - dx},${y - dy},${x + dx},${y + dy}&bboxSR=3857&imageSR=3857&size=${w},${h}&format=jpg&compressionQuality=78&interpolation=RSP_BilinearInterpolation&f=image`
  const res = await fetch(url)
  if (!res.ok || !/image/.test(res.headers.get('content-type') ?? '')) throw new Error(`Aerial ${file}: ${res.status}`)
  writeFileSync(new URL(`../public/images/old-palm/${file}`, import.meta.url), Buffer.from(await res.arrayBuffer()))
}

mkdirSync(new URL('../public/images/old-palm/', import.meta.url), { recursive: true })
if (!process.argv.includes('--no-aerials')) {
  await aerial('old-palm-aerial-clubhouse.jpg', [-80.12245, 26.85195], 560, 1200, 1500)
  await aerial('old-palm-aerial-og.jpg', [-80.1225, 26.8517], 900, 1200, 630)
  await aerial('old-palm-aerial-community.jpg', [-80.1205, 26.8508], 2200, 1600, 1800)
  await aerial('old-palm-aerial-golf-studio.jpg', [-80.1156, 26.8526], 620, 1600, 1067)
  await aerial('old-palm-aerial-golf-estates.jpg', [-80.1233, 26.8438], 420, 1200, 800)
  await aerial('old-palm-aerial-isle-estates.jpg', [-80.1171, 26.8576], 420, 1200, 800)
  await aerial('old-palm-aerial-grand-estates.jpg', [-80.1272, 26.8520], 420, 1200, 800)
  await aerial('old-palm-aerial-custom-estates.jpg', [-80.1213, 26.8578], 420, 1200, 800)
}

const data = {
  retrieved: new Date().toISOString().slice(0, 10),
  sources: { parcels: PARCELS, water: WATER, centerline: CENTERLINE, aerial: AERIAL },
  platParcels: parcels.length,
  plats: [...new Set(parcels.map((p) => p.attributes.SUBDIV_NAME))].sort(),
  homeLots: homeLots.length,
  collections,
  golfClubAcres: Math.round(goldArea.reduce((s, p) => s + Number(p.attributes.ACRES), 0)),
  eastGolfAcres: Math.round(eastGolf.reduce((s, p) => s + Number(p.attributes.ACRES), 0)),
  places: PLACES.map((p) => ({ n: p.n, name: p.name })),
}
writeFileSync(new URL('../src/lib/oldPalmData.generated.json', import.meta.url), JSON.stringify(data, null, 1) + '\n')
writeFileSync(new URL('../public/images/old-palm/old-palm-map.svg', import.meta.url), svg)
console.log(JSON.stringify(data.collections.map((c) => [c.name, c.lots, c.vacant, c.acres])), data.homeLots, data.golfClubAcres, data.eastGolfAcres)
console.log(`map ${W}x${TOTAL}, ${(svg.length / 1024).toFixed(0)} KB`)
