// Copy, facts and sources for /communities/trump-national-jupiter, which covers
// both names of one place: the Eagle Tree homes and Trump National Golf Club
// Jupiter. There is no separate Eagle Tree page.
//
// RULES FOR THIS FILE (see docs/country-club-page-playbook.md)
//  * Every factual statement traces to an entry in SOURCES.
//  * Where sources disagree, both are shown.
//  * No membership fee, dues, capital charge or association fee appears here.
//    The association's 2019–2020 package prints dues and rates; they are old and
//    are not published. Fee figures live only in lib/clubFees.
//  * Market figures come from lib/trumpNationalData.generated.json and are
//    closed sales of the 82 homes only, never Jupiter-wide numbers.
//  * Real estate, golf, amenities and ownership only. No residents are named.
//  * No in-body links to the club's or the association's sites. Sources are
//    linked in the Sources section.

import data from './trumpNationalData.generated.json' with { type: 'json' }

/** Dates of the last real review. Change one only when that material was actually re-checked. */
export const REVIEWED = {
  facts: 'December 4, 2026',
  factsIso: '2026-12-04',
}

export const COUNTS = data.counts
export const MARKET = data.market
export const MAP_SVG = data.map.svg

export const NAME = 'Trump National Jupiter & Eagle Tree'
export const IMG = '/images/trump-national-jupiter'

const n = (v: number) => v.toLocaleString('en-US')
export const money = (v: number | null) => (v == null ? 'Not available' : `$${n(Math.round(v))}`)
const million = (v: number) => `$${(v / 1_000_000).toFixed(2).replace(/0$/, '')}M`

export function longDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
}

// ── Sources ──────────────────────────────────────────────────────────────

const POA = 'https://eagletreejupiter.com'
const CLUB = 'https://www.trumpnationaljupiter.com'

export const URLS = {
  poaHome: `${POA}/`,
  poaCommunity: `${POA}/our-community/`,
  poaGolf: `${POA}/golf/`,
  poaPackage: `${POA}/wp-content/uploads/2019/11/Information-Package.pdf`,
  poaMap: `${POA}/wp-content/uploads/2018/10/Property-Map.pdf`,
  poaArb: `${POA}/wp-content/uploads/2025/05/New-ARB-Application.pdf`,
  clubHome: `${CLUB}/`,
  clubMembership: `${CLUB}/membership`,
  clubGolf: `${CLUB}/golf/course`,
  clubVillas: `${CLUB}/villas`,
  clubPool: `${CLUB}/pool`,
  clubAbout: `${CLUB}/about`,
  nicklaus: 'https://nicklausdesign.com/course/ritzcarlton/',
  sec10k: 'https://www.sec.gov/Archives/edgar/data/1524358/000119312514072130/d638198d10k.htm',
  secTermination: 'https://www.sec.gov/Archives/edgar/data/0001524358/000119312514338546/d785419dex103.htm',
  timbers: 'https://www.timbersresorts.com/resorts/timbers-jupiter/',
  townStaffReport: 'https://www.jupiter.fl.us/DocumentCenter/View/32091/Ritz-Carlton-PUD-Amendment-',
  townProjects: 'https://www.jupiter.fl.us/1657/Current-Major-Projects',
  parcels: 'https://gis.pbcgov.org/arcgis/rest/services/Parcels/PARCEL_INFO/MapServer/4',
  water: 'https://gis.pbcgov.org/arcgis/rest/services/ENG/WATER/MapServer/34',
  centerline: 'https://gis.pbcgov.org/arcgis/rest/services/ENG/CENTERLINE/MapServer/0',
  flood: 'https://gis.pbcgov.org/arcgis/rest/services/FEMA/SFHA_2023/MapServer/57',
  aerial: 'https://gis.pbcgov.org/image/rest/services/Aerialphotgraphy_2026_WebMercator/ImageServer',
  papa: 'https://www.pbcpao.gov/',
  fema: 'https://msc.fema.gov/portal/search',
}

// ── Quick facts ──────────────────────────────────────────────────────────

export interface Fact {
  label: string
  value: string
  source: string
}

export const QUICK_FACTS: Fact[] = [
  { label: 'Location', value: 'Town of Jupiter, ZIP 33477, north side of Donald Ross Road between Alternate A1A and The Bear’s Club. Clubhouse: 115 Eagle Tree Terrace', source: 'Association; county records' },
  { label: 'Homes', value: '82 private homes in the Eagle Tree residential community', source: 'Association; county parcel records' },
  { label: 'Collections', value: `Villas (${COUNTS.villas.count}), Residences (${COUNTS.residences.count}) and Estates (${COUNTS.estates.count} lots on Bald Eagle Drive), plus one larger lot on White Pelican Way`, source: 'Association; county parcel records' },
  { label: 'Developer', value: 'Ritz-Carlton Development Corporation, 2002 through 2006', source: 'Association' },
  { label: 'Golf', value: '18-hole Jack Nicklaus Signature course, par 72. The club publishes 7,531 yards', source: 'Club; Nicklaus Design' },
  { label: 'Membership', value: 'Optional. The association says homeowners are not required to join the adjoining club', source: 'Association (Golf page and information package)' },
  { label: 'Home management', value: 'Residential coordinators and engineers who work for the property owners’ association', source: 'Association' },
  { label: 'Security', value: 'Attended gate around the clock; the package describes additional gates on two of the three home streets', source: 'Association information package, 2019' },
]

