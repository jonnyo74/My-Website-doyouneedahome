import { BAY_COLONY } from './bayColony.ts'
import { EL_CID } from './elCid.ts'
import { FLAMINGO_PARK } from './flamingoPark.ts'
import { GRANDVIEW_HEIGHTS } from './grandviewHeights.ts'
import { MANGO_PROMENADE } from './mangoPromenade.ts'
import { OLD_NORTHWOOD } from './oldNorthwood.ts'
import { PRADO } from './prado.ts'
import { PROSPECT_SOUTHLAND } from './prospectSouthland.ts'
import { SEA_OATS } from './seaOats.ts'
import type { LocalGuide } from './types.ts'

export const LOCAL_GUIDES: LocalGuide[] = [
  PRADO, SEA_OATS, BAY_COLONY, EL_CID,
  // West Palm Beach historic districts, batch 1 (2026-12-12): listings matched to the City boundary.
  FLAMINGO_PARK, GRANDVIEW_HEIGHTS, OLD_NORTHWOOD, PROSPECT_SOUTHLAND, MANGO_PROMENADE,
]

export function getLocalGuide(slug: string): LocalGuide | undefined {
  return LOCAL_GUIDES.find((g) => g.slug === slug)
}
