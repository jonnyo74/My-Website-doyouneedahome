// Bay Hill Estates, City of Palm Beach Gardens (West Palm Beach mailing address).
// Estates & acreage batch 1, rebuilt from the primary-source deep dive (Task 6c,
// 2026-12-15).
//
// Every claim here comes from docs/estates-acreage-research.md ("Bay Hill Estates",
// "Bay Hill deep dive (Task 6c)", "Comparison fields") or from the fact table
// (src/lib/estates/facts.ts). The quick facts are estateQuickFacts() output.
//
// Counts: 297 homesites (254 homes, 43 vacant). Tract R of Plat 2 (10.42 acres) is a
// tract inside the Pod 3 site plan, not a homesite; the build script excludes it
// (NOT_HOMESITES). The Pod 3 owner is "one developer and its principals"; no person
// or company is named for it (ruling R26).
//
// The Preserve at Bay Hill Estates: the City and the County treat it as Phase II of the
// same planned unit development. It has its own plat, association, page and listing
// scope, and the page says "Phase II" only beside its own plat and association. The
// City's joint PUD label is never used here. The map draws only the Stonewal Estates
// plats; The Preserve and Rustic Lakes are neutral context shading.
//
// Golf: the course is under construction. Copy never implies it is playable, dates
// every opening statement to the operator's page as read on December 15, 2026, and
// keeps the City's record (two administrative approvals complete, the clubhouse
// amendment in review). Whether owning a home brings any right, priority or obligation
// to join is a buyer question (rulings R22, R23). The operator's page and the resort
// owner's release are cited by name and shown without a link (src/lib/outbound.ts).
// PGA National is linked only as the operator's other courses.
//
// House rules: no dollar figures, no hedging wording, no club, operator or builder
// links, no school names. Horses: "a private stable is not a listed use in RL-3", then
// a question for the City and the declaration (ruling R11). Pod 3's standards and its
// sewer plan are stated for Pod 3 only. Septic statements carry their year or ask.

import { getEstate } from '../estates/facts.ts'
import { BAY_HILL_ESTATES_BOUNDARY } from '../estates/geometry/bay-hill-estates.ts'
import { PRESERVE_AT_BAY_HILL_ESTATES_BOUNDARY } from '../estates/geometry/preserve-at-bay-hill-estates.ts'
import { RUSTIC_LAKES_BOUNDARY } from '../estates/geometry/rustic-lakes.ts'
import { HUB_PATH, lifestyleLabel } from '../estates/hub.ts'
import { estateFactSources, estateJurisdictionRow, estateQuickFacts } from '../estates/quickFacts.ts'
import { ESTATE_SCOPES } from '../estates/scopes.ts'
import { SOURCES } from '../estates/sources.ts'
import { privateDirectoryHref, schoolsPlace } from '../schools.ts'
import type { LocalGuide } from './types.ts'

const SLUG = 'bay-hill-estates'
const SCOPES = ESTATE_SCOPES[SLUG]
const ESTATE = getEstate(SLUG)!
/** Hub category names, quoted: they are names, read mid-sentence. */
const CATEGORIES = ESTATE.lifestyles.map((l) => `“${lifestyleLabel(l.key)}”`)

