// Facts and copy for /communities/artistry. Rendering lives in
// components/ArtistryLanding.tsx; listing scopes in artistryScope.ts. Research
// notes, source dates and open gaps are private: docs/artistry-research-2026-12-11.md.
//
// Rules this file follows (docs/master-planned-community-framework.md and the
// evergreen standard): no market counts or prices, no builder incentives, no
// remaining-inventory claims, financial figures only with a source and a date,
// and anything the sources do not settle is told to the reader as "confirm".

export const SLUG = 'artistry'
export const NAME = 'Artistry'

export const META = {
  title: 'Artistry Palm Beach Gardens Homes for Sale | Floor Plans & HOA',
  description:
    'Artistry in Palm Beach Gardens: gated Kolter Homes community of contemporary single-family homes. Floor plans, clubhouse, HOA notes, live listings and recent sales.',
}

export const QUICK_FACTS: { label: string; value: string }[] = [
  { label: 'Where', value: 'Palm Beach Gardens, ZIP 33418, east of Florida’s Turnpike' },
  { label: 'Builder', value: 'Kolter Homes' },
  { label: 'Homes', value: 'Single-family, 3 to 6 bedrooms, Palm Beach Contemporary design' },
  { label: 'Access', value: 'Gated, with a manned gatehouse' },
  { label: 'Clubhouse', value: 'Lakeside, with pool, fitness center and basketball courts' },
  { label: 'Golf', value: 'No golf membership. Not a golf community' },
]

export const JUMP: [string, string][] = [
  ['#overview', 'Overview'],
  ['#listings', 'Homes for sale'],
  ['#sold', 'Recent sales'],
  ['#homes', 'Floor plans'],
  ['#amenities', 'Clubhouse'],
  ['#location', 'Location'],
  ['#costs', 'Ownership costs'],
  ['#compare', 'Compare'],
  ['#buying', 'Buying'],
  ['#selling', 'Selling'],
  ['#faqs', 'FAQs'],
]

// ── Floor plans ──────────────────────────────────────────────────────────
// Kolter's Culture Collection, as published on the builder's Artistry pages.
// Living area is the builder's air-conditioned figure for the homes it listed.
// Individual homes differ with structural options, so this table is a guide to
// the plans, not the specification of any one address. Stories, ceiling
// heights and window and door specifications are not published for these
// plans, so they are not stated here.

export interface FloorPlan {
  name: string
  living: string
  beds: string
  baths: string
  garage: string
  notes: string
}

export const FLOOR_PLANS: FloorPlan[] = [
  {
    name: 'Michelangelo',
    living: '2,984 sq ft',
    beds: '3',
    baths: '3.5',
    garage: '3-car',
    notes: 'The smallest of the current plans. Offered with a flex room. Builder-listed homes ran about 4,100 sq ft under roof.',
  },
  {
    name: 'Mondrian',
    living: '4,207 sq ft',
    beds: '4',
    baths: '4',
    garage: '3-car',
    notes: 'The only current plan documented at four bedrooms. About 5,350 sq ft under roof.',
  },
  {
    name: 'Vasari',
    living: '4,376 sq ft',
    beds: '5',
    baths: '5.5',
    garage: '3-car',
    notes: 'Five bedrooms and five and a half baths, with about 5,700 sq ft under roof.',
  },
  {
    name: 'Trumbull',
    living: '4,946 to 6,482 sq ft',
    beds: '5',
    baths: '4.5 to 5.5',
    garage: '3-car',
    notes: 'The largest plan. The 4,946 sq ft version adds a den and a private casita. The 6,482 sq ft version was the builder’s designer-decorated model, with a custom pool and summer kitchen.',
  },
  {
    name: 'West',
    living: '5,167 sq ft',
    beds: '5',
    baths: '5.5',
    garage: '3-car',
    notes: 'Five bedrooms with a den. Documented at about 6,690 sq ft under roof.',
  },
]

