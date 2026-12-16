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
/** The technical fold-out under a section (editorialRules HOW_WE_KNOW). */
const HOW_WE_KNOW = 'How we know'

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
    'Steeplechase is a guard-gated neighborhood in Palm Beach Gardens where most homes sit on a little more than an acre. The houses come from five decades, from 1981 to 2025, and county records show 10 lots with no recorded home. Here is what it is like, what to ask before you buy and what is for sale now.',
  meta: {
    title: 'Steeplechase Palm Beach Gardens Homes for Sale | Estate Guide',
    description:
      'Steeplechase homes for sale in Palm Beach Gardens: 324 guard-gated lots of about an acre, the improvement district, zoning, utilities and recent sales.',
  },
  dateModified: '2026-12-16',
  reviewedLabel: 'December 2026',
  authorNote: 'John Oliver has lived in Palm Beach County since 2007 and Palm Beach Gardens since 2009.',
  heroFacts: [
    { label: 'Lots', value: '324, median 1.07 acres' },
    { label: 'Homes built', value: '1981 to 2025' },
    { label: 'Entry', value: 'Guard-gated' },
    { label: 'Golf', value: 'No course inside' },
  ],
  hero: {
    src: '/images/steeplechase/steeplechase-aerial.jpg',
    width: 2000,
    height: 1140,
    alt: 'Aerial photograph of Steeplechase in Palm Beach Gardens: houses with pools on wooded lots along curving roads, a lake and a canal, and a divided highway along the lower left',
    caption: 'Steeplechase from above, in the southern part of the community.',
    credit: 'Aerial: Palm Beach County, 2026',
  },
  factsBelowListings: true,
  quickFacts: [...estateQuickFacts(SLUG), estateJurisdictionRow(SLUG)],
  listings: {
    scope: SCOPES.homes,
    noun: 'homes',
    areaNote:
      'These are listings the MLS files under Steeplechase or Horseshoe Acres West, a short form of its recorded plat name, kept to the plat line.',
    intro: 'Homes listed for sale inside Steeplechase. With 314 homes in the community, the list can be short, so ask us to send new ones as they come up.',
  },
  land: {
    scope: SCOPES.land,
    noun: 'lots',
    intro: 'Vacant lots listed for sale inside the plat line. County records show 10 of the 324 lots with no recorded home, and a lot without one is not necessarily for sale, so a lot listing is the exception.',
  },
  sold: SCOPES.sold,
  soldNoun: 'homes',
  soldNote: 'Compare a sale by its lot size and the age of the house: recorded years built here run from 1981 to 2025.',
  sections: [
    {
      id: 'homes',
      nav: 'The homes',
      eyebrow: 'Living here',
      title: 'Room to spread out: 324 lots of about an acre',
      paragraphs: [
        'The first thing to picture about Steeplechase is space. From above you see curving roads, wooded lots, backyard pools, a lake and a canal. Half of the lots fall between 1.03 and 1.17 acres, so an acre or so is what you can expect. The median is 1.07 acres, the smallest is 0.80 acre and the largest 2.56 acres.',
        'The lots may be even, but the houses are not all of an age. Recorded years built run from 1981 to 2025, so the oldest, from the early 1980s, shares the neighborhood with nearly new homes. That gives you a real choice between an older house to update and a newer one. County records also show 10 lots with no recorded home; when one is listed, it appears in the land section below.',
        'There are 324 homesites in all, and 314 of them have a home. If you come across a listing filed under Horseshoe Acres West, that is Steeplechase by the name on its land records, and not the separate Horseshoe Acres neighborhood.',
        `On our estates and acreage hub, Steeplechase is listed under ${list(CATEGORIES)}. A category is a starting point for comparing, not a sign that any lot is for sale.`,
      ],
      panels: [
        {
          title: HOW_WE_KNOW,
          paragraphs: [
            'Steeplechase is one recorded plat, Horseshoe Acres West Replat, Plat Book 41, Page 193. The county records 330 parcels inside it: 324 residential lots, 314 of them with a recorded home and 10 without one, plus common areas, district land and one commercial parcel on Bee Line Highway. The state’s 2025 review of the neighborhood’s improvement district counts the same 324 platted lots on about 494 acres.',
            'Counts come from the Palm Beach County Property Appraiser’s parcel layer as edited on December 14, 2026. A lot is a single-family or vacant residential parcel inside the plat; common areas, district land and the commercial parcel are not lots. A home is a lot with a recorded year built. The plat outline itself measures 495.6 acres.',
            'Every one of the 324 lots sits inside the City of Palm Beach Gardens boundary on the county’s municipal map.',
          ],
        },
      ],
      links: [{ label: 'Palm Beach County estates and acreage hub', href: HUB_PATH }],
    },
    {
      id: 'history',
      nav: 'History',
      eyebrow: 'How it came together',
      title: 'How Steeplechase got its gate',
      paragraphs: [
        'The oldest home in the county’s records here dates to 1981. In July 1989 the City of Palm Beach Gardens created something a little unusual: a public district just for this neighborhood, called the Steeplechase Neighborhood Improvement District.',
        'Its job was to own the roads and keep them private, so that the property owners association could put gates on them. That arrangement is still what stands behind the guard booths at the entrances. Building carried on long after, with homes recorded as recently as 2025.',
      ],
    },
    {
      id: 'gate',
      nav: 'Gate and roads',
      eyebrow: 'Coming and going',
      title: 'A guard gate and private roads',
      paragraphs: [
        'Steeplechase is guard-gated. The improvement district owns the roads. The property owners association owns the guard booths and security equipment at the entrances, and it pays for security and road maintenance.',
        'For you, that means road upkeep is a neighborhood cost, so it is worth knowing how the association plans for it.',
      ],
      pointsHeading: 'What to check',
      points: [
        { title: 'Ask about the entrances', text: 'How many entrances are staffed, during which hours, and how guests and deliveries are admitted.' },
        { title: 'Ask about the roads', text: 'How road repairs and resurfacing are planned and funded, since the roads are private.' },
        { title: 'Ask for the costs', text: 'What the association charges and what that covers, including security and roads. Ask us and we will request the current amounts.' },
      ],
      panels: [
        {
          title: HOW_WE_KNOW,
          paragraphs: [
            'The City of Palm Beach Gardens created the Steeplechase Neighborhood Improvement District by Ordinance 17, 1989, on July 6, 1989, as a safe neighborhood improvement district under section 163.508 of the Florida Statutes. The City lists its service as privatized roads and gated security, and the district’s board is the board of Steeplechase Property Owners Association, Inc.',
            'The district exists to own the roads, about 34,000 feet of roadway and adjoining rights-of-way, and keep them private so the property owners association can gate them.',
            'The state-contracted review, prepared for OPPAGA and dated August 2025, describes the district as about 494 acres and congruent with the Steeplechase neighborhood, with 324 platted single-family lots. It sets out why the district was formed (to privatize the roads so they could be gated), who owns the security equipment (the association) and the district’s finances for the year reviewed.',
            'The review found the district had no revenue or spending in the 2023-24 fiscal year: the association carries those costs.',
          ],
        },
      ],
      inquiry: { type: 'ownership-costs', label: 'Request Current Ownership Costs' },
    },
    {
      id: 'association',
      nav: 'Association',
      eyebrow: 'Before you buy',
      title: 'Steeplechase Property Owners Association',
      paragraphs: [
        'The neighborhood’s association is Steeplechase Property Owners Association, Inc., which the City lists as self-managed.',
        'One thing worth doing early: read the association’s recorded documents before you write an offer. They can shape what you build, add or keep on your lot, and can set rules of their own on top of the City’s zoning. If you have plans for a guest house, a boat or a new fence, this is where you find out.',
      ],
      pointsHeading: 'What to check',
      points: [
        { title: 'Membership', text: 'Whether membership in the association comes with the lot, and what a sale requires from it.' },
        { title: 'Building and renovating', text: 'Whether plans need the association’s approval, what its standards cover (size, style, materials, setbacks) and how long a review takes.' },
        { title: 'Rules', text: 'Rentals, outbuildings, fences, animals and vehicles, from the declaration and any amendments.' },
        { title: 'Money', text: 'The budget, the assessment for the year and any special assessment, planned or under discussion.' },
      ],
      panels: [
        {
          title: HOW_WE_KNOW,
          paragraphs: [
            'The county records the common areas under the names Horseshoe West Club Inc and Steeplechase Property Owners Association. Northern Palm Beach County Improvement District owns parcels of water-management land inside the plat on Haverhill Road.',
          ],
        },
      ],
    },
    {
      id: 'zoning',
      nav: 'Golf and horses',
      eyebrow: 'What to know',
      title: 'Thinking about golf or horses?',
      paragraphs: [
        'There is no golf course inside the community. If a golf club is part of the plan, our BallenIsles guide explains how membership works at one of the club communities in Palm Beach Gardens.',
        'If you are hoping to keep horses at home, know this before you fall for a property: the City zones Steeplechase for residential estates, and a private stable is not one of the listed uses there.',
        'If a home has an existing barn, paddock or stalls, ask the City about its status before you count on using it, and ask for any covenants the association has recorded. If keeping horses matters to you, look at Rustic Lakes, where the City’s zoning allows a private stable for your own horses, with 12 stalls or fewer, as an addition to a home; any recorded restrictions on the lot still apply.',
      ],
      panels: [
        {
          title: HOW_WE_KNOW,
          paragraphs: [
            'The City’s zoning map puts every Steeplechase lot in RE, Residential Estate. In the City Code’s use table (Sec. 78-159, Table 21), a private stable is a listed use only in the AR and AE agricultural districts, and a use that is neither listed for a district nor recognized as a similar use may not be established there (Sec. 78-159(d)). So a private stable is not a listed use in the RE district the City applies here.',
            'The county’s land-use records for the plat show homes, vacant lots, common areas, district land and one commercial parcel, and no golf or club land.',
          ],
        },
      ],
      links: [
        { label: 'BallenIsles membership guide', href: '/communities/ballen-isles' },
        { label: 'Rustic Lakes', href: '/communities/rustic-lakes', note: 'Acreage near Northlake Boulevard where a private stable is a listed use, with conditions' },
        { label: 'Estates without an on-site golf course', href: `${HUB_PATH}/estates-without-mandatory-golf-membership` },
      ],
    },
    {
      id: 'location',
      nav: 'Location and map',
      eyebrow: 'Around you',
      title: 'Between Northlake Boulevard, Bee Line Highway and Haverhill Road',
      paragraphs: [
        'Steeplechase sits between Northlake Boulevard, Bee Line Highway and North Haverhill Road, with Horseshoe Acres right next door. Palm Beach Gardens City Hall, at 10500 North Military Trail, is about 3.8 miles from the middle of the neighborhood, or around 11 minutes by car without traffic.',
        'Major roads run along the neighborhood’s edges. If road noise matters to you, visit the home you like at rush hour and again in the evening, and drive your own regular routes at the hours you would use them.',
      ],
      panels: [
        {
          title: HOW_WE_KNOW,
          paragraphs: [
            'Northlake Boulevard and North Haverhill Road are county roads and Bee Line Highway a state road; each runs within about 20 to 30 meters of the plat outline (Palm Beach County major roads, measured from the outline).',
            'The drive to City Hall is a free-flow estimate with no traffic, from the middle of the plat to Palm Beach Gardens City Hall at 10500 North Military Trail, on OpenStreetMap roads (December 2026).',
          ],
        },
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
      title: 'Public water, and septic to check home by home',
      paragraphs: [
        'Steeplechase is served by Seacoast Utility Authority for public water. Health Department records hold septic permits for part of the neighborhood and no sewer connection record. If you have never owned a septic system, do not let it worry you: ask whether the home uses one, when it was last serviced and for the permit, and have it inspected.',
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
            'Seacoast’s own inventory of water service lines, last updated in November 2024, lists a line for 312 of the 314 homes. The two without one are recent builds, from 2021 and 2024, that the inventory does not yet list.',
            'The Florida Department of Health’s inventory holds septic permits for 88 Steeplechase homes and no sewer connection record; for the other homes it gives an estimate, not a record.',
          ],
        },
      ],
    },
    {
      id: 'buying',
      nav: 'Buying tips',
      eyebrow: 'Read before you offer',
      title: 'Update it, replace it or buy newer',
      paragraphs: [
        'With homes recorded from 1981 to 2025 on lots of about an acre, compare what you would be taking on. An older one may give you room to make it yours. A newer one may save you the work. Whichever you choose, check the association’s building rules, the City’s zoning and, if the home uses septic, the condition of the system before you plan changes.',
        'Ask for permits on the roof, windows and any additions, a wind mitigation report and the age of the air conditioning. Get a survey too. On a lot this size it shows where the lot lines, easements and setbacks fall, which matters if you are picturing a pool, guest house or addition. Thinking of replacing the house? Ask the association and the City what approvals that would need before you make an offer.',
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
        'Next door, Horseshoe Acres has a slightly larger median lot, 1.27 acres, and homes dating from 1971. Further west, Bay Hill Estates is also guard-gated with lots of about an acre, and a golf course is being rebuilt through that community; as of December 2026 its operator says the course opens in late fall 2026, with the clubhouse anticipated in 2028. Our comparisons put them side by side.',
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
      'When we compare Steeplechase sales, we look at the lot size, the year built and the updates. Having the paperwork ready helps your buyer, who may be lining up insurance and inspections at the same time.',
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
      a: 'There are 324 homesites: 314 with a home, built from 1981 to 2025, and 10 with no recorded home.',
    },
    {
      q: 'How big are the lots in Steeplechase?',
      a: 'Half of the lots are between 1.03 and 1.17 acres, and the median is 1.07 acres. The smallest is 0.80 acre and the largest 2.56 acres.',
    },
    {
      q: 'Is Steeplechase gated?',
      a: 'Yes, it is guard-gated. A public district the City created in 1989 owns the roads and keeps them private, and the property owners association owns the guard booths. Ask how many entrances are staffed and when.',
    },
    {
      q: 'Is there a golf course in Steeplechase?',
      a: 'There is no golf course inside the community. For a golf club community in Palm Beach Gardens, see our BallenIsles guide.',
    },
    {
      q: 'Can I keep horses in Steeplechase?',
      a: 'Do not count on it. The City zones Steeplechase for residential estates, and a private stable is not a listed use there. For a home with an existing barn, ask the City about its status, and ask for any covenants the association has recorded.',
    },
    {
      q: 'Is Steeplechase in Palm Beach Gardens?',
      a: 'Yes. Every lot is inside the City of Palm Beach Gardens.',
    },
    {
      q: 'Is Steeplechase on public water and sewer?',
      a: 'Seacoast Utility Authority supplies public water. Health Department records hold septic permits for part of the neighborhood and no sewer connection record, so ask whether the home you are considering uses septic, and ask for its records.',
    },
  ],
  sources: [
    { label: 'Palm Beach County recorded plats: Horseshoe Acres West Replat, Plat Book 41, Page 193', url: SOURCES['pbc-plats'].url },
    ...estateFactSources(SLUG),
    SOURCES['pbg-hoa-list'],
    SOURCES['pbg-zoning-map'],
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
