// Copy, facts and sources for /communities/avenir.
//
// RULES FOR THIS FILE
//  * Every fact traces to an entry in SOURCES or to the county dataset
//    (avenirData.generated.json). Anything that could not be verified is listed in
//    NOT_VERIFIED and is not stated as fact in the copy.
//  * Prices are always dated and labelled asking, starting or sold. Builder and
//    brokerage figures are "reported", never "the price".
//  * No drive-time promises, no appreciation or "get in early" language, no
//    commission or savings claims, no school assignments.
//  * Fee figures are the Avenir CDD's final FY 2026/27 budget (gross of the
//    early-payment discount). HOA figures come from listings and are labelled so.
//  * Panther National and the eight Phase 2 neighborhoods have their own pages. Nothing here restates its membership terms.

import { FACTS_DATE, FACTS_ISO, CDD_FY, NEIGHBORHOODS, COUNTY_DATE } from './avenirNeighborhoods'
import market from './avenirMarket.generated.json'

export const SLUG = 'avenir'
export const NAME = 'Avenir'
export const REVIEWED = { facts: FACTS_DATE, factsIso: FACTS_ISO }

export const META = {
  title: 'Avenir Homes for Sale, Palm Beach Gardens | DO Homes Group',
  description:
    'Avenir in Palm Beach Gardens: every neighborhood mapped, builders, CDD and HOA costs, town center status, live homes for sale and new-construction guidance.',
}

export const URLS = {
  cddBudget: 'https://avenircdd.org/wp-content/uploads/2026/10/AVR-Final-Budget-2026-2027.pdf',
  cddClubhouse: 'https://avenircdd.org/clubhouse/',
  cddFees: 'https://avenircdd.org/wp-content/uploads/2026/04/Avenir-Clubhouse-Fee-Schedule-FY-25-26.pdf',
  cityUnderConstruction: 'https://www.pbgfl.gov/650/Projects-Under-Construction',
  cityApproved: 'https://www.pbgfl.gov/175/Approved-Projects',
  paoFaq: 'https://pbcpao.gov/faq.htm',
  paoCodes: 'https://pbcpao.gov/pdf/taxroll/Palm_Beach_County_Tax_Auth_Code_Description.pdf',
  paoMillage: 'https://pbcpao.gov/pdf/taxroll/2025_Final_vs_Proposed_Millage_Rates.pdf',
  schools: 'https://www.palmbeachschools.org',
  publix: 'https://corporate.publix.com/newsroom/news-stories/05212026---publix-opens-new-store-in-palm-beach-gardens-florida',
  jupiterMed: 'https://www.jupitermed.com/news/2026/june/jupiter-medical-center-breaks-ground-on-second-h/',
  glClubhouse: 'https://www.glhomes.com/apex-at-avenir/lifestyle/updates/2026/08/clubhouse-now-open/',
  espritClubhouse: 'https://www.accessnewswire.com/newsroom/en/real-estate/kolter-homes-breaks-ground-on-resident-exclusive-clubhouse-at-esprit-at-avenir-1145473',
  tollRegency: 'https://www.tollbrothers.com/luxury-homes-for-sale/florida/regency-at-avenir',
  divostaOrchid: 'https://www.divosta.com/orchidisles',
  avenirOrchid: 'https://avenirpbg.com/builders/gl-homes-orchid-isles/',
  avenirBuilders: 'https://avenirpbg.com/builders/',
  clubhouseRelease: 'https://prnewswire.com/news-releases/avenir-celebrates-opening-of-clubhouse-designed-by-randall-stofft-architects-301519797.html',
  townCenterRelease: 'https://www.prweb.com/releases/avenir-town-center-construction-progresses-with-mixed-use-destination-taking-shape-302752539.html',
  county: 'https://gis.pbcgov.org/arcgis/rest/services/ENG/CENTERLINE/MapServer/0',
} as const

// ── Quick facts ──────────────────────────────────────────────────────────