export const HERO_POINTS = [
  'Developed by Ritz-Carlton',
  '82 residences',
  'Three home collections',
  'Jack Nicklaus Signature course',
  'Golf membership optional',
  'Clubhouse, spa, tennis and pool at the club',
  'Association home-management team',
  'Coastal side of Jupiter',
]

// ── Identity and history ─────────────────────────────────────────────────

export const IDENTITY: { name: string; what: string; who: string }[] = [
  { name: 'Eagle Tree', what: 'The residential community: the 82 homes, their streets, gates and association services. The association takes the name from the eagles that nest in the preserves.', who: 'Eagle Tree Property Owners’ Association' },
  { name: 'Trump National Golf Club Jupiter', what: 'The adjoining private club: golf course, practice grounds, clubhouse, dining, spa, fitness, tennis and pool.', who: 'The club, under its own membership terms' },
  { name: 'The Ritz-Carlton Golf Club & Spa, Jupiter', what: 'The former name. Older listings, plats and articles still use it, and the town’s planning records call the project Ritz Carlton PUD.', who: 'Historic. Ritz-Carlton no longer manages the club or the homes' },
]

export const TIMELINE: { year: string; event: string }[] = [
  { year: '2001', event: 'The Town of Jupiter approves the planned development, about 284 acres, still carried in town records as Ritz Carlton PUD.' },
  { year: '2002', event: 'The Jack Nicklaus Signature course opens in the fall. Nicklaus Design calls it the first Signature course for a Ritz-Carlton residential golf development.' },
  { year: '2002–2006', event: 'The Ritz-Carlton Development Corporation builds the homes.' },
  { year: '2010', event: 'The town’s records show 17 condominium units changed to fee-simple home lots.' },
  { year: '2012', event: 'Marriott Vacations Worldwide completes the sale of the golf course, clubhouse and spa formerly operated as The Ritz-Carlton Golf Club & Spa. The club has since operated as Trump National Golf Club Jupiter.' },
  { year: '2014', event: 'Ritz-Carlton management agreements with the Eagle Tree property owners’ and condominium associations end, effective September 12.' },
  { year: 'Today', event: 'The property owners’ association employs its own community management, residential coordinators and engineers.' },
]

export const MANAGEMENT_NOTE =
  'Ritz-Carlton built the community and managed it for years, but it no longer does. Do not buy on the strength of a Ritz-Carlton service standard in an old brochure or listing: ask what the association provides today.'

// ── Map ──────────────────────────────────────────────────────────────────

export const MAP_PINS = [
  { n: 1, label: 'Clubhouse' },
  { n: 2, label: 'Pool area' },
  { n: 3, label: 'Tennis courts' },
  { n: 4, label: 'Practice range' },
]

export const MAP_DESCRIPTION = `Eagle Tree is on the north side of Donald Ross Road, between Alternate A1A on the west and The Bear’s Club on the east, with Frederick Small Road along the north. You enter from Donald Ross Road at an entrance shared with The Bear’s Club and follow Trump National Boulevard north. The clubhouse, pool and tennis courts sit on Eagle Tree Terrace in the south-central part, with the practice range just north of them. Farther up, the road splits to the three home streets. White Pelican Way runs south to the Villas, which have water on both sides. Red Hawk Drive runs northeast to the Residences, bordered by lakes. Bald Eagle Drive runs due north to the Estates. A preserve separates the Villas from the Estates, and golf land surrounds all three. Condominium parcels, drawn with dashed outlines, are not among the 82 homes. Night Hawk Drive connects to Alternate A1A.`

export const PROXIMITY: string[] = [
  'Villas: closest of the three to the clubhouse as the crow flies, though the drive goes around by the street.',
  'Residences: northeast, wrapped by lakes, a longer cart or car ride to the clubhouse.',
  'Estates: due north past the preserve, the farthest street from Donald Ross Road.',
]

// ── Collections ──────────────────────────────────────────────────────────

export interface Collection {
  id: 'the-villas' | 'the-residences' | 'the-estates'
  key: 'villas' | 'residences' | 'estates'
  name: string
  street: string
  count: string
  livingArea: string
  bedrooms: string
  lots: string
  lead: string
  points: string[]
  check: string[]
  images: { file: string; alt: string }[]
}

const lotLine = (c: { lotMin: number; lotMedian: number; lotMax: number }) =>
  `About ${n(c.lotMin)} to ${n(c.lotMax)} sq ft; median ${n(c.lotMedian)}`

