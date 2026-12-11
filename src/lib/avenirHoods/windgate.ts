import type { HoodPage } from './types.ts'
import { sharedAmenityItems } from '../avenirAmenities.ts'
import { hoodScope } from './scopes.ts'

// Windgate at Avenir (District parcel A-3). Sources read 2026-12-11.
// Toll Brothers no longer shows a Windgate page. The lot count and charges come from the District budget;
// size, launch year and gating come from archived builder pages and listings and are labeled Reported.

const D = 'https://avenircdd.org/wp-content/uploads/2026/10/AVR-Final-Budget-2026-2027.pdf'

export const WINDGATE: HoodPage = {
  key: 'windgate',
  slug: 'windgate-avenir',
  name: 'Windgate',
  fullName: 'Windgate at Avenir',
  metaTitle: 'Windgate at Avenir Homes for Sale | DO Homes Group',
  metaDescription:
    'Windgate at Avenir: 119 Toll Brothers homes in Palm Beach Gardens. Sizes, true yearly costs with CDD and HOA, clubhouse access, live listings and recent sales.',
  lede:
    'Toll Brothers’ 119-home neighborhood in Avenir: one- and two-story plans in the 2,300s to 2,900s square feet, mostly 2021 and later resales, and a yearly District charge worth pricing before you bid.',
  quickFacts: [
    { label: 'Builder', value: 'Toll Brothers (2019 trade-press coverage of Toll’s purchase of the lots, and a third-party copy of Toll’s old listing)', confidence: 'Reported' },
    { label: 'Homes', value: '119 single-family homes. District parcel A-3, 119 units', confidence: 'Verified' },
    { label: 'Home sizes', value: 'About 2,285 to 2,930 sq ft, one and two stories (third-party copy of Toll’s old listing). Plan names were not found', confidence: 'Reported' },
    { label: 'Built', value: 'Listings show 2021 to 2023', confidence: 'Reported' },
    { label: 'Gated', value: '{{bldg:windgate}}', confidence: 'Open' },
    { label: 'Age restriction', value: '{{bldage:windgate}}', confidence: 'Open' },
    { label: 'Monthly HOA', value: 'Listings show {{hoar:windgate}} a month. No association statement found', confidence: 'Reported' },
    { label: 'Yearly CDD', value: '{{cdd:windgate:0}}, {{fy}}. Includes the clubhouse lines', confidence: 'Verified' },
    { label: 'Clubhouse', value: 'Pays the District’s Avenir Clubhouse assessment (Blue Heron). Great Egret access is not stated', confidence: 'Verified' },
    { label: 'Market', value: 'Resale. We found no builder inventory', confidence: 'Open' },
  ],
  about: [
    'Windgate is the larger of Toll Brothers’ two early Avenir neighborhoods by home count, with 119 homes, and the more compact by size. Toll’s plans here run roughly 2,300 to 2,900 square feet in one- and two-story designs, which puts Windgate below Watermark’s larger plans and, in the resale market, usually below it in price too. For many buyers it is the entry point to a Toll home in Avenir.',
    'The yearly District charge is the number to price first. For {{fy}} the Community Development District bills about {{cdda:windgate}} a year on a Windgate home, which is a little lower than Watermark ({{cdda:watermark}}) and La Terre ({{cdda:la-terre}}). It appears on the November tax bill, so lenders count it. The HOA is the other piece. Listings show it anywhere from {{hoar:windgate}} a month, and we found no association statement, so get the current number and what it covers from the listing agent in writing before you offer.',
    'Windgate pays the District’s Avenir Clubhouse (Blue Heron) assessment, so residents are on the list for that clubhouse. We found no clubhouse, pool or court that belongs to Windgate alone. Whether Windgate can use the newer Great Egret Clubhouse is not stated in anything we read.',
    'There is no builder inventory to compare against, so a Windgate purchase is a resale purchase. The MLS files these homes under several spellings, and many sit only under the generic Avenir plat. The live feed shows the homes the MLS names for Windgate; the full Avenir search shows the rest, and we can search by street for you.',
  ],
  versus: [
    {
      heading: 'Windgate or Watermark',
      body: 'Both are Toll Brothers. Windgate has more homes (119 against 98) and smaller plans, so it generally costs less to buy. Watermark’s yearly District charge is a bit higher. If square footage matters most, look at Watermark. If budget does, start with Windgate.',
    },
    {
      heading: 'Windgate or La Terre',
      body: 'La Terre is K. Hovnanian’s 92 homes, with plans that reach into the 4,000s. Windgate’s plans are smaller and its yearly District charge a little lower ({{cdda:windgate}} against {{cdda:la-terre}}). Tour a plan in each and compare finishes and lot position.',
    },
    {
      heading: 'Windgate or Avondale',
      body: 'Avondale has DiVosta still building, so you can price a new home against a resale one. Windgate is resale only. Avondale’s District charge runs about {{cdda:avondale}} a year, so the decision turns on plan, lot, price and timing.',
    },
  ],
  homes: {
    intro:
      'Toll no longer lists Windgate. The sizes below come from a third-party copy of Toll’s old listing, and we could not find plan names or a current floor-plan page. We leave the plan names out rather than guess them.',
    collections: [
      {
        name: 'Toll Brothers designs',
        detail: 'One and two stories, about 2,285 to 2,930 sq ft. Plan names not found',
        status: 'Historical',
        confidence: 'Reported',
      },
    ],
    styles: 'We did not find named elevations or an architect for Windgate. Ask the listing agent which Toll plan a home is, and look up that plan’s original floor plan before you tour.',
    lots: 'Lot size was not published where we could read it. Listings show lots of about 7,000 square feet, which is a listing figure, not a plat. Check the survey on any home you pursue.',
    features: 'We did not find Toll’s feature list for Windgate. For any home you are serious about, ask for the original plan and the seller’s wind-mitigation and roof reports, because those drive insurance pricing.',
    officialLinks: [{ label: 'Avenir CDD {{fy}} budget (parcel A-3)', url: D }],
  },
  amenities: {
    intro:
      'Windgate has no clubhouse or pool of its own that we found. Residents are assessed for the District’s Avenir Clubhouse, so that is the facility tied to the home.',
    items: [
      { name: 'Gated entry', text: 'Brokers and listing records describe Windgate as gated. We found no builder or association document that says so, and nothing on staffing.', scope: 'Neighborhood only', status: 'Confirm' },
      ...sharedAmenityItems('windgate'),
      { name: 'Working farm, dog park and trails', text: 'Avenir-wide features listed with the clubhouses.', scope: 'Avenir community-wide' },
      { name: 'Guest rules and resident fees', text: 'The District publishes a fee schedule for the clubhouse. Ask what the HOA adds on top.', scope: 'Not included', status: 'Confirm' },
    ],
  },
  costs: {
    intro:
      'Plan on three yearly costs beyond the mortgage: the HOA, the District charge on your tax bill, and property tax and insurance. Only the District charge comes from a document we could read in full.',
    rows: [
      { label: 'HOA dues', amount: '{{hoar:windgate}} a month', period: 'per month', note: 'Listings seen in December 2026 show different amounts, and one lists grounds, pest control and security as included. Not an association statement.', confidence: 'Reported' },
      { label: 'Community Development District (CDD), gross', amount: '{{cdd:windgate:0}}', period: 'per year', note: '{{fy}} final budget, parcel A-3. Includes the Avenir Clubhouse operation and debt lines. On the November tax bill.', confidence: 'Verified' },
      { label: 'Property tax', amount: 'About 1.79% of assessed value', period: 'per year', note: 'Millage 17.8608 for 2025, applied to the value after purchase, before exemptions.', confidence: 'Verified' },
      { label: 'Homeowners insurance', amount: 'Varies', period: 'varies', note: 'Get a quote on the specific home before you contract.', confidence: 'Open' },
      { label: 'Landscaping and internet', amount: 'Not confirmed', period: 'varies', note: 'Ask whether yard care and bulk services are in the HOA.', confidence: 'Open' },
    ],
    extra: [
      { heading: 'Ask for the HOA in writing', body: 'The listing figures differ by almost $100 a month. Ask the listing agent for the current assessment and the association’s budget summary, and for what the dues include, before you write an offer.' },
    ],
  },
  seller: {
    intro:
      'In Windgate you compete with a handful of neighbors, and buyers will also look at Watermark and La Terre.',
    points: [
      { heading: 'Price on plan and lot', body: 'A one-story plan and a two-story plan are different markets. We use plan-level comparables, not a neighborhood average.' },
      { heading: 'Settle the HOA question first', body: 'Listings in Windgate show different HOA numbers. Confirm yours and put the current figure in your listing so buyers do not find it later.' },
      { heading: 'Show what you added', body: 'Pools, screened lanais and landscaping count. Gather the permits and receipts.' },
      { heading: 'Timing', body: 'With 119 homes, one new listing changes what buyers see. We check what else is on the market in Avenir before choosing a launch date.' },
    ],
  },
  listings: {
    scope: hoodScope('windgate'),
    bands: [
      ['Under $1M', undefined, 1000000],
      ['$1M to $1.2M', 1000000, 1200000],
      ['$1.2M to $1.4M', 1200000, 1400000],
      ['$1.4M and up', 1400000, undefined],
    ],
    note:
      'This feed shows homes the MLS names for Windgate. Many Windgate homes are filed only under the generic Avenir plat, so the full Avenir search shows more. We can also search by street for you.',
  },
  similar: [
    { key: 'watermark', why: 'The other Toll neighborhood, with larger plans.' },
    { key: 'la-terre', why: 'K. Hovnanian’s 92 homes with a similar yearly District charge.' },
    { key: 'avondale', why: 'A builder still selling and a lower entry price.' },
    { key: 'lambiance', why: 'Kolter’s smaller neighborhood with a lower yearly charge.' },
  ],
  crossLinks: [
    { href: '/communities/palm-beach-gardens', label: 'Palm Beach Gardens', text: 'The city around Avenir.' },
    { href: '/communities/alton', label: 'Alton', text: 'The neighboring master-planned community.' },
    { href: '/communities/panther-national', label: 'Panther National', text: 'The golf club in the same master plan.' },
    { href: '/blog/cost-of-living-in-palm-beach-gardens-florida', label: 'Cost of living in Palm Beach Gardens', text: 'What a year in the city costs.' },
  ],
  faqs: [
    { q: 'Who built Windgate?', a: 'Toll Brothers. Trade press reported Toll’s 2019 purchase of the lots, and a third-party copy of Toll’s old listing shows 119 homes.' },
    { q: 'How many homes are in Windgate?', a: '119 single-family homes, which matches the District’s unit count for parcel A-3.' },
    { q: 'How big are the homes?', a: 'About 2,285 to 2,930 square feet in the original designs, one and two stories. Confirm the heated area on each listing.' },
    { q: 'What is the CDD?', a: '{{cdd:windgate:0}} a year for {{fy}}, which includes the Avenir Clubhouse lines and debt service. It is on the November tax bill.' },
    { q: 'What is the HOA?', a: 'Listings show {{hoar:windgate}} a month. We did not find an association statement, so confirm the current amount and what it covers.' },
    { q: 'Is Windgate gated?', a: 'Brokers and listing records describe it as gated. We found no builder or association statement, so confirm the entry and any staffing.' },
    { q: 'Is Windgate 55 and over?', a: 'We found no age restriction. See Regency at Avenir or Esprit for Avenir’s 55-plus neighborhoods.' },
    { q: 'Can Windgate residents use the Avenir clubhouses?', a: 'Windgate pays the District’s Avenir Clubhouse (Blue Heron) assessment. Great Egret access is not stated in anything we read, so ask in writing.' },
    { q: 'How many Windgate homes are for sale?', a: 'It changes, so this page does not print a number. The live feed shows the homes the MLS names for Windgate.' },
  ],
  sources: [
    { label: 'Avenir CDD {{fy}} budget', url: '{{cddurl}}', used: 'Parcel A-3 (Windgate) 119 units, assessment and clubhouse lines' },
    { label: 'Avenir clubhouses', url: 'https://avenirpbg.com/clubhouses/', used: 'Clubhouse descriptions. Developer marketing' },
    { label: 'The Real Deal: Toll Brothers buys home sites at Avenir, June 2019', url: 'https://therealdeal.com/miami/2019/06/03/toll-brothers-buys-home-sites-at-avenir-in-palm-beach-gardens', used: 'Toll’s purchase of lots for Windgate and Watermark. Secondary' },
    { label: 'MLS listing records, December 2026', url: 'https://search.doyouneedahome.com', used: 'Build years, HOA figures, gating, MLS name spellings. Secondary' },
  ],
  notVerified: [
    'The Windgate HOA amount and what it covers. Listings disagree.',
    'Whether the neighborhood is gated, and any staffing. Brokers say gated; no builder or association statement was found.',
    'Toll’s plan names and feature list, because Toll no longer shows a Windgate page.',
    'Lot dimensions and how many homesites are on the water or a preserve.',
    'Whether Windgate residents can use the Great Egret Clubhouse.',
    'The year sales opened, and the size range. Both come from secondary sources, which say 2020 and about 2,285 to 2,930 square feet.',
    'School assignment for a specific address.',
  ],
  reviewed: 'December 11, 2026',
  reviewedIso: '2026-12-11',
}
