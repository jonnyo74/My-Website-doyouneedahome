// Live check of the Sonoma Isles listing scope against the MLS feed (portal.ylopo.com).
// Fails if an active or sold row is not on a county-recorded Sonoma Isles street.
//   node scripts/check-sonoma-isles-scope.mjs
import { readFileSync } from 'node:fs'
import { SONOMA_LOCATIONS } from '../src/lib/sonomaIslesScope.ts'

const data = JSON.parse(readFileSync(new URL('../src/lib/sonomaIslesData.generated.json', import.meta.url), 'utf8'))
// Street names are compared without the suffix (Lane / Ln, Isle / Isles aside, the county spells them one way, the MLS another).
const baseName = (s) => s.toUpperCase().replace(/\./g, '').replace(/\s+/g, ' ').trim().split(' ').slice(0, -1).join(' ').replace(/ISLE$/, 'ISLES')
const norm0 = (s) => s.toUpperCase().replace(/\./g, '').replace(/\b(CIRCLE)\b/, 'CIR').replace(/\bLANE\b/, 'LN').replace(/\bDRIVE\b/, 'DR').replace(/\bPOINT\b/, 'PT').replace(/\bTRAIL\b/, 'TRL').replace(/\bWAY\b/, 'WAY').replace(/\s+/g, ' ').trim()
const streets = new Set(Object.keys(data.streetIndex).map((k) => baseName(k)))
const base = 'https://portal.ylopo.com/api/1.0/listings?partyWebsite=search.doyouneedahome.com&s='
async function run(extra) {
  const rows = []
  for (let page = 1; page <= 4; page++) {
    const s = { locations: SONOMA_LOCATIONS, limit: 50, page, ...extra }
    const res = await fetch(base + encodeURIComponent(JSON.stringify(s)))
    const body = await res.json()
    if (!Array.isArray(body) || !body.length) break
    rows.push(...body)
    if (body.length < 50) break
  }
  return rows
}
let bad = 0
for (const [label, extra] of [['active', {}], ['sold', { soldOnly: true }], ['active-house', { propertyTypes: ['house'] }]]) {
  const rows = await run(extra)
  const off = []
  const types = {}
  for (const r of rows) {
    const addr = r.address?.fullStreetAddress ?? ''
    const street = baseName(addr.replace(/^\d+\s+/, '').replace(/\s+\d+$/, ''))
    types[r.listingPropertyType?.displayPropertyType ?? '?'] = (types[r.listingPropertyType?.displayPropertyType ?? '?'] ?? 0) + 1
    if (!streets.has(street) && street !== 'SONOMA ISLES') off.push(`${addr} ${r.address?.city}`)
  }
  console.log(label, rows.length, JSON.stringify(types), 'off-street:', off.length, off.slice(0, 8))
  bad += off.length
}
process.exit(bad ? 1 : 0)