export const COLLECTIONS: Collection[] = [
  {
    id: 'the-villas',
    key: 'villas',
    name: 'The Villas',
    street: 'White Pelican Way',
    count: String(COUNTS.villas.count),
    livingArea: 'About 2,100 to 2,950 sq ft (association)',
    bedrooms: '2 to 4 (association)',
    lots: lotLine(COUNTS.villas),
    lead: 'The smallest collection and the easiest to lock and leave. The association describes homes on lots of at least 10,000 square feet, looking across the 9th and 12th fairways.',
    points: [
      'The county plats them separately, as Eagle Tree Villas PUD.',
      'Water runs along both sides of the street, so many rear yards face lake and golf rather than another house.',
      'The one recorded villa sale in our window lists 4,215 sq ft, well above the published range. Measure the home you are buying, not the collection.',
    ],
    check: [
      'Whether the home has a pool, courtyard or guest space: these vary by home and are not published for the collection.',
      'Which side of White Pelican Way it sits on. The south end of the street borders condominium parcels.',
      'Garage count and guest parking.',
    ],
    images: [{ file: 'aerial-villas', alt: 'County aerial view of the Villas along White Pelican Way, with lakes on both sides and fairways beyond' }],
  },
  {
    id: 'the-residences',
    key: 'residences',
    name: 'The Residences',
    street: 'Red Hawk Drive',
    count: String(COUNTS.residences.count),
    livingArea: 'About 3,600 to 4,500 sq ft (association)',
    bedrooms: 'Predominantly 4 to 5, with a first-floor primary suite (association)',
    lots: lotLine(COUNTS.residences),
    lead: 'The largest collection by count. The association calls them 34 unique homes with large pool areas and patios with cabanas.',
    points: [
      'Lakes border both flanks of Red Hawk Drive and the cul-de-sac at its northeast end.',
      'Closed sales on file list roughly 4,100 to 4,350 sq ft.',
      'Association design rules set a minimum enclosed area of 2,600 sq ft for a one-story home and 3,200 for two stories.',
    ],
    check: [
      'Floor plan: no official plan names are published, so compare the actual drawings and layout.',
      'Whether the cabana is a guest suite with a bath or an open pavilion.',
      'Lake bank, view corridor and which hole you see.',
    ],
    images: [{ file: 'aerial-residences', alt: 'County aerial view of the Residences on Red Hawk Drive, with pools behind the homes and lakes on both sides' }],
  },
  {
    id: 'the-estates',
    key: 'estates',
    name: 'The Estates',
    street: 'Bald Eagle Drive',
    count: `${COUNTS.estates.count} lots on Bald Eagle Drive`,
    livingArea: 'The largest homes; closed sales on file list about 5,600 sq ft',
    bedrooms: 'Up to 6 (association); recent sales list 4 and 5',
    lots: lotLine(COUNTS.estates),
    lead: 'The association describes the Estates as the largest homes in the community, with four-car garages and views of the 8th and 5th fairways.',
    points: [
      'A single straight street running north from the preserve, with golf on both sides of the block.',
      'Association design rules set a minimum enclosed area of 2,600 sq ft for a one-story home and 4,000 for two stories, with a two-story, 35-foot limit and garage doors turned away from the street.',
      `The county shows ${COUNTS.estates.count} lots on Bald Eagle Drive. One larger lot on White Pelican Way, outside the Villas plat, makes up the 82; ask the association which fee class it carries.`,
    ],
    check: [
      'Golf frontage by hole, setbacks and where errant shots land.',
      'Guest house or suite, generator, and garage layout for this address.',
      'Age of roof, windows, mechanical systems and pool equipment.',
    ],
    images: [{ file: 'aerial-estates', alt: 'County aerial view of the Estates along Bald Eagle Drive between two fairways' }],
  },
]

export const COLLECTION_COMMON: string[] = [
  'The association says every home has golf views, so there is no separate golf-front search: compare which hole, how close and from which rooms.',
  'The association maintains landscaping on home lots. Owners keep the house, walls, roof, fences, driveway, walks and mailbox, and replace dead trees and shrubs.',
  'Design rules call for exterior walls of hand-finished stucco, stone or solid wood.',
]

/** Closed-sale summary for one collection, in words, from the generated data. */
export function priceRange(key: 'villas' | 'residences' | 'estates'): string {
  const s = MARKET[key]
  if (!s.count || s.low == null || s.high == null) return 'No closed sale on file'
  if (s.count === 1) return `One sale: ${million(s.low)}`
  return `${million(s.low)} to ${million(s.high)} (${s.count} sales)`
}

export const MARKET_PERIOD = `${longDate(MARKET.from)} to ${longDate(MARKET.retrieved)}`

export const MARKET_ROWS: { label: string; key: 'all' | 'villas' | 'residences' | 'estates' }[] = [
  { label: 'All homes', key: 'all' },
  { label: 'Villas', key: 'villas' },
  { label: 'Residences', key: 'residences' },
  { label: 'Estates', key: 'estates' },
]

export const MARKET_NOTES: string[] = [
  `${MARKET.all.count} closed MLS sales is a small sample. One sale moves every figure, so no appreciation rate or trend is claimed.`,
  `By year: ${MARKET.byYear.map((y) => `${y.year}, ${y.count} ${y.count === 1 ? 'sale' : 'sales'}`).join('; ')}.`,
  'Days on market leaves out any listing entered after the home had already sold.',
  'Private and off-market transfers may not appear. We can check county deed records for a specific home.',
]

/** Where a county record and an MLS entry differ, printed on that sold card. Keyed by MLS number. */
export const SOLD_NOTES: Record<string, string> = {
  R11037956: 'County records show $3,420,000 on January 29, 2025, which differs from the MLS figure. The listed 4,215 sq ft is above the published villa range.',
}

// ── Association services ─────────────────────────────────────────────────

export const SERVICES: { title: string; note: string; items: string[] }[] = [
  {
    title: 'Described as included',
    note: 'In the association’s 2019 package, as part of association fees',
    items: [
      'Residential coordinator basics: orientation, home inspections and follow-up',
      'Monthly exterior inspections',
      'Pool and spa service twice a week (repairs and parts extra)',
      'Full-service landscaping (new plantings, annuals and extra visits cost more)',
      'Garbage collected from the home three times a week',
      'Landscape design consultation and help with design-review applications',
      'Vendor proposals, a preferred-vendor list and hurricane-preparation management',
      'Mail forwarding on request; 24-hour security',
    ],
  },
  {
    title: 'Described as extra',
    note: 'Billed separately in the same package',
    items: [
      'Coordinator and engineering time billed by the hour',
      'Vacant-home inspections',
      'Contractor access, supervision and delivery handling',
      'Vehicle shipping or driving arrangements',
      'Housekeeping, window cleaning and pressure washing',
      'Weekend engineering, listed as available through the club’s engineering department',
    ],
  },
  {
    title: 'Confirm before you rely on it',
    note: 'Not settled by the material we read',
    items: [
      'Which of these services are offered today, and at what rate',
      'Whether any service depends on club membership: none was stated to',
      'Response times, after-hours coverage and what a vacant-home visit checks',
      'Your insurer’s own inspection requirements for an unoccupied home',
    ],
  },
]

