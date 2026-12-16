// Rustic Lakes, City of Palm Beach Gardens (West Palm Beach mailing address).
// Estates & acreage batch 1 (2026-12-15).
//
// Every claim here comes from docs/estates-acreage-research.md ("Rustic Lakes",
// "Comparison fields") or from the fact table (src/lib/estates/facts.ts). The quick
// facts are estateQuickFacts() output. Left out, per the research file's "Not on the
// page" list: a gate (no City or County record states one, so the page never calls
// it gated and asks instead), the association's legal name and status (whether one is
// active for a lot is asked, never stated, and the City's association list is not cited), who owns the
// roads, well or county water for a given lot, recorded covenants, the developer and
// history, and the listing-site acreage range.
//
// The community has no recorded plat. Its outline and counts are inferred from the
// county's legal descriptions ("Kramers Sub", unrecorded), so they are approximate:
// the copy says "about" and says plainly that the edge comes from parcel records.
// No plat book and page is cited, not even the small recorded replat inside it.
// Of the 9 lots with no recorded home, the land-use codes class only 4 as vacant;
// the page states the two figures separately and never as "4 vacant lots".
//
// Ylopo files Rustic Lakes in a "Pineapple Park / Ibis" neighbourhood with Bay Hill
// Estates and Ibis; the page never treats it as part of Ibis. The map draws only its
// own outline; Bay Hill Estates and The Preserve are neutral context shading.
//
// House rules: no dollar figures, no hedging wording, no club or builder links, no
// school names. The stable rules are stated as Sec. 78-159 and note 75 state them;
// covenants are a buyer question. Septic statements carry the 2017 date or ask.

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

const SLUG = 'rustic-lakes'
const SCOPES = ESTATE_SCOPES[SLUG]
const ESTATE = getEstate(SLUG)!
/** Hub category names, quoted: they are names, read mid-sentence. */
const CATEGORIES = ESTATE.lifestyles.map((l) => `“${lifestyleLabel(l.key)}”`)
/** The technical fold-out under a section (editorialRules HOW_WE_KNOW). */
const HOW_WE_KNOW = 'How we know'