export const QUICK_FACTS: { label: string; value: string }[] = [
  { label: 'Where', value: 'Palm Beach Gardens, ZIP 33412, along Northlake Boulevard. Per the adopting ordinance: north of Northlake Blvd, east of Grapeview, west of Bay Hill Dr and south of Beeline Hwy.' },
  { label: 'Size', value: 'About 4,763 gross acres in the City’s master plan, of which about 2,409 acres (51%) are conservation. The community development district covers about 2,427 acres.' },
  { label: 'Entitled homes', value: 'Up to 3,900 units: 2,690 single-family, 960 age-restricted and 250 multifamily (City master plan, Resolution 43-2023).' },
  { label: 'Neighborhoods', value: `${NEIGHBORHOODS.length} named neighborhoods on this page; 16 have recorded plats, 2 are approved without a plat.` },
  { label: 'Commercial entitlement', value: '400,000 sq ft of retail, 1.8 million sq ft of professional office, 200,000 sq ft of medical office and a 300-room hotel are entitled. Entitled is not built.' },
  { label: 'Governance', value: 'One community development district (CDD) and separate neighborhood associations. Fees differ by neighborhood and lot size.' },
  { label: 'Gating', value: 'Avenir Drive and Coconut Boulevard are public roads. Gating is decided neighborhood by neighborhood.' },
  { label: 'Facts checked', value: FACTS_DATE },
]

export const ABOUT: string[] = [
  'Avenir is not one neighborhood. It is a single master plan that the City of Palm Beach Gardens approved in 2016 and that now holds more than a dozen separately built and separately priced neighborhoods, each with its own builder, lot sizes, association and assessment.',
  'That is why “Avenir homes for sale” covers everything from age-restricted homes starting in the $600,000s to estate homes and homesites in the millions. A price, a monthly fee or an amenity quoted for one neighborhood tells you nothing about the next.',
  'The community is still being built. Some neighborhoods are largely complete and trade mostly as resales, some have builders selling now, and two have City approval but no plat and no sales we could find. Use the directory and map below to see which is which, with the date each fact was checked.',
]

// ── Builder guide ────────────────────────────────────────────────────────

export const BUILDER_GUIDE: { heading: string; body: string }[] = [
  {
    heading: 'Who is building what',
    body: 'Builders differ by neighborhood and several are not confirmed from a City or builder source. The directory shows the builder, how well it is sourced and where it is not resolved. Orchid Isles is the clearest example: DiVosta sells there on its own site, GL Homes announced estate homes there on November 30, 2026, and reporting on the land sales names a Hearthstone affiliate as a third buyer. More than one builder is selling, so we do not give it a single builder name, and it is not confirmed which lots belong to which builder.',
  },
  {
    heading: 'Starting prices are not the price you pay',
    body: 'A “from” price is the lowest base price of the smallest plan on the smallest lot at the time of the notice. Lot premiums, structural options, upgrades and closing costs are extra and differ by home site. Ask each builder for the all-in price of the specific home site and plan you are considering.',
  },
  {
    heading: 'Fees are set by the neighborhood, not the builder',
    body: 'The CDD assessment depends on the neighborhood and lot size, and the association dues depend on the neighborhood. Ask for both in writing for the exact lot, and compare them with the cost section below.',
  },
  {
    heading: 'Contract terms to read slowly',
    body: 'Completion estimates, price-increase rights, deposit terms, the builder’s own lender or closing-agent incentives, warranty terms and what happens if the home is late. The sales office writes the contract for the builder. Have your own agent and, for anything over a standard form, your own attorney read it.',
  },
  {
    heading: 'Register your agent before the first visit',
    body: 'Many builders ask on the first visit whether you have an agent and may restrict who can be added afterwards. Terms vary by builder and neighborhood. Contact DO Homes Group before you walk into a model so that your representation is in place and we can tell you what to ask for each builder. We will not promise a price discount or credit: those come from the builder, not from us.',
  },
]

