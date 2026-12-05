// Builds the dated market snapshot for /communities/jupiter-country-club from the
// MLS feed behind our search site, limited to the community's listing scope and
// checked against county addresses.
//
//   node scripts/build-jupiter-country-club-market.mjs
//
// Writes src/lib/jupiterCountryClubMarket.generated.json. Run it again whenever
// the page's market table is refreshed; the page prints the period and the date.
import { readFileSync, writeFileSync } from 'node:fs'
import { inScope } from '../src/lib/abacoaScopes.ts'
import { JCC_SCOPE } from '../src/lib/jupiterCountryClubScope.ts'

const county = JSON.parse(readFileSync(new URL('../src/lib/jupiterCountryClubData.generated.json', import.meta.url)))
const API = 'https://portal.ylopo.com/api/1.0/listings?partyWebsite=search.doyouneedahome.com&s='

async function ask(search) {
  const text = await (await fetch(`${API}${encodeURIComponent(JSON.stringify(search))}&callback=x`)).text()
  return JSON.parse(text.slice(text.indexOf('['), text.lastIndexOf(']') + 1))
}

async function all(extra) {
  const rows = new Map()
  for (let page = 1; page <= 40; page++) {
    const batch = await ask({ locations: JCC_SCOPE.locations, limit: 50, page, ...extra })
    const before = rows.size
    for (const r of batch) rows.set(r.id, r)
    if (rows.size === before) break
  }
  return [...rows.values()]
}

const [active, sold] = await Promise.all([all({}), all({ soldOnly: true })])

const countyStreets = new Set(county.streets.map((s) => s.name.split(' ')[0].toUpperCase()))
const streetWord = (r) => String(r.address.fullStreetAddress).split(' ')[1]?.toUpperCase()
for (const r of [...active, ...sold]) {
  if (!inScope(r, JCC_SCOPE) || !countyStreets.has(streetWord(r))) throw new Error(`Out of community: ${r.address.fullStreetAddress}`)
}
// On the county plats every condominium is on Tresana and every other street is single-family.
const kind = (r) => (streetWord(r) === 'TRESANA' ? 'condo' : 'single')

const end = new Date()
const start = new Date(end)
start.setUTCFullYear(end.getUTCFullYear() - 1)
start.setUTCDate(start.getUTCDate() + 1)
const iso = (d) => d.toISOString().slice(0, 10)
const year = sold.filter((r) => r.soldDate?.slice(0, 10) >= iso(start) && r.soldDate.slice(0, 10) <= iso(end) && Number(r.soldPrice) > 0)

const median = (list) => {
  const s = list.filter((n) => Number.isFinite(n) && n > 0).sort((a, b) => a - b)
  if (!s.length) return null
  const h = s.length >> 1
  return Math.round(s.length % 2 ? s[h] : (s[h - 1] + s[h]) / 2)
}

/** Fewer sales than this and a median says more about which homes sold than about the market. */
const MIN_FOR_MEDIAN = 5

function stats(type) {
  const s = year.filter((r) => !type || kind(r) === type)
  const a = active.filter((r) => !type || kind(r) === type)
  const enough = s.length >= MIN_FOR_MEDIAN
  const prices = s.map((r) => Number(r.soldPrice))
  return {
    active: a.length,
    sold: s.length,
    medianSoldPrice: enough ? median(prices) : null,
    lowSoldPrice: s.length ? Math.round(Math.min(...prices)) : null,
    highSoldPrice: s.length ? Math.round(Math.max(...prices)) : null,
    medianPricePerSqFt: enough ? median(s.map((r) => Number(r.soldPrice) / Number(r.livingAreaSqFt))) : null,
    medianDaysToClose: enough ? median(s.map((r) => Number(r.daysOnMarketUntilSold))) : null,
  }
}

const data = {
  retrieved: iso(end),
  periodStart: iso(start),
  periodEnd: iso(end),
  minForMedian: MIN_FOR_MEDIAN,
  all: stats(),
  single: stats('single'),
  condo: stats('condo'),
}
writeFileSync(new URL('../src/lib/jupiterCountryClubMarket.generated.json', import.meta.url), JSON.stringify(data, null, 1) + '\n')
console.log(data)
