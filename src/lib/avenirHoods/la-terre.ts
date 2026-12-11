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
    { label: 'Builder', value: 'K. Hovnanian Homes (2020 trade-press report of the land purchase; builder marketing)', confidence: 'Reported' },
    { label: 'Homes', value: '92 single-family homes. District parcel A-2, 92 units', confidence: 'Verified' },
    { label: 'Home sizes', value: 'About 2,528 to 4,124 sq ft, up to five bedrooms, single and two stories (builder marketing, as reported in 2022)', confidence: 'Reported' },
    { label: 'Built', value: 'Listings show 2022 to 2024', confidence: 'Reported' },
    { label: 'Gated', value: '{{bldg:la-terre}}', confidence: 'Open' },
    { label: 'Age restriction', value: '{{bldage:la-terre}}', confidence: 'Open' },
    { label: 'Monthly HOA', value: '{{hoa:la-terre}} on a 2026 listing. Other listings differ. No association statement found', confidence: 'Reported' },
    { label: 'Yearly CDD', value: '{{cdd:la-terre:0}}, {{fy}}. Includes the clubhouse lines', confidence: 'Verified' },
    { label: 'Clubhouse', value: 'Pays the District’s Avenir Clubhouse assessment (Blue Heron). Great Egret access is not stated', confidence: 'Verified' },
    { label: 'Market', value: 'Resale. We found no builder inventory', confidence: 'Open' },
  ],
  about: [
    'La Terre is a boutique neighborhood of 92 homes by K. Hovnanian, among the larger-plan neighborhoods in Avenir. The builder’s marketing put the plans at roughly 2,500 to just over 4,000 square feet with up to five bedrooms, and the homes were built from about 2022 to 2024, so most are newer than the Toll neighborhoods nearby. In a neighborhood this small, a few homes sell each year.',
    'Price the carrying cost before you fall for a kitchen. For {{fy}} the Community Development District bills about {{cdda:la-terre}} a year on a La Terre home. It appears on the November tax bill and includes the Avenir Clubhouse lines. The HOA is the other number. One 2026 listing shows {{hoa:la-terre}} a month, and other listings show different amounts, so ask for the current assessment and what it includes in writing.',
    'La Terre pays the District’s Avenir Clubhouse (Blue Heron) assessment, so its residents are on that list. We found no clubhouse, pool or court that belongs to La Terre alone. Whether La Terre can use the newer Great Egret Clubhouse is not stated in anything we read.',
    'There is no builder inventory to compare against, so a purchase here is a resale purchase. The MLS names this neighborhood in several spellings, and a few homes sit only under the generic Avenir plat. The live feed shows the homes the MLS names for La Terre, and the full Avenir search shows the rest. Most La Terre homes are findable by name, which makes it easier to follow than Watermark or Windgate.',
  ],
  versus: [
    {
      heading: 'La Terre or Watermark',
      body: 'Watermark is Toll Brothers’ 98 homes, with plans between about 3,450 and 4,000 square feet. La Terre reaches both smaller and larger. The yearly District charge is close ({{cdda:la-terre}} against Watermark’s {{cdda:watermark}}). Tour a plan in each.',
    },
    {
      heading: 'La Terre or Windgate',
      body: 'Windgate is Toll’s 119 homes in the 2,300s to 2,900s square feet and a slightly lower District charge ({{cdda:windgate}}). La Terre’s homes are newer on average and its largest plans are bigger.',
    },
    {
      heading: 'La Terre or Coral Isles',
      body: 'Coral Isles is Kenco’s estate neighborhood on larger lots at a higher price. If La Terre’s largest plans are not enough house or lot, compare Coral Isles before you widen the search.',
    },
  ],
  homes: {
    intro:
      'K. Hovnanian’s own La Terre pages were not readable and the plan list was not found. We describe the range the builder’s marketing gave and leave plan names out, because the two names we saw could not be confirmed.',
    collections: [
      {
        name: 'K. Hovnanian designs',
        detail: 'Single and two stories, up to five bedrooms, about 2,528 to 4,124 sq ft per builder marketing in 2022. Plan names not confirmed',
        status: 'Historical',
        confidence: 'Reported',
      },
    ],
    styles: 'We did not find named elevations or an architect for La Terre. Ask the listing agent which Hovnanian plan a home is and look up that plan’s original floor plan before you tour.',
    lots: 'Lot size was not published where we could read it. Check the survey on any home you pursue.',
    features: 'We did not find Hovnanian’s feature list. For any home you are serious about, ask for the original plan and the seller’s wind-mitigation and roof reports, because those drive insurance pricing.',
    officialLinks: [{ label: 'Avenir CDD {{fy}} budget (parcel A-2, “LaTerre”)', url: D }],
  },
  amenities: {
    intro:
      'La Terre has no clubhouse or pool of its own that we found. Residents are assessed for the District’s Avenir Clubhouse, so that is the facility tied to the home.',
    items: [
      { name: 'Gated entry', text: 'Builder marketing and brokers describe La Terre as gated. We could not open the builder’s page, found no association document, and found nothing on staffing.', scope: 'Neighborhood only', status: 'Confirm' },
      ...sharedAmenityItems('la-terre'),
      { name: 'Working farm, dog park and trails', text: 'Avenir-wide features listed with the clubhouses.', scope: 'Avenir community-wide' },
      { name: 'Guest rules and resident fees', text: 'The District publishes a fee schedule for the clubhouse. Ask what the HOA adds on top.', scope: 'Not included', status: 'Confirm' },
    ],
  },
  costs: {
    intro:
      'Plan on three yearly costs beyond the mortgage: the HOA, the District charge on your tax bill, and property tax and insurance. Only the District charge comes from a document we could read in full.',
    rows: [
      { label: 'HOA dues', amount: '{{hoa:la-terre}} a month ({{hoayr:la-terre}} a year)', period: 'per month', note: 'One 2026 listing. Other listings show different amounts. Not an association statement.', confidence: 'Reported' },
      { label: 'Community Development District (CDD), gross', amount: '{{cdd:la-terre:0}}', period: 'per year', note: '{{fy}} final budget, parcel A-2. Includes the Avenir Clubhouse operation and debt lines. On the November tax bill.', confidence: 'Verified' },
      { label: 'Property tax', amount: 'About 1.79% of assessed value', period: 'per year', note: 'Millage 17.8608 for 2025, applied to the value after purchase, before exemptions.', confidence: 'Verified' },
      { label: 'Homeowners insurance', amount: 'Varies', period: 'varies', note: 'Get a quote on the specific home before you contract.', confidence: 'Open' },
      { label: 'Landscaping and internet', amount: 'Not confirmed', period: 'varies', note: 'Ask whether yard care and bulk services are in the HOA.', confidence: 'Open' },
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
      'This feed shows homes the MLS names for La Terre. A few homes filed only under the generic Avenir plat appear on the full Avenir search.',
  },
  similar: [
    { key: 'watermark', why: 'Toll’s larger-plan neighborhood with a similar yearly District charge.' },
    { key: 'windgate', why: 'Toll’s smaller plans and a slightly lower District charge.' },
    { key: 'coral-isles', why: 'Estate homes on larger lots at a higher price.' },
    { key: 'avondale', why: 'A builder still selling and a lower entry price.' },
  ],
  crossLinks: [
    { href: '/communities/palm-beach-gardens', label: 'Palm Beach Gardens', text: 'The city around Avenir.' },
    { href: '/communities/alton', label: 'Alton', text: 'The neighboring master-planned community.' },
    { href: '/communities/panther-national', label: 'Panther National', text: 'The golf club in the same master plan.' },
    { href: '/blog/palm-beach-gardens-vs-nearby-cities', label: 'Palm Beach Gardens versus nearby cities', text: 'How the city compares with its neighbors.' },
  ],
  faqs: [
    { q: 'Who built La Terre?', a: 'K. Hovnanian Homes. A 2020 trade-press report covered its purchase of the land, and 2022 coverage described 92 homes.' },
    { q: 'How many homes are in La Terre?', a: '92 single-family homes, which matches the District’s unit count for parcel A-2.' },
    { q: 'How big are the homes?', a: 'Builder marketing put them at about 2,528 to 4,124 square feet with up to five bedrooms. Confirm the heated area on each listing.' },
    { q: 'What is the CDD?', a: '{{cdd:la-terre:0}} a year for {{fy}}, which includes the Avenir Clubhouse lines and debt service. It is on the November tax bill.' },
    { q: 'What is the HOA?', a: 'One 2026 listing shows {{hoa:la-terre}} a month and others differ. We did not find an association statement, so confirm the current amount and what it covers.' },
    { q: 'Is La Terre gated?', a: 'Builder marketing and brokers describe it as gated. We found no association statement, so confirm the entry and any staffing.' },
    { q: 'Is La Terre 55 and over?', a: 'We found no age restriction. See Regency at Avenir or Esprit for Avenir’s 55-plus neighborhoods.' },
    { q: 'Can La Terre residents use the Avenir clubhouses?', a: 'La Terre pays the District’s Avenir Clubhouse (Blue Heron) assessment. Great Egret access is not stated in anything we read, so ask in writing.' },
    { q: 'How many La Terre homes are for sale?', a: 'It changes, so this page does not print a number. The live feed shows the homes the MLS names for La Terre.' },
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
