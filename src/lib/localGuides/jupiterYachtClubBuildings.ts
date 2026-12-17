// Jupiter Yacht Club buildings, one record each, kept in a shape a future
// per-building guide can read without rework. Facts checked 2026-12-12; every
// figure traces to docs/batch-3/jupiter-yacht-club-research.md and
// docs/batch-3/jupiter-yacht-club-buildings.json (county parcel and plat layers,
// Florida Department of Revenue roll, Sunbiz, FEMA, FEMA/ORNL building footprints).
//
// Unit counts, years and living areas are the 2026 tax roll. The marketed names
// "Commodore" (600) and "Anchorage" (700) come from brokerage copy only: the
// county records one condominium and Sunbiz one association for both buildings,
// so pages must say so.

import type { GuidePhoto, LngLat } from './types.ts'

export interface JycBuilding {
  /** URL-safe key for a future /communities/jupiter-yacht-club/{slug} page. */
  slug: string
  /** Marketed building name. */
  name: string
  address: string
  /** Condominium as recorded on the county roll. */
  recordedCondo: string
  /** Association name and Sunbiz document number. */
  association: { name: string; documentNumber: string; filed: string }
  /** How sure the marketed name-to-address match is. */
  nameSource: 'recorded' | 'brokerage only'
  residentialUnits: number
  commercialUnits?: number
  /** Tax-roll year built, not the certificate of occupancy. */
  yearBuilt: number
  floors: number
  livingSqft: { min: number; max: number; median: number }
  /** Parcel control number prefix shared by every unit. */
  pcnPrefix: string
  centroid: LngLat
  /** FEMA/ORNL footprint, 2017 imagery. */
  footprint: LngLat[]
  floodZone: string
  /** s. 553.899 F.S.: Dec 31 of the year the building turns 30, from the roll year (the statute runs from the CO date). */
  milestone30: string
  /** The earlier date if the local building official adopts the 25-year option. */
  milestone25: string
  /** s. 718.111(12)(g): association website or app required at 25 or more units. */
  websiteRule: string
  notes: string[]
  photos: GuidePhoto[]
}

const CREDIT = 'John Oliver, DO Homes Group'
const ph = (folder: string, n: string, alt: string, caption: string): GuidePhoto => ({
  src: `/images/jupiter-yacht-club/${folder}/jyc-${folder}-2018-${n}.webp`,
  width: 2048,
  height: 1536,
  alt,
  caption,
  credit: CREDIT,
})

