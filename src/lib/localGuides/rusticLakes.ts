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
  // "Equestrian" only because the fact supports it: AR and AE list a private stable (pbg-code-78-159).
  eyebrow: 'Palm Beach Gardens equestrian acreage',
  h1: 'Rustic Lakes Homes for Sale in Palm Beach Gardens',
  intro:
    'Rustic Lakes is a neighborhood of about 68 lots, with a median lot of about five acres, in the City of Palm Beach Gardens, with a West Palm Beach mailing address, about 600 feet south of Northlake Boulevard. The City zones it in two agricultural districts, AR and AE, where a private stable is a permitted use. County records show homes built from 1973 to 2019.',
  meta: {
    title: 'Rustic Lakes Homes for Sale, Palm Beach Gardens | Acreage Guide',
    description:
      'Rustic Lakes homes for sale: lots of about five acres in Palm Beach Gardens, zoning where a private stable is permitted, what to ask about wells and septic, recent sales.',
  },
  dateModified: '2026-12-15',
  reviewedLabel: 'December 2026',
  hero: {
    src: '/images/rustic-lakes/rustic-lakes-aerial.jpg',
    width: 2000,
    height: 1140,
    alt: 'Aerial photograph of Rustic Lakes: houses on large, open lots with long driveways, several ponds, stands of woods, rows of planted trees and a sports court, along straight rural roads',
    caption: 'Rustic Lakes from above, in the northern part of the community.',
    credit: 'Aerial: Palm Beach County, 2026',
  },
  quickFacts: [...estateQuickFacts(SLUG), estateJurisdictionRow(SLUG)],
  listings: {
    scope: SCOPES.homes,
    noun: 'homes',
    areaNote:
      'These are listings the MLS files under the Rustic Lakes name in West Palm Beach or Palm Beach Gardens, kept to the community’s outline. The MLS also has a Rustic Lakes in Miami; its listings are not shown here.',
    intro: 'Homes listed for sale inside Rustic Lakes. With about 59 homes in the community, there may be none for sale at a given time; ask us to send new ones as they list.',
  },
  land: {
    scope: SCOPES.land,
    noun: 'lots',
    intro: 'Vacant land listed for sale inside Rustic Lakes. County records show a home on about 59 of its roughly 68 lots.',
  },
  sold: SCOPES.sold,
  soldNoun: 'homes',
  soldNote: 'Compare a sale by its acreage, the age of the house and whether it is on a well or county water: recorded years built here run from 1973 to 2019.',
  sections: [
    {
      id: 'homes',
      nav: 'The land',
      eyebrow: 'What is here',
      title: 'About 68 lots of about five acres, with no recorded plat',
      paragraphs: [
        'Rustic Lakes has no recorded plat. The county’s legal descriptions place its lots in the east half of Section 23, Township 42, Range 41, as shown on an unrecorded plat called Kramers Sub, with one small recorded replat of two lots inside it. So the outline on this page is drawn from county parcel records, not from a recorded plat: it joins the parcels those descriptions cover, about 68 of them and about 329 acres in all.',
        'The county records a home on about 59 of the lots, built from 1973 to 2019, and no home on about 9. By the county’s figures for these parcels, the lots run to about five acres: a median of 4.99, half of all lots between 4.21 and 5.00 acres, the smallest 2.00 acres and the largest 11.35.',
        `On our estates and acreage hub, Rustic Lakes is listed under ${list(CATEGORIES)}.`,
      ],
      panels: [
        {
          title: 'How the outline and counts were made',
          paragraphs: [
            'Because the community has no recorded plat, the outline is built from the county’s own legal descriptions: every parcel in the east half of Section 23 that carries no plat name, which the descriptions tie to the unrecorded Kramers Sub, plus the one recorded replat inside it. Eleven of those parcels run into a strip of Section 24 west of an agreement line, which is why the outline measures about 329 acres rather than the roughly 320 of a half section. One agricultural parcel at the south end is left out, because its own description places it south of the Kramers Sub.',
            'Counts come from the Palm Beach County Property Appraiser’s parcel layer as edited on December 14, 2026. A home is a lot with a recorded year built; a lot without one counts as vacant. Every lot sits inside the City of Palm Beach Gardens boundary on the county’s municipal map, and the Property Appraiser’s record gives West Palm Beach as the city, which is the mailing address, ZIP 33412.',
          ],
        },
      ],
      links: [{ label: 'Palm Beach County estates and acreage hub', href: HUB_PATH }],
    },
    {
      id: 'zoning',
      nav: 'Horses and zoning',
      eyebrow: 'What the land allows',
      title: 'Agricultural zoning, where a private stable is a permitted use',
      paragraphs: [
        'Of the lots counted here, the City’s zoning map puts 63 in AR, Agricultural Residential, and the five on 81st Court North in AE, Agricultural Estate. In the City Code’s use table (Sec. 78-159, Table 21), a private stable is a permitted use in both districts, and is listed in no other. Note 75(b) to the table allows a private stable as an accessory to a single-family home with 12 stalls or fewer.',
        'A commercial stable, for breeding, boarding or training horses not necessarily owned by its owners or operators, is also listed: permitted in AR and a major conditional use in AE, on a lot of at least five acres with at least 100 feet of road frontage (note 75(a)). By the county’s figures, at least half the lots here are under five acres, so check the survey before planning one.',
        'By the county’s land-use codes for the lots counted here, 52 are single-family, 4 are vacant land and 12 carry an agricultural classification, three of them equestrian; those are property-tax classifications, not zoning permissions. Because a lot without a recorded year built counts as vacant in our figures, our count of about 9 lots without a home is higher than the four lots the land-use codes class as vacant.',
        'The City’s zoning is one layer. Recorded deed restrictions or covenants can restrict animals, barns and fences further, so ask for them before you count on keeping horses. When the City presented annexation to residents on October 25, 2017, whether owners could keep animals such as horses, goats and pigs was among the residents’ questions listed in the presentation.',
      ],
      points: [
        { title: 'Restrictions', text: 'Any recorded deed restrictions or covenants for the lot, any amendments, and who enforces them.' },
        { title: 'An existing barn', text: 'Permits for any barn, stalls, arena or fencing, and the number of stalls.' },
        { title: 'Commercial use', text: 'For boarding or training, the lot’s acreage and road frontage, and the City’s review for the district.' },
      ],
    },
    {
      id: 'location',
      nav: 'Location and map',
      eyebrow: 'Where it sits',
      title: 'South of Northlake Boulevard, beside Bay Hill Estates and The Preserve',
      paragraphs: [
        'Rustic Lakes sits about 600 feet south of Northlake Boulevard and shares boundaries with Bay Hill Estates and The Preserve at Bay Hill Estates, both separate communities. The Ibis plats lie to its west, in the same section.',
        'Every lot is inside the City of Palm Beach Gardens, with a West Palm Beach mailing address, ZIP 33412. The City’s annexation presentation of October 25, 2017 covered Rustic Lakes together with Bay Hill Estates and The Preserve.',
        'Palm Beach Gardens City Hall, at 10500 North Military Trail, is about 9.4 miles and 19 minutes away by car, as a free-flow estimate with no traffic. Drive it at the hour you would use it.',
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
      id: 'association',
      nav: 'Roads and restrictions',
      eyebrow: 'Governance',
      title: 'Deed restrictions, the roads and the entrance',
      paragraphs: [
        'Before you write an offer, ask whether an association is active for the lot, for its documents if there is one, and for any recorded deed restrictions, and read them: they can govern what you build, add or keep on a lot.',
      ],
      points: [
        { title: 'Association', text: 'Whether an association is active for the lot, its documents, and whether membership comes with the lot.' },
        { title: 'Roads', text: 'Who owns and maintains the streets, and how repairs are decided and paid for.' },
        { title: 'The entrance', text: 'Whether there is a gate at the entrance, whether it is kept closed, and who runs it.' },
        { title: 'Building and renovating', text: 'Whether plans need anyone’s approval under the recorded restrictions, and what the standards cover.' },
        { title: 'Money', text: 'Whether any association or road charge applies to the lot, what it covers, and whether a special assessment is planned. We do not print fee figures; ask us and we will request them.' },
      ],
      inquiry: { type: 'ownership-costs', label: 'Request Current Ownership Costs' },
    },
    {
      id: 'utilities',
      nav: 'Wells and septic',
      eyebrow: 'Utilities',
      title: 'Wells, county water and septic, lot by lot',
      paragraphs: [
        'Rustic Lakes is inside Palm Beach County Water Utilities’ service area, but a service area is not a connection. As of the City’s 2017 review, the City Engineer’s map for the annexation labelled the Rustic Lakes area as on water wells with septic, and the same slide stated that no owner would be forced to connect.',
        'The Florida Department of Health’s inventory, checked December 15, 2026, holds well records for 7 homes and public water records for 6; for the rest it gives an estimate or no grade at all. The same inventory holds septic permits for 28 homes, so ask the seller for the permit and service history of the system at the home you are considering, and have it inspected.',
      ],
      points: [
        { title: 'Water', text: 'Whether the home is on a private well or county water; for a well, its permit, age and a recent water test.' },
        { title: 'Septic', text: 'Permit, age, last pumping and any repairs, plus an inspection during your inspection period.' },
        { title: 'Connection', text: 'Whether county water or sewer could reach the address, and what connecting would involve.' },
      ],
    },
    {
      id: 'buying',
      nav: 'Before you buy',
      eyebrow: 'Read before you offer',
      title: 'Acreage, older houses and building',
      paragraphs: [
        'With homes recorded from 1973 to 2019 on lots of about five acres, the choice here runs from an older house to renovate, to a newer house, to one of the lots without a home. Each comes back to the same papers: the recorded restrictions, the City’s AR or AE zoning, the well and septic records to ask the seller for, and a current survey.',
        'Ask for permits on the roof, windows, any additions and any barn or outbuilding, a wind mitigation report and the age of the air conditioning. A survey shows where the lot lines, setbacks and any road or utility easements fall.',
      ],
      links: [{ label: 'Palm Beach County home insurance rates', href: '/blog/palm-beach-county-home-insurance-rates-2026' }],
    },
    {
      id: 'compare',
      nav: 'Compare',
      eyebrow: 'Weighing your options',
      title: 'Rustic Lakes next to its neighbors',
      paragraphs: [
        'Of the five Northlake Boulevard estate communities in our guides, Rustic Lakes has by far the largest lots, and it is the only one whose zoning district lists a private stable. There is no golf course inside it; the county records every one of its parcels as a lot.',
        'Bay Hill Estates, next door, is guard-gated on lots with a median of 1.00 acre, and a golf course is being rebuilt through it. The Preserve at Bay Hill Estates, also next door, has lots with a median of 0.54 acre and homes from 2008 to 2016. Further east, Horseshoe Acres and Steeplechase sit on lots of about an acre in the RE district, where a private stable is not a listed use.',
      ],
      links: [
        { label: 'Estates without mandatory golf membership', href: `${HUB_PATH}/estates-without-mandatory-golf-membership` },
        { label: 'All estate and acreage communities', href: HUB_PATH },
      ],
    },
  ],
  sell: {
    title: 'Selling a Rustic Lakes home',
    paragraphs: [
      'When you compare Rustic Lakes sales, compare the acreage, any barn or outbuildings, the well or county water, the year built and the updates. Having the paperwork ready helps a buyer who is also lining up insurance, a well test and a septic inspection.',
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
      a: 'By the county’s records for the parcels that make up the community, there are about 68 lots: about 59 with a home, built from 1973 to 2019, and about 9 without one. Rustic Lakes has no recorded plat, so its edge is drawn from county parcel records.',
    },
    {
      q: 'How big are the lots in Rustic Lakes?',
      a: 'By the county’s figures, the median lot is about five acres (4.99), half of all lots are between about 4.21 and 5.00 acres, the smallest is about 2.00 acres and the largest about 11.35 acres.',
    },
    {
      q: 'Can I keep horses in Rustic Lakes?',
      a: 'The City zones the lots AR and AE, and under the City Code (Sec. 78-159, Table 21) a private stable, accessory to a single-family home with 12 stalls or fewer, is a permitted use in both. Recorded deed restrictions can restrict further, so ask for them for the lot you are considering.',
    },
    {
      q: 'Is Rustic Lakes in Palm Beach Gardens or West Palm Beach?',
      a: 'Every lot is inside the City of Palm Beach Gardens; the mailing address is West Palm Beach, ZIP 33412.',
    },
    {
      q: 'Is Rustic Lakes on public water and sewer?',
      a: 'It is inside Palm Beach County Water Utilities’ service area, but as of the City’s 2017 review the area was on wells and septic, and Health Department records show some homes on private wells and some on public water. Ask for the well or utility records and the septic records for the home you are considering.',
    },
    {
      q: 'Is there a golf course in Rustic Lakes?',
      a: 'There is no golf course inside the community; the county records every one of its parcels as a lot.',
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
