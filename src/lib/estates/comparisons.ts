// Estates & acreage comparisons, at /palm-beach-county-estates-and-acreage/<slug>.
// Batch 1: three head-to-heads and theme 9 (estates without mandatory golf membership).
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
//  * Theme 9 members (ruling R22): only rows whose golf fact has a sourced
//    requirement of 'none' or 'optional'. 'none' is worded "no golf course inside
//    the community", never "no membership required".
//
// Addition to the plan's interface: `sources` (the source ids the narrative draws on,
// beyond the table's own cells) and optional `links` on a section.

import { HUB_PATH as CLUBS_HUB_PATH } from '../countryClubs.ts'
import { getEstate, renderable, type EstateCommunity, type EstateFacts } from './facts.ts'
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
  sections: { heading: string; paragraphs: string[]; links?: { label: string; href: string; note?: string }[] }[]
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

/** Rows whose golf fact has a sourced requirement of 'none' or 'optional' (ruling R22), in hub order. */
const NO_GOLF_MEMBERS = ['steeplechase', 'horseshoe-acres', 'rustic-lakes']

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
    intro: `Both are on Northlake Boulevard in the City of Palm Beach Gardens, both are guard-gated, and both sit on lots of about an acre: a median of ${S.median} acres in Steeplechase and ${B.median} in Bay Hill Estates. What separates them is what surrounds the lot. A golf course runs through Bay Hill Estates and is being rebuilt, while Steeplechase has none; the two gates rest on different arrangements; and different utilities supply the water. This page sets the records side by side and says what each difference means before you write an offer.`,
    takeaways: [
      {
        title: 'The golf question',
        text: `In Bay Hill Estates, ${BAY_HILL_GOLF_LOTS} of the ${B.lots} lots touch the golf land, so for most addresses the course runs beside the lot; ask whether owning a home brings any right, priority or obligation to join, and what the rebuild schedule is. Steeplechase has no golf course inside the community.`,
      },
      {
        title: 'Who pays for the gate',
        text: 'In Steeplechase a City-created district owns the roads so the association can gate them, and the association pays for the guards and the road upkeep. Bay Hill Estates’ guard gate stands on Bay Hill Drive, on a tract its association owns. In both, ask what the association charges and what that covers.',
      },
      {
        title: 'Lots alike, houses of every decade',
        text: `Half the Steeplechase lots measure ${S.p25} to ${S.p75} acres and half the Bay Hill lots ${B.p25} to ${B.p75}. Recorded years built run ${S.from} to ${S.to} in Steeplechase and ${B.from} to ${B.to} in Bay Hill Estates.`,
      },
      {
        title: 'Distance and utilities',
        text: `Steeplechase is about ${S.miles} miles from Palm Beach Gardens City Hall and Bay Hill Estates about ${B.miles}, by free-flow estimate. Seacoast supplies Steeplechase’s water and the county supplies Bay Hill’s; septic is a question for each house in both.`,
      },
    ],
    sections: [
      {
        heading: 'Golf: a course through one, none in the other',
        paragraphs: [
          `The largest difference is the golf course. One runs through Bay Hill Estates: by county parcel lines, ${BAY_HILL_GOLF_LOTS} of its ${B.lots} lots border the golf land, taking a lot as bordering when its edge lies within about 5 meters of a golf parcel. It is being rebuilt as Triple Stick Golf Club, a private club run by PGA National Members Club. As the operator’s page read on December 15, 2026, the course was due to open in late fall 2026 and the clubhouse was anticipated in 2028, and the county’s 2026 aerial photography shows the course as re-graded ground.`,
          'A Bay Hill buyer has questions a Steeplechase buyer does not: does this lot border the golf land, where do the rebuilt holes and paths fall beside it, how much construction is left, and whether owning a home brings any right, priority or obligation to join. The operator’s page describes a private club and says nothing about homeowners, so put that last question to the club and to the association.',
          'Steeplechase has no golf course inside the community. By the county’s land-use codes, its plat holds houses, empty lots, common land, district land and a single commercial parcel on Bee Line Highway, and no golf or club land. Golf for a Steeplechase owner means a club elsewhere, on that club’s terms; our country club hub sets out who has to join at each.',
        ],
        links: [{ label: 'Palm Beach County country club communities', href: CLUBS_HUB_PATH }],
      },
      {
        heading: 'Two gates on different footings',
        paragraphs: [
          'Steeplechase’s gate rests on a public district. The City created the Steeplechase Neighborhood Improvement District in 1989 so the roads, about 34,000 feet of them, could be owned privately and gated. The property owners association owns the guard booths and security equipment and pays for security and road maintenance; the district itself recorded no revenue or spending in fiscal 2023-24, by the state-contracted review published in August 2025.',
          'Bay Hill Estates’ gate is the association’s own. It stands at 9100 Bay Hill Drive and is staffed 24 hours a day, by an April 2026 entry in the City’s association list, and the county’s records put the gate tract under a former name, The Estates Property Owners Association. The City’s 2025 approval for the newest section adds an emergency entrance gate on 120th Avenue North.',
          'What it means: in Steeplechase, the roads as well as the guards are the association’s to fund, so ask how resurfacing and repairs are planned and paid for. In Bay Hill Estates, ask how guests, deliveries and contractors are admitted, and what the association’s assessment covers. We print no fee figures; ask us and we will request them.',
        ],
      },
      {
        heading: 'Lots, houses and land to build on',
        paragraphs: [
          `On paper the lots are close. Steeplechase’s ${S.lots} lots have a median of ${S.median} acres, with half between ${S.p25} and ${S.p75}; Bay Hill Estates’ ${B.lots} lots have a median of ${B.median} acre, with half between ${B.p25} and ${B.p75}. Both are unusually even, so when you compare two homes in either, compare the house, its setting and, in Bay Hill, whether the lot touches the course.`,
          `The houses span similar decades: recorded years built run from ${S.from} to ${S.to} in Steeplechase and from ${B.from} to ${B.to} in Bay Hill Estates. So in either community a buyer can weigh renovating an older house, buying a newer one or building, and every route leads back to the association’s building rules and the septic system.`,
          `For building, the counts of lots without a home look further apart than they are. Steeplechase has ${S.vacant} lots with no recorded home. Bay Hill Estates has ${B.vacant}, but ${BAY_HILL_NEW_SECTION_VACANT} of them are in its newest section, held by one developer and its principals since 2023, where the City approved a revised site plan in 2025 for 34 home sites with a planned water and sewer system for that section. Outside that section, Bay Hill Estates has ${B.vacant - BAY_HILL_NEW_SECTION_VACANT} lots with no recorded home. Ask what will be built in the new section, and when.`,
        ],
      },
      {
        heading: 'Horses: ask before you plan a barn in either',
        paragraphs: [
          'Every Steeplechase lot is zoned RE (Residential Estate) on the City’s map. In the City Code’s use table (Sec. 78-159, Table 21), a private stable is not a listed use in the RE district; it is permitted in AR and AE, note 75(b), and a use that is neither listed for a district nor recognized as a similar use may not be established there (Sec. 78-159(d)).',
          'Bay Hill Estates is zoned RL-3 under a planned unit development, and in a PUD the City’s approval governs which uses are allowed, so whether horses may be kept there is a question for the City. In both, the association’s recorded documents can add rules of their own. For a private stable, look at Rustic Lakes, beside Bay Hill Estates, where the City’s zoning is AR and AE.',
        ],
        links: [{ label: 'Rustic Lakes', href: '/communities/rustic-lakes', note: 'Acreage near Northlake Boulevard where a private stable is a listed use' }],
      },
      {
        heading: 'Water, septic and the drive',
        paragraphs: [
          `Different utilities supply the water. Steeplechase is on Seacoast Utility Authority water: 312 of its ${S.homes} homes appear in Seacoast’s November 2024 service-line inventory. Bay Hill Estates is served by Palm Beach County Water Utilities, and on the county’s map, service lines end within 3 meters of 248 of its ${B.homes} homes. Either way, ask for the utility account for the address.`,
          'Sewer is the question to settle in both. Health Department records list septic permits for 88 homes in Steeplechase and 65 in Bay Hill Estates, and record a sewer connection for neither. As of the City’s 2017 review, its engineer’s map labelled the Bay Hill Estates area water and fire flow only, with septic; the newest section’s approved plan includes a planned sewer system. For any existing home, ask for the septic permit and service history, and have the system inspected.',
          `Steeplechase is the eastern of the two, framed by Northlake Boulevard, Bee Line Highway and North Haverhill Road, about ${S.miles} miles and ${S.minutes} minutes from Palm Beach Gardens City Hall by free-flow estimate. Bay Hill Estates is further west, where it meets Northlake Boulevard at its north end, about ${B.miles} miles and ${B.minutes} minutes from City Hall; it is inside the City, though its mailing address is West Palm Beach, ZIP 33412. Drive each at the hour you would use it.`,
        ],
      },
      {
        heading: 'Read each community’s guide',
        paragraphs: [
          'Each guide carries the full record for its community: the plats, the association, the map, the homes and land for sale now, and recent sales. The estates hub sets both beside the other estate communities in our guides.',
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
    intro: `Steeplechase and Horseshoe Acres share a boundary beside Northlake Boulevard, and in the records they differ in ways that matter to a buyer. Horseshoe Acres has the bigger lots, at a median of ${H.median} acres against ${S.median}, and the older first homes; Steeplechase has the guard gate${S.lots > H.lots ? ` and ${moreLotsPhrase(S.lots, H.lots)}` : ''}. Both sit in the same zoning district, take water from the same utility and have no golf course inside. Here is how the two compare, and what each difference means before you write an offer.`,
    takeaways: [
      {
        title: 'More ground in Horseshoe Acres',
        text: `Its median lot is ${H.median} acres against Steeplechase’s ${S.median}, half its lots measure ${H.p25} to ${H.p75} acres against ${S.p25} to ${S.p75}, and its largest is ${H.max} acres against ${S.max}.`,
      },
      {
        title: 'A gate on record in Steeplechase',
        text: 'Steeplechase is guard-gated on roads a City-created district owns. For a Horseshoe Acres home, ask how the entrances work and who owns and maintains the streets.',
      },
      {
        title: 'Same zoning, same water, septic in both',
        text: 'The City zones both RE, where a private stable is not a listed use. Seacoast supplies the water to both, and Health Department records show septic permits for 88 Steeplechase homes and 74 in Horseshoe Acres.',
      },
      {
        title: 'Mind the names',
        text: 'Steeplechase’s recorded plat is Horseshoe Acres West Replat, and the MLS files some Steeplechase homes as Horseshoe Acres West. Those homes are in Steeplechase.',
      },
    ],
    sections: [
      {
        heading: 'Lots and houses',
        paragraphs: [
          `Horseshoe Acres has the larger lots. Its median is ${H.median} acres against Steeplechase’s ${S.median}, half of its lots measure ${H.p25} to ${H.p75} acres against ${S.p25} to ${S.p75}, and its largest is ${H.max} acres against ${S.max}. Steeplechase’s lots are the more uniform of the two. The communities differ in size too: Steeplechase has ${S.lots} lots and Horseshoe Acres ${H.lots}.`,
          `Horseshoe Acres is the older of the two. Its first recorded home was built in ${H.from}, ${yearsPhrase(S.from - H.from)} before Steeplechase’s first in ${S.from}, and the newest recorded homes in both date from ${S.to === H.to ? S.to : `${H.to} and ${S.to}`}. An older house on an acre or more raises the same choice in each, between renovating and replacing, and both choices come back to the recorded rules, the City’s zoning and the septic system.`,
          `Little land is left in either. County records show ${S.vacant} Steeplechase lots and ${H.vacant} in Horseshoe Acres with no recorded home, so a lot to build on is the exception in both.`,
        ],
      },
      {
        heading: 'The gate, the roads and the two associations',
        paragraphs: [
          'Steeplechase is guard-gated. The City created its neighborhood improvement district in 1989 so the roads could be owned privately and gated, and the property owners association owns the guard booths and pays for security and road maintenance. The association, Steeplechase Property Owners Association, Inc., is self-managed by the City’s list.',
          'Horseshoe Acres’ association of record is Horseshoe Acres Club, Inc., also self-managed by the City’s list, which owns the common areas on Kelso Drive and Travelers Way. Despite the word club, there is no golf course inside the community. For a Horseshoe Acres home, ask who owns and maintains the streets, how the entrances work, and for the recorded deed restrictions, which can matter as much as the zoning.',
          'The costs follow from that. In Steeplechase, the guards and the private roads sit on the association’s budget; in Horseshoe Acres, ask what the club charges, what that covers and whether any special assessment is planned. We print no fee figures; ask us and we will request them.',
        ],
      },
      {
        heading: 'Horses: the same answer in both',
        paragraphs: [
          'Despite the Horseshoe name, every lot in both communities is zoned RE (Residential Estate) on the City’s map. In the City Code’s use table (Sec. 78-159, Table 21), a private stable is not a listed use in the RE district; it is permitted in AR and AE, note 75(b), and a use that is neither listed for a district nor recognized as a similar use may not be established there (Sec. 78-159(d)). On the county roll, none of the Horseshoe Acres parcels is classed as agricultural or equestrian.',
          'Where a house in either comes with a barn, paddock or stalls, check its status with the City before relying on it, and read the recorded covenants or restrictions. For a private stable, look at Rustic Lakes, further west, where the City’s zoning is AR and AE.',
        ],
        links: [{ label: 'Rustic Lakes', href: '/communities/rustic-lakes', note: 'Acreage near Northlake Boulevard where a private stable is a listed use' }],
      },
      {
        heading: 'Water and septic',
        paragraphs: [
          `Both are in Seacoast Utility Authority’s service area. Seacoast’s November 2024 service-line inventory covers all ${H.homes} Horseshoe Acres homes and 312 of the ${S.homes} in Steeplechase; the two without are recent builds, from 2021 and 2024, newer than the inventory.`,
          'Septic is the question in both. Health Department records list septic permits for 88 homes in Steeplechase and 74 in Horseshoe Acres, plus, in Horseshoe Acres, two permits from 2015 for abandoning a septic system. For the remaining homes in each, the Health Department’s inventory holds an estimate rather than a record. Before you buy, ask for the septic permit and service history, and have the system inspected.',
        ],
      },
      {
        heading: 'Location, and the names on the records',
        paragraphs: [
          `The two share a boundary. Northlake Boulevard runs along Horseshoe Acres’ north edge; Steeplechase is framed by Northlake Boulevard, Bee Line Highway and North Haverhill Road. By free-flow estimate, Horseshoe Acres is about ${H.miles} miles and ${H.minutes} minutes from Palm Beach Gardens City Hall, and Steeplechase about ${S.miles} miles and ${S.minutes} minutes.`,
          'The names are a trap. Steeplechase is recorded as one plat, Horseshoe Acres West Replat, Plat Book 41, Page 193, and the MLS files some Steeplechase listings under Horseshoe Acres West: those homes are in Steeplechase, not Horseshoe Acres. Horseshoe Acres is an unrecorded subdivision, apart from its Shenandoah Addition, whose corrective plat sits at Plat Book 56, Page 115. The listings on each community’s page are kept to its own outline, so each shows only its own homes.',
        ],
      },
      {
        heading: 'Read each community’s guide',
        paragraphs: [
          'Each guide carries the full record for its community: the plat, the association, the map, the homes and land for sale now, and recent sales. The estates hub sets both beside the other estate communities in our guides.',
        ],
        links: [link('steeplechase'), link('horseshoe-acres'), HUB_LINK, { label: 'Steeplechase vs Bay Hill Estates', href: comparisonPath('steeplechase-vs-bay-hill-estates') }, { label: 'Estates without mandatory golf membership', href: comparisonPath(NO_GOLF_SLUG) }],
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
    intro: `The two share part of a name and a boundary, and the MLS files their listings under the same names, so they are easy to confuse. The City and the County treat The Preserve as the second phase of the planned unit development Bay Hill Estates began, but each has its own records: four Stonewal Estates plats against one plat of its own, a property owners association against a homeowners association, and lots with a median of ${B.median} acre against ${P.median}. This page compares them record by record, so you can tell which one a listing is in and what that means for the house.`,
    takeaways: [
      {
        title: 'About twice the lot in Bay Hill',
        text: `Bay Hill Estates’ median lot is ${B.median} acre and The Preserve’s ${P.median}. Half the Bay Hill lots measure ${B.p25} to ${B.p75} acres, half the Preserve lots ${P.p25} to ${P.p75}.`,
      },
      {
        title: 'Newer houses in The Preserve',
        text: `Every Preserve home was built from ${P.from} to ${P.to}. Bay Hill Estates’ homes run from ${B.from} to ${B.to}, and ${B.vacant} of its lots have no recorded home, against none in The Preserve.`,
      },
      {
        title: 'A course through one, a parcel in the other',
        text: `A golf course runs through Bay Hill Estates and is being rebuilt; ${BAY_HILL_GOLF_LOTS} of its lots touch the golf land. Inside The Preserve’s plat, the county shows a golf parcel of about 12 acres owned by a separate party, not the association, and it borders none of The Preserve’s lots.`,
      },
      {
        title: 'Check the address, not the listing name',
        text: 'A listing named Bay Hill Estates can be in either community. The plat line decides, and the gate, the association and the documents follow from it.',
      },
    ],
    sections: [
      {
        heading: 'Two plats, two associations',
        paragraphs: [
          'Bay Hill Estates’ four recorded plats carry the name Stonewal Estates, with a single L. The Preserve has a single recorded plat of its own (Plat Book 110, Page 16). It is filed as Bayhill Estates PUD, yet none of the original Bay Hill Estates lots is on it: every lot on it is a Preserve lot, though a separately owned golf parcel also lies inside it. No parcel in the county’s records belongs to both.',
          'Each has its own association. Bay Hill Estates Property Owners Association, Inc. holds Bay Hill’s gate tract and common areas, and under its 2002 articles every record owner of a lot subject to the declaration is a member; The Preserve at Bay Hill Estates Homeowners Association, Inc. took title to The Preserve’s common areas on November 25, 2013. The City’s list shows both as professionally managed. Ask a Preserve seller whether owners there also belong to, or pay into, any other association, and read the documents of the one that governs the lot you are considering.',
        ],
      },
      {
        heading: 'Lots, houses and building',
        paragraphs: [
          `The Preserve’s ${P.lots} lots have a median of ${P.median} acre, with half between ${P.p25} and ${P.p75} and the largest at ${P.max} acres. Bay Hill Estates’ ${B.lots} lots have a median of ${B.median} acre, with half between ${B.p25} and ${B.p75} and the largest at ${B.max} acres. On a typical lot, Bay Hill has about twice the ground.`,
          `The ages differ too. Every Preserve home was built between ${P.from} and ${P.to}, so the houses are close in age. Bay Hill’s homes span ${B.from} to ${B.to}, so the choice there runs from an older house to renovate to a newer one.`,
          `Only Bay Hill Estates has land to build on. Every Preserve lot has a recorded home. Bay Hill has ${B.vacant} lots with no recorded home, ${BAY_HILL_NEW_SECTION_VACANT} of them in its newest section, held by one developer and its principals since 2023, where the City approved a revised site plan in 2025 for 34 home sites; ask what will be built there and when.`,
        ],
      },
      {
        heading: 'The golf course, and the golf parcel',
        paragraphs: [
          `A golf course runs through Bay Hill Estates: county parcel lines put ${BAY_HILL_GOLF_LOTS} of its ${B.lots} lots against the golf land. It is being rebuilt as Triple Stick Golf Club, a private club run by PGA National Members Club; the operator’s page, read on December 15, 2026, gave the course’s opening as late fall 2026 and the clubhouse as anticipated in 2028. Its page is silent on homeowners, so take one question to the club and to the association alike: whether owning a home brings any right, priority or obligation to join.`,
          'No course runs through The Preserve. In the county’s records, one golf-course parcel of about 12 acres lies inside its plat, owned by a separate party rather than the association, and it borders none of The Preserve’s lots. Ask what that parcel is for, and whether a home there carries any golf membership right or obligation.',
          'So for most Bay Hill lots the course, and for now its rebuild, runs beside the lot: check on a current survey where the lot meets the golf land, and ask how the holes and paths will run beside it. In The Preserve, look at what lies behind the lot: water, the wetland tract or another house.',
        ],
      },
      {
        heading: 'Gate and amenities',
        paragraphs: [
          'Bay Hill Estates’ gate is a guard gate at 9100 Bay Hill Drive, staffed 24 hours a day, according to the City’s association list (April 2026 entry). For The Preserve, ask how its entrances work: is there a gate, who staffs it, and how are guests and deliveries let in?',
          'The Preserve’s association holds a common area of 169 acres, plus a 7-acre piece; the county’s 2026 aerial photography shows it as wetland with tree islands, and shows tennis courts by the lake near the homes. Ask either association what it owns and maintains, who may use it, and what its assessment covers. We print no fee figures; ask us and we will request them.',
        ],
      },
      {
        heading: 'Zoning and horses',
        paragraphs: [
          'The City’s zoning map shows every Bay Hill Estates lot and 192 of the 194 Preserve lots as RL-3, Residential Low Density. Each sits under a planned unit development: City Resolution 46, 2025 recites the overlay for Bay Hill Estates, and The Preserve’s recorded plat is itself a PUD. In a PUD, the City’s approval governs the uses allowed, so whether horses or other animals may be kept is a question for the City in both, and for the association’s documents.',
          'For a private stable, look at Rustic Lakes, which borders both and where the City’s zoning is AR and AE.',
        ],
        links: [{ label: 'Rustic Lakes', href: '/communities/rustic-lakes', note: 'Acreage beside both where a private stable is a listed use' }],
      },
      {
        heading: 'Water, sewer and location',
        paragraphs: [
          `Both are in Palm Beach County Water Utilities’ service area, and the Health Department’s inventory lists every home in each on public water, from the utility’s own records: all ${B.homes} in Bay Hill Estates, from records dated 2014 and 2017, and all ${P.homes} in The Preserve.`,
          'Sewer is a question in both. As of the City’s 2017 review, its engineer’s map labelled the Bay Hill Estates area water and fire flow only, with septic, and the Health Department’s inventory holds septic permits for 65 Bay Hill homes. For a Preserve home, ask whether it is on county sewer or septic, and for the account or permit that shows it.',
          `Both lie inside the City of Palm Beach Gardens and carry West Palm Beach mailing addresses, ZIP 33412. Bay Hill Estates meets Northlake Boulevard at its north end; Orange Boulevard is The Preserve’s nearest major road. By free-flow estimate, Palm Beach Gardens City Hall is about ${B.miles} miles and ${B.minutes} minutes from Bay Hill Estates and ${P.miles} miles and ${P.minutes} minutes from The Preserve.`,
        ],
      },
      {
        heading: 'Telling them apart in a listing',
        paragraphs: [
          'The MLS files homes in both communities under the Bay Hill Estates name, and some under the printed plat name Bayhill Estates, so a listing’s name does not settle which community it is in. The address does: check it against the plat lines on each community’s map, or ask us. The listings on each community’s page are kept to its own plat line, so neither page shows the other’s homes.',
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
    title: 'Estates Without Mandatory Golf Membership',
    h1: 'Palm Beach County Estates Without Mandatory Golf Membership',
    meta: {
      title: 'Palm Beach County Estates Without Mandatory Golf Membership',
      description:
        'Large-lot Palm Beach Gardens communities with no golf course inside: Steeplechase, Horseshoe Acres and Rustic Lakes compared, and where golf is a question.',
    },
    intro: `On our estates and acreage hub, ${NO_GOLF_MEMBERS.length} communities have no golf course inside the community, by the county’s land-use records: ${list(NO_GOLF_MEMBERS.map((s) => fx(s).name))}. Beyond that they have little in common, from lots of about an acre to lots of about five, and from a guard gate to land where a private stable is permitted. Here is how they compare, and which estate communities beside them are a golf question instead.`,
    takeaways: [
      {
        title: 'How a community makes this list',
        text: 'By the record alone: no golf course inside the community on the county’s land-use records, or a course whose membership a published source makes optional. All three here qualify on the first.',
      },
      {
        title: 'Three kinds of land',
        text: `Steeplechase is guard-gated on a median lot of ${S.median} acres; Horseshoe Acres has a median of ${H.median} acres and homes from ${H.from}; Rustic Lakes has lots of about five acres in districts where a private stable is permitted.`,
      },
      {
        title: 'Golf as a question, next door',
        text: 'A golf course is being rebuilt through Bay Hill Estates, and a golf parcel lies inside The Preserve’s plat. Neither is on this list: in both, whether a home carries any golf membership right or obligation is a question to ask.',
      },
      {
        title: 'Still read the documents',
        text: 'The record shows there is no golf course inside; it does not settle every obligation. Read the association’s recorded documents and ask whether any club membership or charge comes with the lot.',
      },
    ],
    sections: [
      {
        heading: 'What “without mandatory golf membership” means here',
        paragraphs: [
          'A community is on this list only when a record shows there is no golf course inside it, or makes a course’s membership optional. For the three here, the record is the county’s: the Property Appraiser’s land-use records show no golf, recreation or club parcel inside the community’s outline. Steeplechase’s parcels are houses, empty lots, common land, district land and a single commercial parcel; Horseshoe Acres’ are houses, empty lots, common land and district land; in Rustic Lakes, every parcel is a lot.',
          'A community whose course has a published optional membership would qualify too; none of the estate communities in this first group has one. A community where membership is required, or where a course lies inside but the terms for homeowners are not published, stays off the list: for those, membership is a question to settle before an offer.',
          'With no golf course inside the community, there is no course to front, and no rebuild to wait on. The association’s recorded documents still govern the lot, so ask whether any club membership, social membership or other charge comes with it.',
        ],
      },
      {
        heading: 'Steeplechase: a guard gate, on about an acre',
        paragraphs: [
          `Steeplechase has ${S.lots} lots with a median of ${S.median} acres and homes recorded from ${S.from} to ${S.to}. Its guard-gated entrances sit on roads that a City-created improvement district owns so the association can gate them, and the association pays for the guards and the road upkeep, so ask for its budget. The City zones the lots RE, where a private stable is not a listed use. Seacoast supplies the water, and septic is checked house by house.`,
        ],
        links: [link('steeplechase')],
      },
      {
        heading: 'Horseshoe Acres: larger lots, the oldest homes',
        paragraphs: [
          `Horseshoe Acres has ${H.lots} lots with a median of ${H.median} acres, and its first recorded home, from ${H.from}, is the oldest of the three. The association of record, Horseshoe Acres Club, Inc., holds the common areas; despite the word club, there is no golf course inside the community. The zoning is RE, as in Steeplechase next door, and Seacoast supplies the water. Ask how the entrances work and who maintains the streets.`,
        ],
        links: [link('horseshoe-acres'), { label: 'Steeplechase vs Horseshoe Acres', href: comparisonPath('steeplechase-vs-horseshoe-acres') }],
      },
      {
        heading: 'Rustic Lakes: about five acres, and room for a stable',
        paragraphs: [
          `Rustic Lakes has about ${R.lots} lots with a median of about ${R.median} acres, homes recorded from ${R.from} to ${R.to}, and no recorded plat, so its outline is drawn from county parcel records. The City zones the lots AR and AE; under note 75(b), a private stable is permitted in both districts as an accessory to a single-family home, up to 12 stalls. Some homes are on private wells and some on county water; the City’s 2017 review recorded the area on septic. Ask for the well, utility and septic records for the address.`,
        ],
        links: [link('rustic-lakes')],
      },
      {
        heading: 'Beside them, golf is a question instead',
        paragraphs: [
          'Bay Hill Estates, next to Rustic Lakes, is not on this list: a golf course is being rebuilt through it, and whether homeowners must, may or may not join is a question to put to the club and the association before you buy.',
          'The Preserve at Bay Hill Estates is not on it either: the county records a golf-course parcel inside its plat, held by a separate owner, so ask whether a home there carries any membership right or obligation.',
        ],
        links: [link('bay-hill-estates'), link('preserve-at-bay-hill-estates')],
      },
      {
        heading: 'Club communities, where membership is required',
        paragraphs: [
          ...(bears ? [`Elsewhere on our hub, ${bears.name} in ${bears.jurisdiction.value} requires membership, so it is not on this list either.`] : []),
          'For club communities, where membership is the point, our country club hub sets out who has to join at each and what to ask before an offer.',
        ],
        links: [{ label: 'Palm Beach County country club communities', href: CLUBS_HUB_PATH }],
      },
      {
        heading: 'Choosing among the three',
        paragraphs: [
          'Choose by what the land has to do. For a guard gate on record, Steeplechase; in the other two, ask how the entrances work. For the most room in an acre-lot neighborhood, Horseshoe Acres has the larger lots of the two RE communities. For horses, Rustic Lakes is the only one of the three whose zoning lists a private stable. For utilities, Steeplechase and Horseshoe Acres take Seacoast water, while Rustic Lakes mixes wells and county water, so a well test belongs in the inspection there.',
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
