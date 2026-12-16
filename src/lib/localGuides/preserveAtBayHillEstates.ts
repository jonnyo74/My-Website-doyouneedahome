// The Preserve at Bay Hill Estates, City of Palm Beach Gardens (West Palm Beach
// mailing address). Estates & acreage batch 1 (2026-12-15).
//
// Every claim here comes from docs/estates-acreage-research.md ("The Preserve at Bay
// Hill Estates", "Comparison fields") or from the fact table
// (src/lib/estates/facts.ts). The quick facts are estateQuickFacts() output. Left
// out, per the research file's "Not on the page" list: a gate (no gate fact, so the
// page never calls it gated and asks instead), whether owners belong to or pay into
// any other association, amenities beyond the courts seen from the air, the builder
// and sales history, sewer (108 of 194 homes have a utility sewer record, the rest
// are unknown, so the page states nothing and asks), and any golf fact for the
// 12-acre golf parcel inside the plat.
//
// The City (Resolution 46, 2025) and the County (R-2004-2429, R-2010-0442) treat The
// Preserve as Phase II of the same planned unit development as Bay Hill Estates. It has
// its own plat (PB 110/16), its own association and its own page and listing scope;
// the page says "Phase II" only beside its own plat and association (Task 6c). The
// City's joint "Bay Hill Estates PUD" label stays in the research file. The map draws
// only The Preserve's plat; Bay Hill Estates and Rustic Lakes are context shading.
//
// House rules: no dollar figures, no hedging wording, no club or builder links, no
// school names. Horse-keeping is a question for the City under the PUD approval,
// never "allowed" or "not allowed".

import { BAY_HILL_ESTATES_BOUNDARY } from '../estates/geometry/bay-hill-estates.ts'
import { PRESERVE_AT_BAY_HILL_ESTATES_BOUNDARY } from '../estates/geometry/preserve-at-bay-hill-estates.ts'
import { RUSTIC_LAKES_BOUNDARY } from '../estates/geometry/rustic-lakes.ts'
import { HUB_PATH } from '../estates/hub.ts'
import { estateFactSources, estateJurisdictionRow, estateQuickFacts } from '../estates/quickFacts.ts'
import { ESTATE_SCOPES } from '../estates/scopes.ts'
import { SOURCES } from '../estates/sources.ts'
import { privateDirectoryHref, schoolsPlace } from '../schools.ts'
import type { LocalGuide } from './types.ts'

const SLUG = 'preserve-at-bay-hill-estates'
const SCOPES = ESTATE_SCOPES[SLUG]

