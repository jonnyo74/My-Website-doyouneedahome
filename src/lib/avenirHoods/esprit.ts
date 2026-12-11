import type { HoodPage } from './types.ts'
import { sharedAmenityItems } from '../avenirAmenities.ts'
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
  metaTitle: 'Esprit at Avenir 55+ Homes for Sale | DO Homes Group',
  metaDescription:
    'Esprit at Avenir by Kolter Homes: a new gated 55+ community in Palm Beach Gardens. Plans, prices, clubhouse status, CDD and HOA costs, and a Regency comparison.',
  lede:
    'Kolter’s newer gated 55-plus neighborhood of 491 planned homes, with a planned private clubhouse. A new-construction neighborhood first, with resale following as homes close.',
  quickFacts: [
    { label: 'Builder', value: 'Kolter Homes', confidence: 'Verified' },
    { label: 'Pod and City record', value: 'Pod 16. Approved by the City in July 2023 for 491 age-restricted single-family homes', confidence: 'Verified' },
    { label: 'Homes', value: '491 planned per the City approval. The Community Development District’s budget counts 470, so ask the builder for the final count', confidence: 'Verified' },
    { label: 'Age rule', value: '{{bldage:esprit}}', confidence: 'Open' },
    { label: 'Plans', value: 'Eight, 1,911 to 2,776 sq ft living area, 2 to 3 bedrooms with options up to 6, per Kolter', confidence: 'Verified' },
    { label: 'Builder prices', value: '{{bldp:esprit}}, on Kolter’s plan pages', confidence: 'Verified' },
    { label: 'Gated', value: '{{bldg:esprit}}', confidence: 'Verified' },
    { label: 'Clubhouse', value: 'Planned private, residents-only clubhouse, about 31,000 sq ft per Kolter. Confirm its opening status with the builder', confidence: 'Reported' },
    { label: 'Monthly HOA', value: '{{hoa:esprit}} on recent 2026 listings. Ask for the current budget, since it may change when the clubhouse opens', confidence: 'Reported' },
    { label: 'Yearly CDD', value: '{{cdd:esprit:0}} (50 ft), {{cdd:esprit:1}} (60 ft) or {{cdd:esprit:2}} (75 ft), {{fy}}', confidence: 'Verified' },
    { label: 'Builder inventory', value: 'Posted by Kolter and it changes often. Ask us what is available now', confidence: 'Open' },
    { label: 'Resale', value: 'Very little so far, since most homes are still new from the builder', confidence: 'Verified' },
  ],
  about: [
    'Esprit is the newer of Avenir’s two gated 55-plus neighborhoods. Kolter opened its model park in late 2025 and has been building out the neighborhood and its planned private clubhouse. Much of what a buyer can choose is a home that is not built yet, or one that is under construction, and the resale record is short.',
    'That shapes the decision. In Regency, you can walk through an established clubhouse and read years of resale prices. In Esprit, you are buying a neighborhood on a builder’s schedule. Kolter describes the private clubhouse as about 31,000 square feet with a restaurant and bar, a fitness center, spa-style recovery spaces and a pool, and says it will offer more private amenities than any other 55-plus neighborhood in Avenir. That is the builder’s own description, so confirm the clubhouse’s opening status and any HOA change with Kolter before you rely on it.',
    'It also carries one of the higher District charges in Avenir. Esprit’s parcels pay about {{cdda:esprit}} a year depending on lot width, with wider lots paying more. That does not include the HOA, which was {{hoa:esprit}} a month on recent 2026 listings. Ask for the association’s current budget, since it may change when the clubhouse opens.',
    'Plan sizes here, from 1,911 to 2,776 square feet, match the plan sizes at L’Ambiance, Kolter’s all-ages neighborhood. The plans have different names, which is why a buyer comparing the two should compare sizes, not names. What differs is the neighborhood: gated 55-plus with a private clubhouse here, a smaller community with Avenir’s clubhouse there.',
  ],
  versus: [
    {
      heading: 'Esprit or Regency',
      body: 'Regency has an established clubhouse and a deep resale record, and is by Toll Brothers. Esprit has Kolter plans, a planned private clubhouse, and a higher yearly District charge. Regency’s starting price is lower. Esprit’s buyer is paying for a newer neighborhood and a clubhouse whose status should be confirmed. Read the Regency page next to this one.',
    },
    {
      heading: 'Esprit or L’Ambiance',
      body: 'Same builder and the same plan sizes. L’Ambiance is open to all ages and has a lower yearly District charge. Esprit is 55-plus and gated with a planned private clubhouse.',
    },
    {
      heading: 'Esprit or Alton and PGA National',
      body: 'These are established Palm Beach Gardens choices with different age rules and clubs. Esprit is new and in one master plan.',
    },
  ],
  homes: {
    intro:
      'Kolter offers eight plans at Esprit. Starting prices are shown where Kolter publishes them; the builder’s plan pages carry current figures, and prices change often. Ask us for the numbers on the other plans.',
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
      'Kolter describes contemporary architecture and says each plan has three exterior choices. Ask for the style names and elevations when you tour.',
    lots:
      'The District budget shows 50 ft, 60 ft and 75 ft lot classes, with 184, 284 and 2 lots. Ask which lot width a plan sits on, since Kolter’s plan pages say homesites may carry an additional cost not included in the base price.',
    features:
      'Kolter mentions open floor plans, upgraded ceiling heights, landscaped yards and hundreds of options for outdoor living and design, and lists 33 to 37 structural options on the Jordan and Sophia plans. Ask for the full standard-features list in writing.',
    officialLinks: [
      { label: 'Kolter Homes: Esprit at Avenir', url: `${K}/` },
      { label: 'Jordan plan', url: `${K}/5489/floorplan/jordan/` },
      { label: 'Sophia plan', url: `${K}/5495/floorplan/sophia/` },
    ],
  },
  amenities: {
    intro:
      'Esprit’s main amenity is a planned private clubhouse. Kolter has said Esprit homeowners can use the Great Egret Clubhouse, which is open, so confirm access terms and fees in writing.',
    items: [
      { name: 'Esprit clubhouse', text: 'Esprit’s private residents-only clubhouse is planned. Kolter describes about 31,000 sq ft with a restaurant and bar, EGYM fitness, spa and recovery spaces, a cold plunge, a resort pool and pickleball. Confirm its opening status and any HOA change with the builder.', scope: 'Neighborhood only', status: 'Under construction' },
      { name: 'Gated entry', text: 'Kolter calls it gated, with its own guardhouse. Ask about gate hours and staffing.', scope: 'Neighborhood only', status: 'Confirm' },
      ...sharedAmenityItems('esprit'),
      { name: 'Golf', text: 'Panther National and Sand Hill Crane are inside Avenir and need separate membership or play terms.', scope: 'Optional or paid' },
    ],
  },
  costs: {
    intro:
      'Esprit’s yearly District charge is well above Regency’s and L’Ambiance’s. The HOA figure comes from recent listings, and the planned clubhouse means it could change when the clubhouse opens.',
    rows: [
      { label: 'HOA dues', amount: '{{hoa:esprit}} a month ({{hoayr:esprit}} a year)', period: 'per month', note: 'Based on recent 2026 listings. Ask for the current budget, since the figure may rise once the planned clubhouse opens.', confidence: 'Reported' },
      { label: 'Community Development District (CDD), gross', amount: '{{cdd:esprit:0}} (50 ft), {{cdd:esprit:1}} (60 ft), {{cdd:esprit:2}} (75 ft)', period: 'per year', note: '{{fy}} final budget. No Avenir Clubhouse charge. On the November tax bill.', confidence: 'Verified' },
      { label: 'Property tax', amount: 'About 1.79% of assessed value', period: 'per year', note: 'Millage 17.8608 for 2025, applied to the value after purchase, before exemptions.', confidence: 'Verified' },
      { label: 'Homeowners insurance', amount: 'Varies', period: 'varies', note: 'Quote for the specific plan.', confidence: 'Open' },
      { label: 'Builder premiums', amount: 'Homesite and options', period: 'one time', note: 'Kolter says homesites may carry an additional cost not in the base price.', confidence: 'Reported' },
    ],
    lotNote: 'Lot width changes the District charge by about {{cdddiff:esprit:0:2}} a year between the 50 ft and 75 ft lots.',
    extra: [],
  },
  newConstruction: {
    intro:
      'Most Esprit buyers are buying from Kolter. Do these things in this order.',
    points: [
      { heading: 'Register before the first visit', body: 'Kolter has a realtor registration policy. Call us first so we can get the current terms and register you.' },
      { heading: 'Plan names and sizes', body: 'Kolter offers the same plan sizes at L’Ambiance under different names. Compare square footage, lot and garage, not names.' },
      { heading: 'Promotion', body: 'Kolter runs builder promotions from time to time, such as its “Make Your Move Savings Event.” Terms and end dates apply, so ask for the current offer in writing. It is a builder condition, not a savings we promise.' },
      { heading: 'Quick move-in homes', body: 'Which spec homes are available changes often and can differ between sites. We check inventory with the builder directly before you tour.' },
      { heading: 'Clubhouse timing', body: 'Ask what the contract says if the clubhouse opens later than planned, and what you pay before it opens.' },
      { heading: 'The age rule', body: 'Ask for the recorded declaration and read the occupancy section before you sign.' },
    ],
  },
  seller: {
    intro:
      'Few Esprit homes have changed hands, so a seller here has little precedent and a builder next door. That favors preparation.',
    points: [
      { heading: 'Pricing without a record', body: 'Resale history is very thin. We price from builder prices, built-in options and comparable homes elsewhere in Avenir, and say how thin the evidence is.' },
      { heading: 'Timing and the clubhouse', body: 'Once the planned clubhouse is open, buyers will weigh your home differently. We plan around it.' },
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
      'This feed shows homes the MLS lists under Esprit. A few homes filed under “Avenir” appear on the full Avenir search. Builder homes not yet in the MLS appear only on Kolter’s site.',
  },
  similar: [
    { key: 'regency', why: 'Toll’s gated 55+ neighborhood with an established clubhouse and resale record.' },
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
    { q: 'Is Esprit a 55-plus community?', a: 'Kolter describes it as a gated 55+ active-adult community and the City approved it as age-restricted. The exact occupancy rule is in the recorded declaration, so ask for it before you contract.' },
    { q: 'How many homes are planned?', a: '491 per the City approval. The District budget counts 470, so confirm the final count with Kolter.' },
    { q: 'When does the clubhouse open?', a: 'Esprit’s private clubhouse is planned, and Kolter describes about 31,000 sq ft with a restaurant, fitness, spa and pool. Ask Kolter for the current opening timeline and any HOA change.' },
    { q: 'How much do homes cost?', a: 'Kolter lists {{bldp:esprit}}. Prices change often, so check the builder’s plan pages for current figures.' },
    { q: 'What is the HOA?', a: 'Recent 2026 listings show {{hoa:esprit}} a month. Ask for the current budget, since it may change when the clubhouse opens.' },
    { q: 'What is the CDD?', a: '{{cdd:esprit:0}} to {{cdd:esprit:2}} a year depending on lot width for {{fy}}. It is on the property tax bill.' },
    { q: 'Esprit or Regency?', a: 'Regency’s clubhouse is established and it has more resale history. Esprit is newer, with a planned private clubhouse. The Regency page compares them in detail.' },
    { q: 'Are there resale homes?', a: 'Very few so far, so compare builder offers with care.' },
  ],
  sources: [
    { label: 'Kolter Homes: Esprit at Avenir', url: `${K}/`, used: 'Builder, plans, prices, 55+ description, gated, promotion' },
    { label: 'Kolter: clubhouse groundbreaking', url: 'https://www.kolterhomes.com/news/kolter-homes-breaks-ground-on-new-clubhouse-at-esprit-at-avenir-55-community-in-palm-beach-gardens', used: 'Clubhouse description and size' },
    { label: 'Kolter: grand opening', url: 'https://www.kolterhomes.com/news/kolter-homes-announces-grand-opening-of-esprit-at-avenir-palm-beach-gardens-newest-luxury-55-community', used: 'Gated 55+ description, “from the $800s,” Great Egret access' },
    { label: 'City of Palm Beach Gardens: Projects', url: 'https://www.pbgfl.gov/650/Projects-Under-Construction', used: '491 age-restricted homes, KH Esprit LLC, approval July 13, 2023' },
    { label: 'Avenir CDD {{fy}} budget', url: '{{cddurl}}', used: 'Assessments and lot classes' },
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
