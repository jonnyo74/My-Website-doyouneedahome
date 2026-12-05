// Copy, facts and sources for /communities/ibis.
//
// RULES FOR THIS FILE (see docs/country-club-page-playbook.md)
//  * Every factual statement traces to an entry in SOURCES.
//  * Where sources disagree, the figures are shown side by side with who says
//    which. Nothing is averaged or picked. See CONFLICTS and NOT_VERIFIED.
//  * No membership fee, dues figure or association fee appears here. The only
//    dollar amounts are the club's own totals for its capital plans, which are
//    news, not a price a buyer pays. The test enforces the line.
//  * No sale count, median or appreciation claim. Sales are a live widget.
//  * Neighborhood counts, lot sizes, settings and distances are NOT typed here.
//    They come from src/lib/ibisData.generated.json (scripts/build-ibis-data.mjs).
//  * No in-body links to the club's own sites. Sources are linked only in the
//    Sources section.

/** Dates of the last real review. Change one only when that material was actually re-checked. */
export const REVIEWED = {
  facts: 'December 4, 2026',
  factsIso: '2026-12-04',
}

// ── Sources ──────────────────────────────────────────────────────────────

const CLUB = 'https://www.clubatibis.com'

export const URLS = {
  club: `${CLUB}/`,
  clubStory: `${CLUB}/our-story`,
  clubGolf: `${CLUB}/golf`,
  clubLegend: `${CLUB}/legend`,
  clubHeritage: `${CLUB}/heritage-course`,
  clubTradition: `${CLUB}/tradition-course`,
  clubInstructors: `${CLUB}/golf-instructors`,
  clubCourts: `${CLUB}/courts`,
  clubCourtStaff: `${CLUB}/court-instructors`,
  clubLife: `${CLUB}/life`,
  clubResidences: `${CLUB}/residences`,
  clubMembership: `${CLUB}/membership/membership-categories`,
  experience: 'https://www.experienceibis.com/',
  welcome: 'https://www.welcometoibis.com/',
  platinum: 'https://www.ibisplatinum.com/',
  communityMap: 'https://u.realgeeks.media/pbcoastal/Ibis_2025_community_Map_%26_Area_Map.pdf',
  poaContacts: 'https://u.realgeeks.media/pbcoastal/Ibis_2025_POA__HOA_Contact_02.28.25.pdf',
  kitson: 'https://kitsonpartners.com/communities/ibis-golf-country-club/',
  floridaWeekly: 'https://www.floridaweekly.com/palm-beach/articles/ibis-golf-and-country-club-now-member-owned/',
  crb2026: 'https://clubandresortbusiness.com/south-floridas-the-club-at-ibis-moves-ahead-with-63m-capital-investment-plan/',
  crb2021: 'https://clubandresortbusiness.com/the-club-at-ibis-completes-15m-capital-improvement-project/',
  crb2017: 'https://clubandresortbusiness.com/2017/12/jack-nicklaus-cuts-ribbon-club-ibis/',
  crb2013: 'https://clubandresortbusiness.com/ibis-gcc-breaks-ground-33m-project/',
  nicklaus2015: 'https://nicklausdesign.com/2015/12/15/club-ibis-south-florida-celebrates-grand-opening-new-clubhouse-3/',
  nicklausLegend: 'https://nicklausdesign.com/course/ibis-golf-legend/',
  construction2026: 'https://www.constructionowners.com/news/hedrick-brothers-begins-multi-year-renovation-program-at-the-club-at-ibis',
  gca2021: 'https://www.golfcoursearchitecture.net/nicklaus-design-creates-x-shaped-practice-area-for-floridas-club-at-ibis',
  linksNation: 'https://linksnation.com/redesigned-but-still-a-classic-the-heritage-course-at-the-club-at-ibis-retains-jack-nicklaus-charm-and-playability/',
  weitz: 'https://www.weitz.com/projects/club-ibis-clubhouse/',
  grassyWaters: 'https://www.wpb.org/Departments/Grassy-Waters-Preserve/About-Grassy-Waters',
  sr7: 'https://www.sr7extension.com/SR7_Schedule.html',
  publix: 'https://www.publix.com/locations/651-shoppes-at-ibis',
  eastpointe: 'https://www.eastpointe-cc.com/Memberships',
  oldMarsh: 'https://www.oldmarshgolf.com/membership',
  pgaResort: 'https://www.pgaresort.com/golf/courses/',
  countyGis: 'https://gis.pbcgov.org/arcgis/rest/services/Parcels/PARCEL_INFO/MapServer/4',
  osm: 'https://www.openstreetmap.org/copyright',
  papa: 'https://www.pbcpao.gov/',
  papaHomestead: 'https://www.pbcpao.gov/homestead-exemption.htm',
  sunbiz: 'https://search.sunbiz.org/Inquiry/CorporationSearch/ByName',
  fema: 'https://msc.fema.gov/portal/search',
  schoolFinder:
    'https://arcgis.palmbeachschools.org/arcgisportal/apps/experiencebuilder/experience?id=0468f231866f42ae8cb11da91b97b92e',
}

