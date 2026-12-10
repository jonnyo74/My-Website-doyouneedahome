import type { HoodPage } from './types.ts'
import { hoodScope } from './scopes.ts'

// Coral Isles at Avenir (Pod 4). Sources read 2026-12-10; see `sources` and `notVerified`.

const K = 'https://www.gokenco.com/avenir'

export const CORAL_ISLES: HoodPage = {
  key: 'coral-isles',
  slug: 'coral-isles-avenir',
  name: 'Coral Isles',
  fullName: 'Coral Isles at Avenir',
  metaTitle: 'Coral Isles at Avenir Homes for Sale, Palm Beach Gardens | DO Homes Group',
  metaDescription:
    'Coral Isles at Avenir: Kenco estate homes on quarter-acre lots in Palm Beach Gardens. Plans, true yearly costs with CDD, live listings, and buying new or resale.',
  lede:
    'Kenco’s gated estate neighborhood of quarter-acre homesites, now in what the builder calls its final lot release. Few homes, large plans and the highest prices in this group of pages.',
  quickFacts: [
    { label: 'Builder', value: 'Kenco Communities (builder site and City record)', confidence: 'Verified' },
    { label: 'Pod and City record', value: 'Pod 4. Models approved September 19, 2019 (Resolution 68, 2019)', confidence: 'Verified' },
    { label: 'Planned homes', value: 'About 107 (a 2020 press report). The City page lists none; the county shows 108 lots', confidence: 'Reported' },
    { label: 'Home types', value: 'Single-family estates, one and two stories, about 3,000 to over 6,000 A/C sq ft', confidence: 'Verified' },
    { label: 'Plans', value: 'Seven on the builder’s page, from 3,247 A/C sq ft (Antigua) to 6,034 (Dominica Grande)', confidence: 'Verified' },
    { label: 'Lots', value: 'Quarter-acre homesites. Lot widths in feet are not published', confidence: 'Verified' },
    { label: 'Builder price statement', value: '“From over $1.6 million to over $3 million” (Kenco broker page, 2026-12-10)', confidence: 'Verified' },
    { label: 'Age restriction', value: 'None found', confidence: 'Open' },
    { label: 'Gated', value: 'Yes (Kenco)', confidence: 'Verified' },
    { label: 'Monthly HOA', value: 'No builder or association figure. Listings show $250 or $474, which cannot both be right', confidence: 'Open' },
    { label: 'Neighborhood amenities', value: 'None found. Uses Avenir’s community amenities', confidence: 'Open' },
    { label: 'New and resale', value: 'Both. Kenco is releasing its last lots and the MLS shows resale homes', confidence: 'Verified' },
  ],
  about: [
    'Coral Isles is the small, expensive corner of Avenir. It is a gated enclave of roughly a hundred homes on quarter-acre lots, and Kenco, the builder, is the only builder we found. The scale is the point: seven large plans, most of them three- and four-car garages, with a few homesites on the lake.',
    'Kenco’s own page now says “Grand Closeout - Final Lot Release.” That tells you where the neighborhood is in its life. Most homes are built and lived in, the builder is selling what remains, and over time the market here becomes a resale market. Both exist today, and they are priced differently, so it pays to look at them together.',
    'The MLS record shows why one number cannot describe this place. Closed sales run from about $1.6 million to about $3.7 million. Homes on the market today are asking more than that, and a good share of them are builder homes. A lakefront lot, a pool and a plan of 5,000 square feet or more are different purchases from a smaller plan on an interior lot.',
    'Coral Isles also carries a heavier district charge than most of its Avenir neighbors, because its parcel pays toward the Avenir Clubhouse. We break that out below, and we recommend you read it before you compare monthly payments with Apex or Avondale.',
  ],
  versus: [
    {
      heading: 'Coral Isles or Apex',
      body: 'Apex has far more homes and plan choice from GL Homes, with a lower entry price. Coral Isles has fewer, larger lots and a higher price floor. If you want the biggest lot you can buy in Avenir without joining a golf club, this is the comparison to make.',
    },
    {
      heading: 'Coral Isles or Panther National',
      body: 'Panther National is the club community inside Avenir, with developer homesites from $2 million and membership required for the golf. Coral Isles is a conventional estate neighborhood with no club attached to the purchase. The two overlap in price but not in what you buy.',
    },
    {
      heading: 'Coral Isles or Solana Bay',
      body: 'Both are gated and water-oriented. Solana Bay is Akel’s neighborhood of 118 homes, with more entry points under $1.5 million. Coral Isles sits above it on price and lot size.',
    },
  ],
  homes: {
    intro:
      'Kenco’s Estate Home Collection lists seven plans on its Avenir page. All still appeared on December 10, 2026, and the builder had flagged its closeout. Sizes are the builder’s air-conditioned figures. Kenco does not publish plan prices.',
    collections: [
      { name: 'Antigua', detail: '1 story, 4 bed / 4 bath, 3-car, 3,247 A/C sq ft (4,354 total)', status: 'Current', confidence: 'Verified', url: `${K}/antigua-model-photo-gallery/` },
      { name: 'Golden Cay', detail: '2 stories, 5 bed / 5.5 bath, 4-car, 4,050 A/C sq ft (5,408 total), loft and den', status: 'Current', confidence: 'Verified', url: `${K}/golden-cay/` },
      { name: 'Cozumel', detail: '1 story, 3 bed / 3.5 bath, 3-car, 3,920 A/C sq ft (5,152 total), den and club room', status: 'Current', confidence: 'Verified', url: `${K}/cozumel-model-photo-gallery/` },
      { name: 'Cozumel IV', detail: '1 story, 4 bed / 4.5 bath, 3-car, 4,342 A/C sq ft (5,568 total), den and club room', status: 'Current', confidence: 'Verified', url: `${K}/cozumel-iv/` },
      { name: 'Dominica', detail: '2 stories, 5 bed / 6.5 bath, 3-car, 5,322 A/C sq ft (6,774 total), loft and club room', status: 'Current', confidence: 'Verified', url: `${K}/dominica-model-photo-gallery/` },
      { name: 'Cozumel Grande', detail: '2 stories, 5 bed / 5.5 bath, 3-car, 5,815 A/C sq ft (7,094 total), den, loft and club room', status: 'Current', confidence: 'Verified', url: `${K}/cozumel-grande/` },
      { name: 'Dominica Grande', detail: '2 stories, 5 bed / 6 baths plus two half baths, 3-car, 6,034 A/C sq ft (7,858 total), loft, club room and covered balcony', status: 'Current', confidence: 'Verified', url: `${K}/dominica-grande/` },
      { name: 'Barbados V', detail: 'Appears only in a third-party listing URL, not on the builder’s page. Likely an earlier plan', status: 'Unconfirmed', confidence: 'Open' },
    ],
    styles:
      'Kenco’s page does not name its architectural styles. Photo names mention coastal, coastal modern and contemporary, and the Golden Cay is described as contemporary Florida. A buyer who cares about the elevation should ask the sales team which are available on the lot.',
    lots:
      'Homesites are quarter-acre. Kenco advertises “Best Lakefront Lots Available Now” in the closeout. Premiums for water views are not published, and a few listings describe a true quarter-acre corner water lot. Lot widths in feet are not on the builder’s pages.',
    features:
      'Kenco’s broker page lists smooth walls and ceilings, free-standing tubs, frameless shower doors, 42-inch cabinetry and quartz and granite counters. Roof, window and wall construction are not stated in anything we read. Ask for the structural specification before you contract.',
    officialLinks: [
      { label: 'Kenco Communities: Avenir', url: `${K}/` },
      { label: 'Quick-occupancy homes', url: `${K}/avenir-quick-occupancy-homes/` },
      { label: 'Kenco broker page for Avenir', url: 'https://www.gokenco.com/kenco-communities-broker-portal/avenir-broker-portal/' },
    ],
  },
  amenities: {
    intro:
      'We found no amenity that belongs to Coral Isles alone. Kenco points buyers to Avenir’s clubhouse, which it describes as open with a resort-style pool and function rooms, plus golf-cart paths, dog parks and a working farm.',
    items: [
      { name: 'Gated entry', text: 'Kenco calls Coral Isles a private, gated enclave. Staffing and hours are not stated.', scope: 'Neighborhood only', status: 'Confirm' },
      { name: 'Avenir Clubhouse (Blue Heron)', text: 'Open, with a resort pool, fitness, tennis and pickleball, according to the developer. This parcel pays the Avenir Clubhouse assessment, which is shown in the cost table.', scope: 'Avenir community-wide', status: 'Open' },
      { name: 'Great Egret Clubhouse', text: 'The western clubhouse is under way with a first phase announced in 2026. Whether Coral Isles residents have access, and on what terms, is not stated in anything we read.', scope: 'Avenir community-wide', status: 'Confirm' },
      { name: 'Golf', text: 'Panther National and Sand Hill Crane are nearby inside Avenir. Panther requires its own membership. Neither is included in a Coral Isles purchase.', scope: 'Optional or paid' },
      { name: 'Clubhouse fees for residents', text: 'The district publishes a clubhouse fee schedule. Confirm what a Coral Isles household pays for access and guests before you buy.', scope: 'Not included', status: 'Confirm' },
    ],
  },
  costs: {
    intro:
      'Coral Isles costs more to own than the price suggests because its yearly district charge is higher than Apex’s. The district charge below is a document figure. HOA is not published, and insurance depends on the house.',
    rows: [
      { label: 'HOA dues', amount: 'Not published. Listings show $250 and $474 a month', period: 'per month', note: 'The two figures conflict. Ask for the association budget and what it covers.', confidence: 'Open' },
      { label: 'Community Development District (CDD), gross', amount: '$5,767.43', period: 'per year', note: 'FY 2026/27, parcel A-4. Includes the Avenir Clubhouse operations and debt lines. On the November tax bill.', confidence: 'Verified' },
      { label: 'Property tax', amount: 'About 1.79% of assessed value', period: 'per year', note: 'Millage 17.8608 for 2025, applied to the value after purchase, before exemptions. District charges are separate.', confidence: 'Verified' },
      { label: 'Homeowners insurance', amount: 'Varies', period: 'varies', note: 'Quote it for the specific house, especially a lake lot with a pool.', confidence: 'Open' },
      { label: 'Landscaping and pool service', amount: 'Varies', period: 'varies', note: 'On a quarter-acre lot this is a real line. Ask what the HOA covers before you budget.', confidence: 'Open' },
      { label: 'Builder premiums', amount: 'Lake lot, upgrades, pool and spa', period: 'one time', note: 'Premiums are not published.', confidence: 'Open' },
    ],
    hoaMonthly: undefined,
    clubhouseCharged: true,
    extra: [
      { heading: 'The district charge is not a surprise if you read it', body: 'It is billed with property tax in November. If a listing’s tax figure is low, ask whether it includes the district assessment. Many do not.' },
      { heading: 'Why Coral Isles pays more than Apex', body: 'Its parcel is on the list that pays the Avenir Clubhouse operations and debt lines. Apex’s is not.' },
    ],
  },
  newConstruction: {
    intro:
      'Kenco is selling the last of Coral Isles. Because that window is short, the order of operations matters: register with your agent before you set foot in the sales gallery.',
    points: [
      { heading: 'Closeout does not mean discounted', body: 'Kenco’s “Grand Closeout” banner is marketing. On December 10, 2026 it listed a Dominica at $2,701,144 marked down from $2,951,144, which is a builder price on one home. Compare it with resale sales of the same plan.' },
      { heading: 'Quick-occupancy homes', body: 'Kenco listed four on December 10, 2026: a Dominica at $2,701,144, Dominica Grandes at $3,314,577 and $3,845,858, and a sold Dominica. Several more were scheduled for 2027.' },
      { heading: 'Register first', body: 'Kenco’s Avenir broker page gives no registration or cooperation terms. Call us before the first visit so we can confirm the builder’s requirements and put your representation on file.' },
      { heading: 'Lake lots', body: 'Water views drive price. Ask for the lot map, the premium on the specific homesite and what sits behind it.' },
      { heading: 'Timeline', body: 'Not-yet-built homes show late-2027 delivery. Ask what the contract says if completion moves.' },
    ],
  },
  seller: {
    intro:
      'At this price level your buyers compare your house with a builder’s last few homes and a handful of resales, so the comparison set is small and every detail shows.',
    points: [
      { heading: 'Know the builder’s last-lot price', body: 'Buyers will see Kenco’s closeout prices. Your price has to explain what yours has that a new home does not: a finished pool, mature landscaping, a lake position or a move-in date.' },
      { heading: 'Plan matters more than neighborhood', body: 'A Dominica Grande and an Antigua are different markets. We price by plan, lot position and year built.' },
      { heading: 'Thin comparables', body: 'Sold counts here are small. A single sale can move an average, so we show the range and read each sale.' },
      { heading: 'Marketing for this tier', body: 'Large homes need photography and a story for a buyer who may be moving from a distance. We plan the first 30 days before the listing goes live.' },
    ],
  },
  listings: {
    scope: hoodScope('coral-isles'),
    bands: [
      ['Under $2.5M', undefined, 2500000],
      ['$2.5M to $3M', 2500000, 3000000],
      ['$3M and up', 3000000, undefined],
    ],
    note:
      'This feed shows homes the MLS names for Coral Isles. About half of Coral Isles listings are filed under a shared Avenir plat name and appear on the full Avenir search instead, so check both before you conclude nothing is available.',
  },
  similar: [
    { key: 'apex', why: 'More plans and inventory from GL Homes, at a lower entry price.' },
    { key: 'solana-bay', why: 'Gated and water-oriented, with a lower price floor.' },
    { key: 'orchid-isles', why: 'A new estate neighborhood not yet on the market. Read how little is confirmed.' },
    { key: 'panther-national', why: 'The golf-membership estate alternative above this price.' },
  ],
  crossLinks: [
    { href: '/communities/palm-beach-gardens', label: 'Palm Beach Gardens', text: 'The city around Avenir.' },
    { href: '/communities/pga-national', label: 'PGA National', text: 'Established golf-community resales for comparison.' },
    { href: '/communities/old-palm', label: 'Old Palm', text: 'A gated golf community with homes at this price level.' },
  ],
  faqs: [
    { q: 'Who builds Coral Isles?', a: 'Kenco Communities. Its page for Avenir lists seven plans and a closeout of final lots. The City’s 2019 record for Pod 4 names Kenco Communities at Avenir, LLC.' },
    { q: 'How big are the lots?', a: 'Kenco describes quarter-acre homesites. It does not publish widths in feet or a lot map.' },
    { q: 'How many homes will there be?', a: 'A 2020 press report says 107. The county shows 108 lots, and the City’s page lists no count. A Kenco broker page also says “five” estates while its main page lists seven plans, so the builder’s own pages differ.' },
    { q: 'What does it cost to buy in Coral Isles?', a: 'Kenco says “from over $1.6 million to over $3 million.” Closed sales in the MLS run from about $1.6 million to $3.7 million, and homes on the market are asking more. Current figures and counts are in the market panel.' },
    { q: 'What is the HOA?', a: 'We could not confirm it. Listings show $250 and $474 a month. Get the association budget before you rely on either.' },
    { q: 'What is the CDD in Coral Isles?', a: '$5,767.43 a year gross for FY 2026/27, including the Avenir Clubhouse lines. It is on the property tax bill.' },
    { q: 'Is Kenco still selling?', a: 'Yes. Its page shows “Grand Closeout - Final Lot Release” and four quick-occupancy homes, one marked sold, on December 10, 2026. That can change quickly.' },
    { q: 'Should I bring my agent to the sales gallery?', a: 'Register with us before your first visit. Kenco’s Avenir broker page does not state cooperation terms, so we confirm them directly.' },
  ],
  sources: [
    { label: 'Kenco Communities: Avenir', url: `${K}/`, used: 'Builder, plans, closeout banner, lakefront lots, gated, quick-occupancy homes' },
    { label: 'Kenco quick-occupancy homes', url: `${K}/avenir-quick-occupancy-homes/`, used: 'Inventory and prices on 2026-12-10' },
    { label: 'Kenco broker page for Avenir', url: 'https://www.gokenco.com/kenco-communities-broker-portal/avenir-broker-portal/', used: 'Price statement, features, community amenities' },
    { label: 'City of Palm Beach Gardens: Projects', url: 'https://pbgfl.gov/650/Projects-Under-Construction', used: 'Pod 4 record, petition SPLN-19-04-000053, Resolution 68, 2019' },
    { label: 'Avenir CDD FY 2026/27 budget', url: 'https://avenircdd.org/wp-content/uploads/2026/10/AVR-Final-Budget-2026-2027.pdf', used: 'Per-unit district charges and the clubhouse lines' },
    { label: 'The Real Deal, 2019 report (snippet)', url: 'https://therealdeal.com/miami/2019/12/26/kenco-buys-40-lots-in-avenir/', used: 'Planned home count. Secondary; not fully read' },
  ],
  notVerified: [
    'The HOA amount and what it covers. Two listing figures conflict.',
    'Lot widths, lake premiums and the number of lakefront lots.',
    'Roof, window and wall construction. Kenco’s pages do not list them.',
    'The City-approved home count. We have a 2020 press figure and the county lot count.',
    'Kenco’s registration and cooperation terms for outside agents.',
    'Clubhouse access terms for Coral Isles residents beyond the district fee schedule.',
    'School assignment for a specific address.',
  ],
  reviewed: 'December 10, 2026',
  reviewedIso: '2026-12-10',
}
