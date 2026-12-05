// Copy, facts and sources for /communities/bears-club.
//
// RULES FOR THIS FILE (see docs/country-club-page-playbook.md)
//  * Every factual statement traces to an entry in SOURCES.
//  * Where sources disagree, both figures are stated and neither is promoted.
//  * No membership, dues, capital or association amount appears here, and no
//    dollar sign at all: sale statistics are formatted from the generated JSON.
//  * Club terms the public club pages do not state are questions to confirm.
//  * Third-party magazine, directory and listing statements are attributed.
//  * No privacy-invading detail: no owners, no residents, no security layout.
//  * No in-body links to the club's site (the club has its own on-site
//    brokerage). Sources are linked only in the Sources section.
//  * No off-market, exclusivity-of-access or response-time claim.

import mapData from './bearsClubData.generated.json' with { type: 'json' }

/** Dates of the last real review. Change one only when that material was actually re-checked. */
export const REVIEWED = {
  facts: 'December 4, 2026',
  factsIso: '2026-12-04',
}

export const NAME = "The Bear's Club"

export const META = {
  title: "The Bear's Club Jupiter: Homes for Sale & Golf Guide",
  description:
    "The Bear's Club in Jupiter: homes for sale, county-record map, residence types, recent closed sales, golf, membership questions and ownership checks.",
}

// Stock, because no cleared photograph of the club is on file. It is a different
// golf course, so every use says so. See public/images/bears-club/SOURCES.md.
export const PHOTOS = {
  hero: {
    src: '/images/bears-club/golf-oaks-sunset-stock.jpg',
    width: 1600,
    height: 1000,
    alt: 'Stock photo of oak trees and a palm casting long shadows across a golf fairway at sunset',
    caption: 'Stock photo of a golf course in Florida, not The Bear’s Club.',
    credit: 'Photo: Tom Schaeffer / Unsplash',
    creditUrl: 'https://unsplash.com/photos/a-golf-course-with-a-green-and-trees-ejl5WTeFT4M',
  },
}

export const OG_IMAGE = { url: '/images/bears-club/golf-oaks-sunset-stock-og.jpg', width: 1200, height: 630, alt: 'Stock photo of a golf course at sunset, not The Bear’s Club' }

export const MAP = {
  src: '/images/bears-club/bears-club-map.svg',
  width: 1000,
  height: 1529,
}

export interface Fact {
  label: string
  value: string
  source: string
}

const { counts } = mapData

export const QUICK_FACTS: Fact[] = [
  { label: 'Location', value: 'Town of Jupiter, on the north side of Donald Ross Road. Clubhouse address: 250 Bear’s Club Drive, 33477', source: 'Club; county parcel records' },
  { label: 'Founded', value: '1999, by Jack and Barbara Nicklaus', source: 'Club (About page)' },
  { label: 'Golf designer', value: 'Jack Nicklaus', source: 'Club; Nicklaus Design' },
  { label: 'Golf', value: 'An 18-hole championship course and a nine-hole par-3 course', source: 'Club (Golf page); Nicklaus Design' },
  { label: 'Club structure', value: 'Private, non-equity golf club', source: 'Club (About page)' },
  { label: 'Residences', value: `Custom estate houses, golf villas and club cottages. County records show ${counts.houses} houses, ${counts.vacantLots} vacant house lots, ${counts.golfVillas} golf villa units and ${counts.cottages} cottage units`, source: 'County parcel records' },
  { label: 'Club acreage', value: 'The club says 370 acres on one page and 369 on another', source: 'Club' },
  { label: 'Development acreage', value: 'The Town of Jupiter’s planned development is about 400.9 acres, including 116 acres of preserve. It is not the same measure as club acreage', source: 'Town of Jupiter, June 2023' },
]

// ── The Nicklaus story ───────────────────────────────────────────────────

export const LEGACY: string[] = [
  'Jack and Barbara Nicklaus founded The Bear’s Club in 1999. The club says it was formed by 35 Founding Partners, among them Jack Nicklaus, who is Chairman of the Board. The name comes from the nickname that has followed him through his career: the Golden Bear.',
  'The idea shows in how the place is laid out. Golf is the center of it. The course is set into sandy, wooded ground about a mile from the Atlantic, and the club describes a Lowcountry character built from old oaks, pines, cypress and wetlands rather than a landscape imposed on the land.',
  'The bunkering is the signature. The club says Nicklaus drew on Royal Melbourne, which he visited in 1998 as a Presidents Cup captain, for its 354 bunkers. The greens are medium to large with real movement, and the home hole finishes in the elbow of a lake below a stone, Tuscan-style clubhouse.',
]

