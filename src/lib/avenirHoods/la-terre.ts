import type { HoodPage } from './types.ts'
import { sharedAmenityItems } from '../avenirAmenities.ts'
import { hoodScope } from './scopes.ts'

// La Terre at Avenir (District parcel A-2, written "LaTerre" in the District budget). Sources read 2026-12-11.
// K. Hovnanian's own pages were not readable. The lot count and charges come from the District budget;
// size, build years, gating and HOA come from builder marketing, press and listings and are labeled Reported.

const D = 'https://avenircdd.org/wp-content/uploads/2026/10/AVR-Final-Budget-2026-2027.pdf'

export const LA_TERRE: HoodPage = {
  key: 'la-terre',
  slug: 'la-terre-avenir',
  name: 'La Terre',
  fullName: 'La Terre at Avenir',
  metaTitle: 'La Terre at Avenir Homes for Sale | DO Homes Group',
  metaDescription:
    'La Terre at Avenir: 92 K. Hovnanian homes in Palm Beach Gardens. Sizes, true yearly costs with CDD and HOA, clubhouse access, live listings and recent sales.',
  lede:
    'K. Hovnanian’s 92-home neighborhood in Avenir: roomy single- and two-story plans built from 2022 to 2024, now a resale market with a yearly District charge to price before you bid.',
  quickFacts: [
    { label: 'Builder', value: 'K. Hovnanian Homes', confidence: 'Reported' },
    { label: 'Homes', value: '92 single-family homes', confidence: 'Verified' },
    { label: 'Home sizes', value: 'About 2,528 to 4,124 sq ft, up to five bedrooms, single and two stories', confidence: 'Reported' },
    { label: 'Built', value: 'Roughly 2022 to 2024', confidence: 'Reported' },
    { label: 'Gated', value: '{{bldg:la-terre}}', confidence: 'Open' },
    { label: 'Age restriction', value: '{{bldage:la-terre}}', confidence: 'Open' },
    { label: 'HOA', value: 'Yes, through the neighborhood’s own association. Ask for the current budget and what it covers', confidence: 'Reported' },
    { label: 'District (CDD) charge', value: 'Billed by the District on the property tax bill ({{fy}} budget). Ask for the amount on the specific lot', confidence: 'Verified' },
    { label: 'Clubhouse', value: 'Homes pay the Avenir Clubhouse (Blue Heron) assessment. Ask whether Great Egret access is included', confidence: 'Verified' },
    { label: 'Market', value: 'Resale. The builder is no longer selling here', confidence: 'Open' },
  ],
  about: [
    'La Terre is a boutique neighborhood of 92 homes by K. Hovnanian, among the larger-plan neighborhoods in Avenir. The builder’s marketing put the plans at roughly 2,500 to just over 4,000 square feet with up to five bedrooms, and the homes were built from about 2022 to 2024, so most are newer than the Toll neighborhoods nearby. In a neighborhood this small, a few homes sell each year.',
    'Price the carrying cost before you fall for a kitchen. The Community Development District bills a yearly charge on each La Terre home. It appears on the November tax bill and includes the Avenir Clubhouse lines. The HOA is the other number. Listings show different amounts, so ask for the current assessment and what it includes in writing.',
    'La Terre homes pay the Avenir Clubhouse (Blue Heron) assessment as part of the District charge. No clubhouse, pool or court belongs to La Terre alone. Whether La Terre can use the newer Great Egret Clubhouse is not clear, so ask before you assume it.',
    'The builder is no longer selling here, so a purchase here is a resale purchase. Most La Terre homes are listed by name, which makes it easier to follow than Watermark or Windgate. A few are listed only under “Avenir,” so check the full Avenir search too.',
  ],
  versus: [
    {
      heading: 'La Terre or Watermark',
      body: 'Watermark is Toll Brothers’ 98 homes, with plans between about 3,450 and 4,000 square feet. La Terre reaches both smaller and larger. The two yearly District charges are close. Tour a plan in each.',
    },
    {
      heading: 'La Terre or Windgate',
      body: 'Windgate is Toll’s 119 homes in the 2,300s to 2,900s square feet and a slightly lower District charge. La Terre’s homes are newer on average and its largest plans are bigger.',
    },
    {
      heading: 'La Terre or Coral Isles',
      body: 'Coral Isles is Kenco’s estate neighborhood on larger lots at a higher price. If La Terre’s largest plans are not enough house or lot, compare Coral Isles before you widen the search.',
    },
  ],
  homes: {
    intro:
      'K. Hovnanian built single- and two-story plans here. Sizes below are the range the builder advertised in 2022.',
    collections: [
      {
        name: 'Past builder collection: K. Hovnanian designs',
        detail: 'Single and two stories, up to five bedrooms, about 2,528 to 4,124 sq ft',
        status: 'Historical',
        confidence: 'Reported',
      },
    ],
    styles: 'Ask the listing agent which Hovnanian plan a home is and look up that plan’s original floor plan before you tour.',
    lots: 'Check the survey on any home you like to see the lot size and what sits around it.',
    features: 'For any home you are serious about, ask for the original plan and the seller’s wind-mitigation and roof reports, because those drive insurance pricing.',
    officialLinks: [{ label: 'Avenir CDD {{fy}} budget', url: D }],
  },
  amenities: {
    intro:
      'La Terre has no clubhouse or pool of its own. Homeowners pay toward the Avenir Clubhouse, so that is the one tied to your home.',
    items: [
      { name: 'Gated entry', text: 'Builder marketing and brokers describe La Terre as gated. Confirm the gate and any staffing with the association before you buy.', scope: 'Neighborhood only', status: 'Confirm' },
      ...sharedAmenityItems('la-terre'),
      { name: 'Working farm, dog park and trails', text: 'Avenir-wide features listed with the clubhouses.', scope: 'Avenir community-wide' },
      { name: 'Guest rules and resident fees', text: 'The clubhouse has its own guest rules and fee schedule. Ask what the HOA adds on top.', scope: 'Not included', status: 'Confirm' },
    ],
  },
  costs: {
    intro:
      'Plan on three yearly costs beyond the mortgage: the HOA, the District charge on your tax bill, and property tax and insurance. Check the District charge on the tax bill and confirm the HOA with the association.',
    rows: [
      { label: 'HOA dues', amount: 'Set in the association budget', period: 'per month', note: 'Ask for the current budget, what the dues cover and whether a special assessment is pending.', confidence: 'Reported' },
      { label: 'Community Development District (CDD)', amount: 'Set in the District budget', period: 'per year', note: '{{fy}} rates. Includes the Avenir Clubhouse lines and debt service. On the November tax bill.', confidence: 'Verified' },
      { label: 'Property tax', amount: 'About 1.79% of assessed value', period: 'per year', note: 'Millage 17.8608 for 2025, applied to the value after purchase, before exemptions.', confidence: 'Verified' },
      { label: 'Homeowners insurance', amount: 'Varies', period: 'varies', note: 'Get a quote on the specific home before you contract.', confidence: 'Open' },
      { label: 'Landscaping and internet', amount: 'Ask the association', period: 'varies', note: 'Ask whether yard care and bulk services are in the HOA.', confidence: 'Open' },
    ],
    extra: [
      { heading: 'Ask for the HOA in writing', body: 'Listings in La Terre show different HOA amounts. Ask the listing agent for the current assessment, the association’s budget summary and what the dues include before you write an offer.' },
    ],
  },
  seller: {
    intro:
      'With 92 homes, La Terre is a small market, and buyers will compare your home with Watermark, Windgate and Coral Isles.',
    points: [
      { heading: 'Price on plan, lot and condition', body: 'A five-bedroom plan on a premium lot and a smaller plan on an interior lot are different markets. We use plan-level comparables, not a neighborhood average.' },
      { heading: 'Put the carrying cost up front', body: 'Buyers see the District charge and the HOA before they make an offer. A one-page sheet with both, and your recent tax bill, removes the surprise.' },
      { heading: 'Show what you added', body: 'Pools, screened lanais and landscaping count. Gather the permits and receipts.' },
      { heading: 'Timing', body: 'In a neighborhood this small, one new listing changes what buyers see. We check what else is on the market in Avenir before choosing a launch date.' },
    ],
  },
  listings: {
    scope: hoodScope('la-terre'),
    bands: [
      ['Under $1.4M', undefined, 1400000],
      ['$1.4M to $1.7M', 1400000, 1700000],
      ['$1.7M to $2.1M', 1700000, 2100000],
      ['$2.1M and up', 2100000, undefined],
    ],
    note:
      'These are homes listed for sale in La Terre. A few are listed only under “Avenir,” so check the full Avenir search too.',
  },
  similar: [
    { key: 'watermark', why: 'Toll’s larger-plan neighborhood with a similar yearly District charge.' },
    { key: 'windgate', why: 'Toll’s smaller plans and a slightly lower District charge.' },
    { key: 'coral-isles', why: 'Estate homes on larger lots at a higher price.' },
    { key: 'avondale', why: 'New construction and a lower entry price.' },
  ],
  crossLinks: [
    { href: '/communities/palm-beach-gardens', label: 'Palm Beach Gardens', text: 'The city around Avenir.' },
    { href: '/communities/alton', label: 'Alton', text: 'The neighboring master-planned community.' },
    { href: '/communities/panther-national', label: 'Panther National', text: 'The golf club in the same master plan.' },
    { href: '/blog/palm-beach-gardens-vs-nearby-cities', label: 'Palm Beach Gardens versus nearby cities', text: 'How the city compares with its neighbors.' },
  ],
  faqs: [
    { q: 'Who built La Terre?', a: 'K. Hovnanian Homes, which bought the land in 2020.' },
    { q: 'How many homes are in La Terre?', a: '92 single-family homes.' },
    { q: 'How big are the homes?', a: 'The builder advertised them at about 2,528 to 4,124 square feet with up to five bedrooms. Confirm the heated area on each listing.' },
    { q: 'What is the CDD?', a: 'Yes. It is on the November tax bill and includes debt service and the Avenir Clubhouse lines. Check the tax bill, or ask us, for the amount on a specific home.' },
    { q: 'What is the HOA?', a: 'The neighborhood has its own association. Ask it for the current budget, what the dues cover and whether a special assessment is pending.' },
    { q: 'Is La Terre gated?', a: 'Builder marketing and brokers describe it as gated. Confirm the entry and any staffing with the association.' },
    { q: 'Is La Terre 55 and over?', a: 'It is not marketed as an age-restricted neighborhood. See Regency at Avenir or Esprit for Avenir’s 55-plus neighborhoods.' },
    { q: 'Can La Terre residents use the Avenir clubhouses?', a: 'La Terre homes pay the Avenir Clubhouse (Blue Heron) assessment. Great Egret access is not clear, so ask in writing.' },
    { q: 'How many La Terre homes are for sale?', a: 'It changes, so this page does not print a number. The live listings on this page show what is on the market now.' },
  ],
  sources: [
    { label: 'Avenir CDD {{fy}} budget', url: '{{cddurl}}', used: 'Parcel A-2 (LaTerre) 92 units, assessment and clubhouse lines' },
    { label: 'Avenir clubhouses', url: 'https://avenirpbg.com/clubhouses/', used: 'Clubhouse descriptions. Developer marketing' },
    { label: 'The Real Deal: K. Hovnanian to build homes at Avenir, April 2020', url: 'https://therealdeal.com/miami/2020/04/06/k-hovnanian-to-build-homes-at-avenir-in-palm-beach-gardens/', used: 'Builder, 92 homes, land purchase. Secondary' },
    { label: 'MLS listing records, December 2026', url: 'https://search.doyouneedahome.com', used: 'Build years, HOA figures, size range, MLS name spellings. Secondary' },
  ],
  notVerified: [
    'The La Terre HOA amount and what it covers. Listings disagree.',
    'Whether the neighborhood is gated, and any staffing. Marketing and brokers say gated; no association statement was found.',
    'Plan names, lot sizes and the builder’s current plan list, because Hovnanian’s pages were not readable.',
    'Whether La Terre residents can use the Great Egret Clubhouse.',
    'The size range, which comes from 2022 marketing as reported, not from a current builder page.',
    'School assignment for a specific address.',
  ],
  reviewed: 'December 11, 2026',
  reviewedIso: '2026-12-11',
}
