// The estates hub's comparison table, built on the server from the fact table.
//
// Every cell reads a fact through renderable(): a fact that is absent, has an
// unknown source or a bad date shows "Ask us" (a link to the hub's question
// form), never a blank, "unknown" or "unconfirmed". Where a page states the same
// fact, the cell uses the page's own words (quickFacts.ts), so the page and the
// hub cannot disagree; facts dated before 2020 carry their year (dated()).
//
// The client table never imports this file: facts.ts pulls in the country club
// table. hubRows() hands it plain, serialisable rows (cells, filter keys and the
// listing scopes), and filters.ts does the matching on both sides.
//
// No sale counts, medians or prices anywhere: the sold column is a link.

import {
  inScope,
  insideLine,
  isEligibleFor,
  isStrictActive,
  type AbacoaScope,
  type ProviderListing,
} from '../abacoaScopes.ts'
import { ESTATES, renderable, type EstateCommunity, type EstateFacts } from './facts.ts'
import { availableToggles, matches, NO_MATCH, TOGGLES, type FilterKeys, type Filters } from './filters.ts'
import { sortRows, type SortDir, type SortKey, type SortValues } from './sort.ts'
import type { Lifestyle } from './hub.ts'
import { acreage, dated, estateFactRows } from './quickFacts.ts'
import { ESTATE_SCOPES, type EstateScopeSlug } from './scopes.ts'
import { SOURCES, type SourceId } from './sources.ts'

export { availableToggles, matches, NO_MATCH, sortRows, TOGGLES, type FilterKeys, type Filters, type SortDir, type SortKey, type SortValues }

export type ColumnKey = 'gate' | 'association' | 'golf' | 'equestrian' | 'customBuild' | 'lots' | 'water' | 'amenities' | 'listings' | 'sold'

/** Column order and headings. */
export const COLUMNS: { key: ColumnKey; label: string }[] = [
  { key: 'gate', label: 'Gate' },
  { key: 'association', label: 'Association' },
  { key: 'golf', label: 'Golf' },
  { key: 'equestrian', label: 'Horses' },
  { key: 'customBuild', label: 'Vacant lots' },
  { key: 'lots', label: 'Homes and lot sizes' },
  { key: 'water', label: 'Water' },
  { key: 'amenities', label: 'Amenities' },
  { key: 'listings', label: 'For sale now' },
  { key: 'sold', label: 'Recent sales' },
]

export interface Cell {
  text: string
  /** True where the fact may not render: the table shows an "Ask us" link instead. */
  askUs: boolean
  /** In-site links (listings and sold columns). */
  links?: { label: string; href: string }[]
  /** The fact's source id, for every fact cell that renders. */
  source?: SourceId
  /** Further sources the text draws on (the water utility). */
  also?: SourceId[]
}

const ASK: Cell = { text: 'Ask us', askUs: true }

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const monthYear = (iso: string) => `${MONTHS[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`
const acres = (n: number) => n.toFixed(2)

/**
 * Section anchors on a club row's own page, where they differ from a guide's.
 * The Bear's Club page has no land section, and its sales sit under #market.
 */
const CLUB_ANCHORS: Record<string, { sold: string }> = {
  'bears-club': { sold: 'market' },
}

/** The page's own words for a fact (its first quick-fact row), with that fact's source. */
function pageWords(c: EstateCommunity, key: keyof EstateFacts): Cell {
  const f = renderable(c, key)
  const row = estateFactRows(c, key)[0]
  if (!f || !row) return ASK
  return { text: row.value, askUs: false, source: f.source }
}

/**
 * A flagship gets a land link unless the county records every lot with a home
 * (The Preserve): then a land link would suggest land the records do not show (Task C3, H20).
 */
const offersLand = (c: EstateCommunity) => c.kind === 'flagship' && renderable(c, 'lots')?.value.vacant !== 0

