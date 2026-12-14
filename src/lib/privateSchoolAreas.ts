// Directory areas for the private school directory: labels, the Palm Beach
// County city map, and the page's path and anchors. No school records here, so
// client components and the Schools & Education card can import it without
// pulling src/lib/privateSchools.json into a browser bundle.

// ── Geography ────────────────────────────────────────────────────────────────
// Areas group cities the way buyers search, not by school quality or anything
// about who lives there. County comes from the record, never from the area.

export type AreaKey = 'north-county' | 'central' | 'western' | 'south-county' | 'glades' | 'martin'

export const AREAS: Record<AreaKey, { label: string; blurb: string }> = {
  'north-county': {
    label: 'North Palm Beach County',
    blurb: 'Jupiter, Tequesta, Juno Beach, North Palm Beach, Palm Beach Gardens and Lake Park.',
  },
  central: {
    label: 'West Palm Beach & the Palm Beaches',
    blurb: 'West Palm Beach, Palm Beach, Riviera Beach, Lake Worth Beach, Lantana and Palm Springs.',
  },
  western: {
    label: 'Western Communities',
    blurb: 'Wellington, Royal Palm Beach, Loxahatchee, Westlake and Greenacres.',
  },
  'south-county': {
    label: 'South Palm Beach County',
    blurb: 'Boynton Beach, Ocean Ridge, Manalapan, Delray Beach, Gulf Stream and Boca Raton.',
  },
  glades: {
    label: 'The Glades',
    blurb: 'Belle Glade and Pahokee, on the southeastern shore of Lake Okeechobee.',
  },
  martin: {
    label: 'Martin County',
    blurb: 'Hobe Sound, Stuart, Palm City, Jensen Beach and Indiantown. Martin County is a separate county with its own school district.',
  },
}

export const AREA_ORDER: AreaKey[] = ['north-county', 'central', 'western', 'south-county', 'glades', 'martin']

/** City (as written on the campus address) → area. Martin County is decided by the record's county field. */
export const PBC_AREA_BY_CITY: Record<string, AreaKey> = {
  Jupiter: 'north-county',
  Tequesta: 'north-county',
  'Juno Beach': 'north-county',
  'North Palm Beach': 'north-county',
  'Palm Beach Gardens': 'north-county',
  'Lake Park': 'north-county',
  'West Palm Beach': 'central',
  'Palm Beach': 'central',
  'Riviera Beach': 'central',
  'Lake Worth Beach': 'central',
  'Lake Worth': 'central',
  Lantana: 'central',
  'Palm Springs': 'central',
  Haverhill: 'central',
  Wellington: 'western',
  'Royal Palm Beach': 'western',
  Loxahatchee: 'western',
  Westlake: 'western',
  Greenacres: 'western',
  'Boynton Beach': 'south-county',
  'Delray Beach': 'south-county',
  'Gulf Stream': 'south-county',
  'Ocean Ridge': 'south-county',
  Manalapan: 'south-county',
  'Boca Raton': 'south-county',
  'Belle Glade': 'glades',
  Pahokee: 'glades',
}

/** The directory area a Palm Beach County city belongs to; undefined for a city outside the map. */
export function areaForCity(city: string): AreaKey | undefined {
  return PBC_AREA_BY_CITY[city]
}

/** Where the directory lives, and each area's anchor on it. */
export const PRIVATE_SCHOOLS_PATH = '/private-schools'
export const areaAnchor = (area: AreaKey) => `area-${area}`

