// Horseshoe Acres, City of Palm Beach Gardens. Estates & acreage batch 1 (2026-12-15).
//
// Every claim here comes from docs/estates-acreage-research.md ("Horseshoe Acres",
// "Comparison fields") or from the fact table (src/lib/estates/facts.ts). The quick
// facts are estateQuickFacts() output. Left out, per the research file's "Not on the
// page" list: a gate (no gate fact is recorded, so the page never calls it gated),
// the original developer and history, deed restrictions, whether club membership is
// mandatory, sewer per lot, and listing-site home counts.
//
// The original subdivision is unrecorded: its assessor's map reference is never
// cited as a plat book and page. Only the Shenandoah Addition's recorded corrective
// plat is cited.
//
// House rules: no dollar figures, no hedging wording, no club or builder links. The
// zoning is stated as the code states it (Sec. 78-159(d)), without contradicting the
// name: a private stable is not a listed use in RE.

import { getEstate } from '../estates/facts.ts'
import { HORSESHOE_ACRES_BOUNDARY } from '../estates/geometry/horseshoe-acres.ts'
import { STEEPLECHASE_BOUNDARY } from '../estates/geometry/steeplechase.ts'
import { HUB_PATH, lifestyleLabel } from '../estates/hub.ts'
import { estateFactSources, estateJurisdictionRow, estateQuickFacts } from '../estates/quickFacts.ts'
import { ESTATE_SCOPES } from '../estates/scopes.ts'
import { SOURCES } from '../estates/sources.ts'
import type { LocalGuide } from './types.ts'

const SLUG = 'horseshoe-acres'
const SCOPES = ESTATE_SCOPES[SLUG]
const ESTATE = getEstate(SLUG)!
/** Hub category names, quoted: they are names, read mid-sentence. */
const CATEGORIES = ESTATE.lifestyles.map((l) => `“${lifestyleLabel(l.key)}”`)
/** The technical fold-out under a section (editorialRules HOW_WE_KNOW). */
const HOW_WE_KNOW = 'How we know'