export const JYC_BUILDINGS: JycBuilding[] = [
  {
    slug: 'the-pointe',
    name: 'The Pointe',
    address: '340 S US Highway 1, Jupiter, FL 33477',
    recordedCondo: 'Pointe at Jupiter Yacht Club Condominium',
    association: { name: 'The Pointe at Jupiter Yacht Club Condominium Association, Inc.', documentNumber: 'N02000001795', filed: '2002-03-12' },
    nameSource: 'recorded',
    residentialUnits: 48,
    yearBuilt: 2002,
    floors: 6,
    livingSqft: { min: 1990, max: 3969, median: 2506 },
    pcnPrefix: '304341064300',
    centroid: [-80.080851, 26.929888],
    footprint: [
      [-80.081004, 26.929632], [-80.080982, 26.929672], [-80.080915, 26.929643], [-80.080888, 26.929693], [-80.081078, 26.929776],
      [-80.080855, 26.930188], [-80.080877, 26.930198], [-80.080867, 26.930218], [-80.080676, 26.930135], [-80.080725, 26.930045],
      [-80.080669, 26.93002], [-80.080723, 26.92992], [-80.080667, 26.929895], [-80.080847, 26.929564], [-80.081004, 26.929632],
    ],
    floodZone: 'AE, base flood elevation 6 ft NAVD88',
    milestone30: 'December 31, 2032',
    milestone25: 'December 31, 2027',
    websiteRule: 'Applies (48 units)',
    notes: [
      'The closest of the five to the Intracoastal, across the marina basin from US-1.',
      'Eight homes on each of six floors; units 603 to 606 are the four largest in the community, 3,582 to 3,969 sq ft.',
    ],
    photos: [
      ph('pointe', '205', 'A cream six-story building with a red tile roof behind palms and a white motor yacht in its slip at the Jupiter Yacht Club marina', 'The Pointe from across the marina basin, June 2018.'),
      ph('pointe', '210', 'Paved marina promenade with two palms in planters, yachts in their slips and a six-story condominium at right at dusk', 'The Pointe at dusk, from the promenade on the north side of the basin.'),
      ph('pointe', '211', 'A palm in a terracotta planter on a brick promenade, yachts in the basin and the Pointe building at right at dusk', 'Looking across the basin to the Pointe at dusk.'),
      ph('pointe', '223', 'A motor yacht on still water at dusk with the Pointe building on the skyline', 'The Pointe across the water from the south end of the marina.'),
    ],
  },
  {
    slug: 'the-mariner',
    name: 'The Mariner',
    address: '400 S US Highway 1, Jupiter, FL 33477',
    recordedCondo: 'Mariner at Jupiter Yacht Club Condominium',
    association: { name: 'The Mariner at Jupiter Yacht Club Condominium Association, Inc.', documentNumber: 'N03000002726', filed: '2003-03-31' },
    nameSource: 'recorded',
    residentialUnits: 23,
    commercialUnits: 5,
    yearBuilt: 2003,
    floors: 6,
    livingSqft: { min: 2564, max: 3183, median: 2694 },
    pcnPrefix: '304341064500',
    centroid: [-80.079487, 26.929948],
    footprint: [
      [-80.079616, 26.929713], [-80.079762, 26.929851], [-80.079645, 26.929951], [-80.079697, 26.93], [-80.079454, 26.930208],
      [-80.079204, 26.929974], [-80.07942, 26.929789], [-80.079386, 26.929756], [-80.079449, 26.929702], [-80.079535, 26.929783],
      [-80.079616, 26.929713],
    ],
    floodZone: 'AE, base flood elevation 6 ft NAVD88',
    milestone30: 'December 31, 2033',
    milestone25: 'December 31, 2028',
    websiteRule: 'Ask the association (23 homes plus 5 commercial units)',
    notes: [
      'Homes above five ground-floor business spaces, one of which is the dockmaster’s office for the marina.',
      'Four homes a floor on floors one to five and three on the sixth.',
    ],
    photos: [
      ph('mariner', '204', 'A cream six-story building with an arcade and red awnings at street level on the left, the marina basin and docks in front', 'The Mariner, with the Admiral beyond it, across the marina basin.'),
    ],
  },
  {
    slug: 'the-admiral',
    name: 'The Admiral',
    address: '500 S US Highway 1, Jupiter, FL 33477',
    recordedCondo: 'Admiral at Jupiter Yacht Club Condominium',
    association: { name: 'The Admiral at Jupiter Yacht Club Condominium Association, Inc.', documentNumber: 'N03000009844', filed: '2003-11-12' },
    nameSource: 'recorded',
    residentialUnits: 23,
    yearBuilt: 2003,
    floors: 6,
    livingSqft: { min: 2596, max: 3057, median: 2596 },
    pcnPrefix: '304341064600',
    centroid: [-80.079209, 26.929452],
    footprint: [
      [-80.079152, 26.929551], [-80.079095, 26.92965], [-80.079017, 26.929615], [-80.079074, 26.929515], [-80.078941, 26.929454],
      [-80.079055, 26.929255], [-80.079232, 26.929337], [-80.079255, 26.929297], [-80.079466, 26.929394], [-80.079329, 26.929633],
      [-80.079152, 26.929551],
    ],
    floodZone: 'AE, base flood elevation 6 ft NAVD88',
    milestone30: 'December 31, 2033',
    milestone25: 'December 31, 2028',
    websiteRule: 'Not required (23 units)',
    notes: ['A smaller building, with four homes a floor on floors one to five and three on the sixth.'],
    photos: [],
  },
  {
    slug: 'the-commodore',
    name: 'The Commodore',
    address: '600 S US Highway 1, Jupiter, FL 33477',
    recordedCondo: 'Commodore-Anchorage at Jupiter Yacht Club Condominium (shared with 700)',
    association: { name: 'The Commodore/Anchorage at Jupiter Yacht Club Condominium Association, Inc.', documentNumber: 'N05000002271', filed: '2005-03-04' },
    nameSource: 'brokerage only',
    residentialUnits: 22,
    yearBuilt: 2005,
    floors: 6,
    livingSqft: { min: 2419, max: 2825, median: 2419 },
    pcnPrefix: '304341065000',
    centroid: [-80.0784, 26.928208],
    footprint: [
      [-80.078415, 26.928444], [-80.078344, 26.928352], [-80.078385, 26.928326], [-80.078342, 26.928271], [-80.078291, 26.928303],
      [-80.078199, 26.928184], [-80.07825, 26.928152], [-80.078236, 26.928134], [-80.078164, 26.928178], [-80.078114, 26.928114],
      [-80.07837, 26.927955], [-80.078534, 26.928166], [-80.078421, 26.928236], [-80.07845, 26.928273], [-80.078572, 26.928196],
      [-80.078679, 26.928334], [-80.078495, 26.928449], [-80.078466, 26.928412], [-80.078415, 26.928444],
    ],
    floodZone: 'AE, base flood elevation 6 ft NAVD88',
    milestone30: 'December 31, 2035',
    milestone25: 'December 31, 2030',
    websiteRule: 'Applies (56 units in the shared condominium)',
    notes: [
      'Shares one association with the 700 building next door. Unit numbers here end in 07 to 10.',
      'Brokerage copy gives 33 homes here; the roll shows 22.',
    ],
    photos: [],
  },
  {
    slug: 'the-anchorage',
    name: 'The Anchorage',
    address: '700 S US Highway 1, Jupiter, FL 33477',
    recordedCondo: 'Commodore-Anchorage at Jupiter Yacht Club Condominium (shared with 600)',
    association: { name: 'The Commodore/Anchorage at Jupiter Yacht Club Condominium Association, Inc.', documentNumber: 'N05000002271', filed: '2005-03-04' },
    nameSource: 'brokerage only',
    residentialUnits: 34,
    yearBuilt: 2005,
    floors: 6,
    livingSqft: { min: 2259, max: 3135, median: 2638 },
    pcnPrefix: '304341065000',
    centroid: [-80.078314, 26.927415],
    footprint: [
      [-80.078014, 26.9278], [-80.07805, 26.927693], [-80.07811, 26.92771], [-80.078117, 26.927688], [-80.078057, 26.927672],
      [-80.078076, 26.927619], [-80.078016, 26.927602], [-80.077998, 26.927656], [-80.077974, 26.927649], [-80.078003, 26.927564],
      [-80.078146, 26.927603], [-80.078168, 26.927539], [-80.078084, 26.927516], [-80.07819, 26.927206], [-80.078166, 26.9272],
      [-80.078224, 26.927029], [-80.078641, 26.927143], [-80.07854, 26.927442], [-80.078611, 26.927461], [-80.078582, 26.927547],
      [-80.078511, 26.927527], [-80.078518, 26.927506], [-80.078482, 26.927496], [-80.078453, 26.927582], [-80.078405, 26.927569],
      [-80.078376, 26.927654], [-80.078305, 26.927635], [-80.078228, 26.927859], [-80.078014, 26.9278],
    ],
    floodZone: 'AE, base flood elevation 6 ft NAVD88',
    milestone30: 'December 31, 2035',
    milestone25: 'December 31, 2030',
    websiteRule: 'Applies (56 units in the shared condominium)',
    notes: [
      'The southern end of the community, with six homes a floor on floors one to five and four on the sixth.',
      'One condominium and one association with the 600 building.',
    ],
    photos: [],
  },
]

