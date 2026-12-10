import type { HoodPage } from './types.ts'
import { hoodScope } from './scopes.ts'

// L'Ambiance at Avenir (Pod 20). Sources read 2026-12-10.

const K = 'https://www.kolterhomes.com/new-homes/palm-beach-gardens-florida-lambiance-avenir'

const plan = (name: string, id: string, slug: string, detail: string) => ({
  name, detail, status: 'Current' as const, confidence: 'Verified' as const, url: `${K}/${id}/floorplan/${slug}/`,
})

export const LAMBIANCE: HoodPage = {
  key: 'lambiance',
  slug: 'lambiance-avenir',
  name: 'L’Ambiance',
  fullName: 'L’Ambiance at Avenir',
  metaTitle: 'L’Ambiance at Avenir Homes for Sale, Palm Beach Gardens | DO Homes Group',
  metaDescription:
    'L’Ambiance at Avenir by Kolter Homes: 144 gated homes in Palm Beach Gardens. Plans, prices, HOA and CDD costs, live listings, and buying new or resale.',
  lede:
    'Kolter’s small, gated neighborhood of 144 single-family homes: contemporary plans from the $800s, one of Avenir’s lowest yearly District charges, and a mix of new and resale.',
  quickFacts: [
    { label: 'Builder', value: 'Kolter Homes', confidence: 'Verified' },
    { label: 'Pod and City record', value: 'Pod 20. Approved November 3, 2022; models amended December 6, 2023', confidence: 'Verified' },
    { label: 'Homes', value: '144 single-family homes (county, District, marketing)', confidence: 'Verified' },
    { label: 'Plans', value: 'Eight, 1,911 to 2,776 living sq ft, 2 to 3 bedrooms with options up to 5 or 6 (Kolter)', confidence: 'Verified' },
    { label: 'Builder prices', value: 'Julia from $842,990, Sydney from $1,132,990. Kolter says “from the $800s”', confidence: 'Verified' },
    { label: 'Lots', value: 'District classes of 55 ft (75 lots) and 65 ft (69 lots)', confidence: 'Verified' },
    { label: 'Gated', value: 'Yes (Kolter)', confidence: 'Verified' },
    { label: 'Age restriction', value: 'None found', confidence: 'Open' },
    { label: 'Monthly HOA', value: 'Conflicting: {{hoa:lambiance}} on a July 2026 sale; {{hoalo:lambiance}} in undated marketing, plus a separate clubhouse fee of {{hoacf:lambiance}}', confidence: 'Open' },
    { label: 'Yearly CDD', value: '{{cdd:lambiance:0}} (55 ft) or {{cdd:lambiance:1}} (65 ft), {{fy}}', confidence: 'Verified' },
    { label: 'Neighborhood amenities', value: 'None of its own found. Residents use the Great Egret Clubhouse', confidence: 'Open' },
    { label: 'New and resale', value: 'Both. Kolter is selling and the MLS shows resale homes', confidence: 'Verified' },
  ],
  about: [
    'L’Ambiance is Kolter’s smaller Avenir neighborhood. It has 144 homes, and about half carried a home on the county roll this year. Kolter’s plans run from 1,911 to 2,776 living square feet, and most can be extended with a flex room, a bonus room or an extra bedroom. Prices start in the low-to-mid $800,000s for the smallest plans.',
    'A neighborhood this size makes a small market. Few homes are listed at a time, so a buyer who sees one they like should compare it with the builder’s offer on the same plan the same day. The MLS shows new and resale homes together, and prices overlap.',
    'Two numbers deserve care. The first is the HOA, where we found a July 2026 sale at {{hoa:lambiance}} a month and a marketing page at {{hoalo:lambiance}} plus a clubhouse fee of {{hoacf:lambiance}}. The marketing page is undated and the sale is dated, so we lean to {{hoa:lambiance}} and say it is unconfirmed. The second is the yearly District charge, which at about {{cdda:lambiance}} is among the lowest in Avenir because L’Ambiance is not on the Avenir Clubhouse list.',
    'There is no private clubhouse here. Kolter points L’Ambiance buyers to the Great Egret Clubhouse across the street. Its restaurant and resort pool were described by the developer as part of a later phase, so ask which parts are open when you tour.',
  ],
  versus: [
    {
      heading: 'L’Ambiance or Esprit',
      body: 'Same builder and the same plan sizes. Esprit is gated 55-plus with its own clubhouse under construction. L’Ambiance is open to all ages with a lower yearly District charge. If age is not a requirement, L’Ambiance is the simpler comparison.',
    },
    {
      heading: 'L’Ambiance or Avondale',
      body: 'Avondale is larger at 390 homes and has a higher yearly District charge. L’Ambiance’s homes are a little smaller on average and its price floor is higher than Avondale’s.',
    },
    {
      heading: 'L’Ambiance or Apex',
      body: 'Apex builds larger and has more inventory. L’Ambiance is smaller and lower in yearly cost.',
    },
  ],
  homes: {
    intro:
      'Kolter lists eight plans. We read the Julia and Sydney pages in full. Prices for the other six were not on pages we could read, so we show Kolter’s figures only where we have them. A third-party site mentions named collections that Kolter’s current pages do not use.',
    collections: [
      plan('Gloria', '5820', 'gloria', '2 bed (up to 4), 2 bath, 2-car, 1,911 living sq ft. New plan, announced July 2026'),
      plan('Julia', '5165', 'julia', '2 bed (up to 4), flex room, 2 bath, 2-car, 1,968 living sq ft. One story with optional second floor. From $842,990'),
      plan('Lila', '5167', 'lila', '3 bed (up to 5), 3 bath, 2-car (optional 3), 2,129 living sq ft'),
      plan('Madison', '5168', 'madison', '3 bed (up to 5), flex room, 3 bath, 2-car, 2,289 living sq ft'),
      plan('Nina', '5821', 'nina', '3 bed (up to 4), 3 bath, 3-car, 2,363 living sq ft. New plan, announced July 2026'),
      plan('Paige', '5170', 'paige', '3 bed (up to 6), flex room, 3 bath, 3-car, 2,490 living sq ft'),
      plan('Riley', '5171', 'riley', '3 bed (up to 5), flex room, 3.5 bath, 2-car, 2,586 living sq ft'),
      plan('Sydney', '5172', 'sydney', '3 bed (up to 5), flex room, 3.5 bath, 2-car plus 1-car split garage (option up to 4), 2,776 living sq ft. From $1,132,990'),
    ],
    styles: 'Kolter describes contemporary, modern architecture. Style names were not on the pages we read.',
    lots: 'The District shows 55 ft and 65 ft lots. A marketing page says many homesites have lake or preserve views. Kolter’s plan pages say homesites may carry an additional cost not included in the base price, and premiums are not published.',
    features: 'Kolter mentions great rooms, flex rooms, extended garages, bonus rooms and brand partners such as Moen, Carrier and GE. A standard-features list was not available. Ask for it.',
    officialLinks: [
      { label: 'Kolter Homes: L’Ambiance at Avenir', url: `${K}/` },
      { label: 'Julia plan', url: `${K}/5165/floorplan/julia/` },
      { label: 'Sydney plan', url: `${K}/5172/floorplan/sydney/` },
    ],
  },
  amenities: {
    intro:
      'We found no amenity that belongs to L’Ambiance alone. Kolter’s page names the Great Egret Clubhouse for residents. How access works and what it costs are not published.',
    items: [
      { name: 'Gated entry', text: 'Kolter calls it gated. A marketing page mentions an Envera gate system.', scope: 'Neighborhood only', status: 'Confirm' },
      { name: 'Great Egret Clubhouse', text: 'Kolter names it for residents: full-service restaurant, bars, fitness center, playgrounds and sports courts. The developer describes the restaurant and resort pool as a later phase, so confirm what is open.', scope: 'Avenir community-wide', status: 'Under construction' },
      { name: 'Clubhouse fee', text: 'A marketing page lists a monthly clubhouse fee of {{hoacf:lambiance}}. Whether it is required is not confirmed.', scope: 'Optional or paid', status: 'Confirm' },
      { name: 'Golf', text: 'Panther National and Sand Hill Crane are inside Avenir and need separate membership or play terms.', scope: 'Optional or paid' },
    ],
  },
  costs: {
    intro:
      'The yearly District charge is one of the lowest in Avenir. The HOA figures conflict, so we show the range and say which is better supported.',
    rows: [
      { label: 'HOA dues', amount: '{{hoa:lambiance}} a month ({{hoayr:lambiance}} a year) on the latest sale', period: 'per month', note: 'July 2026 sale. An undated marketing page shows {{hoalo:lambiance}} a month plus {{hoacf:lambiance}} for the clubhouse, which could explain the difference. Not an association statement.', confidence: 'Open' },
      { label: 'Community Development District (CDD), gross', amount: '{{cdd:lambiance:0}} (55 ft) or {{cdd:lambiance:1}} (65 ft)', period: 'per year', note: '{{fy}} final budget, parcel A-20. No Avenir Clubhouse charge. On the November tax bill.', confidence: 'Verified' },
      { label: 'Property tax', amount: 'About 1.79% of assessed value', period: 'per year', note: 'Millage 17.8608 for 2025, applied to the value after purchase, before exemptions.', confidence: 'Verified' },
      { label: 'Homeowners insurance', amount: 'Varies', period: 'varies', note: 'Quote for the specific plan.', confidence: 'Open' },
      { label: 'Builder premiums', amount: 'Homesite and options', period: 'one time', note: 'Kolter says homesites may carry an additional cost not in the base price.', confidence: 'Reported' },
    ],
    lotNote: 'The 65 ft lot pays {{cdddiff:lambiance:0:1}} a year more than the 55 ft lot.',
    extra: [
      { heading: 'Which HOA number to believe', body: 'Ask the seller or builder for the current association statement and whether a clubhouse fee is billed separately. A resale listing may quote one of the figures and omit the other.' },
    ],
  },
  newConstruction: {
    intro:
      'Kolter is selling in L’Ambiance. Because the neighborhood is small, availability changes quickly.',
    points: [
      { heading: 'Register before the first visit', body: 'Kolter’s realtor policy text was not available to us. Call us first so we can get the terms and register you.' },
      { heading: 'Plan names and sizes', body: 'The plans repeat the Esprit sizes under different names. Compare sizes, garages and lots.' },
      { heading: 'Promotion', body: 'Kolter showed a savings event of up to $100,000 expiring December 31, 2026, with terms. It is a builder condition, not a promise of savings.' },
      { heading: 'Move-in homes', body: 'Kolter’s own page and other sites can disagree about which spec homes exist, so we check with the builder before you tour.' },
      { heading: 'Total price', body: 'Ask for a written total that includes the homesite and options.' },
    ],
  },
  seller: {
    intro:
      'With 144 homes and a builder selling, a seller’s edge is a home that is ready and priced against the builder’s total.',
    points: [
      { heading: 'Know Kolter’s numbers', body: 'Buyers see the builder’s price and promotion first.' },
      { heading: 'Small sample', body: 'There are few closed sales, so one sale can skew a view. We read each.' },
      { heading: 'HOA clarity', body: 'Because the HOA figures conflict, a clear statement in your listing helps buyers move.' },
      { heading: 'Show what you added', body: 'A pool, outdoor kitchen or extended garage counts. Keep permits and invoices.' },
    ],
  },
  listings: {
    scope: hoodScope('lambiance'),
    bands: [
      ['Under $1M', undefined, 1000000],
      ['$1M to $1.3M', 1000000, 1300000],
      ['$1.3M and up', 1300000, undefined],
    ],
    note:
      'This feed shows homes the MLS names for L’Ambiance. A few homes filed under “Avenir Pod 20” or “Avenir” appear on the full Avenir search.',
  },
  similar: [
    { key: 'esprit', why: 'Same builder and plan sizes, gated 55+ with a clubhouse under construction.' },
    { key: 'avondale', why: 'Larger neighborhood with a lower price floor and higher yearly charge.' },
    { key: 'solana-bay', why: 'Gated, water-oriented homes at a higher price.' },
    { key: 'apex', why: 'Larger plans and more inventory.' },
  ],
  crossLinks: [
    { href: '/communities/esprit-avenir', label: 'Esprit at Avenir', text: 'Kolter’s gated 55+ neighborhood with the same plan sizes.' },
    { href: '/communities/palm-beach-gardens', label: 'Palm Beach Gardens', text: 'The city around Avenir.' },
    { href: '/communities/alton', label: 'Alton', text: 'The neighboring master-planned community.' },
  ],
  faqs: [
    { q: 'Who builds L’Ambiance?', a: 'Kolter Homes. It is Kolter’s fifth Palm Beach Gardens community, according to a marketing page.' },
    { q: 'How many homes are there?', a: '144 single-family homes.' },
    { q: 'What does it cost?', a: 'Kolter lists Julia from $842,990 and Sydney from $1,132,990 and describes prices as from the $800s. Resale results are in the recently sold list on this page.' },
    { q: 'What is the HOA?', a: 'The figures conflict: {{hoa:lambiance}} a month on a July 2026 sale and {{hoalo:lambiance}} plus a clubhouse fee in undated marketing. Ask for the current statement.' },
    { q: 'What is the CDD?', a: '{{cdd:lambiance:0}} on 55 ft lots and {{cdd:lambiance:1}} on 65 ft lots a year for {{fy}}.' },
    { q: 'Is it age restricted?', a: 'We found no age restriction. Esprit, by the same builder, is 55-plus.' },
    { q: 'Does it have its own clubhouse?', a: 'No. Kolter points residents to the Great Egret Clubhouse.' },
    { q: 'How do I compare with Esprit?', a: 'Plan sizes are the same. The differences are age, clubhouse and yearly cost. The Esprit page lays them out.' },
  ],
  sources: [
    { label: 'Kolter Homes: L’Ambiance at Avenir', url: `${K}/`, used: 'Builder, plans, prices, gated, Great Egret reference, promotion' },
    { label: 'City of Palm Beach Gardens: Projects', url: 'https://www.pbgfl.gov/650/Projects-Under-Construction', used: 'Pod 20 approval and model amendment' },
    { label: 'Avenir CDD {{fy}} budget', url: '{{cddurl}}', used: 'Parcel A-20 lots and assessments' },
    { label: 'Tour Avenir: L’Ambiance (marketing)', url: 'https://touravenir.com/lambiance-at-avenir-community/', used: 'HOA and clubhouse fee, lake views, gate system. Marketing page; undated' },
  ],
  notVerified: [
    'The current HOA and whether a clubhouse fee is required.',
    'Prices for six of the eight plans and the standard-features list.',
    'Lot widths by plan and premiums.',
    'Which parts of the Great Egret Clubhouse are open, and access terms.',
    'Kolter’s broker policy.',
    'Whether named collections exist. They appear only on a marketing page.',
    'School assignment for a specific address.',
  ],
  reviewed: 'December 10, 2026',
  reviewedIso: '2026-12-10',
}