export const SOURCES: { group: string; items: { label: string; url: string; used: string }[] }[] = [
  {
    group: 'The club',
    items: [
      { label: 'The Club at Ibis: home page and Our Story', url: URLS.clubStory, used: 'Acreage, founding year, awards, the capital plan as the club describes it' },
      { label: 'The Club at Ibis: Golf, and the Legend, Heritage and Tradition course pages', url: URLS.clubGolf, used: 'Designers, opening years, par, yardage, ratings, renovations, practice facility' },
      { label: 'The Club at Ibis: Golf instructors', url: URLS.clubInstructors, used: 'Martin Hall’s role and record' },
      { label: 'The Club at Ibis: Courts, and court staff', url: URLS.clubCourts, used: 'Tennis court count, padel listed as coming soon, racquets and athletics staff' },
      { label: 'The Club at Ibis: Life', url: URLS.clubLife, used: 'Dining venues, the CORE, clubs and activities' },
      { label: 'The Club at Ibis: Membership categories', url: URLS.clubMembership, used: 'The three categories and what the club says each includes' },
      { label: 'The Club at Ibis: Residences', url: URLS.clubResidences, used: 'The 33 neighborhoods' },
      { label: 'Experience Ibis (the club’s promotional site)', url: URLS.experience, used: 'Second set of facility figures; awards' },
      { label: 'Welcome to Ibis (the club’s new-resident site)', url: URLS.welcome, used: 'Clubs and activities count' },
      { label: 'Ibis Platinum (the club’s awards site)', url: URLS.platinum, used: 'Clubhouse size as stated there; Platinum Clubs ranking' },
      { label: 'The Club at Ibis: 2025 community map and area map (copy hosted by a brokerage)', url: URLS.communityMap, used: 'The 33 neighborhood names and where each sits; used as a research reference only, not reproduced' },
      { label: 'The Club at Ibis Property Owners’ Association: POA and HOA contact sheet, February 28, 2025 (copy hosted by a brokerage)', url: URLS.poaContacts, used: 'The 33 neighborhoods and that each has its own association contact' },
      { label: 'Membership fee schedules effective November 2024 and April 1, 2026 (copies circulating among brokerages; ask the club for the current one)', url: URLS.clubMembership, used: 'The kinds of charges only. No amount is printed on this page' },
    ],
  },
  {
    group: 'News and trade coverage',
    items: [
      { label: 'Club + Resort Business, January 22, 2026: The Club at Ibis moves ahead with $63M capital investment plan', url: URLS.crb2026, used: 'Member approval, the plan’s total and its projects' },
      { label: 'Construction Owners: Hedrick Brothers begins multi-year renovation program at The Club at Ibis', url: URLS.construction2026, used: 'Construction start on August 4, 2026 and the first phase' },
      { label: 'Club + Resort Business: The Club at Ibis completes $15M capital improvement project (2021)', url: URLS.crb2021, used: 'The 2021 project' },
      { label: 'Golf Course Architecture (2021): Nicklaus Design practice area at The Club at Ibis', url: URLS.gca2021, used: 'Practice facility design and its acreage as reported there' },
      { label: 'Club + Resort Business, December 2017: Jack Nicklaus cuts ribbon at The Club at Ibis', url: URLS.crb2017, used: 'The Legend Course reopening on December 13, 2017' },
      { label: 'Nicklaus Design: Ibis, The Legend Course', url: URLS.nicklausLegend, used: 'Legend Course design credit' },
      { label: 'Nicklaus Design, December 15, 2015: grand opening of the new clubhouse', url: URLS.nicklaus2015, used: 'The 2015 clubhouse extension and sports village, with their sizes as released' },
      { label: 'Club + Resort Business (2013): Ibis breaks ground on $33M project', url: URLS.crb2013, used: 'Member approval of the 2013 to 2015 project' },
      { label: 'The Weitz Company: Club at Ibis clubhouse', url: URLS.weitz, used: 'Clubhouse size as the contractor states it' },
      { label: 'Links Nation: the Heritage Course at The Club at Ibis', url: URLS.linksNation, used: 'Heritage renovation credit; Tradition renovation timing as reported there' },
      { label: 'Palm Beach Florida Weekly: Ibis Golf and Country Club now member-owned', url: URLS.floridaWeekly, used: 'The change to member ownership' },
      { label: 'Kitson & Partners: Ibis Golf & Country Club', url: URLS.kitson, used: 'The developer’s own acreage and residence figures' },
    ],
  },
  {
    group: 'Government and public records',
    items: [
      { label: 'Palm Beach County GIS: parcel, water and road centerline layers', url: URLS.countyGis, used: `Every home count, lot size, lake and preserve setting and road distance on this page, and the map’s lots, lakes and roads, read ${REVIEWED.facts}` },
      { label: 'Palm Beach County Property Appraiser', url: URLS.papa, used: 'Living area and year built for a sample of homes in each neighborhood; tax and Homestead rules' },
      { label: 'Palm Beach County Property Appraiser: Homestead exemption', url: URLS.papaHomestead, used: 'The filing deadline and how a sale resets assessed value' },
      { label: 'OpenStreetMap contributors (ODbL)', url: URLS.osm, used: 'Tees, fairways and greens of the three courses and the two gates on the map' },
      { label: 'Florida Division of Corporations (Sunbiz)', url: URLS.sunbiz, used: 'The Club at Ibis Property Owners’ Association, Inc. and the neighborhood associations' },
      { label: 'City of West Palm Beach: Grassy Waters Preserve', url: URLS.grassyWaters, used: 'The preserve’s size and role' },
      { label: 'Florida Department of Transportation: State Road 7 extension schedule', url: URLS.sr7, used: 'The extension’s status and construction years' },
      { label: 'FEMA Flood Map Service Center', url: URLS.fema, used: 'Address-level flood zone lookup' },
      { label: 'School District of Palm Beach County: Find My School', url: URLS.schoolFinder, used: 'School assignment by address' },
    ],
  },
  {
    group: 'Other clubs in the comparison',
    items: [
      { label: 'Eastpointe Country Club: Memberships', url: URLS.eastpointe, used: 'Its courses and resident membership rule' },
      { label: 'Old Marsh Golf Club: Membership', url: URLS.oldMarsh, used: 'Its course and membership by invitation' },
      { label: 'PGA National Resort: Golf courses', url: URLS.pgaResort, used: 'Its course count' },
    ],
  },
  {
    group: 'Listings and sales',
    items: [
      { label: 'Beaches MLS and partner MLS feeds, through our search site', url: 'https://search.doyouneedahome.com/', used: 'Active listings and recent closed sales, updated live' },
    ],
  },
]

/** Stated plainly on the page: what we looked for and could not confirm. */
export const NOT_VERIFIED: string[] = [
  'The written terms of the membership requirement. Membership is required with an Ibis home (confirmed by John Oliver, December 4, 2026), but no club page we could read prints the rule with its exceptions. Get it in writing for the address.',
  'Whether a buyer may choose any of the three categories with any home, whether there is a wait for either golf category, and the rules and cost of moving between categories. The fee schedule we read says only to check with Membership on the availability of golf memberships.',
  'How the capital plan is paid for beyond what the fee schedule shows. The schedule effective April 1, 2026 carries a monthly capital improvement assessment line. The club’s plan brochure is published as an online flipbook that we could not read by machine, so its funding pages are not reflected here. Ask the club whether any further assessment is approved or proposed.',
  'The Tradition Course renovation dates. The club and its January 2026 release name Nicklaus Design and the scope. One undated article gives 2027. No closing or reopening date is published.',
  'The year the Heritage Course renovation was completed.',
  'The total size of the property and the number of residences. The club says 2,000 acres. The developer’s site says 1,900 acres and 1,870 residences plus 234 apartments. County parcel records show the homes counted on this page.',
  'The clubhouse size: 120,000 square feet on the club’s awards site, about 80,000 in the club’s 2015 release, 76,000 on the contractor’s project page.',
  'What the “26,000 square feet” at the CORE measures. One club page gives it for the whole sports village, another for the fitness center alone. The club’s 2015 release said the sports village was 28,000 square feet.',
  'The number of tennis courts (15 on the club’s courts page, 16 on its promotional site) and of pickleball courts (the club’s own sites give different counts, and its main courts page lists none). The plan adds 12 pickleball courts.',
  'Whether padel is open. The club’s courts page lists it as coming soon.',
  'How many member clubs and interest groups there are. The club’s own sites say “more than 20” in one place and “at least 40” in another.',
  'The date members took ownership of the club. A Palm Beach Florida Weekly article reports the change; the club’s own history does not date it.',
  'Whether a tenant receives club privileges, and each neighborhood’s leasing rules.',
  'Which lots have a view. “On a lake” and “on the course” on this page are measured from the county lot line and say nothing about what can be seen from the house.',
]

