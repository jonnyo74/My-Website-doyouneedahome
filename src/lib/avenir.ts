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
//  * Panther National has its own page. Nothing here restates its membership terms.

import { FACTS_DATE, FACTS_ISO, NEIGHBORHOODS, COUNTY_DATE } from './avenirNeighborhoods'
import { CDD_CLUBHOUSE, CDD_OM, CDD_YEAR, CLUBHOUSE_CHARGED, MILLAGE, cddSpan, clubhouseTotal, hoaSpan, usd, usd2 } from './avenirCosts'
import { ACCESS_SUMMARY, AMENITY_URLS, BLUE_HERON, GREAT_EGRET, TOWN_CENTER_LISTED, TOWN_CENTER_OPEN, TOWN_CENTER_SUMMARY } from './avenirAmenities'

const NAMES: Record<string, string> = Object.fromEntries(NEIGHBORHOODS.map((n) => [n.key, n.name]))

const CDD_FY = CDD_YEAR.fy

export const SLUG = 'avenir'
export const NAME = 'Avenir'
export const REVIEWED = { facts: FACTS_DATE, factsIso: FACTS_ISO }

export const META = {
  title: 'Avenir Homes for Sale, Palm Beach Gardens | DO Homes Group',
  description:
    'Avenir in Palm Beach Gardens: neighborhoods mapped, builders, CDD and HOA costs, open clubhouses and Town Center, live homes for sale.',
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
  'The community is still being built. Some neighborhoods are largely complete and trade mostly as resales, some have builders selling now, and two have City approval but are not yet platted or selling. Use the directory and map below to see which is which.',
]

// ── Builder guide ────────────────────────────────────────────────────────

export const BUILDER_GUIDE: { heading: string; body: string }[] = [
  {
    heading: 'Who is building what',
    body: 'Each neighborhood has its own builder, and a few are named only in marketing and broker materials, not by the City or the builder. The directory shows which are which. Orchid Isles is the clearest case: GL Homes and DiVosta have both announced homes there, and the split of lots between them has not been published, so confirm the builder for any specific lot.',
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
    body: `The Avenir Community Development District levies an annual assessment on each lot, shown on the property tax bill. It has two parts: operations and maintenance (O&M, which is not debt) and debt service on the bonds that paid for infrastructure. For ${CDD_FY} the budgeted O&M is ${usd2(CDD_OM)} per unit, and the debt service varies by neighborhood and lot size. The amounts below are gross, meaning before the early-payment discount and including the county’s collection fees. Source: the district’s final budget.`,
  },
  {
    heading: 'The clubhouse assessment is not universal',
    body: `The CDD’s Avenir Clubhouse adds an operations assessment (${usd2(CDD_CLUBHOUSE.om)}) and a debt assessment (${usd2(CDD_CLUBHOUSE.debt)}) only on the Phase 1 and 2 parcels: Watermark, La Terre, Windgate, Coral Isles, Essex, Avondale and Solana Bay. Regency, Apex, Esprit, L’Ambiance, Longview, Stone Gate, Lake Ridge, Orchid Isles and Panther National are not charged it. That one line adds about ${usd(clubhouseTotal())} a year (${usd2(CDD_CLUBHOUSE.om)} plus ${usd2(CDD_CLUBHOUSE.debt)}).`,
  },
  {
    heading: 'Association dues',
    body: 'Each neighborhood has its own association, and the dues cover different things. The figures in the table are estimates drawn from recent listings and closed sales, not association budgets. A dash means no reliable figure is available. Ask for the current budget and the most recent financial statement before you contract.',
  },
  {
    heading: 'Property tax and new construction',
    body: `Palm Beach Gardens’ ${MILLAGE.year} total millage was ${MILLAGE.mills} across the tax-authority codes that apply here; the code for a given lot can vary, so confirm it for the exact address. As an illustration only, $1,000,000 of taxable value at ${MILLAGE.mills} mills is about ${usd((1_000_000 * MILLAGE.mills) / 1000)} before exemptions. The Property Appraiser assesses new improvements at just value as of January 1 of the first year after completion, and an existing owner’s Save Our Homes cap does not transfer to a buyer: a resale is reassessed the year after it sells. Apply for the homestead exemption by March 1.`,
  },
  {
    heading: 'Insurance',
    body: 'Homeowners, wind and flood premiums depend on the home’s age, roof, construction, elevation and coverage, so any single Avenir figure would mislead. Get quotes for the exact address before you offer.',
  },
  {
    heading: 'Club, special assessments and the rest',
    body: 'Panther National requires a separate club membership. Other neighborhoods have their own clubhouses and a few have optional fees. Ask the association whether any special assessment is levied or pending, and ask the CDD for the remaining principal on bonds that apply to the lot. Neither is published for every neighborhood, so ask for both in writing.',
  },
]