export const DIFFERENCE =
  'Compared with the larger residential country clubs nearby, The Bear’s Club is built at a smaller scale: dozens of houses rather than hundreds, one championship course with a short course beside it, and a club the public pages present around golf. If you want several courses, a marina or a long racquet program, compare the other clubs below before you decide.'

// ── Golf ─────────────────────────────────────────────────────────────────

export const GOLF_TABLE: { row: string; value: string; source: string }[] = [
  { row: 'Championship course', value: '18 holes, designed by Jack Nicklaus', source: 'Club; Nicklaus Design' },
  { row: 'Yardage', value: '7,164 yards on the club’s golf page. LINKS Magazine reports 7,328 yards after the 2023 work', source: 'Club; LINKS Magazine' },
  { row: 'Par', value: '72', source: 'GolfPass directory' },
  { row: 'Opening', value: 'Directories and magazines say 1999; Nicklaus Design’s course page says 2000', source: 'GolfPass; LINKS; Nicklaus Design' },
  { row: 'Bunkers', value: '354 by the club’s count; LINKS puts it at nearly 340 after renovation', source: 'Club; LINKS Magazine' },
  { row: 'Rating and slope', value: 'Published directory figures disagree, so we print none. Ask the golf shop for the current card', source: 'Not verified' },
  { row: 'Par-3 course', value: 'Nine holes by Nicklaus Design, dated 2003. A directory lists par 27 and 2,005 yards', source: 'Nicklaus Design; GolfPass' },
]

export const GOLF_NOTES: { title: string; body: string }[] = [
  {
    title: 'The 2023 renovation',
    body: 'LINKS Magazine reports that a renovation finished in late 2023 touched all 18 holes while keeping the routing: greens reshaped, many more and shallower bunkers, and wetlands and brush opened up. We have not seen a club or Nicklaus Design statement of the scope, so ask what was changed and when.',
  },
  {
    title: 'The par-3 course',
    body: 'A nine-hole short course was approved by the town with the 2002 addition to the community. Nicklaus Design says it was not intended as a tournament course. It is where a short session, a family round or wedge practice fits.',
  },
  {
    title: 'Practice and instruction',
    body: 'The club has practice facilities, and LINKS describes a range more than 400 yards long. Ask the golf staff about current instruction, fitting and short-game areas rather than relying on an older description.',
  },
  {
    title: 'Playing privileges',
    body: 'Tee-time rules, guest play, caddie practice and seasonal restrictions are club policy. None is stated on the public pages we read, so we do not state any.',
  },
]

// ── Membership and ownership ──────────────────────────────────────────────

export const OWNERSHIP_VS_MEMBERSHIP: { title: string; body: string }[] = [
  {
    title: 'Buying a home',
    body: 'A real estate purchase from a seller or builder. It brings a deed, property taxes, insurance and the property association for that address. It is not, by itself, a club membership.',
  },
  {
    title: 'Joining the club',
    body: 'A separate relationship with a private club the club describes as non-equity: you are not buying an ownership share in it. Admission, categories, charges and timing are the club’s decision.',
  },
]

export const MEMBERSHIP_KNOWN: string[] = [
  'The club is private and describes itself as non-equity.',
  'The property side is handled separately, by The Bear’s Club Property Owners’ Association and, for the golf villas, a condominium association. Both are registered with the State of Florida.',
  'Membership is required for homeowners (confirmed by John Oliver, December 4, 2026). MLS entries for homes here generally mark it as not required; those fields are typed in by listing agents, so do not rely on them.',
]

export const MEMBERSHIP_QUESTIONS: string[] = [
  'What membership categories exist today, and which is available now?',
  'Is membership by invitation or by application, and is a member sponsor needed?',
  'Is there a wait list, and does owning a home change your place in it?',
  'Does owning a particular home carry any right to apply, or any priority?',
  'Which membership category satisfies the requirement for owners, and are any residences treated differently?',
  'What happens to a seller’s membership at closing? Can any of it pass to a buyer?',
  'What are the current initiation, dues, minimums and other charges, and what can change them?',
  'What are the rules for family, guests and guest accommodations?',
  'If you are not admitted, what happens to your purchase contract?',
]

