// Builds src/lib/sandalwoodMapData.generated.json for the Sandalwood Estates
// neighborhood map on the 603 6th Court listing page, from Palm Beach County GIS.
//
//   node scripts/build-sandalwood-map-data.mjs
//
//  * parcels    every Property Appraiser parcel whose subdivision is Sandalwood
//               Estates: the 364 townhome lots plus the two common-area tracts.
//               Only geometry and use are kept — no owner, sale or tax fields.
//  * roads      County Engineering road centerlines in the map window
//  * landmarks  the home (centre of its parcel), the community court and
//               playground, and Palm Beach Gardens Medical Center.
//
// The court and playground are not in any county or OpenStreetMap layer. They
// are placed by eye from the USGS NAIP aerial of the common area (the green
// court and the playground beside it, in the middle of the Sandalwood Cir loop),
// so they are good to roughly 10 m — fine for a neighborhood map, not a survey.
// The hospital is the OpenStreetMap node for the building (way 125706485).
import { writeFileSync } from 'node:fs'

const PARCELS = 'https://gis.pbcgov.org/arcgis/rest/services/Parcels/PARCEL_INFO/MapServer/4'
const CENTERLINE = 'https://gis.pbcgov.org/arcgis/rest/services/ENG/CENTERLINE/MapServer/0'
// Map window (west, south, east, north), with room for Burns Road and the
// canals, and the west edge reaching Alternate A1A.
const WINDOW = [-80.0915, 26.8240, -80.0772, 26.8330]
const HOME_PCN = '52434207180006030'

const round = (n) => Math.round(n * 1e6) / 1e6
const pt = ([x, y]) => [round(x), round(y)]

async function query(base, params) {
  const url = `${base}/query?${new URLSearchParams({ f: 'json', outSR: '4326', ...params })}`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`${res.status} ${url}`)
  const body = await res.json()
  if (body.error) throw new Error(JSON.stringify(body.error))
  return body.features
}

const parcels = await query(PARCELS, {
  where: "SUBDIV_NAME LIKE 'SANDALWOOD ESTATES%'",
  outFields: 'PARCEL_NUMBER,PROPERTY_USE',
  returnGeometry: 'true',
  resultRecordCount: '2000',
})
const lots = parcels.filter((f) => f.attributes.PROPERTY_USE === 'TOWNHOUSE')
const commons = parcels.filter((f) => f.attributes.PROPERTY_USE !== 'TOWNHOUSE')
if (lots.length !== 364) throw new Error(`Expected 364 townhome lots, got ${lots.length}`)

const home = lots.find((f) => f.attributes.PARCEL_NUMBER === HOME_PCN)
if (!home) throw new Error('Home parcel not found')
const ring = home.geometry.rings[0].slice(0, -1)
const homeCentre = pt([ring.reduce((a, p) => a + p[0], 0) / ring.length, ring.reduce((a, p) => a + p[1], 0) / ring.length])

const lines = await query(CENTERLINE, {
  geometry: WINDOW.join(','), geometryType: 'esriGeometryEnvelope', inSR: '4326', spatialRel: 'esriSpatialRelIntersects',
  where: '1=1', outFields: 'STREET', returnGeometry: 'true', resultRecordCount: '2000',
})
const roads = {}
for (const f of lines) {
  const name = f.attributes.STREET
  if (!name) continue
  roads[name] ??= { name, lines: [] }
  for (const path of f.geometry.paths) roads[name].lines.push(path.map(pt))
}

const out = {
  generated: new Date().toISOString().slice(0, 10),
  sources: { parcels: PARCELS, centerline: CENTERLINE, aerial: 'USGS NAIP via imagery.nationalmap.gov', hospital: 'OpenStreetMap way 125706485' },
  window: WINDOW,
  lots: lots.map((f) => f.geometry.rings.map((r) => r.map(pt))),
  commons: commons.map((f) => f.geometry.rings.map((r) => r.map(pt))),
  roads: Object.values(roads),
  landmarks: {
    home: { name: '603 6th Court', position: homeCentre },
    court: { name: 'Basketball court', position: [-80.082291, 26.828507] },
    playground: { name: 'Playground', position: [-80.082461, 26.828373] },
    hospital: { name: 'Palm Beach Gardens Medical Center', position: [-80.086185, 26.829152] },
  },
}
writeFileSync(new URL('../src/lib/sandalwoodMapData.generated.json', import.meta.url), JSON.stringify(out))
console.log('lots', out.lots.length, 'commons', out.commons.length, 'roads', out.roads.length, out.roads.map((r) => r.name).join(', '))
console.log('home', homeCentre)
