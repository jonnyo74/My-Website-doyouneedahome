// The 27 villages of Jonathan's Landing.
//
// `residences`, `description` and `manager` follow the property owners
// association's village page (jonathanslandingpoa.com/about/villages/, read
// 2026-12-04), reworded. The POA has no page per village and publishes no
// builder, construction year, maintenance scope or village fee for any of them.
// Construction years, living areas and which lots touch water come from county
// records, in jonathansLandingData.generated.json.
//
// `dock` is graded, never assumed:
//   association  the POA page says the village has docks
//   verify       the POA page does not say; water behind a lot is not a dock

export type VillageGroup = 'condo' | 'attached' | 'single' | 'estate'

export type DockStatus = 'association' | 'verify'

export interface Village {
  slug: string
  name: string
  group: VillageGroup
  /** As the POA counts them. */
  residences: number
  /** Home type in a word or three, as the POA describes the village. */
  type: string
  description: string
  setting: string
  dock: DockStatus
  /** What the POA says about docking, or what is not said. */
  dockNote: string
  /** True where the POA describes golf course frontage or views. */
  golf: boolean
  /** True only where the POA describes a village (not a private-home) pool. */
  villagePool: boolean
  /** Sizes the POA publishes, in square feet under air unless noted. */
  poaSizes?: string
  /** Management company named on the POA page. */
  manager: string
  /** The one thing to settle before choosing this village. */
  check: string
}

export const GROUP_LABEL: Record<VillageGroup, string> = {
  estate: 'Waterfront estate villages',
  single: 'Single-family villages',
  attached: 'Townhome and villa villages',
  condo: 'Condominium villages',
}

const NO_DOCK = 'The association describes no docks here.'
const FRESH = 'Freshwater settings. The association describes no docks.'

