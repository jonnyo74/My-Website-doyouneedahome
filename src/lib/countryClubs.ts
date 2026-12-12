// Copy, facts and sources for /palm-beach-county-country-clubs, the page that
// compares the club communities this site has a page for.
//
// RULES FOR THIS FILE (see docs/country-club-page-playbook.md)
//  * Every club fact traces to a source in that club's `sources` list. Club,
//    association, developer, court and Town documents only. Brokerage pages,
//    ours included, are not evidence.
//  * The required-membership line for Admirals Cove, Jupiter Country Club, The
//    Bear's Club, Ibis, Boca West and Panther National rests on John Oliver
//    (December 4, 2026), and the copy says so.
//  * The Loxahatchee Club: membership is stated as required for homeowners (John's
//    ruling, December 4, 2026, backed by an undated LINKS Magazine feature). Never
//    claim that a member recommendation is needed; sponsorship stays a question.
//  * The membership group says only what a source or John has confirmed. Anything
//    neither settles goes in 'ask', never in 'required' or 'optional'.
//  * No fee, dues, assessment or price figure. No sale counts or medians.
//  * Describe homes and amenities, never who ought to live there.
//  * Admirals Cove, BallenIsles and Mirasol facts follow their own pages
//    (lib/admiralsCove, lib/ballenIsles, lib/mirasol). When one of those is
//    re-reviewed, bring this file with it.
//  * No photos for The Loxahatchee Club.
//
// Self-contained, so the node:test suite can load it.

/** Dates of the last real review. Change one only when that material was actually re-checked. */
export const REVIEWED = {
  facts: 'December 4, 2026',
  factsIso: '2026-12-04',
}

export const HUB_PATH = '/palm-beach-county-country-clubs'
/** The community name the inquiry form sends to the CRM. Keep stable: it becomes a tag. */
export const HUB_LEAD_NAME = 'Palm Beach County Country Clubs'

export type Area = 'Jupiter' | 'Palm Beach Gardens' | 'West Palm Beach' | 'Boca Raton and Delray Beach'

export const AREAS: Area[] = ['Jupiter', 'Palm Beach Gardens', 'West Palm Beach', 'Boca Raton and Delray Beach']

export type MembershipGroup = 'required' | 'optional' | 'invitation' | 'ask'

export const MEMBERSHIP_GROUPS: { key: MembershipGroup; label: string; short: string; body: string }[] = [
  {
    key: 'required',
    label: 'Membership comes with the home',
    short: 'Required',
    body: 'Buying means joining, in some category. Budget for the club as part of the purchase, and confirm which categories the address allows.',
  },
  {
    key: 'optional',
    label: 'Membership is optional or varies',
    short: 'Optional or varies',
    body: 'You can own without joining, or it depends on the property. If you do want to join, confirm that a membership will be available to you.',
  },
  {
    key: 'invitation',
    label: 'The club is by invitation, apart from the home',
    short: 'By invitation',
    body: 'Owning nearby does not make you a member, and living there is not a condition of joining.',
  },
  {
    key: 'ask',
    label: 'Settle this before you tour',
    short: 'Confirm first',
    body: 'The public material we read does not say clearly whether an owner must join. Get the answer in writing for the specific property.',
  },
]

export interface ClubSource {
  label: string
  url: string
}

export interface Club {
  /** The community page slug: /communities/<slug>. */
  slug: string
  name: string
  area: Area
  location: string
  group: MembershipGroup
  /** The membership cell: what a source says, attributed where it is not the club. */
  membership: string
  golf: string
  boating: string
  homes: string
  lifestyle: string
  /** The question to settle before an offer. */
  ask: string
  sources: ClubSource[]
}

const NO_MARINA = 'No marina described in the sources we read'

