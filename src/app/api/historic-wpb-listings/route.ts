import { NextResponse } from 'next/server'
import shapes from '@/lib/historicWpb/districtShapes.generated.json'
import { toHistoricListings, toHistoricSales, type DistrictShape, type HistoricPayload } from '@/lib/historicWpb/listings'

/**
 * Active and recently sold single-family homes inside West Palm Beach's City
 * historic districts, each tagged with its district.
 *
 * GET /api/historic-wpb-listings
 *
 * The provider (Ylopo) cannot be asked for a historic district: the MLS names
 * that cover the districts also cover homes outside them (see
 * lib/historicWpb/listings). So this reads every active single-family listing
 * in the three ZIPs the districts sit in, ten to a page, plus the newest sales
 * fifty to a page, and keeps the homes whose MLS map position falls inside a
 * City district boundary. Same caching as /api/pga-listings: a read is kept for
 * thirty minutes on the server and the CDN, and if a read fails the last
 * complete read (up to six hours old, carrying its own timestamp) is served.
 */

const PROVIDER = 'https://portal.ylopo.com/api/1.0/listings?partyWebsite=search.doyouneedahome.com'
/** Every City historic district lies in these ZIPs (checked against the district boundaries, December 2026). */
const ZIPS = ['33401', '33405', '33407']
const PAGE_SIZE = 10
const BATCH = 4
/** A stop well past anything these ZIPs carry (about 13 pages in 33405 in December 2026). */
const MAX_PAGES = 60
const SOLD_PAGE_SIZE = 50
/**
 * Sold pages per ZIP, newest first. 33405 closes about twice as many houses as
 * the other two, so it needs twice the pages to reach back as far: in December
 * 2026, 4 pages covered about 21 months in 33401 and 14 in 33407, but only 8 in
 * 33405, which left Central Park's sales just past the cutoff.
 */
const SOLD_PAGES: Record<string, number> = { '33401': 4, '33405': 8, '33407': 4 }
/** Sales kept per district. The hub shows the newest dozen overall; each district guide shows its own. */
const SOLD_PER_DISTRICT = 12

const SHAPES = (shapes as unknown as { districts: DistrictShape[] }).districts

async function fetchRows(s: Record<string, unknown>): Promise<unknown[] | null> {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(`${PROVIDER}&s=${encodeURIComponent(JSON.stringify(s))}&callback=cb`, {
        signal: AbortSignal.timeout(12_000),
        cache: 'no-store',
      })
      const text = await res.text()
      const rows: unknown = JSON.parse(text.slice(text.indexOf('(') + 1, text.lastIndexOf(')')))
      if (Array.isArray(rows)) return rows
    } catch {
      // retried below
    }
  }
  return null
}

const activePage = (zip: string, n: number) =>
  fetchRows({ locations: [{ postalCode: zip, state: 'FL' }], propertyTypes: ['house'], limit: PAGE_SIZE, page: n, sortBy: 'listdate' })

const soldPage = (zip: string, n: number) =>
  fetchRows({ locations: [{ postalCode: zip, state: 'FL' }], propertyTypes: ['house'], limit: SOLD_PAGE_SIZE, page: n, soldOnly: true })

const FRESH_MS = 30 * 60_000
const STALE_MS = 6 * 60 * 60_000

let held: { at: number; payload: HistoricPayload } | null = null
let reading: Promise<HistoricPayload | null> | null = null

async function activeRows(zip: string): Promise<unknown[] | null> {
  const rows: unknown[] = []
  for (let first = 1; first <= MAX_PAGES; first += BATCH) {
    const pages = await Promise.all(Array.from({ length: BATCH }, (_, i) => activePage(zip, first + i)))
    // A failed page would silently hide homes, so the whole read fails instead.
    if (pages.some((p) => p === null)) return null
    for (const p of pages) rows.push(...(p as unknown[]))
    if (pages.some((p) => (p as unknown[]).length < PAGE_SIZE)) return rows
  }
  return rows
}

async function harvest(): Promise<HistoricPayload | null> {
  const active: unknown[] = []
  for (const zip of ZIPS) {
    const rows = await activeRows(zip)
    if (!rows) return null
    active.push(...rows)
  }
  const sold: unknown[] = []
  for (const zip of ZIPS) {
    const pages = await Promise.all(Array.from({ length: SOLD_PAGES[zip] ?? 4 }, (_, i) => soldPage(zip, i + 1)))
    // Sales are a secondary block: a failed sold page leaves that block shorter, never the listings empty.
    for (const p of pages) if (p) sold.push(...p)
  }
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'America/New_York' })
  return { retrieved: new Date().toISOString(), listings: toHistoricListings(active, SHAPES), sold: toHistoricSales(sold, SHAPES, today, Infinity, SOLD_PER_DISTRICT) }
}

function read(): Promise<HistoricPayload | null> {
  reading ??= harvest()
    .then((payload) => {
      if (payload) held = { at: Date.now(), payload }
      return payload
    })
    .catch(() => null)
    .finally(() => {
      reading = null
    })
  return reading
}

const OK = { 'Cache-Control': 'public, s-maxage=1800, stale-while-revalidate=21600' }

export async function GET() {
  if (held && Date.now() - held.at < FRESH_MS) return NextResponse.json(held.payload, { headers: OK })
  const payload = await read()
  if (payload) return NextResponse.json(payload, { headers: OK })
  if (held && Date.now() - held.at < STALE_MS) {
    return NextResponse.json(held.payload, { headers: { 'Cache-Control': 'public, s-maxage=60' } })
  }
  return NextResponse.json({ error: 'The listing feed did not answer.' }, { status: 502, headers: { 'Cache-Control': 'no-store' } })
}
