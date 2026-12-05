// PGA National: the county-derived dataset behind the community map, the
// neighborhood directory, the comparison table and each neighborhood page.
//
// Everything here is read from pgaNationalData.generated.json, which
// scripts/build-pga-national-data.py builds from Palm Beach County GIS (parcels,
// road centerlines, waterbodies) and the Property Appraiser's parcel pages. No
// shape, count, year, size or sale figure is typed by hand. No Leaflet import:
// the server components, the client map and the node:test suite all load it.

import raw from './pgaNationalData.generated.json' with { type: 'json' }

export type LngLat = [number, number]
export type OutlineGeometry = { type: 'Polygon' | 'MultiPolygon'; coordinates: unknown }
export type Bounds = [[number, number], [number, number]]

/** How the directory groups a neighborhood. Assigned from the POA's own description and the county land use. */
export type PgaCategory = 'estate' | 'golf' | 'single-family' | 'patio' | 'townhome' | 'condo'

export const CATEGORY_LABELS: Record<PgaCategory, string> = {
  estate: 'Estate and custom homes',
  golf: 'Single-family homes inside the Eagleton gate',
  'single-family': 'Other single-family neighborhoods',
  patio: 'Patio, courtyard and villa homes',
  townhome: 'Townhomes',
  condo: 'Condominiums',
}
export const CATEGORY_ORDER: PgaCategory[] = ['estate', 'golf', 'single-family', 'patio', 'townhome', 'condo']

interface Range { median: number; p10: number; p90: number }

export interface PgaNeighborhood {
  /** Key in the dataset and the address index. For neighborhoods with a guide it is also the page slug. */
  key: string
  name: string
  category: PgaCategory
  /** True when the neighborhood has its own page at /communities/{key}. */
  guide: boolean
  /** Residential parcels in the county record. */
  homes: number
  /** Recorded plat names, as the county abbreviates them. */
  platNames: string[]
  /** Streets with homes, most homes first. */
  streets: string[]
  /** Lot size in acres (10th percentile, median, 90th). Not given for condominiums. */
  lotAcres: Range | null
  /** Lots that touch a golf-course parcel. Null for condominiums. */
  onGolf: number | null
  /** Lots that touch a county-mapped lake, pond or canal. Null for condominiums. */
  onWater: number | null
  yearBuilt: { min: number; max: number; p10: number; p90: number; n: number } | null
  /** Area under air in square feet, from the Property Appraiser. */
  livingArea: (Range & { n: number }) | null
  /** Parcels by bedroom count, where the Property Appraiser records it. */
  bedrooms?: Record<string, number> | null
  /** Parcels by roof cover, as the Property Appraiser words it. */
  roofCover?: Record<string, number> | null
  /** Warranty-deed sales recorded in the window below. */
  sales: { n: number; median: number | null; min: number | null; max: number | null; medianPpsf: number | null; latest: string | null }
  outline: OutlineGeometry
  position: LngLat
}

type RawNeighborhood = Omit<PgaNeighborhood, 'key' | 'position'> & { label: LngLat }

export const DATA_DATE: string = raw.generated
/** The 24 months of recorded sales every market figure is drawn from. */
export const SALES_WINDOW: { from: string; to: string } = raw.salesWindow
export const BOUNDARY = raw.boundary as OutlineGeometry
/** Acres inside the outline drawn from county plats. The POA's own figure is 2,340. */
export const BOUNDARY_ACRES: number = raw.boundaryAcres
export const GOLF = raw.golf as OutlineGeometry
export const WATER = raw.water as OutlineGeometry

export const NEIGHBORHOODS: PgaNeighborhood[] = Object.entries(raw.neighborhoods as unknown as Record<string, RawNeighborhood>).map(
  ([key, n]) => ({ ...n, key, position: n.label }),
)