// ── Hero and calls to action ─────────────────────────────────────────────

export const CTA = {
  homes: 'View Ibis Homes for Sale',
  neighborhoods: 'Explore All 33 Neighborhoods',
  membershipInfo: 'Request Current Membership Information',
  feesGuide: 'Request the Current Ibis Membership Fees & Availability Guide',
  costs: 'Request a Personalized Ibis Total Ownership Cost Breakdown',
  match: 'Help Me Choose an Ibis Neighborhood',
  guide: 'Request the Complete Ibis Buyer Guide',
  showing: 'Arrange a Private Showing',
}

export const BUYER_GUIDE = {
  title: 'The Complete Ibis Buyer Guide',
  subtitle: 'All 33 neighborhoods, membership and ownership costs',
  includes: [
    'The 33-neighborhood comparison from this page, with the homes for sale in the ones you shortlist',
    'The club’s current fee schedule for the membership category you are weighing, requested for you',
    'A cost worksheet for one address: club, master association, neighborhood association, tax estimate and insurance questions',
    'The capital plan: what is approved, what is under construction, and the questions to put to the club',
  ],
  note: 'We put it together for your search and send it by email, usually within one business day. It is not an automatic download.',
}

// ── Quick facts ──────────────────────────────────────────────────────────

export interface Fact {
  label: string
  value: string
  source: string
}

/** Home counts are filled in on the page from the county build. */
export const QUICK_FACTS: Fact[] = [
  { label: 'Where', value: 'City of West Palm Beach, ZIP 33412. The main gate is on Ibis Boulevard off Northlake Boulevard; the east gate opens to State Road 7', source: 'County parcel and road records; club' },
  { label: 'Club address', value: '8225 Ibis Boulevard, West Palm Beach, FL 33412', source: 'Club; Sunbiz' },
  { label: 'Founded', value: '1991, the year the Legend and Heritage courses opened', source: 'Club (Our Story, Golf)' },
  { label: 'Size', value: '2,000 acres by the club’s count; the developer’s site says 1,900', source: 'Club; Kitson & Partners' },
  { label: 'Neighborhoods', value: '33, each with its own association contact', source: 'Club map (2025); POA contact sheet' },
  { label: 'Golf', value: 'Three 18-hole courses by Jack Nicklaus (Legend), Jack Nicklaus II (Heritage) and Steve Nicklaus (Tradition)', source: 'Club (Golf)' },
  { label: 'Membership', value: 'Three categories: Premier Golf, Signature Golf and Tennis. Membership is required with a home', source: 'Club (Membership); MLS; John Oliver, December 4, 2026' },
  { label: 'Racquets', value: 'Har-Tru tennis courts (15 or 16, the club’s sites differ), pickleball, padel listed as coming soon', source: 'Club (Courts); promotional site' },
  { label: 'Fitness and spa', value: 'The CORE sports village: fitness, classes, spa, physical therapy, resort and lap pools', source: 'Club (Life)' },
  { label: 'Dining', value: 'Panache, The Pub and Pub Terrace, Amici Ristorante, The Atrium and Atrium Lounge', source: 'Club (Life)' },
  { label: 'Capital plan', value: 'A plan the club puts at $60 million-plus (its January 2026 release said $63 million), approved by the membership; construction began August 4, 2026', source: 'Club; Club + Resort Business; Construction Owners' },
  { label: 'Master association', value: 'The Club at Ibis Property Owners’ Association, Inc., formed in 1990', source: 'Sunbiz' },
  { label: 'Next door', value: 'Grassy Waters Preserve, about 23 square miles of City of West Palm Beach wetland', source: 'City of West Palm Beach' },
]

// ── History ──────────────────────────────────────────────────────────────

export const HISTORY: { year: string; what: string }[] = [
  { year: '1990', what: 'The property owners’ association is incorporated. Kitson & Partners lists Ibis among its communities.' },
  { year: '1991', what: 'The Legend Course by Jack Nicklaus and the Heritage Course by Jack Nicklaus II open.' },
  { year: '1997–2000', what: 'The Legend Course hosts the LPGA’s Office Depot tournament.' },
  { year: '2001', what: 'The Tradition Course by Steve Nicklaus is completed, giving the club three courses by three members of one family.' },
  { year: 'About 2011', what: 'The club passes from the developer to its members, as reported by Palm Beach Florida Weekly. The club’s own history does not give the date.' },
  { year: '2013–2015', what: 'Members approve a project reported at $33 million: a clubhouse extension and a new sports village, opened in December 2015.' },
  { year: '2017', what: 'The Legend Course reopens on December 13 after a renovation, with Jack Nicklaus cutting the ribbon.' },
  { year: '2021', what: 'A project reported at $15 million is completed, including the Nicklaus Design practice facility.' },
  { year: '2026', what: 'Members approve the current capital plan in January. Construction begins August 4 with the main clubhouse interiors.' },
]

// ── Membership ───────────────────────────────────────────────────────────

export type Cat = 'premier' | 'signature' | 'tennis'

export const CATEGORIES: { key: Cat; name: string; short: string }[] = [
  { key: 'premier', name: 'Premier Golf', short: 'Golf with greens fees included' },
  { key: 'signature', name: 'Signature Golf', short: 'Golf, paying a greens fee each round' },
  { key: 'tennis', name: 'Tennis', short: 'Racquets and the club, without member golf' },
]

