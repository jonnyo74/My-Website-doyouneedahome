import type { HoodPage } from './types.ts'
import { hoodScope } from './scopes.ts'

// Solana Bay at Avenir (Pod 9). Sources read 2026-12-10.

const A = 'https://akelhomes.com/solana-bay'

export const SOLANA_BAY: HoodPage = {
  key: 'solana-bay',
  slug: 'solana-bay-avenir',
  name: 'Solana Bay',
  fullName: 'Solana Bay at Avenir',
  metaTitle: 'Solana Bay at Avenir Homes for Sale, Palm Beach Gardens | DO Homes Group',
  metaDescription:
    'Solana Bay at Avenir: Akel Homes in a gated Palm Beach Gardens neighborhood of 118 lots, many on the water. Plans, prices, HOA and CDD costs, live listings, new and resale.',
  lede:
    'Akel Homes’ gated neighborhood of 118 single-family homes on and around Avenir’s largest lake, mostly built, with a few builder homes left and a growing resale record.',
  quickFacts: [
    { label: 'Builder', value: 'Akel Homes (builder site and 2023 builder release)', confidence: 'Verified' },
    { label: 'Pod and City record', value: 'Pod 9. Approved March 3, 2022', confidence: 'Verified' },
    { label: 'Homes', value: '118 single-family homes. About 84 carried a home on the county roll', confidence: 'Verified' },
    { label: 'Plans', value: 'Akel’s page shows three now: Laguna (2,449 A/C sq ft), Redondo (2,527) and Malibu (2,680). Earlier releases mention up to twelve', confidence: 'Reported' },
    { label: 'Sold out', value: 'Redondo and Malibu show “Sold Out” on the builder’s page', confidence: 'Verified' },
    { label: 'Builder prices', value: 'Navigation says “from $1.2 million.” One quick move-in Laguna at $1,324,290', confidence: 'Verified' },
    { label: 'Gated', value: 'Yes, with a grand entry that has three cascading water features (builder release, 2023)', confidence: 'Verified' },
    { label: 'Water', value: 'Akel describes 70% of homesites as on the water, on the shore of Avenir’s largest lake', confidence: 'Reported' },
    { label: 'Age restriction', value: 'None found', confidence: 'Open' },
    { label: 'Monthly HOA', value: '$258 on a 2026 listing. Akel states none', confidence: 'Reported' },
    { label: 'Yearly CDD', value: '$5,293.20 gross, FY 2026/27 (parcel A-9)', confidence: 'Verified' },
    { label: 'New and resale', value: 'Both. Akel has quick move-in inventory and the MLS shows resale homes', confidence: 'Verified' },
  ],
  about: [
    'Solana Bay is one of the first Avenir neighborhoods to have both a builder and a resale market worth reading. Akel Homes opened it in August 2023 with a realtor event, and the county shows most of its 118 lots carrying a home. Redondo and Malibu, two of Akel’s plans, now show as sold out on its page.',
    'The setting is the draw. Akel’s release put the neighborhood on the shore of Avenir’s largest lake, behind a gated entrance, and its video caption says seventy percent of the homesites are on the water. We cannot verify the percentage, so ask for the lot map and what sits behind the specific homesite.',
    'Plan information is the weak spot. Akel’s page shows three plans today, and releases from 2023 and 2024 describe eleven or twelve. Third-party sites list others by name. Some have been retired and some may be built out, and we cannot tell which from Akel’s page. If a plan name from a listing matters to you, ask the builder or the listing agent for its size and year built.',
    'Costs are higher here than in Apex or L’Ambiance, because the District parcel pays toward the Avenir Clubhouse, and the yearly charge is near $5,300. The HOA is a listing figure, about $258 a month. Read both before you compare monthly payments.',
  ],
  versus: [
    {
      heading: 'Solana Bay or Apex',
      body: 'Apex is larger, with more plans and inventory, and a lower yearly District charge. Solana Bay is smaller, gated and waterfront-oriented, with a higher charge and fewer homes for sale at a time.',
    },
    {
      heading: 'Solana Bay or Coral Isles',
      body: 'Coral Isles offers larger quarter-acre lots at a higher price. Solana Bay’s homes are smaller and cost less, with more entry points under $1.5 million.',
    },
    {
      heading: 'Solana Bay or Avondale',
      body: 'Avondale is bigger, with a lower entry price and a wider set of plans. Solana Bay is more water-oriented and its homes sell at higher prices.',
    },
  ],
  homes: {
    intro:
      'Akel’s page lists three plans on December 10, 2026. Other plan names come from third-party sites and from older releases, and we cannot say which are current. Prices on this list are the builder’s where shown.',
    collections: [
      { name: 'Laguna', detail: '3 to 4 bed / 3 bath, 3-car, 2,449 A/C sq ft (3,344 total). Quick move-in at $1,324,290', status: 'Current', confidence: 'Verified', url: A },
      { name: 'Redondo', detail: '4 bed / 3 bath, 2-car, 2,527 A/C sq ft (3,208 total). Sold out', status: 'Historical', confidence: 'Verified', url: A },
      { name: 'Malibu', detail: '4 to 5 bed / 3 bath, 2-car, 2,680 A/C sq ft (3,365 total). Sold out', status: 'Historical', confidence: 'Verified', url: A },
      { name: 'Other plans named by third parties', detail: 'Venice, Huntington, Calistoga, Santa Monica, Monterey, Newport and Coronado appear on listing sites with sizes from about 2,274 to 4,985 sq ft. Akel’s page does not list them', status: 'Unconfirmed', confidence: 'Open' },
    ],
    styles: 'Akel’s page does not name its styles. Ask which elevations are available on a homesite.',
    lots: 'Akel says homes are available with up to six bedrooms and over 5,000 sq ft. Lot widths are not published. Water premiums are not published either.',
    features: 'Akel says premium included features are highlighted on its page. The list was not readable to us. Ask for the standard-features sheet for the plan.',
    officialLinks: [
      { label: 'Akel Homes: Solana Bay', url: A },
      { label: 'Akel 2023 grand-opening release', url: 'https://www.prweb.com/releases/akel-homes-selling-solana-realtor-event-sparks-excitement-during-grand-opening-weekend-301909441.html' },
    ],
  },
  amenities: {
    intro:
      'Akel’s releases mention resort-style amenities, but no list that belongs to Solana Bay alone. Its amenity description is Avenir’s.',
    items: [
      { name: 'Gated entry with water features', text: 'Akel describes a grand entry with three cascading water features. Guard staffing is not stated.', scope: 'Neighborhood only', status: 'Confirm' },
      { name: 'Avenir clubhouse amenities', text: 'Pools, an eight-person spa, cabanas, sports courts and a fitness center with a spin and yoga room, per Akel’s page. This parcel pays the Avenir Clubhouse assessment.', scope: 'Avenir community-wide', status: 'Open' },
      { name: 'Great Egret Clubhouse', text: 'Described as serving western neighborhoods. Access for this parcel is not stated.', scope: 'Avenir community-wide', status: 'Confirm' },
      { name: 'Golf', text: 'Panther National and Sand Hill Crane need separate membership or play terms.', scope: 'Optional or paid' },
    ],
  },
  costs: {
    intro:
      'Solana Bay’s yearly District charge includes the Avenir Clubhouse lines, so it is higher than in Apex. The HOA is a listing figure.',
    rows: [
      { label: 'HOA dues', amount: '$258 a month ($3,096 a year)', period: 'per month', note: 'A 2026 listing. Akel states none, and what it covers is not confirmed.', confidence: 'Reported' },
      { label: 'Community Development District (CDD), gross', amount: '$5,293.20', period: 'per year', note: 'FY 2026/27 final budget, parcel A-9. Includes the Avenir Clubhouse operations and debt lines. On the November tax bill.', confidence: 'Verified' },
      { label: 'Property tax', amount: 'About 1.79% of assessed value', period: 'per year', note: 'Millage 17.8608 for 2025, applied to the value after purchase, before exemptions.', confidence: 'Verified' },
      { label: 'Homeowners insurance', amount: 'Varies', period: 'varies', note: 'Quote it for the specific home, particularly a waterfront one.', confidence: 'Open' },
      { label: 'Builder premiums', amount: 'Water lot, options and design', period: 'one time', note: 'Not published.', confidence: 'Open' },
    ],
    hoaMonthly: 258,
    hoaAsOf: '2026, listing-reported',
    clubhouseCharged: true,
    extra: [],
  },
  newConstruction: {
    intro:
      'Akel is still selling quick move-in homes at Solana Bay. The builder’s page may lag behind the MLS, so check both.',
    points: [
      { heading: 'Register before the first visit', body: 'Akel’s page and 2023 release state no commission or cooperation terms for outside agents. Contact us first so we can confirm them and register you.' },
      { heading: 'Quick move-in', body: 'Akel’s page showed a Laguna at $1,324,290 on December 10, 2026. Listing sites show other spec homes, one at $1,718,071.' },
      { heading: 'Incentives', body: 'Akel’s page mentioned up to $15,000 in closing costs with preferred lenders and title. It looked like an older snapshot because it also mentioned a spring event, so confirm what is current.' },
      { heading: 'Water lots', body: 'Ask for the lot map, premium and what is behind the lot.' },
      { heading: 'Compare to resale', body: 'The MLS shows resale homes of similar plans. We compare before you choose.' },
    ],
  },
  seller: {
    intro:
      'A seller here competes with Akel’s remaining homes and neighbors on the lake.',
    points: [
      { heading: 'Lot position is the price', body: 'A lake or open-water view can move a price more than a plan difference.' },
      { heading: 'Plan history', body: 'Because plan names vary across sites, we confirm yours with the builder and use its size and year.' },
      { heading: 'Comparable sales', body: 'There are enough closed sales to read, and we read each by lot position.' },
      { heading: 'Presentation', body: 'Waterfront photography and timing matter. We plan the first 30 days.' },
    ],
  },
  listings: {
    scope: hoodScope('solana-bay'),
    bands: [
      ['Under $1.3M', undefined, 1300000],
      ['$1.3M to $1.7M', 1300000, 1700000],
      ['$1.7M and up', 1700000, undefined],
    ],
    note:
      'This feed shows homes the MLS names for Solana Bay. A few homes filed under “Avenir Pod” appear on the full Avenir search.',
  },
  similar: [
    { key: 'apex', why: 'Larger plans and more inventory.' },
    { key: 'coral-isles', why: 'Quarter-acre lots at a higher price.' },
    { key: 'avondale', why: 'Larger neighborhood and a lower entry price.' },
    { key: 'lambiance', why: 'Smaller Kolter neighborhood with a lower yearly charge.' },
  ],
  crossLinks: [
    { href: '/communities/palm-beach-gardens', label: 'Palm Beach Gardens', text: 'The city around Avenir.' },
    { href: '/communities/alton', label: 'Alton', text: 'The neighboring master-planned community.' },
    { href: '/communities/pga-national', label: 'PGA National', text: 'Established resale homes for comparison.' },
  ],
  faqs: [
    { q: 'Who builds Solana Bay?', a: 'Akel Homes. Its page and a 2023 release say so.' },
    { q: 'How many homes are there?', a: '118 single-family homes, according to the builder and the county.' },
    { q: 'How many are on the water?', a: 'Akel’s video caption says seventy percent. We could not verify it. Ask for the lot map.' },
    { q: 'What does it cost?', a: 'Akel’s navigation says from $1.2 million, and its quick move-in Laguna was $1,324,290 on December 10, 2026. Other sites show different starting points. Resale figures are in the market panel.' },
    { q: 'What is the HOA?', a: 'A 2026 listing shows $258 a month. Akel states none.' },
    { q: 'What is the CDD?', a: '$5,293.20 a year gross for FY 2026/27, including the Avenir Clubhouse lines.' },
    { q: 'Are Redondo and Malibu available?', a: 'Akel’s page shows both as sold out. Resale homes of those plans may be listed.' },
    { q: 'How many plans are there?', a: 'Akel’s page shows three today. Earlier releases mention eleven or twelve, and a listing site lists eight. We cannot reconcile them.' },
  ],
  sources: [
    { label: 'Akel Homes: Solana Bay', url: A, used: 'Builder, plans, sold-out status, quick move-in, gated, water description. The page may be an older snapshot' },
    { label: 'Akel 2023 grand-opening release', url: 'https://www.prweb.com/releases/akel-homes-selling-solana-realtor-event-sparks-excitement-during-grand-opening-weekend-301909441.html', used: '118 homes, August 2023 opening, entry features, lakeshore location' },
    { label: 'City of Palm Beach Gardens: Projects', url: 'https://www.pbgfl.gov/650/Projects-Under-Construction', used: 'Pod 9 approval, March 3, 2022' },
    { label: 'Avenir CDD FY 2026/27 budget', url: 'https://avenircdd.org/wp-content/uploads/2026/10/AVR-Final-Budget-2026-2027.pdf', used: 'Parcel A-9 assessments and clubhouse lines' },
    { label: 'Avenir builders', url: 'https://avenirpbg.com/builders/', used: 'Akel listed at “from the $900s to $1.4M.” Developer marketing' },
  ],
  notVerified: [
    'The current plan list and which earlier plans are built out.',
    'Lot widths, the true share of waterfront homesites, and water premiums.',
    'The HOA amount and what it covers.',
    'Akel’s current incentives and its broker registration terms.',
    'Access terms for the Avenir clubhouses.',
    'The construction start date.',
    'School assignment for a specific address.',
  ],
  reviewed: 'December 10, 2026',
  reviewedIso: '2026-12-10',
}
