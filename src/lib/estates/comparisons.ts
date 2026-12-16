// Estates & acreage comparisons, at /palm-beach-county-estates-and-acreage/<slug>.
// Batch 1: three head-to-heads and theme 9 (estates without an on-site golf course;
// the slug keeps its original wording).
//
// RULES FOR THIS FILE
//  * Every claim comes from docs/estates-acreage-research.md or the fact table
//    (facts.ts). Figures the fact table holds (lot sizes, home counts, years built,
//    drive times) are read from it through fx(), never retyped, so a page, the hub
//    table and a comparison cannot disagree. Figures only the research file holds
//    (septic permit counts, course frontage, the newest Bay Hill section) are
//    worded as the flagship pages word them.
//  * Copy says what a difference means for a buyer; it never pastes a community
//    page's intro (comparisons.test.ts holds every head-to-head to no 12-word run
//    in common with either intro).
//  * House rules: no dollar figures or fees, no hedging wording, no school names,
//    no club, operator, brokerage or builder links (every link is in-site), no
//    unsourced claims about what buyers do.
//  * Flagship wording carried over: a private stable "is not a listed use in the
//    RE district" and is "permitted in AR and AE, note 75(b)"; Bay Hill Estates and
//    The Preserve are a question for the City under a PUD approval. The Bay Hill
//    course is under construction, its opening dated to the operator's page. Only
//    Steeplechase and Bay Hill Estates are called gated. Pre-2020 facts carry their
//    year. Rustic Lakes figures read "about". The City's PUD name for Bay Hill and
//    The Preserve together stays out; The Preserve's plat name appears as on its page.
//  * Theme 9 members (Task 2, replacing ruling R22): exactly the flagship rows whose
//    golf fact has a sourced requirement of 'none', no course inside the outline. A
//    course with optional membership is still a course, so it is not a member. 'none'
//    is worded "no golf course inside the community", never "no membership required".
//
// Addition to the plan's interface: `sources` (the source ids the narrative draws on,
// beyond the table's own cells) and optional `links` on a section.

import { HUB_PATH as CLUBS_HUB_PATH } from '../countryClubs.ts'
import { ESTATES, getEstate, renderable, type EstateCommunity, type EstateFacts } from './facts.ts'
import { HUB_PATH } from './hub.ts'
import { estateFactRows, estateJurisdictionRow } from './quickFacts.ts'
import type { SourceId } from './sources.ts'
import { cell, COLUMNS, type Cell, type ColumnKey } from './table.ts'

export interface Comparison {
  slug: string
  batch: 1 | 2
  a: string
  b?: string
  theme?: 'no-mandatory-golf' | 'gated-vs-non-gated'
  title: string
  h1: string
  meta: { title: string; description: string }
  intro: string
  takeaways: { title: string; text: string }[]
  sections: {
    heading: string
    paragraphs: string[]
    /** Record references and method, shown in a tap-to-open panel under the section. */
    records?: string[]
    links?: { label: string; href: string; note?: string }[]
  }[]
  /** Theme pages: the communities compared, in hub order. */
  members?: string[]
  /** Sources the narrative draws on, beyond the side-by-side table's own cells. */
  sources: SourceId[]
}

export const comparisonPath = (slug: string) => `${HUB_PATH}/${slug}`

// ── Figures from the fact table ──────────────────────────────────────────────
const two = (n: number) => n.toFixed(2)

/** One community's printable figures, read from renderable facts only. */
function fx(slug: string) {
  const c = getEstate(slug)
  if (!c) throw new Error(`estates comparisons: no community ${slug}`)
  const lots = renderable(c, 'lots')?.value
  const built = renderable(c, 'yearBuilt')?.value
  const drive = renderable(c, 'cityHallDrive')?.value
  if (!lots || !built || !drive) throw new Error(`estates comparisons: ${slug} lacks lots, yearBuilt or cityHallDrive`)
  const vacant = lots.vacant ?? 0
  return {
    name: c.name,
    href: c.href,
    lots: lots.homes + vacant,
    homes: lots.homes,
    vacant,
    median: two(lots.medianAcres),
    p25: two(lots.typicalAcres[0]),
    p75: two(lots.typicalAcres[1]),
    min: lots.minAcres !== undefined ? two(lots.minAcres) : undefined,
    max: two(lots.maxAcres),
    from: built.min,
    to: built.max,
    miles: drive.miles.toFixed(1),
    minutes: drive.minutes,
  }
}

const S = fx('steeplechase')
const H = fx('horseshoe-acres')
const B = fx('bay-hill-estates')
const P = fx('preserve-at-bay-hill-estates')
const R = fx('rustic-lakes')

// Research-file figures (docs/estates-acreage-research.md), worded as the flagship pages word them.
/**
 * Bay Hill homesites whose edge comes within about 5 m of a golf parcel: 194 of 297
 * ("Comparison fields", Golf; recomputed in Task 6c without Tract R, which touches no golf land).
 */
const BAY_HILL_GOLF_LOTS = 194
/** Bay Hill vacant lots in PUD Plat 3A (Pod 3), held by one developer and its principals since 2023 (Task 6c). */
const BAY_HILL_NEW_SECTION_VACANT = 34