/** Every cell paraphrases the club's membership categories page. "Ask" means the page does not say. */
export const MEMBERSHIP_TABLE: { row: string; cells: Record<Cat, string> }[] = [
  {
    row: 'Golf on the three courses',
    cells: {
      premier: 'Yes. Greens fees are complimentary',
      signature: 'Yes. A greens fee is charged for each round',
      tennis: 'Not listed as a privilege. Ask the club about guest play',
    },
  },
  {
    row: 'Booking tee times',
    cells: {
      premier: 'Five days ahead, with priority in tournaments',
      signature: 'Four days ahead',
      tennis: 'Does not apply',
    },
  },
  {
    row: 'Practice facility',
    cells: {
      premier: 'Included',
      signature: 'Included',
      tennis: 'Not included',
    },
  },
  {
    row: 'Tennis and pickleball',
    cells: {
      premier: 'Ask the club what racquets access the golf categories carry',
      signature: 'Ask the club what racquets access the golf categories carry',
      tennis: 'The category’s purpose: courts, programs and instruction',
    },
  },
  {
    row: 'Fitness, spa and pools',
    cells: {
      premier: 'Included for all members',
      signature: 'Included for all members',
      tennis: 'Included for all members',
    },
  },
  {
    row: 'Dining and social calendar',
    cells: {
      premier: 'Included for all members',
      signature: 'Included for all members',
      tennis: 'Included for all members',
    },
  },
  {
    row: 'Availability',
    cells: {
      premier: 'The fee schedule says to check with Membership',
      signature: 'The fee schedule says to check with Membership',
      tennis: 'No limit published',
    },
  },
]

export const MEMBERSHIP_ANSWER: { settled: string[]; askFirst: string[] } = {
  settled: [
    'Membership is required with an Ibis home. John Oliver confirmed the requirement on December 4, 2026, and listing agents mark Ibis homes “membership required” in the MLS.',
    'There are three categories. The difference is golf: Premier Golf includes greens fees and books a day earlier; Signature Golf pays per round; Tennis carries no member golf. Dining, fitness, spa, pools and the social calendar come with all three.',
    'There is no “social” or “sports” category on the club’s current page. Older articles and listings that mention one are out of date.',
    'The club is owned by its members, so the members vote on large projects and pay for them. That is how the current capital plan was approved.',
    'The joining contribution is labelled non-refundable on the schedule effective April 1, 2026. Do not count on getting it back when you sell.',
  ],
  askFirst: [
    'Is membership required for this address, in which categories, and from what date after closing?',
    'Is the category I want open today? If not, how long is the wait and what do I hold meanwhile?',
    'What do I pay to join, what are this year’s operating and capital dues, and what is the monthly capital improvement assessment?',
    'Which assessments are approved, which are proposed, and for how many years?',
    'Can I move from Signature to Premier, or from golf to Tennis, later? At what cost?',
    'Does a tenant, an adult child or a houseguest have privileges, and on what terms?',
  ],
}

/** Charges to request. Names only, never amounts. */
export const CLUB_CHARGES: { name: string; note: string }[] = [
  { name: 'Membership contribution', note: 'Paid once when you join, by category. Labelled non-refundable on the 2026 schedule.' },
  { name: 'Annual operating dues', note: 'By category. Ask how they are billed and what sales tax applies.' },
  { name: 'Annual capital dues', note: 'A separate yearly line from operating dues.' },
  { name: 'Monthly capital improvement assessment', note: 'A line on the 2026 schedule. Ask how long it runs and whether it can change.' },
  { name: 'POA capital contribution', note: 'Paid to the property owners’ association each time a home is bought.' },
  { name: 'POA assessment', note: 'Billed quarterly by the master association, apart from the club.' },
  { name: 'Usage charges', note: 'Signature greens fees, the golf cart trail fee, guest fees, lessons, spa and dining. Ask whether there is a dining minimum.' },
]

// ── Capital plan ─────────────────────────────────────────────────────────

export const CAPITAL_PLAN = {
  verified: REVIEWED.facts,
  lead: 'The club describes a “$60 million-plus” program on its site. Its January 2026 release, carried by Club + Resort Business on January 22, put the plan at $63 million and said the membership had formally approved it. Construction began on August 4, 2026 with Hedrick Brothers Construction, starting with the main clubhouse interiors.',
  projects: [
    { name: 'Fitness', detail: 'A 10,000-square-foot fitness expansion and an outdoor fitness lawn' },
    { name: 'Spa', detail: 'A new spa of 11,000 square feet' },
    { name: 'Racquets', detail: '12 pickleball courts, and padel courts' },
    { name: 'Dining', detail: 'A new casual dining venue' },
    { name: 'Community', detail: 'A community building with a business center, bocce, a playground and a dog park' },
    { name: 'Golf', detail: 'A renovation of the Tradition Course by Nicklaus Design, described as drawing on the work of Seth Raynor' },
    { name: 'Clubhouse', detail: 'Main clubhouse interiors, the first phase under construction' },
  ],
  earlier: 'The club also cites more than $30 million in recent improvements. It does not itemise them. On the public record: the Legend Course renovation (reopened December 2017), the Heritage Course renovation, and a 2021 project reported at $15 million that included the practice facility.',
  buyer: [
    'Construction affects daily life for a while. Ask which venues are closed or relocated this season and next.',
    'Ask when the Tradition Course closes and reopens. With one of three courses shut, tee times tighten on the other two.',
    'Ask how the plan is funded: reserves, capital dues, the monthly assessment, borrowing, or a mix. The 2026 fee schedule shows a monthly capital improvement assessment. Ask for its amount, its term, and whether it can rise.',
    'Do not assume there will be no further assessment. Ask what happens if a phase runs over budget, and ask the seller what is paid through closing.',
  ],
}

// ── Golf ─────────────────────────────────────────────────────────────────

export interface Course {
  key: 'Legend' | 'Heritage' | 'Tradition'
  name: string
  designer: string
  opened: string
  par: string
  yards: string
  rating: string
  character: string
  history: string
}

