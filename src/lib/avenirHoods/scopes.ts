// Per-neighborhood MLS scopes for the Avenir satellite pages.
//
// Each list holds only provider-valid names that returned rows sitting on that
// neighborhood's county-recorded streets, and nothing else. Built and re-checked
// by scripts/build-avenir-hood-scopes.py (output: scripts/data/avenir-hood-scopes.json).
//
// WHAT THIS MEANS FOR THE LIVE FEED
//  * The MLS often files an Avenir home under the generic plat ("Avenir Pod",
//    "Avenir Site Plan 1 Pod") that several neighborhoods share. A pure name
//    cannot pick those up without also returning neighbors, so the live feed on
//    a neighborhood page shows homes the MLS names for that neighborhood and
//    each page links to the full Avenir search for the rest.
//  * Market figures on the pages do not use these names. They match every
//    harvested Avenir row to a county street, so a home filed under a generic
//    plat is still counted.
//  * The provider has no new-construction or resale filter, so no scope offers one.

import type { AbacoaScope, ScopeLocation } from '../abacoaScopes.ts'
import data from '../../../scripts/data/avenir-hood-scopes.json' with { type: 'json' }

export const HOOD_SCOPE_CHECKED = '2026-12-10'

type Row = { locations: ScopeLocation[]; rows: number; missed: string[] }
const rows = data as unknown as Record<string, Row>

const NAMES: Record<string, string> = {
  apex: 'Apex',
  'coral-isles': 'Coral Isles',
  avondale: 'Avondale',
  regency: 'Regency at Avenir',
  esprit: 'Esprit',
  lambiance: 'L’Ambiance',
  'solana-bay': 'Solana Bay',
  watermark: 'Watermark',
  windgate: 'Windgate',
  'la-terre': 'La Terre',
}

export function hoodScope(key: string): AbacoaScope | null {
  const r = rows[key]
  if (!r) return null
  return {
    slug: `avenir-${key}`,
    name: NAMES[key] ?? key,
    kind: 'village',
    status: 'verified',
    cities: ['PALM BEACH GARDENS'],
    area: 'Palm Beach Gardens',
    locations: r.locations,
    propertyTypes: ['house'],
    evidence: [
      `${HOOD_SCOPE_CHECKED}: ${r.locations.length} provider names, ${r.rows} active and sold rows, none on another neighborhood's streets. ${r.missed.length} homes on this neighborhood's county streets are filed under a shared plat name and are left out of the feed.`,
    ],
  }
}

export const HOOD_SCOPE_KEYS = Object.keys(rows)
