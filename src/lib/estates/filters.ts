// The estates hub's filters: what a visitor can tick, and whether a row matches.
// Self-contained apart from hub.ts (itself self-contained), so the client table
// can load it without the fact table. The server turns each fact row into
// FilterKeys (table.ts filterKeys); the client only ever sees those keys.
//
// A key is absent where the fact is absent or not renderable, and an absent key
// matches neither side of a filter on it: a community with no gate fact is
// neither "gated" nor "not gated".

import type { Lifestyle } from './hub.ts'

export type Filters = {
  lifestyles: Lifestyle[]
  gated?: boolean
  association?: 'mandatory' | 'voluntary' | 'none'
  golfRequired?: boolean
  onSiteCourse?: boolean
  equestrian?: boolean
  publicWater?: boolean
}

/** What a row offers to the filters, read from its renderable facts. */
export interface FilterKeys {
  lifestyles: Lifestyle[]
  gated?: boolean
  /** The row has a renderable association fact, typed or not (ruling R27). */
  hasAssociation?: boolean
  association?: 'mandatory' | 'voluntary' | 'none'
  golfRequired?: boolean
  /** A golf course lies inside the community's outline: requirement other than 'none'. Absent with no golf fact. */
  onSiteCourse?: boolean
  equestrian?: boolean
  publicWater?: boolean
}

type ToggleKey = Exclude<keyof Filters, 'lifestyles'>

/** The line under a table whose filters match nothing. */
export const NO_MATCH = 'No community matches all of these.'

/**
 * Every toggle the table can offer. Toggles that share a key are alternatives:
 * picking one replaces the other. Only the toggles some row can match are shown
 * (availableToggles).
 */
export const TOGGLES: { id: string; label: string; key: ToggleKey; set: Partial<Filters> }[] = [
  { id: 'gated', label: 'Gated entrance', key: 'gated', set: { gated: true } },
  { id: 'not-gated', label: 'No gate', key: 'gated', set: { gated: false } },
  { id: 'association-mandatory', label: 'Mandatory association', key: 'association', set: { association: 'mandatory' } },
  { id: 'association-voluntary', label: 'Voluntary association', key: 'association', set: { association: 'voluntary' } },
  { id: 'association-none', label: 'No association', key: 'association', set: { association: 'none' } },
  { id: 'golf-required', label: 'Golf membership required', key: 'golfRequired', set: { golfRequired: true } },
  { id: 'no-onsite-course', label: 'No on-site golf course', key: 'onSiteCourse', set: { onSiteCourse: false } },
  // The id is the toggle's key; only the visible label changed (final wave M-5). Not a CRM tag.
  { id: 'stable', label: 'Private stable allowed (with conditions)', key: 'equestrian', set: { equestrian: true } },
  { id: 'public-water', label: 'Public water', key: 'publicWater', set: { publicWater: true } },
  { id: 'wells', label: 'Private wells', key: 'publicWater', set: { publicWater: false } },
]

const TOGGLE_KEYS: ToggleKey[] = ['gated', 'association', 'golfRequired', 'onSiteCourse', 'equestrian', 'publicWater']

/** AND across every filter set: each ticked lifestyle, and each toggle's exact value. */
export function matches(k: FilterKeys, f: Filters): boolean {
  if (!f.lifestyles.every((l) => k.lifestyles.includes(l))) return false
  for (const key of TOGGLE_KEYS) {
    const want = f[key]
    if (want === undefined) continue
    if (k[key] === undefined || k[key] !== want) return false
  }
  return true
}

/**
 * The toggles at least one row can match, in TOGGLES order. The association toggles
 * also need every row with an association fact to carry a sourced type (ruling R27):
 * with one typed row among untyped ones, "Mandatory association" would imply the
 * others are not.
 */
export function availableToggles(keys: FilterKeys[]): typeof TOGGLES {
  const associationsTyped = keys.filter((k) => k.hasAssociation).every((k) => k.association !== undefined)
  return TOGGLES.filter((t) => (t.key !== 'association' || associationsTyped) && keys.some((k) => matches(k, { lifestyles: [], ...t.set })))
}
