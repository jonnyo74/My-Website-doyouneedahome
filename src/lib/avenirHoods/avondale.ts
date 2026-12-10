import type { HoodPage } from './types.ts'
import { hoodScope } from './scopes.ts'

// Avondale at Avenir (Pods 6, 7, 8). Sources read 2026-12-10.

const D = 'https://www.divosta.com/homes/florida/palm-beach/palm-beach-gardens/avondale-at-avenir-210634'

export const AVONDALE: HoodPage = {
  key: 'avondale',
  slug: 'avondale-avenir',
  name: 'Avondale',
  fullName: 'Avondale at Avenir',
  metaTitle: 'Avondale at Avenir Homes for Sale, Palm Beach Gardens | DO Homes Group',
  metaDescription:
    'Avondale at Avenir: DiVosta homes in a gated Palm Beach Gardens neighborhood of 390 lots. Plans, prices, HOA and CDD costs, resale and new construction with your own agent.',
  lede:
    'The most attainable new-construction neighborhood in Avenir: a gated community of 390 single-family homes by DiVosta, with a deep resale market and the builder still selling.',
  quickFacts: [
    { label: 'Builder', value: 'DiVosta Homes (a PulteGroup brand). The City record names Pulte Home Company', confidence: 'Verified' },
    { label: 'Pods and City record', value: 'Pods 6, 7 and 8. 390 single-family lots approved June 4, 2020; models amended January 13, 2022', confidence: 'Verified' },
    { label: 'Homes', value: '390 single-family homes. District parcels A-6 (245), A-7 (47) and A-8 (98)', confidence: 'Verified' },
    { label: 'Plans', value: 'Ten on DiVosta’s page: seven one-story and three two-story, about 2,019 to 2,894 sq ft', confidence: 'Verified' },
    { label: 'Series', value: 'Classic from $742,990, Estate from $925,990 (DiVosta, 2026-12-10)', confidence: 'Verified' },
    { label: 'Lots', value: 'No zero-lot-line homes (DiVosta). Aggregators report 50 and 70 ft lots; DiVosta does not state widths', confidence: 'Reported' },
    { label: 'Gated', value: 'Yes (DiVosta). Staffing is not stated', confidence: 'Verified' },
    { label: 'Age restriction', value: 'None found. Marketed to all ages', confidence: 'Verified' },
    { label: 'Monthly HOA', value: '$335 on a 2026 listing. No association statement found', confidence: 'Reported' },
    { label: 'Yearly CDD', value: '$5,917.89 (parcel A-6) or $6,149.89 (A-7 and A-8), FY 2026/27', confidence: 'Verified' },
    { label: 'Neighborhood amenities', value: 'None of its own found. Uses the Avenir clubhouse amenities', confidence: 'Open' },
    { label: 'New and resale', value: 'Both. DiVosta has five quick move-in homes and the MLS has a deep resale record', confidence: 'Verified' },
  ],
  about: [
    'Avondale is where many buyers start in Avenir. DiVosta builds it in two series, Classic and Estate, and most plans are one story. Prices on the builder’s own page start in the low $700,000s, the lowest builder entry we found among Avenir neighborhoods open to all ages, and the neighborhood has one of the deepest sold records in Avenir.',
    'It is also a neighborhood where the details are worth checking. DiVosta’s page says “no CDD debt,” while the District’s budget charges Avondale parcels about $5,900 to $6,100 a year, which includes debt service. We follow the District’s budget because it is the document that produces the tax bill. That charge, plus an HOA, is why a monthly payment here is higher than the price alone suggests.',
    'Avondale has no private clubhouse of its own that we could confirm. DiVosta’s amenity list is Avenir’s clubhouse: resort pool, tennis, pickleball, fitness, event hall and trails. The District budget includes Avondale parcels in the Avenir Clubhouse assessment, which is consistent with that.',
    'Because the builder is still selling and homes are resold at the same time, the useful question is not whether to buy new or resale. It is which one fits your timing and your budget at a given moment. The MLS shows builder inventory and resale homes in the same price band here, which makes the comparison practical.',
  ],
  versus: [
    {
      heading: 'Avondale or Apex',
      body: 'Apex starts higher and runs larger, with GL Homes plans up to 5,500 square feet and a lower District charge. Avondale starts lower. If your budget is under about $1.1 million, Avondale is where Avenir’s new-construction options are.',
    },
    {
      heading: 'Avondale or Solana Bay',
      body: 'Both are gated and have builder activity. Solana Bay’s homes are generally higher priced, and its builder describes most homesites as on the water. Avondale’s are more numerous and more varied in size and price.',
    },
    {
      heading: 'Avondale or L’Ambiance',
      body: 'Kolter’s L’Ambiance is smaller, at 144 homes, and its District charge is lower at about $3,400 a year. Avondale’s plans run a little larger. Compare the all-in monthly cost, not the price.',
    },
  ],
  homes: {
    intro:
      'DiVosta lists ten plans in two series. Prices are the “starting from” figures on its community page on December 10, 2026, before lot, options and elevation. Bath counts differ between the list page and plan pages for several plans, so confirm them on the plan you like.',
    collections: [
      { name: 'Mainstay (Classic)', detail: '1 story, 3 bed, 2 bath, 2-car, 2,095+ sq ft. From $742,990', status: 'Current', confidence: 'Verified', url: D },
      { name: 'Mystique (Classic)', detail: '1 story, 2 to 4 bed, 2 to 3 bath, 2-car, 2,019+ sq ft. From $764,990', status: 'Current', confidence: 'Verified', url: D },
      { name: 'Prestige (Classic)', detail: '1 story, 2 to 3 bed, 2-car, 2,080+ sq ft. From $772,990', status: 'Current', confidence: 'Verified', url: D },
      { name: 'Fifth Avenue (Classic)', detail: '2 stories, 3 to 4 bed, 2-car, 2,523 sq ft. From $818,990', status: 'Current', confidence: 'Verified', url: D },
      { name: 'Riverwalk (Classic)', detail: '2 stories, 4 bed, 2-car, 2,679 sq ft. From $848,990', status: 'Current', confidence: 'Verified', url: D },
      { name: 'Whitestone (Classic)', detail: '2 stories, 4 to 5 bed, 2-car, 2,894 sq ft. From $860,990', status: 'Current', confidence: 'Verified', url: D },
      { name: 'Stardom (Estate)', detail: '1 story, 2 to 3 bed, 2 to 3-car, 2,269+ sq ft. From $925,990', status: 'Current', confidence: 'Verified', url: D },
      { name: 'Stellar (Estate)', detail: '1 story, 3 bed, 2 to 3-car, 2,523+ sq ft. From $975,990', status: 'Current', confidence: 'Verified', url: D },
      { name: 'Reverence (Estate)', detail: '1 story, 3 bed, 2-car, 2,669+ sq ft. From $996,990', status: 'Current', confidence: 'Verified', url: D },
      { name: 'Renown (Estate)', detail: '1 story, 3 bed, 3-car, 2,808+ sq ft. From $1,036,990', status: 'Current', confidence: 'Verified', url: `${D}/renown-695010` },
      { name: 'Millstone', detail: 'Named in DiVosta’s feature text but not in its current plan list. Third-party sites mention up to 3,427 sq ft', status: 'Unconfirmed', confidence: 'Open' },
    ],
    styles:
      'DiVosta’s plan galleries show exterior codes (CO, CR, FM and MD) without style names. It lists stucco exteriors and concrete roof tile, with metal-roof accents on modern elevations. Ask the sales team which elevations a given homesite allows.',
    lots:
      'DiVosta says no zero-lot-line homes, and shows lake views and a “conservation view” homesite. Third-party listings say 50 and 70 ft lots. Counts and premiums for water or preserve lots are not published.',
    features:
      'On a plan page DiVosta lists steel-reinforced concrete block construction, engineered trusses with hurricane tie-downs, impact-resistant windows and doors, 10-foot-8-inch ceilings on one-story plans, KitchenAid appliances, a tankless water heater and a transferable limited warranty. Those lines are merged across plan variants, so ask for the spec sheet for your plan.',
    officialLinks: [
      { label: 'DiVosta: Avondale at Avenir', url: D },
      { label: 'Renown plan', url: `${D}/renown-695010` },
    ],
  },
  amenities: {
    intro:
      'DiVosta lists a long set of amenities for Avondale. They match the Avenir clubhouse list, so they are shared, not exclusive. We found no amenity that belongs only to Avondale.',
    items: [
      { name: 'Gated entry', text: 'DiVosta calls Avondale a gated new community. Whether it is guarded or keypad-only is not stated.', scope: 'Neighborhood only', status: 'Confirm' },
      { name: 'Avenir clubhouse amenities', text: 'Heated pool with waterfalls, lap pool, spa, eight tennis courts, six pickleball courts, fitness center, event hall, kids zone, event lawns and trails, as listed by DiVosta and the developer for the 16,000 sq ft clubhouse.', scope: 'Avenir community-wide', status: 'Open' },
      { name: 'Working farm, dog park and trails', text: 'Avenir-wide features listed with the clubhouse.', scope: 'Avenir community-wide' },
      { name: 'Great Egret Clubhouse', text: 'Described as serving western neighborhoods. Avondale’s access is not stated.', scope: 'Avenir community-wide', status: 'Confirm' },
      { name: 'Clubhouse dues and guest rules', text: 'The District publishes a fee schedule. Avondale parcels pay the clubhouse lines through the District, so ask what else residents pay.', scope: 'Not included', status: 'Confirm' },
    ],
  },
  costs: {
    intro:
      'Avondale’s monthly cost is higher than its price suggests, mostly because of the district charge. HOA is a listing-reported figure.',
    rows: [
      { label: 'HOA dues', amount: '$335 a month ($4,020 a year)', period: 'per month', note: 'One 2026 listing. Not an association statement. What it covers is not confirmed.', confidence: 'Reported' },
      { label: 'Community Development District (CDD), gross', amount: '$5,917.89 (A-6) or $6,149.89 (A-7, A-8)', period: 'per year', note: 'FY 2026/27 final budget. Includes the Avenir Clubhouse lines and a 2019-series bond. On the November tax bill.', confidence: 'Verified' },
      { label: 'Property tax', amount: 'About 1.79% of assessed value', period: 'per year', note: 'Millage 17.8608 for 2025, applied to the value after purchase, before exemptions.', confidence: 'Verified' },
      { label: 'Homeowners insurance', amount: 'Varies', period: 'varies', note: 'Ask for quotes on the specific plan. New one-story block homes with impact glass price differently from older ones.', confidence: 'Open' },
      { label: 'Landscaping and internet', amount: 'Not confirmed', period: 'varies', note: 'Ask whether yard maintenance and bulk services are in the HOA.', confidence: 'Open' },
      { label: 'Builder premiums', amount: 'Lot, options and design studio', period: 'one time', note: 'Premiums are not published.', confidence: 'Open' },
    ],
    lotNote: 'Parcel A-6 pays $232 a year less than parcels A-7 and A-8. Find out which parcel a specific lot is on.',
    hoaMonthly: 335,
    hoaAsOf: '2026, listing-reported',
    clubhouseCharged: true,
    extra: [
      { heading: '“No CDD debt” and the budget', body: 'DiVosta’s page lists “no CDD debt.” The District’s FY 2026/27 budget includes about $2,300 to $2,550 in debt service plus the clubhouse debt for Avondale parcels. If you are quoted both, ask the builder to explain the difference in writing.' },
    ],
  },
  newConstruction: {
    intro:
      'DiVosta is still selling in Avondale. The decisions to make before you sign are the same as any builder purchase, and the order matters.',
    points: [
      { heading: 'Register before you walk in', body: 'We could not find DiVosta or PulteGroup’s agent policy for Avondale. Call us before your first visit so we can confirm it and register you.' },
      { heading: 'Quick move-in homes', body: 'On December 10, 2026 DiVosta listed five quick move-ins from $856,945 to $1,100,640, available February to April 2027. Classic homes showed “$60,000 in savings” and Estate homes showed “$75,000 in savings,” plus special financing. Those are builder conditions and can change; read the terms.' },
      { heading: 'Base price versus finished price', body: 'A starting price excludes the homesite and options. Ask for a written total.' },
      { heading: 'Compare to resale', body: 'In a neighborhood this size, a resale home of the same plan can be available sooner and cheaper. We compare before you decide.' },
      { heading: 'Timeline', body: 'Quick move-ins show 2027 dates. Not-yet-built homes need a contract completion date and a plan for slippage.' },
    ],
  },
  seller: {
    intro:
      'In Avondale you compete with the builder’s quick move-ins and incentives, and with many neighbors. Pricing is the whole game.',
    points: [
      { heading: 'Price against the builder’s total', body: 'Buyers see DiVosta’s savings and financing before they see your listing. Your price has to account for that.' },
      { heading: 'Plan and lot position', body: 'A one-story Estate plan on a lake lot and a Classic plan on an interior lot are different markets.' },
      { heading: 'Sold record', body: 'Avondale has a deep sold record, which helps. We use plan-level comparables.' },
      { heading: 'Show what you added', body: 'A pool, screened lanai and landscaping count. Gather permits and receipts.' },
    ],
  },
  listings: {
    scope: hoodScope('avondale'),
    bands: [
      ['Under $800K', undefined, 800000],
      ['$800K to $1M', 800000, 1000000],
      ['$1M to $1.3M', 1000000, 1300000],
      ['$1.3M and up', 1300000, undefined],
    ],
    note:
      'This feed shows homes the MLS names for Avondale. A few homes filed only under “Avenir” appear on the full Avenir search.',
  },
  similar: [
    { key: 'apex', why: 'Larger GL Homes plans and a lower District charge.' },
    { key: 'lambiance', why: 'Kolter’s smaller neighborhood with a lower yearly charge.' },
    { key: 'solana-bay', why: 'Gated, water-oriented, a little higher in price.' },
    { key: 'regency', why: 'Toll’s 55+ neighborhood with its own clubhouse, if age fits.' },
  ],
  crossLinks: [
    { href: '/communities/palm-beach-gardens', label: 'Palm Beach Gardens', text: 'The city around Avenir.' },
    { href: '/communities/alton', label: 'Alton', text: 'The neighboring master-planned community.' },
    { href: '/communities/pga-national', label: 'PGA National', text: 'Established resales at a similar price.' },
  ],
  faqs: [
    { q: 'Who builds Avondale?', a: 'DiVosta Homes, a PulteGroup brand. The City record names Pulte Home Company. We found no other builder.' },
    { q: 'How many homes are in Avondale?', a: '390 single-family homes across Pods 6, 7 and 8. The District counts 245, 47 and 98 by parcel.' },
    { q: 'What does a new home cost?', a: 'DiVosta lists Classic plans from $742,990 and Estate plans from $925,990 before lot and options. Quick move-ins were $856,945 to $1,100,640 on December 10, 2026.' },
    { q: 'What is the CDD?', a: '$5,917.89 a year on parcel A-6 and $6,149.89 on A-7 and A-8 for FY 2026/27. It includes debt service and the Avenir Clubhouse lines.' },
    { q: 'DiVosta says “no CDD debt.” Is that right?', a: 'The District’s budget shows debt service for Avondale parcels. Use the budget and ask the builder to reconcile its page with it.' },
    { q: 'What is the HOA?', a: 'A 2026 listing shows $335 a month. We did not find an association statement, and what it covers is not confirmed.' },
    { q: 'Is Avondale 55 and over?', a: 'No. It is not age restricted. See Regency at Avenir or Esprit for 55-plus neighborhoods.' },
    { q: 'Should I buy new or resale?', a: 'Both are available. We compare an actual builder quote with resale sales of the same plan before you decide.' },
  ],
  sources: [
    { label: 'DiVosta: Avondale at Avenir', url: D, used: 'Builder, plans, prices, quick move-ins, gated, amenities list, features' },
    { label: 'DiVosta: Renown plan', url: `${D}/renown-695010`, used: 'Standard features and story counts' },
    { label: 'City of Palm Beach Gardens: Projects', url: 'https://www.pbgfl.gov/650/Projects-Under-Construction', used: 'Pulte Home Company, 390 lots, approvals' },
    { label: 'Avenir CDD FY 2026/27 budget', url: 'https://avenircdd.org/wp-content/uploads/2026/10/AVR-Final-Budget-2026-2027.pdf', used: 'Parcel unit counts, assessments, debt and clubhouse lines' },
    { label: 'Avenir clubhouses', url: 'https://avenirpbg.com/clubhouses/', used: 'Clubhouse amenity list. Developer marketing' },
  ],
  notVerified: [
    'The Avondale HOA amount and what it covers. We have a listing figure.',
    'When sales began and the first closing date. A February grand opening is reported without a year.',
    'Lot widths by plan and how many homesites are lake or preserve lots.',
    'Style names behind DiVosta’s elevation codes.',
    'Clubhouse access terms and any resident fees beyond the District.',
    'PulteGroup’s broker registration and cooperation terms for Avondale.',
    'Whether Millstone is still offered, and the largest plan size (DiVosta 2,894 sq ft versus third-party 3,427).',
    'School assignment for a specific address.',
  ],
  reviewed: 'December 10, 2026',
  reviewedIso: '2026-12-10',
}