const list = (items: string[]) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`)
/** The source list keys on the url, so each source appears once. */
const unique = (sources: { label: string; url: string }[]) => sources.filter((s, i) => sources.findIndex((x) => x.url === s.url) === i)

const COMPARE_PRESERVE = `${HUB_PATH}/bay-hill-estates-vs-preserve-at-bay-hill-estates`

export const BAY_HILL_ESTATES: LocalGuide = {
  slug: SLUG,
  name: 'Bay Hill Estates',
  citySlug: 'palm-beach-gardens',
  cityName: 'Palm Beach Gardens',
  // Structured data only: the parcel record's city is the mailing city, West Palm
  // Beach, ZIP 33412 (pao-parcels; research file, "Notes on the numbers").
  locality: 'West Palm Beach',
  postalCode: '33412',
  eyebrow: 'Palm Beach Gardens estate homes',
  h1: 'Bay Hill Estates Homes for Sale in Palm Beach Gardens',
  intro:
    'Bay Hill Estates is a guard-gated Palm Beach Gardens community where nearly every homesite is about an acre, so you have room to spread out. A golf course runs through it and is being rebuilt as Triple Stick Golf Club. County records show 297 homesites: 254 with a home, built from 1984 to 2024, and 43 vacant lots, 34 of them in the newest section. The mailing address is West Palm Beach, ZIP 33412.',
  meta: {
    title: 'Bay Hill Estates Homes for Sale, Palm Beach Gardens | Guide',
    description:
      'Bay Hill Estates homes for sale in Palm Beach Gardens: 297 homesites of about an acre, Triple Stick rebuild, Pod 3 new homesites, the association, zoning and utilities.',
  },
  dateModified: '2026-12-15',
  reviewedLabel: 'December 2026',
  hero: {
    src: '/images/bay-hill-estates/bay-hill-estates-aerial.jpg',
    width: 2000,
    height: 1140,
    alt: 'Aerial photograph of Bay Hill Estates: houses with pools along curving roads beside bare, re-graded golf course land with sand bunkers, two lakes and a wide stretch of woods',
    caption: 'Bay Hill Estates from above, in the southern part of the community, with the golf course land under reconstruction.',
    credit: 'Aerial: Palm Beach County, 2026',
  },
  // Quick facts after the listings, then the map section (template order, Task 6c).
  factsBelowListings: true,
  quickFacts: [...estateQuickFacts(SLUG), estateJurisdictionRow(SLUG)],
  listings: {
    scope: SCOPES.homes,
    noun: 'homes',
    areaNote:
      'These are listings the MLS files under the Bay Hill Estates and Stonewall Estates names, kept to the line of the four Stonewal Estates plats, Pod 3 included. The Preserve at Bay Hill Estates is filed under the same names; its homes are not shown here.',
    intro: 'Homes for sale in Bay Hill Estates. If none of them is right for you today, ask us to send you new ones as they come up.',
  },
  land: {
    scope: SCOPES.land,
    noun: 'lots',
    intro: 'Hoping to build? Lots and new homesites listed for sale in Bay Hill Estates show up here. County records show 43 vacant lots on the county roll as of December 14, 2026: 9 in the original sections and 34 in Pod 3, the newest one, held by one developer and its principals since 2023.',
  },
  sold: SCOPES.sold,
  soldNoun: 'homes',
  soldNote: 'No two of these homes compare exactly. Look at the lot, whether it touches the golf course land, and the age of the house: recorded years built run from 1984 to 2024, with a median of 1997.',
  sections: [
    {
      id: 'location',
      nav: 'Map',
      eyebrow: 'Where it sits',
      title: 'In Palm Beach Gardens, with a West Palm Beach 33412 mailing address',
      paragraphs: [
        'Bay Hill Estates meets Northlake Boulevard at its north end, and its guard gate is at 9100 Bay Hill Drive. Its neighbors include The Preserve at Bay Hill Estates and Rustic Lakes. Across Northlake to the north, west of Bay Hill Drive, is Avenir.',
        'The address can be confusing at first. You will see West Palm Beach, ZIP 33412, on mail and on county property records, but every homesite is inside the City of Palm Beach Gardens.',
        'For a sense of distance, Palm Beach Gardens City Hall is about 10.6 miles away, roughly 24 minutes by car without traffic. We suggest driving your own regular routes at the hour you would actually make them.',
      ],
      map: true,
      panels: [
        {
          title: 'Location records and how the distance was measured',
          paragraphs: [
            'The plat outline reaches to within about 17 meters of Northlake Boulevard at its north end and shares boundaries with The Preserve at Bay Hill Estates and Rustic Lakes. Avenir’s position comes from the bounds of its adopting ordinance.',
            'Municipal limits are from the county’s municipal map. The Property Appraiser’s records give West Palm Beach as the city because that is the mailing address; the City’s permit records use Palm Beach Gardens with the same ZIP. City Hall is at 10500 North Military Trail, and the drive time is a free-flow estimate.',
          ],
        },
      ],
      links: [
        { label: 'Palm Beach Gardens homes', href: '/communities/palm-beach-gardens', note: 'The city Bay Hill Estates has been part of since 2018' },
        { label: 'Avenir', href: '/communities/avenir', note: 'The development north of Northlake Boulevard' },
        { label: 'Private schools in north Palm Beach County', href: privateDirectoryHref(schoolsPlace(SLUG, 'palm-beach-gardens')!) },
      ],
    },
    {
      id: 'history',
      nav: 'History',
      eyebrow: 'How it came to be',
      title: 'It started as Stonewal Estates',
      paragraphs: [
        'The Bay Hill Estates story starts in 1983, when Palm Beach County approved a planned community here with a golf course and a first phase of 253 lots. It was recorded as Stonewal Estates, spelled with one L, and you will still run into that name on property paperwork.',
        'Homes went up over the decades that followed. A second phase got a revised plan in 2004 and is now The Preserve at Bay Hill Estates, next door.',
        'For most of that time this was county land. A referendum in March 2018 brought the area into Palm Beach Gardens, effective that same month.',
      ],
      panels: [
        {
          title: 'Approvals, names and annexation record',
          paragraphs: [
            'On September 13, 1983, Palm Beach County rezoned the land from AR to RE (Resolution R-83-1040) and approved a planned unit development on it (Resolution R-83-1041), with a first phase of 253 lots and a golf course among the areas the approval allowed to be cleared.',
            'The plats were recorded as Stonewal Estates, and the County’s 2004 resolution calls the development “Bayhill Estates (aka Stonewall PUD)”, with two Ls. The property owners association’s 2002 articles record its own former names, Stonewal Property Owners Association and The Estates Property Owners Association.',
            'In 2004 the County approved a revised master plan for the second phase on the petition of Lennar Homes (Resolution R-2004-2429). A 2010 amendment (Resolution R-2010-0442) lists the plats the development takes in, from the original Stonewal Estates plat to The Preserve’s.',
            'The area joined the City of Palm Beach Gardens under Ordinance 24, 2017, after a referendum on March 13, 2018, and the annexation took effect on March 24, 2018. City Ordinances 14 and 15, 2019 set its land use and zoning, Resolution 59, 2024 set the development’s setbacks and fences to the City’s RL-3 standards, and Resolution 46, 2025 approved the Pod 3 site plan.',
          ],
        },
      ],
    },
    {
      id: 'homes',
      nav: 'Homes and lots',
      eyebrow: 'What it is like',
      title: '297 homesites, nearly all one-acre lots',
      paragraphs: [
        'Space is the big difference here. The typical homesite is one acre, and the lots are unusually consistent in size. An acre gives you room for a pool, a yard and some breathing space from the neighbors.',
        'The homes are not all of one era. Recorded years built run from 1984 to 2024, with most from the 1990s, so you may tour an older house that is ready for your ideas and then a much newer one.',
        'A typical home has about 3,600 square feet of living area. Most are a single story, and most have a pool.',
        `On our estates and acreage hub, Bay Hill Estates is listed under ${list(CATEGORIES)}.`,
      ],
      points: [
        { title: 'Lot sizes', text: '289 of the 297 homesites measure 1.00 acre or more. The range runs from 0.99 to 1.36 acres.' },
        { title: 'Living area', text: 'About 2,400 to about 6,600 square feet, with a median of about 3,600.' },
        { title: 'One story and pools', text: 'Of the 254 homes, 225 are one story and 234 have a pool.' },
      ],
      panels: [
        {
          title: 'Homes by decade and lot measurements',
          paragraphs: [
            'Homes by recorded year built: 17 from the 1980s, 176 from the 1990s, 47 from the 2000s, 4 from the 2010s and 10 from the 2020s, with a median of 1997. The median homesite is 1.00 acre, half of all homesites fall between 1.00 and 1.05 acres, the smallest is 0.99 acre and the largest 1.36 acres, and about 97% measure 1.00 acre or more. The Property Appraiser’s records show no barn, stable or guest house on any lot.',
          ],
        },
        {
          title: 'Plats and how these counts were made',
          paragraphs: [
            'Bay Hill Estates is recorded on four plats under the name Stonewal Estates: the original plat at Plat Book 47, Page 12; Plat 2 at Plat Book 61, Page 3; Plat 3 at Plat Book 71, Page 133; and PUD Plat 3A at Plat Book 105, Page 57, the section the City calls Pod 3. The county records 297 homesites inside them: 254 with a home and 43 vacant, 9 of those in the original plats and 34 in Pod 3.',
            'Counts come from the Palm Beach County Property Appraiser’s parcel layer as edited on December 14, 2026. A homesite is a single-family or vacant residential parcel inside the plats; common areas, the gate tract, the golf land and Tract R are not homesites. Tract R of Plat 2, a 10.42-acre parcel the county codes as vacant, is a tract inside the Pod 3 site plan. A home is a homesite with a recorded year built. Living area, stories, pools and extra features come from the Property Appraiser’s record for each home, read on December 15, 2026. The four plats together measure 601.9 acres.',
            'Golf frontage and the course land’s area are measured from the county’s parcel outlines. A homesite counts as touching the course when its edge comes within about 5 meters of a golf parcel. The course land, about 105 acres inside the plats, is a geometry measurement too: the county’s own acreage field for that parcel does not cover the whole tract.',
          ],
        },
      ],
      links: [{ label: 'Palm Beach County estates and acreage hub', href: HUB_PATH }],
    },
    {
      id: 'triple-stick',
      nav: 'Triple Stick',
      eyebrow: 'Golf',
      title: 'Triple Stick Golf Club: a course being rebuilt',
      paragraphs: [
        'Golf is part of the landscape here: 194 of the 297 homesites touch the course land. That course is being rebuilt. The county’s 2026 aerial photos show bare, re-graded ground, so go and see for yourself what sits behind a home today.',
        'The new course will be Triple Stick Golf Club, a private club with limited membership run by PGA National Members Club: 18 holes, par 70, designed by Love Golf Design. On the operator’s page, as read on December 15, 2026, the rebuilt course was scheduled to open in late fall 2026, with the clubhouse anticipated in 2028.',
        'The City has approved the course renovation. The clubhouse plan was still in review as of December 15, 2026.',
      ],
      points: [
        { title: 'Your lot and the course', text: 'Ask whether the lot touches the golf land and how the rebuilt holes and paths will run beside it, and look at a current survey.' },
        { title: 'Construction', text: 'Ask what work remains on the course and the clubhouse, and what the schedule looks like when you buy.' },
      ],
      panels: [
        {
          title: 'City approvals and course ownership',
          paragraphs: [
            'The City’s records, as of December 15, 2026, show the course renovation approved administratively, under ADMN-26-01-0052 (complete February 27, 2026) and ADMN-26-04-0066 (complete May 19, 2026). The site-plan amendment for the clubhouse and two comfort stations, SPLA-26-10-0009, applied for on October 2, 2026, was still in review on that date.',
            'The course follows the routing of the former Estates Course. The course land, about 105 acres inside the plats, is recorded to HP Palm Beach Investment LP by a deed recorded January 27, 2025, the same owner of record as PGA National Resort’s courses. No Pod 3 lot touches the golf land. Of the 194 homesites that do, 190 have a home and 4 are vacant.',
          ],
        },
      ],
      links: [{ label: 'PGA National guide', href: '/communities/pga-national', note: 'The resort where the operator runs its other courses' }],
    },
    {
      id: 'membership',
      nav: 'Club and association',
      eyebrow: 'Membership',
      title: 'Golf membership, and the property owners association',
      paragraphs: [
        'There are two separate things to understand here. The first is the property owners association. For a lot subject to the declaration, membership is mandatory and goes with the lot.',
        'The second is the golf club. It is private, and its membership includes access to the PGA National courses. Do not assume a home here comes with a membership. Before you buy, ask the club and the association whether owning a home brings any right, priority or obligation to join.',
        'Please read the declaration and its amendments before you write an offer. They can govern what you build, add or keep on a lot, and can set rules of their own on top of the City’s zoning.',
      ],
      points: [
        { title: 'The gate', text: 'How are guests, deliveries and contractors let in at the Bay Hill Drive gate?' },
        { title: 'The club', text: 'What does the club say about Bay Hill homeowners, and what are its terms for anyone who joins?' },
        { title: 'Building and renovating', text: 'Do plans need the association’s approval, what do its standards cover (size, style, materials, setbacks) and how long does a review take?' },
        { title: 'Rules', text: 'What do the declaration and amendments say about rentals, outbuildings, fences, animals and vehicles?' },
        { title: 'Money', text: 'Ask for the budget, this year’s assessment and any special assessment, planned or under discussion. We do not print fee figures; ask us and we will request them.' },
      ],
      panels: [
        {
          title: 'Association and club records',
          paragraphs: [
            'The association’s amended and restated articles, filed with the state on February 22, 2002, make every record owner of a lot subject to the declaration a member, and tie membership to the lot so the two cannot be separated. The association of record is Bay Hill Estates Property Owners Association, Inc.; the City’s list shows it as Bay Hill Estates Property Associates, professionally managed. The county records the gate and private road tract at 9100 Bay Hill Drive under a former name, Estates Property Owners Association.',
            'The club details come from the operator’s page, which describes a private, non-equity club with an intentionally limited membership. Salamander Hotels & Resorts’ release of September 16, 2026 offered current PGA National members options to add access. Neither says anything about Bay Hill homeowners.',
          ],
        },
      ],
      inquiry: { type: 'ownership-costs', label: 'Request Current Ownership Costs' },
    },
    {
      id: 'preserve',
      nav: 'The Preserve',
      eyebrow: 'Next door',
      title: 'Bay Hill Estates and The Preserve at Bay Hill Estates',
      paragraphs: [
        'The names are close, and it is easy to mix them up. The City and the County treat The Preserve as Phase II of the same planned unit development as Bay Hill Estates, but it has its own recorded plat and its own homeowners association.',
        'The homes differ too. The Preserve was built from 2008 to 2016, on lots with a median of about 0.54 acre, about half the size of Bay Hill’s, and its median living area is about 4,100 square feet. If you want a newer house and less yard, look there too. It has its own guide.',
        'Do owners in one belong to, or pay into, the other’s association? Do the two share anything beyond the development approvals? Those are good questions for both associations.',
      ],
      panels: [
        {
          title: 'How the two are recorded and listed',
          paragraphs: [
            'The Preserve’s plat is at Plat Book 110, Page 16. The county records 194 homes there and no vacant lot. The MLS files listings from both communities under the same names, so the listings on this page are kept to the Stonewal Estates plats.',
          ],
        },
      ],
      links: [
        { label: 'The Preserve at Bay Hill Estates', href: '/communities/preserve-at-bay-hill-estates', note: 'Next door, on its own plat, with lots of about half an acre' },
        { label: 'Bay Hill Estates vs The Preserve at Bay Hill Estates', href: COMPARE_PRESERVE },
      ],
    },
    {
      id: 'pod-3',
      nav: 'Pod 3',
      eyebrow: 'New homesites',
      title: 'Room to grow: 34 new homesites in Pod 3',
      paragraphs: [
        'Bay Hill Estates still has room to grow. In July 2025, Palm Beach Gardens approved a revised plan for 34 single-family homesites in the newest section, known as Pod 3, each planned for at least an acre.',
        'Approved is not the same as built. The lots are vacant, and the City requires a new plat before any building permit for a house there. One developer and its principals have held the section since 2023.',
        'The Pod 3 plan also includes preserve areas, a playground and pavilions, an emergency gate at 120th Avenue North, and a sewer system planned for Pod 3 only.',
      ],
      points: [
        { title: 'What will be built', text: 'Ask who will build in Pod 3, what kind of homes, and when the new plat and first building permits are expected.' },
        { title: 'Which documents govern', text: 'Ask whether Pod 3 lots come under the Bay Hill declaration or a new one, and how the design guidelines are applied.' },
      ],
      panels: [
        {
          title: 'Pod 3 site plan and building standards',
          paragraphs: [
            'The section is recorded as PUD Plat 3A. On July 10, 2025, the City approved a revised site plan for Pod 3 in Resolution 46, 2025: 34 single-family sites on about 83 acres, with reconfigured lots, realigned roads, an upland preserve and a wetland preserve, an emergency entrance gate at 120th Avenue North, a playground, pavilions, and a mail kiosk or individual delivery.',
            'Pod 3’s approved standards apply to Pod 3 only: lots of at least 1 acre and at least 100 feet wide, lot coverage of up to 35%, and homes of up to 3 stories and 36 feet. In Pod 3, front setbacks are 25 feet, side setbacks the greater of 7.5 feet or 10% of the lot width, corner setbacks 20 feet and rear setbacks 10 feet.',
            'Pod 3 also has its own design guidelines, the Bayhill Estates Phase 3 Design Guidelines, with review by an architectural review committee. In Pod 3, homes of 5,000 square feet or more under air need NFPA 13D fire sprinklers, and the City requires a new plat for Pod 3 before any vertical building permit. The approved plans show a lift station and a force main for Pod 3 only.',
          ],
        },
      ],
    },
    {
      id: 'zoning',
      nav: 'Zoning and horses',
      eyebrow: 'What the land allows',
      title: 'Horses, barns and outbuildings',
      paragraphs: [
        'An acre lot can make you wonder about a horse, a barn or a detached garage. Do not assume. The City does not list a private stable as a use in this zoning, and the lots also fall under a planned unit development with its own approval.',
        'Before you fall for a plan, ask the City what that approval allows on the specific lot, and check the declaration. That goes for horses and other animals, a guest house, a workshop, or boat and RV storage.',
        'If horses are the main reason you are moving, look next door at Rustic Lakes, where the zoning does list a private stable.',
      ],
      panels: [
        {
          title: 'Zoning code and county building records',
          paragraphs: [
            'The City’s zoning map shows every Bay Hill Estates lot as RL-3, Residential Low Density, and the Property Appraiser’s records give RL-3 for every home. City Resolution 46, 2025 recites that Ordinances 14 and 15, 2019 placed Bay Hill Estates under a planned unit development (PUD) overlay, with RL-3 and Conservation zoning beneath it, and Resolution 59, 2024 set the development’s setbacks and fences to the City’s RL-3 standards.',
            'In the City Code’s use table (Sec. 78-159, Table 21), a private stable is a listed use only in the AR and AE districts; it is not a listed use in RL-3. Rustic Lakes is zoned AR and AE.',
            'For outbuildings, the county’s records show what has been built, not what is allowed: four homesites carry a second building, and none records a barn, stable or guest house.',
          ],
        },
      ],
      links: [{ label: 'Rustic Lakes', href: '/communities/rustic-lakes', note: 'Acreage next door where a private stable is a listed use' }],
    },
    {
      id: 'utilities',
      nav: 'Water and septic',
      eyebrow: 'Utilities',
      title: 'Water and septic: what to ask',
      paragraphs: [
        'Bay Hill Estates is in Palm Beach County Water Utilities’ service area.',
        'Do not assume an existing home is on sewer. As of the City’s 2017 review, the existing homes were on septic. For any particular house, ask whether it uses septic and when the system was last serviced, and have it inspected.',
        'The sewer system you may read about in the Pod 3 plans is for Pod 3 only.',
      ],
      points: [
        { title: 'Septic', text: 'Ask for the permit, age, last pumping and any repairs, and add an inspection during your inspection period.' },
        { title: 'Water', text: 'Ask for the county utility account for the address and, for an older home, the age and material of the service line.' },
        { title: 'Sewer plans', text: 'Ask whether a sewer connection is planned for the street, and what it would involve for the house.' },
      ],
      panels: [
        {
          title: 'Utility records',
          paragraphs: [
            'The county’s map of water service lines shows a line ending within 3 meters of 248 of the 254 homes, and the Florida Department of Health’s inventory lists all 254 as on public water, from utility records dated 2014 and 2017 (both checked December 15, 2026). The area is in the county utility’s service area, not Seacoast’s.',
            'As of the City’s 2017 annexation review, a resident question recorded the area as served by county water “on a voluntary basis”, with homes on septic fields, and the City Engineer’s 2017 map labelled it water and fire flow only, with septic, and no forced hookups. Whether a home has connected to sewer since is something to ask: the Health Department’s inventory, checked December 15, 2026, holds septic permits for 65 homes and no sewer record.',
            'For The Preserve, the County’s 2004 and 2010 conditions required a water and wastewater service commitment before permits, and recorded the development as inside the county utility’s service area.',
          ],
        },
      ],
    },
    {
      id: 'buying',
      nav: 'Before you buy',
      eyebrow: 'Our checklist',
      title: 'What to check before you make an offer',
      paragraphs: [
        'You have real choices here: an older house to renovate, a newer one, or a lot to build on. Whichever way you lean, read the declaration, building rules and the City’s approval for the development, ask for the septic records and, for many homesites, find out where the course runs.',
        'On a house, ask for permits on the roof, windows and any additions, a wind mitigation report and the age of the air conditioning. A survey shows where the lot lines, easements and setbacks fall, and where the lot meets the golf land. Planning to build in Pod 3? Check the new plat, the design guidelines and the sprinkler rule first.',
      ],
      points: [
        { title: 'The declaration', text: 'Read the recorded covenants and every amendment for building, outbuildings, animals, rentals and vehicles.' },
        { title: 'The course', text: 'See where the rebuilt course runs beside the lot, and get the club’s answer on any right, priority or obligation to join.' },
        { title: 'The house', text: 'Permits, septic records, roof, windows, air conditioning and a full inspection.' },
      ],
      links: [{ label: 'Palm Beach County home insurance rates', href: '/blog/palm-beach-county-home-insurance-rates-2026' }],
    },
    {
      id: 'compare',
      nav: 'Similar communities',
      eyebrow: 'Large-lot communities nearby',
      title: 'Similar large-lot communities in Palm Beach Gardens',
      paragraphs: [
        'Like the space but want to look around? Steeplechase, further east on Northlake Boulevard, is also guard-gated, has lots with a median of 1.07 acres and homes from 1981, and has no golf course inside it. Next to it, Horseshoe Acres has larger lots; ask how its entrances work. Rustic Lakes, next door to Bay Hill, has lots of about five acres.',
        'Our comparisons put them side by side.',
      ],
      links: [
        { label: 'Steeplechase', href: '/communities/steeplechase', note: 'Guard-gated acre lots further east on Northlake Boulevard' },
        { label: 'Horseshoe Acres', href: '/communities/horseshoe-acres', note: 'Larger lots beside Steeplechase' },
        { label: 'Steeplechase vs Bay Hill Estates', href: `${HUB_PATH}/steeplechase-vs-bay-hill-estates` },
        { label: 'Bay Hill Estates vs The Preserve at Bay Hill Estates', href: COMPARE_PRESERVE },
        { label: 'Estates without mandatory golf membership', href: `${HUB_PATH}/estates-without-mandatory-golf-membership` },
        { label: 'All estate and acreage communities', href: HUB_PATH },
      ],
    },
  ],
  sell: {
    title: 'Selling a Bay Hill Estates home',
    paragraphs: [
      'Homes on similar lots here can be very different houses, so the details of yours matter. We can help you price it against the right sales and get the paperwork ready for a buyer who is lining up insurance and a septic inspection.',
    ],
    points: [
      { title: 'The lot', text: 'Acreage, whether it touches the golf land, any water or preserve behind it, and a current survey.' },
      { title: 'Documents', text: 'Permits, septic records, a wind mitigation report and the association’s documents.' },
      { title: 'Updates', text: 'Roof, impact windows and doors, air conditioning, kitchen and baths, with dates.' },
      { title: 'Comparable sales', text: 'Sales from inside Bay Hill Estates, adjusted for the lot, the course, age and condition.' },
    ],
  },
  related: [
    { label: 'The Preserve at Bay Hill Estates', href: '/communities/preserve-at-bay-hill-estates', note: 'Next door, on its own plat, with lots of about half an acre' },
    { label: 'Steeplechase', href: '/communities/steeplechase', note: 'Guard-gated acre lots further east on Northlake Boulevard' },
    { label: 'Horseshoe Acres', href: '/communities/horseshoe-acres', note: 'Larger lots beside Steeplechase' },
    { label: 'Rustic Lakes', href: '/communities/rustic-lakes', note: 'Lots of about five acres beside Bay Hill Estates' },
    { label: 'Palm Beach Gardens homes', href: '/communities/palm-beach-gardens' },
    { label: 'Palm Beach County estates and acreage', href: HUB_PATH },
  ],
  reading: [
    { label: 'Best neighborhoods in Palm Beach Gardens', href: '/blog/best-neighborhoods-in-palm-beach-gardens-florida' },
    { label: 'Cost of living in Palm Beach Gardens', href: '/blog/cost-of-living-in-palm-beach-gardens-florida' },
  ],
  faqs: [
    {
      q: 'How many homes are in Bay Hill Estates?',
      a: 'County records show 297 homesites: 254 with a home, built from 1984 to 2024, and 43 vacant on the county roll as of December 14, 2026, 9 of them in the original sections and 34 in Pod 3, the newest one.',
    },
    {
      q: 'How big are the lots in Bay Hill Estates?',
      a: 'The typical homesite is one acre (the median is 1.00), and half of all homesites are between 1.00 and 1.05 acres. The smallest is 0.99 acre and the largest 1.36 acres, and 289 of the 297 measure 1.00 acre or more.',
    },
    {
      q: 'Is there a golf course in Bay Hill Estates?',
      a: 'Yes, and it is being rebuilt. The course runs through the community and 194 of the 297 homesites touch its land, 190 of them with a home. It will be Triple Stick Golf Club, run by PGA National Members Club.',
    },
    {
      q: 'When will the Triple Stick course be finished?',
      a: 'The operator’s page, as read on December 15, 2026, gave late fall 2026 for the rebuilt course to open and 2028 for the clubhouse. On that date, the City’s records showed the clubhouse plan still in review.',
    },
    {
      q: 'Does owning a Bay Hill Estates home come with a Triple Stick membership?',
      a: 'Please do not assume so. Neither the operator’s page nor the resort owner’s September 16, 2026 release says anything about Bay Hill homeowners. Ask the club and the association whether owning a home brings any right, priority or obligation to join.',
    },
    {
      q: 'Who owns the golf course land?',
      a: 'The county records the course land, about 105 acres inside the neighborhood, to HP Palm Beach Investment LP, by a deed recorded January 27, 2025. PGA National Members Club runs the club.',
    },
    {
      q: 'Is membership in the Bay Hill Estates association mandatory?',
      a: 'For a lot subject to the declaration, membership is mandatory and goes with the lot. The association is Bay Hill Estates Property Owners Association, Inc. We do not print fee figures; ask us and we will request them.',
    },
    {
      q: 'Is Bay Hill Estates gated?',
      a: 'Yes. The City’s list of associations, in an entry updated in April 2026, records a guard gate at 9100 Bay Hill Drive, staffed around the clock. Ask how guests and contractors are admitted.',
    },
    {
      q: 'Is Bay Hill Estates in Palm Beach Gardens or West Palm Beach?',
      a: 'Every homesite is in the City of Palm Beach Gardens. The mailing address is West Palm Beach, ZIP 33412, which is why county property records show that city. The area joined Palm Beach Gardens on March 24, 2018.',
    },
    {
      q: 'When was Bay Hill Estates built?',
      a: 'The County approved the community in 1983, with a first phase of 253 lots recorded as Stonewal Estates. Homes went up over the following decades: recorded years built run from 1984 to 2024, and 176 of the 254 homes date from the 1990s.',
    },
    {
      q: 'What are the homes in Bay Hill Estates like?',
      a: 'The median living area is about 3,600 square feet, ranging from about 2,400 to about 6,600. Of the 254 homes, 225 are one story and 234 have a pool.',
    },
    {
      q: 'What is Pod 3 in Bay Hill Estates?',
      a: 'It is the newest section, with 34 vacant lots. In July 2025 the City approved a revised plan for it, and a new plat is required before any building permit for a house there. The lots have been held by one developer and its principals since 2023.',
    },
    {
      q: 'Can I build a new home in Bay Hill Estates?',
      a: 'There are vacant lots: 43 on the county roll as of December 14, 2026, 9 in the original sections and 34 in Pod 3. Pod 3 has its own approved standards and design review. Elsewhere, read the declaration and ask the City what is allowed on the lot.',
    },
    {
      q: 'Is Bay Hill Estates on public water and sewer?',
      a: 'It is in the Palm Beach County Water Utilities service area. As of the City’s 2017 review the existing homes were on septic, so ask for the records on the home you are considering. The sewer system in the approved plans is for Pod 3 only.',
    },
    {
      q: 'Can I keep horses in Bay Hill Estates?',
      a: 'Do not count on it without checking. A private stable is not a listed use in RL-3, the zoning on every lot, and the lots also sit under a planned unit development. Ask the City what that approval permits, and check the declaration.',
    },
    {
      q: 'Is The Preserve part of Bay Hill Estates?',
      a: 'The City and the County treat The Preserve as Phase II of the same planned unit development, but it has its own recorded plat and its own homeowners association, and it has its own guide.',
    },
  ],
  sources: unique([
    {
      label: 'Palm Beach County recorded plats: Stonewal Estates, Plat Book 47, Page 12; Plat 2, Plat Book 61, Page 3; Plat 3, Plat Book 71, Page 133; PUD Plat 3A, Plat Book 105, Page 57',
      url: SOURCES['pbc-plats'].url,
    },
    ...estateFactSources(SLUG),
    SOURCES['pao-details'],
    SOURCES['pao-course-parcel'],
    SOURCES['pao-gate-tract'],
    SOURCES['sunbiz-bhe-poa'],
    SOURCES['pbc-r-83-1040'],
    SOURCES['pbc-r-83-1041'],
    SOURCES['pbc-r-2004-2429'],
    SOURCES['pbc-r-2010-0442'],
    SOURCES['pbg-annex-2017'],
    SOURCES['pbg-res-59-2024'],
    SOURCES['pbg-res-46-2025'],
    SOURCES['pbg-pod3-site-plan'],
    SOURCES['pbg-energov'],
    SOURCES['pbg-zoning-map'],
    // "a private stable is a listed use only in the AR and AE districts".
    SOURCES['pbg-code-78-159'],
    SOURCES.flwmi,
    SOURCES['pbc-aerial-2026'],
    SOURCES['triple-stick'],
    SOURCES['salamander-pga-2026-09-16'],
  ]),
  disclaimer:
    'Last verified December 15, 2026. Counts, lot sizes, years built, living areas, roads and utility records are from public records retrieved in December 2026; the parcel layer was last edited December 14, 2026. The course and club details are the operator’s, as its page read on December 15, 2026, and can change; the course land’s area and the golf frontage are measured from parcel outlines. The drive time is a free-flow estimate. Association rules, assessments and security arrangements are set by the association and its recorded documents, and zoning by the City: review them for the home you are considering.',
  map: {
    description: 'Map of the Bay Hill Estates plat boundary in Palm Beach Gardens, with the neighboring Preserve at Bay Hill Estates and Rustic Lakes outlines shaded',
    caption: 'The outline is the four recorded Stonewal Estates plats, which are Bay Hill Estates, Pod 3 included. The shaded areas are The Preserve at Bay Hill Estates, on its own plat, and Rustic Lakes.',
    attribution: 'Boundaries: Palm Beach County plat outlines',
    boundary: BAY_HILL_ESTATES_BOUNDARY,
    zones: [
      { label: 'The Preserve at Bay Hill Estates (its own plat and association)', rings: PRESERVE_AT_BAY_HILL_ESTATES_BOUNDARY, tone: 'context' },
      { label: 'Rustic Lakes (a separate community)', rings: RUSTIC_LAKES_BOUNDARY, tone: 'context' },
    ],
  },
}