/** Prepayment, per-lot principal and association statements were not found. */
export const COST_SOURCE_NOTE = `CDD figures: ${CDD_FY} final budget, published ${CDD_YEAR.published}. Gross of the 4% early-payment discount and two 1% county collection fees.`

// ── Amenities ────────────────────────────────────────────────────────────

export const AMENITY_GROUPS: { heading: string; intro: string; items: { name: string; text: string; status: 'Open' | 'Under construction' | 'Confirm' }[] }[] = [
  {
    heading: 'Master community clubhouses',
    intro: ACCESS_SUMMARY,
    items: [
      { name: `${BLUE_HERON.name} (${BLUE_HERON.aka}), ${BLUE_HERON.address}`, text: `${BLUE_HERON.sqft} with ${BLUE_HERON.features}. Opened ${BLUE_HERON.opened}. It is operated by the community development district and serves the neighborhoods that pay the Avenir Clubhouse assessment: ${CLUBHOUSE_CHARGED.map((k) => NAMES[k] ?? k).join(', ')}. Designated renters and non-resident patrons may use it by fee (${BLUE_HERON.fee} for non-resident patrons, per the district’s fee schedule).`, status: 'Open' },
      { name: `${GREAT_EGRET.name}, western Avenir`, text: `${GREAT_EGRET.acres} acres with ${GREAT_EGRET.features}. Opened in ${GREAT_EGRET.opened} and described by the developer as serving ${GREAT_EGRET.serves}. Builders state resident access for Apex, Esprit, L’Ambiance and Orchid Isles. The developer notes that access is not automatic in every neighborhood and is set by each neighborhood’s documents, and eligibility terms for the other neighborhoods have not been published, so confirm access in writing.`, status: 'Open' },
    ],
  },
  {
    heading: 'Neighborhood and club amenities',
    intro: 'Built by a builder or developer for its own neighborhood, or run as a separate private club. Resident-only unless the neighborhood says otherwise, and none of it is included in the master clubhouses above.',
    items: [
      { name: 'Regency at Avenir: The Pearl clubhouse', text: 'Toll Brothers’ private clubhouse for Regency residents, opened December 14, 2022.', status: 'Open' },
      { name: 'Esprit at Avenir clubhouse', text: 'Kolter Homes has planned a resident-exclusive clubhouse for Esprit. It is not open yet, so ask Kolter for the current schedule.', status: 'Under construction' },
      { name: 'Panther National Club', text: 'A private golf club inside Avenir. Membership is required and separate from buying a home; see the Panther National page for its facilities and terms.', status: 'Open' },
    ],
  },
]

// ── Town center and future development ───────────────────────────────────

export type DevStatus = 'Open' | 'Under construction' | 'Approved' | 'Proposed' | 'Unverified'