export const CLUBS: Club[] = [
  // ── Jupiter ─────────────────────────────────────────────────────────────
  {
    slug: 'admirals-cove',
    name: 'Admirals Cove',
    area: 'Jupiter',
    location: 'Town of Jupiter, on both sides of Alternate A1A, east side on the Intracoastal Waterway',
    group: 'required',
    membership: 'Membership is required (confirmed by John Oliver, December 4, 2026). The club’s fee schedule lists Golf, Sports, Tennis and Social.',
    golf: '45 holes: the 18-hole East Course and three nines in Golf Village',
    boating: 'Private club marina for vessels up to 165 feet; many East Side house lots adjoin the canals',
    homes: 'Single-family houses, townhomes and condominiums',
    lifestyle: 'Two clubhouses, a private hotel, wellness and racquets. The club and the property owners associations are separate organizations.',
    ask: 'The minimum category for this property, any exceptions, and for a boat, the dock rules and slip availability.',
    sources: [
      { label: 'The Club at Admirals Cove: Sports', url: 'https://www.admiralscove.net/sports' },
      { label: 'The Club at Admirals Cove: Amenities', url: 'https://www.admiralscove.net/amenities' },
      { label: 'Admirals Cove Master Property Owners Association', url: 'https://www.acmpoa.com/about.html' },
    ],
  },
  {
    slug: 'jonathans-landing',
    name: 'Jonathan’s Landing',
    area: 'Jupiter',
    location: 'Jupiter. The club lists addresses at 16823 Captain Kirle Drive (Village) and 18505 SE Clubhouse Drive (Old Trail)',
    group: 'optional',
    membership: 'The club describes golf club and marina memberships as optional.',
    golf: 'Three courses: the Village course and two at Old Trail. The club credits Tom Fazio, Gil Hanse and Beau Welling',
    boating: 'The club offers an optional marina membership, and the property owners association describes private docks in some villages. Confirm slip access for your boat',
    homes: 'Single-family, townhome and condominium villages, each with its own association',
    lifestyle: 'Ten Har-Tru tennis courts, six pickleball courts, a wellness center with spa, and dining.',
    ask: 'Which village and association the home is in, whether a membership category is open, and what a marina membership does and does not include.',
    sources: [
      { label: 'Jonathan’s Landing Golf Club: About', url: 'https://www.jonathanslanding.com/About' },
      { label: 'Jonathan’s Landing Golf Club: Lifestyle', url: 'https://www.jonathanslanding.com/Lifestyle' },
      { label: 'Jonathan’s Landing Property Owners Association', url: 'https://www.jonathanslandingpoa.com/about/' },
      { label: 'Jonathan’s Landing Property Owners Association: villages', url: 'https://www.jonathanslandingpoa.com/about/villages/' },
    ],
  },
  {
    slug: 'jupiter-country-club',
    name: 'Jupiter Country Club',
    area: 'Jupiter',
    location: '300 Marsala Court, Jupiter',
    group: 'required',
    membership: 'Membership is required (confirmed by John Oliver, December 4, 2026). The current club pages we read list Full Golf, Associate Golf and Social memberships.',
    golf: '18 holes, par 72',
    boating: NO_MARINA,
    homes: 'Ask us: the current club pages we read do not set out the home types',
    lifestyle: 'Har-Tru tennis, pickleball, two heated pools, fitness and dining, in a club operated by Invited.',
    ask: 'The minimum level for the address, and what happens to a membership on resale.',
    sources: [
      { label: 'Invited: Jupiter Country Club', url: 'https://www.invitedclubs.com/clubs/jupiter-country-club' },
      { label: 'Invited: Jupiter Country Club golf course', url: 'https://www.invitedclubs.com/clubs/jupiter-country-club/golf/golf-course/' },
      { label: 'Invited: Jupiter Country Club membership', url: 'https://www.invitedclubs.com/clubs/jupiter-country-club/membership/' },
    ],
  },
  {
    slug: 'loxahatchee-club',
    name: 'The Loxahatchee Club',
    area: 'Jupiter',
    location: '1350 Echo Drive, Jupiter, entered from Toney Penna Drive',
    group: 'required',
    membership: 'Membership is required for homeowners. The club’s public pages do not set out types, sponsorship or approval timing.',
    golf: 'One 18-hole Jack Nicklaus Signature course',
    boating: NO_MARINA,
    homes: 'Single-family houses; the club counts 285 homes on 340 acres',
    lifestyle: 'A golf-centered club with dining and an Activities Center. A homeowners association is separate paperwork.',
    ask: 'The membership type, whether a sponsor is required, and how long approval takes.',
    sources: [
      { label: 'The Loxahatchee Club: home page', url: 'https://www.theloxahatcheeclub.org/' },
      { label: 'The Loxahatchee Club: contact page', url: 'https://www.theloxahatcheeclub.org/contact' },
      { label: 'LINKS Magazine: The Loxahatchee Club (undated feature)', url: 'https://linksmagazine.com/the-loxahatchee-club/' },
    ],
  },
  {
    slug: 'trump-national-jupiter',
    name: 'Trump National Jupiter',
    area: 'Jupiter',
    location: 'Eagle Tree, 115 Eagle Tree Terrace, Jupiter',
    group: 'optional',
    membership: 'The Eagle Tree property owners association says a homeowner is not required to belong to the adjoining golf club.',
    golf: '18-hole Jack Nicklaus Signature course',
    boating: NO_MARINA,
    homes: '82 homes in three groups: villas, residences and estates (association figures)',
    lifestyle: 'The club lists Har-Tru tennis, a pool complex, spa, fitness and dining.',
    ask: 'Which club membership categories are open to a new owner, and what the association assessment covers on its own.',
    sources: [
      { label: 'Eagle Tree Jupiter: membership statement', url: 'https://eagletreejupiter.com/?page_id=13396' },
      { label: 'Eagle Tree Jupiter: Our Community', url: 'https://eagletreejupiter.com/our-community/' },
      { label: 'Trump National Golf Club Jupiter: the course', url: 'https://www.trumpnationaljupiter.com/golf/course' },
    ],
  },
  {
    slug: 'bears-club',
    name: 'The Bear’s Club',
    area: 'Jupiter',
    location: '250 Bear’s Club Drive, Jupiter',
    group: 'required',
    membership: 'Membership is required (confirmed by John Oliver, December 4, 2026). The club’s public pages offer a membership inquiry and do not set out types or approval.',
    golf: '18-hole Jack Nicklaus course, 7,164 yards',
    boating: NO_MARINA,
    homes: 'Single-family homes and cottage or villa residences, per a 2022 Town of Jupiter staff report',
    lifestyle: 'A golf club founded in 1999 by Jack and Barbara Nicklaus, with a clubhouse.',
    ask: 'The membership type, how an invitation or application works, and which amenities are open today.',
    sources: [
      { label: 'The Bear’s Club: Golf', url: 'https://www.thebearsclub.com/golf' },
      { label: 'The Bear’s Club: About', url: 'https://www.thebearsclub.com/about-us' },
      { label: 'Town of Jupiter: staff report (2022)', url: 'https://www.jupiter.fl.us/DocumentCenter/View/30382/Tab-1' },
    ],
  },

  // ── Palm Beach Gardens ──────────────────────────────────────────────────
  {
    slug: 'ballen-isles',
    name: 'BallenIsles',
    area: 'Palm Beach Gardens',
    location: 'Palm Beach Gardens, between PGA Boulevard and Northlake Boulevard',
    group: 'required',
    membership: 'The club calls itself a mandatory membership equity club. Categories: Full Golf, Sports, Racquets and Social/Fitness.',
    golf: 'Three 18-hole courses',
    boating: NO_MARINA,
    homes: 'Estate, single-family, patio and coach homes in 33 neighborhoods',
    lifestyle: 'A large racquets complex, a sports and lifestyle complex with spa and pool, and six dining venues.',
    ask: 'Whether the category you want is open for the address, and which refund terms apply to what you pay to join.',
    sources: [
      { label: 'BallenIsles Country Club: Membership', url: 'https://www.ballenisles.org/membership' },
      { label: 'BallenIsles Country Club: Golf', url: 'https://www.ballenisles.org/golf' },
      { label: 'BallenIsles Country Club: Real Estate', url: 'https://www.ballenisles.org/real-estate' },
    ],
  },
  {
    slug: 'frenchmans-creek',
    name: 'Frenchman’s Creek',
    area: 'Palm Beach Gardens',
    location: 'Palm Beach Gardens, 13495 Tournament Drive; the Beach Club is a separate oceanfront property in Juno Beach',
    group: 'required',
    membership: 'The club says country club membership is mandatory for community residents. An equity fee is paid when a home is purchased, and the equity members own and operate the club.',
    golf: 'Two 18-hole courses: the North by Jim Fazio and the South by Robert Cupp',
    boating: 'No club marina described. The club describes some homes with deep-water docks; for most canal homes the way to the Intracoastal passes under a fixed road bridge',
    homes: 'Townhomes, villas, patio homes and custom estates',
    lifestyle: 'A private oceanfront Beach Club, a main clubhouse completed in 2026, racquet courts, fitness and spa.',
    ask: 'The current equity fee and whether any part returns on a sale, and for a boat, dock rights, depth and bridge clearance at the address.',
    sources: [
      { label: 'Frenchman’s Creek: Resident Membership', url: 'https://www.frenchmanscreek.com/membership/club-membership' },
      { label: 'Frenchman’s Creek: Golf', url: 'https://www.frenchmanscreek.com/golf' },
      { label: 'Frenchman’s Creek: Beach Club', url: 'https://www.frenchmanscreek.com/beach-club' },
      { label: 'Frenchman’s Creek: Homeowner Services', url: 'https://www.frenchmanscreek.com/real-estate/property-owners-association' },
      { label: 'Peacock + Lewis: Frenchman’s Creek clubhouse', url: 'https://peacockandlewis.com/our-work/frenchmans-creek-beach-country-club/' },
      { label: 'National Bridge Inventory (structure 934135)', url: 'https://geodata.bts.gov/datasets/national-bridge-inventory' },
    ],
  },
  {
    slug: 'mirasol',
    name: 'Mirasol',
    area: 'Palm Beach Gardens',
    location: 'Palm Beach Gardens, north of PGA Boulevard',
    group: 'required',
    membership: 'Membership comes with ownership. Each home carries a Golf, Sports or Social category.',
    golf: 'Two 18-hole courses: Sunrise by Tom Fazio and Sunset by Arthur Hills',
    boating: NO_MARINA,
    homes: 'Detached village and estate homes, plus condominiums at Villa Vasari',
    lifestyle: 'Clubhouse dining, a fitness, spa and aquatics center, clay tennis and pickleball.',
    ask: 'The category attached to the specific home, whether it can be changed, and what the club charges on a sale.',
    sources: [
      { label: 'The Country Club at Mirasol: Membership', url: 'https://mirasolcc.com/membership/' },
      { label: 'The Country Club at Mirasol: Golf', url: 'https://mirasolcc.com/golf/' },
    ],
  },
  {
    slug: 'eastpointe',
    name: 'Eastpointe Country Club',
    area: 'Palm Beach Gardens',
    location: 'Unincorporated Palm Beach County with a Palm Beach Gardens address, between Hood Road and Donald Ross Road west of Interstate 95',
    group: 'required',
    membership: 'The club says all new homeowners are required to hold a Resident Social Membership. Full Golf is optional. Categories: Full Golf, Young Executive, Summer and Resident Social.',
    golf: 'Two 18-hole courses: the East by George and Tom Fazio and the West by Tom Fazio',
    boating: NO_MARINA,
    homes: 'Single-family homes, townhomes and villas, condominiums, and new homes at the Reserve at Eastpointe',
    lifestyle: 'The Pointe, a second clubhouse with pools, fitness and a bistro, plus the main clubhouse, Har-Tru tennis and pickleball.',
    ask: 'What the Resident Social category includes this year, and whether a golf membership is open if you want one.',
    sources: [
      { label: 'Eastpointe Country Club: Memberships', url: 'https://www.eastpointe-cc.com/Memberships' },
      { label: 'Eastpointe Country Club: Golf', url: 'https://www.eastpointe-cc.com/Golf' },
    ],
  },
  {
    slug: 'old-palm',
    name: 'Old Palm',
    area: 'Palm Beach Gardens',
    location: 'Palm Beach Gardens, north of PGA Boulevard and east of Florida’s Turnpike',
    group: 'optional',
    membership: 'It depends on the property. The club’s December 2010 plan required a Premier membership of anyone buying from the developer, or from a buyer who bought from the developer after September 2, 2010. Other owners could join but did not have to. Later amendments may have changed this.',
    golf: '18-hole Raymond Floyd course with an extra par-3 bye hole, plus a nine-hole par-3 course the club calls The Preserve',
    boating: NO_MARINA,
    homes: 'Estate homes in Golf, Isle, Grand and Custom Estates',
    lifestyle: 'Clubhouse and bistro dining, fitness and spa, and family and lap pools.',
    ask: 'Whether this property carries a membership requirement, which categories are open, and the deadlines for a buyer.',
    sources: [
      { label: 'Old Palm Golf Club: Plan for the Offering of Memberships (December 2010)', url: 'https://members.oldpalmgc.com/files/OPGCPlanForOffering12.10.pdf' },
      { label: 'Old Palm Golf Club: Golf', url: 'https://members.oldpalmgc.com/Default.aspx?p=DynamicModule&pageid=385197&ssid=304258&vnf=1' },
      { label: 'Old Palm Golf Club: Real Estate', url: 'https://members.oldpalmgc.com/Default.aspx?p=DynamicModule&pageid=385245&ssid=304341&vnf=1' },
      { label: 'Old Palm Golf Club: Pools', url: 'https://members.oldpalmgc.com/Default.aspx?p=DynamicModule&pageid=385209&ssid=304270&vnf=1' },
    ],
  },
  {
    slug: 'panther-national',
    name: 'Panther National',
    area: 'Palm Beach Gardens',
    location: 'Palm Beach Gardens, in the northwest part of the Avenir development',
    group: 'required',
    membership: 'Membership is required, subject to approval and fees (confirmed by John Oliver, December 4, 2026).',
    golf: '18-hole course by Jack Nicklaus and Justin Thomas, plus a nine-hole par-3 course',
    boating: NO_MARINA,
    homes: 'Resales, developer-built homes and custom homesites',
    lifestyle: 'A new community still being built out; the developer schedules the main clubhouse for December 2027.',
    ask: 'Which amenities are open today and which are scheduled, and how membership is handled on a resale.',
    sources: [
      { label: 'Panther National: developer’s frequently asked questions', url: 'https://panthernational.com/panther-national-frequently-asked-questions/' },
    ],
  },
  {
    slug: 'pga-national',
    name: 'PGA National',
    area: 'Palm Beach Gardens',
    location: 'Palm Beach Gardens; 42 neighborhoods in the county record, each with its own association under the property owners association',
    group: 'optional',
    membership: 'The property owners association says club membership is private and may or may not be included with a purchase.',
    golf: 'Five courses on the resort’s list: the Champion, Palmer, Fazio and Match, plus the seven-hole Wee Bear. A sixth, the former Estate course, is off site and is being rebuilt as a separate private club',
    boating: NO_MARINA,
    homes: 'Single-family homes, townhomes, condominiums, cottages and villas',
    lifestyle: 'A sports and racquet club with Har-Tru tennis and pickleball, fitness, spa, pools and dining. Resort memberships are also open to non-residents.',
    ask: 'Whether a membership transfers with this unit, whether one will be available if not, and the rules of the neighborhood association.',
    sources: [
      { label: 'PGA Property Owners Association: Communities', url: 'https://pga-poa.com/communities/' },
      { label: 'PGA National Resort: Membership', url: 'https://pgaresort.com/membership' },
      { label: 'PGA National Members Club', url: 'https://www.pgamembersclub.com/' },
    ],
  },

  // ── West Palm Beach ─────────────────────────────────────────────────────
  {
    slug: 'ibis',
    name: 'Ibis Golf & Country Club',
    area: 'West Palm Beach',
    location: '8225 Ibis Boulevard, West Palm Beach',
    group: 'required',
    membership: 'Membership is required (confirmed by John Oliver, December 4, 2026). The club pages we read describe options including Premier Golf, Signature Golf and Tennis.',
    golf: '54 holes: courses by Jack Nicklaus, Jack Nicklaus II and Steve Nicklaus',
    boating: NO_MARINA,
    homes: 'Golf villas, condominiums, single-family and custom homes in 33 gated neighborhoods',
    lifestyle: 'Tennis, pickleball, a fitness and spa building, pools and several dining venues.',
    ask: 'The minimum level for the address, and the neighborhood association rules.',
    sources: [
      { label: 'The Club at Ibis: Membership', url: 'https://clubatibis.com/membership' },
      { label: 'The Club at Ibis: Golf', url: 'https://clubatibis.com/golf' },
      { label: 'The Club at Ibis: Residences', url: 'https://clubatibis.com/residences' },
    ],
  },

  // ── Boca Raton and Delray Beach ─────────────────────────────────────────
  {
    slug: 'broken-sound',
    name: 'Broken Sound',
    area: 'Boca Raton and Delray Beach',
    location: '2401 Willow Springs Drive, Boca Raton',
    group: 'required',
    membership: 'The club’s General Rules require every purchaser of a residence to become a member and pay a capital contribution; a 2021 Florida appeals court opinion describes the same requirement.',
    golf: 'Two 18-hole courses: the Old Course and the Club Course',
    boating: NO_MARINA,
    homes: 'Condominiums, homes and estate homes; the club counts more than 1,600 in 28 villages',
    lifestyle: 'Har-Tru tennis, pickleball, a spa and fitness building, pool and several restaurants.',
    ask: 'The membership level the address requires and what the master and village associations add to it.',
    sources: [
      { label: 'Fourth District Court of Appeal: Share v. Broken Sound Club (2021)', url: 'https://flcourts-media.flcourts.gov/content/download/724183/opinion/201244_DC05_03102021_100225_i.pdf' },
      { label: 'Broken Sound Club General Rules and Regulations', url: 'https://www.brokensoundclub.org/files/01%2017%202024%20BSC%20Rules%20and%20Regs.pdf' },
      { label: 'Broken Sound Club: Golf', url: 'https://www.brokensoundclub.org/golf' },
      { label: 'Broken Sound Club: Real Estate', url: 'https://www.brokensoundclub.org/realestate' },
    ],
  },
  {
    slug: 'boca-west',
    name: 'Boca West',
    area: 'Boca Raton and Delray Beach',
    location: '20583 Boca West Drive, Boca Raton mailing address',
    group: 'required',
    membership: 'Membership is required (confirmed by John Oliver, December 4, 2026). The club says membership requires owning a residence in Boca West, plus a sponsor and vetting.',
    golf: 'Four 18-hole courses by Arnold Palmer, Jim Fazio and Pete Dye',
    boating: NO_MARINA,
    homes: 'Townhomes, patio homes, villas, garden apartments and single-family homes in 38 named villages (56 residential associations)',
    lifestyle: 'Tennis, pickleball, fitness, aquatics and dining.',
    ask: 'The minimum category, who may sponsor you, and what to expect if an application is declined.',
    sources: [
      { label: 'Boca West Country Club: Experience', url: 'https://www.bocawestcc.org/experience/' },
      { label: 'Boca West Country Club: Amenities', url: 'https://www.bocawestcc.org/amenities/' },
    ],
  },
  {
    slug: 'royal-palm-yacht-cc',
    name: 'Royal Palm Yacht & Country Club',
    area: 'Boca Raton and Delray Beach',
    location: '2425 West Maya Palm Drive, Boca Raton',
    group: 'invitation',
    membership: 'The club says membership is by invitation, with no residency requirement. The residential improvement association is separate.',
    golf: 'One 18-hole course, originally by Robert Trent Jones, Sr., since redesigned',
    boating: 'Club marina with more than 60 slips, for yachts up to 130 feet. Slip eligibility is not stated',
    homes: 'About 680 single-family homes on Intracoastal, canal, golf and interior lots',
    lifestyle: 'Tennis, pickleball, a wellness center, pool, spa and dining.',
    ask: 'What membership requires if you buy in the subdivision, and, for a boat, slip availability and the dock and bridge limits at the address.',
    sources: [
      { label: 'Royal Palm Yacht & Country Club', url: 'https://www.rpycc.org/' },
      { label: 'Royal Palm Yacht & Country Club: Marina', url: 'https://www.rpycc.org/marina' },
      { label: 'Royal Palm Improvement Association', url: 'https://rpia.net/' },
    ],
  },
  {
    slug: 'woodfield-country-club',
    name: 'Woodfield Country Club',
    area: 'Boca Raton and Delray Beach',
    location: '3650 Club Place, Boca Raton',
    group: 'required',
    membership: 'The club says membership is mandatory at Woodfield Boca Raton. Its Hunt Club and Carriage Homes owners are offered a one-year trial instead.',
    golf: '18 holes, originally by Joe Lee, redesigned by Kipp Schulties in 2020',
    boating: NO_MARINA,
    homes: '20 neighborhoods on 830 gated acres',
    lifestyle: 'Tennis, pickleball, a fitness and spa building, pools and dining.',
    ask: 'Which of the three Woodfield communities the home is in, and which equity categories are open.',
    sources: [
      { label: 'Woodfield Country Club: Membership', url: 'https://woodfield.org/Membership' },
      { label: 'Woodfield Country Club: Golf', url: 'https://woodfield.org/Sports/Golf' },
    ],
  },
  {
    slug: 'delaire-country-club',
    name: 'Delaire Country Club',
    area: 'Boca Raton and Delray Beach',
    location: '4645 White Cedar Lane, Delray Beach',
    group: 'required',
    membership: 'The club says all property owners are required to take part in its Resident Opportunity membership.',
    golf: '27 holes, originally by Joe Lee and updated by Kipp Schulties',
    boating: NO_MARINA,
    homes: 'The club counts 325 residences, with existing and custom homes',
    lifestyle: 'Har-Tru tennis, pickleball, fitness, a heated pool and dining.',
    ask: 'What the required membership includes, any approved assessments, and how it passes on at resale.',
    sources: [
      { label: 'Delaire Country Club: Membership', url: 'https://delaire.org/membership-information' },
      { label: 'Delaire Country Club: Golf', url: 'https://delaire.org/golf' },
    ],
  },
]

