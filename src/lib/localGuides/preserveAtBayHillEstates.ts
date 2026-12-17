// The Preserve at Bay Hill Estates, City of Palm Beach Gardens (West Palm Beach
// mailing address). Estates & acreage batch 1 (2026-12-15); accuracy pass and recorded
// covenants (Task C2, 2026-12-16).
//
// Every claim here comes from docs/estates-acreage-research.md ("The Preserve at Bay
// Hill Estates", "Comparison fields"), from the fact table (src/lib/estates/facts.ts)
// or from The Preserve's recorded declaration, read at the Clerk on December 16, 2026
// in the copy re-recorded with the 2013 notice (bayhill-covenants-clerk.md). The quick
// facts are estateQuickFacts() output. Left out, per the research file's "Not on the
// page" list: a gate (no gate fact, so the page never calls it gated and asks
// instead), amenities beyond the courts seen from the air (the photos show neither
// owner nor who may use them, so the page asks), the builder and sales history, and
// any golf fact for the 12-acre golf parcel inside the plat. The declaration's §11.1 is
// stated no stronger than it reads: ownership gives no vested right to use the golf and
// sports properties it names (final wave I-1), and no recorded document read ties the
// 12-acre parcel to those properties. Sewer: 108 of 194 homes have a utility sewer record and
// the rest are ungraded, so the main copy states nothing and asks; the panel gives the
// partial count as partial.
//
// The City (Resolution 46, 2025) and the County (R-2004-2429, R-2010-0442) treat The
// Preserve as Phase II of the same planned unit development as Bay Hill Estates. It has
// its own plat (PB 110/16), its own association and its own page and listing scope;
// the page says "Phase II" only beside its own plat and association (Task 6c). The
// City's joint "Bay Hill Estates PUD" label stays in the research file. The one recorded
// tie stated is the owners' share of Bay Hill's general common costs (declaration
// §12.1); no shared amenity, golf access, entrance or wastewater is assumed. The map
// draws only The Preserve's plat; Bay Hill Estates and Rustic Lakes are context shading.
//
// House rules: no dollar figures, no hedging wording, no club or builder links, no
// school names. Horse-keeping is a question for the City under the PUD approval,
// never "allowed" or "not allowed"; the declaration's pet rule is stated as written.