export const PLANS_NOTE =
  'Earlier phases of Artistry also include smaller homes than the five plans above: MLS records for some resale homes show living areas near 2,200 to 2,400 sq ft. Resale homes can also carry options and later renovations the original plan never had, so the county record and the MLS entry for the address are the working specification.'

export const HOME_NOTES: { title: string; body: string }[] = [
  {
    title: 'Architecture',
    body: 'Kolter markets Artistry’s homes as Palm Beach Contemporary and calls the collection “Culture.” The streets carry the same theme, named for artists: Artisan Circle, Renoir Place, Delacroix Terrace, Faberge Place, Gauguin Terrace and Warhol Terrace. MLS entries describe the architecture more loosely than the builder does, so judge the home by its elevation and floor plan, not by the style field.',
  },
  {
    title: 'One story or two',
    body: 'Both single-story and two-story homes appear in Artistry’s MLS records, and the story count differs by plan and by home. Kolter’s buyer tools include a single-story filter, but the builder does not publish which of the five plans are one story. The MLS entry for each home states the number of floors, so check it before you tour.',
  },
  {
    title: 'Outdoor living and pools',
    body: 'Kolter describes the homesites as spacious, with room for a custom pool, an outdoor kitchen and gardens. Pool, summer kitchen and lanai configurations were options, not standards, and they vary house by house. A pool built after closing sits under the association’s architectural review, so ask for approvals and permits on any home that has one.',
  },
  {
    title: 'Garages',
    body: 'Every plan the builder currently documents lists a three-car garage. Some earlier homes in the MLS show two-car garages. Confirm the garage count and the width of the bays if you plan to park larger vehicles.',
  },
  {
    title: 'Standard and optional features',
    body: 'Kolter’s approach is to let each buyer choose from hundreds of structural and design options, so kitchens, flooring, flex rooms and outdoor spaces differ from one Artistry home to the next. The builder’s published materials do not itemize standard ceiling heights or the window and door package, and this guide does not assume them. Impact-rated windows and doors are common in Florida new construction, but ask for the permit plans or the product approvals for the specific house.',
  },
]

// ── Clubhouse and amenities ──────────────────────────────────────────────

export const AMENITIES: { name: string; detail: string }[] = [
  { name: 'Lakeside clubhouse', detail: 'The residents-only hub of the community, set beside a lake.' },
  { name: 'Resort-style pool', detail: 'A heated pool with poolside sun decks and outdoor covered seating.' },
  { name: 'Fitness center', detail: 'A fitness center with a yoga and aerobics studio.' },
  { name: 'Basketball courts', detail: 'Outdoor courts at the clubhouse.' },
  { name: 'Tot lot', detail: 'A children’s play area.' },
  { name: 'Walkways, trails and greenspaces', detail: 'Scenic walkways and landscaped open space inside the gates.' },
  { name: 'Gatehouse', detail: 'A manned entry gate.' },
  { name: 'Lawn maintenance', detail: 'Kolter describes front and back yard lawn maintenance as part of the community’s fees.' },
]

export const AMENITIES_NOTE =
  'Some listing sites also mention tennis, pickleball and a dog park. Kolter’s own clubhouse pages do not list them, so they are left out here. Ask the association for the current amenity list and rules.'

// ── Location ─────────────────────────────────────────────────────────────
// Distances are the builder's, measured from its sales center at 5513 Renoir
// Place. Actual routes and drive times vary.

export const DISTANCES: { place: string; miles: string }[] = [
  { place: 'Downtown Palm Beach Gardens', miles: '2.9' },
  { place: 'The Gardens Mall', miles: '3.1' },
  { place: 'Whole Foods Market', miles: '2.9' },
  { place: 'Palm Beach Gardens Medical Center', miles: '4.6' },
  { place: 'Jupiter Medical Center', miles: '5.7' },
  { place: 'Juno Beach Park', miles: '5.6' },
  { place: 'John D. MacArthur Beach State Park', miles: '6.3' },
  { place: 'Jupiter Beach', miles: '7.8' },
  { place: 'Palm Beach International Airport', miles: '14.5' },
]

