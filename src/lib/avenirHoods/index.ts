import type { HoodPage } from './types.ts'
import { clubhouseCharged, resolveCostTokens } from '../avenirCosts.ts'
import { APEX } from './apex.ts'
import { CORAL_ISLES } from './coral-isles.ts'
import { AVONDALE } from './avondale.ts'
import { REGENCY } from './regency.ts'
import { ESPRIT } from './esprit.ts'
import { LAMBIANCE } from './lambiance.ts'
import { SOLANA_BAY } from './solana-bay.ts'
import { ORCHID_ISLES } from './orchid-isles.ts'
import { WATERMARK } from './watermark.ts'
import { WINDGATE } from './windgate.ts'
import { LA_TERRE } from './la-terre.ts'

// Shared facts in the modules are tokens ({{bldp:apex}}) resolved here. The clubhouse flag comes from avenirCosts.ts.
const finish = (page: HoodPage): HoodPage => {
  const done = resolveCostTokens(page)
  return { ...done, costs: { ...done.costs, clubhouseCharged: clubhouseCharged(page.key) } }
}

// Priority order from the Phase 2 brief, then the Phase 3 resale neighborhoods.
export const HOODS: HoodPage[] = [APEX, CORAL_ISLES, AVONDALE, REGENCY, ESPRIT, LAMBIANCE, SOLANA_BAY, ORCHID_ISLES, WATERMARK, WINDGATE, LA_TERRE].map(finish)

export const HOOD_SLUGS = HOODS.map((h) => h.slug)
export const getHood = (slug: string): HoodPage | undefined => HOODS.find((h) => h.slug === slug)
export const getHoodByKey = (key: string): HoodPage | undefined => HOODS.find((h) => h.key === key)
