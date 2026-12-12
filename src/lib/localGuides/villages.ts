// Structured village and neighborhood records for the large club communities, and
// the directory entries built from them. A village gets a search link only when
// its MLS spellings were checked and returned that village's homes alone.

import type { ScopeLocation } from '../abacoaScopes.ts'
import { guideSearchUrl } from './search.ts'
import type { GuideDirectoryEntry } from './types.ts'

export interface VillageRecord {
  name: string
  type: 'Single-family' | 'Townhome or villa' | 'Condominium'
  /** Homes on the county or club record. */
  homes: number
  built: string
  note: string
  /** County plat names, as recorded. */
  plats: string[]
  /** MLS subdivision names verified for this village alone. */
  mls?: string[]
}

export function villageEntries(area: string, villages: VillageRecord[]): GuideDirectoryEntry[] {
  return villages.map((v) => {
    const locations: ScopeLocation[] = (v.mls ?? []).map((subdivision) => ({ subdivision, city: area, state: 'FL' }))
    return {
      name: v.name,
      type: v.type,
      details: `${v.homes} homes, built ${v.built}. ${v.note}`,
      ...(locations.length > 0 && { searchUrl: guideSearchUrl(area, locations) }),
    }
  })
}
