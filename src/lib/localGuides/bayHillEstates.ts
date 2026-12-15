// Bay Hill Estates, City of Palm Beach Gardens (West Palm Beach mailing address).
// Estates & acreage batch 1 (2026-12-15).
//
// Every claim here comes from docs/estates-acreage-research.md ("Bay Hill Estates",
// "Comparison fields") or from the fact table (src/lib/estates/facts.ts). The quick
// facts are estateQuickFacts() output. Left out, per the research file's "Not on the
// page" list: any golf membership right, priority or obligation for homeowners (a
// buyer question), a per-lot list of course frontage, the developer and recording
// dates, the declaration's rules, sewer per lot, and the name of the owner of the
// vacant Plat 3A block (a developer).
//
// The Preserve at Bay Hill Estates is a separate community with its own page, plat,
// association and listing scope. The City's zoning treats both as one PUD; that
// label stays in the research file and is never presented here as a shared fact.
// The map draws only the Stonewal Estates plats; The Preserve and Rustic Lakes are
// neutral context shading.
//
// Golf: the course is under construction. Copy never implies it is playable today
// and dates the operator's opening statement. PGA National's own facts stay on the
// PGA National hub (/communities/pga-national), which this page links to. The
// operator's page is cited as a source only; ExtLink shows it without a link.
//
// House rules: no dollar figures, no hedging wording, no club or builder links, no
// school names. Horse-keeping is a question for the City under the PUD approval,
// never "allowed" or "not allowed". The septic statement carries its 2017 date.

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

/** The City's zoning map, read for each lot's district (research only in the fact table). */
const ZONING_MAP = { label: 'City of Palm Beach Gardens: zoning map (PDF created June 2026)', url: 'https://pbgfl.gov/DocumentCenter/View/21754/Color_Blind_Zoning_06032025v2' }
/** `pbg-res-46-2025` (research only): read as text from the City's Laserfiche WebLink. */
const RESOLUTION_46 = {
  label: 'City of Palm Beach Gardens Resolution 46, 2025, adopted July 10, 2025 (Bay Hill Estates Pod 3 site plan; City Laserfiche records, document 5829516)',
  url: 'https://lf.pbgfl.com/WebLink/',
}