export const COURSES: Course[] = [
  {
    key: 'Legend',
    name: 'The Legend Course',
    designer: 'Jack Nicklaus',
    opened: '1991',
    par: '72',
    yards: '7,442',
    rating: '75.9 / 142',
    character: 'The longest and highest-rated of the three, and the one the club’s tournament history sits on.',
    history: 'Host of the LPGA’s Office Depot tournament from 1997 to 2000. Renovated and reopened on December 13, 2017, with Jack Nicklaus at the ribbon.',
  },
  {
    key: 'Heritage',
    name: 'The Heritage Course',
    designer: 'Jack Nicklaus II',
    opened: 'Fall 1991',
    par: '72',
    yards: '7,345 (the club); 7,350 in one article',
    rating: '75.8 / 142',
    character: 'Wraps the neighborhoods nearest the clubhouse, from Quail Meadow to Ibis Isle.',
    history: 'Renovated by Chris Cochran of Nicklaus Design. We could not confirm the year it reopened.',
  },
  {
    key: 'Tradition',
    name: 'The Tradition Course',
    designer: 'Steve Nicklaus',
    opened: 'Completed 2001',
    par: '72',
    yards: '7,130',
    rating: '74.8 / 139',
    character: 'A links-style course through the newer, southern neighborhoods.',
    history: 'Scheduled for a renovation by Nicklaus Design under the capital plan. No closing or reopening date is published.',
  },
]

export const GOLF_NOTE =
  'The club calls itself the only private club in the world with three courses designed by three members of the Nicklaus family. That is the club’s claim; we have not checked every club in the world.'

export const PRACTICE = {
  facility: 'A double-ended range, three short-game areas and a fitting studio with FlightScope and SAM PuttLab, plus Toptracer on the range. The club gives its size as 20 acres; Golf Course Architecture reported 19 when Nicklaus Design built it in 2021.',
  instruction: 'Martin Hall is the club’s Director of Golf Instruction and has taught at Ibis since 1997. He was the PGA of America’s Teacher of the Year in 2008 and hosted School of Golf on Golf Channel until 2025.',
}

// ── Club life ────────────────────────────────────────────────────────────

export const CLUB_LIFE: { name: string; body: string; open?: string }[] = [
  {
    name: 'Clubhouse and dining',
    body: 'Four places to eat: Panache for fine dining, The Pub and its terrace, Amici Ristorante by the pool, and The Atrium with its lounge. The plan adds a casual venue.',
    open: 'Three sizes are in print for the clubhouse: 120,000 square feet (the club’s awards site), about 80,000 (the club’s 2015 release) and 76,000 (the contractor). We show all three.',
  },
  {
    name: 'The CORE: fitness, spa and pools',
    body: 'The sports village holds the fitness center, group classes, a full-service spa, physical therapy, a resort pool and lap swimming. The plan adds 10,000 square feet of fitness space and a new spa.',
    open: 'One club page calls the whole village 26,000 square feet; another gives that figure to the fitness center alone; the 2015 release said 28,000 for the village. Ask on a tour.',
  },
  {
    name: 'Tennis, pickleball and padel',
    body: 'Har-Tru clay tennis courts and a pickleball program. Tobias Clemens is Director of Racquets, Tennis and Padel. Jay Berger, once ranked No. 7 in the world, is Director of Athletics.',
    open: 'Court counts differ: 15 tennis courts on the club’s courts page, 16 on its promotional site, and three different pickleball counts. Padel is listed as coming soon. Twelve pickleball courts and padel are in the plan.',
  },
  {
    name: 'Clubs and the social calendar',
    body: 'Member-run clubs and interest groups, card rooms, lectures, trips and a full events calendar.',
    open: 'The club’s sites say “more than 20” groups in one place and “at least 40” in another.',
  },
]

export const AWARDS = 'The club reports a ranking of No. 43 among the top 150 country clubs in Platinum Clubs of America for 2025–26.'

// ── Location ─────────────────────────────────────────────────────────────

/** Road miles from the clubhouse by the fastest mapped route, rounded. Approximate; from a home add or subtract up to three miles inside the gates. */
export const DISTANCES: { to: string; miles: string }[] = [
  { to: 'Publix at Shoppes at Ibis, just outside the main gate on Northlake Boulevard', miles: 'About 2' },
  { to: 'Interstate 95 at Northlake Boulevard', miles: 'About 8½' },
  { to: 'Florida’s Turnpike at PGA Boulevard', miles: 'About 10' },
  { to: 'The Gardens Mall, Palm Beach Gardens', miles: 'About 11' },
  { to: 'Juno Beach Pier', miles: 'About 16' },
  { to: 'Clematis Street, downtown West Palm Beach', miles: 'About 16' },
  { to: 'President Donald J. Trump International Airport (formerly PBI)', miles: 'About 16' },
]

export const TRADE_OFFS: { title: string; body: string }[] = [
  {
    title: 'It is the western edge, on purpose',
    body: 'Ibis sits at the west end of Northlake Boulevard beside Grassy Waters Preserve, about 23 square miles of wetland that is the City of West Palm Beach’s water supply. The reward is open land and quiet on the south and east sides. The price is distance: the beach, downtown and the airport are each about 16 road miles from the clubhouse.',
  },
  {
    title: 'Northlake Boulevard is the way in and out',
    body: 'Almost every trip starts on Northlake. Drive it at the hours you would actually travel before you decide, in season if you can.',
  },
  {
    title: 'State Road 7 is not finished',
    body: 'The east gate opens to State Road 7, which today ends near Northlake. The state’s extension south toward Okeechobee Boulevard is not built. The Florida Department of Transportation’s schedule shows construction between 2028 and 2031 by segment, and the City of West Palm Beach has challenged the project. Do not buy on the assumption that it opens on any date.',
  },
  {
    title: 'The gates are a long way apart from some homes',
    body: 'The community runs more than three miles north to south. A home in The Preserve or Villagio is about three road miles from the clubhouse; one in Heritage Club is a short cart ride. The directory above gives the distance for every neighborhood.',
  },
]

// ── Neighborhood notes ───────────────────────────────────────────────────
// One hand-written line where the records show something a count cannot.
// Everything else in a directory card is generated from county data.