export const clubsIn = (area: Area) => CLUBS.filter((c) => c.area === area)
export const clubsInGroup = (group: MembershipGroup) => CLUBS.filter((c) => c.group === group)
export const groupLabel = (group: MembershipGroup) => MEMBERSHIP_GROUPS.find((g) => g.key === group)!.short
export const isHubClub = (slug: string) => CLUBS.some((c) => c.slug === slug)

// ── Choosing ─────────────────────────────────────────────────────────────

export const CHOOSING: { title: string; body: string; slugs: string[] }[] = [
  {
    title: 'If the boat matters',
    body: 'Only a few of these have boating in the sources we read, and each works differently. A marina membership, a private dock and a waterfront lot are three separate things.',
    slugs: ['admirals-cove', 'jonathans-landing', 'frenchmans-creek', 'royal-palm-yacht-cc'],
  },
  {
    title: 'If you want more than 18 holes on site',
    body: 'More courses can mean more tee sheets to choose from. It does not tell you how easy your preferred times are in season, so ask that directly.',
    slugs: ['admirals-cove', 'jonathans-landing', 'ballen-isles', 'frenchmans-creek', 'mirasol', 'pga-national', 'ibis', 'broken-sound', 'boca-west', 'delaire-country-club'],
  },
  {
    title: 'If you want to own without joining',
    body: 'These are the ones where a source says membership is optional or may not come with the home. Confirm it for the address you choose.',
    slugs: ['jonathans-landing', 'trump-national-jupiter', 'old-palm', 'pga-national'],
  },
]