const list = (items: string[]) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`)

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
    'Bay Hill Estates is a guard-gated community of 298 lots in the City of Palm Beach Gardens, with a West Palm Beach mailing address, touching Northlake Boulevard at its north end. The county records a median lot of 1.00 acre and homes built from 1984 to 2024. A golf course runs through it and is being rebuilt as Triple Stick Golf Club, which its operator scheduled to open in late fall 2026 (operator’s page, checked December 15, 2026).',
  meta: {
    title: 'Bay Hill Estates Homes for Sale, Palm Beach Gardens | Guide',
    description:
      'Bay Hill Estates homes for sale: 298 guard-gated lots with a median of 1.00 acre, the golf course rebuild, the association, zoning, utilities and recent sales.',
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
  quickFacts: [...estateQuickFacts(SLUG), estateJurisdictionRow(SLUG)],
  listings: {
    scope: SCOPES.homes,
    noun: 'homes',
    areaNote:
      'These are listings the MLS files under the Bay Hill Estates and Stonewall Estates names, kept to the line of the four Stonewal Estates plats. The Preserve at Bay Hill Estates is filed under the same names; its homes are not shown here.',
    intro: 'Homes listed for sale inside Bay Hill Estates. If none suits you today, ask us to send new ones as they list.',
  },
  land: {
    scope: SCOPES.land,
    noun: 'lots',
    intro: 'Vacant lots listed for sale inside the plat line. County records show 44 of the 298 lots without a home; 34 of them are in the newest plat section, which a single owner holds.',
  },
  sold: SCOPES.sold,
  soldNoun: 'homes',
  soldNote: 'Compare a sale by the lot, whether it touches the golf course land, and the age of the house: recorded years built here run from 1984 to 2024.',
  sections: [
    {
      id: 'homes',
      nav: 'The homes',
      eyebrow: 'What is here',
      title: '298 lots on four recorded plats, at a median of 1.00 acre',
      paragraphs: [
        'Bay Hill Estates is recorded on four plats under the name Stonewal Estates, spelled with one L: the original plat at Plat Book 47, Page 12; Plat 2 at Plat Book 61, Page 3; Plat 3 at Plat Book 71, Page 133; and PUD Plat 3A at Plat Book 105, Page 57. The county records 308 parcels inside them, 298 of them residential lots: 254 with a home and 44 vacant.',
        'The lots are unusually even. The median is 1.00 acre, half of all lots fall between 1.00 and 1.05 acres, and the smallest is 0.99 acre; the largest, at 10.42 acres, is the outlier. Recorded years built run from 1984 to 2024.',
        'Of the 44 vacant lots, 34 are in the newest section, PUD Plat 3A, where a single owner has held the lots since a purchase in 2023. The City approved a revised site plan for that section, which it calls Pod 3, in Resolution 46, 2025: 34 home sites, realigned roads, a preserve area, an emergency entrance gate at 120th Avenue North and a planned water and sewer system. Ask what will be built there and when.',
        `On our estates and acreage hub, Bay Hill Estates is listed under ${list(CATEGORIES)}.`,
      ],
      panels: [
        {
          title: 'How these counts were made',
          paragraphs: [
            'Counts come from the Palm Beach County Property Appraiser’s parcel layer as edited on December 14, 2026. A lot is a single-family or vacant residential parcel inside the plats; common areas, the gate tract and the golf land are not lots. A home is a lot with a recorded year built. The four plats together measure 601.9 acres.',
            'Every one of the 298 lots sits inside the City of Palm Beach Gardens boundary on the county’s municipal map. The Property Appraiser’s record gives West Palm Beach as the city, which is the mailing address, ZIP 33412.',
          ],
        },
      ],
      links: [{ label: 'Palm Beach County estates and acreage hub', href: HUB_PATH }],
    },
    {
      id: 'golf',
      nav: 'The golf course',
      eyebrow: 'Golf',
      title: 'A course being rebuilt as Triple Stick Golf Club',
      paragraphs: [
        'A golf course runs through Bay Hill Estates, and course frontage is the rule here rather than the exception: county parcel lines put 194 of the 298 lots against the golf land, counting a lot whose edge comes within about 5 meters of a golf parcel. The course land, about 105 acres inside the plats, is recorded under the same owner of record as PGA National Resort’s courses, cottages and hotel.',
        'PGA National Resort presents the course as Triple Stick Golf Club, a new private club at the resort, set within the Bay Hill Estates community on the routing of the former Estates Course. As the operator’s page read on December 15, 2026, the rebuilt course was scheduled to open in late fall 2026, with a clubhouse anticipated in 2028. The county’s 2026 aerial photography shows the course as bare, re-graded ground.',
        'The operator’s page describes a private club and says nothing about the homeowners of Bay Hill Estates. Whether owning a home here brings any right, priority or obligation to join is a question to put to the club and to the association before you buy. Our PGA National guide covers the resort and its own community; this page keeps to Bay Hill Estates.',
      ],
      points: [
        { title: 'Membership', text: 'Whether owning a home here brings any right, priority or obligation to join the club, and on what terms. We do not print fee figures; ask us and we will request them.' },
        { title: 'Your lot and the course', text: 'Whether the lot touches the golf land, how the rebuilt holes and paths run beside it, and what a current survey shows.' },
        { title: 'Construction', text: 'What work remains on the course and the clubhouse, and the schedule for it.' },
      ],
      links: [{ label: 'PGA National guide', href: '/communities/pga-national', note: 'The resort community whose club is rebuilding the course' }],
    },
    {
      id: 'association',
      nav: 'Gate and association',
      eyebrow: 'Security and governance',
      title: 'A guard gate on Bay Hill Drive, and the property owners association',
      paragraphs: [
        'The City of Palm Beach Gardens’ list of associations records a guard gate at 9100 Bay Hill Drive, staffed around the clock, in an entry updated in April 2026. The association owns the gate tract and the common areas in the county’s records.',
        'The association of record is Bay Hill Estates Property Owners Association, Inc. The City’s list shows it as Bay Hill Estates Property Associates, professionally managed.',
        'Before you write an offer, read the association’s recorded documents. They can govern what you build, add or keep on a lot, and can set rules of their own on top of the City’s zoning.',
      ],
      points: [
        { title: 'The gate', text: 'How guests, deliveries and contractors are admitted at the Bay Hill Drive gate.' },
        { title: 'Membership', text: 'Whether membership in the association comes with the lot, and what a sale requires from it.' },
        { title: 'Building and renovating', text: 'Whether plans need the association’s approval, what its standards cover (size, style, materials, setbacks) and how long a review takes.' },
        { title: 'Rules', text: 'Rentals, outbuildings, fences, animals and vehicles, from the declaration and any amendments.' },
        { title: 'Money', text: 'The budget, the assessment for the year and any special assessment, planned or under discussion. We do not print fee figures; ask us and we will request them.' },
      ],
      inquiry: { type: 'ownership-costs', label: 'Request Current Ownership Costs' },
    },
    {
      id: 'zoning',
      nav: 'Zoning and horses',
      eyebrow: 'What the land allows',
      title: 'Residential zoning under a planned unit development',
      paragraphs: [
        'The City’s zoning map shows every Bay Hill Estates lot as RL-3, Residential Low Density. City Resolution 46, 2025 recites that Ordinances 14 and 15, 2019 placed the annexed area under a planned unit development (PUD) overlay, with RL-3 and Conservation zoning beneath it. In a PUD, the City’s approval of the development governs which uses are allowed.',
        'So whether horses or other animals may be kept, or a barn or stable built, is a question to ask the City under that approval, and to check against the association’s recorded covenants. Buyers who want a private stable can look at Rustic Lakes, where the City’s zoning is AR and AE.',
      ],
      links: [{ label: 'Rustic Lakes', href: '/communities/rustic-lakes', note: 'Acreage near Northlake Boulevard where a private stable is a listed use' }],
    },
    {
      id: 'location',
      nav: 'Location and map',
      eyebrow: 'Where it sits',
      title: 'Northlake Boulevard, and the communities around it',
      paragraphs: [
        'Bay Hill Estates touches Northlake Boulevard at its north end, within about 17 meters of the plat outline, and shares boundaries with The Preserve at Bay Hill Estates and Rustic Lakes. North of Northlake Boulevard and west of Bay Hill Drive lies Avenir, by the bounds of its adopting ordinance.',
        'Every lot is inside the City of Palm Beach Gardens, with a West Palm Beach mailing address, ZIP 33412. The area joined the City by annexation, effective March 24, 2018, after a referendum on March 13, 2018, as City Resolution 46, 2025 records.',
        'Palm Beach Gardens City Hall, at 10500 North Military Trail, is about 10.6 miles and 24 minutes away by car, as a free-flow estimate with no traffic. Drive it at the hour you would use it.',
      ],
      map: true,
      links: [
        { label: 'The Preserve at Bay Hill Estates', href: '/communities/preserve-at-bay-hill-estates', note: 'The separate community next door, on its own plat' },
        { label: 'Avenir', href: '/communities/avenir', note: 'The development north of Northlake Boulevard' },
        { label: 'Private schools in north Palm Beach County', href: privateDirectoryHref(schoolsPlace(SLUG, 'palm-beach-gardens')!) },
      ],
    },
    {
      id: 'utilities',
      nav: 'Water and septic',
      eyebrow: 'Utilities',
      title: 'County water, and septic to check lot by lot',
      paragraphs: [
        'Bay Hill Estates is in Palm Beach County Water Utilities’ service area, not Seacoast’s. The county’s map of water service lines shows a line ending within 3 meters of 248 of the 254 homes, and the utility’s own service records, as held in the Florida Department of Health’s inventory, list all 254 on county water (both checked December 15, 2026).',
        'As of the City’s 2017 review, the City Engineer’s map for the annexation labelled the Bay Hill Estates area as water and fire flow only, with septic, and stated that no owner would be forced to connect. The Health Department’s inventory holds septic permits for 65 homes and no sewer record. The newest section’s approved site plan includes a planned sewer system; for an existing home, ask the seller for the septic permit and service history, and have the system inspected.',
      ],
      points: [
        { title: 'Septic', text: 'Permit, age, last pumping and any repairs, plus an inspection during your inspection period.' },
        { title: 'Water', text: 'The county utility account for the address and, for an older home, the age and material of the service line.' },
        { title: 'Sewer plans', text: 'Whether a sewer connection is planned for the street, and what it would involve for the house.' },
      ],
    },
    {
      id: 'buying',
      nav: 'Before you buy',
      eyebrow: 'Read before you offer',
      title: 'Renovation, replacement and the course',
      paragraphs: [
        'With homes recorded from 1984 to 2024 on lots of about an acre, the choice here runs from an older house to renovate, to a newer one, to one of the few vacant lots outside the newest section. Each comes back to the same papers: the association’s building rules, the City’s PUD approval, the septic records and, for most lots, where the course runs.',
        'Ask for permits on the roof, windows and any additions, a wind mitigation report and the age of the air conditioning. A survey shows where the lot lines, easements and setbacks fall, and where the lot meets the golf land.',
      ],
      links: [{ label: 'Palm Beach County home insurance rates', href: '/blog/palm-beach-county-home-insurance-rates-2026' }],
    },
    {
      id: 'compare',
      nav: 'Compare',
      eyebrow: 'Weighing your options',
      title: 'Bay Hill Estates next to The Preserve and Steeplechase',
      paragraphs: [
        'The Preserve at Bay Hill Estates, next door, is a separate community in the county’s records, with its own recorded plat and its own homeowners association. Its 194 lots have a median of 0.54 acre, about half the size of Bay Hill’s, and its homes were built from 2008 to 2016.',
        'Steeplechase, further east on Northlake Boulevard, is also guard-gated, on lots with a median of 1.07 acres and homes from 1981, and has no golf course inside it. Our comparisons set the records side by side.',
      ],
      links: [
        { label: 'Bay Hill Estates vs The Preserve at Bay Hill Estates', href: `${HUB_PATH}/bay-hill-estates-vs-preserve-at-bay-hill-estates` },
        { label: 'Steeplechase vs Bay Hill Estates', href: `${HUB_PATH}/steeplechase-vs-bay-hill-estates` },
        { label: 'All estate and acreage communities', href: HUB_PATH },
      ],
    },
  ],
  sell: {
    title: 'Selling a Bay Hill Estates home',
    paragraphs: [
      'Lots here are nearly all the same size, so the house itself, its age and condition, and where it sits on the course explain much of the difference between sales. Having the paperwork ready helps a buyer who is also lining up insurance and a septic inspection.',
    ],
    points: [
      { title: 'The lot', text: 'Acreage, whether it touches the golf land, any water or preserve behind it, and a current survey.' },
      { title: 'Documents', text: 'Permits, septic records, a wind mitigation report and the association’s documents.' },
      { title: 'Updates', text: 'Roof, impact windows and doors, air conditioning, kitchen and baths, with dates.' },
      { title: 'Comparable sales', text: 'Sales from inside Bay Hill Estates, adjusted for the lot, the course, age and condition.' },
    ],
  },
  related: [
    { label: 'The Preserve at Bay Hill Estates', href: '/communities/preserve-at-bay-hill-estates', note: 'A separate community next door, on lots of about half an acre' },
    { label: 'Steeplechase', href: '/communities/steeplechase', note: 'Guard-gated acre lots further east on Northlake Boulevard' },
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
      a: 'County records show 298 lots on four recorded plats: 254 with a home, built from 1984 to 2024, and 44 vacant, 34 of them in the newest section.',
    },
    {
      q: 'How big are the lots in Bay Hill Estates?',
      a: 'The median lot is 1.00 acre, and half of all lots are between 1.00 and 1.05 acres. The smallest is 0.99 acre and the largest 10.42 acres.',
    },
    {
      q: 'Is there a golf course in Bay Hill Estates?',
      a: 'Yes. A course runs through the community, and 194 of the 298 lots touch its land. It is being rebuilt as Triple Stick Golf Club, which PGA National Resort scheduled to open in late fall 2026 (operator’s page, checked December 15, 2026). Ask the club and the association whether owning a home brings any right or obligation to join.',
    },
    {
      q: 'Is Bay Hill Estates gated?',
      a: 'Yes. The City’s list of associations records a guard gate at 9100 Bay Hill Drive, staffed around the clock (entry updated April 2026).',
    },
    {
      q: 'Is Bay Hill Estates in Palm Beach Gardens or West Palm Beach?',
      a: 'Every lot is inside the City of Palm Beach Gardens; the mailing address is West Palm Beach, ZIP 33412. The area was annexed into the City in 2018.',
    },
    {
      q: 'Is Bay Hill Estates on public water and sewer?',
      a: 'Palm Beach County Water Utilities supplies the water. As of the City’s 2017 review, the area was on septic, and Health Department records show septic permits for 65 homes, so ask for the records for the home you are considering.',
    },
    {
      q: 'Can I keep horses in Bay Hill Estates?',
      a: 'The lots sit under a planned unit development, whose City approval governs the uses allowed. Ask the City what that approval permits for the lot, and check the association’s covenants.',
    },
    {
      q: 'Is The Preserve part of Bay Hill Estates?',
      a: 'The Preserve at Bay Hill Estates is a separate community in the county’s records, with its own recorded plat and its own homeowners association, and it has its own guide.',
    },
  ],
  sources: [
    {
      label: 'Palm Beach County recorded plats: Stonewal Estates, Plat Book 47, Page 12; Plat 2, Plat Book 61, Page 3; Plat 3, Plat Book 71, Page 133; PUD Plat 3A, Plat Book 105, Page 57',
      url: SOURCES['pbc-plats'].url,
    },
    ...estateFactSources(SLUG),
    SOURCES.flwmi,
    SOURCES['pbc-aerial-2026'],
    ZONING_MAP,
    RESOLUTION_46,
  ],
  disclaimer:
    'Counts, lot sizes, years built, roads and utility records are from public records retrieved in December 2026; the parcel layer was last edited December 14, 2026. The course details are the operator’s, as its page read on December 15, 2026, and can change. The drive time is a free-flow estimate. Association rules, assessments and security arrangements are set by the association and its recorded documents, and zoning by the City: review them for the home you are considering.',
  map: {
    description: 'Map of the Bay Hill Estates plat boundary in Palm Beach Gardens, with the neighboring Preserve at Bay Hill Estates and Rustic Lakes outlines shaded',
    caption: 'The outline is the four recorded Stonewal Estates plats, which are Bay Hill Estates. The shaded areas are The Preserve at Bay Hill Estates and Rustic Lakes, separate communities.',
    attribution: 'Boundaries: Palm Beach County plat outlines',
    boundary: BAY_HILL_ESTATES_BOUNDARY,
    zones: [
      { label: 'The Preserve at Bay Hill Estates (a separate community)', rings: PRESERVE_AT_BAY_HILL_ESTATES_BOUNDARY, tone: 'context' },
      { label: 'Rustic Lakes (a separate community)', rings: RUSTIC_LAKES_BOUNDARY, tone: 'context' },
    ],
  },
}