export const SEASONAL_FIT =
  'For a seasonal or second-home owner the appeal is practical: one association team that already knows the house can look in on it, coordinate vendors and prepare for storms. It is not a guarantee against damage and it does not replace insurance, a monitored alarm or your own instructions.'

// ── Golf ─────────────────────────────────────────────────────────────────

export const GOLF_TABLE: { row: string; value: string }[] = [
  { row: 'Designer', value: 'Jack Nicklaus; a Nicklaus Signature course' },
  { row: 'Opened', value: 'Fall 2002' },
  { row: 'Holes and par', value: '18 holes, par 72' },
  { row: 'Length', value: 'The club publishes 7,531 yards. Nicklaus Design lists 7,178 at opening, and the longest hole-by-hole figures on the club’s course tour add to less. Ask for the current scorecard' },
  { row: 'Tees', value: 'The club says five tee placements; the association says four' },
  { row: 'Features', value: 'An island green at the 11th and revetted bunkers' },
  { row: 'Turf and environment', value: 'The club says its grasses were developed for the local climate and that the course was certified by Audubon in 2006. Current certification not confirmed' },
]

export const PRACTICE: string[] = [
  'A learning center the association puts at 10 acres, with a range, two putting greens and a short-game area.',
  'Instruction listed by the club: private lessons, TrackMan and video, clinics, on-course sessions and golf schools.',
  'True Spec Golf club fitting, a golf shop, locker rooms, club storage and valet.',
]

// ── Membership ───────────────────────────────────────────────────────────

export const MEMBERSHIP_COLUMNS = ['Full Golf', 'Junior Golf', 'Corporate', 'Social & Spa']

export const MEMBERSHIP_ROWS: { row: string; values: string[] }[] = [
  { row: 'Golf course', values: ['Unlimited', 'Unlimited', 'Unlimited', 'Limited access'] },
  { row: 'Practice, learning center, fitting', values: ['Yes', 'Yes', 'Yes', 'Limited access to golf facilities'] },
  { row: 'Tennis (Har-Tru, lighted)', values: ['Yes', 'Yes', 'Yes', 'Yes'] },
  { row: 'Fitness, spa and pool', values: ['Yes', 'Yes', 'Yes', 'Yes'] },
  { row: 'Clubhouse, dining and events', values: ['Yes', 'Yes', 'Yes', 'Yes'] },
  { row: 'Children’s program (Trumpeteers)', values: ['Yes', 'Yes', 'Confirm', 'Yes'] },
  { row: 'Guest privileges', values: ['Confirm', 'Confirm', 'Confirm', 'Confirm'] },
  { row: 'Reciprocal access', values: ['Confirm', 'Confirm', 'Confirm', 'Confirm'] },
  { row: 'Who it is for', values: ['The full golf category', 'Applicants under 40', 'Companies', 'Social, wellness and racquets first'] },
]

export const MEMBERSHIP_OPEN: string[] = [
  'Initiation fee, annual dues, any capital charge, dining minimum and tax',
  'Whether each category is open, and whether there is a wait list',
  'Whether any part of the initiation fee is refundable or transferable',
  'Application steps, sponsorship, approval timing and age rules',
  'Guest fees, guest limits and tee-time access in season',
  'What happens to a membership when the home is sold',
]

export const RECIPROCAL: string[] = [
  'The club advertises access for members to 18 Trump Golf properties in the United States and abroad, naming Turnberry, Doral and Bedminster among them. Other club pages count the portfolio differently.',
  'No terms are published. Do not assume visits are unlimited or complimentary: ask which categories qualify, how to reserve, what each visit costs, whether guests may come, and which properties restrict access.',
  'Trump International Golf Club in West Palm Beach is a separate club. Membership at one is not membership at the other.',
]

// ── Clubhouse, resort amenities, guest rooms ─────────────────────────────

export const AMENITIES: { title: string; body: string }[] = [
  { title: 'Clubhouse', body: 'A large Mediterranean-style clubhouse. The club’s own pages give 65,000 and 68,000 sq ft.' },
  { title: 'Dining', body: 'The club names The Dining Room, The Members’ Lounge, a Private Dining Room, The Men’s Grille, Nineteen and the Oasis Bar & Grill. The association also mentions The Tern for breakfast and lunch. Ask which are open now and in which season.' },
  { title: 'Pool', body: 'A resort-style pool with eight cabanas, two hot tubs, a children’s wading pool, a grill courtyard with a chef and a hammock lounge.' },
  { title: 'Tennis', body: 'Lighted Har-Tru courts with lessons and cardio clinics in season. The club publishes no court count.' },
  { title: 'Fitness', body: 'A fitness center and motion studio with trainers and classes such as barre, spin, Pilates, yoga and tai chi.' },
  { title: 'The Spa', body: 'For members: about 15,000 sq ft with ten treatment rooms including a couples suite, hair and nail salon, jacuzzis, steam and sauna.' },
  { title: 'Children', body: 'The Trumpeteers day program, Friday and Saturday kids’ nights and camps. Confirm hours and ages.' },
  { title: 'Events', body: 'A 10,000 sq ft Crystal Ballroom used for member events, weddings and golf outings.' },
]

