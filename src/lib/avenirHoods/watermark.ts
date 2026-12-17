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
    { label: 'Builder', value: 'Toll Brothers', confidence: 'Reported' },
    { label: 'Homes', value: '98 single-family homes', confidence: 'Verified' },
    { label: 'Home sizes', value: '3,447 to 3,998 sq ft, one and two stories, five designs when sales opened in 2020', confidence: 'Reported' },
    { label: 'Homesites', value: '70 feet wide. Check the survey for lot size', confidence: 'Reported' },
    { label: 'Gated', value: '{{bldg:watermark}}', confidence: 'Open' },
    { label: 'Age restriction', value: '{{bldage:watermark}}', confidence: 'Open' },
    { label: 'HOA', value: 'Yes, through the neighborhood’s own association. Ask for the current budget and what it covers', confidence: 'Reported' },
    { label: 'District (CDD) charge', value: 'Billed by the District on the property tax bill ({{fy}} budget). Ask for the amount on the specific lot', confidence: 'Verified' },
    { label: 'Clubhouse', value: 'Your yearly District charge includes the Blue Heron Clubhouse. Ask whether Great Egret access is included', confidence: 'Verified' },
    { label: 'Market', value: 'Resale. The builder is no longer selling here', confidence: 'Open' },
  ],
  about: [
    'Watermark is one of two Toll Brothers neighborhoods that opened in Avenir in 2020, and it is the one with the larger homes. Toll’s plans here ran about 3,450 to 4,000 square feet at launch, on 70-foot homesites, with one- and two-story designs. There are only 98 homes, so a handful come up for sale in a year and each one is worth looking at closely.',
    'What sets Watermark apart from similar-looking neighborhoods is the yearly District charge. The Community Development District (CDD) bills it on your November tax bill, on top of the HOA. It is slightly higher than Windgate’s and La Terre’s because more of it goes to paying off debt. A lender counts it as a housing cost, so build it into your monthly budget along with the price.',
    'That same charge includes the District-run Blue Heron Clubhouse, also called the Avenir Clubhouse. No clubhouse, pool or court belongs to Watermark alone. Ask before you assume you can also use the Great Egret Clubhouse on Avenir’s west side.',
    'Because the builder is no longer selling here, buying in Watermark means buying resale. Some of these homes are listed only as Avenir, without the Watermark name, so the full Avenir search may show more. If you are watching this neighborhood, call us and we will search street by street so you do not miss one.',
  ],
  versus: [
    {
      heading: 'Watermark or Windgate',
      body: 'Both are Toll Brothers neighborhoods that opened in Avenir in 2020. Watermark has 98 homes and the larger plans. Windgate has 119 homes and smaller plans, so it generally sits lower in price. If you want the most space Toll built in this part of Avenir, start with Watermark.',
    },
    {
      heading: 'Watermark or La Terre',
      body: 'La Terre is K. Hovnanian’s 92-home neighborhood, with plans that the builder’s marketing put at roughly 2,500 to over 4,000 square feet. The two yearly District charges are close. Compare the specific plan and lot, not the neighborhood name.',
    },
    {
      heading: 'Watermark or Avondale',
      body: 'Avondale offers new construction and a lower entry price, so you can compare new and resale side by side. Watermark is resale only and the homes are bigger. If new construction matters to you, Avondale or Apex is where Avenir’s builders are active.',
    },
  ],
  homes: {
    intro:
      'Toll Brothers offered five designs here when sales opened in 2020. Ask us to help you identify the plan on any home you like.',
    collections: [
      {
        name: 'Past builder collection: Toll Brothers (five designs at launch)',
        detail: 'One and two stories, about 3,447 to 3,998 sq ft. Priced from the low $700,000s when sales opened in 2020',
        status: 'Historical',
        confidence: 'Reported',
        url: D,
      },
    ],
    styles:
      'Toll marketed the architecture as a blend of modern trends and coastal influences. When you tour a resale home, ask the listing agent which Toll plan it is, then look up the plan’s original floor plan.',
    lots:
      'Homesites are about 70 feet wide. Check the survey for the lot size, and look at what is behind any home you are serious about.',
    features:
      'For any home you are serious about, ask the listing agent for the original plan and the seller for the wind-mitigation and roof reports, because those drive insurance pricing.',
    officialLinks: [{ label: 'Avenir: Toll Brothers model-home announcement, September 2020', url: D }],
  },
  amenities: {
    intro:
      'Watermark has no clubhouse or pool of its own. The yearly District charge includes the Avenir Clubhouse, so that is the one tied to your home.',
    items: [
      { name: 'Gated entry', text: 'Brokers describe Watermark as gated. Confirm the gate and any staffing with the association before you buy.', scope: 'Neighborhood only', status: 'Confirm' },
      ...sharedAmenityItems('watermark'),
      { name: 'Working farm, dog park and trails', text: 'Avenir-wide features listed with the clubhouses.', scope: 'Avenir community-wide' },
      { name: 'Guest rules and resident fees', text: 'The clubhouse has its own guest rules and fee schedule. Ask what the HOA adds on top.', scope: 'Not included', status: 'Confirm' },
    ],
  },
  costs: {
    intro:
      'Plan on three yearly costs beyond the mortgage: the HOA, the District charge on your tax bill, and the usual property tax and insurance. Confirm the HOA with the association.',
    rows: [
      { label: 'HOA dues', amount: 'Set in the association budget', period: 'per month', note: 'Ask for the current budget, what the dues cover and whether a special assessment is pending.', confidence: 'Reported' },
      { label: 'Community Development District (CDD)', amount: 'See the tax bill', period: 'per year', note: 'On the November tax bill ({{fy}} budget). Includes the Avenir Clubhouse and debt that pays down over time.', confidence: 'Verified' },
      { label: 'Property tax', amount: 'About 1.79% of assessed value', period: 'per year', note: 'Millage 17.8608 for 2025, applied to the value after purchase, before exemptions.', confidence: 'Verified' },
      { label: 'Homeowners insurance', amount: 'Varies', period: 'varies', note: 'Get a quote on the specific home before you contract. Age, roof and wind mitigation drive the price.', confidence: 'Open' },
      { label: 'Landscaping and internet', amount: 'Ask the association', period: 'varies', note: 'Ask whether yard care and bulk services are in the HOA.', confidence: 'Open' },
    ],
    extra: [
      { heading: 'Why the District charge is higher here', body: 'Much of the {{fy}} charge pays off District bonds, and the Avenir Clubhouse is on top of that. The District sets the charge each year, so it can change. Ask whether the seller has paid off any of the bond balance early.' },
    ],
  },
  seller: {
    intro:
      'In a 98-home neighborhood, a buyer will compare your home with the last few that sold, and with homes in Windgate and La Terre.',
    points: [
      { heading: 'Price on plan, lot and condition', body: 'A two-story plan on a good homesite and a one-story plan on a smaller one are different markets. We compare your home with sales of similar plans, not a neighborhood average.' },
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
      'These are homes listed under the Watermark name. Many are listed only as Avenir, so check the full Avenir search too. We can also search by street for you.',
  },
  similar: [
    { key: 'windgate', why: 'The other Toll neighborhood, with smaller plans.' },
    { key: 'la-terre', why: 'K. Hovnanian’s 92 homes with a similar yearly District charge.' },
    { key: 'avondale', why: 'Lower entry price and new construction.' },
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
    { q: 'How many homes are in Watermark?', a: '98 single-family homes.' },
    { q: 'How big are the homes?', a: 'About 3,447 to 3,998 square feet in the original designs, one and two stories. Resale listings use their own measurements, so confirm the heated area on each home.' },
    { q: 'What is the CDD?', a: 'It is the yearly District charge on your November tax bill, and it includes the Avenir Clubhouse and debt that pays down over time. Check the tax bill for the amount on a specific home.' },
    { q: 'What is the HOA?', a: 'The neighborhood has its own association. Ask it for the current budget, what the dues cover and whether a special assessment is pending.' },
    { q: 'Is Watermark gated?', a: 'Brokers describe it as gated. Confirm the entry and any staffing with the association before you rely on it.' },
    { q: 'Is Watermark 55 and over?', a: 'It is not marketed as an age-restricted neighborhood. See Regency at Avenir or Esprit for Avenir’s 55-plus neighborhoods.' },
    { q: 'Can Watermark residents use the Avenir clubhouses?', a: 'Watermark’s yearly District charge includes the Blue Heron Clubhouse. For Great Egret access, ask in writing.' },
    { q: 'How many Watermark homes are for sale?', a: 'It changes from week to week. See the homes listed above, or ask us about others in Watermark.' },
  ],
  sources: [
    { label: 'Avenir: Toll Brothers model-home announcement, September 2020', url: D, used: 'Toll Brothers, 98 homes, 3,447 to 3,998 sq ft, 70-foot homesites, 2020 pricing. Developer marketing' },
    { label: 'Avenir CDD {{fy}} budget', url: '{{cddurl}}', used: 'Watermark home count and District charges, including the clubhouse' },
    { label: 'Avenir clubhouses', url: 'https://avenirpbg.com/clubhouses/', used: 'Clubhouse descriptions. Developer marketing' },
    { label: 'MLS listing records, December 2026', url: 'https://search.doyouneedahome.com', used: 'Listing names and HOA information' },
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
