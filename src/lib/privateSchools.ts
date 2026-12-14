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
// Areas group cities the way buyers search, not by school quality or anything
// about who lives there. County comes from the record, never from the area.

export type AreaKey = 'north-county' | 'central' | 'western' | 'south-county' | 'glades' | 'martin'

export const AREAS: Record<AreaKey, { label: string; blurb: string }> = {
  'north-county': {
    label: 'North Palm Beach County',
    blurb: 'Jupiter, Tequesta, Juno Beach, North Palm Beach, Palm Beach Gardens and Lake Park.',
  },
  central: {
    label: 'West Palm Beach & the Palm Beaches',
    blurb: 'West Palm Beach, Palm Beach, Riviera Beach, Lake Worth Beach, Lantana and Palm Springs.',
  },
  western: {
    label: 'Western Communities',
    blurb: 'Wellington, Royal Palm Beach, Loxahatchee, Westlake and Greenacres.',
  },
  'south-county': {
    label: 'South Palm Beach County',
    blurb: 'Boynton Beach, Delray Beach, Gulf Stream and Boca Raton.',
  },
  glades: {
    label: 'The Glades',
    blurb: 'Belle Glade and Pahokee, on the southeastern shore of Lake Okeechobee.',
  },
  martin: {
    label: 'Martin County',
    blurb: 'Hobe Sound, Stuart, Palm City, Jensen Beach and Indiantown. Martin County is a separate county with its own school district.',
  },
}

export const AREA_ORDER: AreaKey[] = ['north-county', 'central', 'western', 'south-county', 'glades', 'martin']

/** City (as written on the campus address) → area. Martin County is decided by the record's county field. */
const PBC_AREA_BY_CITY: Record<string, AreaKey> = {
  Jupiter: 'north-county',
  Tequesta: 'north-county',
  'Juno Beach': 'north-county',
  'North Palm Beach': 'north-county',
  'Palm Beach Gardens': 'north-county',
  'Lake Park': 'north-county',
  'West Palm Beach': 'central',
  'Palm Beach': 'central',
  'Riviera Beach': 'central',
  'Lake Worth Beach': 'central',
  'Lake Worth': 'central',
  Lantana: 'central',
  'Palm Springs': 'central',
  Haverhill: 'central',
  Wellington: 'western',
  'Royal Palm Beach': 'western',
  Loxahatchee: 'western',
  Westlake: 'western',
  Greenacres: 'western',
  'Boynton Beach': 'south-county',
  'Delray Beach': 'south-county',
  'Gulf Stream': 'south-county',
  'Boca Raton': 'south-county',
  'Belle Glade': 'glades',
  Pahokee: 'glades',
}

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

const GRADE_WORD = (g: number) => (g === -1 ? 'pre-K' : g === 0 ? 'kindergarten' : `grade ${g}`)

/** One plain sentence built from the record. Original by construction; no adjectives. */
export function describe(s: PrivateSchool): string {
  const span = s.gradeMin === s.gradeMax ? GRADE_WORD(s.gradeMin) : `${GRADE_WORD(s.gradeMin)} through ${GRADE_WORD(s.gradeMax)}`
  const kind = s.affiliation ? `${s.affiliation} school` : 'Private school'
  const models = s.models.filter((m) => m !== 'faith-based' && !(m === 'independent college-prep' && s.affiliation))
  const modelPart = models.length ? ` with a ${models.slice(0, 2).join(' and ')} program` : ''
  const where = s.campuses.length > 1 ? ` on ${s.campuses.length} campuses` : ` in ${primaryCity(s)}`
  return `${kind[0].toUpperCase()}${kind.slice(1)}${modelPart} serving ${span}${where}.`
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