export const PICKLEBALL_NOTE =
  'Pickleball: the club’s amenity pages we read do not list it. The town’s project list shows an approved site plan amendment adding four pickleball courts, one tennis ball court and parking changes. Approval is not construction, so ask what exists today.'

export const GUEST_ROOMS: { title: string; body: string }[] = [
  { title: 'Club guest villas', body: 'The club describes four guest villas of about 800 sq ft and one guest suite of about 1,777 sq ft, with views of the 18th hole, for members and their guests. Rates, minimum stays and booking priority are not published.' },
  { title: 'Eagle Tree Villas are different', body: 'The Villas on White Pelican Way are private homes you own. They are not the club’s guest villas.' },
  { title: 'Condominium and residence-club units', body: 'The project also has a condominium side, including fractional interests under its own association, now marketed as Timbers Jupiter. Neither those units nor the club’s guest rooms are counted in the 82 homes.' },
]

export const GALLERY: { title: string; images: { file: string; alt: string; caption: string }[] }[] = [
  {
    title: 'Clubhouse, pool and tennis from above',
    images: [
      { file: 'aerial-clubhouse', alt: 'County aerial view of the clubhouse with the pool and tennis courts beside it', caption: 'Clubhouse, pool and tennis courts' },
      { file: 'aerial-community', alt: 'County aerial view across the community: fairways, lakes, the Villas and the clubhouse', caption: 'The southern and central community' },
    ],
  },
  {
    title: 'Golf, practice grounds, lakes and preserve',
    images: [
      { file: 'aerial-practice', alt: 'County aerial view of the practice range and neighboring fairways', caption: 'Practice range' },
      { file: 'aerial-golf-lakes', alt: 'County aerial view of fairways and lakes on the western side', caption: 'Golf and lakes' },
      { file: 'aerial-preserve', alt: 'County aerial view of the preserve between the Villas and the Estates', caption: 'Preserve' },
    ],
  },
]

export const AERIAL_CREDIT = 'Palm Beach County aerial photography, flown December 2025 to January 2026.'

// ── Ownership costs, rules, due diligence ────────────────────────────────

export const COSTS: { group: string; items: { name: string; how: string }[] }[] = [
  {
    group: 'Association',
    items: [
      { name: 'Property owners’ association dues', how: 'Differ by collection. Get the current schedule and billing period.' },
      { name: 'Services', how: 'Which are inside dues and which bill by the visit or hour.' },
      { name: 'Contributions and assessments', how: 'Any capital contribution at purchase, application charge, approved or proposed special assessment, and the reserve study.' },
    ],
  },
  {
    group: 'Club, only if you join',
    items: [
      { name: 'Initiation and annual dues', how: 'By category, from the club’s current sheet.' },
      { name: 'Other charges', how: 'Any capital charge, minimum, service charge and sales tax.' },
      { name: 'Use charges', how: 'Carts, caddies, lessons, spa services, guests and guest rooms.' },
    ],
  },
  {
    group: 'The home',
    items: [
      { name: 'Property taxes', how: 'Estimate from your price: the assessment resets after a sale, and homestead rules depend on your residency.' },
      { name: 'Insurance and flood', how: `Quote the address. The county’s flood layer places all 82 home lots in zone X, which is not a promise that a home cannot flood.` },
      { name: 'Upkeep', how: 'Roof, windows, pool, mechanical systems, interior care and anything the association does not maintain.' },
    ],
  },
]

export const RULES: { title: string; body: string }[] = [
  { title: 'Rentals', body: 'The 2019 package requires written approval, applied for 30 days ahead; whole lot only; no more than two leases in a calendar year; a minimum of four consecutive months. Listed grounds for denial include a credit score under 650, criminal history and owner delinquency.' },
  { title: 'Sales', body: 'Board approval with 30 days’ notice, an application and background check, a possible interview, and an association right to put forward a substitute purchaser.' },
  { title: 'Pets', body: 'Up to two dogs, on a leash of ten feet or less in designated areas. Pit bull breeds, including Staffordshire and bull terriers, are prohibited.' },
  { title: 'Signs and golf carts', body: 'No signs, including for-sale signs, without design-review consent. Golf carts are allowed with drivers 16 or older holding a license.' },
  { title: 'Exterior work', body: 'Design-review approval needs three of five members and lasts two years. The 2019 rules and a 2025 application form describe the construction season differently, and the newer form adds a completion deposit and fines for overruns. Get the current rules before you plan a project.' },
]

export const DUE_DILIGENCE: { item: string; ask: string }[] = [
  { item: 'Governing documents', ask: 'The Master Declaration for Eagle Tree at Jupiter with all amendments, bylaws, rules and recent minutes.' },
  { item: 'Design review', ask: 'Open applications, unapproved alterations and violations on this address.' },
  { item: 'Roof', ask: 'Age, permit history, remaining life and what your insurer will accept.' },
  { item: 'Openings and wind', ask: 'Impact windows and doors, shutters, and a current wind-mitigation report.' },
  { item: 'Flood and drainage', ask: 'Elevation certificate if one exists, a flood quote and any water history.' },
  { item: 'Generator', ask: 'Fuel, capacity, permit, service records.' },
  { item: 'Pool and spa', ask: 'Inspection, equipment age, leaks and finish.' },
  { item: 'Home care', ask: 'Who has been managing the house, what records exist, and which vendors stay.' },
  { item: 'Reserves and assessments', ask: 'Current budget, reserve funding, planned projects and the estoppel certificate.' },
  { item: 'Club', ask: 'Whether the seller is a member, any balance owed, and confirmation that no membership passes with the home unless the club says so in writing.' },
  { item: 'Nearby plans', ask: 'What the town has filed or approved on neighboring parcels (below).' },
]

