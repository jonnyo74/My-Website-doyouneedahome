import type { HoodPage } from './types.ts'
import { sharedAmenityItems } from '../avenirAmenities.ts'
import { hoodScope } from './scopes.ts'

// Watermark at Avenir (District parcel A-1). Sources read 2026-12-11.
// Toll Brothers no longer shows a Watermark page, so the builder facts below come from the
// developer's own 2020 announcement and the District budget. Anything from a listing is labeled Reported.

const D = 'https://avenirpbg.com/grand-opening-event-this-weekend-at-avenir-for-3-new-model-homes/'

export const WATERMARK: HoodPage = {
  key: 'watermark',
  slug: 'watermark-avenir',
  name: 'Watermark',
  fullName: 'Watermark at Avenir',
  metaTitle: 'Watermark at Avenir Homes for Sale | DO Homes Group',
  metaDescription:
    'Watermark at Avenir: 98 Toll Brothers homes in Palm Beach Gardens. Sizes, true yearly costs with CDD and HOA, clubhouse access, live listings and recent sales.',
  lede:
    'Toll Brothers’ 98-home neighborhood, one of Avenir’s earlier ones: larger plans on 70-foot homesites, and a resale market where the yearly District charge matters as much as the price.',
  quickFacts: [
    { label: 'Builder', value: 'Toll Brothers (named in the developer’s September 2020 announcement of the model homes)', confidence: 'Reported' },
    { label: 'Homes', value: '98 single-family homes. District parcel A-1, 98 units', confidence: 'Verified' },
    { label: 'Home sizes', value: '3,447 to 3,998 sq ft, one and two stories, five designs at launch in 2020 (developer)', confidence: 'Reported' },
    { label: 'Homesites', value: '70-foot homesites (developer, 2020). Lot square footage was not found', confidence: 'Reported' },
    { label: 'Gated', value: '{{bldg:watermark}}', confidence: 'Open' },
    { label: 'Age restriction', value: '{{bldage:watermark}}', confidence: 'Open' },
    { label: 'Monthly HOA', value: '{{hoa:watermark}} on a 2026 listing. No association statement found', confidence: 'Reported' },
    { label: 'Yearly CDD', value: '{{cdd:watermark:0}}, {{fy}}. Includes the clubhouse lines', confidence: 'Verified' },
    { label: 'Clubhouse', value: 'Pays the District’s Avenir Clubhouse assessment (Blue Heron). Great Egret access is not stated', confidence: 'Verified' },
    { label: 'Market', value: 'Resale. We found no builder inventory', confidence: 'Open' },
  ],
  about: [
    'Watermark is one of two Toll Brothers neighborhoods that opened in Avenir in 2020, and it is the one with the larger homes. Toll’s plans here ran about 3,450 to 4,000 square feet at launch, on 70-foot homesites, with one- and two-story designs. There are only 98 homes, so a handful come up for sale in a year and each one is worth looking at closely.',
    'The number that separates Watermark from similar-looking neighborhoods is the yearly District charge. For {{fy}} the Community Development District bills about {{cdda:watermark}} a year on a Watermark home, and that is before the HOA. It is slightly higher than Windgate’s ({{cdda:windgate}}) and La Terre’s ({{cdda:la-terre}}) because Watermark carries more debt service. That charge shows up on your November tax bill, so a lender counts it as a housing cost. Build it into your payment, not just the list price.',
    'Watermark pays into the Avenir Clubhouse, the District-run Blue Heron Clubhouse, through that same assessment, so residents are on the District’s list for it. We found no clubhouse, pool or court that belongs to Watermark alone. Whether Watermark residents can use the new Great Egret Clubhouse in the west of Avenir is not stated in anything we could read, so ask before you assume it.',
    'Because the builder is no longer selling here, buying in Watermark means buying resale. The MLS files these homes inconsistently, and some are listed only under the generic Avenir plat instead of the Watermark name. The live feed below shows the homes the MLS names for Watermark, and the full Avenir search shows the rest. If you are watching this neighborhood, call us and we will search by street so none is missed.',
  ],
  versus: [
    {
      heading: 'Watermark or Windgate',
      body: 'Both are Toll Brothers neighborhoods that opened in Avenir in 2020. Watermark has 98 homes and the larger plans. Windgate has 119 homes and smaller plans, so it generally sits lower in price. If you want the most space Toll built in this part of Avenir, start with Watermark.',
    },
    {
      heading: 'Watermark or La Terre',
      body: 'La Terre is K. Hovnanian’s 92-home neighborhood, with plans that the builder’s marketing put at roughly 2,500 to over 4,000 square feet. The yearly District charge is close ({{cdda:la-terre}} against Watermark’s {{cdda:watermark}}). Compare the specific plan and lot, not the neighborhood name.',
    },
    {
      heading: 'Watermark or Avondale',
      body: 'Avondale has a builder still selling and a lower entry price, so you can compare new and resale side by side. Watermark is resale only and the homes are bigger. If new construction matters to you, Avondale or Apex is where Avenir’s builders are active.',
    },
  ],
  homes: {
    intro:
      'Toll Brothers sold five designs here. Toll no longer lists Watermark, and we could not find the plan names or a floor-plan page, so this section describes what the developer published in 2020 and leaves the plan names out rather than guess them.',
    collections: [
      {
        name: 'Toll Brothers designs (five at launch)',
        detail: 'One and two stories, about 3,447 to 3,998 sq ft. Priced from the low $700,000s when sales opened in 2020. Plan names not found',
        status: 'Historical',
        confidence: 'Reported',
        url: D,
      },
    ],
    styles:
      'Toll marketed the architecture as a blend of modern trends and coastal influences. We did not find named elevations or an architect. When you tour a resale home, ask the listing agent which Toll plan it is, then look up the plan’s original floor plan.',
    lots:
      'The developer described 70-foot homesites. Lot area and the number of lake or preserve lots were not published where we could read them, so check the survey on any home you are serious about.',
    features:
      'We did not find Toll’s feature list for Watermark. For any home you are serious about, ask the listing agent for the original plan and the seller for the wind-mitigation and roof reports, because those drive insurance pricing.',
    officialLinks: [{ label: 'Avenir: Toll Brothers model-home announcement, September 2020', url: D }],
  },
  amenities: {
    intro:
      'Watermark has no clubhouse or pool of its own that we found. Residents are assessed for the District’s Avenir Clubhouse, so that is the facility tied to the home.',
    items: [
      { name: 'Gated entry', text: 'Brokers describe Watermark as gated. We found no builder or association document that says so, and no statement about staffing.', scope: 'Neighborhood only', status: 'Confirm' },
      ...sharedAmenityItems('watermark'),
      { name: 'Working farm, dog park and trails', text: 'Avenir-wide features listed with the clubhouses.', scope: 'Avenir community-wide' },
      { name: 'Guest rules and resident fees', text: 'The District publishes a fee schedule for the clubhouse. Ask what the HOA adds on top.', scope: 'Not included', status: 'Confirm' },
    ],
  },
  costs: {
    intro:
      'Plan on three yearly costs beyond the mortgage: the HOA, the District charge on your tax bill, and the usual property tax and insurance. Only the District charge comes from a document we could read in full.',
    rows: [
      { label: 'HOA dues', amount: '{{hoa:watermark}} a month ({{hoayr:watermark}} a year)', period: 'per month', note: 'One 2026 listing. Not an association statement. What it covers is not confirmed.', confidence: 'Reported' },
      { label: 'Community Development District (CDD), gross', amount: '{{cdd:watermark:0}}', period: 'per year', note: '{{fy}} final budget, parcel A-1. Includes the Avenir Clubhouse operation and debt lines. On the November tax bill.', confidence: 'Verified' },
      { label: 'Property tax', amount: 'About 1.79% of assessed value', period: 'per year', note: 'Millage 17.8608 for 2025, applied to the value after purchase, before exemptions.', confidence: 'Verified' },
      { label: 'Homeowners insurance', amount: 'Varies', period: 'varies', note: 'Get a quote on the specific home before you contract. Age, roof and wind mitigation drive the price.', confidence: 'Open' },
      { label: 'Landscaping and internet', amount: 'Not confirmed', period: 'varies', note: 'Ask whether yard care and bulk services are in the HOA.', confidence: 'Open' },
    ],
    extra: [
      { heading: 'Why the District charge is high here', body: 'About {{debt:watermark:0}} of the {{fy}} charge is debt service on District bonds, and the Avenir Clubhouse operating and debt lines are on top of that. The District sets the charge each year, so the figure moves. Ask whether the seller has prepaid any of the bond principal.' },
    ],
  },
  seller: {
    intro:
      'In a 98-home neighborhood, a buyer will compare your home with the last few that sold, and with homes in Windgate and La Terre.',
    points: [
      { heading: 'Price on plan, lot and condition', body: 'A two-story plan on a good homesite and a one-story plan on a smaller one are different markets. We use plan-level comparables, not a neighborhood average.' },
      { heading: 'Make the carrying cost easy to see', body: 'Buyers see the District charge before they make an offer. A clear one-page sheet of HOA, District charge and recent tax bill removes the surprise.' },
      { heading: 'Show what you added', body: 'Pools, screened lanais, impact glass upgrades and landscaping all count. Gather the permits and receipts.' },
      { heading: 'Timing', body: 'With few homes, one new listing changes what buyers see. We look at what else is on the market, in Watermark and in Avenir, before choosing a launch date.' },
    ],
  },
  listings: {
    scope: hoodScope('watermark'),
    bands: [
      ['Under $1.2M', undefined, 1200000],
      ['$1.2M to $1.4M', 1200000, 1400000],
      ['$1.4M to $1.6M', 1400000, 1600000],
      ['$1.6M and up', 1600000, undefined],
    ],
    note:
      'This feed shows homes the MLS names for Watermark. Many Watermark homes are filed only under the generic Avenir plat, so the full Avenir search shows more. We can also search by street for you.',
  },
  similar: [
    { key: 'windgate', why: 'The other Toll neighborhood, with smaller plans.' },
    { key: 'la-terre', why: 'K. Hovnanian’s 92 homes with a similar yearly District charge.' },
    { key: 'avondale', why: 'Lower entry price and a builder still selling.' },
    { key: 'coral-isles', why: 'Larger estate homes on bigger lots, at a higher price.' },
  ],
  crossLinks: [
    { href: '/communities/palm-beach-gardens', label: 'Palm Beach Gardens', text: 'The city around Avenir.' },
    { href: '/communities/alton', label: 'Alton', text: 'The neighboring master-planned community.' },
    { href: '/communities/panther-national', label: 'Panther National', text: 'The golf club in the same master plan.' },
    { href: '/blog/best-neighborhoods-in-palm-beach-gardens-florida', label: 'Best neighborhoods in Palm Beach Gardens', text: 'Our local guide to the city’s neighborhoods.' },
  ],
  faqs: [
    { q: 'Who built Watermark?', a: 'Toll Brothers. Avenir’s developer named Toll in its September 2020 announcement of the model homes.' },
    { q: 'How many homes are in Watermark?', a: '98 single-family homes, which matches the District’s unit count for parcel A-1.' },
    { q: 'How big are the homes?', a: 'About 3,447 to 3,998 square feet in the original designs, one and two stories. Resale listings use their own measurements, so confirm the heated area on each home.' },
    { q: 'What is the CDD?', a: '{{cdd:watermark:0}} a year for {{fy}}, which includes the Avenir Clubhouse lines and debt service. It is on the November tax bill.' },
    { q: 'What is the HOA?', a: 'A 2026 listing shows {{hoa:watermark}} a month. We did not find an association statement, and what it covers is not confirmed.' },
    { q: 'Is Watermark gated?', a: 'Brokers describe it as gated. We found no builder or association statement, so confirm the entry and any staffing before you rely on it.' },
    { q: 'Is Watermark 55 and over?', a: 'We found no age restriction. See Regency at Avenir or Esprit for Avenir’s 55-plus neighborhoods.' },
    { q: 'Can Watermark residents use the Avenir clubhouses?', a: 'Watermark pays the District’s Avenir Clubhouse (Blue Heron) assessment. Great Egret access is not stated in anything we read, so ask in writing.' },
    { q: 'How many Watermark homes are for sale?', a: 'It changes, so this page does not print a number. The live feed shows the homes the MLS names for Watermark.' },
  ],
  sources: [
    { label: 'Avenir: Toll Brothers model-home announcement, September 2020', url: D, used: 'Toll Brothers, 98 homes, 3,447 to 3,998 sq ft, 70-foot homesites, 2020 pricing. Developer marketing' },
    { label: 'Avenir CDD {{fy}} budget', url: '{{cddurl}}', used: 'Parcel A-1 (Watermark) 98 units, assessment and clubhouse lines' },
    { label: 'Avenir clubhouses', url: 'https://avenirpbg.com/clubhouses/', used: 'Clubhouse descriptions. Developer marketing' },
    { label: 'MLS listing records, December 2026', url: 'https://search.doyouneedahome.com', used: 'MLS name spellings, a 2026 HOA figure. Secondary' },
  ],
  notVerified: [
    'The Watermark HOA amount and what it covers. We have one listing figure.',
    'Whether the neighborhood is gated, and any staffing. Brokers say gated; no builder or association statement was found.',
    'Toll’s plan names, because Toll no longer shows a Watermark page.',
    'Lot square footage and how many homesites are on the water or a preserve.',
    'Whether Watermark residents can use the Great Egret Clubhouse.',
    'Completion years for individual homes.',
    'School assignment for a specific address.',
  ],
  reviewed: 'December 11, 2026',
  reviewedIso: '2026-12-11',
}
