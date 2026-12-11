// Sonoma Isles: the county-derived geometry behind the community map. Everything is read
// from sonomaIslesData.generated.json (scripts/build-sonoma-isles-map-data.py). No shape is
// drawn by hand. No Leaflet import, so server components and tests can load it.
//
// The four outlines are the community's four recorded residential plats (county names
// SONOMA ISLES, PL 2, PL 3 with its replat, and PL 4). They are plat sections, not
// marketing neighborhoods, and are labelled "Plat 1" to "Plat 4" so that no name is invented.

import raw from './sonomaIslesData.generated.json' with { type: 'json' }

export type LngLat = [number, number]
export type Geometry = { type: 'Polygon' | 'MultiPolygon'; coordinates: unknown }
export type Bounds = [[number, number], [number, number]]

export const DATA_DATE: string = raw.generated
export const BOUNDARY = raw.boundary as Geometry
export const WATER = raw.water as Geometry
export const CLUB_SHAPE = raw.club as Geometry
export const CLUB_POSITION = raw.clubPosition as LngLat
export const LAKE_COUNTS = raw.lakeCounts as Record<string, { lots: number; waterTouching: number }>
export const DISTANCES_M = raw.distancesM as Record<string, number>

export interface MapPlat {
  key: string
  label: string
  plats: string[]
  lots: number
  streets: string[]
  outline: Geometry
  position: LngLat
}
type RawPlat = { label: string; plats: string[]; lots: number; streets: string[]; outline: Geometry; label_pos: LngLat }

export const MAP_PLATS: MapPlat[] = Object.entries(raw.plats as unknown as Record<string, RawPlat>).map(([key, p]) => ({
  key, label: p.label, plats: p.plats, lots: p.lots, streets: p.streets, outline: p.outline, position: p.label_pos,
}))

export interface MapRoad { key: string; name: string; internal: boolean; lines: LngLat[][] }
export const MAP_ROADS: MapRoad[] = Object.entries(raw.roads as unknown as Record<string, Omit<MapRoad, 'key'>>).map(([key, r]) => ({ ...r, key }))

export const SOURCE_LINKS = raw.sources as { parcels: string; centerline: string; water: string; propertyAppraiser: string }

/** Totals read from the county records: lots, and lots touching a county-mapped water body. */
export const TOTAL_LOTS = Object.values(LAKE_COUNTS).reduce((n, p) => n + p.lots, 0)
export const TOTAL_WATER_TOUCHING = Object.values(LAKE_COUNTS).reduce((n, p) => n + p.waterTouching, 0)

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

/** The frame the map opens on: the whole community boundary, with room for the highway to the east. */
export function mapBounds(): Bounds {
  const [[s, w], [n, e]] = boundsOf([BOUNDARY])
  return [[s - 0.0015, w - 0.0008], [n + 0.0008, e + 0.0035]]
}

export const MAP_HEADING = 'Map of Sonoma Isles'

export function mapDescription(): string {
  return 'Map of Sonoma Isles in Jupiter, Florida, north of Indiantown Road beside the Jupiter Country Club Grand Clubhouse and west of Florida\'s Turnpike and Interstate 95. It outlines the four recorded residential plats, the amenity center, the lakes and the nearby highways. Each plat outline opens a short description.'
}

/** 300 Marsala Court, county parcel owned by Jupiter Country Club CC LLC (land use "golf course"): its Grand Clubhouse, a separate community. */
export const GRAND_CLUBHOUSE_POSITION: LngLat = [-80.16153, 26.93978]
/** The gate on Sonoma Isles Boulevard, as mapped in OpenStreetMap (barrier=lift_gate). Staffing is not shown anywhere we could verify. */
export const GATE_POSITION: LngLat = [-80.161082, 26.941431]