export function cell(c: EstateCommunity, column: ColumnKey): Cell {
  switch (column) {
    case 'gate':
    case 'association':
    case 'amenities':
      return pageWords(c, column)

    case 'golf': {
      const f = renderable(c, 'golf')
      if (!f) return ASK
      const g = f.value
      // A course that is not open: say what it is and when that was checked, never "open".
      if (g.status === 'under-construction' || g.status === 'planned') {
        const course = `${g.course ?? 'A golf course inside the community'}${g.operator ? `, run by ${g.operator}` : ''}`
        const state = g.status === 'under-construction' ? 'under construction' : 'planned'
        const terms = g.requirement === 'required' ? '; membership required' : g.requirement === 'optional' ? '; membership optional' : ''
        return { text: `${course}, ${state} as of ${monthYear(f.asOf)}${terms}`, askUs: false, source: f.source }
      }
      const row = estateFactRows(c, 'golf')[0]
      return row ? { text: `${row.value}${dated(f.asOf)}`, askUs: false, source: f.source } : ASK
    }

    case 'equestrian': {
      const f = renderable(c, 'equestrian')
      if (!f) return ASK
      // Note 75(b)'s conditions travel with the permission; the RE wording is plain (Task C3, H14, H23).
      const text = {
        allowed: 'Private stable permitted under conditions (City Code)',
        restricted: 'Horses allowed with restrictions; ask for the rules',
        'not-allowed': 'City zoning does not allow a private stable',
      }[f.value]
      return { text: `${text}${dated(f.asOf)}`, askUs: false, source: f.source }
    }

    case 'customBuild': {
      // Headed "Vacant lots": always the county count of lots with no recorded home
      // (rulings R19, R30). A customBuild fact never stands in for it, so the heading
      // and the cell cannot disagree. The wording is the build's own: the roll's
      // VACANT land-use code can count fewer.
      const lots = renderable(c, 'lots')
      const n = lots?.value.vacant
      if (!lots || n === undefined) return ASK
      const about = lots.value.approximate ? 'About ' : ''
      const note = n > 0 && lots.value.vacantNote ? `; ${lots.value.vacantNote}` : ''
      const text = n === 0 ? 'Every lot has a recorded home' : `${about}${n} ${n === 1 ? 'lot' : 'lots'} with no recorded home${note}`
      return { text: `${text}${dated(lots.asOf)}`, askUs: false, source: lots.source }
    }

    case 'lots': {
      const f = renderable(c, 'lots')
      if (!f) return ASK
      const v = f.value
      const about = v.approximate ? 'About ' : ''
      // A partial count reads as partial: homes that are not lots are named (Task C3, H16).
      const homes = v.uncounted
        ? `${v.homes} single-family ${v.homes === 1 ? 'home' : 'homes'} (${v.uncounted} not counted)`
        : `${v.homes} ${v.homes === 1 ? 'home' : 'homes'}`
      return {
        text: `${about}${homes}; median lot ${acreage(v.medianAcres)}; half of all lots ${acres(v.typicalAcres[0])} to ${acres(v.typicalAcres[1])} acres${dated(f.asOf)}`,
        askUs: false,
        source: f.source,
      }
    }

    case 'water': {
      const out = pageWords(c, 'water')
      const utility = renderable(c, 'waterUtility')
      if (out.askUs) {
        // The page's Water row can stand on the utility alone ("In the … service area").
        const row = estateFactRows(c, 'water')[0]
        return utility && row ? { text: row.value, askUs: false, source: utility.source } : ASK
      }
      return utility && out.text.includes(utility.value) ? { ...out, also: [utility.source] } : out
    }

    case 'listings': {
      const links = [{ label: 'Homes for sale', href: `${c.href}#listings` }]
      const land = offersLand(c)
      if (land) links.push({ label: 'Land for sale', href: `${c.href}#land` })
      return { text: land ? 'Homes and land for sale' : 'Homes for sale', askUs: false, links }
    }

    case 'sold': {
      const anchor = CLUB_ANCHORS[c.slug]?.sold ?? 'sold'
      return { text: 'Recently sold homes', askUs: false, links: [{ label: 'Recently sold homes', href: `${c.href}#${anchor}` }] }
    }
  }
}