export const NEIGHBORHOOD_NOTES: Record<string, string> = {
  'egret-lakes': 'Shares one association with Egret Meadows and Egret Pointe: the county roll shows a single Egret homeowners association owning the common land of all three.',
  'egret-meadows': 'Shares one association with Egret Lakes and Egret Pointe. The MLS usually spells it “Egret Meadow”.',
  'egret-pointe': 'Shares one association with Egret Lakes and Egret Meadows. County street records spell it “Egret Point”.',
  'ibis-isle': 'Often written “Ibis Isles”. It has its own homeowners association, separate from Ibis Lakes next door on the same boulevard.',
  'eagles-isle': 'The smallest neighborhood and the largest typical lot. Written “Eagle Isle” on the association’s own records.',
  'the-grande': 'The largest neighborhood by home count, on Grande Boulevard and Sand Pine Lane.',
  'the-preserve': 'The south end, on Wildcat Run, Audubon Trace and Otter Drive, beside City of West Palm Beach preserve land. A few lots are still vacant on the county roll.',
  'the-woodlands': 'The newest homes in the sample, some built in the 2020s.',
  'orchid-reserve': 'A condominium. Ask for the association’s budget, reserve study and insurance summary.',
  'orchid-hammock': 'A condominium. Ask for the association’s budget, reserve study and insurance summary.',
  'larkspur-landing': 'Recorded as townhouses by the county. Ask what the association maintains.',
  'sandpiper-cove': 'Recorded as townhouses by the county. Ask what the association maintains.',
  herongate: 'The street is Heronwood Lane; the neighborhood is Herongate.',
}

export const TYPE_LABEL: Record<string, { label: string; plural: string; blurb: string }> = {
  estate: { label: 'Larger-lot single-family', plural: 'Larger-lot single-family neighborhoods', blurb: 'Typical lot of a third of an acre or more' },
  single: { label: 'Single-family', plural: 'Single-family neighborhoods', blurb: 'Detached homes on lots under a third of an acre' },
  townhouse: { label: 'Townhouse', plural: 'Townhouse neighborhoods', blurb: 'Recorded as townhouses by the county' },
  condo: { label: 'Condominium', plural: 'Condominium neighborhoods', blurb: 'Recorded as condominiums by the county' },
}

// ── Associations and cost of ownership ───────────────────────────────────

export const ASSOCIATIONS: { name: string; body: string }[] = [
  { name: 'The club', body: 'Owned by its members. Bills the membership contribution, dues, capital charges and what you spend there.' },
  { name: 'The Club at Ibis Property Owners’ Association', body: 'The master association for all 33 neighborhoods: gates, roads, common land and community rules. Bills its own assessment and a capital contribution when a home sells.' },
  { name: 'Your neighborhood’s association', body: 'Each of the 33 neighborhoods has its own association contact on the POA’s sheet. What it maintains and what it charges differ from one to the next, so there is no single “Ibis HOA fee”.' },
  { name: 'A condominium association', body: 'Orchid Reserve and Orchid Hammock only: the building, its insurance and its reserves.' },
]

export const COSTS: { group: string; items: { name: string; how: string }[] }[] = [
  {
    group: 'The club',
    items: [
      { name: 'Joining', how: 'The membership contribution for your category, from the club’s current schedule. We request it for you.' },
      { name: 'Each year', how: 'Operating dues, capital dues and the monthly capital improvement assessment. Ask which are fixed and for how long.' },
      { name: 'As you use it', how: 'Greens fees on Signature, the cart trail fee, guest fees, dining.' },
    ],
  },
  {
    group: 'The associations',
    items: [
      { name: 'Property owners’ association', how: 'The quarterly assessment and the capital contribution due at purchase.' },
      { name: 'Neighborhood association', how: 'Its assessment, what it covers (landscaping, roofs, painting, a neighborhood pool) and its reserves.' },
      { name: 'Condominium association', how: 'For the two Orchid neighborhoods: budget, reserve study, insurance, inspection reports.' },
      { name: 'Special assessments and transfer charges', how: 'Ask each association in writing, and read the estoppel letters.' },
    ],
  },
  {
    group: 'The home',
    items: [
      { name: 'Property tax', how: 'Estimate from your purchase price, not the seller’s bill: a sale resets the assessed value the next January 1. File for Homestead by March 1 if it is your permanent home.' },
      { name: 'Homeowners and windstorm insurance', how: 'A quote for the specific roof, openings and year built.' },
      { name: 'Flood insurance', how: 'Look up the address on FEMA’s map and price a policy even if a lender does not require one.' },
      { name: 'Upkeep', how: 'Roof, pool, landscaping and exterior, unless the neighborhood association covers them.' },
    ],
  },
]

export const DUE_DILIGENCE: { item: string; detail: string }[] = [
  { item: 'The membership terms for the address', detail: 'In writing from the membership office: whether it is required, which categories are open, and what you pay to join and each year.' },
  { item: 'The capital plan’s cost to you', detail: 'The monthly assessment, its term, and anything else approved or proposed. Ask the seller what is paid through closing.' },
  { item: 'Three sets of association papers', detail: 'Master association, neighborhood association and, for a condominium, the building: budgets, reserves, rules, minutes, estoppel letters.' },
  { item: 'Roof, windows and insurance', detail: 'Most homes here were built between 1991 and 2006. Get the roof’s age and permit, the wind mitigation report, and insurance quotes before your inspection period ends.' },
  { item: 'What is behind the lot', detail: 'Lake, fairway, preserve or a neighbor, and whether a cart path, tee or maintenance road is close. Visit at 7 a.m. and at dusk.' },
  { item: 'Leasing and guests', detail: 'The master and neighborhood rules on leasing, and whether a tenant or family member gets club privileges.' },
  { item: 'Construction near the home', detail: 'Whether work under the capital plan, or the Tradition Course renovation, is close to the lot and for how long.' },
  { item: 'For a condominium', detail: 'The milestone inspection and structural integrity reserve study if the building requires them, the master insurance policy and its deductible, reserves, pending assessments, and any litigation.' },
]

// ── Compare ──────────────────────────────────────────────────────────────

export interface CompareRow {
  name: string
  href?: string
  where: string
  golf: string
  membership: string
}

