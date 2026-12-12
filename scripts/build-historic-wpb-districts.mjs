// Builds src/lib/historicWpb/districtShapes.generated.json from the City of
// West Palm Beach historic district layer.
//
// Source: City of West Palm Beach GIS, Planning/HistoricDistrict FeatureServer
// layer 0 (https://wpbgisportal.wpb.org/server/rest/services/Planning/HistoricDistrict/FeatureServer/0),
// saved as docs/historic-wpb/city-historic-districts-<date>.geojson.
// To refresh: download the layer again as GeoJSON (where=1=1, outFields=*,
// outSR=4326, f=geojson), save it next to the old file with today's date, and run
//   node scripts/build-historic-wpb-districts.mjs docs/historic-wpb/city-historic-districts-<date>.geojson
// See docs/historic-wpb/map-data.md.
import fs from 'node:fs'

const src = process.argv[2]
if (!src) throw new Error('usage: node scripts/build-historic-wpb-districts.mjs <geojson>')
const d = JSON.parse(fs.readFileSync(src, 'utf8'))
const r6 = (n) => Math.round(n * 1e6) / 1e6
const ring = (r) => r.map(([x, y]) => [r6(x), r6(y)])

const districts = []
const sites = []
for (const f of d.features) {
  const p = f.properties
  if (f.geometry.type === 'Polygon') {
    districts.push({ id: p.FACILITYID, name: p.DIST_NAME, ordinance: p.SERVER_PATH.replace(/^Ordinance_|\.pdf$/g, ''), rings: f.geometry.coordinates.map(ring) })
  } else if (f.geometry.type === 'MultiPolygon') {
    for (const poly of f.geometry.coordinates) sites.push(ring(poly[0]))
  }
}
const date = /(\d{4}-\d{2}-\d{2})/.exec(src)?.[1] ?? null
fs.writeFileSync('src/lib/historicWpb/districtShapes.generated.json', JSON.stringify({ source: 'City of West Palm Beach GIS, Planning/HistoricDistrict layer 0', retrieved: date, districts, sites }) + '\n')
console.log(districts.length, 'districts,', sites.length, 'individual site shapes')
