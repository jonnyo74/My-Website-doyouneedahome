import type { HoodPage } from './types.ts'
import { hoodScope } from './scopes.ts'

// Regency at Avenir (Pod 5). Sources read 2026-12-10.

const T = 'https://www.tollbrothers.com/luxury-homes-for-sale/Florida/Regency-at-Avenir'

export const REGENCY: HoodPage = {
  key: 'regency',
  slug: 'regency-avenir',
  name: 'Regency at Avenir',
  fullName: 'Regency at Avenir',
  metaTitle: 'Regency at Avenir Homes for Sale, Palm Beach Gardens 55+ | DO Homes Group',
  metaDescription:
    'Regency at Avenir by Toll Brothers: gated 55+ homes in Palm Beach Gardens. Plans, prices, The Pearl clubhouse, HOA and CDD costs, resale and new homes with your own agent.',
  lede:
    'Toll Brothers’ gated 55-plus neighborhood of 469 single-story homes, with its own clubhouse, ten plans still on sale and an active resale market.',
  quickFacts: [
    { label: 'Builder', value: 'Toll Brothers', confidence: 'Verified' },
    { label: 'Pod and City record', value: 'Pod 5. Approved November 1, 2018 (Resolution 67, 2018). The City calls it age-restricted', confidence: 'Verified' },
    { label: 'Homes', value: '469 single-story, single-family homes (Toll)', confidence: 'Verified' },
    { label: 'Age rule', value: 'Toll says “55+ active-adult community.” The specific occupancy rule was not in anything we could read', confidence: 'Open' },
    { label: 'Collections', value: 'Palms (5 plans, from $674,995) and Tradewinds (5 plans, from $964,995)', confidence: 'Verified' },
    { label: 'Sizes', value: 'Palms 1,883 to 2,421 sq ft; Tradewinds 2,538 to 2,908 sq ft by plan (Toll quotes up to 2,973 on a quick move-in)', confidence: 'Verified' },
    { label: 'Gated', value: 'Yes. Toll lists both “gated” and “guard gated” without explanation', confidence: 'Verified' },
    { label: 'Clubhouse', value: 'The Pearl, 30,000 sq ft, opened December 14, 2022, exclusive to Regency residents (Toll)', confidence: 'Verified' },
    { label: 'Monthly HOA', value: '{{hoar:regency}} on listings and sales. Toll states no figure', confidence: 'Reported' },
    { label: 'Yearly CDD', value: '{{cdd:regency:0}} on 50 ft lots, {{cdd:regency:1}} on 60 ft lots, {{fy}}. No Avenir Clubhouse charge', confidence: 'Verified' },
    { label: 'Builder inventory', value: 'Toll posts quick move-in homes on its own page and they change often. Ask us what is available now', confidence: 'Open' },
    { label: 'New and resale', value: 'Both. Toll is still selling and the resale record is deep', confidence: 'Verified' },
  ],
  about: [
    'Regency is the established 55-plus choice in Avenir. Toll Brothers began it in 2019, and its clubhouse, The Pearl, has been open since December 2022, so you can see what residents actually use before you buy. That separates it from Esprit, where the clubhouse is still under construction.',
    'It is a single-story neighborhood. All ten plans are one level, in two collections: Palms, from about 1,880 to 2,420 square feet, and Tradewinds, about 2,540 to 2,910. Toll quotes starting prices from the $670,000s for Palms and the $960,000s for Tradewinds. The resale market gives you a way to buy at a different point on that range.',
    'What is not written down where we could read it is the age rule. Toll’s pages say “55+ active-adult community.” The City calls the project age-restricted. The percentage of homes that must have a resident 55 or older, the minimum age for others, and the guest and visitor rules live in the recorded declaration. If someone in your household is under 55, read that document before you contract, not after.',
    'Money is the other place to read carefully. Regency’s District charge is among the lowest in this group, at about {{cdda:regency}} a year, because it has its own clubhouse and is not assessed for the Avenir one. The HOA is the larger number, at roughly {{hoar:regency}} a month on listings.',
  ],
  versus: [
    {
      heading: 'Regency or Esprit',
      body: 'Both are gated 55-plus neighborhoods. Regency has an open clubhouse, ten Toll plans and a deep resale record. Esprit, by Kolter, is a newer 491-home neighborhood whose clubhouse is under construction, with a higher yearly District charge and little resale so far. Choose Regency if you want to see the finished amenity center today; read the Esprit page if you are willing to wait for a newer one.',
    },
    {
      heading: 'Regency or an all-ages Avenir neighborhood',
      body: 'Neighborhoods such as Avondale and Apex are open to all ages and share the Avenir clubhouses. Regency adds its own clubhouse and a 55-plus rule that suits some households and not others.',
    },
    {
      heading: 'Regency or Alton and PGA National',
      body: 'Alton and PGA National are established Palm Beach Gardens options with their own age and club structures. Regency’s edge is newer construction in one master plan with one-story living.',
    },
  ],
  homes: {
    intro:
      'Toll lists ten plans, all single-story, all with a price on December 10, 2026. Starting prices exclude the homesite, options and design-studio selections.',
    collections: [
      { name: 'Samantha (Palms)', detail: '2 bed / 2 bath, 2-car, 1,883 sq ft. From $674,995', status: 'Current', confidence: 'Verified', url: `${T}/Palms-Collection` },
      { name: 'Jesalin (Palms)', detail: '2 bed / 2.5 bath, 2-car, 2,205 sq ft. From $734,995', status: 'Current', confidence: 'Verified', url: `${T}/Palms-Collection` },
      { name: 'Joliet (Palms)', detail: '2 bed / 2.5 bath, 2-car, 2,378 sq ft. From $772,995', status: 'Current', confidence: 'Verified', url: `${T}/Palms-Collection` },
      { name: 'McKenna (Palms)', detail: '3 bed / 3 bath, 2-car, 2,421 sq ft. From $774,995', status: 'Current', confidence: 'Verified', url: `${T}/Palms-Collection` },
      { name: 'Maya (Palms)', detail: '3 bed / 2.5 bath, 2-car, 2,322 sq ft. From $814,995', status: 'Current', confidence: 'Verified', url: `${T}/Palms-Collection` },
      { name: 'Salerno (Tradewinds)', detail: '3 to 4 bed, 2-3 car, 2,616 sq ft. From $964,995', status: 'Current', confidence: 'Verified', url: `${T}/Tradewinds-Collection` },
      { name: 'Shelby (Tradewinds)', detail: '3 bed / 3 bath, 2-car, 2,538 sq ft. From $981,995', status: 'Current', confidence: 'Verified', url: `${T}/Tradewinds-Collection/Shelby` },
      { name: 'Lewiston (Tradewinds)', detail: '3 bed / 2.5 bath, 2-car, 2,712 sq ft. From $991,995', status: 'Current', confidence: 'Verified', url: `${T}/Tradewinds-Collection` },
      { name: 'Kaley (Tradewinds)', detail: '3 bed / 2.5 bath, 3-car, 2,740 sq ft. From $996,995', status: 'Current', confidence: 'Verified', url: `${T}/Tradewinds-Collection` },
      { name: 'Isabella (Tradewinds)', detail: '3 bed / 2.5 bath, 2-car, 2,908 sq ft. From $1,008,995', status: 'Current', confidence: 'Verified', url: `${T}/Tradewinds-Collection` },
    ],
    styles:
      'Toll offers Transitional, Contemporary, Boca Raton and Coastal exteriors on its plan pages. Quick move-ins are tagged with a specific style.',
    lots:
      'The District budget shows 50 ft and 60 ft lot parcels. Toll’s pages do not state widths by plan, and its descriptions of “50-foot” and “60-foot” designs are ambiguous. Toll’s release says many homesites have water and preserve views, and premiums are not published.',
    features:
      'Toll lists gourmet kitchens, large great rooms, covered lanais, tray ceilings on some plans and “hundreds of designer options” at its regional design studio. Structural specifications were not on the pages we could read, so ask for them. Do not rely on broker blogs for what is standard.',
    officialLinks: [
      { label: 'Toll Brothers: Regency at Avenir', url: 'https://www.tollbrothers.com/luxury-homes-for-sale/florida/regency-at-avenir' },
      { label: 'Palms Collection', url: `${T}/Palms-Collection` },
      { label: 'Tradewinds Collection', url: `${T}/Tradewinds-Collection` },
    ],
  },
  amenities: {
    intro:
      'Regency’s clubhouse is its own. Whether Regency residents may use the other Avenir clubhouses, and at what cost, is not published in anything we read.',
    items: [
      { name: 'The Pearl clubhouse', text: '30,000 sq ft, opened in December 2022 and exclusive to Regency residents per Toll. Resort pool and spa, fitness and wellness, yoga, tennis, pickleball, bocce, golf simulator, art room, ballroom, café, card rooms and an on-site lifestyle director.', scope: 'Neighborhood only', status: 'Open' },
      { name: 'Gated entry', text: 'Toll lists both “gated” and “guard gated.” Hours and staffing are not stated.', scope: 'Neighborhood only', status: 'Confirm' },
      { name: 'Avenir bike and walking paths', text: 'Toll mentions access to the surrounding paths.', scope: 'Avenir community-wide' },
      { name: 'Blue Heron and Great Egret clubhouses', text: 'One broker source says Regency is not assigned to them. No official source states access or fees.', scope: 'Not included', status: 'Confirm' },
      { name: 'Golf', text: 'Panther National and Sand Hill Crane are inside Avenir and need separate membership or play terms.', scope: 'Optional or paid' },
    ],
  },
  costs: {
    intro:
      'Regency’s yearly district charge is relatively low. The HOA is the main recurring cost beyond the mortgage.',
    rows: [
      { label: 'HOA dues', amount: '{{hoar:regency}} a month ({{hoayrr:regency}} a year)', period: 'per month', note: 'Listings and sales, October 2026. Toll states none, and what it covers is not confirmed.', confidence: 'Reported' },
      { label: 'Community Development District (CDD), gross', amount: '{{cdd:regency:0}} (50 ft) or {{cdd:regency:1}} (60 ft)', period: 'per year', note: '{{fy}} final budget. No Avenir Clubhouse charge, since Regency has its own. On the November tax bill.', confidence: 'Verified' },
      { label: 'Property tax', amount: 'About 1.79% of assessed value', period: 'per year', note: 'Millage 17.8608 for 2025, applied to the value after purchase, before exemptions. Ignore claims elsewhere that Regency avoids city taxes.', confidence: 'Verified' },
      { label: 'Homeowners insurance', amount: 'Varies', period: 'varies', note: 'Quote it for the specific home.', confidence: 'Open' },
      { label: 'Landscaping and exterior', amount: 'Not confirmed', period: 'varies', note: 'Listing data says lawn care and common areas are covered. Ask the association.', confidence: 'Open' },
      { label: 'Builder premiums', amount: 'Lot, options and design studio', period: 'one time', note: 'Toll says commission, where paid, is on the base house price. That is a seller-side term.', confidence: 'Open' },
    ],
    lotNote: 'The 60 ft parcel pays about {{cdddiff:regency:0:1}} a year more than the 50 ft parcel.',
    extra: [],
  },
  newConstruction: {
    intro:
      'Toll is still selling in Regency. Register with your agent before the first visit, because Toll’s rules are written to reward the first registration.',
    points: [
      { heading: 'Why registration comes first', body: 'Toll’s agent page says registration must be done electronically at the client’s first visit, lasts 90 days and is voided for commission purposes if a Toll representative registers the client first. Those are company-wide terms. Confirm Regency’s with the sales team through us.' },
      { heading: 'Quick move-in homes', body: 'Toll posts quick move-in homes with their own prices and move-in dates, and they change often. Ask which are built, which are still scheduled and what the price includes, then compare with resale homes of the same plan in the recently sold list on this page.' },
      { heading: 'Promotions', body: 'Toll showed up to $150,000 toward design-studio options on select Design Ready Homes from December 5, 2026 to January 3, 2027, with limited-time financing on select homes. Terms apply. Rates differ across pages, so we do not quote one.' },
      { heading: 'Base price versus finished price', body: 'Starting prices exclude the lot and options. Ask for a written total.' },
      { heading: 'The age rule', body: 'Ask Toll for the declaration and read the occupancy section before you sign.' },
    ],
  },
  seller: {
    intro:
      'Regency sellers face two competitors: Toll’s inventory and a long list of neighbors with similar plans. Preparation and price matter.',
    points: [
      { heading: 'Know the builder’s numbers', body: 'Buyers compare your plan with Toll’s current price and promotion.' },
      { heading: 'The buyer pool', body: 'An age-restricted neighborhood has a narrower pool. A clear explanation of the rule and the HOA helps a buyer decide faster.' },
      { heading: 'Comparable sales', body: 'We price by plan, lot position and year. Regency has one of the deepest sold records in Avenir.' },
      { heading: 'Move-in condition', body: 'Pool, landscaping, upgrades and a recent paint finish add to what a buyer sees. We help plan the first 30 days.' },
    ],
  },
  listings: {
    scope: hoodScope('regency'),
    seniorOnly: true,
    bands: [
      ['Under $900K', undefined, 900000],
      ['$900K to $1.1M', 900000, 1100000],
      ['$1.1M and up', 1100000, undefined],
    ],
    note:
      'This feed shows homes the MLS names for Regency. One Regency listing with a hidden address and a few filed under “Avenir” appear on the full Avenir search.',
  },
  similar: [
    { key: 'esprit', why: 'Kolter’s newer gated 55+ neighborhood. Its clubhouse is under construction.' },
    { key: 'avondale', why: 'All-ages Avenir neighborhood with a similar price range.' },
    { key: 'lambiance', why: 'Kolter’s smaller all-ages neighborhood with similar plan sizes.' },
    { key: 'apex', why: 'Larger homes for buyers who do not need an age-restricted community.' },
  ],
  crossLinks: [
    { href: '/communities/esprit-avenir', label: 'Esprit at Avenir', text: 'The other gated 55+ neighborhood in Avenir. Compare clubhouse status and cost.' },
    { href: '/communities/palm-beach-gardens', label: 'Palm Beach Gardens', text: 'The city around Avenir.' },
    { href: '/communities/alton', label: 'Alton', text: 'The neighboring master-planned community.' },
    { href: '/communities/pga-national', label: 'PGA National', text: 'Established golf communities with 55-plus and all-ages options.' },
  ],
  faqs: [
    { q: 'Who builds Regency at Avenir?', a: 'Toll Brothers, and only Toll Brothers, according to its own page and the City record.' },
    { q: 'Is Regency a 55-plus community?', a: 'Toll describes it as a 55+ active-adult community and the City calls it age-restricted. The exact occupancy rule is in the recorded declaration, which we could not read. Ask for it before you contract.' },
    { q: 'How many homes are there?', a: '469 single-story homes, per Toll.' },
    { q: 'What does it cost?', a: 'Palms start at $674,995 and Tradewinds at $964,995 before the homesite and options. Quick move-ins are priced separately, and resale results are in the recently sold list on this page.' },
    { q: 'What is the HOA?', a: 'Listings and sales show {{hoar:regency}} a month. Toll states none. Ask for the budget.' },
    { q: 'What is the CDD?', a: '{{cdd:regency:0}} on 50 ft lots and {{cdd:regency:1}} on 60 ft lots a year, {{fy}}. Regency pays no Avenir Clubhouse charge.' },
    { q: 'Do Regency residents use the other Avenir clubhouses?', a: 'No official source states it. Ask in writing and ask what it costs.' },
    { q: 'Regency or Esprit?', a: 'Regency has an open clubhouse and a deep resale record. Esprit is newer, with a clubhouse under construction and a higher District charge. We lay out the details on the Esprit page.' },
  ],
  sources: [
    { label: 'Toll Brothers: Regency at Avenir', url: 'https://www.tollbrothers.com/luxury-homes-for-sale/florida/regency-at-avenir', used: 'Builder, plans, prices, gated, clubhouse, quick move-ins, promotion' },
    { label: 'Toll Brothers: agent registration', url: 'https://www.tollbrothers.com/agent', used: 'Company-wide registration terms, as written' },
    { label: 'Toll release on The Pearl, Dec 14, 2022 (developer copy)', url: 'https://avenirpbg.com/toll-brothers-announces-regency-at-avenir-community-clubhouse-is-now-open-in-palm-beach-gardens/', used: 'Clubhouse opening and description. Secondary copy of a builder release' },
    { label: 'City of Palm Beach Gardens: Projects', url: 'https://www.pbgfl.gov/650/Projects-Under-Construction', used: 'Pod 5 approval, Resolution 67, 2018, age-restricted' },
    { label: 'Avenir CDD {{fy}} budget', url: '{{cddurl}}', used: 'Assessments and the absence of clubhouse lines' },
  ],
  notVerified: [
    'The exact 55-plus occupancy rule, guest and visitor limits, and rules for residents under 55.',
    'The Regency HOA budget, what it covers, and any capital contribution at sale.',
    'Lot widths by plan and lot premiums.',
    'Structural specifications.',
    'Whether Regency residents may use the other Avenir clubhouses, and the cost.',
    'Toll’s Regency-specific commission terms.',
    'Guard staffing hours at the gate.',
    'School assignment for a specific address.',
  ],
  reviewed: 'December 10, 2026',
  reviewedIso: '2026-12-10',
}