export const MEMBERSHIP_NOTE =
  'We are real estate agents. We are not the club, we cannot grant or promise membership, and we have no say in who is admitted. What we can do is help you put the right questions to club management early, and write the purchase so the answers arrive before your deadlines.'

// ── Clubhouse and amenities ──────────────────────────────────────────────

export const AMENITIES: { title: string; body: string }[] = [
  {
    title: 'Clubhouse',
    body: 'A stone, Tuscan-style building above the closing hole. A 2023 town filing and the builder both put it at roughly 40,000 square feet (a magazine gives a larger figure); the builder dates completion to January 2002.',
  },
  {
    title: 'Dining and club life',
    body: 'The clubhouse is the social center, and the town filing counts 222 seats. Menus, hours, seasonal schedules and events are for members and are best asked of the club.',
  },
  {
    title: 'Four guest suites',
    body: 'The club says the clubhouse holds four suites for members and guests.',
  },
  {
    title: 'Member-owned cottages',
    body: 'The club also says three member-owned cottages stand beside the clubhouse, with one available for short stays when we read the page. Ask how that differs from buying a cottage unit.',
  },
  {
    title: 'Golf practice',
    body: 'Practice facilities and the nine-hole par-3 course.',
  },
  {
    title: 'Fitness: new building approved',
    body: 'In June 2023 the Town Council approved a freestanding fitness center of 8,515 square feet, with the existing fitness space in the clubhouse to be converted. The county’s 2026 aerial shows construction. Ask whether it has opened.',
  },
]

export const AMENITIES_NOTE =
  'You may see tennis, pools or a spa mentioned on listing sites. We could not verify them from a club or town source, so they are not listed here.'

// ── Residential collections ──────────────────────────────────────────────

export interface Collection {
  key: 'estates' | 'golfVillas' | 'cottages' | 'residences' | 'vintage'
  name: string
  count: string
  where: string
  known: string
  check: string
}

export const COLLECTIONS: Collection[] = [
  {
    key: 'estates',
    name: 'Custom estate residences',
    count: `${counts.houses} houses and ${counts.vacantLots} vacant house lots on county records`,
    where: 'Bear’s Club Drive and West Bear’s Club Drive',
    known: `Individually designed single-family houses. On the original plat the county lots run from ${mapData.lots.original.min.toFixed(2)} to ${mapData.lots.original.max.toFixed(2)} acres, with a median of ${mapData.lots.original.median.toFixed(2)}. Architecture, size, age and outdoor living differ house by house, and so does the view: golf, preserve, water or garden.`,
    check: 'What the lot faces and which hole, pool and loggia orientation, build and renovation dates, roof and opening protection, and what the design rules would let you change.',
  },
  {
    key: 'golfVillas',
    name: 'Golf villas',
    count: `${counts.golfVillas} units on county records`,
    where: 'Via Del Orso',
    known: 'Condominium ownership in attached or villa-style homes, with a condominium association of their own. A 2026 listing says seven villas were added in 2016 to complete the enclave. MLS entries since 2024 show roughly 4,150 to 4,780 square feet of living area; plans and updates vary between older and newer units.',
    check: 'The condominium budget, reserves, what the association maintains and insures, any assessment, leasing and pet rules, and the milestone and reserve study status where the law calls for them.',
  },
  {
    key: 'cottages',
    name: 'Club cottages',
    count: `${counts.cottages} units on county records`,
    where: 'Villa Drive',
    known: 'Privately owned condominium units, recorded as The Bear’s Club Villas Condominium and approved by the town in 2001. The town’s file describes a design meant to read like an Italian village, at about 2,600 square feet each, while recent MLS entries show roughly 3,200 to 3,280 square feet of living area. Listings call them club cottages.',
    check: 'Whether the unit is the cottage you think it is: these differ from the clubhouse guest suites and from the cottages the club describes as member-owned. Ask for the declaration and any rental or use program.',
  },
  {
    key: 'residences',
    name: 'The Residences (new construction)',
    count: 'Six condominium residences, under construction',
    where: 'Beside the clubhouse, along the ninth hole',
    known: 'In June 2023 the Town Council approved three two-story duplex buildings holding six units of four to five bedrooms. A listing read December 4, 2026 names Peacock + Lewis as architect and Affinity Construction Group as builder, with completion scheduled for early March 2027.',
    check: 'Contract terms, deposit protection, completion remedies, what is included, the condominium documents and estimated budget, and club terms for a buyer of a new unit.',
  },
  {
    key: 'vintage',
    name: '“Vintage” estate homes',
    count: 'A name used by brokerages; no public record we found uses it',
    where: 'Often mentioned alongside West Bear’s Club Drive',
    known: `Some brokerage sites describe 13 or 14 “vintage estates”. County records show ${mapData.lots.addition.count} houses on West Bear’s Club Drive, in the 2002 addition, on smaller lots (median ${mapData.lots.addition.median.toFixed(2)} acre). The similar count does not prove they are the same group, and we do not treat it as a legal classification.`,
    check: 'Ask a seller who uses the term to say what it means for that address: plat, association, design rules and any club or maintenance difference.',
  },
]

