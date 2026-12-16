import { unstable_cache } from 'next/cache'
import { NextResponse, type NextRequest } from 'next/server'
import { RequestCache } from '@/lib/sunshade/serverCache'
import type { BuildingFootprint, LngLat, PoolFootprint, SiteFeatures } from '@/lib/sunshade/types'

/**
 * Building footprints and pools around a property, from OpenStreetMap.
 *
 * Overpass is a shared volunteer service with no SLA and an active fair-use
 * policy, so this route is built to lean on it as lightly as possible: the
 * bounding box is capped, the response is aggressively cached at the edge, and
 * the query asks for the two tags we actually draw rather than everything in
 * the box.
 *
 * Coverage note, measured before building this: a single residential bounding
 * box in Jupiter, FL returned 686 footprints — so coverage is good — but not
 * one of them carried a `height` tag. See `lib/sunshade/heights.ts`.
 */

/**
 * Overpass mirrors, raced rather than tried in turn.
 *
 * Measured 2026-12-15 against a real Jupiter-area bounding box:
 *   - overpass.openstreetmap.fr   500 in 0.5s ("only available to white-listed usages")
 *   - overpass-api.de             hangs (no answer in 40s)
 *   - overpass.kumi.systems       200 in 4s, but the body is an HTML error page
 *   - maps.mail.ru                real data
 * Walking that list in order cost 0.5s + a 12s timeout + 4s + the real answer:
 * ~20s before a cold property drew a single shadow. The mirrors are now started
 * staggered and the first one to return valid JSON wins; the rest are aborted.
 * The healthiest mirror goes first, and the dead fr mirror is gone.
 */
const OVERPASS_ENDPOINTS = [
  'https://maps.mail.ru/osm/tools/overpass/api/interpreter',
  'https://overpass-api.de/api/interpreter',
  'https://overpass.kumi.systems/api/interpreter',
]

/** Two race rounds plus the pause stay under ~21s; 30s leaves headroom. */
export const maxDuration = 30

const FIRST_ROUND_MS = 12_000
const RETRY_ROUND_MS = 8_000

/** How long a mirror gets before the next one is started alongside it. */
const HEDGE_DELAY_MS = 1_500

/** Roughly 2 km on a side at Florida latitudes — one neighbourhood, not a city. */
const MAX_BBOX_DEGREES = 0.02

/**
 * Footprints change on the scale of months, so an hour in process memory is
 * conservative. This sits in front of the edge cache and exists mainly to
 * coalesce the concurrent identical requests a single page load can produce —
 * Overpass answers those with 429 and a cool-off period.
 */
const featureCache = new RequestCache<SiteFeatures>(60 * 60 * 1000)

interface OverpassElement {
  type: string
  id: number
  tags?: Record<string, string>
  geometry?: { lat: number; lon: number }[]
}

function parseBBox(param: string | null): [number, number, number, number] | null {
  if (!param) return null
  const parts = param.split(',').map(Number)
  if (parts.length !== 4 || parts.some((n) => !Number.isFinite(n))) return null
  const [west, south, east, north] = parts
  if (west >= east || south >= north) return null
  if (east - west > MAX_BBOX_DEGREES || north - south > MAX_BBOX_DEGREES) return null
  if (south < -90 || north > 90 || west < -180 || east > 180) return null
  return [west, south, east, north]
}

function toRing(element: OverpassElement): LngLat[] | null {
  if (!element.geometry || element.geometry.length < 3) return null
  return element.geometry.map((p) => [p.lon, p.lat] as LngLat)
}

async function queryEndpoint(
  endpoint: string,
  query: string,
  signal: AbortSignal
): Promise<OverpassElement[]> {
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Accept: 'application/json',
      // Not optional. Both mirrors reject Node's default fetch identity:
      // overpass-api.de answers 406 Not Acceptable and kumi.systems answers
      // 429 with the body "Please include a meaningful User-Agent string
      // with your requests to avoid rate-limiting." Adding this header is
      // the difference between zero footprints and a working map.
      'User-Agent': `FloridaSunShadeAnalyzer/1.0 (${
        process.env.SUNSHADE_CONTACT_EMAIL ?? 'unknown-contact'
      })`,
    },
    body: `data=${encodeURIComponent(query)}`,
    signal,
  })
  if (!res.ok) throw new Error(`Overpass ${endpoint} returned ${res.status}`)
  // A busy mirror can answer 200 with an HTML error page; json() throws on it,
  // which counts as that mirror failing rather than as an empty result.
  const data = (await res.json()) as { elements?: OverpassElement[] }
  if (!Array.isArray(data.elements)) throw new Error(`Overpass ${endpoint} returned no elements`)
  return data.elements
}

/** First valid answer wins. Later mirrors only start if earlier ones are slow
 *  or have already failed, so a healthy primary costs one upstream request. */