const list = (items: string[]) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`)

export const HORSESHOE_ACRES: LocalGuide = {
  slug: SLUG,
  name: 'Horseshoe Acres',
  citySlug: 'palm-beach-gardens',
  cityName: 'Palm Beach Gardens',
  locality: 'Palm Beach Gardens',
  // Structured data only. 121 of the 125 homesteaded owners' mailing addresses are in
  // 33418 (pao-parcels, 2026-12-15; research file, Task 5 note).
  postalCode: '33418',
  eyebrow: 'Palm Beach Gardens acreage homes',
  h1: 'Horseshoe Acres Homes for Sale in Palm Beach Gardens',
  intro:
    'Horseshoe Acres is an established Palm Beach Gardens neighborhood where the typical lot runs from about 1.1 to 1.4 acres and the oldest recorded home dates to 1971. Its north edge runs along Northlake Boulevard, next door to Steeplechase. Here is what it is like, what to ask before you buy and what is for sale now.',
  meta: {
    title: 'Horseshoe Acres Palm Beach Gardens Homes for Sale | Guide',
    description:
      'Horseshoe Acres homes for sale in Palm Beach Gardens: 152 lots with a median of 1.27 acres, homes from 1971, the association, zoning, utilities and recent sales.',
  },
  dateModified: '2026-12-16',
  reviewedLabel: 'December 2026',
  authorNote: 'John Oliver has lived in Palm Beach County since 2007 and Palm Beach Gardens since 2009.',
  heroFacts: [
    { label: 'Lots', value: '152, median 1.27 acres' },
    { label: 'Homes built', value: '1971 to 2025' },
    { label: 'Horses', value: 'Private stable not a listed use' },
    { label: 'Golf', value: 'No course inside' },
  ],
  hero: {
    src: '/images/horseshoe-acres/horseshoe-acres-aerial.jpg',
    width: 2000,
    height: 1140,
    alt: 'Aerial photograph of Horseshoe Acres in Palm Beach Gardens: houses on open, tree-lined lots along curving roads, with a canal winding through',
    caption: 'Horseshoe Acres from above.',
    credit: 'Aerial: Palm Beach County, 2026',
  },
  factsBelowListings: true,
  quickFacts: [...estateQuickFacts(SLUG), estateJurisdictionRow(SLUG)],
  listings: {
    scope: SCOPES.homes,
    noun: 'homes',
    areaNote:
      'These are listings the MLS files under Horseshoe Acres in Palm Beach Gardens, kept to the community’s outline. Listings filed as Horseshoe Acres West belong to Steeplechase and are not shown here.',
    intro: 'Homes listed for sale inside Horseshoe Acres. With 150 homes in the community, there may be none for sale at a given time; ask us to send new ones as they list.',
  },
  land: {
    scope: SCOPES.land,
    noun: 'lots',
    intro: 'Vacant lots listed for sale inside Horseshoe Acres. County records show only 2 of the 152 lots with no recorded home, and a lot without one is not necessarily for sale.',
  },
  sold: SCOPES.sold,
  soldNoun: 'homes',
  soldNote: 'Compare a sale by its lot size and the age of the house: recorded years built here run from 1971 to 2025.',
  sections: [
    {
      id: 'homes',
      nav: 'The homes',
      eyebrow: 'Living here',
      title: 'Big lots, with homes from 1971 on',
      paragraphs: [
        'From above, Horseshoe Acres looks open and green: tree-lined lots, curving roads and a canal winding through. Land is the draw here. Half of the lots fall between 1.11 and 1.42 acres, and the median is 1.27 acres. The smallest is 0.97 acre and the largest 3.19 acres.',
        'The houses span a long stretch of time: the oldest recorded home dates to 1971 and the newest to 2025, so a house from the 1970s shares the neighborhood with one from the 2020s. You might weigh an older house you would update against a newer one.',
        'There are 152 homesites, and 150 have a home. With only 2 lots with no recorded home, you will mostly be shopping for existing houses.',
        `On our estates and acreage hub, Horseshoe Acres is listed under ${list(CATEGORIES)}.`,
      ],
      panels: [
        {
          title: HOW_WE_KNOW,
          paragraphs: [
            'Horseshoe Acres is an unrecorded subdivision together with its Shenandoah Addition, whose corrective plat is recorded at Plat Book 56, Page 115. Together they hold 156 parcels in the county’s records: 152 residential lots, 150 of them with a recorded home and 2 without one, plus the club’s common areas and one district parcel.',
            'Counts come from the Palm Beach County Property Appraiser’s parcel layer as edited on December 14, 2026. A lot is a single-family or vacant residential parcel inside the community’s outline; common areas and district land are not lots. A home is a lot with a recorded year built. Every one of the 152 lots sits inside the City of Palm Beach Gardens boundary on the county’s municipal map.',
            'Because the original subdivision was never recorded as a plat, its outline here joins the county’s drawn outlines for it and for the Shenandoah Addition.',
          ],
        },
      ],
      links: [{ label: 'Palm Beach County estates and acreage hub', href: HUB_PATH }],
    },
    {
      id: 'history',
      nav: 'History',
      eyebrow: 'How it came together',
      title: 'An early start beside Northlake Boulevard',
      paragraphs: [
        'The oldest homes in the county’s records here date to 1971. Of the five Northlake Boulevard estate communities in our guides, that is the earliest start.',
        'The neighborhood comes in two parts, the original Horseshoe Acres and a Shenandoah Addition, and its homes were built across more than fifty years. That is why you can find more than one era of Florida house here.',
      ],
    },
    {
      id: 'association',
      nav: 'Association',
      eyebrow: 'Before you buy',
      title: 'Horseshoe Acres Club, Inc.',
      paragraphs: [
        'The neighborhood’s association is called Horseshoe Acres Club, Inc. It owns the common areas on Kelso Drive and Travelers Way, and the City lists it as self-managed.',
        'Any deed restrictions recorded for a lot can matter as much as the City’s zoning. Ask whether there are any, and whether the club applies them, before you write an offer. If you have plans for an outbuilding, a fence, a boat or a trailer, this is where you find out.',
      ],
      pointsHeading: 'What to check',
      points: [
        { title: 'Membership', text: 'Whether membership in the club comes with the lot, and what a sale requires from it.' },
        { title: 'Restrictions', text: 'Whether any deed restrictions or covenants are recorded for the lot, any amendments, and whether the club enforces them.' },
        { title: 'Building and renovating', text: 'Whether plans need the club’s approval and what its standards cover.' },
        { title: 'Roads and entrances', text: 'Who owns and maintains the streets, and whether the entrances have a gate.' },
        { title: 'Money', text: 'Whether the club charges anything, what that covers, and any special assessment. Ask us and we will request the current amounts.' },
      ],
      inquiry: { type: 'ownership-costs', label: 'Request Current Ownership Costs' },
    },
    {
      id: 'zoning',
      nav: 'Horses and golf',
      eyebrow: 'What to know',
      title: 'About the name: horses and golf',
      paragraphs: [
        'Despite the name, do not assume you can keep a horse here. The City zones Horseshoe Acres for residential estates, and a private stable is not one of the listed uses there.',
        'If a home has an existing barn, paddock or stalls, ask the City about its status before you count on using it, and ask whether any restrictions are recorded for the lot. If keeping horses matters to you, look at Rustic Lakes, where the City’s zoning allows a private stable for your own horses, with 12 stalls or fewer, as an addition to a home; any recorded restrictions on the lot still apply.',
        'There is no golf course inside the community. If a golf club is part of the plan, our BallenIsles guide explains how membership works at one of the club communities in Palm Beach Gardens.',
      ],
      panels: [
        {
          title: HOW_WE_KNOW,
          paragraphs: [
            'The City’s zoning map puts every Horseshoe Acres lot in RE, Residential Estate. In the City Code’s use table (Sec. 78-159, Table 21), a private stable is a listed use only in the AR and AE agricultural districts, and a use that is neither listed for a district nor recognized as a similar use may not be established there (Sec. 78-159(d)). So a private stable is not a listed use in the RE district the City applies here.',
            'No Horseshoe Acres parcel carries an agricultural or equestrian classification on the county roll. The county’s land-use records show homes, vacant lots, common areas and district land.',
          ],
        },
      ],
      links: [
        { label: 'Rustic Lakes', href: '/communities/rustic-lakes', note: 'Acreage near Northlake Boulevard where a private stable is a listed use, with conditions' },
        { label: 'BallenIsles membership guide', href: '/communities/ballen-isles' },
      ],
    },
    {
      id: 'location',
      nav: 'Location and map',
      eyebrow: 'Around you',
      title: 'On Northlake Boulevard, beside Steeplechase',
      paragraphs: [
        'Northlake Boulevard runs along the north edge of the neighborhood, and Steeplechase is right next door. Palm Beach Gardens City Hall, at 10500 North Military Trail, is about 3.0 miles away, or around 7 minutes by car without traffic.',
        'If road noise matters to you, check how close the home sits to Northlake and visit at rush hour. Drive your own regular routes at the hours you would use them.',
      ],
      panels: [
        {
          title: HOW_WE_KNOW,
          paragraphs: [
            'Northlake Boulevard runs within about 20 meters of the community’s outline (Palm Beach County major roads, measured from the outline).',
            'The drive to City Hall is a free-flow estimate with no traffic, to Palm Beach Gardens City Hall at 10500 North Military Trail, on OpenStreetMap roads (December 2026).',
          ],
        },
      ],
      map: true,
      links: [{ label: 'Steeplechase', href: '/communities/steeplechase', note: 'The neighboring estate community' }],
    },
    {
      id: 'utilities',
      nav: 'Water and septic',
      eyebrow: 'Utilities',
      title: 'Public water, and septic to check home by home',
      paragraphs: [
        'Horseshoe Acres is served by Seacoast Utility Authority for public water. Sewer is the question to settle for each house. Ask whether the home uses septic, when the system was last serviced and for the permit, and have it inspected.',
      ],
      pointsHeading: 'What to check',
      points: [
        { title: 'Septic', text: 'Permit, age, last pumping and any repairs, plus an inspection during your inspection period.' },
        { title: 'Water', text: 'The Seacoast account for the address and, for an older home, the age and material of the service line.' },
        { title: 'Drainage', text: 'Where the lot drains and who maintains the water-management land nearby.' },
      ],
      panels: [
        {
          title: HOW_WE_KNOW,
          paragraphs: [
            'Seacoast’s own inventory of water service lines, last updated in November 2024, lists a line for every one of the 150 homes.',
            'The Florida Department of Health’s inventory holds septic permits for 74 homes, and two permits from 2015 record a septic system being abandoned. For the other homes it gives an estimate, not a record.',
            'Northern Palm Beach County Improvement District owns a parcel of district land on Kelso Drive.',
          ],
        },
      ],
    },
    {
      id: 'buying',
      nav: 'Buying tips',
      eyebrow: 'Read before you offer',
      title: 'Renovate, replace or buy as is',
      paragraphs: [
        'With an older home on a lot this size, you may be weighing whether to renovate or start over. Either way, look first at any recorded restrictions, the City’s zoning and, if the home uses septic, the system, because all three can shape what you are able to do.',
        'Ask for permits on the roof, windows and any additions, a wind mitigation report and the age of the air conditioning. A survey shows where the lot lines, easements and setbacks fall before you plan a pool, guest house or addition.',
      ],
      links: [{ label: 'Palm Beach County home insurance rates', href: '/blog/palm-beach-county-home-insurance-rates-2026' }],
    },
    {
      id: 'compare',
      nav: 'Compare',
      eyebrow: 'Weighing your options',
      title: 'Horseshoe Acres or Steeplechase',
      paragraphs: [
        'These two neighbors are worth seeing on the same day. Horseshoe Acres has the larger median lot (1.27 acres against 1.07) and the older first homes (1971 against 1981). Steeplechase is guard-gated, on roads its improvement district owns. For Horseshoe Acres, ask who maintains the streets and whether the entrances have a gate. Our comparison puts them side by side.',
      ],
      links: [
        { label: 'Steeplechase vs Horseshoe Acres', href: `${HUB_PATH}/steeplechase-vs-horseshoe-acres` },
        { label: 'All estate and acreage communities', href: HUB_PATH },
      ],
    },
  ],
  sell: {
    title: 'Selling a Horseshoe Acres home',
    paragraphs: [
      'When we compare Horseshoe Acres sales, we look at the lot size, the year built and the updates. Having the paperwork ready helps your buyer, who may be lining up insurance and inspections at the same time.',
    ],
    points: [
      { title: 'The lot', text: 'Acreage, frontage, any water behind it, and a current survey.' },
      { title: 'Documents', text: 'Permits, septic records, a wind mitigation report and the club’s documents.' },
      { title: 'Updates', text: 'Roof, impact windows and doors, air conditioning, kitchen and baths, with dates.' },
      { title: 'Comparable sales', text: 'Sales from inside Horseshoe Acres, adjusted for lot size, age and condition.' },
    ],
  },
  related: [
    { label: 'Steeplechase', href: '/communities/steeplechase', note: 'Next door, with lots of about an acre' },
    { label: 'Rustic Lakes', href: '/communities/rustic-lakes', note: 'Lots of about five acres further west, near Northlake Boulevard' },
    { label: 'Palm Beach Gardens homes', href: '/communities/palm-beach-gardens' },
    { label: 'Palm Beach County estates and acreage', href: HUB_PATH },
  ],
  reading: [
    { label: 'Best neighborhoods in Palm Beach Gardens', href: '/blog/best-neighborhoods-in-palm-beach-gardens-florida' },
    { label: 'Cost of living in Palm Beach Gardens', href: '/blog/cost-of-living-in-palm-beach-gardens-florida' },
  ],
  faqs: [
    {
      q: 'How many homes are in Horseshoe Acres?',
      a: 'There are 152 homesites: 150 with a home, built from 1971 to 2025, and 2 with no recorded home.',
    },
    {
      q: 'How big are the lots in Horseshoe Acres?',
      a: 'Half of the lots are between 1.11 and 1.42 acres, and the median is 1.27 acres. The smallest is 0.97 acre and the largest 3.19 acres.',
    },
    {
      q: 'Can I keep horses in Horseshoe Acres?',
      a: 'Do not count on it, despite the name. The City zones Horseshoe Acres for residential estates, and a private stable is not a listed use there. For a home with an existing barn, ask the City about its status, and ask whether any restrictions are recorded for the lot.',
    },
    {
      q: 'Is there a golf course in Horseshoe Acres?',
      a: 'There is no golf course inside the community. For a golf club community in Palm Beach Gardens, see our BallenIsles guide.',
    },
    {
      q: 'Is there a homeowners association?',
      a: 'The association of record is Horseshoe Acres Club, Inc., which owns the common areas and is self-managed. Ask for its documents, any restrictions and whether it charges anything before you make an offer.',
    },
    {
      q: 'Is Horseshoe Acres in Palm Beach Gardens?',
      a: 'Yes. Every lot is inside the City of Palm Beach Gardens.',
    },
    {
      q: 'Is Horseshoe Acres on public water and sewer?',
      a: 'Seacoast Utility Authority supplies public water. Health Department records hold septic permits for part of the neighborhood and no sewer connection record, so ask whether the home you are considering uses septic, and ask for its records.',
    },
  ],
  sources: [
    { label: 'Palm Beach County plat outlines: Horseshoe Acres and the Shenandoah Addition corrective plat, Plat Book 56, Page 115', url: SOURCES['pbc-plats'].url },
    ...estateFactSources(SLUG),
    SOURCES['pbg-zoning-map'],
    SOURCES.flwmi,
  ],
  disclaimer:
    'Counts, lot sizes, years built, roads and utility records are from public records retrieved in December 2026; the parcel layer was last edited December 14, 2026 and Seacoast’s service line inventory in November 2024. The drive time is a free-flow estimate. Any restrictions, assessments and club rules are set by the club and recorded documents, and zoning by the City: review them for the home you are considering.',
  map: {
    description: 'Map of the Horseshoe Acres outline in Palm Beach Gardens, with the neighboring Steeplechase plat shaded',
    caption: 'The outline joins the county’s outlines for the Horseshoe Acres subdivision and its Shenandoah Addition. The shaded area is Steeplechase, a separate community.',
    attribution: 'Boundaries: Palm Beach County plat outlines',
    boundary: HORSESHOE_ACRES_BOUNDARY,
    zones: [{ label: 'Steeplechase (a separate community)', rings: STEEPLECHASE_BOUNDARY, tone: 'context' }],
  },
}
