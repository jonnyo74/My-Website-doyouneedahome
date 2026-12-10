// Avenir: the county-derived geometry behind the community map. Everything is
// read from avenirData.generated.json (scripts/build-avenir-data.py). No shape is
// drawn by hand. No Leaflet import, so server components and tests can load it.

import raw from './avenirData.generated.json' with { type: 'json' }
import { NEIGHBORHOODS, getNeighborhood, type Neighborhood } from './avenirNeighborhoods'

export type LngLat = [number, number]
export type Geometry = { type: 'Polygon' | 'MultiPolygon'; coordinates: unknown }
export type Bounds = [[number, number], [number, number]]

export const DATA_DATE: string = raw.generated
export const BOUNDARY = raw.boundary as Geometry
export const WATER = raw.water as Geometry
export const LAND = raw.land as unknown as Record<'cityOwned' | 'parkForest' | 'golf' | 'commercial', Geometry | null>

export interface MapHood { key: string; name: string; outline: Geometry; position: LngLat; info: Neighborhood }
type RawHood = { name: string; outline: Geometry; label: LngLat }

/** Neighborhoods that have a recorded plat and so a verified outline. Lumiere and Le Rivage have none yet. */
export const MAP_HOODS: MapHood[] = Object.entries(raw.neighborhoods as unknown as Record<string, RawHood>)
  .map(([key, h]) => ({ key, name: h.name, outline: h.outline, position: h.label, info: getNeighborhood(key)! }))
  .filter((h) => h.info)

/** Neighborhoods in the registry with no plat yet: listed under the map, never drawn. */
export const UNPLATTED: Neighborhood[] = NEIGHBORHOODS.filter((n) => !MAP_HOODS.some((h) => h.key === n.key))

export interface MapRoad { key: string; name: string; internal: boolean; lines: LngLat[][] }
export const MAP_ROADS: MapRoad[] = Object.entries(raw.roads as unknown as Record<string, Omit<MapRoad, 'key'>>).map(([key, r]) => ({ ...r, key }))

export interface MapPoint { id: string; label: string; position: LngLat; kind?: string }
export const MAP_ENTRANCES = raw.entrances as unknown as MapPoint[]
export const MAP_FACILITIES = raw.facilities as unknown as MapPoint[]

export const SOURCE_LINKS = raw.sources as { parcels: string; centerline: string; water: string; propertyAppraiser: string }

function eachCoord(g: Geometry, fn: (lng: number, lat: number) => void): void {
  const walk = (c: unknown): void => {
    if (Array.isArray(c) && typeof c[0] === 'number') fn(c[0] as number, c[1] as number)
    else if (Array.isArray(c)) c.forEach(walk)
  }
  walk(g.coordinates)
}

export function boundsOf(geoms: Geometry[]): Bounds {
  let s = 90, w = 180, n = -90, e = -180
  for (const g of geoms) eachCoord(g, (lng, lat) => { s = Math.min(s, lat); n = Math.max(n, lat); w = Math.min(w, lng); e = Math.max(e, lng) })
  return [[s, w], [n, e]]
}

/** The frame the hub map opens on: the platted neighborhoods. The conservation land stays reachable by zooming out. */
export function hubBounds(): Bounds {
  return boundsOf(MAP_HOODS.map((h) => h.outline))
}

export const MAP_HEADING = 'Map of Avenir neighborhoods'

/**
 * Plain-language description for the map's caption and aria-label. The count of
 * neighborhoods with their own page is read from the registry, so it can never
 * disagree with which outlines are links. `focus` is a registry key: a
 * neighborhood page passes its own to say which outline the map is centred on.
 */
export function mapDescription(focus?: string): string {
  const withPage = MAP_HOODS.filter((h) => h.info.page)
  const pages = withPage.length === 1
    ? `Only ${withPage[0].name} has its own page today; the other neighborhood outlines are not links.`
    : `${withPage.length} of the neighborhoods have their own page and are links: ${withPage.map((h) => h.name).join(', ')}. The other outlines are not links.`
  const centred = focus ? MAP_HOODS.find((h) => h.key === focus) : undefined
  const lead = centred ? `Map of ${centred.name} in Avenir, Palm Beach Gardens, Florida, centred on its recorded county plat. ` : 'Map of Avenir in Palm Beach Gardens, Florida, north of Northlake Boulevard. '
  return `${lead}It outlines ${MAP_HOODS.length} Avenir neighborhoods from their recorded county plats, the Avenir Clubhouse and the west-side clubhouse parcel, the Town Center and Health Park commercial parcels, a charter school parcel, the City-owned golf course parcel, City-owned and park-use tracts, lakes, and main roads. ${pages}`
}
