// Quick-fact rows for the estates & acreage flagship pages, formatted from the fact
// table. A page's `quickFacts` is this list (plus, at most, its jurisdiction row),
// so the page, the hub table and the comparisons cannot state a fact differently.
//
// Only `renderable` facts become rows: a fact with an unknown source or a bad date
// is left off, never shown as "unknown". Wording rules carried from earlier rulings:
//  * golf `requirement: 'none'` means no course inside the outline. It says so, and
//    never "no membership required".
//  * equestrian is the City's use table, in one plain phrase shared with the hub and
//    comparison tables: "allowed with conditions" or "not among the uses its zoning
//    lists", never "horses are banned" (final wave M-5).
//  * a fact dated before DATE_IN_COPY_BEFORE carries its year in the row.
//  * an `approximate` lot set (Rustic Lakes) reads "About".
//  * a gate with one recorded entrance (Bay Hill Estates) is singular and names it;
//    "entrances" only where no single gate is recorded (Task C3, H19).
//  * 'mixed' water is what Health Department records show, not service-area
//    availability (Task C3, H18).

import { getEstate, renderable, type EstateCommunity, type EstateFacts } from './facts.ts'
import { SOURCES, type SourceId } from './sources.ts'

export interface QuickFact {
  label: string
  value: string
}

/** Facts dated before this print their year ("Septic (as of 2017)"). */
export const DATE_IN_COPY_BEFORE = '2020-01-01'

/** Fact keys in the order the rows appear. */
const ORDER: (keyof EstateFacts)[] = [
  'lots',
  'yearBuilt',
  'gate',
  'association',
  'golf',
  'equestrian',
  'customBuild',
  'water',
  'sewer',
  'amenities',
  'access',
  'cityHallDrive',
]

function community(c: string | EstateCommunity): EstateCommunity {
  if (typeof c !== 'string') return c
  const found = getEstate(c)
  if (!found) throw new Error(`estates quick facts: no community ${c}`)
  return found
}