// ── Street guide ─────────────────────────────────────────────────────────

export const STREET_NOTES: Record<string, { homes: string; notes: string }> = {
  'Bear’s Club Drive': {
    homes: 'Custom estate houses, with the clubhouse at number 250',
    notes: 'The main loop and the largest group of lots. Outlooks differ widely along it: golf, preserve, water and garden settings all occur. New and rebuilt houses sit among earlier ones.',
  },
  'West Bear’s Club Drive': {
    homes: 'Custom houses on the 2002 addition',
    notes: 'Smaller, more uniform lots than the original plat. Useful if you want a house with less ground to look after.',
  },
  'Via Del Orso': {
    homes: 'Golf villas (condominium)',
    notes: 'The villa enclave. Compare unit age and plan, exposure, parking and what the condominium covers.',
  },
  'Villa Drive': {
    homes: 'Club cottages (condominium)',
    notes: 'A small group near the clubhouse. Check the walk, activity around the club at busy times, and the declaration.',
  },
}

export const STREET_CAUTION =
  'We do not rank streets. Frontage changes from lot to lot, so judge the address: stand on the terrace, look for golf play and neighboring construction, and read the survey.'

// ── Map ──────────────────────────────────────────────────────────────────

export const MAP_SUMMARY: string[] = [
  'The community lies in the Town of Jupiter on the north side of Donald Ross Road.',
  'Bear’s Club Drive carries most of the estate lots. West Bear’s Club Drive holds the smaller lots of the 2002 addition.',
  'The golf villas are on Via Del Orso and the cottage units on Villa Drive, both near the clubhouse.',
  'The clubhouse, practice range and par-3 course sit together; the championship course winds between the house lots, lakes and preserve.',
  'Admirals Cove is to the north, Trump National Jupiter to the west and Frenchman’s Creek to the south across Donald Ross Road.',
  'Gates, security features, owners and individual homes are deliberately not identified.',
]

/** The numbered places on the map, repeated as text for small screens. Order matches scripts/build-bears-club-data.mjs. */
export const MAP_PINS = ['Clubhouse', 'Golf practice range', 'Nine-hole par-3 course', 'Golf villas, Via Del Orso', 'Cottage units, Villa Drive', 'The Residences (six new units)']

// ── Market ───────────────────────────────────────────────────────────────

export const MARKET_NOTES: { title: string; body: string }[] = [
  { title: 'Estates and villas are separate markets', body: 'A custom house on more than an acre and a condominium villa do not price off each other. We keep them apart and never blend them into one “Bear’s Club median”.' },
  { title: 'Small samples', body: 'A handful of sales a year means one unusual property can move a median. Where fewer than five sales exist we give only the range.' },
  { title: 'New construction and resale', body: 'Listings read December 4, 2026 included new and pre-construction homes, among them an estate with completion described for the fall of 2027. Compare an unbuilt home with a finished one on contract terms, timing and what is included, not just price per foot.' },
  { title: 'What is left out', body: 'Asking prices are not used as evidence of value. Days on market is not shown because the feed we use does not give it reliably. County records show some sales that never appear in the MLS, and those are not in the figures.' },
  { title: 'Jupiter is not The Bear’s Club', body: 'Town-wide and county-wide statistics describe a very different mix of homes. Do not apply them to a property here.' },
]

// ── Due diligence ────────────────────────────────────────────────────────