export const VILLAGES: Village[] = [
  // ── Waterfront estate villages ─────────────────────────────────────────
  {
    slug: 'barrow-island', name: 'Barrow Island', group: 'estate', residences: 22, type: 'Single-family',
    description: 'Mediterranean-style homes on navigable salt water.',
    setting: 'Salt water; a few lots toward the golf course',
    dock: 'association', dockNote: 'The association describes private docks.', golf: false, villagePool: false,
    manager: 'Real Time Property Management',
    check: 'The dock’s length, depth and permit, and any bridge between the lot and the Intracoastal.',
  },
  {
    slug: 'bay-head', name: 'Bay Head', group: 'estate', residences: 6, type: 'Single-family',
    description: 'A six-home enclave on a saltwater channel to the Intracoastal, with golf views across the front.',
    setting: 'Salt water behind, golf in front',
    dock: 'association', dockNote: 'The association describes a private dock for each home.', golf: true, villagePool: false,
    manager: 'Self-managed',
    check: 'With six homes, listings are rare. Ask to be told when one appears.',
  },
  {
    slug: 'casseekey-island', name: 'Casseekey Island', group: 'estate', residences: 63, type: 'Single-family',
    description: 'A large island village on the Intracoastal, with salt water, Intracoastal and garden settings. The range of home and lot is wide.',
    setting: 'Salt water, Intracoastal or garden',
    dock: 'verify', dockNote: 'The association does not say every home has a dock. Some lots are interior, and docks here include separately deeded ones.', golf: false, villagePool: false,
    manager: 'Sunrise Property Management',
    check: 'Whether a dock conveys with the house, is deeded separately, or does not exist.',
  },
  {
    slug: 'jonathans-island', name: 'Jonathan’s Island', group: 'estate', residences: 17, type: 'Single-family (custom)',
    description: 'A private island of custom homes. The association says 14 sites are on navigable salt water and three face the golf course with docks nearby.',
    setting: 'Salt water (14 sites) or golf (3 sites)',
    dock: 'association', dockNote: 'The association describes navigable water for 14 sites and docks near the three golf-side sites.', golf: true, villagePool: false,
    manager: 'CNE Property Management',
    check: 'For a golf-side site, get the right to a specific dock in writing.',
  },
  {
    slug: 'passage-island', name: 'Passage Island', group: 'estate', residences: 21, type: 'Single-family',
    description: 'Two small islands, north and south, with navigable water to the Intracoastal and homes with pools and private docks.',
    setting: 'Salt water on every lot in county mapping',
    dock: 'association', dockNote: 'The association describes private docks. Master rules limit vessel length on some Passage Island lots.', golf: false, villagePool: false,
    poaSizes: '2,288 to 3,468+',
    manager: 'Sunrise Property Management',
    check: 'The vessel length limit for the specific lot, the dock, the depth and the flood zone: several lots map into zone AE.',
  },
  {
    slug: 'the-harbour', name: 'The Harbour', group: 'estate', residences: 11, type: 'Single-family',
    description: 'Eleven sites, each described by the association with a navigable saltwater dock and a water or golf view.',
    setting: 'Water or golf view, with a dock per site',
    dock: 'association', dockNote: 'The association says each of the 11 sites has a navigable saltwater dock. County mapping shows not every house lot itself touches salt water, so confirm where each dock sits and how it is held.', golf: true, villagePool: false,
    manager: 'Sunrise Property Management',
    check: 'Where the dock is relative to the house, and whether it is deeded, leased or part of the lot.',
  },

  // ── Single-family villages ─────────────────────────────────────────────
  {
    slug: 'baytowne', name: 'Baytowne', group: 'single', residences: 51, type: 'Single-family and townhomes',
    description: 'Stucco and cedar homes split between salt water with deeded docks and the golf course, with some much newer houses among the originals. County records class part of the village as townhomes.',
    setting: 'About half salt water, half golf',
    dock: 'association', dockNote: 'The association describes deeded docks on the water side, not the golf side. Vessel length is limited on some lots.', golf: true, villagePool: false,
    poaSizes: '1,706 to 2,187+; newer homes about 4,084',
    manager: 'Jupiter Management',
    check: 'Which side of the village the home is on, and the deed for its dock.',
  },
  {
    slug: 'bridgegate', name: 'Bridgegate', group: 'single', residences: 27, type: 'Single-family',
    description: 'Detached Bermuda-style homes of one and two stories, in north and south sections.',
    setting: 'Lake and canal lots mapped as inland water',
    dock: 'verify', dockNote: NO_DOCK, golf: false, villagePool: false,
    poaSizes: '1,869 to 2,276+',
    manager: 'Sunrise Property Management',
    check: 'What the water behind the lot is, and what may be kept on it.',
  },
  {
    slug: 'cresson-island', name: 'Cresson Island', group: 'single', residences: 22, type: 'Single-family',
    description: 'A freshwater island with two three-bedroom plans.',
    setting: 'Freshwater',
    dock: 'verify', dockNote: FRESH, golf: false, villagePool: false,
    poaSizes: '2,254 to 2,560+',
    manager: 'Real Time Property Management',
    check: 'Freshwater rules allow only small non-motorized and electric craft. This is not a boating address.',
  },
  {
    slug: 'crosswinds', name: 'Crosswinds', group: 'single', residences: 34, type: 'Single-family',
    description: 'Smaller single-family homes set between the 10th and 11th fairways.',
    setting: 'Golf, between two fairways',
    dock: 'verify', dockNote: NO_DOCK, golf: true, villagePool: false,
    poaSizes: '1,611 to 1,769+',
    manager: 'Real Time Property Management',
    check: 'The view and the line of play from the specific lot.',
  },
  {
    slug: 'greens-cay', name: 'Greens Cay', group: 'single', residences: 37, type: 'Single-family',
    description: 'Four plans beside the 12th and 13th fairways, among the earlier homes in the community.',
    setting: 'Golf',
    dock: 'verify', dockNote: NO_DOCK, golf: true, villagePool: false,
    poaSizes: '1,554 to 2,467+',
    manager: 'Real Time Property Management',
    check: 'Age of roof, windows and plumbing, and what the village association maintains.',
  },
  {
    slug: 'hidden-cove', name: 'Hidden Cove', group: 'single', residences: 33, type: 'Single-family',
    description: 'Mediterranean-style homes along the 18th fairway and a freshwater canal.',
    setting: 'Golf or freshwater canal',
    dock: 'verify', dockNote: FRESH, golf: true, villagePool: false,
    poaSizes: '1,815 to 2,312+',
    manager: 'Self-managed',
    check: 'Self-managed village: ask who keeps the records and what they cover.',
  },
  {
    slug: 'lantern-bay', name: 'Lantern Bay', group: 'single', residences: 40, type: 'Single-family',
    description: 'Mediterranean-style homes in three plans with golf cart garages, near the South Recreation Park and the marina.',
    setting: 'Freshwater or garden',
    dock: 'verify', dockNote: NO_DOCK, golf: false, villagePool: false,
    poaSizes: '1,981 to 2,374+',
    manager: 'Sunrise Property Management',
    check: 'If you want to walk to the park and marina, walk it from the specific house.',
  },
  {
    slug: 'longshore', name: 'Longshore', group: 'single', residences: 24, type: 'Single-family',
    description: 'Bermuda-style one and two story homes, including a courtyard plan.',
    setting: 'Mostly inland water lots',
    dock: 'verify', dockNote: NO_DOCK, golf: false, villagePool: false,
    poaSizes: '1,869 to 2,276+',
    manager: 'Sunrise Property Management',
    check: 'What the water behind the lot is, and what may be kept on it.',
  },
  {
    slug: 'riverwind', name: 'Riverwind', group: 'single', residences: 23, type: 'Single-family',
    description: 'Mediterranean-style homes on freshwater or garden lots.',
    setting: 'Freshwater or garden',
    dock: 'verify', dockNote: FRESH, golf: false, villagePool: false,
    poaSizes: '1,911 to 2,462+',
    manager: 'Real Time Property Management',
    check: 'The village budget and what exterior work it covers.',
  },
  {
    slug: 'shearwater', name: 'Shearwater', group: 'single', residences: 48, type: 'Single-family',
    description: 'Three-bedroom Mediterranean-style homes on freshwater or garden lots.',
    setting: 'Freshwater or garden',
    dock: 'verify', dockNote: FRESH, golf: false, villagePool: false,
    poaSizes: '1,911 to 2,326+',
    manager: 'Sunrise Property Management',
    check: 'Lake lot or garden lot: price them separately.',
  },
  {
    slug: 'southern-cay', name: 'Southern Cay', group: 'single', residences: 37, type: 'Single-family',
    description: 'Larger three-bedroom homes on lake or garden sites. The association describes private docks, and county mapping shows both salt and inland water in the village.',
    setting: 'Some salt water, lake or garden',
    dock: 'association', dockNote: 'The association describes private docks, but not on every lot. Garden and inland-water lots are not boating lots.', golf: false, villagePool: false,
    poaSizes: '2,638 to 2,751+',
    manager: 'Sunrise Property Management',
    check: 'Whether this lot is on salt water, and whether its dock reaches the Intracoastal.',
  },
  {
    slug: 'the-narrows', name: 'The Narrows', group: 'single', residences: 27, type: 'Single-family',
    description: 'Mediterranean-style homes with freshwater on the east side and golf on the west.',
    setting: 'Freshwater east, golf west',
    dock: 'verify', dockNote: FRESH, golf: true, villagePool: false,
    poaSizes: '2,060 to 2,871+',
    manager: 'CNE Property Management',
    check: 'Which side the home is on: the outlook is different.',
  },
  {
    slug: 'windrift', name: 'Windrift', group: 'single', residences: 60, type: 'Single-family',
    description: 'The largest of the detached-home villages by count: six Mediterranean-style plans, some homes with pools.',
    setting: 'Golf, freshwater or garden',
    dock: 'verify', dockNote: NO_DOCK, golf: true, villagePool: false,
    poaSizes: '1,900 to 2,500+',
    manager: 'Sunrise Property Management',
    check: 'With six plans, compare the same plan when you read recent sales.',
  },

  // ── Townhome and villa villages ────────────────────────────────────────
  {
    slug: 'cape-pointe', name: 'Cape Pointe', group: 'attached', residences: 71, type: 'Townhomes',
    description: 'Clustered townhomes of two to four bedrooms in four plans, with garden or freshwater outlooks.',
    setting: 'Garden or freshwater',
    dock: 'verify', dockNote: NO_DOCK, golf: false, villagePool: false,
    poaSizes: '1,256 to 1,947+',
    manager: 'Harbor Management',
    check: 'What the association maintains: roof, exterior, insurance.',
  },
  {
    slug: 'port-dickinson', name: 'Port Dickinson', group: 'attached', residences: 20, type: 'Courtyard townhouses',
    description: 'Attached courtyard homes with private pools and three to five bedrooms, looking to the Intracoastal or the golf course.',
    setting: 'Intracoastal or golf',
    dock: 'verify', dockNote: 'The association describes Intracoastal outlooks but no docks.', golf: true, villagePool: false,
    poaSizes: '2,038 to 3,018+',
    manager: 'Coastal Property Management',
    check: 'An Intracoastal view is not a dock. Ask what, if anything, may be built or used.',
  },
  {
    slug: 'windward-village', name: 'Windward Village', group: 'attached', residences: 40, type: 'Golf villas',
    description: 'Two-bedroom golf villas built as attached pairs.',
    setting: 'Golf',
    dock: 'verify', dockNote: NO_DOCK, golf: true, villagePool: false,
    poaSizes: '1,387',
    manager: 'Sunrise Property Management',
    check: 'How the two owners of a pair share roof, wall and insurance.',
  },

  // ── Condominium villages ───────────────────────────────────────────────
  {
    slug: 'southporte', name: 'Southporte', group: 'condo', residences: 50, type: 'High-rise condominiums',
    description: 'The community’s only high-rise: four residences to a floor, with ocean, Intracoastal, marina or golf views by position.',
    setting: 'Ocean, Intracoastal, marina or golf views',
    dock: 'verify', dockNote: 'The association describes marina views but no dock with a residence.', golf: true, villagePool: false,
    manager: 'Triton Community Association Management',
    check: 'The milestone inspection, reserve study, assessments and insurance for a high-rise of this age.',
  },
  {
    slug: 'the-anchorage', name: 'The Anchorage', group: 'condo', residences: 48, type: 'Mid-rise condominiums',
    description: 'Two five-story buildings, north and east, looking to Dog’s Head Bay and the golf course.',
    setting: 'Bay and golf views',
    dock: 'association', dockNote: 'The association says docks are leased through the association. A lease is not ownership; ask about availability and the waiting list.', golf: true, villagePool: false,
    manager: 'Castle Group',
    check: 'Dock availability, the inspection and reserve reports, and flood cover: county mapping puts these homes in zone AE.',
  },
  {
    slug: 'traders-crossing', name: 'Trader’s Crossing', group: 'condo', residences: 110, type: 'Townhome-style condominiums',
    description: 'Condominiums with a townhome look, between Dickinson Straits and the golf course, in north and south sections.',
    setting: 'Water or golf outlooks',
    dock: 'verify', dockNote: NO_DOCK, golf: true, villagePool: false,
    manager: 'Vesta Property Services',
    check: 'It reads like a townhome but is a condominium: the condo documents and budget govern.',
  },
  {
    slug: 'waterbend', name: 'Waterbend', group: 'condo', residences: 154, type: 'Garden condominiums',
    description: 'The largest village: garden condominiums with their own pool and recreation area, a boardwalk and two gazebos, beside the 10th and 11th fairways.',
    setting: 'Garden, water and golf',
    dock: 'verify', dockNote: NO_DOCK, golf: true, villagePool: true,
    manager: 'Triton Community Association Management',
    check: 'Which view and floor, and what the fee includes.',
  },
  {
    slug: 'west-bay', name: 'West Bay', group: 'condo', residences: 130, type: 'Condominiums with garages',
    description: 'Two-bedroom condominiums in three models, two with a den, each with an attached garage and cart barn.',
    setting: 'Garden and water outlooks',
    dock: 'verify', dockNote: NO_DOCK, golf: false, villagePool: false,
    poaSizes: '1,891 to 2,209 including patio and garage',
    manager: 'Jupiter Management',
    check: 'Compare square footage carefully: the association figures include patio and garage.',
  },
]

export const villageBySlug = (slug: string) => VILLAGES.find((v) => v.slug === slug)

export const villageAnchor = (slug: string) => `village-${slug}`
