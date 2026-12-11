// Alton, Palm Beach Gardens: the facts and copy behind /communities/alton.
// Rendering lives in components/AltonLanding.tsx; listing scopes in lib/altonScope;
// map geometry in lib/altonMap (county data, scripts/build-alton-map-data.py).
//
// EDITORIAL STANDARD (see memory: evergreen community pages): public text reads
// as a local guide, not a research file. No market counts or prices are stored
// here. The research behind each statement is kept in
// docs/alton-research-2026-12-11.md and docs/alton-sources.md, not on the page.
//
// WHAT IS DELIBERATELY NOT HERE (nothing found that could be stated as fact):
// acreage and unit counts (sources conflict), named housing collections, a
// current HOA dollar figure, CDD status, rental and pet rules, school zoning,
// gate status, the Club at Alton's own web address and street-level amenity
// list, and any walking-time claim. Add them only with a primary source.

export const SLUG = 'alton'
export const NAME = 'Alton'
export const PATH = `/communities/${SLUG}`
export const DATE_MODIFIED = '2026-12-11'

export const META = {
  title: 'Alton Palm Beach Gardens Homes for Sale | Townhomes & Club',
  description:
    'Alton Palm Beach Gardens homes and townhomes: map, The Club at Alton, Town Center, HOA and ownership questions, live listings and recent sales.',
} as const