// ── Cost of ownership ────────────────────────────────────────────────────

export const COST_NOTES: { heading: string; body: string }[] = [
  {
    heading: 'The CDD assessment',
    body: `The Avenir Community Development District levies an annual assessment on each lot, shown on the property tax bill. It has two parts: operations and maintenance (O&M, which is not debt) and debt service on the bonds that paid for infrastructure. For ${CDD_FY} the budgeted O&M is $1,422.69 per unit, and the debt service varies by neighborhood and lot size. The amounts below are gross, meaning before the early-payment discount and including the county’s collection fees. Source: the district’s final budget.`,
  },
  {
    heading: 'The clubhouse assessment is not universal',
    body: 'The CDD’s Avenir Clubhouse adds an operations assessment ($1,431.20) and a debt assessment ($742.00) only on the Phase 1 and 2 parcels: Watermark, La Terre, Windgate, Coral Isles, Essex, Avondale and Solana Bay. Regency, Apex, Esprit, L’Ambiance, Longview, Stone Gate, Lake Ridge, Orchid Isles and Panther National are not charged it. That one line adds about $2,173 a year ($1,431.20 plus $742.00).',
  },
  {
    heading: 'Association dues',
    body: 'Each neighborhood has its own association, and the dues cover different things. The figures in the table come from listings and brokers, not from association statements. A blank means we could not find one. Ask for the current budget and the most recent financial statement before you contract.',
  },
  {
    heading: 'Property tax and new construction',
    body: 'Palm Beach Gardens’ 2025 total millage was 17.8608 on the tax-authority codes we checked; which code applies to a given Avenir lot is not confirmed here. As an illustration only, $1,000,000 of taxable value at 17.8608 mills is about $17,861 before exemptions. The Property Appraiser assesses new improvements at just value as of January 1 of the first year after completion, and an existing owner’s Save Our Homes cap does not transfer to a buyer: a resale is reassessed the year after it sells. Apply for the homestead exemption by March 1.',
  },
  {
    heading: 'Insurance',
    body: 'Homeowners, wind and flood premiums depend on the home’s age, roof and construction, elevation and coverage. We do not publish an Avenir premium because we found no official source. Request quotes for the exact address before you offer.',
  },
  {
    heading: 'Club, special assessments and the rest',
    body: 'Panther National requires a separate club membership. Other neighborhoods have their own clubhouses and a few have optional fees. Ask the association whether any special assessment is levied or pending, and ask the CDD for the remaining principal on bonds that apply to the lot. Neither could be verified from public documents for every neighborhood.',
  },
]

/** Prepayment, per-lot principal and association statements were not found. */
export const COST_SOURCE_NOTE = `CDD figures: ${CDD_FY} final budget, published October 2026. Gross of the 4% early-payment discount and two 1% county collection fees.`

/** The budget prints Parcels A-17 and A-19 without a name. They are shown under Lumiere and Le Rivage by parcel number and unit count. */
export const CDD_UNNAMED_NOTE = 'The budget prints Parcels A-17 (144 units) and A-19 (149 units) without a name, both at $8,795.69 because both carry the same $7,373.00 bond from 2023. We show them as Lumiere and Le Rivage because the budget’s parcel numbers match the pod numbers everywhere else (A-15 is Pod 15, A-16 is Pod 16, A-18 is Pod 18) and the unit counts equal the City’s 144 and 149 approved lots. The budget does not state the names, so treat these two figures as matched, not confirmed.'

// ── Amenities ────────────────────────────────────────────────────────────