const list = (items: string[]) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`)

export const RUSTIC_LAKES: LocalGuide = {
  slug: SLUG,
  name: 'Rustic Lakes',
  citySlug: 'palm-beach-gardens',
  cityName: 'Palm Beach Gardens',
  // Structured data only: the parcel record's city is the mailing city, West Palm
  // Beach, ZIP 33412 (pao-parcels; research file, "Notes on the numbers").
  locality: 'West Palm Beach',
  postalCode: '33412',
  // "Agricultural", not "equestrian": the zoning lists a private stable with conditions, not equestrian rights.
  eyebrow: 'Palm Beach Gardens agricultural acreage',
  h1: 'Rustic Lakes Homes for Sale in Palm Beach Gardens',
  intro:
    'Looking for room to spread out? Rustic Lakes is a neighborhood of about 68 lots, typically around five acres each, just south of Northlake Boulevard. It sits in the City of Palm Beach Gardens, with a West Palm Beach mailing address. Its agricultural zoning allows private stables under certain conditions, and the homes range from 1973 to 2019.',
  meta: {
    title: 'Rustic Lakes Homes for Sale, Palm Beach Gardens | Acreage Guide',
    description:
      'Rustic Lakes homes for sale: about five acres a lot in Palm Beach Gardens, a private stable allowed with conditions, what to ask about wells and septic, and recent sales.',
  },
  dateModified: '2026-12-16',
  reviewedLabel: 'December 2026',
  authorNote: 'John Oliver has lived in Palm Beach County since 2007 and Palm Beach Gardens since 2009.',
  heroFacts: [
    { label: 'Lots', value: 'About 68, median 4.99 acres' },
    { label: 'Homes built', value: '1973 to 2019' },
    { label: 'Horses', value: 'Private stable, with conditions' },
    { label: 'Golf', value: 'No course inside' },
  ],
  hero: {
    src: '/images/rustic-lakes/rustic-lakes-aerial.jpg',
    width: 2000,
    height: 1140,
    alt: 'Aerial photograph of Rustic Lakes: houses on large, open lots with long driveways, several ponds, stands of woods, rows of planted trees and a sports court, along straight rural roads',
    caption: 'Rustic Lakes from above, in the northern part of the community.',
    credit: 'Aerial: Palm Beach County, 2026',
  },
  factsBelowListings: true,
  quickFacts: [...estateQuickFacts(SLUG), estateJurisdictionRow(SLUG)],
  listings: {
    scope: SCOPES.homes,
    noun: 'homes',
    areaNote:
      'These are listings the MLS files under the Rustic Lakes name in West Palm Beach or Palm Beach Gardens, kept to the community’s outline. The MLS also has a Rustic Lakes in Miami; its listings are not shown here.',
    intro: 'Homes for sale in Rustic Lakes right now. With only about 59 homes here, there may be none at the moment, so ask us to send you the next one when it lists.',
  },
  land: {
    scope: SCOPES.land,
    noun: 'lots',
    intro: 'Land listed for sale in Rustic Lakes. County records show a home on about 59 of the roughly 68 lots; a lot with no recorded home is not necessarily for sale, so ask us to watch for listings.',
  },
  sold: SCOPES.sold,
  soldNoun: 'homes',
  soldNote: 'When you look at a sale, compare the acreage, the age of the house and whether it uses a well or county water. Homes here were built from 1973 to 2019.',
  sections: [
    {
      id: 'homes',
      nav: 'Living here',
      eyebrow: 'The land and the homes',
      title: 'Living in Rustic Lakes: room to spread out',
      paragraphs: [
        'This is a neighborhood built around land. From above you see houses on large, open lots, long driveways, ponds, stands of woods and straight, rural-feeling roads. Daily life here comes with more ground to look after than a typical subdivision.',
        'The typical lot is about five acres. By the county’s figures, half of them fall between 4.21 and 5.00 acres, the smallest is 2.00 acres and the largest 11.35. Think about what you would do with that much ground, and also who will mow it, fence it and keep the drainage working.',
        'The houses were not built all at once. They date from 1973 to 2019, so you might tour a 1970s house you can make your own one day and a much newer one the next. County records show a home on about 59 of the roughly 68 lots, and about 9 with no recorded home.',
        `On our estates and acreage hub, Rustic Lakes is listed under ${list(CATEGORIES)}. A category is a starting point for comparing, not a sign that any lot is for sale.`,
      ],
      panels: [
        {
          title: HOW_WE_KNOW,
          paragraphs: [
            'Rustic Lakes has no recorded plat, so the outline and counts on this page come from county parcel records and are approximate. The county’s legal descriptions place its lots in the east half of Section 23, Township 42, Range 41, as shown on an unrecorded plat called Kramers Sub, with one small recorded replat of two lots inside it.',
            'The outline joins every parcel in that half section that carries no plat name, plus the recorded replat, about 68 parcels and about 329 acres in all. Eleven of those parcels run into a strip of Section 24 west of an agreement line, which is why the outline measures about 329 acres rather than the roughly 320 of a half section. One agricultural parcel at the south end is left out, because its own description places it south of the Kramers Sub.',
            'Counts come from the Palm Beach County Property Appraiser’s parcel layer as edited on December 14, 2026. By the county’s figures, the median lot is 4.99 acres. A home is a lot with a recorded year built; a lot without one counts as vacant.',
            'By the county’s land-use codes for the lots counted here, 52 are single-family, 4 are vacant land and 12 carry an agricultural classification, three of them equestrian; those are property-tax classifications, not zoning permissions. Because a lot without a recorded year built counts as vacant in our figures, our count of about 9 lots without a home is higher than the four lots the land-use codes class as vacant.',
          ],
        },
      ],
      links: [{ label: 'Palm Beach County estates and acreage hub', href: HUB_PATH }],
    },
    {
      id: 'zoning',
      nav: 'Horses and zoning',
      eyebrow: 'Horses',
      title: 'Thinking about bringing your horses?',
      paragraphs: [
        'Rustic Lakes is worth exploring. The City’s agricultural zoning here allows a private stable for your own horses under certain conditions, including that it be an addition to a single-family home with 12 stalls or fewer.',
        'The zoning is only part of the answer, and a big lot alone does not settle it. Deed restrictions or covenants recorded against a property can limit animals, barns and fences further. Ask for them before you count on keeping horses on a particular lot.',
        'Boarding or training other people’s horses is a bigger step with its own rules, including lot size and road frontage. If that is your plan, tell us early so you only spend time on land that could work.',
      ],
      pointsHeading: 'What to check',
      points: [
        { title: 'Restrictions', text: 'Any recorded deed restrictions or covenants for the lot, any amendments, and who enforces them.' },
        { title: 'An existing barn', text: 'Permits for any barn, stalls, arena or fencing, and the number of stalls.' },
        { title: 'Commercial use', text: 'For boarding or training, the lot’s acreage and road frontage, and the City’s review for the district.' },
      ],
      panels: [
        {
          title: HOW_WE_KNOW,
          paragraphs: [
            'Of the lots counted here, the City’s zoning map puts 63 in AR, Agricultural Residential. The other five, all on 81st Court North, fall in its AE, Agricultural Estate, area, though some of their center points land on a map label rather than the district’s shading.',
            'In the City Code’s use table (Sec. 78-159, Table 21), a private stable is a permitted use in both districts, and is listed in no other. Note 75(b) to the table says a private stable, for horses owned by the occupants or owners of the premises, may be permitted as an accessory to a single-family home with 12 stalls or fewer.',
            'A commercial stable, for breeding, boarding or training horses not necessarily owned by its owners or operators, is also listed under note 75(a): permitted in AR and a major conditional use in AE, on a lot of at least five acres with at least 100 feet of road frontage. By the county’s figures, at least half the lots here are under five acres, so check the survey before planning one.',
          ],
        },
      ],
    },
    {
      id: 'location',
      nav: 'Location and map',
      eyebrow: 'Where it sits',
      title: 'Just south of Northlake Boulevard',
      paragraphs: [
        'Rustic Lakes sits about 600 feet south of Northlake Boulevard. Its neighbors are Bay Hill Estates and The Preserve at Bay Hill Estates, which share its boundaries, and the Ibis plats to the west. Each is a separate community.',
        'You are in the City of Palm Beach Gardens, even though your mail will say West Palm Beach, ZIP 33412.',
        'Palm Beach Gardens City Hall, at 10500 North Military Trail, is about 9.4 miles away, roughly 19 minutes by car without traffic. Before you fall in love with a property, drive your own daily trips at the hours you would make them.',
      ],
      map: true,
      links: [
        { label: 'Bay Hill Estates', href: '/communities/bay-hill-estates', note: 'The separate community next door, on its own plats' },
        { label: 'The Preserve at Bay Hill Estates', href: '/communities/preserve-at-bay-hill-estates', note: 'The separate community next door, on its own plat' },
        { label: 'Ibis', href: '/communities/ibis', note: 'A separate community to the west' },
        { label: 'Private schools in north Palm Beach County', href: privateDirectoryHref(schoolsPlace(SLUG, 'palm-beach-gardens')!) },
      ],
    },
    {
      id: 'history',
      nav: 'History',
      eyebrow: 'The story so far',
      title: 'How Rustic Lakes grew, one house at a time',
      paragraphs: [
        'Rustic Lakes was never laid out on a recorded plat, unlike its neighbors Bay Hill Estates and The Preserve. The county still describes its lots by an older layout that was never recorded. The earliest recorded home dates to 1973, and building carried on, house by house, through 2019.',
        'A newer chapter came in October 2017, when the City of Palm Beach Gardens held a town hall on annexing Rustic Lakes along with Bay Hill Estates and The Preserve. One question residents raised tells you a lot about the place: could they keep their horses, goats and pigs? Today every lot is inside the city.',
      ],
    },
    {
      id: 'association',
      nav: 'Roads and restrictions',
      eyebrow: 'Before you write an offer',
      title: 'Deed restrictions, roads and entrances',
      paragraphs: [
        'With acreage, the paperwork matters as much as the house. Ask whether an association is active for the lot, ask for its documents if there is one, and ask for any recorded deed restrictions. Read them early: they can shape what you build, add or keep on the property.',
      ],
      pointsHeading: 'What to check',
      points: [
        { title: 'Association', text: 'Whether an association is active for the lot, its documents, and whether membership comes with the lot.' },
        { title: 'Roads', text: 'Who owns and maintains the streets, and how repairs are decided and paid for.' },
        { title: 'Entrances', text: 'Whether there is a gate at any entrance, whether it is kept closed, and who runs it.' },
        { title: 'Building and renovating', text: 'Whether plans need anyone’s approval under the recorded restrictions, and what the standards cover.' },
        { title: 'Money', text: 'Whether any association or road charge applies to the lot, what it covers, and whether a special assessment is planned. Ask us and we will request the current amounts.' },
      ],
      inquiry: { type: 'ownership-costs', label: 'Request Current Ownership Costs' },
    },
    {
      id: 'utilities',
      nav: 'Wells and septic',
      eyebrow: 'Utilities',
      title: 'Water and septic: check each property',
      paragraphs: [
        'Out here, do not assume one home is set up like the next. Health Department records list some homes on private wells and some on public water. Ask which one serves the address you like today.',
        'Ask about wastewater too. When the City reviewed the area in 2017, it showed Rustic Lakes on wells and septic. For any home you consider, ask for the septic permit and service history, and have the system inspected.',
      ],
      pointsHeading: 'What to check',
      points: [
        { title: 'Water', text: 'Whether the home is on a private well or county water; for a well, its permit, age and a recent water test.' },
        { title: 'Septic', text: 'Permit, age, last pumping and any repairs, plus an inspection during your inspection period.' },
        { title: 'Connection', text: 'Whether county water or sewer could reach the address, and what connecting would involve.' },
      ],
      panels: [
        {
          title: HOW_WE_KNOW,
          paragraphs: [
            'Rustic Lakes is inside Palm Beach County Water Utilities’ service area, but a service area is not a connection. As of the City’s 2017 review, the City Engineer’s map for the annexation labelled the Rustic Lakes area as on water wells with septic, and the same slide stated that no owner would be forced to connect.',
            'The Florida Department of Health’s inventory, checked December 15, 2026, holds well records for 7 homes and public water records for 6; for the rest it gives an estimate or no grade at all. The same inventory holds septic permits for 28 homes, so ask the seller for the records on the home you are considering.',
          ],
        },
      ],
    },
    {
      id: 'buying',
      nav: 'Before you buy',
      eyebrow: 'Buyer questions',
      title: 'What to check before you buy',
      paragraphs: [
        'Start with how you want to live. Do you want an older house to update, a newer one, or land to build on? Homes here date from 1973 to 2019. For any lot, ask what the zoning, any recorded restrictions, drainage and septic rules allow before you plan a house.',
        'Whichever it is, ask for permits on the roof, windows, additions and any barn or outbuilding, a wind mitigation report and the age of the air conditioning. A current survey shows where the lot lines, setbacks and any road or utility easements fall.',
        'Then ask for any recorded restrictions and the well and septic records, and check the zoning for that lot. We are glad to help you work through them.',
      ],
      links: [{ label: 'Palm Beach County home insurance rates', href: '/blog/palm-beach-county-home-insurance-rates-2026' }],
    },
    {
      id: 'compare',
      nav: 'Compare',
      eyebrow: 'Weighing your options',
      title: 'Rustic Lakes next to its neighbors',
      paragraphs: [
        'If land is what you are after, start with acreage. Of the five Northlake Boulevard estate communities in our guides, Rustic Lakes has by far the largest lots, and it is the only one in an agricultural zoning district, where the City Code lists a private stable. Bay Hill Estates and The Preserve sit under a development approval that governs their uses, so whether a stable is allowed there is a question for the City. There is no golf course inside Rustic Lakes.',
        'Bay Hill Estates, next door, is guard-gated on lots with a median of 1.00 acre, and a golf course is being rebuilt through it; as of December 2026 its operator says the course opens in late fall 2026, with the clubhouse anticipated in 2028. The Preserve at Bay Hill Estates, also next door, has lots with a median of 0.54 acre and homes from 2008 to 2016. Further east, Horseshoe Acres and Steeplechase sit on lots of about an acre, zoned for residential estates, where a private stable is not a listed use.',
      ],
      links: [
        { label: 'Estates without an on-site golf course', href: `${HUB_PATH}/estates-without-mandatory-golf-membership` },
        { label: 'All estate and acreage communities', href: HUB_PATH },
      ],
    },
  ],
  sell: {
    title: 'Selling a Rustic Lakes home',
    paragraphs: [
      'Thinking of selling? Your land is a big part of the story, and we want buyers to see it. We look at your acreage, any barn or outbuildings, your water setup, the age of the house and your updates. Having the paperwork ready helps a buyer who is also lining up insurance, a well test and a septic inspection.',
    ],
    points: [
      { title: 'The land', text: 'Acreage, a current survey, easements, fencing, and any barn or stalls with their permits.' },
      { title: 'Documents', text: 'Permits, well and septic records, a wind mitigation report and any recorded restrictions.' },
      { title: 'Updates', text: 'Roof, impact windows and doors, air conditioning, kitchen and baths, with dates.' },
      { title: 'Comparable sales', text: 'Sales from inside Rustic Lakes, adjusted for acreage, age and condition.' },
    ],
  },
  related: [
    { label: 'Bay Hill Estates', href: '/communities/bay-hill-estates', note: 'Lots of about an acre next door, on their own plats' },
    { label: 'The Preserve at Bay Hill Estates', href: '/communities/preserve-at-bay-hill-estates', note: 'Lots of about half an acre next door' },
    { label: 'Horseshoe Acres', href: '/communities/horseshoe-acres', note: 'Lots of about an acre further east on Northlake Boulevard' },
    { label: 'Palm Beach Gardens homes', href: '/communities/palm-beach-gardens' },
    { label: 'Palm Beach County estates and acreage', href: HUB_PATH },
  ],
  reading: [
    { label: 'Best neighborhoods in Palm Beach Gardens', href: '/blog/best-neighborhoods-in-palm-beach-gardens-florida' },
    { label: 'Cost of living in Palm Beach Gardens', href: '/blog/cost-of-living-in-palm-beach-gardens-florida' },
  ],
  faqs: [
    {
      q: 'How many homes are in Rustic Lakes?',
      a: 'By the county’s records there are about 68 lots: about 59 with a home, built from 1973 to 2019, and about 9 with no recorded home. Rustic Lakes has no recorded plat, so we drew its edge from county parcel records and treat the counts as approximate.',
    },
    {
      q: 'How big are the lots in Rustic Lakes?',
      a: 'The typical lot is about five acres. By the county’s figures, half of all lots are between about 4.21 and 5.00 acres, the smallest is about 2.00 acres and the largest about 11.35 acres.',
    },
    {
      q: 'Can I keep horses in Rustic Lakes?',
      a: 'Yes, within the City’s conditions: Rustic Lakes’ agricultural zoning allows a private stable for your own horses, with 12 stalls or fewer, as an addition to a single-family home. Individual property restrictions still matter, so ask for any recorded deed restrictions on the lot you like.',
    },
    {
      q: 'Is Rustic Lakes in Palm Beach Gardens or West Palm Beach?',
      a: 'Both names come up. Every lot is inside the City of Palm Beach Gardens, and the mailing address is West Palm Beach, ZIP 33412.',
    },
    {
      q: 'Is Rustic Lakes on public water and sewer?',
      a: 'For water, it depends on the property. Health Department records show some homes on private wells and some on public water, and the City’s 2017 review showed the area on wells and septic. Ask for the water and septic records for the home you are considering.',
    },
    {
      q: 'Is there a golf course in Rustic Lakes?',
      a: 'No. There is no golf course inside the community; the county records every one of its parcels as a lot.',
    },
  ],
  sources: [
    ...estateFactSources(SLUG),
    SOURCES['pbg-zoning-map'],
  ],
  disclaimer:
    'Counts, lot sizes, years built, roads and utility records are from public records retrieved in December 2026; the parcel layer was last edited December 14, 2026. Rustic Lakes has no recorded plat, so its outline and counts rest on the county’s legal descriptions and are approximate. The drive time is a free-flow estimate. Zoning is set by the City and any deed restrictions by their recorded documents: review them for the home you are considering.',
  map: {
    description: 'Map of the Rustic Lakes outline in Palm Beach Gardens, drawn from county parcel records, with the neighboring Bay Hill Estates and The Preserve at Bay Hill Estates outlines shaded',
    caption: 'The outline joins the county parcels that make up Rustic Lakes, which has no recorded plat. The shaded areas are Bay Hill Estates and The Preserve at Bay Hill Estates, separate communities.',
    attribution: 'Boundaries: Palm Beach County parcel records for Rustic Lakes; plat outlines for its neighbors',
    boundary: RUSTIC_LAKES_BOUNDARY,
    zones: [
      { label: 'Bay Hill Estates (a separate community)', rings: BAY_HILL_ESTATES_BOUNDARY, tone: 'context' },
      { label: 'The Preserve at Bay Hill Estates (a separate community)', rings: PRESERVE_AT_BAY_HILL_ESTATES_BOUNDARY, tone: 'context' },
    ],
  },
}