export const TOWN_FILINGS: string[] = [
  'Under review when read on December 4, 2026: a change of land use and zoning to commercial on about 4 acres at 108 Night Hawk Drive, with a planned development amendment and site plan for a four-story office building at 110 Night Hawk Drive. Night Hawk Drive is the side that connects to Alternate A1A.',
  'Approved: a site plan amendment at the club adding pickleball courts and changing parking.',
  'Status changes. Check the town’s project list before you sign.',
]

// ── Comparison ───────────────────────────────────────────────────────────

export interface ClubRow {
  name: string
  href?: string
  where: string
  golf: string
  membership: string
  homes: string
  water: string
}

export const COMPARE: ClubRow[] = [
  { name: 'Trump National Jupiter & Eagle Tree', where: 'Jupiter, Donald Ross Road at Alternate A1A', golf: 'Nicklaus Signature, 18 holes', membership: 'Optional for homeowners', homes: '82 homes in three collections', water: 'Lakes and preserve; no marina' },
  { name: 'The Bear’s Club', href: '/communities/bears-club', where: 'Jupiter, next door to the east', golf: 'Nicklaus: 18 holes and a nine-hole par-3', membership: 'Required with ownership; private, non-equity club', homes: 'Custom estates, golf villas and cottages', water: 'Lakes and preserve; no marina' },
  { name: 'Admirals Cove', href: '/communities/admirals-cove', where: 'Jupiter', golf: '45 holes', membership: 'Required with ownership; member-owned equity club', homes: '893 homes by the property owners’ count', water: 'Marina, canals and Intracoastal access' },
  { name: 'Frenchman’s Creek', href: '/communities/frenchmans-creek', where: 'Palm Beach Gardens, across Donald Ross Road', golf: 'Two 18-hole courses', membership: 'Mandatory equity membership', homes: 'Townhomes to custom estates', water: 'Some canal homes; oceanfront Beach Club in Juno Beach' },
  { name: 'Frenchman’s Reserve', where: 'Palm Beach Gardens, Hood Road', golf: 'Arnold Palmer Signature, 18 holes', membership: 'Equity, in full golf and social or sport forms', homes: 'Confirm by home', water: 'Inland; no marina' },
  { name: 'Old Palm', where: 'Palm Beach Gardens, east of the Turnpike', golf: 'Raymond Floyd, 18 holes, plus a par-3 course', membership: 'Member-owned equity club. Confirm ownership terms', homes: 'Golf cottages to custom estates', water: 'Lake settings; no marina' },
  { name: 'Panther National', href: '/communities/panther-national', where: 'Palm Beach Gardens, in Avenir, farther west', golf: 'Jack Nicklaus and Justin Thomas: 18 holes and a par-3', membership: 'Required with ownership, subject to approval and fees', homes: 'New and recent contemporary homes and homesites', water: 'Inland; no marina' },
  { name: 'The Loxahatchee Club', href: '/communities/loxahatchee-club', where: 'Jupiter', golf: 'Jack Nicklaus, 18 holes', membership: 'Required with ownership', homes: 'See our guide', water: 'No marina' },
  { name: 'Jonathan’s Landing', href: '/communities/jonathans-landing', where: 'Jupiter, near the Intracoastal', golf: 'Three courses', membership: 'Golf and marina memberships optional, per its property owners', homes: '27 villages, condominiums to estates', water: 'Marina and Intracoastal homes' },
  { name: 'Jupiter Country Club', href: '/communities/jupiter-country-club', where: 'Jupiter, Indiantown Road west of the Turnpike', golf: 'One 18-hole course, now being reimagined', membership: 'Required with ownership', homes: 'Single-family homes and condominiums', water: 'No marina' },
]

export const COMPARE_AXES: { title: string; body: string }[] = [
  { title: 'Density and homes', body: 'Eagle Tree is small and fixed at 82 homes on three streets, in matched collections built largely at one time. Larger clubs offer more choice of age, size and price.' },
  { title: 'Concierge and care', body: 'An association team that inspects and coordinates homes is the distinctive part here. Compare what each neighbor’s association actually does, in writing.' },
  { title: 'Wellness and facilities', body: 'Spa, fitness, tennis and pool come with a club membership, not with the house.' },
  { title: 'Boating and beach', body: 'No marina and no private beach club. For a boat look at Admirals Cove or Jonathan’s Landing; for a club beach look at Frenchman’s Creek.' },
  { title: 'Ownership expense', body: 'An optional club changes the floor: you can own with association dues alone. Whether that costs less than a mandatory club depends on current figures and on whether you would join anyway.' },
]

export const BEARS_COMPARE: { row: string; here: string; bears: string }[] = [
  { row: 'Relationship', here: 'Shares the Donald Ross Road entrance area', bears: 'Separate club, gates and association' },
  { row: 'Golf', here: '18-hole Nicklaus Signature course', bears: '18-hole Nicklaus course and a nine-hole par-3' },
  { row: 'Club joining', here: 'Optional for Eagle Tree homeowners', bears: 'Required with ownership; private, non-equity club. Confirm type and approval' },
  { row: 'Homes', here: 'Ritz-Carlton-built collections', bears: 'Custom estates, golf villas and cottages' },
  { row: 'Resort amenities', here: 'Spa, large clubhouse, tennis, pool, guest rooms', bears: 'Presented around golf; see our guide' },
  { row: 'Look here if', here: 'You want to own without a required club, with home care arranged through the association', bears: 'Golf comes first and you want a custom home at small scale' },
]