/** Original photography by John Oliver; see docs/alton-photo-slots.md and public/images/alton/SOURCES.md. */
export interface AltonPhoto {
  src: string
  alt: string
  caption: string
  width: number
  height: number
  /** Where the page uses it. */
  /** Sub-gallery for slot 'model'. */
  gallery?: 'outdoor' | 'living' | 'upstairs'
  slot: 'hero' | 'model' | 'overview' | 'streets' | 'homes' | 'townhomes' | 'club' | 'pool' | 'town-center' | 'parks' | 'aerial'
}
export const PHOTO_CREDIT = 'Photo: John Oliver'
export const PHOTOS: AltonPhoto[] = [
  { src: '/images/alton/alton-model-backyard-pool-spa-deck.webp', alt: 'Backyard pool with raised tile spa, wood sun deck and sectional seating, bordered by pines and a black aluminum fence in a furnished Alton model home', caption: 'Pool, raised spa and wood sun deck.', width: 1600, height: 1200, gallery: 'outdoor', slot: 'model' },
  { src: '/images/alton/alton-model-covered-patio-pool-spa.webp', alt: 'Covered patio with outdoor kitchen grill, dining table and lounge seating beside a pool with spa in a furnished Alton model home', caption: 'Covered patio, outdoor kitchen, pool and spa.', width: 1600, height: 1200, gallery: 'outdoor', slot: 'model' },
  { src: '/images/alton/alton-model-great-room-bay-dining.webp', alt: 'Great room with curved bay-window dining nook, linen sofa and shuttered windows overlooking pines in a furnished Alton model home', caption: 'Great room with a curved bay dining nook.', width: 1600, height: 1200, gallery: 'living', slot: 'model' },
  { src: '/images/alton/alton-model-family-room-fireplace.webp', alt: 'Family room with tiled linear fireplace wall, mounted television and white sectional sofas beside sliding glass doors in a furnished Alton model home', caption: 'Family room with tiled fireplace wall.', width: 1600, height: 1200, gallery: 'living', slot: 'model' },
  { src: '/images/alton/alton-model-game-room-bar.webp', alt: 'Game room with pool table, mounted televisions and a stone-topped bar with sink in a furnished Alton model home', caption: 'Game room with pool table and bar.', width: 1600, height: 1200, gallery: 'living', slot: 'model' },
  { src: '/images/alton/alton-club-lap-pool-cabanas.webp', alt: 'Lap pool with lane lines, lounge chairs, cabanas and palm trees under a partly cloudy sky at The Club at Alton', caption: 'Lap pool and cabanas, The Club at Alton.', width: 1600, height: 1200, slot: 'club' },
  { src: '/images/alton/alton-model-great-room-kitchen.webp', alt: 'Open great room and kitchen with stainless refrigerator, granite island and formal dining room beyond in a furnished Alton model home', caption: 'Great room, kitchen and dining beyond in a larger furnished model.', width: 1600, height: 1200, gallery: 'living', slot: 'model' },
  { src: '/images/alton/alton-model-media-room.webp', alt: 'Media room with coffered ceiling, built-in cabinetry, wall-mounted television and wet bar in a furnished Alton model home', caption: 'Media room with built-ins and wet bar.', width: 1600, height: 1200, gallery: 'living', slot: 'model' },
  { src: '/images/alton/alton-pool-deck-hero.webp', alt: 'Resort-style pool deck with rows of lounge chairs, cabanas and palm trees under a blue sky in Alton, Palm Beach Gardens', caption: 'Resort-style pool deck at The Club at Alton.', width: 1600, height: 1200, slot: 'hero' },
  { src: '/images/alton/alton-pool-deck-cabanas.webp', alt: 'Pool deck with lounge chairs, red umbrellas, white cabanas and palms beside a paver walkway at The Club at Alton', caption: 'Pool deck and cabanas, The Club at Alton.', width: 1600, height: 1200, slot: 'pool' },
  { src: '/images/alton/alton-model-backyard-pool-sun-shelf.webp', alt: 'Covered lanai and backyard pool with sun shelf, lounge chairs and umbrella backing onto pines in a furnished Alton model home', caption: 'Backyard pool with sun shelf in a furnished model.', width: 1600, height: 1200, gallery: 'outdoor', slot: 'model' },
  { src: '/images/alton/alton-model-backyard-pool-spa.webp', alt: 'Backyard pool and spa with paver deck and wicker lounge chairs behind a hedge and fence in a furnished Alton model home', caption: 'Backyard pool and spa in a furnished model.', width: 1600, height: 1200, gallery: 'outdoor', slot: 'model' },
  { src: '/images/alton/alton-model-patio-fireplace.webp', alt: 'Paver patio with outdoor fireplace and lounge seating beside a preserve of slash pines in a furnished Alton model home', caption: 'Patio with outdoor fireplace in a furnished model.', width: 1600, height: 1200, gallery: 'outdoor', slot: 'model' },
  { src: '/images/alton/alton-model-courtyard-pool-outdoor-kitchen.webp', alt: 'Covered patio with outdoor kitchen and seating beside a rectangular courtyard pool in a furnished Alton model home', caption: 'Covered patio, outdoor kitchen and courtyard pool in a furnished Alton model home.', width: 1600, height: 1200, gallery: 'outdoor', slot: 'model' },
  { src: '/images/alton/alton-model-courtyard-pool.webp', alt: 'Rectangular courtyard pool with stone pavers, hedges and a white stucco wall in a furnished Alton model home', caption: 'Courtyard pool with stone pavers in the same model.', width: 1600, height: 1200, gallery: 'outdoor', slot: 'model' },
  { src: '/images/alton/alton-model-great-room.webp', alt: 'Open great room with wood feature wall, sectional seating and sliding glass doors to the pool in a furnished Alton model home', caption: 'Great room opening to the pool courtyard.', width: 1600, height: 1200, gallery: 'living', slot: 'model' },
  { src: '/images/alton/alton-model-kitchen.webp', alt: 'Kitchen with white cabinets, island seating and pendant lights in a furnished Alton model home', caption: 'Kitchen and island seating.', width: 1600, height: 1200, gallery: 'living', slot: 'model' },
  { src: '/images/alton/alton-model-dining-room.webp', alt: 'Dining room with table for eight, chandelier and floor-to-ceiling windows in a furnished Alton model home', caption: 'Dining room.', width: 1600, height: 1200, gallery: 'living', slot: 'model' },
  { src: '/images/alton/alton-model-primary-bath-vanity.webp', alt: 'Primary bathroom with dual vessel sinks, framed mirrors and marble mosaic tile in a furnished Alton model home', caption: 'Primary bath vanity and soaking tub.', width: 1600, height: 1200, gallery: 'upstairs', slot: 'model' },
  { src: '/images/alton/alton-model-loft-game-room.webp', alt: 'Upstairs loft with white brick wall, sectional sofa and game table in a furnished Alton model home', caption: 'Upstairs loft.', width: 1600, height: 1200, gallery: 'upstairs', slot: 'model' },
  { src: '/images/alton/alton-model-great-room-pool-view.webp', alt: 'Living area with sliding glass doors looking out to a small courtyard pool in a furnished Alton model home', caption: 'Living area with a view to the pool.', width: 1600, height: 1200, gallery: 'outdoor', slot: 'model' },
  { src: '/images/alton/alton-028.webp', alt: 'Covered patio outdoor kitchen with a built-in grill, stainless hood, undercounter fridge and a stone-tile backsplash', caption: 'Outdoor kitchen on the covered patio of the model home', width: 1600, height: 1200, gallery: 'outdoor', slot: 'model' },
  { src: '/images/alton/alton-041.webp', alt: 'Wide kitchen with a large island, pendant lights and a dining nook visible beyond', caption: 'Kitchen with the dining nook behind it', width: 1600, height: 1200, gallery: 'living', slot: 'model' },
  { src: '/images/alton/alton-045.webp', alt: 'Bright kitchen with white cabinets, a granite-topped island and white barstools', caption: 'Island kitchen with seating', width: 1600, height: 1200, gallery: 'living', slot: 'model' },
  { src: '/images/alton/alton-068.webp', alt: 'Gray-cabinet kitchen with a large granite island, pot filler, double refrigerator and pendant lights', caption: 'Kitchen with a large island', width: 1600, height: 1200, gallery: 'living', slot: 'model' },
  { src: '/images/alton/alton-037.webp', alt: 'Round black dining table with white chairs and a chandelier, with a pool visible through the window', caption: 'Breakfast nook overlooking the pool', width: 1600, height: 1200, gallery: 'living', slot: 'model' },
  { src: '/images/alton/alton-065.webp', alt: 'Two-story foyer with an iron-railed staircase, paneled walls and a marble-inlay floor, with the living room beyond', caption: 'Foyer looking through to the living room', width: 1600, height: 1200, gallery: 'living', slot: 'model' },
  { src: '/images/alton/alton-026.webp', alt: 'Dark-cabinet kitchen with a granite island and a breakfast nook', caption: 'Kitchen with an adjoining nook', width: 1600, height: 1200, gallery: 'living', slot: 'model' },
  { src: '/images/alton/alton-050.webp', alt: 'Primary bath with a double vessel-sink vanity, granite top and a mother-of-pearl backsplash', caption: 'Primary bath double vanity', width: 1600, height: 1200, gallery: 'upstairs', slot: 'model' },
  { src: '/images/alton/alton-053.webp', alt: 'Primary bedroom with a tray ceiling, chandelier and sheer curtains over a large window', caption: 'Primary bedroom with a tray ceiling', width: 1600, height: 1200, gallery: 'upstairs', slot: 'model' },
  { src: '/images/alton/alton-073.webp', alt: 'Bedroom with blue-gray walls, a gold-toned chandelier and a bed with a wood sleigh headboard', caption: 'Primary bedroom', width: 1600, height: 1200, gallery: 'upstairs', slot: 'model' },
]
/** Furnished model-home gallery. Staging, pool and finishes are the builder's and are not standard on every home. */
export const MODEL_PHOTOS = PHOTOS.filter((p) => p.slot === 'model')
export const MODEL_GALLERIES: { id: NonNullable<AltonPhoto['gallery']>; title: string }[] = [
  { id: 'outdoor', title: 'Pools and outdoor living' },
  { id: 'living', title: 'Kitchen, dining and great room' },
  { id: 'upstairs', title: 'Bedrooms, baths and loft' },
]
export const MODEL_NOTE = 'A furnished Alton model home. Furniture, pool, outdoor kitchen and finishes shown are the builder\'s staging and upgrades, not standard on every home. Ask for the specifics of any home you are considering.'
export const photoFor = (slot: AltonPhoto['slot']) => PHOTOS.find((p) => p.slot === slot)
export const PHOTO_OG = '/images/alton/alton-og.jpg'

