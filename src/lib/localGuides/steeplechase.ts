// Steeplechase, City of Palm Beach Gardens. Estates & acreage batch 1 (2026-12-15).
//
// Every claim here comes from docs/estates-acreage-research.md ("Steeplechase",
// "Comparison fields") or from the fact table (src/lib/estates/facts.ts). The quick
// facts are estateQuickFacts() output, not hand-typed, so this page, the hub table
// and the comparisons cannot disagree. The research file's "Not on the page" items
// (developer, declaration, number of staffed gates, dues, sewer per lot, teardown
// counts) are left out or asked as buyer questions.
//
// House rules: no dollar figures, no hedging wording, no club or builder links, no
// school names. The zoning is stated as the code states it (Sec. 78-159(d)): a
// private stable is not a listed use in RE. "No golf course inside the community",
// never "no membership required". Listings, land and sold rows come from
// ESTATE_SCOPES, kept to the recorded plat line.

import { getEstate } from '../estates/facts.ts'
import { STEEPLECHASE_BOUNDARY } from '../estates/geometry/steeplechase.ts'
import { HORSESHOE_ACRES_BOUNDARY } from '../estates/geometry/horseshoe-acres.ts'
import { HUB_PATH, lifestyleLabel } from '../estates/hub.ts'
import { estateFactSources, estateJurisdictionRow, estateQuickFacts } from '../estates/quickFacts.ts'
import { ESTATE_SCOPES } from '../estates/scopes.ts'
import { SOURCES } from '../estates/sources.ts'
import { privateDirectoryHref, schoolsPlace } from '../schools.ts'
import type { LocalGuide } from './types.ts'

const SLUG = 'steeplechase'
const SCOPES = ESTATE_SCOPES[SLUG]
const ESTATE = getEstate(SLUG)!
/** Hub category names, quoted: they are names, read mid-sentence. */
const CATEGORIES = ESTATE.lifestyles.map((l) => `“${lifestyleLabel(l.key)}”`)

/** The City's zoning map, read for the zoning district of each lot (research only in the fact table). */
const ZONING_MAP = { label: 'City of Palm Beach Gardens: zoning map (PDF created June 2026)', url: 'https://pbgfl.gov/DocumentCenter/View/21754/Color_Blind_Zoning_06032025v2' }

