// Private school research dataset.
//
// One verified record per school, shared by the DYNAH /private-schools directory
// and (as a filtered copy) CondoWPB's. Facts only: name, campus, grade span,
// educational model, documented religious affiliation, and official links. No
// rankings, ratings, tuition amounts or quality words, and no copied school
// marketing text. Descriptions are composed from the facts below, so they stay
// original and change when the facts change.
//
// How records get here, and how to re-verify them: docs/private-schools-directory.md.
// Guard: scripts/private-schools.test.mjs. Links: npm run audit:private-schools.

import raw from './privateSchools.json' with { type: 'json' }

export type County = 'Palm Beach' | 'Martin'

export type SchoolModel =
  | 'independent college-prep'
  | 'faith-based'
  | 'Montessori'
  | 'Waldorf'
  | 'classical'
  | 'International Baccalaureate'
  | 'bilingual / international'
  | 'learning differences / special education'
  | 'arts-focused'
  | 'small-group / individualized'
  | 'boarding'
  | 'single-sex'
  | 'STEM-focused'
  | 'athletics-focused'

export interface Campus {
  label?: string
  street: string
  city: string
  zip?: string
}

export interface PrivateSchool {
  /** URL-safe, stable. */
  id: string
  /** As the school writes it on its own site. */
  name: string
  /** Florida DOE private school survey numbers; empty when the school is absent from the survey list. */
  doeIds: string[]
  county: County
  campuses: Campus[]
  /** Grade span as the school states it, e.g. "PK3–12". */
  gradeLabel: string
  /** PK = -1, K = 0. */
  gradeMin: number
  gradeMax: number
  models: SchoolModel[]
  /** Only when the school's own site states it. */
  affiliation: string | null
  programs: Array<{ label: string; sourceUrl: string }>
  website: string
  admissionsUrl: string | null
  tuitionUrl: string | null
  /** ISO date the record was last checked against the official site. */
  verifiedOn: string
  /** Official pages read to build the record. */
  sourceUrls: string[]
  /** Why a school outside the DOE survey list is included, or other provenance. */
  note?: string
  /**
   * Set when the school's site refuses automated reads and the facts were taken
   * from search-engine snippets of its own pages. These are the first records to
   * re-check by hand in a browser.
   */
  verifiedVia?: 'search-snippets'
}

export interface PrivateSchoolsData {
  verifiedOn: string
  schools: PrivateSchool[]
}

export const DATA = raw as PrivateSchoolsData
export const SCHOOLS: PrivateSchool[] = DATA.schools

// ── Geography ────────────────────────────────────────────────────────────────
// Areas and the city map live in ./privateSchoolAreas.ts, which carries no
// school data, so client components can use them without bundling the dataset.

import { PBC_AREA_BY_CITY, type AreaKey } from './privateSchoolAreas.ts'
export { AREAS, AREA_ORDER, PRIVATE_SCHOOLS_PATH, areaAnchor, areaForCity, type AreaKey } from './privateSchoolAreas.ts'

export function primaryCity(s: PrivateSchool): string {
  return s.campuses[0]?.city ?? ''
}

export function areaOf(s: PrivateSchool): AreaKey | undefined {
  if (s.county === 'Martin') return 'martin'
  return PBC_AREA_BY_CITY[primaryCity(s)]
}

export function knownCity(city: string): boolean {
  return city in PBC_AREA_BY_CITY
}

// ── Grades ───────────────────────────────────────────────────────────────────

export type GradeBand = 'elementary' | 'middle' | 'high'

export const GRADE_BANDS: Record<GradeBand, { label: string; min: number; max: number }> = {
  elementary: { label: 'Elementary (K–5)', min: 0, max: 5 },
  middle: { label: 'Middle (6–8)', min: 6, max: 8 },
  high: { label: 'High school (9–12)', min: 9, max: 12 },
}

export function servesBand(s: PrivateSchool, band: GradeBand): boolean {
  const b = GRADE_BANDS[band]
  return s.gradeMin <= b.max && s.gradeMax >= b.min
}

// ── Affiliation groups (for the filter only; the record keeps the school's own wording) ──

export type AffiliationGroup =
  | 'none'
  | 'Catholic'
  | 'Episcopal'
  | 'Jewish'
  | 'Lutheran'
  | 'Seventh-day Adventist'
  | 'Islamic'
  | 'Christian (other)'
  | 'Other'

export const AFFILIATION_GROUPS: AffiliationGroup[] = [
  'none', 'Catholic', 'Christian (other)', 'Episcopal', 'Jewish', 'Lutheran', 'Seventh-day Adventist', 'Islamic', 'Other',
]

export function affiliationGroup(s: Pick<PrivateSchool, 'affiliation'>): AffiliationGroup {
  const a = s.affiliation
  if (!a) return 'none'
  if (/catholic/i.test(a)) return 'Catholic'
  if (/episcopal|anglican/i.test(a)) return 'Episcopal'
  if (/jewish|judaism|torah|yeshiva|rabbinical|chabad|hebrew/i.test(a)) return 'Jewish'
  if (/lutheran/i.test(a)) return 'Lutheran'
  if (/adventist/i.test(a)) return 'Seventh-day Adventist'
  if (/islam|muslim/i.test(a)) return 'Islamic'
  if (/christ|baptist|church|ministry|covenant|methodist|presbyterian|pentecostal|evangelical|non-?denominational/i.test(a)) return 'Christian (other)'
  return 'Other'
}