export const AMENITY_GROUPS: { heading: string; intro: string; items: { name: string; text: string; status: 'Open' | 'Under construction' | 'Confirm' }[] }[] = [
  {
    heading: 'Community-wide (CDD)',
    intro: 'Run by the community development district. Access terms differ by whether you pay the clubhouse assessment.',
    items: [
      { name: 'Avenir Clubhouse, 12255 Avenir Drive', text: 'Opened March 1, 2022. Six clay and two hard tennis courts and six pickleball courts. Open to owners who pay the annual user fee on the tax bill, designated renters, and non-resident patrons ($3,727.50 for FY 2025/26 per the district’s fee schedule).', status: 'Open' },
    ],
  },
  {
    heading: 'Neighborhood-exclusive',
    intro: 'Built by a builder or developer for its own neighborhoods. Resident-only unless the neighborhood says otherwise.',
    items: [
      { name: 'Regency at Avenir clubhouse', text: 'Toll Brothers’ private clubhouse for Regency residents.', status: 'Open' },
      { name: 'Esprit clubhouse', text: 'Kolter Homes broke ground on a resident-exclusive clubhouse on March 13, 2026.', status: 'Under construction' },
      { name: 'Great Egret Clubhouse (west side)', text: 'A 28,000 sq ft clubhouse that GL Homes reported open on August 13, 2026. A 2024 release names GL, Kolter, Kenco and WL Homes communities as users. Membership terms and the operator could not be verified, and we could not confirm it is the same facility as the county’s “Avenir West Clubhouse” parcel.', status: 'Confirm' },
      { name: 'Panther National Club', text: 'A private golf club inside Avenir. Membership is required and separate from buying a home; see the Panther National page for its status and terms.', status: 'Open' },
    ],
  },
]

// ── Town center and future development ───────────────────────────────────

export type DevStatus = 'Completed' | 'Under construction' | 'Approved' | 'Proposed' | 'Unverified'

export const TOWN_CENTER: { item: string; status: DevStatus; date: string; detail: string; source: string }[] = [
  { item: 'Publix, 12535 Northlake Blvd', status: 'Completed', date: 'Opened May 21, 2026', detail: '48,387 sq ft supermarket in the Avenir Town Center.', source: 'Publix' },
  { item: 'Walgreens', status: 'Unverified', date: 'Reported open', detail: 'Reported open by listing and community sources; the opening date was not confirmed.', source: 'Secondary' },
  { item: 'Town Center tenants', status: 'Unverified', date: 'Announced April 27, 2026', detail: 'A tenant list was announced. Which tenants are open today was not confirmed; check before you rely on any one.', source: 'Developer release' },
  { item: 'Town Center site plan', status: 'Approved', date: 'August 4, 2022', detail: 'City site plan allows up to 29 buildings.', source: 'City of Palm Beach Gardens' },
  { item: 'Avenir Health Park (Jupiter Medical Center)', status: 'Under construction', date: 'Groundbreaking June 24, 2026', detail: '29 beds and about 53,000 sq ft. The hospital system states an early-2028 opening.', source: 'Jupiter Medical Center' },
  { item: 'Avenir Town Center Phase II', status: 'Approved', date: 'Site plan October 9, 2025', detail: 'City approval for the second phase. Construction status was not confirmed.', source: 'City of Palm Beach Gardens' },
  { item: 'Panther Lifestyle Center, Phase 1', status: 'Approved', date: 'Site plan September 4, 2025', detail: 'Part of Panther National’s club facilities. See that page for the developer’s schedule.', source: 'City of Palm Beach Gardens' },
  { item: 'Community farm and dog park (Parcel H)', status: 'Approved', date: 'June 5, 2025', detail: 'City approval. The CDD says the developer remains obligated to build it; no opening date was found.', source: 'City / Avenir CDD' },
  { item: 'Lumiere (Pod 17) and Le Rivage (Pod 19)', status: 'Approved', date: 'June 4, 2026', detail: 'City approval of 144 and 149 lots. Neither is platted and no sales were found.', source: 'City of Palm Beach Gardens' },
  { item: 'Hotel, professional and medical office', status: 'Proposed', date: 'Entitled only', detail: 'Allowed by the master plan. No site plan or schedule was found.', source: 'City master plan' },
  { item: 'Coconut Boulevard, Northlake and Beeline road work', status: 'Unverified', date: 'No dates published', detail: 'We found no completion dates. Do not assume any road will be finished by a given year.', source: 'None found' },
]

