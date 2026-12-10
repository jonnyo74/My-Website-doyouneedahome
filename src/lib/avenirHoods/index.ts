import type { HoodPage } from './types.ts'
import { APEX } from './apex.ts'
import { CORAL_ISLES } from './coral-isles.ts'
import { AVONDALE } from './avondale.ts'
import { REGENCY } from './regency.ts'
import { ESPRIT } from './esprit.ts'
import { LAMBIANCE } from './lambiance.ts'
import { SOLANA_BAY } from './solana-bay.ts'
import { ORCHID_ISLES } from './orchid-isles.ts'

// Priority order from the Phase 2 brief.
export const HOODS: HoodPage[] = [APEX, CORAL_ISLES, AVONDALE, REGENCY, ESPRIT, LAMBIANCE, SOLANA_BAY, ORCHID_ISLES]

export const HOOD_SLUGS = HOODS.map((h) => h.slug)
export const getHood = (slug: string): HoodPage | undefined => HOODS.find((h) => h.slug === slug)
export const getHoodByKey = (key: string): HoodPage | undefined => HOODS.find((h) => h.key === key)