export const QUICK_FACTS: { label: string; value: string }[] = [
  { label: 'Where', value: 'Palm Beach Gardens, between Donald Ross Road and Hood Road, east of I-95' },
  { label: 'Homes', value: 'Single-family homes and three-story townhomes' },
  { label: 'Builder', value: 'Kolter Homes; homes date from about 2016' },
  { label: 'Resident club', value: 'The Club at Alton, on Alton Road, owned by the Alton Recreation Association' },
  { label: 'Shopping and dining', value: 'Alton Town Center, 5320 Donald Ross Road' },
  { label: 'Association', value: 'Alton Property Owners Association, Inc.' },
]

export const OVERVIEW: string[] = [
  'Alton is the newest large neighborhood in Palm Beach Gardens, built by Kolter Homes on the east side of I-95 between Donald Ross Road on the north and Hood Road on the south. Its main street, Alton Road, runs between those two roads and carries a marked bike lane. Homes line a connected grid of short streets named for scientists and writers, with Faraday Way, Machiavelli Way, Faulkner Terrace and Bernoulli Way among them.',
  'The plan puts everyday errands at the edge of the neighborhood instead of across a highway. Alton Town Center, with a Publix, restaurants and services, sits along Donald Ross Road at the north end, and The Club at Alton, the residents’ pool-and-fitness club, sits on Alton Road in the middle of the homes. It is an open-street neighborhood rather than a country club: there is no golf course, and the club is a neighborhood amenity.',
  'Kolter has completed its sales at Alton, so homes that come to market here are resales. That is useful to know: you are comparing individual homes that are roughly a decade old or newer, each with its own upgrades, lot position and pool, not a builder’s price sheet.',
]