export const LOCATION_PARAS: string[] = [
  'Artistry sits east of Florida’s Turnpike and north of PGA Boulevard in Palm Beach Gardens, in ZIP 33418. The Turnpike and I-95 are both close. Kolter places Alton Town Center just minutes from the community’s gates.',
  'Two things are worth saying plainly. First, Artistry is a gated, car-oriented neighborhood: errands, dining and the beach are short drives, not walks, and this guide does not claim the integrated walkability of Alton itself. Second, it is not a golf community. PGA National and the golf corridor along PGA Boulevard are to the southwest, and the straight-line gap is about three miles.',
]

// ── Ownership costs ──────────────────────────────────────────────────────

export const COSTS: { title: string; body: string }[] = [
  {
    title: 'Homeowners association',
    body: 'Artistry has an HOA, and the dues are the main recurring community cost. NewHomeSource shows the builder’s dues for current Artistry homes at $522 a month as of December 2026. Other listing sites show different amounts, which can reflect different years, so treat that as a reference point and ask the association for the current budget and for what the dues include.',
  },
  {
    title: 'What the dues cover',
    body: 'Kolter describes low fees, no equity membership and front and back yard lawn maintenance, along with the manned gate and the clubhouse. Whether a service such as irrigation, cable or internet is bundled depends on the association’s current contracts, so ask for the budget and the list of vendor agreements.',
  },
  {
    title: 'CDD and special assessments',
    body: 'Kolter’s Artistry materials describe an HOA and do not mention a Community Development District. Any CDD or other non-ad valorem assessment appears in the non-ad valorem section of the property tax bill, so look at the latest bill for the specific address and ask the association whether any special assessment has been voted.',
  },
  {
    title: 'Rules, approvals and rentals',
    body: 'Pet limits, rental terms, parking, exterior colors and pool, fence or landscape changes are set by the association’s declaration and rules, not by this page. Florida’s HOA statute (Chapter 720) entitles a buyer to the governing documents and a short window to cancel after receiving them. Ask for them early, along with any architectural approvals already granted on the home.',
  },
  {
    title: 'Property taxes',
    body: 'Taxes are set by the Palm Beach County Property Appraiser and Tax Collector. A sale resets the assessed value to market, so the previous owner’s bill is not a forecast of yours. Florida homestead benefits apply to a primary residence once you qualify.',
  },
  {
    title: 'Insurance',
    body: 'Wind, flood and homeowners coverage should be quoted before you are past your inspection period. The roof, the window and door protection, the year built and the elevation all move the premium. Ask for the wind mitigation report and the flood zone for the address.',
  },
  {
    title: 'Private pool and landscape',
    body: 'A private pool adds weekly service, equipment replacement, energy and insurance costs that the HOA does not cover. A home with a pool should come with the pool permit, the barrier compliance and the equipment ages.',
  },
]

export const DOCS_TO_REVIEW: string[] = [
  'The declaration of covenants, bylaws and current rules',
  'The association’s annual budget and most recent financial statement',
  'Any special assessments, voted or proposed, and the reserve schedule',
  'The latest property tax bill, including its non-ad valorem section',
  'Architectural approvals and permits for pools, outdoor kitchens or additions',
  'The wind mitigation inspection, roof age and flood zone determination',
]

// ── Comparison with nearby communities ───────────────────────────────────
// Only facts that already stand on this site's own community pages or in the
// builder's Artistry materials.

export interface CompareRow {
  name: string
  href: string
  kind: string
  clubModel: string
  housing: string
}

