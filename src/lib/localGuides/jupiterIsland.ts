// The Town of Jupiter Island, Martin County. Not the Town of Jupiter (Palm Beach
// County), not Jupiter Inlet Colony and not mainland Hobe Sound. Facts checked
// 2026-12-12; the record of every source is docs/batch-3/jupiter-island-research.md.
//
// LISTING SCOPE (verified 2026-12-12): the MLS files Town homes under the mailing
// city "Jupiter Island" or "Hobe Sound" (ZIP 33455) and under a long list of plat
// names. The scope asks for every listing whose city is Jupiter Island, plus the
// Town's plat names in Hobe Sound, and hides any row whose map position is outside
// the Town line (Martin County municipal boundary, buffered about 35 m for MLS
// pins). 19 active and 49 sold rows came back, every one inside the line. A ZIP
// 33455 sweep of all 159 active listings found the same 19 inside the Town and
// nothing the scope missed; the mainland rows it hides are Papaya Village and Old
// Hobe Sound. No condominium exists inside the Town; the Beach Road condominiums
// south of the county line are in Tequesta or unincorporated Palm Beach County.

import type { AbacoaScope, ScopeLocation } from '../abacoaScopes.ts'
import { guideSearchUrl } from './search.ts'
import type { LngLat, LocalGuide } from './types.ts'

const PLATS = [
  'Jupiter Island', 'Island Beach', 'Bon Air Beach', 'Blowing Rocks', 'Isle Ridge', 'Seven Oaks Island', 'Parrish',
  'Palm Trail Subdivision', 'North Beach Estates', 'Island Way', 'Linda Vista', 'Bassett Creek North', 'South Club Estates',
  'Bridge Road Blocks', 'Jupiter Island Ocean Estates',
]

export const JUPITER_ISLAND_LOCATIONS: ScopeLocation[] = [
  // The Town itself as a mailing city: every row the MLS files under it.
  { city: 'Jupiter Island', state: 'FL' },
  { community: 'Jupiter Island', city: 'Hobe Sound', state: 'FL' },
  ...PLATS.map((subdivision) => ({ subdivision, city: 'Hobe Sound', state: 'FL' })),
]