// ── Location ─────────────────────────────────────────────────────────────

/** Straight-line miles from the Avenir Clubhouse (county parcel centroid). Not drive times. */
export const DISTANCES: { place: string; miles: number }[] = [
  { place: 'Florida’s Turnpike, Beeline exit (milepost 107)', miles: 6.1 },
  { place: 'I-95 at PGA Boulevard', miles: 7.9 },
  { place: 'Alan B. Miller Medical Center', miles: 7.6 },
  { place: 'Palm Beach Gardens Medical Center', miles: 8.8 },
  { place: 'The Gardens Mall', miles: 9.1 },
  { place: 'Jupiter Medical Center', miles: 10.9 },
  { place: 'St. Mary’s Medical Center', miles: 11.2 },
  { place: 'Juno Beach Pier', miles: 11.8 },
  { place: 'Carlin Park, Jupiter', miles: 12.4 },
  { place: 'Palm Beach International Airport', miles: 12.5 },
]

export const LOCATION_NOTE =
  'Straight-line distances from the Avenir Clubhouse, measured on December 10, 2026. Real travel time depends on the route, the time of day, construction and traffic. We do not give drive times because none can be promised.'

export const SCHOOLS_NOTE =
  'School assignment depends on the exact address, and the School District of Palm Beach County changes boundaries. Builder pages for Avenir disagree about which schools serve it, and the district’s own site would not load for us, so we do not list zoned schools. Check the district’s school-assignment tool for the specific address before you buy. A charter school, Somerset Academy Avenir, is reported at 12950 Avenir Drive; charter enrollment is by application, not by address.'

// ── Market ───────────────────────────────────────────────────────────────

export const MARKET = market
export const MARKET_WINDOW = `${market.window.from} to ${market.window.to}`

// ── FAQs ─────────────────────────────────────────────────────────────────