export const COMPARE: CompareRow[] = [
  {
    name: 'Artistry',
    href: `/communities/${SLUG}`,
    kind: 'Gated residential community',
    clubModel: 'Residents’ clubhouse, no equity membership, no golf',
    housing: 'Contemporary single-family homes by one builder',
  },
  {
    name: 'Alton',
    href: '/communities/alton',
    kind: 'New urbanist village',
    clubModel: 'Community center, pool and trails, with walkable retail nearby',
    housing: 'Single-family homes and townhomes',
  },
  {
    name: 'Avenir',
    href: '/communities/avenir',
    kind: 'Large master-planned community',
    clubModel: 'Several amenity centers; Panther National inside it is a separate golf club',
    housing: 'Eighteen neighborhoods and several builders, from townhomes to estates',
  },
  {
    name: 'Mirasol',
    href: '/communities/mirasol',
    kind: 'Gated country-club community',
    clubModel: 'Club membership comes with ownership, in Golf, Sports or Social categories',
    housing: 'Twenty-three neighborhoods of varied home types',
  },
  {
    name: 'Old Palm Golf Club',
    href: '/communities/old-palm',
    kind: 'Private golf community',
    clubModel: 'Member-owned club; requirements depend on the property',
    housing: 'Golf, Isle, Grand and Custom Estates',
  },
]

export const COMPARE_NOTES: { vs: string; body: string }[] = [
  {
    vs: 'Artistry versus Alton',
    body: 'Alton is designed around walkable streets and nearby retail, with townhomes as well as single-family homes. Artistry is a gated enclave of larger single-family homes on private lots, and its conveniences are a short drive away. Choose Alton if daily walking matters; choose Artistry if gated privacy, a larger lot and a pool of your own matter more. They are close enough that most buyers tour both.',
  },
  {
    vs: 'Artistry versus Avenir',
    body: 'Avenir is a multi-builder master plan with many neighborhoods and several amenity centers, to the southwest of Artistry. Artistry is a single builder’s community, so you can walk the finished streets and landscaping of a home before you buy it. Avenir buyers should read the CDD and HOA structure for the specific neighborhood; Artistry buyers should focus on the HOA.',
  },
  {
    vs: 'Artistry versus the golf clubs',
    body: 'Mirasol and Old Palm Golf Club are club communities where membership is part of the purchase in some form. Artistry has no golf and no equity membership, so you are not buying into a club and there is no initiation fee tied to the home. Residents who want golf can join a nearby club on their own terms.',
  },
]

// ── Buying and selling advice ────────────────────────────────────────────

export const BUYING: { title: string; body: string }[] = [
  {
    title: 'Pick the plan before the street',
    body: 'The five documented plans differ most in bedroom count, the den or flex room and how the main living areas meet the lanai. Decide whether you need a separate guest suite or a casita before you look at lots, because the plan limits the homesites that suit it.',
  },
  {
    title: 'One story versus two',
    body: 'A one-story home keeps everything on a single level and often gives the pool a closer relationship to the living room. A two-story home usually offers more bedrooms at a given lot size. The MLS record states the number of floors for each home.',
  },
  {
    title: 'Lake, interior or corner',
    body: 'If a home faces water, the lot usually carries a premium for the view and for privacy on that side. The builder does not publish which homesites front a lake, so confirm it on the listing. Interior lots are quieter and often more affordable, and corner lots offer a larger yard but more street exposure. Ask which sides of the house face neighbors, the lake or a through street.',
  },
  {
    title: 'Sun and orientation',
    body: 'In Palm Beach Gardens an east-facing yard gets shade by mid-afternoon, and a west-facing lanai and pool get strong late sun. The site’s own sun and shade tool is a good way to check an address.',
  },
  {
    title: 'Pools and outdoor kitchens',
    body: 'Some Artistry homes have a pool from the builder and others added one later, so comparisons are not always like for like. Confirm the permit and approvals, and price the pool as a separate improvement.',
  },
  {
    title: 'Builder specification versus later upgrades',
    body: 'Homes are sold with different option packages, and an owner may have added flooring, cabinetry, lighting or a pool afterward. Ask for the original contract options list if it is available and compare the improvements to the comparable sales, not just the square footage.',
  },
  {
    title: 'Inspections',
    body: 'Beyond a general inspection, order a roof and wind mitigation inspection, a pool inspection where there is one and a check of the irrigation, since lawn care is shared with the association. Newer homes are not exempt from settling and finish issues.',
  },
]