export const TOWN_CENTER: { item: string; status: DevStatus; date: string; detail: string; source: string }[] = [
  { item: 'Publix, 12535 Northlake Blvd', status: 'Open', date: 'Opened May 21, 2026', detail: '48,387 sq ft supermarket, store 1800, with a pharmacy, deli, bakery and curbside pickup.', source: 'Publix' },
  { item: 'Publix Liquors, 12525 Northlake Blvd, Suite 130', status: 'Open', date: 'Operating', detail: 'The Publix liquor store at the Town Center.', source: 'Publix' },
  { item: 'Walgreens and everyday services', status: 'Open', date: 'Local tenants', detail: `Local businesses at the Town Center include ${TOWN_CENTER_OPEN.filter((t) => !t.confirmed).map((t) => t.name).join(', ')}. Tenants change often, so confirm hours with each business.`, source: 'Palm Beach Post and local sources' },
  { item: 'Other developer-listed tenants', status: 'Unverified', date: 'Listed by the developer', detail: `${TOWN_CENTER_LISTED.map((t) => t.name).join(', ')}. The developer lists them at the Town Center. Confirm each opening with the business.`, source: 'Avenir developer site' },
  { item: 'Town Center site plan', status: 'Approved', date: 'August 4, 2022', detail: 'City site plan allows up to 29 buildings. About 200,000 sq ft of retail and up to 1.8 million sq ft of offices are approved.', source: 'City of Palm Beach Gardens' },
  { item: 'Avenir Health Park (Jupiter Medical Center)', status: 'Under construction', date: 'Planned', detail: 'A planned 29-bed neighborhood hospital of about 53,000 sq ft, with an adjacent 47,000 sq ft medical office building. Jupiter Medical Center has stated a target opening of early 2028 for both. Two more medical office buildings are planned for later.', source: 'Jupiter Medical Center' },
  { item: 'Avenir Town Center, further phases', status: 'Approved', date: 'Site plan October 9, 2025', detail: 'City approval for additional Town Center development. Ask us what is open or under way today.', source: 'City of Palm Beach Gardens' },
  { item: 'Panther Lifestyle Center, Phase 1', status: 'Approved', date: 'Site plan September 4, 2025', detail: 'Part of Panther National’s club facilities. See that page for the developer’s schedule.', source: 'City of Palm Beach Gardens' },
  { item: 'Community farm and dog park (Parcel H)', status: 'Approved', date: 'June 5, 2025', detail: 'City approval. The CDD says the developer remains obligated to build it; no opening date has been announced.', source: 'City / Avenir CDD' },
  { item: 'Lumiere (Pod 17) and Le Rivage (Pod 19)', status: 'Approved', date: 'June 4, 2026', detail: 'City approval of 144 and 149 lots. Neither is platted or selling yet.', source: 'City of Palm Beach Gardens' },
  { item: 'Hotel, professional and medical office', status: 'Proposed', date: 'Entitled only', detail: 'Allowed by the master plan. No site plan or schedule has been announced.', source: 'City master plan' },
  { item: 'Coconut Boulevard, Northlake and Beeline road work', status: 'Unverified', date: 'No dates published', detail: 'No completion dates have been published. Do not assume any road will be finished by a given year.', source: 'Not published' },
]

// ── Location ─────────────────────────────────────────────────────────────

/** Straight-line miles from the Avenir Clubhouse (county parcel centroid). Not drive times. */
export const DISTANCES: { place: string; miles: number }[] = [
  { place: 'Florida’s Turnpike, Beeline Highway interchange (Exit 107)', miles: 6.8 },
  { place: 'Palm Beach Gardens City Hall', miles: 9.9 },
  { place: 'Palm Beach Gardens Medical Center', miles: 11.1 },
  { place: 'I-95 at PGA Boulevard', miles: 11.5 },
  { place: 'The Gardens Mall', miles: 11.8 },
  { place: 'Alan B. Miller Medical Center', miles: 15.4 },
  { place: 'Jupiter Medical Center', miles: 16.6 },
  { place: 'Juno Beach Pier', miles: 16.7 },
  { place: 'Palm Beach International Airport', miles: 17.1 },
  { place: 'Carlin Park, Jupiter', miles: 19.0 },
]

export const LOCATION_NOTE =
  'Approximate road distances from the Avenir Clubhouse, based on OpenStreetMap routing. Destination points are approximate, so treat each figure as “about.” Everything east or north leaves by Avenir Drive and Northlake Boulevard. Drive times depend on traffic and construction.'

export const SCHOOLS_NOTE =
  'The School District of Palm Beach County publishes its attendance-boundary maps. Its mapping data places the Avenir Clubhouse area, and the Regency, Apex and Panther National areas, in Pierce Hammock Elementary, Osceola Creek Middle and Palm Beach Gardens High. That is a community-level result, not an address check, and boundaries change, so confirm any specific address with the district’s school-assignment lookup or its enrollment office before you rely on it. Somerset Academy Avenir, a charter school at 12950 Avenir Drive, serves the area; charter enrollment is by application, not by address. Talk of additional district schools near Avenir is not confirmed, so do not plan around it.'

// ── Market ───────────────────────────────────────────────────────────────


// ── FAQs ─────────────────────────────────────────────────────────────────