// ── Addresses ──────────────────────────────────────────────────────────────────

const KEEP_UPPER = /^(N|S|E|W|NE|NW|SE|SW|US|SR|CR|PGA|FL|II|III|IV)$/i

/** DOE addresses come in capitals ("2481 NW 2ND AVE."); print them the way an envelope would. Mixed-case input is left alone. */
export function formatStreet(street: string): string {
  if (/[a-z]/.test(street)) return street
  return street
    .split(' ')
    .map((w) => {
      if (KEEP_UPPER.test(w.replace(/[.,#]/g, ''))) return w.toUpperCase()
      if (/^\d+(ST|ND|RD|TH)\.?$/i.test(w)) return w.toLowerCase()
      return w.toLowerCase().replace(/(^|[-'/])([a-z])/g, (_, p: string, c: string) => p + c.toUpperCase())
    })
    .join(' ')
}

// ── Description ──────────────────────────────────────────────────────────────

const an = (w: string) => (/^[aeiou]/i.test(w) ? 'an' : 'a')
const cap = (t: string) => t[0].toUpperCase() + t.slice(1)
const listOf = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`)
// Qualifiers that read as an adjective before the faith ("an Orthodox Jewish school").
const PREFIX_QUALIFIER = /^(orthodox|modern orthodox|chabad|lasallian)$/i

// Program labels are written as titles ("Dual enrollment"); inside a sentence the
// first letter drops to lower case unless the label opens with a name or acronym.
const KEEP_CAPITAL = /^(Spanish|French|Hebrew|Torah|Judaic|Montessori|Waldorf|Abeka|Prekindergarten|Pre-Kindergarten|Voluntary|Upper|Little|Notre|Duke|Limudei|Bais|University|Academy|Community|Cocoplum|Fishtank|Afternoon|Early|EduCalc|Canopy|Science of)\b/
export const midSentence = (label: string) =>
  /^[A-Z0-9][A-Z0-9:/&-]+\b/.test(label) || KEEP_CAPITAL.test(label) || /^\S+ [A-Z]/.test(label) ? label : label[0].toLowerCase() + label.slice(1)

/** The affiliation as a sentence: "Catholic (Diocese of Palm Beach)" → "A Catholic school in the Diocese of Palm Beach." */
export function affiliationSentence(aff: string): string {
  const m = aff.match(/^([^(]+?)\s*(?:\(([^)]*)\))?$/)
  const faith = (m?.[1] ?? aff).trim()
  const qual = m?.[2]?.trim()
  if (/\btradition$/i.test(faith)) return `A school in the ${faith}.`
  if (!qual) return `${cap(an(faith))} ${faith} school.`
  if (PREFIX_QUALIFIER.test(qual)) return `${cap(an(qual))} ${qual} ${faith} school.`
  if (/\bschool$/i.test(qual)) return `${cap(an(faith))} ${faith} ${qual}.`
  if (/^(ministry|affiliate) of /i.test(qual)) return `${cap(an(faith))} ${faith} school, ${an(qual)} ${qual}.`
  if (/^diocese of /i.test(qual)) return `${cap(an(faith))} ${faith} school in the ${qual}.`
  return `${cap(an(faith))} ${faith} school (${qual}).`
}

/**
 * The card's sentence, built only from facts the card does not already show:
 * the grade badge, address and program tags carry the rest. Empty when there is
 * nothing to add. Original by construction; no adjectives about quality.
 */
export function describe(s: Pick<PrivateSchool, 'affiliation' | 'programs'>): string {
  const parts: string[] = []
  if (s.affiliation) parts.push(affiliationSentence(s.affiliation))
  if (s.programs.length) parts.push(`Programs include ${listOf(s.programs.slice(0, 3).map((p) => midSentence(p.label)))}.`)
  return parts.join(' ')
}

export function schoolsInArea(area: AreaKey): PrivateSchool[] {
  return SCHOOLS.filter((s) => areaOf(s) === area).sort((a, b) => a.name.localeCompare(b.name))
}

/** Every outbound URL the directory publishes, for the link audit. */
export function allSchoolLinks(): Array<{ id: string; kind: 'website' | 'admissions' | 'tuition'; url: string }> {
  const out: Array<{ id: string; kind: 'website' | 'admissions' | 'tuition'; url: string }> = []
  for (const s of SCHOOLS) {
    out.push({ id: s.id, kind: 'website', url: s.website })
    if (s.admissionsUrl) out.push({ id: s.id, kind: 'admissions', url: s.admissionsUrl })
    if (s.tuitionUrl) out.push({ id: s.id, kind: 'tuition', url: s.tuitionUrl })
  }
  return out
}