export const SELLING: { title: string; body: string }[] = [
  {
    title: 'Why square footage is not enough',
    body: 'Two Artistry homes with the same living area can sell for very different prices. The floor plan, the homesite premium, a lake or preserve view, the orientation, a private pool and an outdoor kitchen each move the number, and so do finishes, structural options and condition.',
  },
  {
    title: 'Read the competing inventory',
    body: 'Buyers compare your home with the Artistry homes on the market now, not with last year’s sales. A valuation should read the active listings and the closed sales together, and adjust for the differences between them.',
  },
  {
    title: 'Presentation',
    body: 'Professional photography and a clear floor plan matter more at this price level, because buyers shop on a phone before they call. Outdoor space is the strongest image in Florida, so photograph the lanai, pool and landscaping in good light.',
  },
]

// ── FAQs ─────────────────────────────────────────────────────────────────

export const FAQS: { q: string; a: string }[] = [
  {
    q: 'Where is Artistry in Palm Beach Gardens?',
    a: 'Artistry is in ZIP 33418, east of Florida’s Turnpike and north of PGA Boulevard in Palm Beach Gardens. Kolter lists its sales center at 5513 Renoir Place. By the builder’s measurements The Gardens Mall is about 3 miles away and the beaches are about 5 to 6 miles away.',
  },
  {
    q: 'Who built Artistry?',
    a: 'Kolter Homes built Artistry and sold it as Artistry Palm Beach. Kolter’s collection here is called Culture, and the floor plans carry artist names such as Michelangelo, Mondrian, Vasari, Trumbull and West.',
  },
  {
    q: 'Is Artistry a gated community?',
    a: 'Yes. Kolter describes Artistry as gated, with a manned gatehouse.',
  },
  {
    q: 'What architectural style are the homes?',
    a: 'Kolter calls it Palm Beach Contemporary. Expect clean rooflines, large openings to the outdoors and a coastal-contemporary palette. Individual homes vary with the elevation and options the first owner chose.',
  },
  {
    q: 'What floor plans were built in Artistry?',
    a: 'Kolter’s five documented plans are Michelangelo (about 2,984 sq ft, 3 bedrooms), Mondrian (about 4,207 sq ft, 4 bedrooms), Vasari (about 4,376 sq ft, 5 bedrooms), Trumbull (about 4,946 to 6,482 sq ft, 5 bedrooms) and West (about 5,167 sq ft, 5 bedrooms). Earlier phases include some smaller homes as well.',
  },
  {
    q: 'Are single-story homes available in Artistry?',
    a: 'Yes. The MLS records for Artistry include both single-story and two-story homes. Which one a given home is depends on the plan, so read the number of floors on the listing.',
  },
  {
    q: 'What amenities does Artistry offer?',
    a: 'A lakeside clubhouse with a heated resort-style pool, a fitness center with a yoga and aerobics studio, basketball courts and a tot lot, plus walkways, trails and greenspaces inside a manned gate.',
  },
  {
    q: 'Does Artistry have an HOA?',
    a: 'Yes. Kolter describes the clubhouse, manned gate and front and back yard lawn maintenance as part of the community’s low fees. NewHomeSource lists the builder’s dues at $522 a month as of December 2026. Confirm the current amount and what it includes with the association.',
  },
  {
    q: 'Does Artistry have a CDD assessment?',
    a: 'Kolter’s Artistry materials describe an HOA and do not mention a Community Development District. Any CDD or other non-ad valorem charge would appear on the property tax bill, so check it for the address before you commit.',
  },
  {
    q: 'Is golf membership required?',
    a: 'No. Artistry is not a golf community, and Kolter describes it as having no equity membership. If you want golf, PGA National and other clubs are a short drive away.',
  },
  {
    q: 'Are private swimming pools available?',
    a: 'Yes. The homesites are described as large enough for a private pool and outdoor kitchen, and some homes have one, either from the builder or added later. Confirm permits and approvals for any pool on a home you are considering.',
  },
  {
    q: 'Are lakefront homes available in Artistry?',
    a: 'The community has lakes and the clubhouse is lakeside, but the builder does not publish which homesites front the water. The MLS water-view and waterfront fields on each listing show it, and we can filter for it on request.',
  },
  {
    q: 'How does Artistry compare with Alton?',
    a: 'Alton is a walkable village with townhomes and single-family homes. Artistry is a gated single-family enclave with larger lots and a drive to shops. Both are in Palm Beach Gardens, close enough to tour in the same afternoon.',
  },
  {
    q: 'How does Artistry compare with Avenir?',
    a: 'Avenir is a multi-builder master plan with many neighborhoods. Artistry is a single-builder community. Costs differ, so compare the HOA and any CDD for each address.',
  },
  {
    q: 'What should buyers know before purchasing?',
    a: 'Read the association documents, check the tax bill for assessments, get insurance quotes early and confirm the plan, floors, pool permit and orientation of the exact home. Buyers can also compare the builder’s original option package with later improvements.',
  },
  {
    q: 'How can I find out what my Artistry home is worth?',
    a: 'Request an Artistry-specific valuation. We read the active listings and closed sales against your plan, homesite, orientation, pool and finishes, and tell you where the comparables are thin.',
  },
]