export const FAQS: { q: string; a: string }[] = [
  {
    q: 'Is Avenir gated?',
    a: 'Not as a whole. Avenir Drive and Coconut Boulevard are public roads. Gating is decided neighborhood by neighborhood. Regency at Avenir is described by Toll Brothers as guard-gated, Panther National has staffed South and East gatehouses, and Apex has a staffed 24-hour gatehouse according to GL Homes. Coral Isles, Avondale, Esprit, L’Ambiance and Solana Bay are described as gated by their builders, and DiVosta calls Orchid Isles a gated enclave. Watermark and Windgate are described as gated by brokers, La Terre in builder marketing and by brokers, and Essex by a broker; Longview is described as not gated. Gating is not stated for the rest, so confirm the gate and its rules with the association before you assume.',
  },
  {
    q: 'What neighborhoods are within Avenir?',
    a: `This page covers ${NEIGHBORHOODS.length}: ${NEIGHBORHOODS.map((n) => n.name).join(', ')}. Lumiere and Le Rivage are approved by the City but are not platted. Names the builders use on listings can differ from the City’s pod names, so the directory shows both.`,
  },
  {
    q: 'Which builders are building in Avenir?',
    a: 'Toll Brothers (Regency), GL Homes (Apex), Kolter Homes (Esprit and L’Ambiance), DiVosta and Pulte (Avondale), Akel Homes (Solana Bay) and Kenco Communities (Coral Isles) are the best documented. Marketing materials point to Toll Brothers for Watermark and Windgate, K. Hovnanian for La Terre and WL Homes for Longview, Stone Gate and Lake Ridge, and Orchid Isles has homes announced by both GL Homes and DiVosta. The directory shows the builder for each neighborhood.',
  },
  {
    q: 'How much does it cost to live in Avenir?',
    a: `It depends on the neighborhood. Each lot pays the CDD assessment, shown on the tax bill, plus its own association dues. On the ${CDD_FY} budget, total annual CDD assessments run from about ${usd(cddSpan().min)} in Regency and Apex (50 ft lots) to about ${usd(cddSpan().max)} on the largest Panther National lots, before the early-payment discount. Add property tax, insurance and any club cost. See the cost table on this page.`,
  },
  {
    q: 'What are Avenir’s CDD fees?',
    a: `The district’s ${CDD_FY} budgeted operations and maintenance assessment is ${usd2(CDD_OM)} per unit. Debt service varies by neighborhood and lot size, and the Avenir Clubhouse assessment applies only to the Phase 1 and 2 parcels. The per-neighborhood totals are in the cost table, taken from the district’s final budget.`,
  },
  {
    q: 'Are HOA fees different by neighborhood?',
    a: `Yes. Each neighborhood has its own association. The monthly figures we see range from about ${usd(hoaSpan().min)} to ${usd(hoaSpan().max)}. They are estimates from recent listings and closed sales, not association budgets, and some neighborhoods have no reliable figure yet. Ask for the current budget for the exact home.`,
  },
  {
    q: 'Does Avenir have 55+ communities?',
    a: 'Two are marketed as 55+ communities: Regency at Avenir (Toll Brothers) and Esprit (Kolter Homes). Apex is not one of them: GL Homes calls it a community for all ages. The age rule is a legal restriction, so read the association documents.',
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
    a: `Both master clubhouses are open: the ${BLUE_HERON.name} (the Avenir Clubhouse, opened ${BLUE_HERON.opened}) and the ${GREAT_EGRET.name} (opened ${GREAT_EGRET.opened}). ${ACCESS_SUMMARY}`,
  },
  {
    q: 'What is the status of Avenir Town Center?',
    a: `${TOWN_CENTER_SUMMARY} Publix opened May 21, 2026, and Publix Liquors operates beside it. Jupiter Medical Center has a health park planned on site, with a target opening of early 2028. Hotel and office space are entitled but have no announced schedule.`,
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
  { name: 'Artistry', href: '/communities/artistry', why: 'A gated, single-builder neighborhood of contemporary homes east of the Turnpike, with a clubhouse and no golf membership.' },
  { name: 'PGA National', href: '/communities/pga-national', why: 'Golf-centered, established, with many neighborhoods and club memberships to compare.' },
  { name: 'Mirasol', href: '/communities/mirasol', why: 'Gated golf-club community with a different cost structure from Avenir’s CDD model.' },
  { name: 'Jupiter Country Club', href: '/communities/jupiter-country-club', why: 'Established club community in Jupiter for buyers weighing golf against new construction.' },
  { name: 'Old Palm Golf Club', href: '/communities/old-palm', why: 'Ultra-luxury private club in Palm Beach Gardens, a comparison for Panther National buyers.' },
  { name: 'Palm Beach Gardens', href: '/communities/palm-beach-gardens', why: 'The city guide: neighborhoods, schools and lifestyle around Avenir.' },
  { name: 'Living in Palm Beach Gardens', href: '/blog/what-its-really-like-living-in-palm-beach-gardens-florida', why: 'Our local read on what daily life is like, before you narrow to a neighborhood.' },
  { name: 'Best neighborhoods in Palm Beach Gardens', href: '/blog/best-neighborhoods-in-palm-beach-gardens-florida', why: 'How Avenir fits among the city’s other neighborhoods.' },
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
      { label: 'Avenir: clubhouses', url: AMENITY_URLS.clubhouses, used: 'Blue Heron and Great Egret facility lists. Developer marketing; no access or fee terms' },
      { label: 'Avenir: Great Egret Clubhouse announcement (August 24, 2026)', url: AMENITY_URLS.greatEgretAnnouncement, used: 'Great Egret Clubhouse is open; facilities' },
      { label: 'GL Homes: Great Egret Clubhouse', url: URLS.glClubhouse, used: 'Builder statement of Apex resident access' },
      { label: 'Kolter Homes: Esprit clubhouse groundbreaking', url: URLS.espritClubhouse, used: 'Esprit clubhouse under construction' },
    ],
  },
  {
    group: 'Retail and health',
    items: [
      { label: 'Publix: Palm Beach Gardens store (opened May 21, 2026)', url: URLS.publix, used: 'Publix opening and size' },
      { label: 'Publix: store 1800, Avenir Town Center', url: AMENITY_URLS.publixStore, used: 'Store address, departments, Publix Liquors' },
      { label: 'Avenir: Town Center', url: AMENITY_URLS.townCenter, used: 'Developer tenant list and approved square footage' },
      { label: 'Palm Beach Post: restaurants and shops opening at Avenir (updated November 12, 2026)', url: AMENITY_URLS.tenantReport, used: 'Which Town Center tenants are open. Secondary report' },
      { label: 'Jupiter Medical Center: Avenir Health Park groundbreaking', url: URLS.jupiterMed, used: 'Health Park size and stated opening' },
    ],
  },
  {
    group: 'MLS',
    items: [
      { label: 'Live MLS (IDX) feed through search.doyouneedahome.com', url: 'https://search.doyouneedahome.com', used: 'Homes for sale and recently sold, read live each time a page opens. No listing counts or prices from it are stored on these pages' },
    ],
  },
]