export const DISTINCTIONS: { t: string; d: string }[] = [
  { t: 'Built as one plan', d: 'One builder, one set of streets and one association from the start, so the neighborhood reads consistently and the rules apply the same way throughout.' },
  { t: 'Town Center at the edge', d: 'Groceries, restaurants and services are at the north end of the neighborhood rather than a highway drive away.' },
  { t: 'Compact lots, newer homes', d: 'Homes were built from about 2016 onward on compact lots, which means little yard work and homes close to their neighbors.' },
  { t: 'Townhomes and single-family together', d: 'Both live inside one community and one association, so a household can start in one and move to the other without leaving the neighborhood.' },
  { t: 'A club without golf', d: 'The Club at Alton is a pool, fitness and courts club for residents of the neighborhood. There is no golf course.' },
]

// ── Map and sections ─────────────────────────────────────────────────────────
export interface PlatSection {
  key: string
  name: string
  homes: string
  streets: string
  note: string
}
export const PLAT_SECTIONS: PlatSection[] = [
  { key: 'plat-1', name: 'Plat 1 (“Alton Neighborhood 1”)', homes: 'Single-family homes and townhomes', streets: 'Faulkner Terrace, Hobbes Way, Faraday Way, Edison Place, Franklin Place, Dickens Terrace, Curie Place', note: 'The only plat that mixes both home types, near the middle of the neighborhood.' },
  { key: 'plat-2', name: 'Plat 2 (“Alton Neighborhood 2”)', homes: 'Single-family homes', streets: 'Bernoulli Way, Grandiflora Road, parts of Alton Road', note: 'Detached homes along the east side.' },
  { key: 'plat-3', name: 'Plat 3 (“Alton Neighborhood 3”)', homes: 'Single-family homes', streets: 'Machiavelli Way, Dumont Road, Mendel Lane, parts of Alton Road', note: 'Detached homes in the west and southwest.' },
  { key: 'plat-4', name: 'Plat 4 (“Alton Neighborhood 4”)', homes: 'Townhomes', streets: 'Machiavelli Way, Sagan Lane, Beckman Terrace, Watts Terrace, Gross Pointe Drive', note: 'The largest townhome area, including a second phase along Beckman Terrace and Gross Pointe Drive.' },
]
export const MAP_NOTE =
  'The four outlines are the four residential plats recorded with Palm Beach County and used by the MLS as “Alton Neighborhood 1” through “4”. They are legal sections, not marketing neighborhoods with their own names, so they are labeled as plats. Outlines come from county parcel records and are approximate.'