// ── Related reading (all pages exist; checked by artistry.test.ts) ───────

export const MORE_READING: { label: string; href: string }[] = [
  { label: 'Alton', href: '/communities/alton' },
  { label: 'Avenir', href: '/communities/avenir' },
  { label: 'PGA National', href: '/communities/pga-national' },
  { label: 'Palm Beach Gardens city guide', href: '/communities/palm-beach-gardens' },
  { label: 'What it is really like living in Palm Beach Gardens', href: '/blog/what-its-really-like-living-in-palm-beach-gardens-florida' },
  { label: 'Best neighborhoods in Palm Beach Gardens', href: '/blog/best-neighborhoods-in-palm-beach-gardens-florida' },
  { label: 'Best places to eat and drink in Palm Beach Gardens', href: '/blog/best-places-to-eat-drink-hang-out-in-palm-beach-gardens-florida' },
  { label: 'Cost of living in Palm Beach Gardens', href: '/blog/cost-of-living-in-palm-beach-gardens-florida' },
  { label: 'Treasure Coast and Palm Beach County relocation guide', href: '/palm-beach-county-treasure-coast-relocation-guide' },
]

// ── Sources ──────────────────────────────────────────────────────────────

export interface Source { label: string; url: string }

export const SOURCES: { group: string; items: Source[] }[] = [
  {
    group: 'Builder',
    items: [
      { label: 'Kolter Homes: Artistry Palm Beach', url: 'https://www.kolterhomes.com/new-homes/artistry-palm-beach' },
      { label: 'Kolter Homes: The Club at Artistry Palm Beach', url: 'https://www.kolterhomes.com/new-homes/artistry-palm-beach/lifestyle/clubhouse-and-lifestyle/' },
      { label: 'Kolter Homes: Artistry area and distances', url: 'https://www.kolterhomes.com/new-homes/artistry-palm-beach/directions/' },
      { label: 'NewHomeSource: Artistry Palm Beach', url: 'https://www.newhomesource.com/community/fl/palm-beach-gardens/artistry-palm-beach-by-kolter-homes/127638' },
    ],
  },
  {
    group: 'County and state',
    items: [
      { label: 'Palm Beach County Property Appraiser', url: 'https://www.pbcgov.org/papa/' },
      { label: 'Palm Beach County Tax Collector: property tax bills', url: 'https://county-taxes.net/palmbeach/' },
      { label: 'Florida Statutes, Chapter 720: Homeowners’ associations', url: 'http://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0700-0799/0720/0720.html' },
    ],
  },
]

export const FAIR_HOUSING_FOOTER =
  'This page is for information only and is not legal, tax, insurance or financial advice. Prices, availability, plans, amenities, rules and fees change. Confirm anything that matters to your decision with the builder, the association and your own advisers before you sign. DO Homes Group is not affiliated with Artistry, Kolter Homes or the Artistry association. DO Homes Group at Premier Brokers International is committed to Equal Housing Opportunity.'