/** Rows state only what a primary source or one of our own verified guides says. "Confirm with the club" means we have not verified it. */
export const COMPARE: CompareRow[] = [
  { name: 'The Club at Ibis', where: 'West Palm Beach', golf: 'Three 18-hole courses (Jack, Jack II and Steve Nicklaus)', membership: 'Required; three categories' },
  { name: 'BallenIsles', href: '/communities/ballen-isles', where: 'Palm Beach Gardens', golf: 'Three 18-hole courses', membership: 'Mandatory; every new resident becomes a member' },
  { name: 'Mirasol', href: '/communities/mirasol', where: 'Palm Beach Gardens', golf: 'Two 18-hole courses', membership: 'Comes with the home and is mandatory' },
  { name: 'PGA National', href: '/communities/pga-national', where: 'Palm Beach Gardens', golf: 'Five courses at the resort', membership: 'Not required to own a home; confirm for the neighborhood' },
  { name: 'Eastpointe', where: 'Palm Beach Gardens', golf: 'Two 18-hole courses', membership: 'New owners must hold at least a resident social membership' },
  { name: 'Old Marsh', where: 'Palm Beach Gardens', golf: 'One 18-hole course by Pete Dye', membership: 'By invitation; confirm with the club' },
  { name: 'Panther National', href: '/communities/panther-national', where: 'Palm Beach Gardens', golf: 'One 18-hole course (Jack Nicklaus and Justin Thomas) and a nine-hole short course', membership: 'Required' },
  { name: 'Old Palm', where: 'Palm Beach Gardens', golf: 'One 18-hole course', membership: 'Confirm with the club' },
  { name: 'Frenchman’s Reserve', where: 'Palm Beach Gardens', golf: 'One 18-hole course', membership: 'Confirm with the club' },
  { name: 'Jupiter Country Club', href: '/communities/jupiter-country-club', where: 'Jupiter', golf: 'One 18-hole course, under a multi-year renovation', membership: 'Required' },
  { name: 'Admirals Cove', href: '/communities/admirals-cove', where: 'Jupiter', golf: '45 holes, with a marina', membership: 'Confirm for the property; the club’s public pages do not state the rule' },
]

export const COMPARE_NOTE =
  'What sets Ibis apart in this group: three courses for one membership, 33 neighborhoods across a wide price range, and a location farther west than any of the others. Fees are left out on purpose. They change yearly and we will request each club’s current schedule for you.'

// ── Photos ───────────────────────────────────────────────────────────────

// The club's own photographs, supplied by John Oliver. Each is credited to the club where it appears.
export type IbisPhoto = { src: string; alt: string; caption: string; width: number; height: number }

export const PHOTO_CREDIT = 'Photo: The Club at Ibis'

export const PHOTOS = {
  hero: {
    src: '/images/ibis/ibis-club-campus-aerial.jpg',
    alt: 'Aerial view of the club campus at Ibis: clubhouse, pool, courts, lakes and golf holes among the neighborhoods',
    caption: 'The club campus from the air, with the neighborhoods and golf holes around it.',
    width: 2000,
    height: 1333,
  },
  golf: [
    {
      src: '/images/ibis/ibis-golf-fairway-banyan.jpg',
      alt: 'A fairway at Ibis running past a large banyan tree toward a lake',
      caption: 'A fairway and lake on one of the three courses.',
      width: 1600,
      height: 1067,
    },
    {
      src: '/images/ibis/ibis-golf-lake-sunrise.jpg',
      alt: 'Sunrise over a lake and green on a golf course at Ibis, with the clouds reflected in the water',
      caption: 'Sunrise over a lake on the course.',
      width: 1600,
      height: 809,
    },
    {
      src: '/images/ibis/ibis-covered-range-sunrise.jpg',
      alt: 'The covered hitting bays on the practice range at Ibis at sunrise',
      caption: 'The covered hitting bays on the practice range.',
      width: 1600,
      height: 1199,
    },
  ],
  clubLife: [
    {
      src: '/images/ibis/ibis-clubhouse-exterior.jpg',
      alt: 'The front entrance of the clubhouse at Ibis, with palms and a flower bed in the drive circle',
      caption: 'The clubhouse entrance.',
      width: 1600,
      height: 1124,
    },
    {
      src: '/images/ibis/ibis-panache-dining.jpg',
      alt: 'Tables set for dinner in the Panache dining room at Ibis',
      caption: 'Panache, one of the club’s dining rooms.',
      width: 1600,
      height: 1162,
    },
    {
      src: '/images/ibis/ibis-bar-dining.jpg',
      alt: 'A bar and casual dining room at Ibis with club chairs and televisions',
      caption: 'A bar and casual dining room.',
      width: 1600,
      height: 1030,
    },
    {
      src: '/images/ibis/ibis-pool.jpg',
      alt: 'The resort pool at Ibis with loungers and the club buildings behind it',
      caption: 'The resort pool.',
      width: 1600,
      height: 1020,
    },
    {
      src: '/images/ibis/ibis-lap-pool.jpg',
      alt: 'The lap pool at Ibis lined with loungers and palms',
      caption: 'The lap pool.',
      width: 1600,
      height: 1067,
    },
    {
      src: '/images/ibis/ibis-fitness-floor.jpg',
      alt: 'Cardio machines along a curved wall of windows on the fitness floor at Ibis',
      caption: 'The fitness floor.',
      width: 1600,
      height: 1200,
    },
    {
      src: '/images/ibis/ibis-tennis-play.jpg',
      alt: 'Doubles play on a clay tennis court at Ibis with the sports building behind',
      caption: 'Tennis on the clay courts.',
      width: 1600,
      height: 1148,
    },
    {
      src: '/images/ibis/ibis-pickleball-aerial.jpg',
      alt: 'Aerial view of pickleball and tennis courts in play at Ibis',
      caption: 'Pickleball and tennis courts from the air.',
      width: 1600,
      height: 899,
    },
  ],
} satisfies { hero: IbisPhoto; golf: IbisPhoto[]; clubLife: IbisPhoto[] }

// ── FAQs ─────────────────────────────────────────────────────────────────

