import { NextResponse } from 'next/server'
import addressIndex from '@/lib/pgaNationalAddresses.generated.json'
import { looseIndex, toPgaListings, type PgaListingsPayload } from '@/lib/pgaNationalListings'

/**
 * Active MLS listings inside PGA National, each tagged with its neighborhood.
 *
 * GET /api/pga-listings
 *
 * The provider (Ylopo) cannot be asked for a PGA National neighborhood: agents
 * enter each one under many different MLS names and there is no street filter
 * (see lib/pgaNationalListings). So this reads every active listing in ZIP
 * 33418, ten to a page, and keeps the ones whose street address is a PGA
 * National parcel in the county record. One response serves the hub and every
 * neighborhood page. The server keeps a read for thirty minutes and the CDN
 * does the same, so the provider is read at most a few times an hour however
 * many pages are open. If a read fails, the last complete read (up to six
 * hours old, carrying its own timestamp) is served instead of an error.
 */

const PROVIDER = 'https://portal.ylopo.com/api/1.0/listings?partyWebsite=search.doyouneedahome.com'
const ZIP = '33418'
const PAGE_SIZE = 10
/** Pages asked for at once. */
const BATCH = 4
/** A stop well past anything this ZIP has carried (about 35 pages in December 2026). */
const MAX_PAGES = 96

const INDEX = addressIndex as Record<string, string>
const LOOSE = looseIndex(INDEX)

async function page(n: number): Promise<unknown[] | null> {
  const s = { locations: [{ postalCode: ZIP }], limit: PAGE_SIZE, page: n, sortBy: 'listdate' }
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

/** How long one read is served from memory, and how long an old read may stand in when the provider fails. */
const FRESH_MS = 30 * 60_000
const STALE_MS = 6 * 60 * 60_000

let held: { at: number; payload: PgaListingsPayload } | null = null
let reading: Promise<PgaListingsPayload | null> | null = null

async function harvest(): Promise<PgaListingsPayload | null> {
  const rows: unknown[] = []
  for (let first = 1; first <= MAX_PAGES; first += BATCH) {
    const pages = await Promise.all(Array.from({ length: BATCH }, (_, i) => page(first + i)))
    // A failed page would silently hide homes, so the whole read fails instead.
    if (pages.some((p) => p === null)) return null
    for (const p of pages) rows.push(...(p as unknown[]))
    if (pages.some((p) => (p as unknown[]).length < PAGE_SIZE)) break
  }
  return { retrieved: new Date().toISOString(), listings: toPgaListings(rows, INDEX, LOOSE) }
}

/** One read at a time: every request that arrives while the provider is being read waits on the same read. */
function read(): Promise<PgaListingsPayload | null> {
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
  // The provider failed. An earlier complete read, with its own timestamp, beats an empty page.
  if (held && Date.now() - held.at < STALE_MS) {
    return NextResponse.json(held.payload, { headers: { 'Cache-Control': 'public, s-maxage=60' } })
  }
  return NextResponse.json({ error: 'The listing feed did not answer.' }, { status: 502, headers: { 'Cache-Control': 'no-store' } })
}