async function queryOverpass(query: string, ceilingMs: number): Promise<OverpassElement[]> {
  const controller = new AbortController()
  // Hard ceiling on the whole race, so a property can never wait longer than this.
  const ceiling = setTimeout(() => controller.abort(), ceilingMs)

  const attempts = OVERPASS_ENDPOINTS.map(
    (endpoint, index) =>
      new Promise<OverpassElement[]>((resolve, reject) => {
        const start = setTimeout(() => {
          queryEndpoint(endpoint, query, controller.signal).then(resolve, reject)
        }, index * HEDGE_DELAY_MS)
        controller.signal.addEventListener('abort', () => {
          clearTimeout(start)
          reject(new Error('Overpass race ended'))
        })
      })
  )

  // A mirror that fails fast should hand over immediately, not after its delay.
  // Pulling the next start forward is not worth the complexity: the worst case
  // is one HEDGE_DELAY_MS pause behind a dead primary, down from ~20s.
  try {
    return await Promise.any(attempts)
  } catch {
    throw new Error('Overpass unavailable')
  } finally {
    clearTimeout(ceiling)
    controller.abort()
  }
}

/**
 * The Overpass round trip for one bounding box, key = "west,south,east,north".
 *
 * Kept out of the route handler so it can be wrapped in the persistent data
 * cache below. A thrown error is never cached, so an Overpass outage is retried
 * on the next request instead of being remembered.
 */
async function loadFeatures(key: string): Promise<SiteFeatures> {
  const [west, south, east, north] = key.split(',').map(Number)
  const box = `${south},${west},${north},${east}`

  // `out geom` inlines each way's coordinates, which saves a second round trip
  // for node resolution. Multipolygon relations are deliberately not requested:
  // they are rare for detached housing and cost a much heavier query to
  // assemble. Their buildings simply do not cast a shadow here. `qt` skips the
  // sort Overpass would otherwise do, which we have no use for.
  const query = `[out:json][timeout:25];
(
  way["building"](${box});
  way["leisure"="swimming_pool"](${box});
);
out geom qt;`

  // All mirrors failing inside a couple of seconds means they are erroring, not
  // slow (seen on the audit day: 500 / 502 / DB-socket errors at once). One
  // short pause and a second round recovers most of those without the visitor
  // ever seeing a failure.
  //
  // Budgets are deliberately short: 12s for the first round and 8s for the
  // retry, so a visitor hears "unavailable" in about 21s at worst rather than
  // waiting 40s for an upstream that is plainly down. (A healthy answer for the
  // 250 m box takes a few seconds.)
  const elements = await queryOverpass(query, FIRST_ROUND_MS).catch(async () => {
    await new Promise((resolve) => setTimeout(resolve, 1_000))
    return queryOverpass(query, RETRY_ROUND_MS)
  })

  const buildings: BuildingFootprint[] = []
  const pools: PoolFootprint[] = []

  for (const element of elements) {
    const ring = toRing(element)
    if (!ring) continue
    const tags = element.tags ?? {}
    if (tags.leisure === 'swimming_pool') {
      pools.push({ id: `pool-${element.id}`, ring })
    } else if (tags.building) {
      buildings.push({ id: `building-${element.id}`, ring, tags })
    }
  }

  return {
    buildings,
    pools,
    note:
      buildings.length === 0
        ? 'No mapped building footprints here yet, so no shadows can be drawn.'
        : undefined,
  }
}

/**
 * Footprints change on the scale of months, so the answer is kept in Next's
 * persistent data cache for a week. Unlike the edge cache (per region, evicted
 * freely) and the in-process cache (per instance, gone on redeploy), this one is
 * shared by every region and survives deploys: once ANY visitor has loaded an
 * area, nobody pays the 10-20 second Overpass round trip for it again. Stale
 * entries are served while a fresh one is fetched in the background.
 */
const loadFeaturesPersisted = unstable_cache(loadFeatures, ['sunshade-features-v1'], {
  revalidate: 7 * 24 * 60 * 60,
})

export async function GET(req: NextRequest) {
  const bbox = parseBBox(req.nextUrl.searchParams.get('bbox'))
  if (!bbox) {
    return NextResponse.json(
      { error: 'A bbox of west,south,east,north within 0.02° is required.' },
      { status: 400 }
    )
  }

  const key = bbox.join(',')

  let body: SiteFeatures
  try {
    body = await featureCache.fetch(key, () => loadFeaturesPersisted(key))
  } catch (error) {
    console.error('Sun & Shade Overpass failure:', error)
    return NextResponse.json(
      {
        buildings: [],
        pools: [],
        note: 'Building data is unavailable right now, so shadows cannot be drawn.',
      } satisfies SiteFeatures,
      { status: 502 }
    )
  }

  return NextResponse.json(body, {
    headers: {
      // Footprints change on the timescale of months. A day at the edge with a
      // week of stale-while-revalidate keeps Overpass essentially untouched for
      // any property that has been looked at once.
      'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=604800',
    },
  })
}