export const PRESERVE_AT_BAY_HILL_ESTATES: LocalGuide = {
  slug: SLUG,
  name: 'The Preserve at Bay Hill Estates',
  citySlug: 'palm-beach-gardens',
  cityName: 'Palm Beach Gardens',
  // Structured data only: the parcel record's city is the mailing city, West Palm
  // Beach, ZIP 33412 (pao-parcels; research file).
  locality: 'West Palm Beach',
  postalCode: '33412',
  eyebrow: 'Palm Beach Gardens homes',
  h1: 'The Preserve at Bay Hill Estates Homes for Sale',
  intro:
    'The Preserve at Bay Hill Estates is a community of 194 homes in the City of Palm Beach Gardens, with a West Palm Beach mailing address, beside Bay Hill Estates. The City and the County treat it as Phase II of the same planned unit development as Bay Hill Estates, with its own recorded plat and its own homeowners association. Every lot has a home, built from 2008 to 2016, and the median lot is 0.54 acre.',
  meta: {
    title: 'The Preserve at Bay Hill Estates Homes for Sale | Guide',
    description:
      'The Preserve at Bay Hill Estates homes for sale: 194 homes built 2008 to 2016 on lots with a median of 0.54 acre, the association, zoning, utilities and recent sales.',
  },
  dateModified: '2026-12-15',
  reviewedLabel: 'December 2026',
  hero: {
    src: '/images/preserve-at-bay-hill-estates/preserve-at-bay-hill-estates-aerial.jpg',
    width: 2000,
    height: 1140,
    alt: 'Aerial photograph of The Preserve at Bay Hill Estates: houses with pools around a lake and along a road ending in a circle, a tennis court and a second court at lower left, and bare, re-graded open ground at upper left',
    caption: 'The Preserve at Bay Hill Estates from above.',
    credit: 'Aerial: Palm Beach County, 2026',
  },
  quickFacts: [...estateQuickFacts(SLUG), estateJurisdictionRow(SLUG)],
  listings: {
    scope: SCOPES.homes,
    noun: 'homes',
    areaNote:
      'These are listings the MLS files under The Preserve at Bay Hill Estates and Bay Hill Estates names, kept to The Preserve’s plat line. Bay Hill Estates is filed under the same names; its homes are not shown here.',
    intro: 'Homes listed for sale inside The Preserve. With 194 homes in the community, there may be none for sale at a given time; ask us to send new ones as they list.',
  },
  land: {
    scope: SCOPES.land,
    noun: 'lots',
    intro: 'Every one of the 194 lots has a home in the county’s records. A vacant lot listed inside the plat line would appear here.',
  },
  sold: SCOPES.sold,
  soldNoun: 'homes',
  soldNote: 'Compare a sale by its lot, what lies behind it, and the condition of the house: recorded years built here run from 2008 to 2016.',
  sections: [
    {
      id: 'homes',
      nav: 'The homes',
      eyebrow: 'What is here',
      title: '194 homes on one recorded plat, built 2008 to 2016',
      paragraphs: [
        'The Preserve is one recorded plat, Bayhill Estates PUD, at Plat Book 110, Page 16. Despite its name, that plat holds only The Preserve: the original Bay Hill Estates lots are on the Stonewal Estates plats next door. The county records 204 parcels inside it: 194 residential lots, every one with a home, and 10 other parcels, among them the common areas and a golf-course parcel.',
        'Half of the lots fall between 0.50 and 0.59 acre, and the median is 0.54 acre, roughly half the size of a typical Bay Hill Estates lot. The smallest is 0.47 acre and the largest 1.19 acres. Recorded years built run only from 2008 to 2016, so the houses are close in age.',
        'Our estates and acreage hub sets The Preserve’s records beside Bay Hill Estates and the other estate communities in our guides.',
      ],
      panels: [
        {
          title: 'How these counts were made',
          paragraphs: [
            'Counts come from the Palm Beach County Property Appraiser’s parcel layer as edited on December 14, 2026. A lot is a single-family or vacant residential parcel inside the plat; common areas and the golf parcel are not lots. A home is a lot with a recorded year built. The plat outline measures 374.5 acres, much of it the wetland tract described under the association.',
            'Every one of the 194 lots sits inside the City of Palm Beach Gardens boundary on the county’s municipal map. The Property Appraiser’s record gives West Palm Beach as the city, which is the mailing address, ZIP 33412.',
          ],
        },
      ],
      links: [{ label: 'Palm Beach County estates and acreage hub', href: HUB_PATH }],
    },
    {
      id: 'association',
      nav: 'The association',
      eyebrow: 'Governance',
      title: 'The Preserve at Bay Hill Estates Homeowners Association',
      paragraphs: [
        'The association of record is The Preserve at Bay Hill Estates Homeowners Association, Inc. It was registered with the state in 2005 as The Estates at Bayhill Homeowners Association, took its present name in 2008, and took title to the community’s common areas on November 25, 2013. The City’s list of associations shows it as professionally managed.',
        'Its largest common area is a tract of about 169 acres, with a second piece of about 7 acres, that the county’s 2026 aerial photography shows as wetland with tree islands. The same photography shows tennis courts and a parking area beside the lake by the homes.',
        'Before you write an offer, read the association’s recorded documents. They can govern what you build, add or keep on a lot, and can set rules of their own on top of the City’s zoning.',
      ],
      points: [
        { title: 'Entrances', text: 'How the entrances work: whether there is a gate, who runs it, and how guests and deliveries are admitted.' },
        { title: 'Membership', text: 'Whether membership in the association comes with the lot, and whether owners also belong to, or pay into, any other association or district.' },
        { title: 'Building and renovating', text: 'Whether plans need the association’s approval, what its standards cover and how long a review takes.' },
        { title: 'Rules', text: 'Rentals, fences, pools, animals and vehicles, from the declaration and any amendments.' },
        { title: 'Amenities', text: 'What the association owns and maintains beyond the courts, and who may use it.' },
        { title: 'Money', text: 'The budget, the assessment for the year and any special assessment. We do not print fee figures; ask us and we will request them.' },
      ],
      inquiry: { type: 'ownership-costs', label: 'Request Current Ownership Costs' },
    },
    {
      id: 'zoning',
      nav: 'Golf and horses',
      eyebrow: 'What the land allows',
      title: 'A golf parcel no lot touches, and the PUD approval',
      paragraphs: [
        'The county records one golf-course parcel of about 12 acres inside the plat, held by a separate owner, not the association, and no Preserve lot touches it. Ask what the parcel is used for, and whether owning a home here carries any golf membership right or obligation.',
        'The City’s zoning map shows 192 of the 194 lots in RL-3, Residential Low Density; the other two fall on a district edge or a map label. The recorded plat is a planned unit development, and a PUD’s City approval governs the uses allowed in it. Whether horses or other animals may be kept is a question to ask the City under that approval, and to check against the association’s recorded documents.',
      ],
      links: [
        { label: 'Bay Hill Estates', href: '/communities/bay-hill-estates', note: 'Next door, on its own plats, with a golf course through it' },
        { label: 'Rustic Lakes', href: '/communities/rustic-lakes', note: 'Acreage near Northlake Boulevard where a private stable is a listed use' },
      ],
    },
    {
      id: 'location',
      nav: 'Location and map',
      eyebrow: 'Where it sits',
      title: 'Orange Boulevard, beside Bay Hill Estates and Rustic Lakes',
      paragraphs: [
        'Orange Boulevard is the nearest major road, within about 11 meters of the plat. The Preserve shares boundaries with Bay Hill Estates and Rustic Lakes.',
        'Every lot is inside the City of Palm Beach Gardens, with a West Palm Beach mailing address, ZIP 33412. Palm Beach Gardens City Hall, at 10500 North Military Trail, is about 10.7 miles and 24 minutes away by car, as a free-flow estimate with no traffic. Drive it at the hour you would use it.',
      ],
      map: true,
      links: [
        { label: 'Bay Hill Estates', href: '/communities/bay-hill-estates', note: 'Lots of about an acre on the Stonewal Estates plats' },
        { label: 'Private schools in north Palm Beach County', href: privateDirectoryHref(schoolsPlace(SLUG, 'palm-beach-gardens')!) },
      ],
    },
    {
      id: 'utilities',
      nav: 'Water and sewer',
      eyebrow: 'Utilities',
      title: 'County water, and sewer to ask about for each house',
      paragraphs: [
        'The Preserve is in Palm Beach County Water Utilities’ service area, and the Florida Department of Health’s inventory lists all 194 homes on public water, from the utility’s own service records (inventory read December 15, 2026).',
        'Ask whether the house you are considering is connected to county sewer or has a septic system, and for the account or permit records that show it.',
      ],
      points: [
        { title: 'Sewer', text: 'Whether the house is on county sewer or septic, with the utility account or the septic permit.' },
        { title: 'Water', text: 'The county utility account for the address.' },
      ],
    },
    {
      id: 'buying',
      nav: 'Before you buy',
      eyebrow: 'Read before you offer',
      title: 'Newer homes, and what to check',
      paragraphs: [
        'With every home built between 2008 and 2016, the questions here turn on condition, updates and the lot. Check what lies behind the lot, whether water, the wetland tract or another house, and what the association allows you to add.',
        'Ask for permits on the roof, windows and any additions, a wind mitigation report and the age of the air conditioning. A survey shows where the lot lines, easements and setbacks fall before you plan a pool, summer kitchen or addition.',
      ],
      links: [{ label: 'Palm Beach County home insurance rates', href: '/blog/palm-beach-county-home-insurance-rates-2026' }],
    },
    {
      id: 'compare',
      nav: 'Compare',
      eyebrow: 'Weighing your options',
      title: 'The Preserve or Bay Hill Estates',
      paragraphs: [
        'The two neighbors share part of a name and a boundary. The City and the County treat The Preserve as Phase II of the same planned unit development as Bay Hill Estates, but each has its own recorded plat and its own association. Bay Hill Estates has lots of about twice the size, with a median of 1.00 acre, homes recorded from 1984 to 2024 and a golf course being rebuilt through it. The Preserve’s homes are all from 2008 to 2016, on lots with a median of 0.54 acre. Our comparison sets the records side by side.',
      ],
      links: [
        { label: 'Bay Hill Estates vs The Preserve at Bay Hill Estates', href: `${HUB_PATH}/bay-hill-estates-vs-preserve-at-bay-hill-estates` },
        { label: 'All estate and acreage communities', href: HUB_PATH },
      ],
    },
  ],
  sell: {
    title: 'Selling a home in The Preserve',
    paragraphs: [
      'When you compare Preserve sales, compare the lot, what lies behind it, the year built and the updates. Having the paperwork ready helps a buyer who is also lining up insurance and inspections.',
    ],
    points: [
      { title: 'The lot', text: 'Acreage, what lies behind it, and a current survey.' },
      { title: 'Documents', text: 'Permits, utility records, a wind mitigation report and the association’s documents.' },
      { title: 'Updates', text: 'Roof, impact windows and doors, air conditioning, kitchen and baths, with dates.' },
      { title: 'Comparable sales', text: 'Sales from inside The Preserve, adjusted for the lot, condition and updates.' },
    ],
  },
  related: [
    { label: 'Bay Hill Estates', href: '/communities/bay-hill-estates', note: 'Next door, on lots of about an acre' },
    { label: 'Rustic Lakes', href: '/communities/rustic-lakes', note: 'Lots of about five acres beside The Preserve' },
    { label: 'Palm Beach Gardens homes', href: '/communities/palm-beach-gardens' },
    { label: 'Palm Beach County estates and acreage', href: HUB_PATH },
  ],
  reading: [
    { label: 'Best neighborhoods in Palm Beach Gardens', href: '/blog/best-neighborhoods-in-palm-beach-gardens-florida' },
    { label: 'Cost of living in Palm Beach Gardens', href: '/blog/cost-of-living-in-palm-beach-gardens-florida' },
  ],
  faqs: [
    {
      q: 'How many homes are in The Preserve at Bay Hill Estates?',
      a: 'County records show 194 lots on one recorded plat, every one with a home, built from 2008 to 2016.',
    },
    {
      q: 'How big are the lots in The Preserve?',
      a: 'Half of the lots are between 0.50 and 0.59 acre, and the median is 0.54 acre. The smallest is 0.47 acre and the largest 1.19 acres.',
    },
    {
      q: 'Is The Preserve part of Bay Hill Estates?',
      a: 'The City and the County treat The Preserve as Phase II of the same planned unit development as Bay Hill Estates, but it has its own recorded plat and its own homeowners association, and it has its own guide. Bay Hill Estates is on the Stonewal Estates plats next door.',
    },
    {
      q: 'Is there a golf course in The Preserve?',
      a: 'The county records a golf-course parcel of about 12 acres inside the plat, held by a separate owner, and no Preserve lot touches it. Ask what it is used for and whether owning a home here carries any membership right or obligation.',
    },
    {
      q: 'Can I keep horses in The Preserve?',
      a: 'The plat is a planned unit development, whose City approval governs the uses allowed. Ask the City what that approval permits, and check the association’s recorded documents.',
    },
    {
      q: 'Is The Preserve in Palm Beach Gardens or West Palm Beach?',
      a: 'Every lot is inside the City of Palm Beach Gardens; the mailing address is West Palm Beach, ZIP 33412.',
    },
    {
      q: 'Is The Preserve on public water and sewer?',
      a: 'The Florida Department of Health’s inventory lists every home on public water, from Palm Beach County Water Utilities’ own records. Ask for the utility account, and whether the home you are considering is on county sewer or septic.',
    },
    {
      q: 'What amenities does The Preserve have?',
      a: 'The county’s 2026 aerial photography shows tennis courts and a parking area beside the lake. Ask the association what else it owns and maintains.',
    },
  ],
  sources: [
    { label: 'Palm Beach County recorded plats: Bayhill Estates PUD, Plat Book 110, Page 16', url: SOURCES['pbc-plats'].url },
    ...estateFactSources(SLUG),
    SOURCES['pbg-hoa-list'],
    SOURCES['pbg-zoning-map'],
    // "Phase II of the same planned unit development" (Task 6c).
    SOURCES['pbg-res-46-2025'],
    SOURCES['pbc-r-2004-2429'],
    SOURCES['pbc-r-2010-0442'],
    // "where a private stable is a listed use" (the Rustic Lakes link note).
    SOURCES['pbg-code-78-159'],
  ],
  disclaimer:
    'Counts, lot sizes, years built, roads and utility records are from public records retrieved in December 2026; the parcel layer was last edited December 14, 2026. Features seen from the air are from the county’s 2026 photography. The drive time is a free-flow estimate. Association rules and assessments are set by the association and its recorded documents, and zoning by the City: review them for the home you are considering.',
  map: {
    description: 'Map of The Preserve at Bay Hill Estates plat boundary in Palm Beach Gardens, with the neighboring Bay Hill Estates and Rustic Lakes outlines shaded',
    caption: 'The outline is the recorded Bayhill Estates PUD plat, which is The Preserve. The shaded areas are Bay Hill Estates, on its own plats, and Rustic Lakes.',
    attribution: 'Boundaries: Palm Beach County plat outlines',
    boundary: PRESERVE_AT_BAY_HILL_ESTATES_BOUNDARY,
    zones: [
      { label: 'Bay Hill Estates (its own plats and association)', rings: BAY_HILL_ESTATES_BOUNDARY, tone: 'context' },
      { label: 'Rustic Lakes (a separate community)', rings: RUSTIC_LAKES_BOUNDARY, tone: 'context' },
    ],
  },
}