export const DUE_DILIGENCE: { item: string; look: string }[] = [
  { item: 'Club eligibility', look: 'Written answers on admission, category, timing and charges before your inspection period ends.' },
  { item: 'Association documents', look: 'Declaration, bylaws, rules, budget, estoppel certificate, any capital charge and any pending assessment or litigation.' },
  { item: 'Architectural review', look: 'What needs approval, the review calendar, setbacks, height limits, landscaping standards and construction hours.' },
  { item: 'Renovation or rebuild', look: 'Town permits, open permits, whether a teardown or addition is allowed, and what the 50% rule means for a flood-zone structure.' },
  { item: 'Condominium duties', look: 'For villas, cottages and the new residences: reserves, structural inspections, master insurance and your own interior policy.' },
  { item: 'Insurance and wind', look: 'A wind mitigation report, roof age and covering, impact openings, replacement-cost estimate and quotes before you commit.' },
  { item: 'Flood and drainage', look: 'The FEMA zone and elevation certificate for the address, lake edge and drainage easements, and any past water intrusion.' },
  { item: 'Mechanical systems', look: 'Air conditioning, pool equipment, generator and fuel supply, electrical service, water treatment and smart-home controls, with service records.' },
  { item: 'Grounds and pool', look: 'What the association maintains, what you contract for, and irrigation source and restrictions.' },
  { item: 'Property taxes', look: 'The tax bill resets after a sale. Estimate from your price, not the seller’s bill, and check homestead and portability if it applies.' },
  { item: 'Seasonal ownership', look: 'Who checks the house, humidity control, storm preparation, monitoring and vendor access while you are away.' },
]

// ── Location ─────────────────────────────────────────────────────────────

/** Road distance and routing-engine time from the clubhouse area, without traffic. Checked December 4, 2026. */
export const NEARBY: { place: string; miles: string; minutes: string; note: string }[] = [
  { place: 'Juno Beach Pier', miles: '3.7', minutes: '11', note: 'East on Donald Ross Road to the ocean' },
  { place: 'Carlin Park, Jupiter beach', miles: '5.5', minutes: '13', note: 'Public beach park' },
  { place: 'Alton Town Center', miles: '2.7', minutes: '9', note: 'Shopping and services, west on Donald Ross Road' },
  { place: 'Abacoa Town Center', miles: '2.9', minutes: '9', note: 'Dining, events and the ballpark area' },
  { place: 'Jupiter Medical Center', miles: '3.7', minutes: '10', note: '1210 South Old Dixie Highway' },
  { place: 'Downtown Palm Beach Gardens', miles: '3.9', minutes: '10', note: 'Dining and entertainment near PGA Boulevard' },
  { place: 'The Gardens Mall', miles: '4.5', minutes: '13', note: 'Regional shopping' },
  { place: 'President Donald J. Trump International Airport (DJT)', miles: '16', minutes: '27', note: 'The commercial airport in West Palm Beach, renamed in July 2026' },
  { place: 'North Palm Beach County General Aviation Airport (F45)', miles: '16', minutes: '36', note: 'County airfield for private flying' },
]

export const AREA_NOTE =
  'Three different kinds of address sit within a few miles. Coastal Jupiter and Juno Beach put you by the water, often without a club gate. The Palm Beach Gardens and east Jupiter clubs, this one included, trade the oceanfront for golf and grounds a short drive inland. West of Florida’s Turnpike you generally get more land and newer development, with longer drives to the beach.'

// ── Comparison ───────────────────────────────────────────────────────────

export interface Club {
  name: string
  /** Our page for it, where we have one. */
  href?: string
  where: string
  golf: string
  homes: string
  membership: string
  water: string
  consider: string
}