/** The row's filter keys, from renderable facts only. An absent key matches neither side of a filter. */
export function filterKeys(c: EstateCommunity): FilterKeys {
  const gate = renderable(c, 'gate')?.value
  const associationFact = renderable(c, 'association')
  const association = associationFact?.value.type
  const golfFact = renderable(c, 'golf')
  const golf = golfFact?.value.requirement
  const equestrian = renderable(c, 'equestrian')?.value
  const water = renderable(c, 'water')?.value
  return {
    lifestyles: c.lifestyles.map((l) => l.key),
    ...(gate && { gated: gate !== 'none' }),
    ...(associationFact && { hasAssociation: true }),
    ...(association && { association }),
    // 'none' is no course inside the community: no golf membership to require.
    // A course with no published terms (Bay Hill Estates) is neither.
    ...(golf && { golfRequired: golf === 'required' }),
    // Any golf fact says whether a course lies inside: every requirement but 'none'
    // (Bay Hill's course with no published terms included). No golf fact, no key.
    ...(golfFact && { onSiteCourse: golfFact.value.requirement !== 'none' }),
    ...(equestrian && { equestrian: equestrian !== 'not-allowed' }),
    // Wells and public water together (Rustic Lakes) are neither "public water" nor "wells".
    ...(water && water !== 'mixed' && { publicWater: water === 'public' }),
  }
}

/** The rows matching every filter set (AND). */
export function filterRows(rows: EstateCommunity[], f: Filters): EstateCommunity[] {
  return rows.filter((r) => matches(filterKeys(r), f))
}

/**
 * Listings the page would show for these provider rows: under one of the
 * scope's names, inside its line (with requirePosition, a row with no position
 * fails), an eligible type for the scope, strictly Active, once per MLS number.
 * The same rule as readScopePages, which the hub's live count uses.
 */
export function countListings(rows: ProviderListing[], scope: AbacoaScope): number {
  const seen = new Set<string>()
  let n = 0
  for (const r of rows) {
    if (!inScope(r, scope) || !insideLine(r, scope) || !isEligibleFor(r, scope) || !isStrictActive(r)) continue
    const key = String(r.mlsNumber ?? r.id ?? '')
    if (key && seen.has(key)) continue
    if (key) seen.add(key)
    n++
  }
  return n
}

/** One table row as the client receives it: plain data only. */
export interface HubRow {
  slug: string
  name: string
  href: string
  kind: EstateCommunity['kind']
  /** The municipality (county boundary layer). */
  place: string
  keys: FilterKeys
  /** Sort values, from renderable facts only (absent sorts last). */
  sort: SortValues
  cells: Record<ColumnKey, Cell>
  /** Every source a rendered cell or the place line draws on, once. */
  sources: SourceId[]
  /** Flagships: the homes scope their page reads, and the land scope where the row offers land, for the live counts. */
  scopes?: { homes: AbacoaScope; land?: AbacoaScope }
}

export function hubRows(rows: EstateCommunity[] = ESTATES): HubRow[] {
  return rows.map((c) => {
    const cells = Object.fromEntries(COLUMNS.map((col) => [col.key, cell(c, col.key)])) as Record<ColumnKey, Cell>
    const ids = COLUMNS.flatMap((col) => [cells[col.key].source, ...(cells[col.key].also ?? [])]).filter((s): s is SourceId => Boolean(s))
    ids.push(c.jurisdiction.source)
    const scopes = c.kind === 'flagship' ? ESTATE_SCOPES[c.slug as EstateScopeSlug] : undefined
    const lots = renderable(c, 'lots')?.value
    return {
      slug: c.slug,
      name: c.name,
      href: c.href,
      kind: c.kind,
      place: c.jurisdiction.value,
      keys: filterKeys(c),
      sort: {
        ...(lots && { medianAcres: lots.medianAcres }),
        ...(lots?.vacant !== undefined && { vacant: lots.vacant }),
      },
      cells,
      sources: [...new Set(ids)],
      ...(scopes && { scopes: { homes: scopes.homes, ...(offersLand(c) && { land: scopes.land }) } }),
    }
  })
}

/** The rows in each lifestyle category, in the hub's order (for the category explainers). */
export function rowsIn(rows: HubRow[], key: Lifestyle): HubRow[] {
  return rows.filter((r) => r.keys.lifestyles.includes(key))
}

/** The source register: per community, each source and the columns it was used for. */
export function hubSourceGroups(rows: HubRow[]): { group: string; items: { label: string; url: string; used: string }[] }[] {
  return rows.map((r) => ({
    group: r.name,
    items: r.sources.map((id) => {
      const used = COLUMNS.filter((col) => r.cells[col.key].source === id || r.cells[col.key].also?.includes(id)).map((col) => col.label)
      if (id === ESTATES.find((c) => c.slug === r.slug)?.jurisdiction.source) used.push('Municipality')
      return { ...SOURCES[id], used: `Used for: ${used.join(', ')}` }
    }),
  }))
}
