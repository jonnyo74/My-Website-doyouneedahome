import type { HoodPage } from './types.ts'
import { hoodScope } from './scopes.ts'

// Esprit at Avenir (Pod 16). Sources read 2026-12-10.

const K = 'https://www.kolterhomes.com/new-homes/palm-beach-gardens-florida-active-adult-esprit-avenir'

const plan = (name: string, id: string, slug: string, detail: string) => ({
  name, detail, status: 'Current' as const, confidence: 'Verified' as const, url: `${K}/${id}/floorplan/${slug}/`,
})

export const ESPRIT: HoodPage = {
  key: 'esprit',
  slug: 'esprit-avenir',
  name: 'Esprit',
  fullName: 'Esprit at Avenir',
  metaTitle: 'Esprit at Avenir Homes for Sale, Palm Beach Gardens 55+ | DO Homes Group',
  metaDescription:
    'Esprit at Avenir by Kolter Homes: a new gated 55+ community in Palm Beach Gardens. Plans, prices, clubhouse status, CDD and HOA costs, and how it compares with Regency.',
  lede:
    'Kolter’s newer gated 55-plus neighborhood of 491 planned homes, with a private clubhouse under construction. Mostly new construction today, and little resale yet.',
  quickFacts: [
    { label: 'Builder', value: 'Kolter Homes (applicant on the City record: KH Esprit LLC)', confidence: 'Verified' },
    { label: 'Pod and City record', value: 'Pod 16. 491 age-restricted single-family homes approved July 13, 2023', confidence: 'Verified' },
    { label: 'Homes', value: '491 planned (City). The District budget counts 470, and the difference is unexplained', confidence: 'Verified' },
    { label: 'Age rule', value: 'Kolter says “55+ active adult community.” The occupancy rule was not in anything we could read', confidence: 'Open' },
    { label: 'Plans', value: 'Eight, 1,911 to 2,776 sq ft living area, 2 to 3 bedrooms with options up to 6 (Kolter)', confidence: 'Verified' },
    { label: 'Builder prices', value: 'Jordan from $857,990 and Sophia from $1,179,990 on their plan pages. Kolter says “from the $800s”', confidence: 'Verified' },
    { label: 'Gated', value: 'Yes (Kolter). Guard staffing is not stated', confidence: 'Verified' },
    { label: 'Clubhouse', value: 'Private, residents-only, 31,000 sq ft per Kolter. Under construction since March 2026. One listing site says 25,000 sq ft', confidence: 'Reported' },
    { label: 'Monthly HOA', value: '$515 on two 2026 listings. Kolter states none', confidence: 'Reported' },
    { label: 'Yearly CDD', value: '$4,879.69 (50 ft), $5,571.69 (60 ft) or $6,608.69 (75 ft), FY 2026/27', confidence: 'Verified' },
    { label: 'Quick move-in homes', value: 'None listed by Kolter on December 10, 2026', confidence: 'Verified' },
    { label: 'Resale', value: 'Very little so far. The MLS shows one closed sale', confidence: 'Verified' },
  ],
  about: [
    'Esprit is the newer of Avenir’s two gated 55-plus neighborhoods. Kolter opened its model park in late 2025 and broke ground on the neighborhood’s private clubhouse in March 2026. Most of what you can buy today is a home that is not built yet, or one that is under construction, and the resale record is nearly empty.',
    'That shapes the decision. In Regency, you can walk through an open clubhouse and read years of resale prices. In Esprit, you are buying a neighborhood on a schedule. Kolter says the clubhouse will be 31,000 square feet with a restaurant and bar, a fitness center, spa-style recovery spaces and a pool, and says it will offer more private amenities than any other 55-plus neighborhood in Avenir. That is a marketing claim, and we cannot verify it. The clubhouse is under construction and not open.',
    'It also carries one of the higher District charges in Avenir. Esprit’s parcels pay about $4,900 to $6,600 a year depending on lot width, with wider lots paying more. That does not include the HOA, which was $515 a month on the two 2026 listings we could find. Neither figure comes from Kolter.',
    'Plan sizes here, from 1,911 to 2,776 square feet, match the plan sizes at L’Ambiance, Kolter’s all-ages neighborhood. The plans have different names, which is why a buyer comparing the two should compare sizes, not names. What differs is the neighborhood: gated 55-plus with a private clubhouse here, a smaller community with Avenir’s clubhouse there.',
  ],
  versus: [
    {
      heading: 'Esprit or Regency',
      body: 'Regency has an open clubhouse and a deep resale record, and is by Toll Brothers. Esprit has Kolter plans, a clubhouse that is not open, and a higher yearly District charge. Regency’s starting price is lower. Esprit’s buyer is paying for a newer neighborhood and a clubhouse not yet open. Read the Regency page next to this one.',
    },
    {
      heading: 'Esprit or L’Ambiance',
      body: 'Same builder and the same plan sizes. L’Ambiance is open to all ages and has a lower yearly District charge. Esprit is 55-plus and gated with its own clubhouse under construction.',
    },
    {
      heading: 'Esprit or Alton and PGA National',
      body: 'These are established Palm Beach Gardens choices with different age rules and clubs. Esprit is new and in one master plan.',
    },
  ],
  homes: {
    intro:
      'Kolter lists eight plans on its Esprit page. We read the Jordan and Sophia plan pages in full. Prices for the other six plans were not on pages we could read, and third-party prices differ from Kolter’s, so we show Kolter’s only.',
    collections: [
      plan('Gina', '5818', 'gina', '2 bed (up to 4), 2 bath, 2-car, 1,911 living sq ft. New plan, announced July 2026'),
      plan('Jordan', '5489', 'jordan', '2 bed (up to 4), flex room, 2 bath, 2-car, 1,968 living sq ft. One story with optional second floor. From $857,990'),
      plan('Leslie', '5490', 'leslie', '3 bed (up to 5), flex room, 3 bath, 2-car, 2,129 living sq ft'),
      plan('Madeline', '5491', 'madeline', '3 bed (up to 4), flex room, 3 bath, 2-car, 2,289 living sq ft'),
      plan('Noelle', '5819', 'noelle', '3 bed (up to 4), 3 bath, 3-car, 2,363 living sq ft. New plan, announced July 2026'),
      plan('Priscilla', '5492', 'priscilla', '3 bed (up to 6), flex room, 3 bath, 3-car, 2,490 living sq ft'),
      plan('Rebecca', '5494', 'rebecca', '3 bed (up to 5), flex room, 3.5 bath, 2-car, 2,586 living sq ft'),
      plan('Sophia', '5495', 'sophia', '3 bed (up to 5), flex room, 3.5 bath, 2-car plus 1-car split garage, 2,776 living sq ft. One story with optional second floor. From $1,179,990'),
    ],
    styles:
      'Kolter describes contemporary architecture and says each plan has three exterior choices. The names of the styles were not on the pages we read.',
    lots:
      'The District budget shows 50 ft, 60 ft and 75 ft lot classes, with 184, 284 and 2 lots. Kolter does not publish widths, and its plan pages say homesites may carry an additional cost not included in the base price.',
    features:
      'Kolter mentions open floor plans, upgraded ceiling heights, landscaped yards and hundreds of options for outdoor living and design, and lists 33 to 37 structural options on the two plans we read. A full standard-features list was not available. Ask for it.',
    officialLinks: [
      { label: 'Kolter Homes: Esprit at Avenir', url: `${K}/` },
      { label: 'Jordan plan', url: `${K}/5489/floorplan/jordan/` },
      { label: 'Sophia plan', url: `${K}/5495/floorplan/sophia/` },
    ],
  },
  amenities: {
    intro:
      'Esprit’s main amenity is a private clubhouse that is not open yet. The Great Egret Clubhouse nearby is described by Kolter as available to residents, but terms and fees are not published.',
    items: [
      { name: 'Esprit clubhouse', text: 'Private and residents-only, 31,000 sq ft per Kolter, with a restaurant and bar, EGYM fitness, spa and recovery spaces, a cold plunge, a resort pool and pickleball. Construction began in March 2026. A broker source suggested completion in late 2027, which is not confirmed. One listing site says 25,000 sq ft.', scope: 'Neighborhood only', status: 'Under construction' },
      { name: 'Gated entry', text: 'Kolter calls it gated. The City amendment shows its own guardhouse. Hours are not stated.', scope: 'Neighborhood only', status: 'Confirm' },
      { name: 'Great Egret Clubhouse', text: 'Kolter’s grand-opening release says residents have access to the nearby Great Egret Clubhouse. Access terms and fees are not published.', scope: 'Avenir community-wide', status: 'Confirm' },
      { name: 'Golf', text: 'Panther National and Sand Hill Crane are inside Avenir and need separate membership or play terms.', scope: 'Optional or paid' },
    ],
  },
  costs: {
    intro:
      'Esprit’s yearly District charge is well above Regency’s and L’Ambiance’s. The HOA is a listing figure, and the clubhouse is not open yet, so the HOA could change when it opens.',
    rows: [
      { label: 'HOA dues', amount: '$515 a month ($6,180 a year)', period: 'per month', note: 'Two 2026 listings. Kolter states none. One broker source suggested the figure may rise once the clubhouse opens, which is not confirmed.', confidence: 'Reported' },
      { label: 'Community Development District (CDD), gross', amount: '$4,879.69 (50 ft), $5,571.69 (60 ft), $6,608.69 (75 ft)', period: 'per year', note: 'FY 2026/27 final budget. No Avenir Clubhouse charge. On the November tax bill.', confidence: 'Verified' },
      { label: 'Property tax', amount: 'About 1.79% of assessed value', period: 'per year', note: 'Millage 17.8608 for 2025, applied to the value after purchase, before exemptions.', confidence: 'Verified' },
      { label: 'Homeowners insurance', amount: 'Varies', period: 'varies', note: 'Quote for the specific plan.', confidence: 'Open' },
      { label: 'Builder premiums', amount: 'Homesite and options', period: 'one time', note: 'Kolter says homesites may carry an additional cost not in the base price.', confidence: 'Reported' },
    ],
    lotNote: 'Lot width changes the District charge by more than $1,700 a year between the 50 ft and 75 ft lots.',
    hoaMonthly: 515,
    hoaAsOf: '2026, listing-reported',
    clubhouseCharged: false,
    extra: [],
  },
  newConstruction: {
    intro:
      'Most Esprit buyers are buying from Kolter. Do these things in this order.',
    points: [
      { heading: 'Register before the first visit', body: 'Kolter’s site links a realtor policy, but its text was not available to us. Call us first so we can get the current terms and register you.' },
      { heading: 'Plan names and sizes', body: 'Kolter repeats plan sizes at L’Ambiance under different names. Compare square footage, lot and garage, not names.' },
      { heading: 'Promotion', body: 'Kolter showed a “Make Your Move Savings Event” of up to $100,000, expiring December 31, 2026, with terms. That is a builder condition, not a savings we promise.' },
      { heading: 'No quick move-ins listed', body: 'Kolter showed none on December 10, 2026. Third-party sites show spec homes, which may differ. We check inventory with the builder directly.' },
      { heading: 'Clubhouse timing', body: 'Ask what the contract says if the clubhouse opens later than planned, and what you pay while it is closed.' },
      { heading: 'The age rule', body: 'Read the declaration’s occupancy section before you sign.' },
    ],
  },
  seller: {
    intro:
      'Few Esprit homes have changed hands, so a seller here has little precedent and a builder next door. That favors preparation.',
    points: [
      { heading: 'Pricing without a record', body: 'There is one closed sale in the MLS. We price from builder prices, built-in options and comparable homes elsewhere in Avenir, and say how thin the evidence is.' },
      { heading: 'Timing and the clubhouse', body: 'When the clubhouse opens, buyers will weigh your home differently. We plan around it.' },
      { heading: 'Document upgrades', body: 'Structural options and outdoor living add value. Keep contracts and permits.' },
    ],
  },
  listings: {
    scope: hoodScope('esprit'),
    seniorOnly: true,
    bands: [
      ['Under $1M', undefined, 1000000],
      ['$1M to $1.3M', 1000000, 1300000],
      ['$1.3M and up', 1300000, undefined],
    ],
    note:
      'This feed shows homes the MLS names for Esprit. A few homes filed under “Avenir” appear on the full Avenir search. Builder homes not yet in the MLS appear only on Kolter’s site.',
  },
  similar: [
    { key: 'regency', why: 'Toll’s gated 55+ neighborhood with an open clubhouse and resale record.' },
    { key: 'lambiance', why: 'Kolter’s all-ages neighborhood with the same plan sizes.' },
    { key: 'avondale', why: 'All-ages and lower priced.' },
    { key: 'solana-bay', why: 'Gated and water-oriented, all ages.' },
  ],
  crossLinks: [
    { href: '/communities/regency-avenir', label: 'Regency at Avenir', text: 'The other gated 55+ neighborhood in Avenir. Compare clubhouse and cost.' },
    { href: '/communities/palm-beach-gardens', label: 'Palm Beach Gardens', text: 'The city around Avenir.' },
    { href: '/communities/alton', label: 'Alton', text: 'The neighboring master-planned community.' },
  ],
  faqs: [
    { q: 'Is Esprit a 55-plus community?', a: 'Kolter describes it as a gated 55+ active-adult community and the City calls it age-restricted. The occupancy rule is in the recorded declaration, which we could not read.' },
    { q: 'How many homes are planned?', a: '491 per the City. The District budget counts 470. We use the City figure and flag the difference.' },
    { q: 'When does the clubhouse open?', a: 'Construction began in March 2026. A broker source suggested late 2027. Kolter’s own timing is not on pages we could read.' },
    { q: 'How much do homes cost?', a: 'Kolter lists the Jordan from $857,990 and the Sophia from $1,179,990, and describes prices as from the $800s. Other sites show different numbers.' },
    { q: 'What is the HOA?', a: 'Two 2026 listings show $515 a month. Kolter states none.' },
    { q: 'What is the CDD?', a: '$4,879.69 to $6,608.69 a year depending on lot width for FY 2026/27. It is on the property tax bill.' },
    { q: 'Esprit or Regency?', a: 'Regency has an open clubhouse and more history. Esprit is newer, with a clubhouse under construction. The Regency page compares them in detail.' },
    { q: 'Are there resale homes?', a: 'Very few. The MLS shows one closed sale, so compare builder offers with care.' },
  ],
  sources: [
    { label: 'Kolter Homes: Esprit at Avenir', url: `${K}/`, used: 'Builder, plans, prices, 55+ description, gated, promotion' },
    { label: 'Kolter: clubhouse groundbreaking', url: 'https://www.kolterhomes.com/news/kolter-homes-breaks-ground-on-new-clubhouse-at-esprit-at-avenir-55-community-in-palm-beach-gardens', used: 'Clubhouse description and size' },
    { label: 'Kolter: grand opening', url: 'https://www.kolterhomes.com/news/kolter-homes-announces-grand-opening-of-esprit-at-avenir-palm-beach-gardens-newest-luxury-55-community', used: 'Gated 55+ description, “from the $800s,” Great Egret access' },
    { label: 'City of Palm Beach Gardens: Projects', url: 'https://www.pbgfl.gov/650/Projects-Under-Construction', used: '491 age-restricted homes, KH Esprit LLC, approval July 13, 2023' },
    { label: 'Avenir CDD FY 2026/27 budget', url: 'https://avenircdd.org/wp-content/uploads/2026/10/AVR-Final-Budget-2026-2027.pdf', used: 'Assessments and lot classes' },
  ],
  notVerified: [
    'The exact 55-plus rule and guest or visitor limits.',
    'The HOA amount, what it covers, and any change when the clubhouse opens.',
    'The clubhouse opening date and its size (31,000 versus 25,000 sq ft).',
    'Prices for six of the eight plans, and the standard-features list.',
    'Lot widths by plan and homesite premiums.',
    'Why the District counts 470 lots against the City’s 491.',
    'Access terms for the Great Egret Clubhouse, and Kolter’s broker policy.',
    'School assignment for a specific address.',
  ],
  reviewed: 'December 10, 2026',
  reviewedIso: '2026-12-10',
}