export const COMPARE: Club[] = [
  {
    name: 'The Bear’s Club',
    where: 'Jupiter, Donald Ross Road',
    golf: 'Jack Nicklaus: 18 holes and a nine-hole par-3',
    homes: 'Custom estates, golf villas, cottages; small scale',
    membership: 'Required for homeowners; private, non-equity. Confirm current terms',
    water: 'Lakes and preserve; no marina',
    consider: 'you want golf first, at a small scale, with custom homes',
  },
  {
    name: 'Admirals Cove',
    href: '/communities/admirals-cove',
    where: 'Jupiter, to the north',
    golf: '45 holes, including work by Robert von Hagge',
    homes: '893 homes by the property owners’ count, houses to condos',
    membership: 'Member-owned equity club. Confirm what applies to the address',
    water: 'Marina, canals and Intracoastal access',
    consider: 'a boat behind the house or several courses matter',
  },
  {
    name: 'Panther National',
    href: '/communities/panther-national',
    where: 'Palm Beach Gardens, in Avenir, farther west',
    golf: 'Jack Nicklaus and Justin Thomas: 18 holes and a par-3',
    homes: 'New and recent contemporary homes and homesites',
    membership: 'Required; subject to approval and fees',
    water: 'Lakes and preserve edge',
    consider: 'you want new construction or to build',
  },
  {
    name: 'The Loxahatchee Club',
    href: '/communities/loxahatchee-club',
    where: 'Jupiter, inland',
    golf: 'Jack Nicklaus Signature course',
    homes: '285 homes on 340 acres, by the club’s count',
    membership: 'Required for homeowners',
    water: 'Lakes; no marina',
    consider: 'you want an established, walking-minded golf club with houses around it',
  },
  {
    name: 'Trump National Jupiter',
    href: '/communities/trump-national-jupiter',
    where: 'Jupiter, just west',
    golf: 'Jack Nicklaus Signature, 18 holes',
    homes: 'Estate and courtyard homes and golf residences',
    membership: 'Full Golf, Social & Spa, Junior and Corporate tiers on the club’s site. Confirm any owner rule',
    water: 'Club pool and spa; no marina',
    consider: 'you want resort-style amenities with Nicklaus golf',
  },
  {
    name: 'Old Palm Golf Club',
    where: 'Palm Beach Gardens, farther west',
    golf: 'Raymond Floyd: 18 holes, a bye hole and practice holes',
    homes: 'Custom estate homes; published counts differ',
    membership: 'Described as an equity club. Confirm current terms',
    water: 'Lakes; no marina',
    consider: 'practice-focused golf and newer estates appeal',
  },
  {
    name: 'Mirasol',
    href: '/communities/mirasol',
    where: 'Palm Beach Gardens, inland',
    golf: 'Tom Fazio and Arthur Hills: two 18-hole courses',
    homes: 'Villas to estate homes across many neighborhoods',
    membership: 'Mandatory; the category goes with the home',
    water: 'Lakes; broad racquet, fitness and pool program',
    consider: 'you want a wider range of homes and a full country club',
  },
  {
    name: 'Jupiter Country Club',
    href: '/communities/jupiter-country-club',
    where: 'Jupiter, west',
    golf: '18 holes, par 72, run by Invited; redesign under way',
    homes: 'Single-family homes and condominiums',
    membership: 'Required with ownership; confirm the type for the address',
    water: 'Pools and racquets; no marina',
    consider: 'you want a Jupiter club with a lower entry point and an operator',
  },
  {
    name: 'Frenchman’s Creek',
    href: '/communities/frenchmans-creek',
    where: 'Palm Beach Gardens, across Donald Ross Road',
    golf: 'Two 18-hole courses, including work by Jim Fazio',
    homes: 'Townhomes to custom estates, about 600 planned sites',
    membership: 'Mandatory for residents; member-owned',
    water: 'Some canal homes (fixed bridge on most routes) and an oceanfront Beach Club',
    consider: 'you want a beach club and a large resident club life',
  },
]

// ── FAQs ─────────────────────────────────────────────────────────────────