import { BAY_HILL_ESTATES_BOUNDARY } from '../estates/geometry/bay-hill-estates.ts'
import { PRESERVE_AT_BAY_HILL_ESTATES_BOUNDARY } from '../estates/geometry/preserve-at-bay-hill-estates.ts'
import { RUSTIC_LAKES_BOUNDARY } from '../estates/geometry/rustic-lakes.ts'
import { getEstate } from '../estates/facts.ts'
import { HOW_WE_KNOW } from '../estates/howWeKnow.ts'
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
    'The Preserve at Bay Hill Estates is a Palm Beach Gardens neighborhood of 194 homes built from 2008 to 2016, on lots of about half an acre (the median is 0.54 acre). It has its own homeowners association and sits beside Bay Hill Estates, with a West Palm Beach mailing address.',
  meta: {
    title: 'The Preserve at Bay Hill Estates Homes for Sale | Guide',
    description:
      'The Preserve at Bay Hill Estates homes for sale: 194 homes built 2008 to 2016 on lots with a median of 0.54 acre, the association, zoning, utilities and recent sales.',
  },
  dateModified: '2026-12-16',
  reviewedLabel: 'December 2026',
  authorNote: 'John Oliver has lived in Palm Beach County since 2007 and Palm Beach Gardens since 2009.',
  heroFacts: [
    { label: 'Homes', value: '194, built 2008 to 2016' },
    { label: 'Lots', value: 'About half an acre' },
    { label: 'Association', value: 'Its own homeowners association' },
  ],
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
    intro: 'All 194 homesites in The Preserve have homes, so buyers are generally shopping for existing homes rather than building lots. A lot listed for sale here would appear in this spot.',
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
        'These are roomy houses. A typical home has about 4,100 square feet of living area, and sizes run from about 2,800 to about 6,700. You will find both one-story and two-story homes: 131 are one story and 63 are two stories.',
        'Lots are about half an acre, roughly half what you would get next door in Bay Hill Estates. Half of them fall between 0.50 and 0.59 acre; the smallest is 0.47 acre and the largest 1.19 acres. Before you picture a pool or an outdoor kitchen, check the survey and the association’s rules.',
        'Because the houses were all built between 2008 and 2016, look closely at updates, condition and what you see out back.',
        `On our estates and acreage hub, The Preserve is listed under ${list(CATEGORIES)}, beside Bay Hill Estates and the larger-lot communities nearby, so you can compare them.`,
      ],
      panels: [
        {
          title: HOW_WE_KNOW,
          paragraphs: [
            'The Preserve is one recorded plat, Bayhill Estates PUD, at Plat Book 110, Page 16. Despite its name, that plat holds only The Preserve: the original Bay Hill Estates lots are on the Stonewal Estates plats next door. The county records 204 parcels inside it: 194 residential lots, every one with a home, and 10 other parcels, among them the common areas and a golf-course parcel.',
            'Counts come from the Palm Beach County Property Appraiser’s parcel layer as edited on December 14, 2026. A lot is a single-family or vacant residential parcel inside the plat; common areas and the golf parcel are not lots. A home is a lot with a recorded year built. Living area and stories come from the Property Appraiser’s record for each home: living area runs from 2,839 to 6,680 square feet, with a median of about 4,100. The plat outline measures 374.5 acres, much of it the wetland tract described under the association.',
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
        'The Preserve has its own homeowners association, and it owns the common areas. One of them is large: about 169 acres that show as wetland dotted with tree islands in the county’s 2026 aerial photos. The same photos show tennis courts and a parking area by the lake near the homes. The photos don’t show who owns the courts or who may use them, so ask the association.',
        'The Preserve’s association is its own, but its declaration also has owners pay a share of the Bay Hill Estates association’s costs for its general common areas. Ask what that share covers, how it shows up in your assessment, and whether it brings any use of those areas.',
        'Design review here is The Preserve’s own, not Bay Hill’s. Ask for its standards before you plan a pool, fence or addition, and how long a review takes.',
        'Thinking about renting the home out? Leases must cover the whole house and run at least six months. A home can have no more than two leases in any 12 months, transient renters and subleasing are not allowed, and the association must approve a lease in writing first.',
        'Commercial vehicles, boats, trailers and campers have to be kept in the garage. One exception: a boat or boat trailer can stay in a fenced yard if the fence fully hides it from view.',
        'Before you write an offer, read the association’s recorded documents. They can govern what you build, add or keep on a lot, and can set rules of their own on top of the City’s zoning.',
      ],
      pointsHeading: 'What to check',
      points: [
        { title: 'Entrances', text: 'How the entrances work, who runs them and how guests and deliveries get in. The declaration refers to a 2004 agreement with the Bay Hill association and to an entrance it calls the Orange Avenue Entrance, so ask what that agreement covers today.' },
        { title: 'Membership', text: 'Whether membership in the association comes with the lot, what the share of Bay Hill’s common-area costs covers, and whether owners pay into any other association or district.' },
        { title: 'Building and renovating', text: 'The association’s design standards, and how long a review takes.' },
        { title: 'Rules', text: 'The declaration and amendments on fences, pools, animals and anything else you have in mind.' },
        { title: 'Amenities', text: 'What the association owns and maintains, including the courts seen from the air, and who may use them.' },
        { title: 'Money', text: 'The budget, this year’s assessment and any special assessment. Ask us for the current budget and assessment, and we will request them.' },
      ],
      panels: [
        {
          title: HOW_WE_KNOW,
          paragraphs: [
            'The association of record is The Preserve at Bay Hill Estates Homeowners Association, Inc. It was registered with the state in 2005 as The Estates at Bayhill Homeowners Association, took its present name in 2008, and took title to the community’s common areas on November 25, 2013. The City’s list of associations shows it as professionally managed.',
            'The largest common area is a tract of about 169 acres, with a second piece of about 7 acres.',
            'The rules on this page come from the Declaration of Covenants, Conditions and Restrictions for The Preserve at Bay Hill Estates, recorded May 30, 2008 (OR 22669/1594), read in the copy re-recorded inside the Bay Hill association’s 2013 notice under the Marketable Record Title Act (OR 26450/159). §12.1 (notice p.290): owners pay a pro-rata share of the Bay Hill association’s general common area costs. §15.26.7 (OR 22669/1623, notice p.299): leasing. §15.5.3 (OR 22669/1620, notice p.296): vehicles and boats. §12.2.1: a February 10, 2004 agreement with the Bay Hill association, and an entrance it calls the Orange Avenue Entrance. §12.5: three neighborhood parks. Recital D (OR 22669/1601) says The Preserve forms part of the planned unit development formerly known as Stonewal Estates PUD.',
            'Bay Hill’s 2016 declaration sets the matching share for the second phase in §6.2, and in §8.3 (OR 28674/171) gives a second-phase sub-association its own architectural review board (OR 28674/155–174).',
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
        'There is a golf-course parcel of about 12 acres inside The Preserve, with a separate owner, not the association. No home lot here touches it. The Preserve’s recorded declaration is plain about golf: owning a home here, or belonging to the association, does not by itself give you a vested right or easement to use the golf and sports properties it names. It also warns that views can change as trees grow and course features change. Ask what the parcel is used for, and ask any club that uses it about membership terms.',
        'The declaration lets owners keep up to three domestic pets, as County rules allow, and no animals may be raised, bred or kept for commercial purposes. Thinking about horses or anything larger? The neighborhood is a planned unit development, and the City’s approval for it governs what is allowed, so ask the City about that approval, and ask the association.',
      ],
      panels: [
        {
          title: HOW_WE_KNOW,
          paragraphs: [
            'The City’s zoning map shows 192 of the 194 lots in RL-3, Residential Low Density; the other two fall on a district edge or a map label. The recorded plat is a planned unit development (PUD).',
            'Golf: the Preserve declaration §11.1 and §11.2 (OR 22669/1613, notice p.289). §11.1: ownership of a home or membership in the association “does not give any vested right or easement, prescriptive or otherwise, to use the Golf & Sport Properties”; §11.2 lists view changes from maturing trees and golf course features among the risks owners accept. In 2008 those properties were owned by WFGR Estates V, LLC and WFGR Service V, LLC. Separately, the 12-acre golf parcel inside the plat is now recorded to HP Palm Beach Investment LP. No recorded document read ties the 12-acre parcel to those properties by name.',
            'Pets: §15.3 (OR 22669/1620, notice p.296).',
          ],
        },
      ],
      links: [
        { label: 'Bay Hill Estates', href: '/communities/bay-hill-estates', note: 'Next door, on its own plats, with a golf course being rebuilt through it' },
        { label: 'Rustic Lakes', href: '/communities/rustic-lakes', note: 'Acreage near Northlake Boulevard where the zoning allows a private stable, with conditions' },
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
          title: HOW_WE_KNOW,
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
      title: 'County water, and what to ask about sewer',
      paragraphs: [
        'Water here comes under Palm Beach County Water Utilities’ service area, and the utility’s own records list every home on county water.',
        'For the house you like, ask whether it is connected to county sewer or has a septic system, and for the records that show it.',
      ],
      pointsHeading: 'What to check',
      points: [
        { title: 'Sewer', text: 'Whether the house is on county sewer or septic, and the utility account or septic permit that shows it.' },
        { title: 'Water', text: 'The county utility account for the address.' },
      ],
      panels: [
        {
          title: HOW_WE_KNOW,
          paragraphs: [
            'The Florida Department of Health’s inventory lists all 194 homes on public water, from the utility’s own service records, as read on December 15, 2026. The same inventory records a combined county water and sewer account for 108 of those homes and no Health Department septic permit for any home here, and leaves the other 86 ungraded, so it does not settle whether a given home is on sewer. The County’s 2010 amendment required a water and wastewater service commitment before permits in this plat.',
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
        'Built between 2008 and 2016, these homes are old enough to ask what has been replaced. Ask for permits on the roof, windows and any additions, a wind mitigation report and the age of the air conditioning.',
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
      a: 'County records show 194 homes, built from 2008 to 2016. All 194 homesites in The Preserve have homes, so buyers are generally shopping for existing homes rather than building lots.',
    },
    {
      q: 'How big are the lots in The Preserve?',
      a: 'About half an acre. The median is 0.54 acre, half of the lots are between 0.50 and 0.59 acre, the smallest is 0.47 acre and the largest 1.19 acres.',
    },
    {
      q: 'Is The Preserve part of Bay Hill Estates?',
      a: 'The City and the County treat The Preserve as Phase II of the same planned unit development as Bay Hill Estates, but it has its own recorded plat and its own homeowners association, and it has its own guide. Under The Preserve’s declaration, its owners also pay a share of the Bay Hill Estates association’s costs for its general common areas, so ask what that share covers.',
    },
    {
      q: 'Is there a golf course in The Preserve?',
      a: 'There is a golf-course parcel of about 12 acres inside the neighborhood, held by a separate owner, and no Preserve lot touches it. The Preserve’s declaration says owning a home here does not by itself give you a vested right or easement to use the golf and sports properties it names. Ask the club about any membership terms.',
    },
    {
      q: 'Can I keep horses in The Preserve?',
      a: 'Please check before you count on it. The declaration allows up to three domestic pets and no animals kept for commercial purposes, and the neighborhood is a planned unit development, whose City approval governs the uses allowed. Ask the City what that approval permits, and ask the association.',
    },
    {
      q: 'Is The Preserve in Palm Beach Gardens or West Palm Beach?',
      a: 'It is in the City of Palm Beach Gardens, every lot. The mailing address is West Palm Beach, ZIP 33412.',
    },
    {
      q: 'Is The Preserve on public water and sewer?',
      a: 'Palm Beach County Water Utilities’ own records list every home on county water. Ask for the utility account, and whether the home you are considering is on county sewer or septic.',
    },
    {
      q: 'What amenities does The Preserve have?',
      a: 'The county’s 2026 aerial photos show tennis courts and a parking area beside the lake, but photos don’t show who owns them or who may use them. Ask the association what it owns and maintains and who may use it. Its declaration also provides for neighborhood parks, so ask which exist.',
    },
    {
      q: 'Can I rent out a home in The Preserve?',
      a: 'Within the declaration’s limits. A lease must cover the whole house and run at least six months, a home can have no more than two leases in any 12 months, transient renters and subleasing are not allowed, and the association must approve the lease in writing first.',
    },
    {
      q: 'Can I keep a boat or trailer at a home in The Preserve?',
      a: 'In the garage, yes. The declaration requires commercial vehicles, boats, trailers and campers to be kept in the garage, with one exception: a boat or boat trailer may stay in a fenced yard if the fence fully hides it from view.',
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
    // The recorded declaration (read December 16, 2026), by OR book and page in the panels.
    {
      label: `${SOURCES['pbc-clerk'].label}: Declaration of Covenants, Conditions and Restrictions for The Preserve at Bay Hill Estates (OR 22669/1594, re-recorded in OR 26450/159) and Bay Hill’s 2016 Amended and Restated Declaration (OR 28674/155)`,
      url: SOURCES['pbc-clerk'].url,
    },
    // "where the zoning allows a private stable, with conditions" (the Rustic Lakes link note).
    SOURCES['pbg-code-78-159'],
  ],
  disclaimer:
    'Counts, lot sizes, years built, roads and utility records are from public records retrieved in December 2026; the parcel layer was last edited December 14, 2026. The covenant details are from the recorded declaration, read December 16, 2026. Features seen from the air are from the county’s 2026 photography. The drive time is a free-flow estimate. Association rules and assessments are set by the association and its recorded documents, and zoning by the City: review them for the home you are considering.',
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