// ── Location ─────────────────────────────────────────────────────────────

export const LOCATION: { place: string; miles: string; minutes: string }[] = [
  { place: 'Alton Town Center', miles: '2.0', minutes: '6' },
  { place: 'Abacoa Town Center', miles: '2.3', minutes: '6' },
  { place: 'Roger Dean Chevrolet Stadium', miles: '2.4', minutes: '7' },
  { place: 'I-95 at Donald Ross Road (Exit 83)', miles: '2.7', minutes: '8' },
  { place: 'Juno Beach Park', miles: '3.0', minutes: '8' },
  { place: 'The Gardens Mall', miles: '3.8', minutes: '10' },
  { place: 'Jupiter Medical Center', miles: '4.0', minutes: '9' },
  { place: 'Harbourside Place', miles: '5.1', minutes: '10' },
  { place: 'Florida’s Turnpike at PGA Boulevard (Exit 109)', miles: '5.7', minutes: 'Confirm by route' },
  { place: 'Jupiter Inlet Lighthouse', miles: '6.1', minutes: '12' },
  { place: 'DuBois Park, at the inlet', miles: '6.6', minutes: '15' },
  { place: 'North Palm Beach County General Aviation Airport (F45)', miles: '15.4', minutes: '33' },
  { place: 'President Donald J. Trump International Airport (DJT)', miles: '15.7', minutes: '25' },
]

export const LOCATION_NOTE =
  'Approximate distances and free-flowing drive times from the Donald Ross Road entrance; allow about another 0.4 mile from the clubhouse, and more in season. There is no Turnpike exit at Donald Ross Road. Being east of the Turnpike keeps the beach, the inlet and Jupiter’s town centers a short drive away.'

// ── FAQs ─────────────────────────────────────────────────────────────────

export const FAQS: { q: string; a: string }[] = [
  { q: 'Is Eagle Tree the same place as Trump National Jupiter?', a: 'They are two parts of one development. Eagle Tree is the residential community of 82 homes with its own property owners’ association. Trump National Golf Club Jupiter is the adjoining private club.' },
  { q: 'Who originally developed the community?', a: 'The Ritz-Carlton Development Corporation built the homes from 2002 through 2006. The club opened as The Ritz-Carlton Golf Club & Spa, Jupiter.' },
  { q: 'Is Ritz-Carlton still involved?', a: 'No. The club changed hands in 2012, and the Ritz-Carlton management agreements with the Eagle Tree associations ended in September 2014.' },
  { q: 'How many homes are in Eagle Tree?', a: '82 private homes, by the association’s count, which matches the county’s single-family parcels in the community.' },
  { q: 'What are the three home collections?', a: 'The Villas on White Pelican Way, the Residences on Red Hawk Drive and the Estates on Bald Eagle Drive.' },
  { q: 'Where are the Villas?', a: `On White Pelican Way, between two bodies of water south of the preserve. There are ${COUNTS.villas.count}, about 2,100 to 2,950 sq ft by the association’s description.` },
  { q: 'What are the Red Hawk Drive homes like?', a: `The ${COUNTS.residences.count} Residences, about 3,600 to 4,500 sq ft, mostly four or five bedrooms with a first-floor primary suite, with large pool areas and cabana patios.` },
  { q: 'How are the Estates different?', a: 'They are the largest homes, on Bald Eagle Drive, with up to six bedrooms and four-car garages by the association’s description, and larger minimums for two-story homes under the design rules.' },
  { q: 'Is club membership mandatory?', a: 'No. The association states there is no requirement for a homeowner to belong to the adjoining golf club.' },
  { q: 'Can I buy a home without joining the club?', a: 'Yes. Owning a home does not by itself give you golf, dining, spa, fitness, tennis or pool use at the club. Those come with a membership the club must approve.' },
  { q: 'What membership categories are listed?', a: 'Full Golf, Junior Golf (under 40), Corporate and Social & Spa. Social & Spa includes limited golf access.' },
  { q: 'What are the initiation fees?', a: 'The club does not publish them on its membership page, and figures posted elsewhere can be out of date. Ask us and we will help you request the current schedule. Confirm directly with the club.' },
  { q: 'What are the annual club dues?', a: 'Also not published. Request the current dues, any capital charge, minimums and tax for the category you want.' },
  { q: 'Is there a wait list?', a: 'No current availability or wait-list status is published. This needs direct confirmation from the club.' },
  { q: 'What are the association fees?', a: 'They differ by collection. The schedule we found is from 2020, so we do not print it. Request the current schedule before you write an offer.' },
  { q: 'Is maintenance included?', a: 'Landscaping on home lots is maintained by the association, and its 2019 package also describes pool service, exterior inspections and garbage collection as included. Owners maintain the house itself. Confirm the current list.' },
  { q: 'Is vacant-home management available?', a: 'The package describes vacant-home inspections for a fee, with residential coordinators and engineers who work for the association. Confirm current scope and rates.' },
  { q: 'Who designed the golf course?', a: 'Jack Nicklaus. It is a Nicklaus Signature course that opened in fall 2002.' },
  { q: 'How long is the course?', a: 'The club publishes 7,531 yards, par 72. Other published figures are shorter, so ask for the current scorecard.' },
  { q: 'What practice facilities are there?', a: 'A learning center with a range, putting greens and a short-game area, instruction with TrackMan and video, and True Spec club fitting. Access depends on membership.' },
  { q: 'Do members have access to other Trump golf clubs?', a: 'The club advertises member access to 18 Trump Golf properties. Eligibility, reservations, costs and guest rules are not published and need confirmation.' },
  { q: 'Are there guest accommodations?', a: 'The club describes four guest villas of about 800 sq ft and a suite of about 1,777 sq ft for members and their guests. Rates and booking rules need confirmation.' },
  { q: 'Are the Eagle Tree Villas the same as the club’s guest villas?', a: 'No. The Eagle Tree Villas are privately owned homes. The guest villas belong to the club’s accommodations, and the condominium and residence-club units are a third, separate thing.' },
  { q: 'Is there tennis and a spa?', a: 'Yes, at the club: lighted Har-Tru courts, a fitness center and motion studio, and a spa. They require a membership that includes them.' },
  { q: 'Can I rent out my home?', a: 'With limits. The 2019 rules require approval, allow no more than two leases a year and set a four-consecutive-month minimum. Confirm the current rules. The condominium units follow their own documents.' },
  { q: 'How far is the beach?', a: 'Juno Beach Park is about 3 miles, roughly 8 minutes in free-flowing traffic, from the Donald Ross Road entrance. The community has no private beach club.' },
  { q: 'How does it compare with The Bear’s Club?', a: 'They sit side by side and both have Nicklaus golf. Eagle Tree’s membership is optional and its homes are Ritz-Carlton-built collections with association home care; The Bear’s Club requires membership with ownership and is a golf-centered club of custom homes with its own terms.' },
  { q: 'How does it compare with Admirals Cove?', a: 'Admirals Cove is much larger, with 45 holes, a marina and canal homes. Eagle Tree is 82 homes beside one course, with no marina.' },
  { q: 'Is the community gated?', a: 'Yes. The association describes a gate attended around the clock, with further gates on two of the three home streets.' },
  { q: 'Are the homes in a high-risk flood zone?', a: 'The county’s FEMA layer places all 82 home lots in zone X, outside the mapped high-risk area. Verify the address and get a flood quote.' },
]