/** The marina condominium: slips only, no residences. */
export const JYC_MARINA = {
  name: 'Jupiter Yacht Club Marina',
  address: '348 S US Highway 1, Jupiter, FL 33477',
  recordedCondo: 'Jupiter Yacht Club Marina Condominium',
  association: { name: 'Jupiter Yacht Club Marina Condominium Association, Inc.', documentNumber: 'N02000008898', filed: '2002-11-18' },
  slips: 79,
  yearBuilt: 2002,
  photos: [
    ph('marina', '218', 'A brick dock walkway between sportfishing boats with towers and outboard engines at the Jupiter Yacht Club marina at dusk', 'Sportfishing boats on the marina’s finger piers.'),
    ph('marina', '219', 'A sportfishing boat with a tuna tower at a floating finger pier, more boats and palms beyond', 'Slips on the southwest side of the marina.'),
    ph('marina', '213', 'A sportfishing boat with a tower in its slip beside a brick walkway, low Mediterranean-style buildings and palms behind at dusk', 'The marina basin at dusk, looking north.'),
    ph('marina', '216', 'The bow rail of a yacht in the foreground, the marina basin and low buildings with lit windows at dusk', 'Evening on the basin, looking north.'),
    ph('marina', '220', 'A finger pier leading out to a row of boats at their slips with the sunset over the Intracoastal Waterway', 'Sunset over the Intracoastal from the marina’s west docks.'),
    ph('marina', '222', 'A motor yacht at a dock on still water with the far shore of the Intracoastal Waterway at dusk', 'The Intracoastal at dusk from the marina.'),
    ph('marina', '224', 'A gazebo on the shore at right and docks on the Intracoastal Waterway at dusk', 'A waterfront gazebo and docks at the south end of the marina.'),
  ] as GuidePhoto[],
}

/** Master property owners' association: roads, common areas and the submerged land. */
export const JYC_MASTER = {
  name: 'Jupiter Yacht Club Master Property Owners’ Association, Inc.',
  documentNumber: 'N98000002718',
  filed: '1998-05-13',
}

export const JYC_TOTALS = {
  homes: JYC_BUILDINGS.reduce((n, b) => n + b.residentialUnits, 0),
  buildings: JYC_BUILDINGS.length,
  slips: JYC_MARINA.slips,
}