const list = (items: string[]) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`)

export const STEEPLECHASE: LocalGuide = {
  slug: SLUG,
  name: 'Steeplechase',
  citySlug: 'palm-beach-gardens',
  cityName: 'Palm Beach Gardens',
  locality: 'Palm Beach Gardens',
  // Structured data only. 259 of the 263 homesteaded owners' mailing addresses are in
  // 33418 (pao-parcels, 2026-12-15; research file, Task 5 note).
  postalCode: '33418',
  eyebrow: 'Palm Beach Gardens estate homes',
  h1: 'Steeplechase Homes for Sale in Palm Beach Gardens',
  intro:
    'Steeplechase is a guard-gated neighborhood of 324 lots in the City of Palm Beach Gardens, bounded by Northlake Boulevard, Bee Line Highway and North Haverhill Road. Most lots are just over an acre. County records show 314 homes, built from 1981 to 2025, and 10 vacant lots.',
  meta: {
    title: 'Steeplechase Palm Beach Gardens Homes for Sale | Estate Guide',
    description:
      'Steeplechase homes for sale in Palm Beach Gardens: 324 guard-gated lots of about an acre, the improvement district, zoning, utilities and recent sales.',
  },
  dateModified: '2026-12-15',
  reviewedLabel: 'December 2026',
  hero: {
    src: '/images/steeplechase/steeplechase-aerial.jpg',
    width: 2000,
    height: 1140,
    alt: 'Aerial photograph of Steeplechase in Palm Beach Gardens: houses with pools on wooded lots along curving roads, a lake and a canal, and a divided highway along the lower left',
    caption: 'Steeplechase from above, in the southern part of the community.',
    credit: 'Aerial: Palm Beach County, 2026',
  },
  quickFacts: [...estateQuickFacts(SLUG), estateJurisdictionRow(SLUG)],
  listings: {
    scope: SCOPES.homes,
    noun: 'homes',
    areaNote:
      'These are listings the MLS files under Steeplechase or Horseshoe Acres West, the name of its recorded plat, kept to the plat line.',
    intro: 'Homes listed for sale inside Steeplechase. With 314 homes in the community, only a handful are usually for sale at once.',
  },
  land: {
    scope: SCOPES.land,
    noun: 'lots',
    intro: 'Vacant lots listed for sale inside the plat line. County records show 10 of the 324 lots without a home, so a lot for sale is the exception.',
  },
  sold: SCOPES.sold,
  soldNoun: 'homes',
  soldNote: 'Compare a sale by its lot size and the age of the house: recorded years built here run from 1981 to 2025.',
  sections: [
    {
      id: 'homes',
      nav: 'The homes',
      eyebrow: 'What is here',
      title: '324 lots of about an acre on one recorded plat',
      paragraphs: [
        'Steeplechase is one recorded plat, Horseshoe Acres West Replat, Plat Book 41, Page 193. The county records 330 parcels inside it: 324 residential lots, 314 of them with a home and 10 vacant, plus common areas, district land and one commercial parcel on Bee Line Highway. The state’s 2025 review of the neighborhood’s improvement district counts the same 324 platted lots on about 494 acres.',
        'The lots are unusually even in size. Half of them fall between 1.03 and 1.17 acres, the median is 1.07 acres, the smallest is 0.80 acre and the largest 2.56 acres. The houses are not even in age: recorded years built run from 1981 to 2025, so homes from five decades stand side by side.',
        `On our estates and acreage hub, Steeplechase is listed under ${list(CATEGORIES)}.`,
      ],
      panels: [
        {
          title: 'How these counts were made',
          paragraphs: [
            'Counts come from the Palm Beach County Property Appraiser’s parcel layer as edited on December 14, 2026. A lot is a single-family or vacant residential parcel inside the plat; common areas, district land and the commercial parcel are not lots. A home is a lot with a recorded year built. The plat outline itself measures 495.6 acres.',
            'Every one of the 324 lots sits inside the City of Palm Beach Gardens boundary on the county’s municipal map.',
          ],
        },
      ],
      links: [{ label: 'Palm Beach County estates and acreage hub', href: HUB_PATH }],
    },
    {
      id: 'gate',
      nav: 'Gate and roads',
      eyebrow: 'Security',
      title: 'Guard-gated, on roads a public district took private',
      paragraphs: [
        'The gate in Steeplechase rests on an unusual arrangement. The City of Palm Beach Gardens created the Steeplechase Neighborhood Improvement District by Ordinance 17, 1989, on July 6, 1989, as a safe neighborhood improvement district under section 163.508 of the Florida Statutes. The City lists its service as privatized roads and gated security, and the district’s board is the board of Steeplechase Property Owners Association, Inc.',
        'The district exists to own the roads, about 34,000 feet of roadway and adjoining rights-of-way, and keep them private so the property owners association can gate them. The association owns the guard booths and security equipment at the entrances and pays for security and road maintenance. A state-commissioned performance review in August 2025 found the district had no revenue or spending in the 2023-24 fiscal year: the association carries those costs.',
      ],
      points: [
        { title: 'Ask about the entrances', text: 'How many entrances are staffed, during which hours, and how guests and deliveries are admitted.' },
        { title: 'Ask about the roads', text: 'How road repairs and resurfacing are planned and funded, since the roads are private.' },
        { title: 'Ask for the costs', text: 'What the association charges and what that covers, including security and roads. We do not print fee figures; ask us and we will request them.' },
      ],
      panels: [
        {
          title: 'What the 2025 state review covers',
          paragraphs: [
            'The state-contracted review, prepared for OPPAGA, describes the district as about 494 acres and congruent with the Steeplechase neighborhood, with 324 platted single-family lots. It sets out why the district was formed (to privatize the roads so they could be gated), who owns the security equipment (the association) and the district’s finances for the year reviewed.',
          ],
        },
      ],
      inquiry: { type: 'ownership-costs', label: 'Request Current Ownership Costs' },
    },
    {
      id: 'association',
      nav: 'Association',
      eyebrow: 'Governance',
      title: 'Steeplechase Property Owners Association',
      paragraphs: [
        'The association of record is Steeplechase Property Owners Association, Inc. The county records its common areas under the names Horseshoe West Club Inc and Steeplechase Property Owners Association, and the City’s list of associations shows it as self-managed. Northern Palm Beach County Improvement District owns parcels of water-management land inside the plat on Haverhill Road.',
        'Before you write an offer, read the association’s recorded documents. They can govern what you build, add or keep on a lot, and can set rules of their own on top of the City’s zoning.',
      ],
      points: [
        { title: 'Membership', text: 'Whether membership in the association comes with the lot, and what a sale requires from it.' },
        { title: 'Building and renovating', text: 'Whether plans need the association’s approval, what its standards cover (size, style, materials, setbacks) and how long a review takes.' },
        { title: 'Rules', text: 'Rentals, outbuildings, fences, animals and vehicles, from the declaration and any amendments.' },
        { title: 'Money', text: 'The budget, the assessment for the year and any special assessment, planned or under discussion.' },
      ],
    },
    {
      id: 'zoning',
      nav: 'Golf and horses',
      eyebrow: 'What the land allows',
      title: 'No golf course, and what the zoning says about stables',
      paragraphs: [
        'There is no golf course inside the community. The county’s land-use records for the plat show homes, vacant lots, common areas, district land and one commercial parcel, and no golf or club land. For a club community in Palm Beach Gardens, our BallenIsles guide covers how its membership works.',
        'The City’s zoning map puts every Steeplechase lot in RE, Residential Estate. In the City Code’s use table (Sec. 78-159, Table 21), a private stable is a listed use only in the AR and AE agricultural districts, and a use that is neither listed for a district nor recognized as a similar use may not be established there (Sec. 78-159(d)). So a private stable is not a listed use in the RE district the City applies here.',
        'If a home has an existing barn, paddock or stalls, ask the City about its status before you count on using it, and read the association’s recorded covenants, which can add rules of their own. Buyers who want a private stable can look at Rustic Lakes, where the City’s zoning is AR and AE.',
      ],
      links: [
        { label: 'BallenIsles membership guide', href: '/communities/ballen-isles' },
        { label: 'Rustic Lakes', href: '/communities/rustic-lakes', note: 'Acreage near Northlake Boulevard where a private stable is a listed use' },
        { label: 'Estates without mandatory golf membership', href: `${HUB_PATH}/estates-without-mandatory-golf-membership` },
      ],
    },
    {
      id: 'location',
      nav: 'Location and map',
      eyebrow: 'Where it sits',
      title: 'Northlake Boulevard, Bee Line Highway and Haverhill Road',
      paragraphs: [
        'Public roads frame the plat: Northlake Boulevard and North Haverhill Road, both county roads, and Bee Line Highway, a state road, each run within about 20 to 30 meters of its outline. Horseshoe Acres shares part of its boundary.',
        'Palm Beach Gardens City Hall, at 10500 North Military Trail, is about 3.8 miles and 11 minutes away by car from the middle of the plat, as a free-flow estimate with no traffic. Drive it at the hour you would use it.',
      ],
      map: true,
      links: [
        { label: 'Horseshoe Acres', href: '/communities/horseshoe-acres', note: 'The neighboring estate community' },
        { label: 'Private schools in north Palm Beach County', href: privateDirectoryHref(schoolsPlace(SLUG, 'palm-beach-gardens')!) },
      ],
    },
    {
      id: 'utilities',
      nav: 'Water and septic',
      eyebrow: 'Utilities',
      title: 'Public water, and septic to check lot by lot',
      paragraphs: [
        'Steeplechase is in Seacoast Utility Authority’s service area, and Seacoast’s own inventory of water service lines, last updated in November 2024, lists a line for 312 of the 314 homes. The two without one are recent builds, from 2021 and 2024, that the inventory does not yet list.',
        'Sewer is the question to settle for each house. The Florida Department of Health’s inventory holds septic permits for 88 Steeplechase homes and no sewer connection record; for the other homes it gives an estimate, not a record. Ask the seller for the septic permit and service history, and have the system inspected.',
      ],
      points: [
        { title: 'Septic', text: 'Permit, age, last pumping and any repairs, plus an inspection during your inspection period.' },
        { title: 'Water', text: 'The Seacoast account for the address and, for an older home, the age and material of the service line.' },
        { title: 'Drainage', text: 'Where the lot drains and who maintains the water-management land nearby. The Northern Palm Beach County Improvement District owns parcels inside the plat.' },
      ],
    },
    {
      id: 'buying',
      nav: 'Before you buy',
      eyebrow: 'Read before you offer',
      title: 'Resale, renovation and replacement',
      paragraphs: [
        'With homes recorded from 1981 to 2025 on lots of about an acre, buyers here weigh an older house to renovate, a newer house, and one of the few vacant lots. Each comes back to the same documents: the association’s rules on building, the City’s RE zoning, and the condition of the septic system.',
        'Ask for permits on the roof, windows and any additions, a wind mitigation report and the age of the air conditioning. A survey shows where the lot lines, easements and setbacks fall, which matters on a lot this size if you plan a pool, guest house or addition.',
      ],
      links: [
        { label: 'Palm Beach County home insurance rates', href: '/blog/palm-beach-county-home-insurance-rates-2026' },
      ],
    },
    {
      id: 'compare',
      nav: 'Compare',
      eyebrow: 'Weighing your options',
      title: 'Steeplechase next to other estate communities',
      paragraphs: [
        'Buyers comparing Steeplechase with its neighbor Horseshoe Acres will find a median lot of 1.27 acres there and homes recorded from 1971. Bay Hill Estates, further west, is also guard-gated on lots of about an acre, and a golf course is being rebuilt through that community. Our comparisons set the records side by side.',
      ],
      links: [
        { label: 'Steeplechase vs Horseshoe Acres', href: `${HUB_PATH}/steeplechase-vs-horseshoe-acres` },
        { label: 'Steeplechase vs Bay Hill Estates', href: `${HUB_PATH}/steeplechase-vs-bay-hill-estates` },
        { label: 'All estate and acreage communities', href: HUB_PATH },
      ],
    },
  ],
  sell: {
    title: 'Selling a Steeplechase home',
    paragraphs: [
      'Buyers here compare a short list of recent sales inside the gate, and the house’s age and condition drive much of the difference between lots of nearly the same size. Having the paperwork ready helps a buyer who is also lining up insurance and a septic inspection.',
    ],
    points: [
      { title: 'The lot', text: 'Acreage, frontage, any water or preserve behind it, and a current survey.' },
      { title: 'Documents', text: 'Permits, septic records, a wind mitigation report and the association’s documents.' },
      { title: 'Updates', text: 'Roof, impact windows and doors, air conditioning, kitchen and baths, with dates.' },
      { title: 'Comparable sales', text: 'Sales from inside Steeplechase, adjusted for lot size, age and condition.' },
    ],
  },
  related: [
    { label: 'Horseshoe Acres', href: '/communities/horseshoe-acres', note: 'Neighboring estate lots on Northlake Boulevard' },
    { label: 'Bay Hill Estates', href: '/communities/bay-hill-estates', note: 'Guard-gated acre lots further west on Northlake Boulevard' },
    { label: 'Palm Beach Gardens homes', href: '/communities/palm-beach-gardens' },
    { label: 'Palm Beach County estates and acreage', href: HUB_PATH },
  ],
  reading: [
    { label: 'Best neighborhoods in Palm Beach Gardens', href: '/blog/best-neighborhoods-in-palm-beach-gardens-florida' },
    { label: 'Cost of living in Palm Beach Gardens', href: '/blog/cost-of-living-in-palm-beach-gardens-florida' },
  ],
  faqs: [
    {
      q: 'How many homes are in Steeplechase?',
      a: 'County records show 324 lots on one recorded plat: 314 with a home, built from 1981 to 2025, and 10 vacant.',
    },
    {
      q: 'How big are the lots in Steeplechase?',
      a: 'Half of the lots are between 1.03 and 1.17 acres, and the median is 1.07 acres. The smallest is 0.80 acre and the largest 2.56 acres.',
    },
    {
      q: 'Is Steeplechase gated?',
      a: 'Yes. A neighborhood improvement district the City created in 1989 owns the roads and keeps them private so the property owners association can gate them, and the association owns the guard booths at the entrances. Ask how many entrances are staffed and when.',
    },
    {
      q: 'Is there a golf course in Steeplechase?',
      a: 'There is no golf course inside the community. For a golf club community in Palm Beach Gardens, see our BallenIsles guide.',
    },
    {
      q: 'Can I keep horses in Steeplechase?',
      a: 'The City zones Steeplechase RE, Residential Estate, and a private stable is not a listed use in RE under the City Code (Sec. 78-159, Table 21). For a home with an existing barn, ask the City about its status, and check the association’s covenants.',
    },
    {
      q: 'Is Steeplechase in Palm Beach Gardens?',
      a: 'Yes. Every lot is inside the City of Palm Beach Gardens boundary on the county’s municipal map.',
    },
    {
      q: 'Is Steeplechase on public water and sewer?',
      a: 'Seacoast Utility Authority supplies the water, with a service line listed for 312 of the 314 homes. Sewer differs by house: Health Department records show septic permits for 88 homes, so ask for the records for the one you are considering.',
    },
  ],
  sources: [
    { label: 'Palm Beach County recorded plats: Horseshoe Acres West Replat, Plat Book 41, Page 193', url: SOURCES['pbc-plats'].url },
    ...estateFactSources(SLUG),
    SOURCES['pbg-hoa-list'],
    ZONING_MAP,
    SOURCES.flwmi,
  ],
  disclaimer:
    'Counts, lot sizes, years built, roads and utility records are from public records retrieved in December 2026; the parcel layer was last edited December 14, 2026 and Seacoast’s service line inventory in November 2024. The drive time is a free-flow estimate. Association rules, assessments and security arrangements are set by the association and its recorded documents, and zoning by the City: review them for the home you are considering.',
  map: {
    description: 'Map of the Steeplechase plat boundary in Palm Beach Gardens, with the neighboring Horseshoe Acres outline shaded',
    caption: 'The outline is the recorded Horseshoe Acres West Replat, which is Steeplechase. The shaded area is Horseshoe Acres, a separate community.',
    attribution: 'Boundaries: Palm Beach County plat outlines',
    boundary: STEEPLECHASE_BOUNDARY,
    zones: [{ label: 'Horseshoe Acres (a separate community)', rings: HORSESHOE_ACRES_BOUNDARY, tone: 'context' }],
  },
}