// ── Housing ──────────────────────────────────────────────────────────────────
export const HOUSING = {
  intro:
    'Alton has two kinds of homes, built by Kolter Homes from about 2016. The practical differences are size, floor plan, garage, outdoor space and what you maintain.',
  rows: [
    { k: 'Home type', sf: 'Detached single-family', th: 'Attached townhome' },
    { k: 'Typical living area', sf: 'About 2,000 to 5,200 sq ft, most between roughly 2,800 and 5,000', th: 'About 2,150 to 2,850 sq ft, most near 2,250' },
    { k: 'Bedrooms', sf: 'Mostly four or five; some three', th: 'Three or four' },
    { k: 'Stories', sf: 'Mostly two', th: 'Three' },
    { k: 'Garage', sf: 'Mostly three-car', th: 'Two-car' },
    { k: 'Lot', sf: 'Compact; typically well under a quarter acre', th: 'Attached; no yard of your own beyond a patio or balcony' },
    { k: 'Private pool', sf: 'Some homes have one; ask whether the lot and the association allow adding one', th: 'Not typical; residents use The Club at Alton pool' },
    { k: 'Plats', sf: 'Plats 1, 2 and 3', th: 'Plats 1 and 4' },
  ],
  sizeNote: 'Ranges describe homes that have sold or been listed through the MLS and are for orientation only. Confirm square footage, bedroom count and lot details from the county record and the listing for any specific home.',
  styles:
    'Architecture is contemporary Florida with clean rooflines and stucco exteriors, built in a handful of floor plans repeated through the neighborhood. Because plans repeat, two homes of similar size on different streets can feel very different: the lot, the direction it faces, the pool and the interior upgrades do most of the work.',
  singleFamily:
    'Detached homes give you a private entry, a garage built for two or three cars, often a loft or bonus space upstairs and a small backyard that can hold a pool on some lots. They sit closer together than in an estate community, so privacy comes from lot position and landscaping more than distance.',
  townhome:
    'The townhomes are three-story attached homes with two-car garages on the ground level, living space above and a patio or balcony instead of a yard. They suit buyers who want a newer home in Alton at a lower entry point and less to maintain, and they are walkable to the same Town Center and club as the single-family homes.',
} as const

// ── The Club ─────────────────────────────────────────────────────────────────
export const CLUB = {
  intro:
    'The Club at Alton is the neighborhood’s residents’ club, on Alton Road at the center of the homes. County records show the property is owned by the Alton Recreation Association, Inc., so access is tied to owning a home in Alton rather than to a separate club purchase.',
  amenities: [
    { t: 'Resort-style pool', d: 'A community pool with a spa, used for lap swimming and family time.' },
    { t: 'Fitness center', d: 'A residents’ gym with cardio and weights.' },
    { t: 'Clubhouse and social rooms', d: 'A clubhouse and community room for gatherings, plus space for children.' },
    { t: 'Courts', d: 'Tennis, pickleball and basketball courts on the club grounds.' },
    { t: 'Playground and parks', d: 'A playground and green spaces for children and neighbors.' },
    { t: 'Dog park', d: 'A dog park for residents’ pets.' },
  ],
  access:
    'Amenities are listed from what the MLS reports for homes in Alton and what the builder described when it sold the neighborhood. Programming, hours, guest rules and which facilities are open change, so confirm the current details, and the fee that supports them, with the Alton Property Owners Association before you rely on any of it.',
} as const

// ── Town Center ──────────────────────────────────────────────────────────────
export const TOWN_CENTER = {
  address: '5320 Donald Ross Road, Palm Beach Gardens',
  directory: 'https://www.altontowncenter.com/directory',
  site: 'https://www.altontowncenter.com/',
  intro:
    'Alton Town Center runs along Donald Ross Road at the north end of the neighborhood. County records place the center’s commercial parcels directly beside the residential streets, which is what makes Alton different from communities where the nearest grocery store means getting on a main road.',
  tenants: ['Publix', 'Home Depot', 'LA Fitness', 'PetSmart', 'Panera Bread', 'Starbucks', 'Chipotle'],
  walk:
    'Alton Road has a marked bike lane and sidewalks line the neighborhood streets, so a short bike ride or walk to the Town Center is realistic from many homes. How easy it is depends on the street: homes on the north side are closest and homes near Hood Road are farthest. Try the route once from the front door of any home you are serious about.',
} as const

