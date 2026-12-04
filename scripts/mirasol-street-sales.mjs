// Lists recorded sales for Mirasol streets from public records, for a new Street
// Watch edition (src/lib/mirasolStreetWatch.ts).
//
//   node scripts/mirasol-street-sales.mjs "VIA VERDE" "PLAYA RIENTA" "PORTO VECCHIO"
//
// The county parcel layer lists each street's parcels; each parcel's Property
// Appraiser page gives the sales history, which runs ahead of the layer. Only
// sales over $100,000 in the last 24 months are printed. Read every row before
// publishing it: a deed price can differ from the price reported at closing, and
// a deed between related parties is not a market sale.

const PARCELS = 'https://gis.pbcgov.org/arcgis/rest/services/Parcels/PARCEL_INFO/MapServer/4/query'
const PAO = 'https://pbcpao.gov/Property/Details?parcelId='
const streets = process.argv.slice(2).map((s) => s.toUpperCase())
if (!streets.length) throw new Error('Name at least one county street, e.g. "VIA VERDE"')

const now = new Date()
const from = Date.UTC(now.getUTCFullYear() - 2, now.getUTCMonth(), now.getUTCDate())

for (const street of streets) {
  const body = new URLSearchParams({ f: 'json', where: `STREET_NAME='${street.replace(/'/g, "''")}' AND UPPER(SUBDIV_NAME) LIKE '%MIRASOL%' AND PROPERTY_USE='SINGLE FAMILY'`, outFields: 'PARCEL_NUMBER,STREET_NUMBER,ACRES', returnGeometry: 'false', orderByFields: 'OBJECTID', resultRecordCount: '1000' })
  const { features } = await (await fetch(PARCELS, { method: 'POST', body })).json()
  console.log(`\n${street}: ${features.length} parcels`)
  const rows = []
  for (const { attributes: a } of features) {
    const html = await (await fetch(PAO + a.PARCEL_NUMBER, { headers: { 'User-Agent': 'map-build-script/1.0' } })).text()
    const start = html.indexOf('salesInfo":[')
    if (start < 0) continue
    const sales = JSON.parse(html.slice(start + 11, html.indexOf('}]', start) + 2)).filter((r) => r.SaleDate && Date.parse(r.SaleDate) >= from && Number(r.Price) > 100_000)
    if (sales.length) {
      const text = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, '\n').replace(/\n\s*\n+/g, '\n').replace(/^\s+/gm, '')
      const get = (label) => (text.match(new RegExp(label + '\\n([^\\n]+)')) ?? [])[1]?.trim()
      for (const r of sales) rows.push({ date: new Date(r.SaleDate).toISOString().slice(0, 10), number: Number(a.STREET_NUMBER), price: Number(r.Price), area: Number(get('Area Under Air')), lot: +Number(a.ACRES).toFixed(2), stories: get('Stories'), built: Number(get('Year Built')), deed: r.SaleType })
    }
    await new Promise((r) => setTimeout(r, 400))
  }
  console.table(rows.sort((a, b) => b.date.localeCompare(a.date)))
}
