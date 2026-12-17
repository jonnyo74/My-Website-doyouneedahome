import { unstable_cache } from 'next/cache'
import { NextResponse, type NextRequest } from 'next/server'
import { RequestCache } from '@/lib/sunshade/serverCache'
import type { BuildingFootprint, LngLat, PoolFootprint, SiteFeatures } from '@/lib/sunshade/types'

/**
 * Building footprints and pools around a property.
 *
 * Buildings come from FEMA / Oak Ridge "USA Structures", a free national
 * footprint layer that answers in under 2 seconds with no key. They used to
 * come from OpenStreetMap's public Overpass mirrors, which on 2026-12-15 took
 * 10-40 seconds or failed outright — no buildings means no shadows at all.
 *
 * Overpass is still used for the two things FEMA cannot give: swimming pools
 * (requested separately, `layer=pools`, so a slow mirror never holds up the
 * shade) and buildings in areas FEMA has nothing for, where it is the fallback.
 *
 * Neither source carries heights in practice around here. See
 * `lib/sunshade/heights.ts`.
 */

const FEMA_URL =
  'https://services2.arcgis.com/FiaPA4ga0iQKduv3/arcgis/rest/services/USA_Structures_View/FeatureServer/0/query'
const FEMA_TIMEOUT_MS = 6_000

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

/** FEMA timeout plus two Overpass rounds stays under ~28s. */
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

interface FemaFeature {
  properties: { OBJECTID: number; HEIGHT: number | null }
  geometry:
    | { type: 'Polygon'; coordinates: LngLat[][] }
    | { type: 'MultiPolygon'; coordinates: LngLat[][][] }
    | null
}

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

async function queryFema(key: string): Promise<BuildingFootprint[]> {
  const params = new URLSearchParams({
    geometry: key,
    geometryType: 'esriGeometryEnvelope',
    inSR: '4326',
    outSR: '4326',
    spatialRel: 'esriSpatialRelIntersects',
    outFields: 'OBJECTID,HEIGHT',
    geometryPrecision: '6',
    f: 'geojson',
  })
  const res = await fetch(`${FEMA_URL}?${params.toString()}`, {
    signal: AbortSignal.timeout(FEMA_TIMEOUT_MS),
  })
  if (!res.ok) throw new Error(`USA Structures returned ${res.status}`)
  const data = (await res.json()) as { features?: FemaFeature[] }
  // ArcGIS reports query errors as a 200 with an `error` body and no features.
  if (!Array.isArray(data.features)) throw new Error('USA Structures rejected the query')

  return data.features.flatMap((feature) => {
    const geometry = feature.geometry
    if (!geometry) return []
    // Outer ring of each part; holes (courtyards) do not change a shadow much.
    const rings =
      geometry.type === 'Polygon'
        ? [geometry.coordinates[0]]
        : geometry.coordinates.map((part) => part[0])
    const tags: Record<string, string> = { building: 'yes' }
    // Metres, which is what the height parser expects. Usually null.
    if (feature.properties.HEIGHT) tags.height = String(feature.properties.HEIGHT)
    return rings.map((ring, part) => ({
      id: `building-fema-${feature.properties.OBJECTID}-${part}`,
      ring,
      tags,
    }))
  })
}

/** Everything (or only pools) in one bbox from Overpass, with one retry. */
async function loadFromOverpass(key: string, poolsOnly: boolean): Promise<SiteFeatures> {
  const [west, south, east, north] = key.split(',').map(Number)
  const box = `${south},${west},${north},${east}`

  // `out geom` inlines each way's coordinates, which saves a second round trip
  // for node resolution. Multipolygon relations are deliberately not requested:
  // they are rare for detached housing and cost a much heavier query to
  // assemble. `qt` skips the sort Overpass would otherwise do.
  const query = `[out:json][timeout:25];
(
  ${poolsOnly ? '' : `way["building"](${box});`}
  way["leisure"="swimming_pool"](${box});
);
out geom qt;`

  // All mirrors failing inside a couple of seconds means they are erroring, not
  // slow (seen: 500 / 502 / DB-socket errors at once), so one short pause and a
  // second round recovers most of those. 12s + 8s at worst.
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

  return { buildings, pools }
}

/** FEMA first; Overpass when FEMA is down or has nothing mapped there. A thrown
 *  error is never cached, so an outage is retried on the next request. */
async function loadBuildings(key: string): Promise<SiteFeatures> {
  try {
    const buildings = await queryFema(key)
    if (buildings.length > 0) return { buildings, pools: [] }
  } catch (error) {
    console.error('Sun & Shade USA Structures failure:', error)
  }

  const fallback = await loadFromOverpass(key, false)
  return {
    ...fallback,
    note:
      fallback.buildings.length === 0
        ? 'No mapped building footprints here yet, so no shadows can be drawn.'
        : undefined,
  }
}

async function loadPools(key: string): Promise<SiteFeatures> {
  return loadFromOverpass(key, true)
}

/**
 * Kept in Next's persistent data cache for a week: shared by every region and
 * surviving deploys, so once ANY visitor has loaded an area nobody waits on an
 * upstream for it again. Stale entries are served while refreshing.
 */
const CACHE_OPTIONS = { revalidate: 7 * 24 * 60 * 60 }
const loadBuildingsPersisted = unstable_cache(loadBuildings, ['sunshade-buildings-v2'], CACHE_OPTIONS)
const loadPoolsPersisted = unstable_cache(loadPools, ['sunshade-pools-v1'], CACHE_OPTIONS)

export async function GET(req: NextRequest) {
  const bbox = parseBBox(req.nextUrl.searchParams.get('bbox'))
  if (!bbox) {
    return NextResponse.json(
      { error: 'A bbox of west,south,east,north within 0.02° is required.' },
      { status: 400 }
    )
  }

  const key = bbox.join(',')
  const layer = req.nextUrl.searchParams.get('layer') === 'pools' ? 'pools' : 'buildings'
  const load = layer === 'pools' ? loadPoolsPersisted : loadBuildingsPersisted

  let body: SiteFeatures
  try {
    body = await featureCache.fetch(`${layer}:${key}`, () => load(key))
  } catch (error) {
    console.error(`Sun & Shade ${layer} failure:`, error)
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
      // week of stale-while-revalidate keeps the upstreams essentially untouched for
      // any property that has been looked at once.
      'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=604800',
    },
  })
}