// ── Location ─────────────────────────────────────────────────────────────────
export const LOCATION: { place: string; where: string; link?: { href: string; label: string } }[] = [
  { place: 'Scripps Florida, Max Planck Florida Institute and FAU’s Jupiter campus', where: 'Directly north, across Donald Ross Road in Jupiter.' },
  { place: 'Abacoa, Roger Dean Chevrolet Stadium and Jupiter', where: 'North and northeast.', link: { href: '/communities/abacoa', label: 'Abacoa guide' } },
  { place: 'Jupiter Medical Center', where: 'North and northeast, in Jupiter.' },
  { place: 'Juno Beach and the beaches', where: 'East, toward the coast and the Intracoastal Waterway.', link: { href: '/communities/juno-beach', label: 'Juno Beach guide' } },
  { place: 'Downtown at the Gardens, The Gardens Mall and PGA Boulevard', where: 'South and southwest, toward the center of Palm Beach Gardens.', link: { href: '/communities/palm-beach-gardens', label: 'Palm Beach Gardens guide' } },
  { place: 'Interstate 95 and Florida’s Turnpike', where: 'I-95 is just west of the neighborhood; the Turnpike is farther west.' },
]
export const LOCATION_NOTE =
  'Directions are general. Drive time to any of these places swings with traffic and time of day, so test the commute you will actually make before you decide.'

// ── Ownership costs ──────────────────────────────────────────────────────────
export const COSTS: { t: string; d: string }[] = [
  { t: 'Association', d: 'Alton Property Owners Association, Inc. is the master association. The City of Palm Beach Gardens lists it in its homeowners-association registry, with its management company. Ask for the current dues, what they cover and the association’s budget for the specific home.' },
  { t: 'Townhome and single-family differences', d: 'Townhomes and detached homes can carry different dues and different maintenance responsibilities, such as exterior maintenance, roofs and landscaping. Do not assume one home’s fee applies to another type.' },
  { t: 'Club and amenities', d: 'The Club at Alton is owned by the Alton Recreation Association. Ask whether club costs are part of the dues or billed separately.' },
  { t: 'Landscaping and exteriors', d: 'Ask what the association maintains and what you maintain, and what approvals you need to change paint, doors, landscaping or fences.' },
  { t: 'Special assessments and districts', d: 'Check the property’s tax bill for non-ad valorem assessments, which appear separately from the property tax. The Property Appraiser explains how they work and every parcel’s notice lists any that apply.' },
  { t: 'Property taxes', d: 'Taxes depend on the assessed value and exemptions for that home. A recent sale does not reset the next owner’s bill in a predictable way, so look at the exact parcel.' },
  { t: 'Insurance', d: 'Newer construction helps, but insurers price the roof, openings and location. Get quotes for the specific address, including wind and flood, before you commit.' },
  { t: 'Rentals and pets', d: 'Leasing terms and pet limits come from the association’s documents. Read them before you buy if either matters to you.' },
]
export const COST_LINKS = {
  registry: 'https://pbgfl.gov/DocumentCenter/View/12573/Homeowners-and-Property-Owners-Associations',
  nonAdValorem: 'https://pbcpao.gov/non-ad-valorem.htm',
  propertyAppraiser: 'https://pbcpao.gov/',
} as const

// ── Buying and selling ───────────────────────────────────────────────────────
export const BUYER_POINTS: { t: string; d: string }[] = [
  { t: 'Single-family or townhome', d: 'Decide how much space, yard and garage you need and how much maintenance you want. The two types sit in different plats and live differently.' },
  { t: 'Lot position and orientation', d: 'Corner lots, homes backing onto green space and homes facing the street feel different. Check which way the back of the home faces for sun and for pool use.' },
  { t: 'Privacy and outdoor living', d: 'Compact lots mean neighbors are near. Look at fences, landscaping, upstairs windows and how the patio or pool sits.' },
  { t: 'Distance to the club and Town Center', d: 'Homes toward the north are closest to Town Center, homes toward the middle to the club. Walk it.' },
  { t: 'Traffic and road exposure', d: 'Alton Road and the roads at the north and south edges carry more traffic than interior streets. Visit at different times of day.' },
  { t: 'Ownership costs and resale', d: 'Compare association dues and what they include across homes. Homes are built in repeating plans, so condition, upgrades, lot and pool are what set one apart.' },
  { t: 'Inspection and documents', d: 'Order a full inspection and read the association documents, budget and any assessments before the review period ends.' },
]
export const SELLER_POINTS: { t: string; d: string }[] = [
  { t: 'Accurate comparable sales', d: 'Match your home by type, size, lot and condition. A townhome comp tells you little about a single-family home, and repeating floor plans mean the details decide the number.' },
  { t: 'Housing type', d: 'Single-family homes and townhomes are two different markets inside Alton. Know which buyers you are competing for.' },
  { t: 'Lot premiums', d: 'Corner, preserve or open-space positions and street orientation can matter. Make sure your comps reflect them.' },
  { t: 'Upgrades and condition', d: 'Kitchens, flooring, impact windows, lighting and landscaping show well. Document upgrades and recent work such as roofs and air conditioning.' },
  { t: 'Private pools and outdoor living', d: 'A pool and finished outdoor area can set your home apart from similar plans. Price them against comparable pool homes.' },
  { t: 'Photography and marketing', d: 'Professional photography, video and clear marketing of the club and Town Center access help buyers see the lifestyle.' },
  { t: 'Competing inventory', d: 'Buyers compare your home with what is for sale in Alton right now. We look at the live competition before pricing.' },
]