/** Town of Jupiter Island main polygon (Martin County), buffered about 35 m and simplified; lagoon islets left out. */
export const JUPITER_ISLAND_WITHIN: LngLat[] = [[-80.13609, 27.09158], [-80.13695, 27.09405], [-80.137, 27.09806], [-80.1376, 27.1003], [-80.13734, 27.1005], [-80.13291, 27.10106], [-80.1323, 27.10009], [-80.13148, 27.09941], [-80.13153, 27.09893], [-80.12895, 27.09413], [-80.12499, 27.08781], [-80.12361, 27.08603], [-80.12053, 27.08013], [-80.11778, 27.07545], [-80.11671, 27.07261], [-80.11596, 27.07154], [-80.11536, 27.06854], [-80.1139, 27.06429], [-80.11141, 27.06028], [-80.10855, 27.05431], [-80.10703, 27.05094], [-80.10332, 27.04132], [-80.09999, 27.0348], [-80.09733, 27.02879], [-80.09616, 27.02578], [-80.09479, 27.02089], [-80.09298, 27.01604], [-80.08998, 27.00597], [-80.08836, 26.99793], [-80.08803, 26.99378], [-80.08768, 26.99242], [-80.08072, 26.97559], [-80.08015, 26.9716], [-80.07973, 26.97033], [-80.07993, 26.96998], [-80.08253, 26.97012], [-80.08212, 26.97213], [-80.08316, 26.97375], [-80.08333, 26.97463], [-80.08474, 26.97794], [-80.0854, 26.97895], [-80.08545, 26.97973], [-80.08803, 26.98368], [-80.08905, 26.98476], [-80.08931, 26.98609], [-80.08995, 26.98747], [-80.09056, 26.98816], [-80.09073, 26.98889], [-80.09028, 26.9895], [-80.09024, 26.99013], [-80.0907, 26.99103], [-80.09108, 26.99282], [-80.09115, 26.99561], [-80.09197, 26.99663], [-80.0919, 26.99724], [-80.09247, 26.9981], [-80.09199, 27.00009], [-80.09343, 27.00402], [-80.09433, 27.00844], [-80.0952, 27.00991], [-80.09575, 27.01029], [-80.09623, 27.01007], [-80.09664, 27.01034], [-80.09622, 27.01133], [-80.09661, 27.0124], [-80.09778, 27.0142], [-80.09824, 27.01677], [-80.09953, 27.01849], [-80.09963, 27.01983], [-80.10038, 27.02113], [-80.1008, 27.0214], [-80.10063, 27.02201], [-80.10079, 27.02292], [-80.10164, 27.02438], [-80.10181, 27.0255], [-80.10218, 27.02609], [-80.10219, 27.02679], [-80.10296, 27.02767], [-80.1029, 27.02845], [-80.10329, 27.02964], [-80.10377, 27.03029], [-80.10514, 27.03394], [-80.10588, 27.03443], [-80.10622, 27.03529], [-80.10715, 27.03623], [-80.10657, 27.03742], [-80.10697, 27.0394], [-80.1079, 27.04101], [-80.10849, 27.04283], [-80.10929, 27.04315], [-80.1091, 27.04455], [-80.10925, 27.04492], [-80.11013, 27.04642], [-80.11169, 27.04756], [-80.11162, 27.04803], [-80.11083, 27.04826], [-80.11188, 27.04989], [-80.11187, 27.05035], [-80.11437, 27.05112], [-80.11643, 27.05083], [-80.11715, 27.05228], [-80.11801, 27.05318], [-80.11802, 27.05619], [-80.11765, 27.05703], [-80.11708, 27.05708], [-80.11721, 27.05741], [-80.11824, 27.05775], [-80.11857, 27.05876], [-80.11751, 27.0607], [-80.11755, 27.06118], [-80.11909, 27.06207], [-80.11949, 27.06285], [-80.12066, 27.06181], [-80.12128, 27.0618], [-80.12175, 27.06373], [-80.12421, 27.06848], [-80.12413, 27.07072], [-80.12465, 27.07112], [-80.125, 27.07094], [-80.12553, 27.07112], [-80.12626, 27.07261], [-80.12598, 27.07314], [-80.12501, 27.07342], [-80.12353, 27.07435], [-80.12371, 27.07497], [-80.1242, 27.07501], [-80.12616, 27.07432], [-80.12677, 27.07433], [-80.12722, 27.07464], [-80.12808, 27.07749], [-80.12739, 27.07906], [-80.12745, 27.07955], [-80.12783, 27.07994], [-80.12883, 27.07996], [-80.12927, 27.08027], [-80.1296, 27.08177], [-80.13063, 27.08415], [-80.13061, 27.08488], [-80.13173, 27.08545], [-80.13525, 27.08903], [-80.13632, 27.09069], [-80.13638, 27.09127], [-80.13609, 27.09158]]

/** The same line simplified to 57 points for the map (within about 70 m). */
export const JUPITER_ISLAND_BOUNDARY: LngLat[] = [[-80.11821, 27.05838], [-80.11674, 27.05712], [-80.11773, 27.05335], [-80.1163, 27.05113], [-80.11162, 27.05061], [-80.10972, 27.04686], [-80.11057, 27.04803], [-80.1114, 27.0477], [-80.10888, 27.04503], [-80.10898, 27.04327], [-80.10664, 27.03946], [-80.10684, 27.03635], [-80.10296, 27.02974], [-80.09589, 27.01139], [-80.09633, 27.01048], [-80.094, 27.00855], [-80.09082, 26.99568], [-80.09025, 26.98827], [-80.08514, 26.97985], [-80.0818, 26.97221], [-80.08225, 26.9703], [-80.08005, 26.97028], [-80.08108, 26.97562], [-80.08799, 26.99232], [-80.0903, 27.00588], [-80.09666, 27.02621], [-80.11419, 27.06414], [-80.11627, 27.07143], [-80.13178, 27.09926], [-80.13302, 27.10075], [-80.1373, 27.10018], [-80.13592, 27.09197], [-80.13303, 27.09165], [-80.13198, 27.08915], [-80.13583, 27.0913], [-80.13583, 27.09043], [-80.13036, 27.08511], [-80.12943, 27.08206], [-80.1261, 27.08294], [-80.12927, 27.0817], [-80.12895, 27.08039], [-80.12707, 27.0795], [-80.12776, 27.07762], [-80.12695, 27.07484], [-80.12385, 27.07537], [-80.12278, 27.07393], [-80.12044, 27.07371], [-80.12019, 27.07234], [-80.12344, 27.07402], [-80.12594, 27.07267], [-80.12379, 27.07087], [-80.12389, 27.06859], [-80.12102, 27.062], [-80.11967, 27.06318], [-80.11765, 27.0622], [-80.11712, 27.06081], [-80.11821, 27.05838]]

