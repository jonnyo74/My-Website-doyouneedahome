import { BAY_COLONY } from './bayColony.ts'
import { EL_CID } from './elCid.ts'
import { PRADO } from './prado.ts'
import { SEA_OATS } from './seaOats.ts'
import type { LocalGuide } from './types.ts'

export const LOCAL_GUIDES: LocalGuide[] = [PRADO, SEA_OATS, BAY_COLONY, EL_CID]

export function getLocalGuide(slug: string): LocalGuide | undefined {
  return LOCAL_GUIDES.find((g) => g.slug === slug)
}