// ── Compare ──────────────────────────────────────────────────────────────────
export interface CompareRow {
  name: string
  href?: string
  external?: string
  homes: string
  amenities: string
  walkability: string
  design: string
  ownership: string
}
export const COMPARE: CompareRow[] = [
  { name: 'Alton', homes: 'Single-family homes and townhomes', amenities: 'The Club at Alton: pool, fitness, courts; no golf', walkability: 'Town Center at the north edge; bike lane on Alton Road', design: 'One builder’s master plan of connected streets with open-street layout', ownership: 'Alton Property Owners Association; recreation association owns the club' },
  { name: 'Abacoa', href: '/communities/abacoa', homes: 'Villages of single-family homes, townhomes and condos', amenities: 'Parks and trails; amenities vary by village', walkability: 'Walkable Town Center with shops, restaurants, the ballpark and FAU nearby', design: 'Traditional-neighborhood master plan with a town center and front-porch streets', ownership: 'Master association plus village associations' },
  { name: 'Avenir', href: '/communities/avenir', homes: 'Many neighborhoods from townhomes to estate homes, plus 55+ and golf', amenities: 'Clubhouses, pools and paths; varies by neighborhood', walkability: 'Mostly car-oriented; Town Center is part of the plan', design: 'Very large multi-builder master plan', ownership: 'Master association, neighborhood associations and a CDD' },
  { name: 'PGA National', href: '/communities/pga-national', homes: 'Single-family homes, villas, townhomes and condos in many neighborhoods', amenities: 'Golf, resort, racquet and fitness facilities', walkability: 'Largely car-oriented inside the gates', design: 'Established golf and resort community', ownership: 'Master association plus neighborhood associations; club memberships separate' },
  { name: 'Artistry (Alton Parcel G)', homes: 'Contemporary single-family homes, west of I-95', amenities: 'Described by its builder as gated', walkability: 'Not the same as Alton: it sits west of the interstate', design: 'Separate Kolter community within the same planned development', ownership: 'Its own association; confirm terms with the builder' },
  { name: 'Evergrene', external: 'https://www.evergrene.com/', homes: 'Townhomes and single-family homes', amenities: 'Clubhouse with pool, fitness and courts; no golf', walkability: 'Mostly car-oriented', design: 'Gated community around lakes and preserve', ownership: 'Association dues and rules' },
]

// ── Links ────────────────────────────────────────────────────────────────────
export const ARTICLE_LINKS: { href: string; label: string; note: string }[] = [
  { href: '/blog/best-neighborhoods-in-palm-beach-gardens-florida', label: 'Best neighborhoods in Palm Beach Gardens', note: 'How Alton compares with the City’s other communities.' },
  { href: '/blog/best-places-to-eat-drink-hang-out-in-palm-beach-gardens-florida', label: 'Where to eat and drink in Palm Beach Gardens', note: 'Restaurants across the City, including the north side.' },
  { href: '/blog/who-should-move-to-palm-beach-gardens-florida', label: 'Who should move to Palm Beach Gardens', note: 'Relocation guide.' },
  { href: '/blog/what-its-really-like-living-in-palm-beach-gardens-florida', label: 'What living in Palm Beach Gardens is really like', note: 'Daily life, traffic and walkability.' },
  { href: '/blog/cost-of-living-in-palm-beach-gardens-florida', label: 'Cost of living in Palm Beach Gardens', note: 'Insurance, taxes and housing costs.' },
  { href: '/blog/local-guide-to-palm-beach-gardens-florida', label: 'Local guide to Palm Beach Gardens', note: 'The City by corridor and neighborhood.' },
]