export const JUPITER_ISLAND_SCOPE: AbacoaScope = {
  slug: 'jupiter-island',
  name: 'Jupiter Island',
  kind: 'town',
  status: 'verified',
  cities: ['JUPITER ISLAND', 'HOBE SOUND'],
  area: 'Jupiter Island',
  locations: JUPITER_ISLAND_LOCATIONS,
  within: JUPITER_ISLAND_WITHIN,
  evidence: [
    '2026-12-12: 19 active and 49 sold rows returned, every one inside the Town line.',
    '2026-12-12: a ZIP 33455 sweep (159 active rows) found the same 19 inside the Town and none the scope missed. Mainland rows (Papaya Village, Old Hobe Sound) fall outside the line and are hidden.',
    'Plat names cover homes the MLS files under Hobe Sound with no community, such as Parrish, Palm Trail Subdivision and Bon Air Beach.',
    'No condominium parcels exist inside the Town (Martin County parcels and the state roll). The 19000-block Beach Road condominiums are in unincorporated Palm Beach County.',
  ],
}

const CREDIT = 'John Oliver, DO Homes Group'

export const JUPITER_ISLAND: LocalGuide = {
  slug: 'jupiter-island',
  name: 'Jupiter Island',
  citySlug: 'hobe-sound',
  cityName: 'Hobe Sound',
  breadcrumbParent: null,
  locality: 'Jupiter Island',
  postalCode: '33455',
  eyebrow: 'Town of Jupiter Island · Martin County',
  h1: 'Jupiter Island Homes for Sale',
  intro:
    'The Town of Jupiter Island is a Martin County town of about 500 single-family homes on a barrier island between the Atlantic and the Intracoastal, from the Palm Beach County line north toward St. Lucie Inlet. It is a separate town from Jupiter, Jupiter Inlet Colony and mainland Hobe Sound, with its own building department and its own beach district.',
  meta: {
    title: 'Jupiter Island Homes for Sale | Town of Jupiter Island, FL',
    description:
      'Jupiter Island homes for sale: live listings and sales inside the Town line, oceanfront and Intracoastal lots, flood zones, coastal rules, the town map and history.',
  },
  dateModified: '2026-12-12',
  reviewedLabel: 'December 2026',
  inquiryTypes: ['private-showing', 'boat-fit', 'membership-check'],
  hero: {
    src: '/images/jupiter-island/jupiter-island-2018-180.webp',
    width: 2048,
    height: 1536,
    alt: 'Homes, lawns and docks among coconut palms on the Intracoastal shore of Jupiter Island, seen from the water',
    caption: 'The Intracoastal shore of Jupiter Island from the water, June 2018.',
    credit: CREDIT,
  },
  quickFacts: [
    { label: 'Homes', value: 'About 500 single-family; no condominiums' },
    { label: 'County', value: 'Martin County (Town of Jupiter Island)' },
    { label: 'Land area', value: 'About 2.7 square miles' },
    { label: 'Population', value: '804 (2020 Census)' },
  ],
  listings: {
    scope: JUPITER_ISLAND_SCOPE,
    noun: 'homes',
    areaNote:
      'Listings inside the Town of Jupiter Island only, checked against the Town line. Mainland Hobe Sound, Jupiter Inlet Colony and the Beach Road condominiums south of the county line are left out, even if a listing uses the Jupiter Island name.',
    intro: 'Homes listed inside the Town of Jupiter Island, newest first. There is no minimum price on this search.',
  },
  sold: {
    id: 'jupiter-island',
    name: 'Jupiter Island',
    locations: JUPITER_ISLAND_LOCATIONS,
    propertyTypes: [],
    within: JUPITER_ISLAND_WITHIN,
    pages: 2,
    fullSearchUrl: guideSearchUrl('Jupiter Island', JUPITER_ISLAND_LOCATIONS, { sold: true }),
  },
  soldNoun: 'homes',
  soldNote: 'Ocean-to-river estates, oceanfront, Intracoastal-front and interior lots sell in very different ranges. Compare like with like.',
  sections: [
    {
      id: 'which',
      nav: 'Which Jupiter',
      eyebrow: 'Start here',
      title: 'Jupiter Island is its own town',
      paragraphs: [
        'Three things share the name. The barrier island runs from Jupiter Inlet north to St. Lucie Inlet. The Town of Jupiter Island covers only the middle of it, in Martin County, from the county line north for about nine miles. And the Town of Jupiter is a different town in Palm Beach County, on the mainland across the inlet.',
      ],
      table: {
        label: 'Places that share the Jupiter Island name',
        head: ['Place', 'County', 'Relation to the Town'],
        rows: [
          ['Town of Jupiter Island', 'Martin', 'This page: the island from the county line north to about the middle of the refuge beach'],
          ['Jupiter Inlet Colony', 'Palm Beach', 'Separate town at the island’s south tip, on Jupiter Inlet'],
          ['Tequesta and unincorporated Palm Beach County, Beach Road', 'Palm Beach', 'South of the county line; includes the Beach Road condominium towers'],
          ['Hobe Sound', 'Martin', 'Unincorporated mainland community; shares the 33455 mailing address'],
          ['Town of Jupiter', 'Palm Beach', 'Separate town on the mainland; none of it is on the island'],
          ['North end of the island', 'Martin', 'Unincorporated Martin County and state land toward St. Lucie Inlet'],
        ],
        note: 'Most Town homes have a Hobe Sound 33455 mailing address. A listing that says “Jupiter Island” may be outside the Town, so check the county property record.',
      },
      links: [{ label: 'Jupiter Inlet Colony homes', href: '/communities/jupiter-inlet-colony' }],
    },
    {
      id: 'homes',
      nav: 'Homes',
      eyebrow: 'What is here',
      title: 'Oceanfront, Intracoastal and ocean-to-river lots',
      paragraphs: [
        'The Town has 513 single-family homes and 51 vacant homesites, and no condominiums. Much of the other land is conservation land, the club, Town property and the federal refuge.',
      ],
      table: {
        label: 'Single-family homes and lots in the Town by water frontage',
        head: ['Frontage', 'Homes', 'Vacant lots'],
        rows: [
          ['Atlantic only', '147', '15'],
          ['Intracoastal (Indian River Lagoon) only', '115', '11'],
          ['Both: ocean to river', '33', '2'],
          ['Interior, no frontage', '218', '23'],
        ],
        note: 'Our December 2026 count from Martin County maps; a lot within about 10 m of the water counts as frontage. Confirm frontage on the survey. Waterfront is not the same as a right to build a dock.',
      },
      points: [
        { title: 'Neighborhood names', text: 'The largest sections are Island Beach, Bon Air Beach, Jupiter Island, Blowing Rocks, Isle Ridge and Seven Oaks Island. Listings use these names or simply “Jupiter Island.”' },
        { title: 'Two stories', text: 'Every residential district limits homes to two stories, and floor area is capped as a share of the lot. Confirm the current numbers with the Town Building Department before you plan a rebuild.' },
      ],
      photos: [
        { src: '/images/jupiter-island/jupiter-island-2018-181.webp', width: 2048, height: 1536, alt: 'A sportfishing boat at a long private dock below a two-story house in coconut palms on the Intracoastal', caption: 'A private dock on the Intracoastal side of the island, June 2018.', credit: CREDIT },
        { src: '/images/jupiter-island/jupiter-island-2018-182.webp', width: 2048, height: 1536, alt: 'Mediterranean-style houses with a seawall and docks across calm Intracoastal water, palms behind', caption: 'Seawalled Intracoastal lots near the south end of the Town, June 2018.', credit: CREDIT },
      ],
      inquiry: { type: 'private-showing', label: 'Request a Private Showing' },
    },
    {
      id: 'coast',
      nav: 'Due diligence',
      eyebrow: 'Before you buy on the water',
      title: 'Coastal rules, flood zones and the beach district',
      points: [
        { title: 'Flood zones', text: 'Of 564 residential lots, 415 are mostly in zone X by area, 90 mostly in VE (base flood 7 to 10 ft) and 34 mostly in AE (4 to 5 ft). 219 lots have some VE. Ocean lots split about evenly between VE and X, and most Intracoastal lots are mapped X. The zone depends on where the house sits, so get its elevation certificate.' },
        { title: 'Coastal construction line', text: 'Oceanfront work seaward of Martin County’s Coastal Construction Control Line needs a state permit from the Florida Department of Environmental Protection on top of the Town’s.' },
        { title: 'Beach district tax', text: 'The Jupiter Island Beach Protection District, created in 1982, covers the whole Town and pays for beach work with its own property tax: 0.9593 mills for 2025-26, out of a 10-mill cap. Every Town property pays it.' },
        { title: 'Docks and mangroves', text: 'A dock needs Town, state and federal approvals, and mangrove trimming needs a Town application. Ask the Town Building Department what an existing dock’s permits cover before you count on it.' },
        { title: 'Sea turtle lighting', text: 'Exterior lighting must meet the Town’s sea turtle rules, with limits by lot size, and docks have their own lighting ordinance.' },
        { title: 'Insurance', text: 'Price wind and flood coverage on the specific house before you write an offer. Elevation, roof age and construction move premiums more than the address.' },
      ],
      links: [
        { label: 'Sun & Shade: check light on a Jupiter Island lot', href: '/sun-shade?address=Jupiter+Island%2C+FL&lat=27.0250&lng=-80.1000' },
        { label: 'Town of Jupiter Island Building Department', href: 'https://townofjupiterisland.com/160/Building-Department' },
        { label: 'Florida DEP: Coastal Construction Control Line permits', href: 'https://floridadep.gov/water/coastal-construction-control-line/content/apply-coastal-construction-control-line-cccl' },
      ],
    },
    {
      id: 'boating',
      nav: 'Bridges',
      eyebrow: 'Getting on and off the island',
      title: 'Bridge Road and the Intracoastal',
      points: [
        { title: 'Bridge Road', text: 'The road link to mainland Hobe Sound at the north end of the Town is a drawbridge at Intracoastal mile 995.9, with 21 ft of clearance when closed (NOAA Coast Pilot). The south end connects by Beach Road into Palm Beach County.' },
        { title: 'Inlets', text: 'St. Lucie Inlet is about 8 miles north of Bridge Road by the waterway and Jupiter Inlet about 8 miles south. NOAA calls both dangerous and particularly hazardous to small boats not built for open water.' },
        { title: 'Depth', text: 'The federal channel is maintained to 10 ft, but that is not the depth at any dock. Ask for a depth survey at the lot.' },
        { title: 'Manatee zone', text: 'A regulated speed zone covers Indian River waters outside the channel from St. Lucie Inlet to Jupiter Inlet.' },
      ],
      inquiry: { type: 'boat-fit', label: 'Find a Waterfront Home That Fits Your Boat' },
    },
    {
      id: 'places',
      nav: 'Public places',
      eyebrow: 'Inside the Town line',
      title: 'Beaches and preserves',
      points: [
        { title: 'Blowing Rocks Preserve', text: 'The Nature Conservancy’s preserve on Beach Road is inside the Town. Street parking near it is not allowed and drones are banned.' },
        { title: 'Hobe Sound Beach', text: 'The Martin County public beach at the east end of Bridge Road is inside the Town. The Reed family gave the land to the county in 1945.' },
        { title: 'Hobe Sound National Wildlife Refuge', text: 'The refuge’s beach tract straddles the Town’s north line: roughly half inside the Town, half in unincorporated Martin County. Its mainland tract and headquarters are outside the Town.' },
        { title: 'Public safety', text: 'The Town’s Department of Public Safety combines police, fire rescue and EMS, with officers certified in all three, around the clock inside Town limits.' },
      ],
      photos: [
        { src: '/images/hobe-sound/hobe-sound-blowing-rocks-003.jpg', width: 1400, height: 1050, alt: 'An undercut limestone ledge reaching into the Atlantic at Blowing Rocks Preserve under a blue sky', caption: 'Limestone at Blowing Rocks Preserve, inside the Town line.', credit: CREDIT },
        { src: '/images/hobe-sound/local-blowing-rocks-overhang.jpg', width: 1400, height: 1050, alt: 'An eroded limestone overhang above the sand at Blowing Rocks Preserve', caption: 'The eroded rock shelf that gives Blowing Rocks its name.', credit: CREDIT },
      ],
    },
    {
      id: 'club',
      nav: 'Club',
      eyebrow: 'Membership',
      title: 'The Jupiter Island Club is separate from the house',
      paragraphs: [
        'The Jupiter Island Club, at One Estrada Road inside the Town, is a private club. It does not publish how to join, and buying a home does not make you a member. If membership matters to you, raise it before you write an offer.',
      ],
      inquiry: { type: 'membership-check', label: 'Ask About Club Membership' },
    },
    {
      id: 'history',
      nav: 'History',
      eyebrow: 'Background',
      title: 'From the Gomez Grant to the Town',
      paragraphs: [
        'The Town’s own history traces the island to a Spanish land grant of 1815 and a string of owners after it: a pineapple venture in the 1890s, the Hobe Sound Company, and in the 1920s the planned Olympia Beach and Bon Air Beach subdivisions, names you still see today. In 1933 a group that included Joseph V. Reed bought the property; from 1934 the Reed family owned it outright until 1996.',
        'Conservation came in the late 1960s and 1970s. The Nature Conservancy dates Blowing Rocks Preserve to 1969, the Town’s history to 1968. The U.S. Fish and Wildlife Service says the Reed family conveyed refuge land in 1969; the Town’s history records 500 acres at the north end going to the Department of the Interior in 1976.',
      ],
      table: {
        label: 'Jupiter Island timeline',
        head: ['Year', 'Event', 'Source'],
        rows: [
          ['1815', 'Gomez Grant covers the island', 'Town of Jupiter Island history'],
          ['1911', 'First bridge at the north end', 'Town of Jupiter Island history'],
          ['1922', 'Nine-hole golf course built', 'Town of Jupiter Island history'],
          ['1933–1934', 'Hobe Sound Company bought by a group including Joseph V. Reed; the Reeds become sole owners', 'Town of Jupiter Island history'],
          ['1944', 'The Island Club and the Jupiter Island Residents Committee founded', 'Town of Jupiter Island history'],
          ['1953', 'Town incorporated', 'Town of Jupiter Island'],
          ['1957', 'Second nine holes completed', 'Town of Jupiter Island history'],
          ['1982', 'Beach Protection District created by the Legislature', 'Town of Jupiter Island'],
          ['Mid-1980s', 'Current Bridge Road bridge replaces the old one', 'Town of Jupiter Island history'],
        ],
        note: 'The National Register of Historic Places lists a private Spanish Colonial Revival house of about 1927 on South Beach Road. Its nomination records the architect as unknown.',
      },
    },
    {
      id: 'map',
      nav: 'Map',
      eyebrow: 'Town line',
      title: 'Where the Town begins and ends',
      paragraphs: [
        'The Town line follows the Palm Beach County line at the south and stops partway along the refuge beach at the north. Small lagoon islands in the Town are left off this map.',
      ],
      map: true,
    },
  ],
  sell: {
    title: 'Selling a home on Jupiter Island',
    paragraphs: ['Buyers here compare frontage, elevation and what the Town will let them build. Have those answers ready.'],
    points: [
      { title: 'Survey and elevation', text: 'A current survey with the Coastal Construction Control Line and an elevation certificate answer the first two questions every buyer asks.' },
      { title: 'Permits', text: 'Gather the permits for the house, seawall and dock, so a buyer’s team can see what is approved.' },
      { title: 'Lot comparisons', text: 'Sales on the same frontage are the only fair comparison: ocean-to-river, oceanfront, Intracoastal and interior lots each trade in their own range.' },
      { title: 'Privacy', text: 'Many sellers here prefer limited marketing. We can show the home privately to qualified buyers before, or instead of, a public listing.' },
    ],
  },
  related: [
    { label: 'Hobe Sound homes', href: '/communities/hobe-sound' },
    { label: 'Jupiter Inlet Colony homes', href: '/communities/jupiter-inlet-colony' },
    { label: 'Martin County market report', href: '/martin-county-market-report' },
  ],
  reading: [],
  faqs: [
    { q: 'Is Jupiter Island part of Jupiter?', a: 'No. The Town of Jupiter Island is its own municipality in Martin County. The Town of Jupiter is in Palm Beach County, on the mainland.' },
    { q: 'Are there condos on Jupiter Island?', a: 'Not inside the Town. The condominium towers on Beach Road just south of the county line are in Tequesta or unincorporated Palm Beach County.' },
    { q: 'What is the mailing address?', a: 'Most homes in the Town use Hobe Sound, FL 33455. Some listings say “Jupiter Island” as the city.' },
    { q: 'Does buying a home include Jupiter Island Club membership?', a: 'No. The club is private and membership is separate from the house.' },
    { q: 'Are Blowing Rocks and Hobe Sound Beach in the Town?', a: 'Yes, both are inside the Town line. The national wildlife refuge’s beach tract is split by the Town’s north line.' },
    { q: 'Which schools serve Jupiter Island?', a: 'The Town is in the Martin County School District. Check any address with the district’s attendance boundary tool.' },
  ],
  sources: [
    { label: 'Town of Jupiter Island: History', url: 'https://townofjupiterisland.com/184/History' },
    { label: 'Town of Jupiter Island: Beach Protection (incorporation 1953)', url: 'https://townofjupiterisland.com/159/Beach-Protection' },
    { label: 'Town of Jupiter Island: Beach Protection District details and financials', url: 'https://townofjupiterisland.com/191/District-Details-Charter-Financials' },
    { label: 'Town of Jupiter Island: Building Department', url: 'https://townofjupiterisland.com/160/Building-Department' },
    { label: 'Town of Jupiter Island: Public Safety', url: 'https://townofjupiterisland.com/162/Public-Safety' },
    { label: 'Town of Jupiter Island: Ordinances', url: 'https://townofjupiterisland.com/254/Ordinances' },
    { label: 'Martin County GIS: municipal boundaries and parcels', url: 'https://geoweb.martin.fl.us/arcgis/rest/services/Administrative_Areas/Administrative_Areas/MapServer/0' },
    { label: 'University of Florida BEBR: Florida Estimates of Population 2025', url: 'https://www.bebr.ufl.edu/wp-content/uploads/2025/12/estimates_2025.pdf' },
    { label: 'NOAA Coast Pilot 4, chapter 12 (December 2026)', url: 'https://nauticalcharts.noaa.gov/publications/coast-pilot/files/cp4/CPB4_C12_WEB.pdf' },
    { label: 'NOAA Coast Pilot 4, chapter 10 (inlets)', url: 'https://nauticalcharts.noaa.gov/publications/coast-pilot/files/cp4/CPB4_C10_WEB.pdf' },
    { label: 'The Nature Conservancy: Blowing Rocks Preserve', url: 'https://www.nature.org/en-us/get-involved/how-to-help/places-we-protect/blowing-rocks-preserve/' },
    { label: 'U.S. Fish and Wildlife Service: Nathaniel P. Reed Hobe Sound National Wildlife Refuge', url: 'https://www.fws.gov/locations/nathaniel-p-reed-hobe-sound-national-wildlife-refuge/about-us' },
    { label: 'National Park Service: National Register nomination, NRIS 01001246', url: 'https://npgallery.nps.gov/AssetDetail/NRIS/01001246' },
    { label: 'FEMA National Flood Hazard Layer, Martin County panels (effective February 19, 2020)', url: 'https://msc.fema.gov/portal/home' },
  ],
  disclaimer:
    'DO Homes Group is not affiliated with the Town of Jupiter Island or the Jupiter Island Club. Parcel, frontage and flood counts are our own analysis of Martin County and FEMA data, December 2026, and are not a survey. Confirm zoning, permits, flood zone, taxes and club terms with the Town, the county and the club before you sign.',
  map: {
    description: 'Map of the Town of Jupiter Island boundary on the barrier island between the Atlantic Ocean and the Indian River Lagoon, from the Palm Beach County line north toward the Hobe Sound National Wildlife Refuge',
    caption: 'Town of Jupiter Island line, Martin County GIS, simplified for display (within about 70 m). Not for deciding whether a specific address is inside.',
    attribution: 'Martin County GIS municipal boundaries; Martin County parcel records',
    boundary: [JUPITER_ISLAND_BOUNDARY],
    points: [
      { label: 'Town Hall', detail: '2 Bridge Road', position: [-80.11625, 27.06495], showLabel: true },
      { label: 'Hobe Sound Beach', detail: 'Martin County public beach', position: [-80.11559, 27.06615] },
      { label: 'Blowing Rocks Preserve', detail: 'The Nature Conservancy', position: [-80.08487, 26.981], showLabel: true },
    ],
  },
}