export const FAQS: { q: string; a: string }[] = [
  {
    q: 'Is club membership mandatory at Ibis?',
    a: 'Yes. Membership is required with an Ibis home, and listing agents mark Ibis homes “membership required” in the MLS. The club’s public pages do not print the rule with its exceptions, so get the membership office’s written terms for the address before you sign.',
  },
  {
    q: 'What are the membership categories at The Club at Ibis?',
    a: 'Three: Premier Golf, Signature Golf and Tennis. Premier Golf includes greens fees and books tee times five days ahead. Signature Golf pays a greens fee per round and books four days ahead. Tennis carries no member golf. Dining, fitness, spa, pools and social events come with all three.',
  },
  {
    q: 'How much are Ibis membership fees and dues?',
    a: 'We do not print them, because the club changes its schedule and a stale figure does more harm than none. The schedule has a one-time contribution, annual operating dues, annual capital dues and a monthly capital improvement assessment. Ask us and we will request the current schedule for the category you want.',
  },
  {
    q: 'Is the membership contribution refundable?',
    a: 'The schedule effective April 1, 2026 labels it non-refundable. Confirm the terms that would apply to you with the membership office.',
  },
  {
    q: 'Is there a waiting list for golf membership?',
    a: 'The club does not publish one. The fee schedule we read says to check with Membership on the availability of golf memberships, so ask before you make an offer, and ask what you would hold in the meantime.',
  },
  {
    q: 'How many neighborhoods are in Ibis?',
    a: 'Thirty-three. The club’s 2025 map and the property owners’ association contact sheet both list 33, and county plat records account for every one. All 33 are in the directory on this page.',
  },
  {
    q: 'How many homes are in Ibis?',
    a: 'County parcel records show about 1,860 homes in the 33 neighborhoods: mostly single-family, with two townhouse neighborhoods and two condominiums. The developer’s site says 1,870 residences plus 234 apartments; the apartments at Ibis Reserve are outside the 33 neighborhoods.',
  },
  {
    q: 'Which Ibis neighborhoods are closest to the clubhouse?',
    a: 'Heritage Club, Legend Club and Quail Meadow are a few tenths of a road mile away, and Falcon Green and Osprey Creek are under a mile. Sort the directory on this page by distance to see all 33.',
  },
  {
    q: 'Which Ibis neighborhoods have the largest lots?',
    a: 'By the county’s median lot size: Eagle’s Isle, The Preserve and Bay Pointe, followed by Herongate, Bent Creek and the three Egret neighborhoods. Filter the directory for larger-lot neighborhoods.',
  },
  {
    q: 'Are there condos or townhomes in Ibis?',
    a: 'Yes. Orchid Reserve and Orchid Hammock are condominiums. Larkspur Landing and Sandpiper Cove are recorded as townhouses by the county. Everything else is detached.',
  },
  {
    q: 'Who designed the golf courses at Ibis?',
    a: 'Jack Nicklaus designed the Legend Course and Jack Nicklaus II the Heritage Course, both opened in 1991. Steve Nicklaus designed the Tradition Course, completed in 2001.',
  },
  {
    q: 'Which Ibis golf course is the hardest?',
    a: 'On the club’s published numbers, the Legend: 7,442 yards from the back tees with a rating of 75.9 and a slope of 142. The Heritage is close behind at 75.8 and 142. The Tradition is rated 74.8 with a slope of 139.',
  },
  {
    q: 'What is the Ibis capital improvement plan?',
    a: 'A program the club puts at $60 million-plus (its January 2026 release said $63 million), approved by the membership. It covers a fitness expansion, a new spa, 12 pickleball courts, padel, a casual restaurant, a community building, and a renovation of the Tradition Course. Construction began on August 4, 2026.',
  },
  {
    q: 'Will there be an assessment for the capital plan?',
    a: 'The fee schedule effective April 1, 2026 carries a monthly capital improvement assessment. Whether anything further is approved or proposed is a question for the club, and it is one to ask in writing before you buy. Do not assume there will be none.',
  },
  {
    q: 'When will the Tradition Course close for renovation?',
    a: 'The club has not published closing or reopening dates. One article gives 2027. Ask the golf office, because a closed course tightens tee times on the other two.',
  },
  {
    q: 'Does Ibis have pickleball and padel?',
    a: 'Pickleball, yes, though the club’s own sites give different court counts, and the plan adds 12 courts. Padel is listed as coming soon on the club’s courts page; we have not confirmed that it is open.',
  },
  {
    q: 'How many tennis courts does Ibis have?',
    a: 'Fifteen Har-Tru courts on the club’s courts page; its promotional site says 16, counting one hard court.',
  },
  {
    q: 'Who teaches golf at Ibis?',
    a: 'Martin Hall is Director of Golf Instruction and has taught at Ibis since 1997. He was the PGA of America’s Teacher of the Year in 2008.',
  },
  {
    q: 'What does it cost to own a home in Ibis each year?',
    a: 'Add four things: the club, the master association, your neighborhood’s association, and the house itself (tax, insurance, upkeep). The neighborhood association differs from one neighborhood to the next, so there is no single figure. We will build the total for a specific address on request.',
  },
  {
    q: 'Is there one HOA fee for all of Ibis?',
    a: 'No. The property owners’ association bills every home, and each of the 33 neighborhoods has its own association with its own budget and its own list of what it maintains.',
  },
  {
    q: 'Is Ibis in West Palm Beach or Palm Beach Gardens?',
    a: 'West Palm Beach. Every home is inside the City of West Palm Beach on the county roll, in ZIP 33412, though the nearest shopping and most errands are along Northlake Boulevard toward Palm Beach Gardens.',
  },
  {
    q: 'How far is Ibis from the beach and the airport?',
    a: 'About 16 road miles from the clubhouse to Juno Beach Pier, and about 16 to the airport and to downtown West Palm Beach. Interstate 95 is about eight and a half miles east on Northlake Boulevard.',
  },
  {
    q: 'Does State Road 7 connect Ibis to Okeechobee Boulevard?',
    a: 'Not today. The state’s extension is planned, with construction shown between 2028 and 2031 by segment, and the City of West Palm Beach has challenged it. Buy for the roads that exist now.',
  },
  {
    q: 'What is Grassy Waters Preserve?',
    a: 'About 23 square miles of wetland owned by the City of West Palm Beach, next to Ibis. It supplies the city’s drinking water and has trails and a nature center off Northlake Boulevard. It is why the land south and east of Ibis is open.',
  },
  {
    q: 'What schools serve Ibis?',
    a: 'School assignment is by address and can change. Use the School District of Palm Beach County’s Find My School tool, linked in the costs section, for the home you are considering.',
  },
  {
    q: 'Can I rent out a home in Ibis?',
    a: 'Leasing is governed by the master association and by each neighborhood’s own rules, and they differ. Ask for both sets before you buy, and ask the club whether a tenant would have privileges.',
  },
  {
    q: 'Is the club member-owned?',
    a: 'Yes. The club passed from its developer to its members, which is why members vote on projects such as the current capital plan.',
  },
  {
    q: 'How is Ibis different from BallenIsles or Mirasol?',
    a: 'All three tie a club to the home. Ibis and BallenIsles each have three courses; Mirasol has two. Ibis is in West Palm Beach at the west end of Northlake Boulevard, farther from Interstate 95 and the beach than the two Palm Beach Gardens clubs.',
  },
  {
    q: 'How do I see a home in Ibis?',
    a: 'Choose “Arrange a Private Showing” in the form on this page and give us the address or listing link. Visitors must be cleared at the gate, so we set up access ahead of time.',
  },
]
