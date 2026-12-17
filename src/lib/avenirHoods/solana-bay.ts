import type { HoodPage } from './types.ts'
import { sharedAmenityItems } from '../avenirAmenities.ts'
import { hoodScope } from './scopes.ts'

// Solana Bay at Avenir (Pod 9). Sources read 2026-12-10.

const A = 'https://akelhomes.com/solana-bay'

export const SOLANA_BAY: HoodPage = {
  key: 'solana-bay',
  slug: 'solana-bay-avenir',
  name: 'Solana Bay',
  fullName: 'Solana Bay at Avenir',
  metaTitle: 'Solana Bay at Avenir Homes for Sale | DO Homes Group',
  metaDescription:
    'Solana Bay at Avenir: Akel Homes in a gated Palm Beach Gardens neighborhood of 118 lots, many on the water. Plans, prices, HOA and CDD costs, live listings.',
  lede:
    'Akel Homes’ gated neighborhood of 118 single-family homes on and around Avenir’s largest lake, mostly built, with quick move-in homes from the builder at times and a growing resale market.',
  quickFacts: [
    { label: 'Builder', value: 'Akel Homes', confidence: 'Verified' },
    { label: 'Approved', value: 'March 2022, by the City of Palm Beach Gardens', confidence: 'Verified' },
    { label: 'Homes', value: '118 single-family homes, most of them already built', confidence: 'Verified' },
    { label: 'Plans', value: 'Akel features three plans: Laguna (2,449 A/C sq ft), Redondo (2,527) and Malibu (2,680). Akel offered more plans in earlier years, up to twelve', confidence: 'Reported' },
    { label: 'Sold out', value: 'Redondo and Malibu have sold out with the builder', confidence: 'Verified' },
    { label: 'Builder prices', value: '{{bldp:solana-bay}}', confidence: 'Verified' },
    { label: 'Gated', value: '{{bldg:solana-bay}}', confidence: 'Verified' },
    { label: 'Water', value: 'Akel describes about 70% of homesites as on the water, on the shore of Avenir’s largest lake', confidence: 'Reported' },
    { label: 'Age restriction', value: '{{bldage:solana-bay}}', confidence: 'Open' },
    { label: 'HOA', value: 'Yes, through the neighborhood’s own association. Ask for the current budget and what it covers', confidence: 'Reported' },
    { label: 'District (CDD) charge', value: 'Billed by the District on the property tax bill ({{fy}} budget). Ask for the amount on the specific lot', confidence: 'Verified' },
    { label: 'New and resale', value: 'Both. Akel offers quick move-in homes at times, and resale homes come up for sale too', confidence: 'Verified' },
  ],
  about: [
    'Solana Bay is one of the first Avenir neighborhoods with both a builder and an active resale market. Akel Homes opened it in August 2023, and most of its 118 lots now have a home. Redondo and Malibu, two of Akel’s plans, have sold out with the builder.',
    'The setting is the draw. Akel places the neighborhood on the shore of Avenir’s largest lake, behind a gated entrance, and says about seventy percent of the homesites are on the water. Ask for the lot map so you know what sits behind the home you like.',
    'Plan names can be confusing here. Akel currently features three plans, but it offered eleven or twelve in 2023 and 2024, and you will see other names on listings. Some plans are no longer offered. If a plan name matters to you, ask the builder or listing agent for that home’s size and year built.',
    'Costs are higher here than in Apex or L’Ambiance, because the yearly District charge includes the Avenir Clubhouse, and there is an HOA on top. Weigh both before you compare monthly payments.',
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
      'Akel currently features three plans. You will see other plan names on listings, and some are no longer offered, so confirm the plan with the builder or listing agent.',
    collections: [
      { name: 'Laguna', detail: '3 to 4 bed / 3 bath, 3-car, 2,449 A/C sq ft (3,344 total)', status: 'Current', confidence: 'Verified', url: A },
      { name: 'Redondo', detail: '4 bed / 3 bath, 2-car, 2,527 A/C sq ft (3,208 total). Sold out with the builder', status: 'Historical', confidence: 'Verified', url: A },
      { name: 'Malibu', detail: '4 to 5 bed / 3 bath, 2-car, 2,680 A/C sq ft (3,365 total). Sold out with the builder', status: 'Historical', confidence: 'Verified', url: A },
      { name: 'Other plan names on listing sites', detail: 'Venice, Huntington, Calistoga, Santa Monica, Monterey, Newport and Coronado also show up on listings, with sizes from about 2,274 to 4,985 sq ft. Akel does not list them today, so confirm the details with the builder or listing agent', status: 'Ask the builder', confidence: 'Open' },
    ],
    styles: 'Ask which exterior styles are available on the homesite you like.',
    lots: 'Akel says homes are available with up to six bedrooms and over 5,000 sq ft. For any homesite you consider, ask for the lot width and any extra cost for a water lot.',
    features: 'Akel highlights premium included features for its plans. Ask for the standard-features sheet for the plan you like.',
    officialLinks: [
      { label: 'Akel Homes: Solana Bay', url: A },
      { label: 'Akel 2023 grand-opening release', url: 'https://www.prweb.com/releases/akel-homes-selling-solana-realtor-event-sparks-excitement-during-grand-opening-weekend-301909441.html' },
    ],
  },
  amenities: {
    intro:
      'Akel’s releases mention resort-style amenities, but none we have found belong to Solana Bay alone. Residents enjoy Avenir’s community amenities.',
    items: [
      { name: 'Gated entry with water features', text: 'Akel describes a grand entry with three cascading water features. Ask whether the gate is staffed.', scope: 'Neighborhood only', status: 'Confirm' },
      ...sharedAmenityItems('solana-bay'),
      { name: 'Golf', text: 'Panther National and Sand Hill Crane need separate membership or play terms.', scope: 'Optional or paid' },
    ],
  },
  costs: {
    intro:
      'Solana Bay’s yearly District charge includes the Avenir Clubhouse lines, so it is higher than in Apex. Confirm the current HOA amount with the association.',
    rows: [
      { label: 'HOA dues', amount: 'Set in the association budget', period: 'per month', note: 'Ask for the current budget, what the dues cover and whether a special assessment is pending.', confidence: 'Reported' },
      { label: 'Community Development District (CDD)', amount: 'See the tax bill', period: 'per year', note: 'On the November tax bill ({{fy}} budget). Includes the Avenir Clubhouse and debt that pays down over time.', confidence: 'Verified' },
      { label: 'Property tax', amount: 'About 1.79% of assessed value', period: 'per year', note: 'Millage 17.8608 for 2025, applied to the value after purchase, before exemptions.', confidence: 'Verified' },
      { label: 'Homeowners insurance', amount: 'Varies', period: 'varies', note: 'Quote it for the specific home, particularly a waterfront one.', confidence: 'Open' },
      { label: 'Builder premiums', amount: 'Water lot, options and design', period: 'one time', note: 'Ask Akel for a written total that includes the lot premium, options and design selections.', confidence: 'Open' },
    ],
    extra: [],
  },
  newConstruction: {
    intro:
      'Akel offers quick move-in homes at Solana Bay from time to time. Its own list and the public listings can differ, so compare both.',
    points: [
      { heading: 'Register before the first visit', body: 'Contact us before your first visit so we can check Akel’s current rules for buyers’ agents and register you.' },
      { heading: 'Quick move-in', body: 'Akel posts quick move-in homes, and you may see other new homes listed elsewhere at different prices. Ask which are available, what is built and what the price includes before you compare.' },
      { heading: 'Incentives', body: 'Builder incentives change often and vary by home. Ask us what is current, and get any offer in writing before you rely on it.' },
      { heading: 'Water lots', body: 'Ask for the lot map, premium and what is behind the lot.' },
      { heading: 'Compare to resale', body: 'Resale homes of similar plans come up too. We compare the two before you choose.' },
    ],
  },
  seller: {
    intro:
      'A seller here competes with any remaining builder homes and with neighbors on the lake.',
    points: [
      { heading: 'Lot position is the price', body: 'A lake or open-water view can move a price more than a plan difference.' },
      { heading: 'Plan history', body: 'Plan names vary from site to site, so we confirm yours with the builder and use its size and year.' },
      { heading: 'Comparable sales', body: 'There are enough past sales to learn from, and we compare each by its spot on the water or street.' },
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
      'These are homes listed under the Solana Bay name. A few are listed only as Avenir, so check the full Avenir search too.',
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
    { q: 'Who builds Solana Bay?', a: 'Akel Homes.' },
    { q: 'How many homes are there?', a: '118 single-family homes.' },
    { q: 'How many are on the water?', a: 'Akel describes about seventy percent of the homesites as on the water. Ask for the lot map to see exactly which ones are.' },
    { q: 'What does it cost?', a: '{{bldp:solana-bay}}. Other sites show different starting points. Resale results are in the recently sold list on this page.' },
    { q: 'What is the HOA?', a: 'The neighborhood has its own association. Ask it for the current budget, what the dues cover and whether a special assessment is pending.' },
    { q: 'What is the CDD?', a: 'It is the yearly District charge on your November tax bill, and it includes the Avenir Clubhouse and debt that pays down over time. Check the tax bill for the amount on a specific home.' },
    { q: 'Are Redondo and Malibu available?', a: 'Both have sold out with the builder. Resale homes of those plans may be listed.' },
    { q: 'How many plans are there?', a: 'Akel currently features three. It offered eleven or twelve in earlier years, and you will see other names on listings, so confirm the plan, size and year built of any specific home.' },
  ],
  sources: [
    { label: 'Akel Homes: Solana Bay', url: A, used: 'Builder, plans, sold-out status, quick move-in, gated, water description' },
    { label: 'Akel 2023 grand-opening release', url: 'https://www.prweb.com/releases/akel-homes-selling-solana-realtor-event-sparks-excitement-during-grand-opening-weekend-301909441.html', used: '118 homes, August 2023 opening, entry features, lakeshore location' },
    { label: 'City of Palm Beach Gardens: Projects', url: 'https://www.pbgfl.gov/650/Projects-Under-Construction', used: 'City approval, March 3, 2022' },
    { label: 'Avenir CDD {{fy}} budget', url: '{{cddurl}}', used: 'Solana Bay District charges, including the clubhouse' },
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
