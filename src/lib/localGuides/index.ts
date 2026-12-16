import { BAY_COLONY } from './bayColony.ts'
import { BAY_HILL_ESTATES } from './bayHillEstates.ts'
import { BOCA_WEST } from './bocaWest.ts'
import { BOYNTON_GARDENS } from './boyntonGardens.ts'
import { BROKEN_SOUND } from './brokenSound.ts'
import { BELAIR } from './belair.ts'
import { CENTRAL_PARK } from './centralPark.ts'
import { DELAIRE } from './delaire.ts'
import { EL_CID } from './elCid.ts'
import { FLAMINGO_PARK } from './flamingoPark.ts'
import { GARDEN_LAKES } from './gardenLakes.ts'
import { GRANDVIEW_HEIGHTS } from './grandviewHeights.ts'
import { HARBOUR_ISLES } from './harbourIsles.ts'
import { HISTORIC_NORTHWEST } from './historicNorthwest.ts'
import { HORSESHOE_ACRES } from './horseshoeAcres.ts'
import { JUPITER_ISLAND } from './jupiterIsland.ts'
import { JUPITER_YACHT_CLUB } from './jupiterYachtClub.ts'
import { LOTUS } from './lotus.ts'
import { MANGO_PROMENADE } from './mangoPromenade.ts'
import { NORTHBORO_PARK } from './northboroPark.ts'
import { NORTHWOOD_HARBOR } from './northwoodHarbor.ts'
import { NORTHWOOD_HILLS } from './northwoodHills.ts'
import { OLD_NORTHWOOD } from './oldNorthwood.ts'
import { PRADO } from './prado.ts'
import { PRESERVE_AT_BAY_HILL_ESTATES } from './preserveAtBayHillEstates.ts'
import { PROSPECT_SOUTHLAND } from './prospectSouthland.ts'
import { ROYAL_PALM } from './royalPalm.ts'
import { RUSTIC_LAKES } from './rusticLakes.ts'
import { SEAGATE } from './seagate.ts'
import { SANDALWOOD_ESTATES } from './sandalwoodEstates.ts'
import { SEA_OATS } from './seaOats.ts'
import { SEVEN_BRIDGES } from './sevenBridges.ts'
import { STEEPLECHASE } from './steeplechase.ts'
import { SUNSHINE_PARK } from './sunshinePark.ts'
import { VEDADO } from './vedado.ts'
import { WEST_NORTHWOOD } from './westNorthwood.ts'
import type { LocalGuide } from './types.ts'
import { WOODFIELD } from './woodfield.ts'

export const LOCAL_GUIDES: LocalGuide[] = [
  PRADO, SEA_OATS, BAY_COLONY, EL_CID,
  // Boca Raton luxury communities, batch 2 (2026-12-12).
  LOTUS, BOCA_WEST, BROKEN_SOUND, ROYAL_PALM, WOODFIELD,
  // West Palm Beach historic districts, batch 1 (2026-12-12): listings matched to the City boundary.
  FLAMINGO_PARK, GRANDVIEW_HEIGHTS, OLD_NORTHWOOD, PROSPECT_SOUTHLAND, MANGO_PROMENADE,
  // Batch 2 (2026-12-12): same pattern.
  CENTRAL_PARK, BELAIR, SUNSHINE_PARK, NORTHWOOD_HILLS, NORTHBORO_PARK,
  // Batch 3 (2026-12-12): the last four residential districts.
  HISTORIC_NORTHWEST, NORTHWOOD_HARBOR, WEST_NORTHWOOD, VEDADO,
  // Community batch 3 (2026-12-12): premium rebuilds of five legacy pages.
  JUPITER_ISLAND, JUPITER_YACHT_CLUB, DELAIRE, SEVEN_BRIDGES, SEAGATE,
  // North Palm Beach (2026-12-12): name scope kept to the recorded plat line.
  HARBOUR_ISLES,
  // Boynton Beach (2026-12-14): renamed from boynton-beach-gardens, plat-line scope.
  BOYNTON_GARDENS,
  // Estates & acreage batch 1 (2026-12-15): fact-table quick facts, plat-line scopes, land widget.
  STEEPLECHASE, HORSESHOE_ACRES, BAY_HILL_ESTATES, PRESERVE_AT_BAY_HILL_ESTATES, RUSTIC_LAKES,
  // Palm Beach Gardens (2026-12-15): 364 townhomes on one plat, plat-line scope.
  SANDALWOOD_ESTATES,
  // Palm Beach Gardens (2026-12-15): 584 townhomes, written by a resident owner; draft with review TODOs.
  GARDEN_LAKES,
]

export function getLocalGuide(slug: string): LocalGuide | undefined {
  return LOCAL_GUIDES.find((g) => g.slug === slug)
}
