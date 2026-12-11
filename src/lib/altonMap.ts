// Alton: the county-derived geometry behind the community map. Everything is
// read from altonData.generated.json (scripts/build-alton-map-data.py). No shape
// is drawn by hand. No Leaflet import, so server components and tests can load it.
//
// The four outlines are the community's four recorded residential plats
// ("Alton Neighborhood 1" to "4" in county records and the MLS). They are plat
// sections, not marketing neighborhoods, and are labelled "Plat 1" to "Plat 4"
// so that no name is invented.

import raw from './altonData.generated.json' with { type: 'json' }

export type LngLat = [number, number]
export type Geometry = { type: 'Polygon' | 'MultiPolygon'; coordinates: unknown }
export type Bounds = [[number, number], [number, number]]

export const DATA_DATE: string = raw.generated
export const BOUNDARY = raw.boundary as Geometry
export const WATER = raw.water as Geometry
export const TOWN_CENTER_SHAPE = raw.townCenter as Geometry
export const TOWN_CENTER_POSITION = raw.townCenterLabel as LngLat
export const CLUB_SHAPE = raw.club as Geometry
export const CLUB_POSITION = raw.clubPosition as LngLat

export interface MapPlat {
  key: string
  label: string
  /** County plat names grouped under this outline. */
  plats: string[]
  homeTypes: string[]
  streets: string[]
  outline: Geometry
  position: LngLat
}
type RawPlat = { label: string; plats: string[]; homeTypes: string[]; streets: string[]; outline: Geometry; label_pos: LngLat }

export const MAP_PLATS: MapPlat[] = Object.entries(raw.plats as unknown as Record<string, RawPlat>).map(([key, p]) => ({
  key,
  label: p.label,
  plats: p.plats,
  homeTypes: p.homeTypes,
  streets: p.streets,
  outline: p.outline,
  position: p.label_pos,
}))

export interface MapRoad { key: string; name: string; internal: boolean; lines: LngLat[][] }
export const MAP_ROADS: MapRoad[] = Object.entries(raw.roads as unknown as Record<string, Omit<MapRoad, 'key'>>).map(([key, r]) => ({ ...r, key }))

export interface MapPoint { id: string; label: string; position: LngLat }
export const MAP_ENTRANCES = raw.entrances as unknown as MapPoint[]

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

/** The frame the map opens on: all four plats and the Town Center. */
export function mapBounds(): Bounds {
  return boundsOf([...MAP_PLATS.map((p) => p.outline), TOWN_CENTER_SHAPE])
}

export const MAP_HEADING = 'Map of Alton'

export function mapDescription(): string {
  return `Map of Alton in Palm Beach Gardens, Florida, between Donald Ross Road and Hood Road, east of Interstate 95. It outlines the four recorded residential plats, The Club at Alton parcel on Alton Road, the Alton Town Center commercial parcels on Donald Ross Road, lakes, and the main roads. Each outline opens a short description.`
}
