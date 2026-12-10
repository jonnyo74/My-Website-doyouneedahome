import type { HoodPage } from './types.ts'
import { hoodScope } from './scopes.ts'

// Apex at Avenir (Pod 15). Sources read 2026-12-10; see `sources` and `notVerified`.

const GL = 'https://www.glhomes.com/apex-at-avenir'

export const APEX: HoodPage = {
  key: 'apex',
  slug: 'apex-avenir',
  name: 'Apex',
  fullName: 'Apex at Avenir',
  metaTitle: 'Apex at Avenir Homes for Sale, Palm Beach Gardens | DO Homes Group',
  metaDescription:
    'Apex at Avenir in Palm Beach Gardens: GL Homes plans and prices, true yearly cost with CDD, live homes for sale, and how to buy new or resale with your own agent.',
  lede:
    'GL Homes’ gated, all-ages neighborhood in the west of Avenir: 562 planned homes, two plan collections, and one of the widest price spreads in the community.',
  quickFacts: [
    { label: 'Builder', value: 'GL Homes (builder site, 2026-12-10)', confidence: 'Verified' },
    { label: 'Pod and City approval', value: 'Pod 15. Site plan approved May 5, 2022 (Resolution 23, 2022)', confidence: 'Verified' },
    { label: 'Planned homes', value: '562 single-family homes (City narrative, 2022). One listing site says “over 550”', confidence: 'Reported' },
    { label: 'Home types', value: 'Single-family, one and two stories, 1,905 to 5,502 A/C sq ft, 2 to 5 bedrooms', confidence: 'Verified' },
    { label: 'Collections', value: 'Pinnacle (8 plans) and Summit (6 plans)', confidence: 'Verified' },
    { label: 'Builder starting prices', value: 'Pinnacle “from the $960s”, Summit “from $1.4M” (GL Homes, 2026-12-10)', confidence: 'Verified' },
    { label: 'Age restriction', value: 'None. GL Homes calls it a community “for all ages”', confidence: 'Verified' },
    { label: 'Gated', value: 'Yes, with a staffed gatehouse the builder describes as 24-hour', confidence: 'Verified' },
    { label: 'Monthly HOA', value: '{{hoa:apex}} on one closed sale (Oct 2025). A listing site shows {{hoar:apex}}. No association statement found', confidence: 'Reported' },
    { label: 'Yearly CDD', value: 'See the cost table: {{cdd:apex:0}} on 50 ft lots, {{cdd:apex:1}} on 62 ft lots ({{fy}})', confidence: 'Verified' },
    { label: 'Neighborhood amenities', value: 'None found beyond the gate. Residents use the Avenir community amenities', confidence: 'Open' },
    { label: 'New and resale', value: 'Both. GL Homes is still selling and the MLS shows resale homes', confidence: 'Verified' },
  ],
  about: [
    'Apex is the Avenir neighborhood where a buyer can compare a new GL Homes contract with resale homes of the same plans, side by side. GL Homes builds it in two collections behind a staffed gatehouse. Pinnacle is the entry point, with plans from about 1,900 square feet to nearly 4,800. Summit is the larger line, from about 3,100 square feet up to 5,500.',
    'It is not age-restricted, which sets it apart from Regency and Esprit, the two Avenir neighborhoods for buyers 55 and older. The trade-off is that we found no private clubhouse that belongs to Apex alone. The neighborhood is the gate and the streets, the amenities are shared across Avenir, and what you pay to use them is a question for the association, not for the model-home sales center.',
    'The part buyers underestimate is the spread. Builder homes and resale homes here do not sit in one price band. The county records two lot classes, 50 feet and 62 feet, the plans run from two bedrooms to five and larger, and a lakefront lot is a different purchase from an interior one. A fair comparison needs the lot, the plan and the year it was built next to each other, which is the work we do before you walk a model.',
    'If you are shopping new, treat the builder’s base price as the start of the conversation. The finished price of a GL Homes contract in Apex includes the homesite, structural options, the elevation you choose, and design-center upgrades. If you are shopping resale, remember that a home built in 2024 or 2025 may already carry a pool and a finished lanai that a builder would sell you as extras.',
  ],
  versus: [
    {
      heading: 'Apex or Panther National',
      body: 'Panther National is a membership golf community with homes that start in the millions and a club you must join. Apex has no golf membership attached to the purchase. If golf at a Nicklaus course is the goal, the Panther page covers it. If you want a larger new home at a fraction of the entry price and plan to pay for golf separately, Apex is the more flexible starting point.',
    },
    {
      heading: 'Apex or Coral Isles',
      body: 'Coral Isles is a smaller, lake-oriented neighborhood of quarter-acre homesites by Kenco, and its builder describes the remaining lots as a final release. Apex offers more plans and more inventory. Coral Isles offers fewer, larger lots, and its yearly district charge is higher because it pays toward the Avenir Clubhouse.',
    },
    {
      heading: 'Apex or Avondale',
      body: 'Avondale is the more attainable new-construction option in Avenir, with DiVosta plans starting well below Apex’s Pinnacle line. Apex gives you more square footage per plan on the high end and the option of a three- and four-car garage. Avondale gives you a lower entry price and a higher district charge.',
    },
  ],
  homes: {
    intro:
      'GL Homes lists 14 plans in two collections. Prices below are the builder’s “build from” figures on its plan pages on December 10, 2026, before lot, options and elevation. They are not what a finished home costs.',
    collections: [
      { name: 'Dorado (Pinnacle)', detail: '2 bed / 2 bath, 2-car garage, 1,905 A/C sq ft. From $969,900. Den or optional third bedroom', status: 'Current', confidence: 'Verified', url: `${GL}/pinnacle-collection` },
      { name: 'Calypso (Pinnacle)', detail: '3 bed / 3.5 bath, 3-car, 2,464 A/C sq ft. From $1,075,900. Den or optional fourth bedroom', status: 'Current', confidence: 'Verified', url: `${GL}/pinnacle-collection` },
      { name: 'Capella (Pinnacle)', detail: '4 bed / 4 bath, 2-car, 2,889 A/C sq ft. From $1,109,900. Loft', status: 'Current', confidence: 'Verified', url: `${GL}/pinnacle-collection` },
      { name: 'Pegasus (Pinnacle)', detail: '3 bed / 4 bath, 2-car, 3,000 A/C sq ft. From $1,129,900. Loft, optional fourth bedroom', status: 'Current', confidence: 'Verified', url: `${GL}/pinnacle-collection` },
      { name: 'Lynx (Pinnacle)', detail: '4 bed / 5 bath, 3-car, 3,656 A/C sq ft. From $1,219,900', status: 'Current', confidence: 'Verified', url: `${GL}/pinnacle-collection` },
      { name: 'Orion (Pinnacle)', detail: '5 bed / 5 bath, 2-car, 3,916 A/C sq ft. From $1,229,900. Living room or optional club room, loft', status: 'Current', confidence: 'Verified', url: `${GL}/pinnacle-collection` },
      { name: 'Polaris (Pinnacle)', detail: '5 bed / 7 bath, 2-car, 4,267 A/C sq ft. From $1,344,900. Loft', status: 'Current', confidence: 'Verified', url: `${GL}/pinnacle-collection` },
      { name: 'Celestia (Pinnacle)', detail: '5 bed / 6.5 bath, 3-car, 4,774 A/C sq ft. From $1,387,900. Loft and flex room', status: 'Current', confidence: 'Verified', url: `${GL}/pinnacle-collection` },
      { name: 'Oracle (Summit)', detail: '4 bed / 3.5 bath, 3-car, 3,135 A/C sq ft. From $1,419,900. Flex room; optional Multi-Gen Suite', status: 'Current', confidence: 'Verified', url: `${GL}/summit-collection/oracle-622` },
      { name: 'Adonis (Summit)', detail: '4 bed / 4.5 bath, 3-car, 3,240 A/C sq ft. From $1,454,900. Den', status: 'Current', confidence: 'Verified', url: `${GL}/summit-collection` },
      { name: 'Meridian (Summit)', detail: '5 bed / 5.5 bath, 3-car, 4,144 A/C sq ft. From $1,634,900. Office or optional sixth bedroom, loft', status: 'Current', confidence: 'Verified', url: `${GL}/summit-collection` },
      { name: 'Olympus (Summit)', detail: '5 bed / 5.5 bath, 3-car, 5,136 A/C sq ft. From $1,714,900. Den or game room, loft, media room', status: 'Current', confidence: 'Verified', url: `${GL}/summit-collection` },
      { name: 'Zenith (Summit)', detail: '5 bed / 5.5 bath plus a second half bath, 4-car, 5,260 A/C sq ft. From $1,775,900', status: 'Current', confidence: 'Verified', url: `${GL}/summit-collection` },
      { name: 'Solaris (Summit)', detail: '5 bed / 6.5 bath plus a second half bath, 4-car, 5,502 A/C sq ft. From $1,817,900', status: 'Current', confidence: 'Verified', url: `${GL}/summit-collection` },
    ],
    styles:
      'GL Homes offers coastal, contemporary and modern elevations. On the Oracle plan page the builder prices style upgrades separately: Mediterranean at $12,000, Contemporary at $17,000 and Modern at $35,000. Other plans carry their own style prices, so the elevation you like is part of the budget.',
    lots:
      'The county and the district budget separate Apex into 50 ft and 62 ft lot classes. GL Homes does not publish lot widths, lot premiums or a lot map. One Olympus homesite is marketed with a waterfront view; the premium for water or preserve is not published.',
    features:
      'On the Oracle plan page, GL Homes lists upgraded cabinetry, quartz counters, GE appliances including a gas cooktop, frameless primary showers, concrete roof tile, impact-resistant windows and doors, a brick paver driveway, a sprinkler system, a tankless gas water heater, a Daikin variable-speed air conditioner, smart-home features and a 7-year warranty on major structural defects. That is one plan. Ask for the standard-features list for the plan you are considering.',
    officialLinks: [
      { label: 'GL Homes: Apex at Avenir', url: `${GL}/` },
      { label: 'Pinnacle Collection plans', url: `${GL}/pinnacle-collection` },
      { label: 'Summit Collection plans', url: `${GL}/summit-collection` },
      { label: 'Early move-in homes', url: 'https://glhomes.com/apex-at-avenir/early-move-in' },
    ],
  },
  amenities: {
    intro:
      'GL Homes’ Apex page lists the amenities of Avenir, not of a separate Apex club. We found no clubhouse, pool or court that belongs to Apex alone. Access rules and fees for the Avenir clubhouses were not published in anything we read, so treat each item below as something to confirm.',
    items: [
      { name: 'Gated entry with staffed gatehouse', text: 'The builder describes a 24-hour staffed gatehouse. Whether the gate is the neighborhood’s own or shared with neighbors is not stated.', scope: 'Neighborhood only', status: 'Confirm' },
      { name: 'Avenir West Clubhouse and Blue Heron', text: 'Pool, splash pad and poolside bar, spa, indoor sports court, fitness and group fitness, outdoor dining and card salons, as listed on the builder’s Apex page. Blue Heron is described as a 16,000 sq ft clubhouse on the developer’s site.', scope: 'Avenir community-wide', status: 'Open' },
      { name: 'Great Egret Clubhouse', text: 'GL Homes announced it on August 10, 2026: 13 acres, nine Har-Tru clay courts, twelve pickleball courts, indoor basketball, a spa and card rooms. The release says the restaurant and resort pool are “planned for a future phase.” Some listings describe them as open.', scope: 'Avenir community-wide', status: 'Under construction' },
      { name: 'Town Center', text: 'Retail and dining in Avenir’s town center are still being built. Check what is open on the day you visit.', scope: 'Avenir community-wide', status: 'Confirm' },
      { name: 'Panther National and Sand Hill Crane golf', text: 'Golf is described as steps away. Playing requires separate membership or play terms. Panther membership is not part of an Apex purchase.', scope: 'Optional or paid' },
      { name: 'Clubhouse membership or dues', text: 'The district budget shows Apex pays no Avenir Clubhouse assessment. Whether any association fee or membership gives access to every clubhouse is not stated in the documents we found.', scope: 'Not included', status: 'Confirm' },
    ],
  },
  costs: {
    intro:
      'Four things make up the yearly cost beyond your mortgage: the HOA, the district charge on your tax bill, property tax and insurance. Only the district charge comes from a document we could read. The HOA is a broker-reported figure, and insurance depends on the house.',
    rows: [
      { label: 'HOA dues', amount: '{{hoa:apex}} a month ({{hoayr:apex}} a year)', period: 'per month', note: 'One closed sale in October 2025. A listing site shows {{hoar:apex}}. Not an association statement.', confidence: 'Reported' },
      { label: 'Community Development District (CDD), gross', amount: '{{cdd:apex:0}} (50 ft) to {{cdd:apex:1}} (62 ft)', period: 'per year', note: '{{fy}} final budget. Appears on the November tax bill. Includes debt service that pays off over time.', confidence: 'Verified' },
      { label: 'Property tax', amount: 'About 1.79% of assessed value', period: 'per year', note: 'Palm Beach Gardens millage of 17.8608 for 2025 on the value after your purchase, before exemptions. District charges above are separate.', confidence: 'Verified' },
      { label: 'Homeowners insurance', amount: 'Varies', period: 'varies', note: 'Quote it before you contract. New construction and impact glass can change the price.', confidence: 'Open' },
      { label: 'Club or golf membership', amount: 'Not required for Apex', period: 'varies', note: 'Optional golf or social membership is separate.', confidence: 'Open' },
      { label: 'Builder premiums', amount: 'Lot, elevation, structural and design upgrades', period: 'one time', note: 'Elevation upgrades on the Oracle page run $12,000 to $35,000. Lot premiums are not published.', confidence: 'Reported' },
    ],
    lotNote: 'The district charges {{cdddiff:apex:0:1}} a year more on a 62 ft lot than on a 50 ft lot.',
    extra: [
      { heading: 'Do not count the district charge twice', body: 'The CDD amount is on your property tax bill, not on top of it. If a listing shows “taxes” of a certain amount, ask whether it already includes the district. Many listings do not.' },
      { heading: 'Landscaping and internet', body: 'We could not confirm what the Apex HOA covers beyond security, shared landscaping and events, as one listing site describes it. Ask for the association budget and the bulk-service terms before you contract.' },
    ],
  },
  newConstruction: {
    intro:
      'GL Homes is selling in Apex now. Before your first visit to the sales center, register with DO Homes Group in mind. The builder’s own broker page says the client and the broker must both sign the registration on the first visit and that the broker must accompany the client.',
    points: [
      { heading: 'Register before you walk in', body: 'A builder may not honor representation for a visit made without your agent. Call us before the first visit so the registration is done properly.' },
      { heading: 'Base price, lot, options', body: 'The plan price is where the number starts. Ask for a written total that includes the homesite, elevation, structural options, pool if you want one and design-center selections.' },
      { heading: 'Early move-in homes', body: 'GL Homes posts early move-in homes on its own page, and their prices, finish dates and incentives change often. Read each one as a separate offer: ask what is included, when it closes and whether the price is firm, and compare it with what resale homes on the same plan have actually sold for.' },
      { heading: 'Incentives', body: 'GL Homes advertises up to $15,000 toward closing costs when you use GL Financial and Nova Title. That is a builder condition, not a savings we promise, and it may come with limits. Read it in the contract.' },
      { heading: 'Timeline', body: 'Homes not yet built list delivery in 2027. Ask for the contract’s completion language and what happens if the date moves.' },
    ],
  },
  seller: {
    intro:
      'If you own in Apex, your competition is not only other resales. It is a builder with a model park, a sales team and incentives, selling homes nearly identical to yours.',
    points: [
      { heading: 'Price against the builder, not just the neighborhood', body: 'Buyers walk the models before they walk your house. Your price has to make sense next to a new plan with a warranty.' },
      { heading: 'What you added counts', body: 'A pool, a finished lanai, impact glass and landscaping that a builder would sell as extras are your advantage. Document them with receipts and permits.' },
      { heading: 'Comparable sales', body: 'We pull closed Apex sales by plan, lot class and year built, not an Avenir average. A thin sold record means the comparison needs care.' },
      { heading: 'Plan the first 30 days', body: 'In a neighborhood where a builder is also selling, a fresh listing gets its best attention early. Photography, staging and price are decided before it goes live.' },
    ],
  },
  listings: {
    scope: hoodScope('apex'),
    bands: [
      ['Under $1.5M', undefined, 1500000],
      ['$1.5M to $2M', 1500000, 2000000],
      ['$2M to $3M', 2000000, 3000000],
      ['$3M and up', 3000000, undefined],
    ],
    note:
      'This feed shows homes the MLS names for Apex. A few Apex homes are filed only under “Avenir” or a shared pod name and appear on the full Avenir search instead.',
  },
  similar: [
    { key: 'coral-isles', why: 'Larger quarter-acre lots and a smaller community, by Kenco.' },
    { key: 'avondale', why: 'The attainable new-construction alternative, by DiVosta.' },
    { key: 'solana-bay', why: 'Gated, water-oriented homes by Akel at a similar budget.' },
    { key: 'lambiance', why: 'Kolter’s collections on smaller lots, with a different cost profile.' },
    { key: 'panther-national', why: 'Golf-membership estates for buyers above this budget.' },
  ],
  crossLinks: [
    { href: '/communities/palm-beach-gardens', label: 'Palm Beach Gardens', text: 'The city around Avenir: services, schools and neighborhoods compared.' },
    { href: '/communities/alton', label: 'Alton', text: 'The established neighboring master-planned community.' },
    { href: '/communities/pga-national', label: 'PGA National', text: 'Resale golf communities along PGA Boulevard.' },
  ],
  faqs: [
    { q: 'Who builds Apex at Avenir?', a: 'GL Homes. The builder’s site lists the sales center at 12874 Soaring View and two plan collections, Pinnacle and Summit. The City record for Pod 15 names the landowner, Avenir Holdings, LLC, not the builder.' },
    { q: 'Is Apex a 55-plus community?', a: 'No. GL Homes describes Apex as a master-planned community “for all ages.” One listing site labels it differently, so confirm the rules in writing before you rely on them either way.' },
    { q: 'How much do homes in Apex cost?', a: 'Builder plans start in the $960s on the Pinnacle line and the $1.4 million range on Summit, before lot and options. What a finished home costs depends on the plan, lot and options; the closed sales on this page show what resale homes have actually sold for.' },
    { q: 'What is the HOA in Apex?', a: 'We have a broker-reported {{hoa:apex}} a month from one October 2025 sale and a listing-site range of {{hoar:apex}}. We did not find an association statement. Ask for the current budget.' },
    { q: 'Does Apex have a CDD?', a: 'Yes. The {{fy}} district budget puts the gross charge at {{cdd:apex:0}} on 50 ft lots and {{cdd:apex:1}} on 62 ft lots per year. It is on the tax bill and includes debt that pays down over time.' },
    { q: 'Does Apex have its own clubhouse?', a: 'We found none. The builder’s page lists Avenir’s clubhouses. The Great Egret Clubhouse was announced in August 2026, and its restaurant and resort pool were described as a future phase.' },
    { q: 'Should I bring my own agent to the sales center?', a: 'Yes, and before the first visit. GL Homes’ broker page says the client and agent register together on the initial visit. Register with DO Homes Group first, so your representation is on file from the start.' },
    { q: 'How many Apex homes are for sale right now?', a: 'It changes daily, so this page does not print a number. The live feed on the page shows the homes for sale that the MLS names for Apex, and the recently sold list shows the latest closings. Ask us for builder inventory that is not yet in the MLS.' },
  ],
  sources: [
    { label: 'GL Homes: Apex at Avenir', url: `${GL}/`, used: 'Builder, collections, sizes, all-ages statement, gatehouse, amenities list' },
    { label: 'GL Homes: Pinnacle Collection', url: `${GL}/pinnacle-collection`, used: 'Eight plans with sizes and build-from prices' },
    { label: 'GL Homes: Summit Collection', url: `${GL}/summit-collection`, used: 'Six plans with sizes and build-from prices' },
    { label: 'GL Homes: Early move-in homes', url: 'https://glhomes.com/apex-at-avenir/early-move-in', used: 'Collection starting prices, read 2026-12-10' },
    { label: 'GL Homes: Brokers', url: 'https://www.glhomes.com/brokers/', used: 'Registration and commission terms, as written by the builder' },
    { label: 'City of Palm Beach Gardens: Projects', url: 'https://pbgfl.gov/650/Projects-Under-Construction', used: 'Pod 15 petition SPLN-21-06-000052 and Resolution 23, 2022' },
    { label: 'GL Homes release, August 10, 2026', url: 'https://www.prweb.com/releases/gl-homes-apex-at-avenir-residents-welcome-new-great-egret-clubhouse-302846518.html', used: 'Great Egret Clubhouse description and phasing' },
    { label: 'Avenir CDD {{fy}} budget', url: '{{cddurl}}', used: 'Per-unit district charges by lot class' },
    { label: '55places: Apex at Avenir', url: 'https://www.55places.com/florida/communities/apex-at-avenir', used: 'HOA range and home count. Secondary; not verified by the association' },
  ],
  notVerified: [
    'The Apex HOA budget, what it covers and whether internet is included. We have broker-reported figures only.',
    'Lot widths by plan, lot premiums and the waterfront premium. GL Homes does not publish them.',
    'Which Apex homes sit on which lot class. The district budget lists two, and the county shows the lots, but a specific address needs the plat.',
    'Whether any membership or fee gives Apex residents access to the Avenir clubhouses, and the price.',
    'Whether GL Homes’ limited-time $5,000 broker bonus applies to Apex.',
    'The City’s current approved home count. The 2022 narrative says 562, one listing site says over 550, and a City entry shows a later Pod 15 approval we could not open.',
    'School assignment for a specific address. Use the district’s address lookup.',
  ],
  reviewed: 'December 10, 2026',
  reviewedIso: '2026-12-10',
}