export const BEFORE_OFFER: string[] = [
  'Is membership required with this address, and what is the lowest category that satisfies it?',
  'Is the category you want open now, or is there a wait list?',
  'What is paid once to join, what is billed every year, and what, if anything, comes back when you sell?',
  'Are any club or association assessments approved or being discussed?',
  'Is there a food and beverage minimum, a cart trail fee or a capital charge on resale?',
  'How long does membership approval take, and does your contract allow for it?',
]

export const FAQS: { q: string; a: string }[] = [
  {
    q: 'Which Palm Beach County country club communities require membership?',
    a: 'Most of those compared here: membership comes with the home at Admirals Cove, Jupiter Country Club, The Loxahatchee Club, The Bear’s Club, BallenIsles, Frenchman’s Creek, Mirasol, Eastpointe (a social membership for new owners), Panther National, Ibis, Broken Sound, Boca West, Woodfield Boca Raton and Delaire. Jonathan’s Landing, Trump National Jupiter, Old Palm and PGA National are optional or vary by property, and Royal Palm Yacht & Country Club is by invitation. Confirm the rule for the specific property.',
  },
  {
    q: 'Which of these has a marina?',
    a: 'Admirals Cove has a private club marina, Royal Palm Yacht & Country Club has a club marina with more than 60 slips, and Jonathan’s Landing offers an optional marina membership. Slip availability and eligibility are separate questions at all three.',
  },
  {
    q: 'What does membership cost?',
    a: 'We do not print initiation fees, dues or assessments, because they differ by category and change. Tell us which clubs and categories you are weighing and we will gather the current figures.',
  },
  {
    q: 'Is the country club the same thing as the homeowners association?',
    a: 'Often not. Several of these communities have a club and one or more property owners associations with separate documents, rules and bills. Read both before making an offer.',
  },
]

/** Stated plainly on the page: what we looked for and could not confirm. */
export const NOT_VERIFIED: string[] = [
  'A current club document setting out the membership requirement at Admirals Cove, Jupiter Country Club, The Bear’s Club, Ibis, Boca West or Panther National. For those we rely on our own confirmation.',
  'Wait lists and category availability at every club listed.',
  'A current Old Palm membership document. The rule shown comes from the club’s December 2010 plan, which may have been amended.',
  'Home types at Jupiter Country Club from a current club page.',
  'Whether Triple Stick Golf Club, the rebuilt former Estate course of PGA National, has opened.',
  'Boating at clubs marked as having no marina described. That records what we read, not proof that no home there has water access.',
  'Marina slip availability and eligibility at Admirals Cove, Jonathan’s Landing and Royal Palm Yacht & Country Club.',
  'A current club document setting out The Loxahatchee Club requirement. We rely on our own confirmation and an undated magazine feature.',
]