const acres = (n: number) => n.toFixed(2)
/** "1.00 acre", "1.07 acres": the unit agrees with the printed figure. The hub table uses it too. */
export const acreage = (n: number) => `${acres(n)} ${acres(n) === '1.00' ? 'acre' : 'acres'}`
const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`
/** " (as of 2017)" for a fact dated before DATE_IN_COPY_BEFORE, else ''. The hub table uses it too. */
export const dated = (asOf: string) => (asOf < DATE_IN_COPY_BEFORE ? ` (as of ${asOf.slice(0, 4)})` : '')

/**
 * The rows one fact produces (the lot record gives two). Exported so the hub
 * table states a fact in the page's own words (src/lib/estates/table.ts).
 */
export function estateFactRows(c: EstateCommunity, key: keyof EstateFacts): QuickFact[] {
  return rows(c, key)
}

function rows(c: EstateCommunity, key: keyof EstateFacts): QuickFact[] {
  switch (key) {
    case 'lots': {
      const f = renderable(c, 'lots')
      if (!f) return []
      const v = f.value
      const about = v.approximate ? 'About ' : ''
      // `vacant` is the build's: a lot with no recorded year built (ruling R30).
      const counted = v.uncounted ? plural(v.homes, 'single-family home', 'single-family homes') + ` (${v.uncounted} not counted)` : plural(v.homes, 'home', 'homes')
      const homes = `${counted}${v.vacant ? ` and ${plural(v.vacant, 'lot', 'lots')} with no recorded home` : ''}`
      const span = v.minAcres !== undefined ? `${acres(v.minAcres)} to ${acres(v.maxAcres)} overall` : `up to ${acres(v.maxAcres)}`
      return [
        { label: 'Homes', value: `${about}${homes}` },
        {
          label: 'Lot sizes',
          value: `${about}${acreage(v.medianAcres)} at the median; half of all lots ${acres(v.typicalAcres[0])} to ${acres(v.typicalAcres[1])}; ${span}`,
        },
      ]
    }
    case 'yearBuilt': {
      const f = renderable(c, 'yearBuilt')
      return f ? [{ label: 'Homes built', value: `${f.value.min} to ${f.value.max}` }] : []
    }
    case 'gate': {
      const f = renderable(c, 'gate')
      if (!f) return []
      const at = f.entrance
      const value = {
        guard: at ? `Guard-gated entrance (${at})` : 'Guard-gated entrances',
        gate: at ? `Gated entrance (${at})` : 'Gated entrances',
        none: 'No gate',
      }[f.value]
      return [{ label: 'Gate', value: `${value}${dated(f.asOf)}` }]
    }
    case 'association': {
      const f = renderable(c, 'association')
      if (!f || !f.value.legalName) return []
      const type = f.value.type && f.value.type !== 'none' ? ` (${f.value.type} membership)` : ''
      return [{ label: 'Association', value: `${f.value.legalName}${type}${dated(f.asOf)}` }]
    }
    case 'golf': {
      const f = renderable(c, 'golf')
      if (!f) return []
      const g = f.value
      if (g.requirement === 'none') return [{ label: 'Golf', value: 'No golf course inside the community' }]
      const course = g.course ? `${g.course}${g.operator ? `, run by ${g.operator}` : ''}` : 'A golf course inside the community'
      const status = g.status === 'under-construction' ? ' (under construction)' : g.status === 'planned' ? ' (planned)' : ''
      const terms = g.requirement === 'required' ? '; membership required' : g.requirement === 'optional' ? '; membership optional' : ''
      return [{ label: 'Golf', value: `${course}${status}${terms}` }]
    }
    case 'equestrian': {
      const f = renderable(c, 'equestrian')
      if (!f) return []
      const value = {
        allowed: 'A private stable is allowed with conditions',
        restricted: 'Horses allowed with restrictions; ask for the rules',
        'not-allowed': 'A private stable is not among the uses its zoning lists',
      }[f.value]
      return [{ label: 'Horses', value }]
    }
    case 'customBuild': {
      const f = renderable(c, 'customBuild')
      return f?.value ? [{ label: 'Building', value: 'Custom homes' }] : []
    }
    case 'water': {
      const f = renderable(c, 'water')
      const utility = renderable(c, 'waterUtility')?.value
      if (!f) return utility ? [{ label: 'Water', value: `In the ${utility} service area` }] : []
      const value = {
        public: `Public water${utility ? ` from ${utility}` : ''}`,
        well: 'Private wells',
        mixed: `Private wells at some homes and public water at others, by Health Department records${utility ? `; in the ${utility} service area` : ''}`,
      }[f.value]
      return [{ label: 'Water', value: `${value}${dated(f.asOf)}` }]
    }
    case 'sewer': {
      const f = renderable(c, 'sewer')
      if (!f) return []
      const value = { public: 'Public sewer', septic: 'Septic', mixed: 'Septic and public sewer' }[f.value]
      return [{ label: 'Sewer', value: `${value}${dated(f.asOf)}` }]
    }
    case 'amenities': {
      const f = renderable(c, 'amenities')
      return f && f.value.length ? [{ label: 'Amenities', value: `${f.value.join(', ')}${dated(f.asOf)}` }] : []
    }
    case 'access': {
      const f = renderable(c, 'access')
      return f ? [{ label: 'Roads', value: f.value }] : []
    }
    case 'cityHallDrive': {
      const f = renderable(c, 'cityHallDrive')
      return f ? [{ label: 'To City Hall', value: `About ${f.value.miles.toFixed(1)} miles, ${f.value.minutes} minutes without traffic` }] : []
    }
    default:
      return []
  }
}

/** The page's quick facts, from renderable facts only, in a fixed order. */
export function estateQuickFacts(c: string | EstateCommunity): QuickFact[] {
  const row = community(c)
  return ORDER.flatMap((k) => rows(row, k))
}

/** The jurisdiction row: the municipality, with the mailing city where the research records one. */
export function estateJurisdictionRow(c: string | EstateCommunity): QuickFact {
  const row = community(c)
  const mailing = row.mailingCity && row.mailingCity !== row.jurisdiction.value
    ? ` (${row.mailingCity} mailing address${row.zip ? `, ZIP ${row.zip}` : ''})`
    : ''
  return { label: 'Municipality', value: `City of ${row.jurisdiction.value}${mailing}` }
}

/** The facts each row is built from, where that is more than its own key. */
const READS: Partial<Record<keyof EstateFacts, (keyof EstateFacts)[]>> = { water: ['water', 'waterUtility'] }

/**
 * The sources behind the quick facts and the jurisdiction row, each once, in row
 * order. A page's `sources` list must include every one of them. Ids come from
 * the same `renderable` lookups that build the rows, so a fact that is absent or
 * not renderable is never cited (the Water row can stand on the utility alone).
 */
export function estateFactSources(c: string | EstateCommunity): { label: string; url: string }[] {
  const row = community(c)
  const ids: SourceId[] = []
  for (const k of ORDER) {
    if (rows(row, k).length === 0) continue
    for (const read of READS[k] ?? [k]) {
      const fact = renderable(row, read)
      if (fact) ids.push(fact.source)
    }
  }
  ids.push(row.jurisdiction.source)
  return [...new Set(ids)].map((id) => SOURCES[id])
}