// ── Sources ──────────────────────────────────────────────────────────────

export const SOURCES: { group: string; items: { label: string; url: string; used: string }[] }[] = [
  {
    group: 'Eagle Tree Property Owners’ Association',
    items: [
      { label: 'Home page', url: URLS.poaHome, used: 'Home count, developer, management history and staff' },
      { label: 'Our Community', url: URLS.poaCommunity, used: 'The three collections' },
      { label: 'Golf page', url: URLS.poaGolf, used: 'Optional membership and golf facilities' },
      { label: 'Information package (2019, with 2020 dues)', url: URLS.poaPackage, used: 'Services, rules, security and design rules' },
      { label: 'Property map (survey dated 2017)', url: URLS.poaMap, used: 'Neighborhood and street names' },
      { label: 'Design-review application (2025)', url: URLS.poaArb, used: 'Newer construction terms' },
    ],
  },
  {
    group: 'Trump National Golf Club Jupiter',
    items: [
      { label: 'Home page', url: URLS.clubHome, used: 'Amenities' },
      { label: 'Membership', url: URLS.clubMembership, used: 'Categories, inclusions and reciprocal statement' },
      { label: 'Golf course', url: URLS.clubGolf, used: 'Length, tees and features' },
      { label: 'Guest villas', url: URLS.clubVillas, used: 'Guest accommodations' },
      { label: 'Pool', url: URLS.clubPool, used: 'Pool area' },
      { label: 'About', url: URLS.clubAbout, used: 'Clubhouse and recognition' },
    ],
  },
  {
    group: 'Design, corporate and government records',
    items: [
      { label: 'Nicklaus Design course page', url: URLS.nicklaus, used: 'Opening and original yardage' },
      { label: 'Marriott Vacations Worldwide annual report', url: URLS.sec10k, used: 'The 2012 sale' },
      { label: 'Management termination agreement (SEC exhibit)', url: URLS.secTermination, used: 'End of Ritz-Carlton management' },
      { label: 'Town of Jupiter staff report, 2023', url: URLS.townStaffReport, used: 'Planned development history and acreage' },
      { label: 'Town of Jupiter current major projects', url: URLS.townProjects, used: 'Filed and approved changes' },
      { label: 'Timbers Jupiter', url: URLS.timbers, used: 'The residence-club side' },
    ],
  },
  {
    group: 'Maps and records',
    items: [
      { label: 'Palm Beach County parcels', url: URLS.parcels, used: 'Home counts, lot sizes and the map' },
      { label: 'Palm Beach County water bodies', url: URLS.water, used: 'The map' },
      { label: 'Palm Beach County street centerlines', url: URLS.centerline, used: 'Street names and the map' },
      { label: 'FEMA flood hazard layer (county)', url: URLS.flood, used: 'Flood zone of home lots' },
      { label: 'Palm Beach County aerial photography, 2026', url: URLS.aerial, used: 'Aerial images and amenity positions' },
      { label: 'MLS listing records via our search feed', url: 'https://search.doyouneedahome.com/', used: 'Closed and active listings' },
    ],
  },
]

export const NOT_VERIFIED: string[] = [
  'Current association dues, their billing period, capital contributions and any special assessment.',
  'Current club fees, dues, availability, wait list, refund and transfer terms.',
  'Whether the 2019 service list and rules are still in force as written.',
  'Reciprocal terms, guest rules and guest-room rates.',
  'The current scorecard yardage, tee count and Audubon status.',
  'Tennis court count and whether the approved pickleball courts have been built.',
  'Official floor plan names or architect for the homes: none were found.',
  'Spa, guest-villa and learning-center positions on the map: not pinned, because they could not be identified on the aerial.',
]