const link = (slug: string) => ({ label: `${fx(slug).name} community guide`, href: fx(slug).href })
const HUB_LINK = { label: 'All estate and acreage communities', href: HUB_PATH }

// ── Theme 9 ──────────────────────────────────────────────────────────────────
const NO_GOLF_SLUG = 'estates-without-mandatory-golf-membership'

/** Flagship rows with no golf course inside: a sourced golf requirement of 'none', in hub order. */
const NO_GOLF_MEMBERS = ESTATES.filter((c) => c.kind === 'flagship' && renderable(c, 'golf')?.value.requirement === 'none').map((c) => c.slug)

const bears = getEstate('bears-club')

/** "a decade" for ten years, "a year" for one, else "N years". */
export const yearsPhrase = (n: number) => (n === 10 ? 'a decade' : n === 1 ? 'a year' : `${n} years`)

/** How many lots `more` has against `fewer`, said only as far as the counts bear out. Call it only when more > fewer. */
export function moreLotsPhrase(more: number, fewer: number): string {
  if (more > 2 * fewer) return 'more than twice as many lots'
  if (more === 2 * fewer) return 'twice as many lots'
  return 'more lots'
}

const list = (items: string[]) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`)

// ── The comparisons ──────────────────────────────────────────────────────────
export const COMPARISONS: Comparison[] = [
  {
    slug: 'steeplechase-vs-bay-hill-estates',
    batch: 1,
    a: 'steeplechase',
    b: 'bay-hill-estates',
    title: 'Steeplechase vs Bay Hill Estates',
    h1: 'Steeplechase vs Bay Hill Estates: Two Guard-Gated Acre-Lot Communities',
    meta: {
      title: 'Steeplechase vs Bay Hill Estates | Palm Beach Gardens Estates',
      description:
        'Steeplechase or Bay Hill Estates? Two guard-gated Palm Beach Gardens communities on lots of about an acre, compared: golf, gates, zoning, water, septic, drives.',
    },
    intro: `Want an acre or so behind a guard gate in Palm Beach Gardens? These two are natural ones to look at together. Both sit on Northlake Boulevard, and the lots are close in size: a median of ${S.median} acres in Steeplechase and ${B.median} in Bay Hill Estates. The big difference is golf. A course runs through Bay Hill Estates and is being rebuilt, while Steeplechase has none. Here is how to decide which one fits you, and what we would ask before writing an offer.`,
    takeaways: [
      {
        title: 'Do you want golf next door?',
        text: `If a golf setting appeals to you, look at Bay Hill Estates, where ${BAY_HILL_GOLF_LOTS} of the ${B.lots} lots touch the golf land. Ask whether owning a home brings any right, priority or obligation to join, and how the rebuild is going. If you would rather skip the question, Steeplechase has no golf course inside the community.`,
      },
      {
        title: 'Two gates, set up differently',
        text: 'Steeplechase’s association pays for the guards and the upkeep of the private roads. Bay Hill’s guard gate sits on a tract its association owns. In both, ask what the association charges and what that covers.',
      },
      {
        title: 'Similar lots, houses of every age',
        text: `Half the Steeplechase lots measure ${S.p25} to ${S.p75} acres and half the Bay Hill lots ${B.p25} to ${B.p75}. Homes were built from ${S.from} to ${S.to} in Steeplechase and ${B.from} to ${B.to} in Bay Hill Estates, so shop house by house.`,
      },
      {
        title: 'Drive, water and septic',
        text: `Steeplechase is closer to Palm Beach Gardens City Hall, about ${S.miles} miles against ${B.miles}. They get water from different utilities. In either one, ask whether the house is on septic and when it was last serviced.`,
      },
    ],
    sections: [
      {
        heading: 'Golf: a course through one, none in the other',
        paragraphs: [
          `This is the choice that changes daily life the most. In Bay Hill Estates, ${BAY_HILL_GOLF_LOTS} of the ${B.lots} lots border the golf land. The course is being rebuilt as Triple Stick Golf Club, a private club run by PGA National Members Club. When we read the operator’s page on December 15, 2026, the course was due to open in late fall 2026 and the clubhouse was anticipated in 2028.`,
          'So walk a Bay Hill lot with a few questions in mind. Does it border the golf land? Where will the rebuilt holes and paths fall beside it? How much construction is left? Does owning a home bring any right, priority or obligation to join? The operator describes a private club and says nothing about homeowners, so put that last question to the club and to the association.',
          'Steeplechase is homes, a few empty lots and common land, with no golf or club land. If you want to play, you join a club elsewhere on that club’s terms. Our country club hub shows who has to join at each.',
        ],
        records: [
          'Bordering lots are counted from county parcel lines: a lot counts when its edge lies within about 5 meters of a golf parcel. The county’s 2026 aerial photography shows the course as re-graded ground. By the county’s land-use codes, the Steeplechase plat holds houses, empty lots, common land, district land and a single commercial parcel on Bee Line Highway.',
        ],
        links: [{ label: 'Palm Beach County country club communities', href: CLUBS_HUB_PATH }],
      },
      {
        heading: 'The gates and what you pay for',
        paragraphs: [
          'In Steeplechase the roads are private so they can be gated. The property owners association owns the guard booths and security equipment and pays for security and road maintenance. That means road repairs are a neighbor expense too, so ask how resurfacing is planned and paid for.',
          'In Bay Hill Estates the gate is the association’s own, at 9100 Bay Hill Drive, listed as staffed 24 hours a day. Ask how guests, deliveries and contractors get in, and what the assessment covers. Ask us and we will request the current figures for either community.',
        ],
        records: [
          'The City created the Steeplechase Neighborhood Improvement District in 1989 so the roads, about 34,000 feet of them, could be owned privately and gated. The district itself recorded no revenue or spending in fiscal 2023-24, by the state-contracted review published in August 2025.',
          'The 24-hour staffing comes from an April 2026 entry in the City’s association list. County records put the Bay Hill gate tract under a former name, The Estates Property Owners Association. The City’s 2025 approval for the newest section adds an emergency entrance gate on 120th Avenue North.',
        ],
      },
      {
        heading: 'Lots, houses and land to build on',
        paragraphs: [
          `You will not feel much difference in lot size. Steeplechase’s ${S.lots} lots have a median of ${S.median} acres and Bay Hill Estates’ ${B.lots} lots a median of ${B.median} acre. Compare the house, where it sits and, in Bay Hill, whether it touches the course.`,
          `Both have older and newer homes side by side, built from ${S.from} to ${S.to} in Steeplechase and ${B.from} to ${B.to} in Bay Hill Estates. You can renovate, buy something newer or build. Whichever you choose, check the association’s building rules and the septic system first.`,
          `Want to build? Steeplechase has ${S.vacant} lots with no recorded home. Bay Hill Estates has ${B.vacant}, but ${BAY_HILL_NEW_SECTION_VACANT} of those are in its newest section, held by one developer and its principals since 2023. A 2025 City approval revised the site plan there to 34 home sites, with a planned water and sewer system. Outside that section there are ${B.vacant - BAY_HILL_NEW_SECTION_VACANT}. Ask what will be built in the new section, and when.`,
        ],
      },
      {
        heading: 'Horses: ask before you plan a barn in either',
        paragraphs: [
          'If horses are the reason you want land, neither of these is the easy answer. Steeplechase is zoned Residential Estate, where a private stable is not a listed use. In Bay Hill Estates the City’s approval for the development decides what is allowed, so ask the City. Association documents can add their own rules in both.',
          'For a private stable, look next door to Bay Hill at Rustic Lakes, where the City’s zoning permits one under certain conditions.',
        ],
        records: [
          'Every Steeplechase lot is zoned RE on the City’s map. In the City Code’s use table (Sec. 78-159, Table 21), a private stable is not a listed use in the RE district; it is permitted in AR and AE, note 75(b), and a use that is neither listed for a district nor recognized as a similar use may not be established there (Sec. 78-159(d)).',
          'Bay Hill Estates is zoned RL-3 under a planned unit development. Rustic Lakes is zoned AR and AE.',
        ],
        links: [{ label: 'Rustic Lakes', href: '/communities/rustic-lakes', note: 'Acreage near Northlake Boulevard where a private stable is a listed use' }],
      },
      {
        heading: 'Water, septic and the drive',
        paragraphs: [
          'Steeplechase gets water from Seacoast Utility Authority, and Bay Hill Estates from Palm Beach County Water Utilities. Sewer is the thing to check. Many homes in both have septic permits, so ask for the permit and service history and have the system inspected. Ask for the utility account for the address too.',
          `Steeplechase sits farther east, about ${S.miles} miles and ${S.minutes} minutes from Palm Beach Gardens City Hall. Bay Hill Estates is farther west, about ${B.miles} miles and ${B.minutes} minutes, inside the City with a West Palm Beach mailing address, ZIP 33412. Those times assume no traffic, so drive each at the hour you would use it.`,
        ],
        records: [
          `Seacoast’s November 2024 service-line inventory lists 312 of the ${S.homes} Steeplechase homes. On the county’s map, service lines end within 3 meters of 248 of the ${B.homes} Bay Hill homes. Health Department records list septic permits for 88 homes in Steeplechase and 65 in Bay Hill Estates, and record a sewer connection for neither.`,
          'As of the City’s 2017 review, its engineer’s map labelled the Bay Hill Estates area water and fire flow only, with septic. The newest section’s approved plan includes a planned sewer system. Steeplechase is framed by Northlake Boulevard, Bee Line Highway and North Haverhill Road; Bay Hill Estates meets Northlake Boulevard at its north end.',
        ],
      },
      {
        heading: 'Read each community’s guide',
        paragraphs: [
          'Each guide shows what it is like there, the map, the homes and land for sale now and recent sales. The estates hub puts both beside the other estate communities we cover.',
        ],
        links: [link('steeplechase'), link('bay-hill-estates'), HUB_LINK, { label: 'Steeplechase vs Horseshoe Acres', href: comparisonPath('steeplechase-vs-horseshoe-acres') }, { label: 'Bay Hill Estates vs The Preserve at Bay Hill Estates', href: comparisonPath('bay-hill-estates-vs-preserve-at-bay-hill-estates') }],
      },
    ],
    sources: ['pao-parcels', 'oppaga-snid', 'pbg-snid', 'pbg-hoa-list', 'triple-stick', 'pbc-aerial-2026', 'pbg-res-46-2025', 'pbg-zoning-map', 'pbg-code-78-159', 'sua-lcrr', 'wud-laterals', 'flwmi', 'pbg-annex-2017', 'pbc-roads', 'osrm'],
  },

  {
    slug: 'steeplechase-vs-horseshoe-acres',
    batch: 1,
    a: 'steeplechase',
    b: 'horseshoe-acres',
    title: 'Steeplechase vs Horseshoe Acres',
    h1: 'Steeplechase vs Horseshoe Acres: Neighbors Beside Northlake Boulevard',
    meta: {
      title: 'Steeplechase vs Horseshoe Acres | Palm Beach Gardens Acreage',
      description:
        'Steeplechase or Horseshoe Acres? Two neighboring Palm Beach Gardens acre-lot communities compared: lot sizes, home ages, the gate, associations, zoning, septic.',
    },
    intro: `These two are next-door neighbors off Northlake Boulevard, so you may find yourself touring both on the same afternoon. Horseshoe Acres gives you more land, with a median lot of ${H.median} acres against ${S.median}, and its first homes are older. Steeplechase gives you a guard gate${S.lots > H.lots ? ` and ${moreLotsPhrase(S.lots, H.lots)}` : ''}. Zoning and water are the same, and neither has a golf course inside. Here is how to choose.`,
    takeaways: [
      {
        title: 'Want more ground? Start with Horseshoe Acres',
        text: `Its median lot is ${H.median} acres against Steeplechase’s ${S.median}. Half its lots measure ${H.p25} to ${H.p75} acres against ${S.p25} to ${S.p75}, and its largest is ${H.max} acres against ${S.max}.`,
      },
      {
        title: 'Want a guard gate? Start with Steeplechase',
        text: 'Steeplechase is guard-gated on private roads. For a Horseshoe Acres home, ask how the entrances work and who owns and maintains the streets.',
      },
      {
        title: 'Same zoning, same water, septic to check',
        text: 'The City zones both Residential Estate, where a private stable is not a listed use. Seacoast supplies the water. In either one, ask about the septic system before you buy.',
      },
      {
        title: 'Check the name on the listing',
        text: 'The MLS files some Steeplechase homes as Horseshoe Acres West. Those homes are in Steeplechase.',
      },
    ],
    sections: [
      {
        heading: 'Lots and houses',
        paragraphs: [
          `Horseshoe Acres is the roomier choice. Its median lot is ${H.median} acres against Steeplechase’s ${S.median}, half of its lots measure ${H.p25} to ${H.p75} acres against ${S.p25} to ${S.p75}, and its largest is ${H.max} acres against ${S.max}. Steeplechase’s lots are more alike from one to the next. It is also the bigger neighborhood, with ${S.lots} lots to Horseshoe Acres’ ${H.lots}.`,
          `Horseshoe Acres got started earlier. Its first recorded home was built in ${H.from}, ${yearsPhrase(S.from - H.from)} before Steeplechase’s first in ${S.from}, and the newest homes in both date from ${S.to === H.to ? S.to : `${H.to} and ${S.to}`}. With an older house on an acre or more, you will likely be weighing whether to renovate or rebuild. Check the recorded rules, the zoning and the septic system either way.`,
          `If you hope to build from scratch, know that there is little left. County records show ${S.vacant} Steeplechase lots and ${H.vacant} in Horseshoe Acres with no recorded home.`,
        ],
      },
      {
        heading: 'The gate, the roads and the two associations',
        paragraphs: [
          'Steeplechase has the guard gate. Its property owners association, Steeplechase Property Owners Association, Inc., owns the guard booths, pays for security and road maintenance, and is self-managed. Ask for its budget.',
          'Horseshoe Acres has its own association, Horseshoe Acres Club, Inc., also self-managed, which owns common areas on Kelso Drive and Travelers Way. Despite the word club, there is no golf course inside the community. Ask who maintains the streets, how the entrances work, and for the recorded deed restrictions, which can matter as much as the zoning.',
          'Ask what each association charges, what that covers and whether any special assessment is planned. Ask us and we will request the current figures.',
        ],
        records: [
          'The City created Steeplechase’s neighborhood improvement district in 1989 so the roads could be owned privately and gated. The City’s association list shows both associations as self-managed.',
        ],
      },
      {
        heading: 'Horses: the same answer in both',
        paragraphs: [
          'The Horseshoe name can fool you. A private stable is not a listed use in the zoning of either community. If a house comes with a barn, paddock or stalls, check its status with the City before you count on using it, and read the recorded restrictions.',
          'Bringing horses? Look farther west at Rustic Lakes, where the City’s zoning permits a private stable under certain conditions.',
        ],
        records: [
          'Every lot in both communities is zoned RE (Residential Estate) on the City’s map. In the City Code’s use table (Sec. 78-159, Table 21), a private stable is not a listed use in the RE district; it is permitted in AR and AE, note 75(b), and a use that is neither listed for a district nor recognized as a similar use may not be established there (Sec. 78-159(d)).',
          'On the county roll, none of the Horseshoe Acres parcels is classed as agricultural or equestrian. Rustic Lakes is zoned AR and AE.',
        ],
        links: [{ label: 'Rustic Lakes', href: '/communities/rustic-lakes', note: 'Acreage near Northlake Boulevard where a private stable is a listed use' }],
      },
      {
        heading: 'Water and septic',
        paragraphs: [
          'Both are served by Seacoast Utility Authority. Septic is the part to check. Many homes in each have a septic permit on file, and for others there is only an estimate. Before you buy, ask for the permit and service history and have the system inspected.',
        ],
        records: [
          `Seacoast’s November 2024 service-line inventory covers all ${H.homes} Horseshoe Acres homes and 312 of the ${S.homes} in Steeplechase; the two without are recent builds, from 2021 and 2024, newer than the inventory.`,
          'Health Department records list septic permits for 88 homes in Steeplechase and 74 in Horseshoe Acres, plus, in Horseshoe Acres, two permits from 2015 for abandoning a septic system. For the remaining homes in each, the Health Department’s inventory holds an estimate rather than a record.',
        ],
      },
      {
        heading: 'Location, and the names on listings',
        paragraphs: [
          `The two share a boundary, with Northlake Boulevard along the north side of Horseshoe Acres. Horseshoe Acres is about ${H.miles} miles and ${H.minutes} minutes from Palm Beach Gardens City Hall without traffic, and Steeplechase about ${S.miles} miles and ${S.minutes} minutes.`,
          'Watch the names. Some Steeplechase homes are listed under Horseshoe Acres West, and they are in Steeplechase, not Horseshoe Acres. The listings on each community’s page are kept to its own outline, so each shows only its own homes.',
        ],
        records: [
          'Steeplechase is recorded as one plat, Horseshoe Acres West Replat, Plat Book 41, Page 193. Horseshoe Acres is an unrecorded subdivision, apart from its Shenandoah Addition, whose corrective plat sits at Plat Book 56, Page 115. Steeplechase is framed by Northlake Boulevard, Bee Line Highway and North Haverhill Road.',
        ],
      },
      {
        heading: 'Read each community’s guide',
        paragraphs: [
          'Each guide shows what it is like there, the map, the homes and land for sale now and recent sales. The estates hub puts both beside the other estate communities we cover.',
        ],
        links: [link('steeplechase'), link('horseshoe-acres'), HUB_LINK, { label: 'Steeplechase vs Bay Hill Estates', href: comparisonPath('steeplechase-vs-bay-hill-estates') }, { label: 'Estates without an on-site golf course', href: comparisonPath(NO_GOLF_SLUG) }],
      },
    ],
    sources: ['pao-parcels', 'pbc-plats', 'oppaga-snid', 'pbg-snid', 'pbg-hoa-list', 'pbg-zoning-map', 'pbg-code-78-159', 'sua-lcrr', 'flwmi', 'pbc-roads', 'osrm'],
  },

  {
    slug: 'bay-hill-estates-vs-preserve-at-bay-hill-estates',
    batch: 1,
    a: 'bay-hill-estates',
    b: 'preserve-at-bay-hill-estates',
    title: 'Bay Hill Estates vs The Preserve at Bay Hill Estates',
    h1: 'Bay Hill Estates vs The Preserve at Bay Hill Estates: Next Door, Not the Same',
    meta: {
      title: 'Bay Hill Estates vs The Preserve at Bay Hill Estates',
      description:
        'Bay Hill Estates or The Preserve next door? Separate plats and associations compared: acre lots and a golf course rebuild against half-acre lots and newer homes.',
    },
    intro: `These two are easy to mix up. They share part of a name and a boundary, and listings for both show up under the same names. Living in them is another matter. Bay Hill Estates has lots with a median of ${B.median} acre, a golf course being rebuilt through it and some land left to build on. The Preserve has lots with a median of ${P.median} acre, homes close in age and no course running through it. Here is how to tell which one suits you, and which one a listing is in.`,
    takeaways: [
      {
        title: 'Want more yard? Bay Hill',
        text: `Bay Hill Estates’ median lot is ${B.median} acre and The Preserve’s ${P.median}, so a typical Bay Hill lot has about twice the ground. Half the Bay Hill lots measure ${B.p25} to ${B.p75} acres, half the Preserve lots ${P.p25} to ${P.p75}.`,
      },
      {
        title: 'Want homes of a similar age? The Preserve',
        text: `Every Preserve home was built from ${P.from} to ${P.to}. Bay Hill’s run from ${B.from} to ${B.to}, and ${B.vacant} of its lots have no recorded home, against none in The Preserve.`,
      },
      {
        title: 'Golf beside the lot, or not',
        text: `A course runs through Bay Hill Estates and is being rebuilt; ${BAY_HILL_GOLF_LOTS} of its lots touch the golf land. The Preserve has a separately owned golf parcel of about 12 acres inside its outline that borders none of its lots.`,
      },
      {
        title: 'Check the address, not the listing name',
        text: 'A listing named Bay Hill Estates can be in either community. The plat line decides which gate, association and documents come with the home.',
      },
    ],
    sections: [
      {
        heading: 'Two neighborhoods, two associations',
        paragraphs: [
          'The City and County treat The Preserve as the second phase of the development Bay Hill Estates began. For you as a buyer, though, they are separate places with separate rules and no lot that belongs to both.',
          'Bay Hill Estates Property Owners Association, Inc. holds Bay Hill’s gate tract and common areas, and every record owner of a lot subject to the declaration is a member. The Preserve at Bay Hill Estates Homeowners Association, Inc. holds The Preserve’s common areas. Both are professionally managed. Ask a Preserve seller whether owners also belong to, or pay into, any other association, and read the documents for the lot you want.',
        ],
        records: [
          'Bay Hill Estates’ four recorded plats carry the name Stonewal Estates, with a single L. The Preserve has a single recorded plat of its own (Plat Book 110, Page 16), filed as Bayhill Estates PUD. None of the original Bay Hill Estates lots is on it; every lot on it is a Preserve lot, though a separately owned golf parcel also lies inside it. No parcel in the county’s records belongs to both.',
          'The membership rule is in Bay Hill’s 2002 articles. The Preserve’s association took title to its common areas on November 25, 2013. Professional management is as shown on the City’s list.',
        ],
      },
      {
        heading: 'Lots, houses and building',
        paragraphs: [
          `The Preserve’s ${P.lots} lots have a median of ${P.median} acre, with half between ${P.p25} and ${P.p75} and the largest at ${P.max} acres. It suits you if you want a yard without an acre to look after. Bay Hill Estates’ ${B.lots} lots have a median of ${B.median} acre, with half between ${B.p25} and ${B.p75} and the largest at ${B.max} acres.`,
          `In The Preserve the houses were all built between ${P.from} and ${P.to}. In Bay Hill they span ${B.from} to ${B.to}, so you can choose between an older house to renovate and a newer one.`,
          `Only Bay Hill Estates has land to build on. It has ${B.vacant} lots with no recorded home, and ${BAY_HILL_NEW_SECTION_VACANT} of them are in its newest section, held by one developer and its principals since 2023. A 2025 City approval allows 34 home sites there, so ask what will be built and when. Every Preserve lot already has a home.`,
        ],
      },
      {
        heading: 'The golf course, and the golf parcel',
        paragraphs: [
          `In Bay Hill Estates, ${BAY_HILL_GOLF_LOTS} of the ${B.lots} lots sit against the golf land. The course is being rebuilt as Triple Stick Golf Club, a private club run by PGA National Members Club. The operator’s page, read on December 15, 2026, gave the course’s opening as late fall 2026 and the clubhouse as anticipated in 2028.`,
          'The operator says nothing about homeowners, so ask the club and the association the same thing: does owning a home bring any right, priority or obligation to join? Then check on a current survey where the lot meets the golf land, and ask how the holes and paths will run beside it.',
          'No course runs through The Preserve. There is one golf-course parcel of about 12 acres inside its outline, owned by someone other than the association, and it borders none of The Preserve’s lots. Ask what it is for, and whether a home there carries any golf membership right or obligation. Behind a Preserve lot, look to see whether you have water, wetland or another house.',
        ],
        records: ['Golf frontage is counted from county parcel lines.'],
      },
      {
        heading: 'Gate and amenities',
        paragraphs: [
          'Bay Hill Estates has a guard gate at 9100 Bay Hill Drive, listed as staffed 24 hours a day. For The Preserve, ask how its entrances work: is there a gate, who staffs it, and how do guests and deliveries get in?',
          'The Preserve has tennis courts by the lake near the homes, and a large stretch of wetland with tree islands held by its association. Ask either association what it owns and maintains, who may use it and what the assessment covers. Ask us and we will request the current figures.',
        ],
        records: [
          'The gate detail is from the City’s association list (April 2026 entry). The Preserve’s association holds a common area of 169 acres plus a 7-acre piece; the county’s 2026 aerial photography shows it as wetland with tree islands and shows the tennis courts.',
        ],
      },
      {
        heading: 'Zoning and horses',
        paragraphs: [
          'In both communities the City’s approval for the development decides what is allowed, so whether you may keep horses or other animals is a question for the City and for the association’s documents.',
          'If a private stable is a must, look at Rustic Lakes, which borders both and where the City’s zoning permits one under certain conditions.',
        ],
        records: [
          'The City’s zoning map shows every Bay Hill Estates lot and 192 of the 194 Preserve lots as RL-3, Residential Low Density. Each sits under a planned unit development: City Resolution 46, 2025 recites the overlay for Bay Hill Estates, and The Preserve’s recorded plat is itself a PUD. Rustic Lakes is zoned AR and AE.',
        ],
        links: [{ label: 'Rustic Lakes', href: '/communities/rustic-lakes', note: 'Acreage beside both where a private stable is a listed use' }],
      },
      {
        heading: 'Water, sewer and location',
        paragraphs: [
          `The Health Department’s inventory lists every home in both on public water from Palm Beach County Water Utilities: all ${B.homes} in Bay Hill Estates, from records dated 2014 and 2017, and all ${P.homes} in The Preserve.`,
          'Sewer is a question in both. For any home, ask whether it is on county sewer or septic, ask for the account or permit that shows it, and have a septic system inspected.',
          `Both are inside the City of Palm Beach Gardens with West Palm Beach mailing addresses, ZIP 33412. Bay Hill Estates reaches Northlake Boulevard at its north end, and Orange Boulevard is The Preserve’s nearest major road. Without traffic, City Hall is about ${B.miles} miles and ${B.minutes} minutes from Bay Hill Estates and ${P.miles} miles and ${P.minutes} minutes from The Preserve.`,
        ],
        records: [
          'As of the City’s 2017 review, its engineer’s map labelled the Bay Hill Estates area water and fire flow only, with septic. The Health Department’s inventory holds septic permits for 65 Bay Hill homes.',
        ],
      },
      {
        heading: 'Telling them apart in a listing',
        paragraphs: [
          'Homes in both communities are listed under the Bay Hill Estates name, and some as Bayhill Estates, so the name alone will not tell you. Check the address against the map on each community’s page, or ask us. The listings on each page are kept to its own boundary, so neither one shows the other’s homes.',
        ],
        links: [link('bay-hill-estates'), link('preserve-at-bay-hill-estates'), HUB_LINK, { label: 'Steeplechase vs Bay Hill Estates', href: comparisonPath('steeplechase-vs-bay-hill-estates') }],
      },
    ],
    sources: ['pao-parcels', 'pbc-plats', 'pbg-hoa-list', 'triple-stick', 'pbc-aerial-2026', 'pbg-res-46-2025', 'pbg-zoning-map', 'pbg-code-78-159', 'flwmi', 'pbg-annex-2017', 'pbc-roads', 'osrm'],
  },

  {
    slug: NO_GOLF_SLUG,
    batch: 1,
    a: NO_GOLF_MEMBERS[0],
    theme: 'no-mandatory-golf',
    members: NO_GOLF_MEMBERS,
    title: 'Estates Without an On-Site Golf Course',
    h1: 'Palm Beach County Estates Without an On-Site Golf Course',
    meta: {
      title: 'Palm Beach County Estates Without an On-Site Golf Course',
      description:
        'Large-lot Palm Beach Gardens communities with no on-site golf course: Steeplechase, Horseshoe Acres and Rustic Lakes compared, and where golf is a question.',
    },
    intro: `Want land without a golf club attached to the neighborhood? Of the communities on our estates and acreage hub, ${NO_GOLF_MEMBERS.length} have no golf course inside the community: ${list(NO_GOLF_MEMBERS.map((s) => fx(s).name))}. They feel quite different from one another, from a guard gate and lots of about an acre to lots of about five acres where a private stable is permitted. Here is who each one suits, and where golf is still a question to ask.`,
    takeaways: [
      {
        title: 'What gets a community on this list',
        text: 'There is no golf course inside the community; a course with optional membership still keeps a community off. All three here have no course inside.',
      },
      {
        title: 'Three ways to live on land',
        text: `Pick Steeplechase for a guard gate on a median lot of ${S.median} acres, Horseshoe Acres for a median of ${H.median} acres and homes dating from ${H.from}, or Rustic Lakes for lots of about five acres where a private stable is permitted.`,
      },
      {
        title: 'Golf as a question, next door',
        text: 'A golf course is being rebuilt through Bay Hill Estates, and a golf parcel lies inside The Preserve’s outline. Neither is on this list: ask whether a home there carries any golf membership right or obligation.',
      },
      {
        title: 'Still read the documents',
        text: 'No course inside does not settle every obligation. Read the association’s recorded documents and ask whether any club membership or charge comes with the lot.',
      },
    ],
    sections: [
      {
        heading: 'What “without an on-site golf course” means here',
        paragraphs: [
          'We list a community here only when there is no golf course inside it.',
          'Where a course lies inside, the community stays off the list, whether membership is required, optional or not published for homeowners. Settle that question before you make an offer.',
          'With no golf course inside, there is no course to back up to and no rebuild to wait on. The association’s documents still govern the lot, so ask whether any club membership, social membership or other charge comes with it.',
        ],
        records: [
          'For the three listed, the Property Appraiser’s land-use records show no golf, recreation or club parcel inside the community’s outline. Steeplechase’s parcels are houses, empty lots, common land, district land and a single commercial parcel; Horseshoe Acres’ are houses, empty lots, common land and district land; in Rustic Lakes, every parcel is a lot.',
        ],
      },
      {
        heading: 'Steeplechase: a guard gate, on about an acre',
        paragraphs: [
          `Choose Steeplechase if you like the idea of a guard at the entrance and neighbors on similar lots. It has ${S.lots} lots with a median of ${S.median} acres and homes built from ${S.from} to ${S.to}. The association pays for the guards and the private roads, so ask for its budget. A private stable is not a listed use here. Water comes from Seacoast, and septic is checked house by house.`,
        ],
        links: [link('steeplechase')],
      },
      {
        heading: 'Horseshoe Acres: larger lots, the oldest homes',
        paragraphs: [
          `Choose Horseshoe Acres if you want a bit more ground and do not mind an older house. It has ${H.lots} lots with a median of ${H.median} acres, and its first home, from ${H.from}, is the oldest of the three. Its association, Horseshoe Acres Club, Inc., holds the common areas; despite the word club, there is no golf course inside the community. The zoning matches Steeplechase next door, and water comes from Seacoast. Ask how the entrances work and who maintains the streets.`,
        ],
        links: [link('horseshoe-acres'), { label: 'Steeplechase vs Horseshoe Acres', href: comparisonPath('steeplechase-vs-horseshoe-acres') }],
      },
      {
        heading: 'Rustic Lakes: about five acres, and room for a stable',
        paragraphs: [
          `Thinking about bringing horses? Start here. Rustic Lakes has about ${R.lots} lots with a median of about ${R.median} acres and homes built from ${R.from} to ${R.to}. The City’s zoning permits a private stable under certain conditions, though individual property rules still matter. Some homes are on private wells and some on county water, so ask for the well, utility and septic records for the address.`,
        ],
        records: [
          'The City zones the lots AR and AE; under note 75(b), a private stable is permitted in both districts as an accessory to a single-family home, up to 12 stalls. Rustic Lakes has no recorded plat, so its outline is drawn from county parcel records. The City’s 2017 review recorded the area on septic.',
        ],
        links: [link('rustic-lakes')],
      },
      {
        heading: 'Beside them, golf is a question instead',
        paragraphs: [
          'Bay Hill Estates, next to Rustic Lakes, is not on this list: a golf course is being rebuilt through it, and whether homeowners must, may or may not join is a question to put to the club and the association before you buy.',
          'The Preserve at Bay Hill Estates is not on it either: there is a golf-course parcel inside its outline, held by a separate owner, so ask whether a home there carries any membership right or obligation.',
        ],
        links: [link('bay-hill-estates'), link('preserve-at-bay-hill-estates')],
      },
      {
        heading: 'Club communities, where membership is required',
        paragraphs: [
          ...(bears ? [`Elsewhere on our hub, ${bears.name} in ${bears.jurisdiction.value} requires membership, so it is not on this list either.`] : []),
          'If club life is the point of your move, our country club hub shows who has to join at each community and what to ask before an offer.',
        ],
        links: [{ label: 'Palm Beach County country club communities', href: CLUBS_HUB_PATH }],
      },
      {
        heading: 'Choosing among the three',
        paragraphs: [
          'Start with what you want the land to do. For a guard gate, look at Steeplechase. For a roomier acre-lot street, look at Horseshoe Acres. For horses, Rustic Lakes is the only one of the three whose zoning lists a private stable. Then think about water: Steeplechase and Horseshoe Acres are on Seacoast water, while Rustic Lakes mixes wells and county water, so plan a well test when the home has a well.',
        ],
        links: [HUB_LINK],
      },
    ],
    sources: ['pao-parcels', 'oppaga-snid', 'pbg-hoa-list', 'pbg-zoning-map', 'pbg-code-78-159', 'sua-lcrr', 'flwmi', 'pbg-annex-2017', 'triple-stick', 'club-bears-club'],
  },
]

// ── Routing ──────────────────────────────────────────────────────────────────
/** The comparisons live now: batch 1 only. */
export function publishedComparisons(): Comparison[] {
  return COMPARISONS.filter((c) => c.batch === 1)
}

/** A published comparison by slug; anything else is undefined (the route calls notFound). */
export function getComparison(slug: string): Comparison | undefined {
  return publishedComparisons().find((c) => c.slug === slug)
}

/** The route's generateStaticParams. */
export function comparisonParams(): { comparison: string }[] {
  return publishedComparisons().map((c) => ({ comparison: c.slug }))
}

/** The communities a comparison sets side by side, in column order. */
export function comparedSlugs(c: Comparison): string[] {
  return c.members ?? [c.a, ...(c.b ? [c.b] : [])]
}

// ── Side-by-side table ───────────────────────────────────────────────────────
export interface ComparisonRow {
  label: string
  /** The hub column this row is (its cells are cell() output). Absent on the page-wording rows. */
  column?: ColumnKey
  cells: Cell[]
}

const ASK: Cell = { text: 'Ask us', askUs: true }

/** A row in the community page's own words (quickFacts.ts), for facts the hub has no column for. */
function factRow(label: string, key: keyof EstateFacts, rows: EstateCommunity[]): ComparisonRow {
  return {
    label,
    cells: rows.map((c) => {
      const f = renderable(c, key)
      const row = estateFactRows(c, key)[0]
      return f && row ? { text: row.value, askUs: false, source: f.source } : ASK
    }),
  }
}

const columnRow = (key: ColumnKey, rows: EstateCommunity[]): ComparisonRow => ({
  label: COLUMNS.find((c) => c.key === key)!.label,
  column: key,
  cells: rows.map((c) => cell(c, key)),
})

/**
 * The side-by-side table: the hub's columns as rows, each cell() output, plus the
 * municipality, years built, sewer and drive rows in the pages' own words.
 */
export function comparisonTable(c: Comparison): { communities: { slug: string; name: string; href: string }[]; rows: ComparisonRow[] } {
  const rows = comparedSlugs(c).map((s) => getEstate(s)!)
  const place: ComparisonRow = {
    label: 'Municipality',
    cells: rows.map((r) => ({ text: estateJurisdictionRow(r).value, askUs: false, source: r.jurisdiction.source })),
  }
  return {
    communities: rows.map((r) => ({ slug: r.slug, name: r.name, href: r.href })),
    rows: [
      place,
      columnRow('lots', rows),
      factRow('Homes built', 'yearBuilt', rows),
      columnRow('gate', rows),
      columnRow('association', rows),
      columnRow('golf', rows),
      columnRow('equestrian', rows),
      columnRow('customBuild', rows),
      columnRow('water', rows),
      factRow('Sewer', 'sewer', rows),
      columnRow('amenities', rows),
      factRow('To City Hall', 'cityHallDrive', rows),
      columnRow('listings', rows),
      columnRow('sold', rows),
    ],
  }
}