export const FAQS: { q: string; a: string }[] = [
  {
    q: 'Is Avenir gated?',
    a: 'Not as a whole. Avenir Drive and Coconut Boulevard are public roads. Gating is decided neighborhood by neighborhood: Regency at Avenir is guard-gated (Toll Brothers), Panther National has staffed gatehouses (developer), and Orchid Isles is shown as gated on DiVosta’s site. Builders’ own descriptions call Esprit, L’Ambiance and Coral Isles gated, but we did not find that in a City or association document. For every other neighborhood we have not verified it, so ask before you assume.',
  },
  {
    q: 'What neighborhoods are within Avenir?',
    a: `This page covers ${NEIGHBORHOODS.length}: ${NEIGHBORHOODS.map((n) => n.name).join(', ')}. Lumiere and Le Rivage are approved by the City but are not platted. Names the builders use on listings can differ from the City’s pod names, so the directory shows both.`,
  },
  {
    q: 'Which builders are building in Avenir?',
    a: 'Toll Brothers (Regency), GL Homes (Apex), Kolter Homes (Esprit and L’Ambiance), DiVosta and Pulte (Avondale), Akel Homes (Solana Bay) and Kenco Communities (Coral Isles) are the best sourced. Others are reported by secondary sources, and Orchid Isles has more than one builder; the directory marks how well each builder is sourced.',
  },
  {
    q: 'How much does it cost to live in Avenir?',
    a: `It depends on the neighborhood. Each lot pays the CDD assessment, shown on the tax bill, plus its own association dues. On the ${CDD_FY} budget, total annual CDD assessments run from about $3,311 in Regency and Apex (50 ft lots) to about $9,334 on the largest Panther National lots, before the early-payment discount. Add property tax, insurance and any club cost. See the cost table on this page.`,
  },
  {
    q: 'What are Avenir’s CDD fees?',
    a: `The district’s ${CDD_FY} budgeted operations and maintenance assessment is $1,422.69 per unit. Debt service varies by neighborhood and lot size, and the Avenir Clubhouse assessment applies only to the Phase 1 and 2 parcels. The per-neighborhood totals are in the cost table, taken from the district’s final budget.`,
  },
  {
    q: 'Are HOA fees different by neighborhood?',
    a: 'Yes. Each neighborhood has its own association. The monthly figures we found ranged from about $258 to $515 and came from listings, not association statements, and many neighborhoods have none we could verify. Ask for the current budget for the exact home.',
  },
  {
    q: 'Does Avenir have 55+ communities?',
    a: 'Two are confirmed age-restricted: Regency at Avenir (Toll Brothers) and Esprit (Kolter Homes). One listing site shows conflicting labels for Apex, so treat Apex as unrestricted unless the builder confirms otherwise. The age rule is a legal restriction, so read the association documents.',
  },
  {
    q: 'Are there resale homes available?',
    a: 'Yes. The live MLS feed on this page includes resales and builder inventory together, and the MLS cannot separate them. Several neighborhoods are largely built, including Watermark, La Terre, Windgate, Regency and Coral Isles, so most activity there is resale. Ask us for resale-only results in a specific neighborhood.',
  },
  {
    q: 'Is Panther National part of Avenir?',
    a: 'Yes. Panther National is a private golf community inside Avenir, on Pods 12 to 14. It has its own page with a lot map, live listings and the developer’s starting prices, and it requires a separate club membership.',
  },
  {
    q: 'What amenities are included?',
    a: 'It varies. The CDD’s Avenir Clubhouse serves owners who pay its assessment, Regency has a private clubhouse, an Esprit clubhouse is under construction, and a west-side clubhouse is reported open. Panther National is a separate private club. See the amenities section for what is open, under construction or unconfirmed.',
  },
  {
    q: 'What is the status of Avenir Town Center?',
    a: 'Publix opened May 21, 2026, and the site plan allows up to 29 buildings. A Jupiter Medical Center health park broke ground June 24, 2026, with an early-2028 opening stated by the hospital. Hotel and office space are entitled but have no schedule. The timeline on this page marks each item completed, under construction, approved or proposed.',
  },
  {
    q: 'Should I have my own real estate agent when visiting a builder?',
    a: 'Yes, and bring them to the first visit or register before it. A sales representative works for the builder. An agent of your own can compare neighborhoods and builders, read the contract with you and tell you what to ask for. Builders’ rules on agents differ, so ask us before your first visit. We cannot promise a lower price.',
  },
  {
    q: 'How do I sell an existing home in Avenir?',
    a: 'Start with a valuation of your exact home: neighborhood, lot, builder plan and the competing new-construction inventory all affect price. Request one below and we will review recent closings in your neighborhood and the builders’ active offers.',
  },
]

// ── Similar communities (verified live pages) ────────────────────────────

export const SIMILAR: { name: string; href: string; why: string }[] = [
  { name: 'Alton', href: '/communities/alton', why: 'Another large, newer master-planned community in Palm Beach Gardens, with a town center and several builders.' },
  { name: 'PGA National', href: '/communities/pga-national', why: 'Golf-centered, established, with many neighborhoods and club memberships to compare.' },
  { name: 'Mirasol', href: '/communities/mirasol', why: 'Gated golf-club community with a different cost structure from Avenir’s CDD model.' },
  { name: 'Jupiter Country Club', href: '/communities/jupiter-country-club', why: 'Established club community in Jupiter for buyers weighing golf against new construction.' },
  { name: 'Old Palm Golf Club', href: '/communities/old-palm', why: 'Ultra-luxury private club in Palm Beach Gardens, a comparison for Panther National buyers.' },
]

// ── Sources and gaps ─────────────────────────────────────────────────────