export const FAQS: { q: string; a: string }[] = [
  { q: 'Who founded The Bear’s Club?', a: 'Jack and Barbara Nicklaus founded it in 1999. The club says it was formed by 35 Founding Partners, including Jack Nicklaus, who is Chairman of the Board.' },
  { q: 'Who designed the golf course?', a: 'Jack Nicklaus designed the 18-hole championship course. Nicklaus Design also credits the nine-hole par-3 course.' },
  { q: 'Is The Bear’s Club an equity club?', a: 'No. The club describes itself as a private, non-equity golf club.' },
  { q: 'Is membership by invitation only?', a: 'The club’s public pages that we read do not set out an invitation or sponsorship rule. Ask club management how a new member is admitted today.' },
  { q: 'Does buying a home guarantee golf membership?', a: 'Do not assume it does. Buying property and joining the club are separate matters, and nothing we read says a home carries admission. Get the answer in writing from the club before your deadlines pass.' },
  { q: 'Is club membership mandatory for homeowners?', a: 'Yes. Membership is required for homeowners, as John Oliver confirmed on December 4, 2026. We have not found a public club statement of the categories or any exceptions, and MLS entries generally mark it as not required. Get the requirement for the exact property in writing before you sign.' },
  { q: 'How much does a Bear’s Club membership cost?', a: 'The club does not publish its charges on the pages we read, and we do not repeat figures from other websites. Use “Request Current Membership Information” and we will help you ask club management.' },
  { q: 'Is there a waiting list?', a: 'No current wait list or availability statement is published. Only club management can tell you what is open now.' },
  { q: 'How many homes are in The Bear’s Club?', a: `County parcel records on ${REVIEWED.facts} show ${counts.houses} houses, ${counts.vacantLots} vacant house lots, ${counts.golfVillas} golf villa units and ${counts.cottages} cottage units, with six new condominium residences under construction. Older plans and websites give other totals.` },
  { q: 'What types of homes can I buy?', a: 'Custom estate houses, golf villas on Via Del Orso, cottage units on Villa Drive, the new condominium residences by the clubhouse, and the occasional vacant lot. What is for sale changes; see the live listings.' },
  { q: 'How large are the estate lots?', a: `On county records the original plat’s house lots run from ${mapData.lots.original.min.toFixed(2)} to ${mapData.lots.original.max.toFixed(2)} acres, median ${mapData.lots.original.median.toFixed(2)}. Lots on West Bear’s Club Drive have a median of ${mapData.lots.addition.median.toFixed(2)} acre.` },
  { q: 'Is there a par-3 course?', a: 'Yes, a nine-hole par-3 course in addition to the championship course.' },
  { q: 'Are there guest accommodations?', a: 'The club says the clubhouse has four suites for members and guests, and describes three member-owned cottages beside it. Eligibility and booking rules are the club’s.' },
  { q: 'How far is the beach?', a: 'The club describes the course as a mile from the Atlantic. By road, the Juno Beach Pier is about 3.7 miles, roughly 11 minutes without traffic.' },
  { q: 'What are the HOA fees?', a: 'They depend on the property type and year. Estates fall under the property owners’ association; villas and cottages also have condominium costs. Ask for the current budget and estoppel certificate for the address.' },
  { q: 'Can I renovate or rebuild a home?', a: 'Often, but not automatically. Expect association architectural review and Town of Jupiter permits, and check flood-zone rules for substantial improvement. Confirm before you buy with a plan in mind.' },
  { q: 'How does The Bear’s Club compare with Admirals Cove?', a: 'The Bear’s Club is a smaller, golf-centered community with no marina. Admirals Cove is much larger, member-owned, with 45 holes and a marina with canal homes. Boating usually settles the choice.' },
  { q: 'How does it compare with Panther National?', a: 'Both have Nicklaus golf and require membership. The Bear’s Club is an established community near Donald Ross Road and the coast; Panther National is a newer development farther west where many buyers are building or buying new.' },
  { q: 'How do I arrange a private consultation?', a: 'Use the form on this page or call us. Tell us what you are weighing: a home, a membership question, a comparison or a valuation. Showings are arranged in advance.' },
]

// ── Sources ──────────────────────────────────────────────────────────────

const CLUB = 'https://www.thebearsclub.com'

export const URLS = {
  clubHome: CLUB,
  clubAbout: `${CLUB}/about-us`,
  clubGolf: `${CLUB}/golf`,
  clubMembership: `${CLUB}/membership-inquiry`,
  nicklaus: 'https://nicklausdesign.com/course/bearsclub/',
  nicklausPar3: 'https://nicklausdesign.com/course/bearsclubpar3/',
  links: 'https://linksmagazine.com/jack-nicklaus-and-the-bears-club/',
  weitz: 'https://www.weitz.com/projects/bears-club-clubhouse-golf-course/',
  golfpass: 'https://www.golfpass.com/',
  townStaff: 'https://jupiter.fl.us/DocumentCenter/View/32668/09',
  townMinutes: 'https://jupiter.fl.us/DocumentCenter/View/32943/02',
  airport: 'https://flydjt.org/articles/post/president-donald-j-trump-international-airport-name-change-takes-effect/',
  sunbiz: 'https://search.sunbiz.org/',
  papa: 'https://www.pbcpao.gov/',
  fema: 'https://msc.fema.gov/portal/search',
  osm: 'https://www.openstreetmap.org/copyright',
  oldPalm: 'https://en.wikipedia.org/wiki/Old_Palm_Golf_Club',
  trumpJupiter: 'https://www.trumpnationaljupiter.com/membership',
  frenchmans: 'https://www.frenchmanscreek.com/membership',
}