export const GUIDES: PgaNeighborhood[] = NEIGHBORHOODS.filter((n) => n.guide)
export const GUIDE_SLUGS: string[] = GUIDES.map((n) => n.key)
export const getNeighborhood = (key: string): PgaNeighborhood | undefined => NEIGHBORHOODS.find((n) => n.key === key)
export const TOTAL_HOMES: number = NEIGHBORHOODS.reduce((sum, n) => sum + n.homes, 0)

export interface MapRoad { key: string; name: string; internal: boolean; lines: LngLat[][] }
export const MAP_ROADS: MapRoad[] = Object.entries(raw.roads as unknown as Record<string, Omit<MapRoad, 'key'>>).map(([key, r]) => ({ ...r, key }))

export interface MapEntrance { id: string; label: string; position: LngLat }
export const MAP_ENTRANCES = raw.entrances as unknown as MapEntrance[]

export const RESORT_PIN = raw.pins.resort as unknown as { label: string; short: string; position: LngLat; note: string }

export const COUNTY_PARCELS: string = raw.sources.parcels
export const COUNTY_ROADS: string = raw.sources.centerline
export const COUNTY_WATER: string = raw.sources.water
export const PROPERTY_APPRAISER: string = raw.sources.propertyAppraiser

export type PgaMapView = { view: 'hub' } | { view: 'neighborhood'; slug: string }

function eachCoord(g: OutlineGeometry, fn: (lng: number, lat: number) => void): void {
  const walk = (c: unknown): void => {
    if (Array.isArray(c) && typeof c[0] === 'number') fn(c[0] as number, c[1] as number)
    else if (Array.isArray(c)) c.forEach(walk)
  }
  walk(g.coordinates)
}

export function boundsOf(geoms: OutlineGeometry[], points: LngLat[] = []): Bounds {
  let s = 90, w = 180, n = -90, e = -180
  const add = (lng: number, lat: number) => {
    s = Math.min(s, lat); n = Math.max(n, lat); w = Math.min(w, lng); e = Math.max(e, lng)
  }
  geoms.forEach((g) => eachCoord(g, add))
  points.forEach(([lng, lat]) => add(lng, lat))
  return [[s, w], [n, e]]
}

/**
 * The frame each view opens on. The hub shows the whole community. A
 * neighborhood view shows the neighborhood with enough of its surroundings to
 * place it: the frame is widened by half the neighborhood's own size on every
 * side, and never drawn tighter than about 900 metres across.
 */
export function viewBounds(v: PgaMapView): Bounds {
  if (v.view === 'hub') return boundsOf([BOUNDARY])
  const sel = getNeighborhood(v.slug)
  if (!sel) return boundsOf([BOUNDARY])
  const [[s, w], [n, e]] = boundsOf([sel.outline])
  const padLat = Math.max((n - s) * 0.5, (0.008 - (n - s)) / 2)
  const padLng = Math.max((e - w) * 0.5, (0.009 - (e - w)) / 2)
  return [[s - padLat, w - padLng], [n + padLat, e + padLng]]
}

export const MAP_HEADINGS = {
  hub: 'Map of PGA National neighborhoods',
  neighborhood: (name: string) => `Where ${name} sits in PGA National`,
}

/** Text alternative for the map: what it shows, in words. */
export function mapDescription(v: PgaMapView): string {
  const roads = 'PGA Boulevard on the north, Northlake Boulevard on the south, Florida’s Turnpike on the east and the Bee Line Highway to the southwest'
  if (v.view === 'hub') {
    return `Map of PGA National in Palm Beach Gardens, Florida, between ${roads}. It outlines the community, its golf courses and lakes, the resort and clubhouse, ${MAP_ENTRANCES.length} road entrances, and ${NEIGHBORHOODS.length} neighborhoods. The ${GUIDES.length} neighborhoods with a guide are highlighted: ${GUIDES.map((g) => g.name).join(', ')}.`
  }
  const sel = getNeighborhood(v.slug)
  return `Map showing ${sel?.name ?? 'the neighborhood'} highlighted inside PGA National, with the golf courses, lakes, neighboring neighborhoods and main community roads around it.`
}