export const NOT_VERIFIED: string[] = [
  'The master association’s legal name and each neighborhood’s dues from association statements. Figures shown are from listings.',
  'Which neighborhoods other than Regency, Panther National and Orchid Isles are gated.',
  'Builders of Longview, Stone Gate and Lake Ridge (reported as WL Homes), Watermark and Windgate (reported as Toll Brothers, 2020), La Terre (reported as Hovnanian), the Panther National pods and the Essex townhomes.',
  'Which Orchid Isles lots belong to GL Homes and which to DiVosta, and whether they share a gate and association.',
  'Zoned schools for any Avenir address.',
  'Per-lot CDD principal outstanding and prepayment amounts.',
  'Insurance costs and which Property Appraiser tax code applies to each lot.',
  'Which Town Center tenants beyond Publix and Publix Liquors are open. Most rest on one news report and change often.',
  'Membership, fee and eligibility terms for the Great Egret Clubhouse, and whether neighborhoods other than Apex, Esprit, L’Ambiance and Orchid Isles have access.',
  'Whether the county’s Avenir West Clubhouse parcel is the Great Egret Clubhouse. GL Homes’ own page uses both names for the same building and the county gives no street address, so we treat them as one.',
  'Completion dates for road work on Coconut Boulevard, Northlake Boulevard and the Beeline Highway.',
  'Drive times. We publish none.',
]

export { COUNTY_DATE }
