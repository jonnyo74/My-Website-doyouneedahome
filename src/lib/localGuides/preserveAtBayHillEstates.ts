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
import { getEstate } from '../estates/facts.ts'
import { HUB_PATH, lifestyleLabel } from '../estates/hub.ts'
import { estateFactSources, estateJurisdictionRow, estateQuickFacts } from '../estates/quickFacts.ts'
import { ESTATE_SCOPES } from '../estates/scopes.ts'
import { SOURCES } from '../estates/sources.ts'
import { privateDirectoryHref, schoolsPlace } from '../schools.ts'
import type { LocalGuide } from './types.ts'

const SLUG = 'preserve-at-bay-hill-estates'
const SCOPES = ESTATE_SCOPES[SLUG]
const ESTATE = getEstate(SLUG)!
/** Hub category names, quoted: they are names, read mid-sentence. */
const CATEGORIES = ESTATE.lifestyles.map((l) => `“${lifestyleLabel(l.key)}”`)

const list = (items: string[]) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`)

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
    'The Preserve at Bay Hill Estates is a Palm Beach Gardens neighborhood of 194 homes built from 2008 to 2016, on lots of about half an acre (the median is 0.54). Take a look here if you want a newer house without a full acre to care for. It sits beside Bay Hill Estates, with a West Palm Beach mailing address.',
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
  factsBelowListings: true,
  quickFacts: [...estateQuickFacts(SLUG), estateJurisdictionRow(SLUG)],
  listings: {
    scope: SCOPES.homes,
    noun: 'homes',
    areaNote:
      'These are listings the MLS files under The Preserve at Bay Hill Estates and Bay Hill Estates names, kept to The Preserve’s plat line. Bay Hill Estates is filed under the same names; its homes are not shown here.',
    intro: 'Homes for sale inside The Preserve. With 194 homes in all, there may be none for sale at a given moment, so ask us to send you new ones as they come up.',
  },
  land: {
    scope: SCOPES.land,
    noun: 'lots',
    intro: 'All 194 homesites in The Preserve have been developed, so you are generally looking at existing homes rather than vacant lots. A vacant lot listed here would appear in this spot.',
  },
  sold: SCOPES.sold,
  soldNoun: 'homes',
  soldNote: 'When you compare a sale, look at the lot, what is behind it and the condition of the house. Recorded years built here run from 2008 to 2016.',
  sections: [
    {
      id: 'homes',
      nav: 'The homes',
      eyebrow: 'What it is like',
      title: '194 homes built 2008 to 2016',
      paragraphs: [
        'These are roomy houses. A typical home has about 4,100 square feet of living area, and you will find both one-story and two-story homes.',
        'Lots are about half an acre, roughly half what you would get next door in Bay Hill Estates. Before you picture a pool or an outdoor kitchen, check the survey and the association’s rules.',
        'Because the houses were built within a few years of each other, look closely at updates, condition and what you see out back.',
        `On our estates and acreage hub, The Preserve is listed under ${list(CATEGORIES)}, beside Bay Hill Estates and the other estate communities in our guides.`,
      ],
      points: [
        { title: 'Living area', text: 'About 2,839 to 6,680 square feet, with a median of about 4,100.' },
        { title: 'Stories', text: '131 homes are one story and 63 are two stories.' },
        { title: 'Lots', text: 'Half fall between 0.50 and 0.59 acre. The smallest is 0.47 acre and the largest 1.19 acres.' },
      ],
      panels: [
        {
          title: 'The plat and how these counts were made',
          paragraphs: [
            'The Preserve is one recorded plat, Bayhill Estates PUD, at Plat Book 110, Page 16. Despite its name, that plat holds only The Preserve: the original Bay Hill Estates lots are on the Stonewal Estates plats next door. The county records 204 parcels inside it: 194 residential lots, every one with a home, and 10 other parcels, among them the common areas and a golf-course parcel.',
            'Counts come from the Palm Beach County Property Appraiser’s parcel layer as edited on December 14, 2026. A lot is a single-family or vacant residential parcel inside the plat; common areas and the golf parcel are not lots. A home is a lot with a recorded year built. Living area and stories come from the Property Appraiser’s record for each home. The plat outline measures 374.5 acres, much of it the wetland tract described under the association.',
          ],
        },
        {
          title: 'How the plan came about',
          paragraphs: [
            'The City and the County treat The Preserve as Phase II of the same planned unit development as Bay Hill Estates, though it has its own recorded plat and its own homeowners association. The County approved a revised master plan for that second phase in 2004 (Resolution R-2004-2429), and a 2010 amendment (Resolution R-2010-0442) lists its plat among those the development takes in.',
          ],
        },
      ],
      links: [{ label: 'Palm Beach County estates and acreage hub', href: HUB_PATH }],
    },
    {
      id: 'association',
      nav: 'The association',
      eyebrow: 'Living with an HOA',
      title: 'The Preserve at Bay Hill Estates Homeowners Association',
      paragraphs: [
        'The Preserve has its own homeowners association, and it owns the common areas. One of them is large: about 169 acres that show as wetland dotted with tree islands in the county’s 2026 aerial photos. The same photos show tennis courts and a parking area by the lake near the homes.',
        'Before you write an offer, read the association’s recorded documents. They can govern what you build, add or keep on a lot, and can set rules of their own on top of the City’s zoning.',
      ],
      points: [
        { title: 'Entrances', text: 'Ask how the entrances work, who runs them and how guests and deliveries get in.' },
        { title: 'Membership', text: 'Does membership in the association come with the lot, and do owners also belong to, or pay into, any other association or district?' },
        { title: 'Building and renovating', text: 'Do plans need the association’s approval, what do its standards cover and how long does a review take?' },
        { title: 'Rules', text: 'What do the declaration and amendments say about rentals, fences, pools, animals and vehicles?' },
        { title: 'Amenities', text: 'What does the association own and maintain beyond the courts, and who may use it?' },
        { title: 'Money', text: 'Ask for the budget, this year’s assessment and any special assessment. We do not print fee figures; ask us and we will request them.' },
      ],
      panels: [
        {
          title: 'Association records',
          paragraphs: [
            'The association of record is The Preserve at Bay Hill Estates Homeowners Association, Inc. It was registered with the state in 2005 as The Estates at Bayhill Homeowners Association, took its present name in 2008, and took title to the community’s common areas on November 25, 2013. The City’s list of associations shows it as professionally managed.',
            'The largest common area is a tract of about 169 acres, with a second piece of about 7 acres.',
          ],
        },
      ],
      inquiry: { type: 'ownership-costs', label: 'Request Current Ownership Costs' },
    },
    {
      id: 'zoning',
      nav: 'Golf and horses',
      eyebrow: 'What the land allows',
      title: 'Golf, horses and what to ask',
      paragraphs: [
        'There is a golf-course parcel of about 12 acres inside The Preserve, with a separate owner, not the association. No home lot here touches it. Ask what it is used for, and whether owning a home carries any golf membership right or obligation.',
        'Thinking about horses or other animals? The neighborhood is a planned unit development, and the City’s approval for it governs what is allowed. Ask the City about that approval, and check the association’s documents.',
      ],
      panels: [
        {
          title: 'Zoning records',
          paragraphs: [
            'The City’s zoning map shows 192 of the 194 lots in RL-3, Residential Low Density; the other two fall on a district edge or a map label. The recorded plat is a planned unit development (PUD).',
          ],
        },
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
        'The Preserve sits by Orange Boulevard, with Bay Hill Estates and Rustic Lakes as neighbors.',
        'Your mail will say West Palm Beach, ZIP 33412, but every lot is inside the City of Palm Beach Gardens. City Hall is about 10.7 miles away, roughly 24 minutes by car without traffic. We suggest driving your regular routes at the hour you would actually make them.',
      ],
      map: true,
      panels: [
        {
          title: 'Location records',
          paragraphs: [
            'Orange Boulevard is the nearest major road, within about 11 meters of the plat. Every one of the 194 lots sits inside the City of Palm Beach Gardens boundary on the county’s municipal map. The Property Appraiser’s record gives West Palm Beach as the city, which is the mailing address. City Hall is at 10500 North Military Trail, and the drive time is a free-flow estimate.',
          ],
        },
      ],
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
        'Water here comes under Palm Beach County Water Utilities’ service area, and the Florida Department of Health’s inventory lists all 194 homes on public water.',
        'For the house you like, ask whether it is connected to county sewer or has a septic system, and for the records that show it.',
      ],
      points: [
        { title: 'Sewer', text: 'Ask whether the house is on county sewer or septic, and for the utility account or septic permit.' },
        { title: 'Water', text: 'Ask for the county utility account for the address.' },
      ],
      panels: [
        {
          title: 'Utility records',
          paragraphs: [
            'The public water entry comes from the utility’s own service records, as carried in the state inventory read on December 15, 2026.',
          ],
        },
      ],
    },
    {
      id: 'buying',
      nav: 'Before you buy',
      eyebrow: 'Our checklist',
      title: 'Newer homes, and what to check',
      paragraphs: [
        'Built between 2008 and 2016, these homes are newer than many, but still old enough to ask what has been replaced. Ask for permits on the roof, windows and any additions, a wind mitigation report and the age of the air conditioning.',
        'Walk the back of the lot, too. Is it water, the wetland tract or another house? A survey shows where the lot lines, easements and setbacks fall before you plan a pool, summer kitchen or addition, and the association can tell you what it allows.',
      ],
      links: [{ label: 'Palm Beach County home insurance rates', href: '/blog/palm-beach-county-home-insurance-rates-2026' }],
    },
    {
      id: 'compare',
      nav: 'Compare',
      eyebrow: 'Weighing your options',
      title: 'The Preserve or Bay Hill Estates',
      paragraphs: [
        'Want newer homes and a smaller yard? Start with The Preserve, where homes date from 2008 to 2016 on lots with a median of 0.54 acre. Want a full acre? Look at Bay Hill Estates, where the median lot is 1.00 acre, homes date from 1984 to 2024 and a golf course is being rebuilt through the neighborhood.',
        'The City and the County treat The Preserve as Phase II of the same planned unit development as Bay Hill Estates, but each has its own recorded plat and its own association. Our comparison sets them side by side.',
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
      'With homes this close in age, small differences count. We can help you price yours against the right sales and gather the paperwork a buyer will want for insurance and inspections.',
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
      a: 'County records show 194 homes, built from 2008 to 2016. Every homesite has been developed, so you are generally looking at existing homes rather than lots to build on.',
    },
    {
      q: 'How big are the lots in The Preserve?',
      a: 'About half an acre. The median is 0.54 acre, half of the lots are between 0.50 and 0.59 acre, the smallest is 0.47 acre and the largest 1.19 acres.',
    },
    {
      q: 'Is The Preserve part of Bay Hill Estates?',
      a: 'The City and the County treat The Preserve as Phase II of the same planned unit development as Bay Hill Estates, but it has its own recorded plat and its own homeowners association, and it has its own guide.',
    },
    {
      q: 'Is there a golf course in The Preserve?',
      a: 'There is a golf-course parcel of about 12 acres inside the neighborhood, held by a separate owner, and no Preserve lot touches it. Ask what it is used for and whether owning a home here carries any membership right or obligation.',
    },
    {
      q: 'Can I keep horses in The Preserve?',
      a: 'Please check before you count on it. The neighborhood is a planned unit development, whose City approval governs the uses allowed. Ask the City what that approval permits, and check the association’s recorded documents.',
    },
    {
      q: 'Is The Preserve in Palm Beach Gardens or West Palm Beach?',
      a: 'It is in the City of Palm Beach Gardens, every lot. The mailing address is West Palm Beach, ZIP 33412.',
    },
    {
      q: 'Is The Preserve on public water and sewer?',
      a: 'The Florida Department of Health’s inventory lists every home on public water, from Palm Beach County Water Utilities’ own records. Ask for the utility account, and whether the home you are considering is on county sewer or septic.',
    },
    {
      q: 'What amenities does The Preserve have?',
      a: 'The county’s 2026 aerial photos show tennis courts and a parking area beside the lake. Ask the association what else it owns and maintains.',
    },
  ],
  sources: [
    { label: 'Palm Beach County recorded plats: Bayhill Estates PUD, Plat Book 110, Page 16', url: SOURCES['pbc-plats'].url },
    ...estateFactSources(SLUG),
    // Living area and stories (research B20).
    SOURCES['pao-details'],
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