export const SOURCES: { group: string; items: { label: string; url: string; used: string }[] }[] = [
  {
    group: 'Avenir CDD',
    items: [
      { label: 'Avenir CDD final budget, FY 2026/2027 (pages 11–13)', url: URLS.cddBudget, used: 'Every CDD assessment amount and which parcels pay the clubhouse assessment' },
      { label: 'Avenir CDD clubhouse page and FY 2025/26 fee schedule', url: URLS.cddFees, used: 'Clubhouse opening date, courts and non-resident fee' },
    ],
  },
  {
    group: 'City of Palm Beach Gardens',
    items: [
      { label: 'Projects Under Construction', url: URLS.cityUnderConstruction, used: 'Pod-to-neighborhood names, builders, lot counts, Town Center status' },
      { label: 'Approved Projects', url: URLS.cityApproved, used: 'Lumiere and Le Rivage approval, Parcel H, Phase II' },
    ],
  },
  {
    group: 'County and tax records',
    items: [
      { label: 'Palm Beach County GIS parcel, centerline and water layers', url: URLS.county, used: 'The neighborhood map, lot counts, street names and distances' },
      { label: 'Property Appraiser FAQ', url: URLS.paoFaq, used: 'New-construction assessment, Save Our Homes, exemption deadline' },
      { label: 'Property Appraiser tax-authority codes and 2025 millage', url: URLS.paoMillage, used: 'Total millage of 17.8608 on four codes' },
    ],
  },
  {
    group: 'Builders and developers',
    items: [
      { label: 'Toll Brothers: Regency at Avenir', url: URLS.tollRegency, used: 'Regency starting prices and gated, age-restricted status' },
      { label: 'DiVosta: Orchid Isles', url: URLS.divostaOrchid, used: 'Orchid Isles gating and starting price (builder conflict noted)' },
      { label: 'Avenir community site: builders', url: URLS.avenirBuilders, used: 'Builder names and Coral Isles marketing range (secondary)' },
      { label: 'GL Homes: Great Egret Clubhouse', url: URLS.glClubhouse, used: 'West-side clubhouse reported open' },
      { label: 'Kolter Homes: Esprit clubhouse groundbreaking', url: URLS.espritClubhouse, used: 'Esprit clubhouse under construction' },
    ],
  },
  {
    group: 'Retail and health',
    items: [
      { label: 'Publix: new Palm Beach Gardens store (May 21, 2026)', url: URLS.publix, used: 'Publix opening and size' },
      { label: 'Jupiter Medical Center: Avenir Health Park groundbreaking', url: URLS.jupiterMed, used: 'Health Park size and stated opening' },
    ],
  },
  {
    group: 'MLS',
    items: [
      { label: `Live MLS feed through search.doyouneedahome.com, ${FACTS_DATE}`, url: 'https://search.doyouneedahome.com', used: 'Active listings, closings and market figures' },
    ],
  },
]

export const NOT_VERIFIED: string[] = [
  'The master association’s legal name and each neighborhood’s dues from association statements. Figures shown are from listings.',
  'Which neighborhoods other than Regency, Panther National and Orchid Isles are gated.',
  'Builders of Longview, Stone Gate and Lake Ridge (reported as WL Homes), Watermark and Windgate (reported as Toll Brothers, 2020), La Terre (reported as Hovnanian), the Panther National pods and the Essex townhomes.',
  'Which Orchid Isles lots belong to which builder: DiVosta, GL Homes and a Hearthstone affiliate are all reported, and the reported 164 sites do not match the county’s 104 lots.',
  'Zoned schools for any Avenir address.',
  'Per-lot CDD principal outstanding and prepayment amounts.',
  'Insurance costs and which Property Appraiser tax code applies to each lot.',
  'Which Town Center tenants are open today, and the Walgreens opening date.',
  'Whether the west-side Great Egret Clubhouse is the same facility as the county’s Avenir West Clubhouse parcel, and its membership terms.',
  'Whether Apex is age-restricted. We treat it as unrestricted.',
  'Completion dates for road work on Coconut Boulevard, Northlake Boulevard and the Beeline Highway.',
  'Drive times. We publish none.',
]

export { COUNTY_DATE }
