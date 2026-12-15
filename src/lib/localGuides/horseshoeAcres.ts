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

const ZONING_MAP = { label: 'City of Palm Beach Gardens: zoning map (PDF created June 2026)', url: 'https://pbgfl.gov/DocumentCenter/View/21754/Color_Blind_Zoning_06032025v2' }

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
    'Horseshoe Acres is an established neighborhood of 152 lots in the City of Palm Beach Gardens, on the south side of Northlake Boulevard beside Steeplechase. Its lots run a little larger than its neighbor’s, with a median of 1.27 acres, and its oldest recorded home dates from 1971.',
  meta: {
    title: 'Horseshoe Acres Palm Beach Gardens Homes for Sale | Guide',
    description:
      'Horseshoe Acres homes for sale in Palm Beach Gardens: 152 lots with a median of 1.27 acres, homes from 1971, the club, zoning, utilities and recent sales.',
  },
  dateModified: '2026-12-15',
  reviewedLabel: 'December 2026',
  hero: {
    src: '/images/horseshoe-acres/horseshoe-acres-aerial.jpg',
    width: 2000,
    height: 1140,
    alt: 'Aerial photograph of Horseshoe Acres in Palm Beach Gardens: houses on open, tree-lined lots along curving roads, with a canal winding through',
    caption: 'Horseshoe Acres from above.',
    credit: 'Aerial: Palm Beach County, 2026',
  },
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
    intro: 'Vacant lots listed for sale inside Horseshoe Acres. County records show only 2 of the 152 lots without a home.',
  },
  sold: SCOPES.sold,
  soldNoun: 'homes',
  soldNote: 'Compare a sale by its lot size and the age of the house: recorded years built here run from 1971 to 2025.',
  sections: [
    {
      id: 'homes',
      nav: 'The homes',
      eyebrow: 'What is here',
      title: '152 lots, with homes from 1971 on',
      paragraphs: [
        'Horseshoe Acres is an unrecorded subdivision together with its Shenandoah Addition, whose corrective plat is recorded at Plat Book 56, Page 115. Together they hold 156 parcels in the county’s records: 152 residential lots, 150 of them with a home and 2 vacant, plus the club’s common areas and one district parcel.',
        'Half of the lots fall between 1.11 and 1.42 acres, and the median is 1.27 acres. The smallest is 0.97 acre and the largest 3.19 acres. Recorded years built run from 1971 to 2025, the earliest start of the five Northlake Boulevard estate communities in our guides, so the neighborhood mixes homes from the 1970s with homes built in the 2020s.',
        `On our estates and acreage hub, Horseshoe Acres is listed under ${list(CATEGORIES)}.`,
      ],
      panels: [
        {
          title: 'How these counts were made',
          paragraphs: [
            'Counts come from the Palm Beach County Property Appraiser’s parcel layer as edited on December 14, 2026. A lot is a single-family or vacant residential parcel inside the community’s outline; common areas and district land are not lots. A home is a lot with a recorded year built. Every one of the 152 lots sits inside the City of Palm Beach Gardens boundary on the county’s municipal map.',
            'Because the original subdivision was never recorded as a plat, its outline here joins the county’s drawn outlines for it and for the Shenandoah Addition.',
          ],
        },
      ],
      links: [{ label: 'Palm Beach County estates and acreage hub', href: HUB_PATH }],
    },
    {
      id: 'association',
      nav: 'The club',
      eyebrow: 'Governance',
      title: 'Horseshoe Acres Club, Inc.',
      paragraphs: [
        'The association of record is Horseshoe Acres Club, Inc. It owns the community’s common areas on Kelso Drive and Travelers Way, and the City’s list of associations shows it as self-managed. Northern Palm Beach County Improvement District owns a parcel of district land on Kelso Drive.',
        'Deed restrictions recorded for the lots can matter as much as the City’s zoning. Ask for them, and for how the club applies them, before you write an offer.',
      ],
      points: [
        { title: 'Membership', text: 'Whether membership in the club comes with the lot, and what a sale requires from it.' },
        { title: 'Restrictions', text: 'The recorded deed restrictions or covenants for the lot, any amendments, and how the club enforces them.' },
        { title: 'Building and renovating', text: 'Whether plans need the club’s approval and what its standards cover.' },
        { title: 'Roads and entrances', text: 'Who owns and maintains the streets, and how the entrances work.' },
        { title: 'Money', text: 'What the club charges, what that covers, and any special assessment. We do not print fee figures; ask us and we will request them.' },
      ],
      inquiry: { type: 'ownership-costs', label: 'Request Current Ownership Costs' },
    },
    {
      id: 'zoning',
      nav: 'Horses and golf',
      eyebrow: 'What the land allows',
      title: 'What the zoning says about stables, and no golf course',
      paragraphs: [
        'Despite the name, the City’s zoning map puts every Horseshoe Acres lot in RE, Residential Estate. In the City Code’s use table (Sec. 78-159, Table 21), a private stable is a listed use only in the AR and AE agricultural districts, and a use that is neither listed for a district nor recognized as a similar use may not be established there (Sec. 78-159(d)). So a private stable is not a listed use in the RE district the City applies here. No Horseshoe Acres parcel carries an agricultural or equestrian classification on the county roll.',
        'If a home has an existing barn, paddock or stalls, ask the City about its status before you count on using it, and read the recorded restrictions, which can add rules of their own. Buyers who want a private stable can look at Rustic Lakes, where the City’s zoning is AR and AE.',
        'There is no golf course inside the community: the county’s land-use records show homes, vacant lots, common areas and district land. For a club community in Palm Beach Gardens, our BallenIsles guide covers how its membership works.',
      ],
      links: [
        { label: 'Rustic Lakes', href: '/communities/rustic-lakes', note: 'Acreage near Northlake Boulevard where a private stable is a listed use' },
        { label: 'BallenIsles membership guide', href: '/communities/ballen-isles' },
      ],
    },
    {
      id: 'location',
      nav: 'Location and map',
      eyebrow: 'Where it sits',
      title: 'On Northlake Boulevard, beside Steeplechase',
      paragraphs: [
        'Northlake Boulevard runs along the community’s north edge, within about 20 meters of its outline, and Steeplechase shares its boundary.',
        'Palm Beach Gardens City Hall, at 10500 North Military Trail, is about 3.0 miles and 7 minutes away by car, as a free-flow estimate with no traffic. Drive it at the hour you would use it.',
      ],
      map: true,
      links: [{ label: 'Steeplechase', href: '/communities/steeplechase', note: 'The neighboring estate community' }],
    },
    {
      id: 'utilities',
      nav: 'Water and septic',
      eyebrow: 'Utilities',
      title: 'Public water, and septic to check lot by lot',
      paragraphs: [
        'Horseshoe Acres is in Seacoast Utility Authority’s service area, and Seacoast’s own inventory of water service lines, last updated in November 2024, lists a line for every one of the 150 homes.',
        'Sewer is the question to settle for each house. The Florida Department of Health’s inventory holds septic permits for 74 homes, and two permits from 2015 record a septic system being abandoned. For the other homes it gives an estimate, not a record. Ask the seller for the septic permit and service history, and have the system inspected.',
      ],
      points: [
        { title: 'Septic', text: 'Permit, age, last pumping and any repairs, plus an inspection during your inspection period.' },
        { title: 'Water', text: 'The Seacoast account for the address and, for an older home, the age and material of the service line.' },
        { title: 'Drainage', text: 'Where the lot drains and who maintains the water-management land nearby. The Northern Palm Beach County Improvement District owns a parcel on Kelso Drive.' },
      ],
    },
    {
      id: 'buying',
      nav: 'Before you buy',
      eyebrow: 'Read before you offer',
      title: 'Renovating, replacing or buying as is',
      paragraphs: [
        'With homes recorded from 1971 to 2025, a buyer looking at an older house on a lot of more than an acre can weigh renovation against replacement. Both come back to the same documents: the recorded restrictions, the City’s RE zoning, and the septic system.',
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
        'Buyers comparing the two neighbors can start from the records. Horseshoe Acres has the larger median lot (1.27 acres against 1.07) and the older first homes (1971 against 1981). Steeplechase is guard-gated on roads its improvement district owns. Our comparison sets the records side by side.',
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
      'Buyers here compare a short list of recent sales in the neighborhood, and with homes from 1971 to 2025, the age and condition of the house drive much of the difference. Having the paperwork ready helps a buyer who is also lining up insurance and a septic inspection.',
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
      a: 'County records show 152 lots: 150 with a home, built from 1971 to 2025, and 2 vacant.',
    },
    {
      q: 'How big are the lots in Horseshoe Acres?',
      a: 'Half of the lots are between 1.11 and 1.42 acres, and the median is 1.27 acres. The smallest is 0.97 acre and the largest 3.19 acres.',
    },
    {
      q: 'Can I keep horses in Horseshoe Acres?',
      a: 'The City zones Horseshoe Acres RE, Residential Estate, and a private stable is not a listed use in RE under the City Code (Sec. 78-159, Table 21). For a home with an existing barn, ask the City about its status, and check the recorded restrictions.',
    },
    {
      q: 'Is there a golf course in Horseshoe Acres?',
      a: 'There is no golf course inside the community. For a golf club community in Palm Beach Gardens, see our BallenIsles guide.',
    },
    {
      q: 'Is there a homeowners association?',
      a: 'The association of record is Horseshoe Acres Club, Inc., which owns the common areas and is self-managed. Ask for its documents, its restrictions and what it charges before you make an offer.',
    },
    {
      q: 'Is Horseshoe Acres in Palm Beach Gardens?',
      a: 'Yes. Every lot is inside the City of Palm Beach Gardens boundary on the county’s municipal map.',
    },
    {
      q: 'Is Horseshoe Acres on public water and sewer?',
      a: 'Seacoast Utility Authority supplies the water, with a service line listed for every home. Sewer differs by house: Health Department records show septic permits for 74 homes, so ask for the records for the one you are considering.',
    },
  ],
  sources: [
    { label: 'Palm Beach County plat outlines: Horseshoe Acres and the Shenandoah Addition corrective plat, Plat Book 56, Page 115', url: SOURCES['pbc-plats'].url },
    ...estateFactSources(SLUG),
    ZONING_MAP,
    SOURCES.flwmi,
  ],
  disclaimer:
    'Counts, lot sizes, years built, roads and utility records are from public records retrieved in December 2026; the parcel layer was last edited December 14, 2026 and Seacoast’s service line inventory in November 2024. The drive time is a free-flow estimate. Restrictions, assessments and club rules are set by the club and recorded documents, and zoning by the City: review them for the home you are considering.',
  map: {
    description: 'Map of the Horseshoe Acres outline in Palm Beach Gardens, with the neighboring Steeplechase plat shaded',
    caption: 'The outline joins the county’s outlines for the Horseshoe Acres subdivision and its Shenandoah Addition. The shaded area is Steeplechase, a separate community.',
    attribution: 'Boundaries: Palm Beach County plat outlines',
    boundary: HORSESHOE_ACRES_BOUNDARY,
    zones: [{ label: 'Steeplechase (a separate community)', rings: STEEPLECHASE_BOUNDARY, tone: 'context' }],
  },
}