// ── FAQs ─────────────────────────────────────────────────────────────────────
export const FAQS: { q: string; a: string }[] = [
  { q: 'Where is Alton in Palm Beach Gardens?', a: 'Alton is in the northern part of Palm Beach Gardens, east of I-95, between Donald Ross Road on the north and Hood Road on the south. Alton Road connects the two. Jupiter’s research campuses and Abacoa are just north, across Donald Ross Road.' },
  { q: 'What types of homes are available in Alton?', a: 'Detached single-family homes and three-story townhomes. Single-family homes are mostly two-story with four or five bedrooms and mostly three-car garages; townhomes typically have three or four bedrooms and two-car garages. Most homes were built from about 2016 onward.' },
  { q: 'Who built Alton?', a: 'Kolter Homes built the residential neighborhood. Kolter has announced that its Alton sales are complete, so homes now sell as resales.' },
  { q: 'Is Alton a gated community?', a: 'Alton is not marketed as a gated community, and neighborhood streets are open. A different Kolter community, Artistry, sits on a nearby parcel west of I-95 and is described as gated. Do not mix the two up.' },
  { q: 'What amenities are at The Club at Alton?', a: 'The MLS and the builder’s marketing describe a resort-style pool and spa, a fitness center, a clubhouse and community room, tennis, pickleball and basketball courts, a playground and a dog park. Confirm current offerings, hours and guest rules with the association.' },
  { q: 'Can residents walk to Alton Town Center?', a: 'Many homes are a short walk or bike ride from the Town Center, with sidewalks on neighborhood streets and a marked bike lane on Alton Road. Distance depends on the street, so try the route from any home you are considering.' },
  { q: 'Does Alton have an HOA?', a: 'Yes. Alton Property Owners Association, Inc. is the master association and is listed in the City’s registry. A separate recreation association owns The Club at Alton. Dues vary by home type, so request the current figure and what it covers for the specific home.' },
  { q: 'Does Alton have a CDD assessment?', a: 'Check the property’s tax bill for non-ad valorem assessments, which is where a special district would appear. Do not rely on a listing alone; ask the title company or the Property Appraiser for the exact parcel.' },
  { q: 'Are townhomes available in Alton?', a: 'Yes. Townhomes are in Plat 1 and Plat 4. They are three stories with two-car garages. You can search them on their own.' },
  { q: 'Can Alton homes have private swimming pools?', a: 'Some single-family homes have private pools. Townhomes generally do not. Whether a pool can be added to a given lot is an association-approval and lot-size question, so ask before assuming.' },
  { q: 'What should buyers know before purchasing in Alton?', a: 'Decide between a townhome and a single-family home, check lot position and orientation, walk to the club and Town Center, read the association documents and budget, confirm any non-ad valorem assessments and get an insurance quote for the exact address.' },
  { q: 'How can homeowners find their Alton home’s current value?', a: 'Compare against recent sales of the same home type, size, lot and condition, and against what is for sale now. We provide a valuation based on those comparisons.' },
]

// ── Sources (collapsed list on the page) ─────────────────────────────────────
export const SOURCES: { label: string; url: string }[] = [
  { label: 'City of Palm Beach Gardens: homeowners and property owners associations', url: COST_LINKS.registry },
  { label: 'City of Palm Beach Gardens: projects under construction', url: 'https://pbgfl.gov/650/Projects-Under-Construction' },
  { label: 'Palm Beach County Property Appraiser', url: COST_LINKS.propertyAppraiser },
  { label: 'Property Appraiser: non-ad valorem assessments', url: COST_LINKS.nonAdValorem },
  { label: 'Palm Beach County GIS parcel layer', url: 'https://gis.pbcgov.org/arcgis/rest/services/Parcels/PARCEL_INFO/MapServer/4' },
  { label: 'Alton Town Center', url: TOWN_CENTER.site },
  { label: 'Kolter Homes: Alton', url: 'https://www.kolterhomes.com/cl/alton-sold-out/' },
  { label: 'OpenStreetMap contributors', url: 'https://www.openstreetmap.org/copyright' },
]