export const SOURCES: { group: string; items: { label: string; url: string; used: string }[] }[] = [
  {
    group: 'The club and the architect',
    items: [
      { label: 'The Bear’s Club: home, About and Golf pages (read December 4, 2026)', url: URLS.clubAbout, used: 'Founding, Founding Partners, non-equity structure, acreage, course description, yardage, bunkers, par-3, guest suites, cottages' },
      { label: 'The Bear’s Club: membership inquiry page', url: URLS.clubMembership, used: 'The public page states no categories, fees or admission rules' },
      { label: 'Nicklaus Design: The Bear’s Club course page', url: URLS.nicklaus, used: 'Designer and the 2000 opening date it gives' },
      { label: 'Nicklaus Design: The Bear’s Club par-3 course', url: URLS.nicklausPar3, used: 'The nine-hole course and its 2003 date' },
    ],
  },
  {
    group: 'Our own confirmation',
    items: [
      { label: 'John Oliver, REALTOR®: experience with the club (December 4, 2026)', url: '/team', used: 'Membership is required for homeowners' },
    ],
  },
  {
    group: 'Government records',
    items: [
      { label: 'Town of Jupiter: staff report on the 2023 Bear’s Club applications', url: URLS.townStaff, used: 'Planned development acreage and preserve, unit history, cottage approval, clubhouse size and seats' },
      { label: 'Town of Jupiter: Council minutes, June 20, 2023', url: URLS.townMinutes, used: 'Approval of the six new residences and the fitness center' },
      { label: 'Palm Beach County GIS: parcel layer', url: mapData.sources.parcels, used: 'House, lot and unit counts, lot sizes, streets and the map' },
      { label: 'Palm Beach County GIS: water bodies', url: mapData.sources.water, used: 'Lakes on the map' },
      { label: 'Palm Beach County GIS: road centerlines', url: mapData.sources.centerline, used: 'Roads on the map' },
      { label: 'Palm Beach County Property Appraiser', url: URLS.papa, used: 'Recorded sale prices checked against MLS entries' },
      { label: 'Florida Division of Corporations (Sunbiz)', url: URLS.sunbiz, used: 'Association names' },
      { label: 'Palm Beach airports: DJT name change', url: URLS.airport, used: 'Current commercial airport name' },
      { label: 'FEMA Flood Map Service Center', url: URLS.fema, used: 'Address-level flood zone lookup' },
    ],
  },
  {
    group: 'Magazines, builder and directories (secondary)',
    items: [
      { label: 'LINKS Magazine: Jack Nicklaus and The Bear’s Club', url: URLS.links, used: 'The 2023 renovation report, practice range, alternate yardage and bunker count' },
      { label: 'Weitz: clubhouse and golf course project', url: URLS.weitz, used: 'Clubhouse size and completion date' },
      { label: 'GolfPass course listings', url: URLS.golfpass, used: 'Par, opening year and par-3 length' },
      { label: 'Wikipedia: Old Palm Golf Club', url: URLS.oldPalm, used: 'Old Palm comparison row' },
      { label: 'Trump National Golf Club Jupiter: membership page', url: URLS.trumpJupiter, used: 'Membership tiers in the comparison' },
      { label: 'Frenchman’s Creek Beach & Country Club: membership', url: URLS.frenchmans, used: 'Frenchman’s Creek comparison row; other clubs we have pages for are summarized from the sources on those pages' },
      { label: 'OpenStreetMap and its routing service', url: URLS.osm, used: 'Approximate road distances and times' },
    ],
  },
]

export const NOT_VERIFIED: string[] = [
  'Membership categories, availability, wait list, invitation or sponsorship rules, exceptions to the owner requirement, transfer rules, initiation, dues and guest privileges.',
  'A current club document stating that owners must join. We rely on our own confirmation.',
  'Current course rating and slope, tee yardages and the club’s own account of the 2023 renovation.',
  'Whether the approved fitness center has opened, and any tennis, pool or spa facility.',
  'Property association and condominium fees, capital charges and pending assessments.',
  'What “vintage estate” means as a classification.',
  'Which cottage units the club’s member-owned cottage statement refers to.',
]
