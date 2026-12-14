// Where the Schools & Education section sends a reader.
//
// The section is two ordinary outbound links, one link to this site's private
// school directory, and a disclaimer. It carries
// no school names, no assignments, no ratings and no rankings, because every one
// of those goes stale or reads as steering. This file only answers three questions
// for a community page: which GreatSchools city page covers the area, which
// school district's own locator governs the property, and which area of the
// private school directory to open.
//
// County is stated per place, never inferred from a mailing address. A Jupiter
// mailing address can sit in Martin County, and the Town of Jupiter Island is in
// Martin County although its parent city on this site is Jupiter.
//
// Every URL below was fetched on 2026-12-11. GreatSchools 301s an unknown city
// to its generic Florida page rather than 404ing, so a wrong slug fails quietly:
// run `npm run audit:schools -- --live` after changing the map.

import { PRIVATE_SCHOOLS_PATH, areaAnchor, areaForCity } from './privateSchoolAreas.ts'

export type DistrictKey = 'palm-beach' | 'martin' | 'st-lucie' | 'broward'

export interface SchoolDistrict {
  /** Name as the district uses it. */
  name: string
  county: string
  /** The district's own address lookup or boundary page. */
  locatorUrl: string
}

export const DISTRICTS: Record<DistrictKey, SchoolDistrict> = {
  'palm-beach': {
    name: 'School District of Palm Beach County',
    county: 'Palm Beach County',
    // Redirects to the district's Planning GIS address lookup, so it survives the
    // district re-issuing the map portal's id.
    locatorUrl: 'https://www.palmbeachschools.org/students-parents/find-my-school',
  },
  martin: {
    name: 'Martin County School District',
    county: 'Martin County',
    locatorUrl: 'https://www.martinschools.org/page/attendance-boundaries',
  },
  'st-lucie': {
    name: 'St. Lucie Public Schools',
    county: 'St. Lucie County',
    locatorUrl: 'https://www.stlucie.k12.fl.us/departments/student-assignment/',
  },
  broward: {
    name: 'Broward County Public Schools',
    county: 'Broward County',
    locatorUrl: 'https://www.browardschools.com/School-locator',
  },
}

export const GREATSCHOOLS_FLORIDA = 'https://www.greatschools.org/florida/'

export interface SchoolsPlace {
  /** GreatSchools city path segment; absent when GreatSchools has no page for the city. */
  greatSchools?: string
  /** The place name GreatSchools files the area under, for the link text. */
  label: string
  district: DistrictKey
  /** A district on the other side of a nearby county line, offered as a second check. */
  alsoCheck?: DistrictKey
}

/** City-level places, keyed by the community slug of the city page. */
export const CITY_PLACES: Record<string, SchoolsPlace> = {
  'boca-raton': { greatSchools: 'boca-raton', label: 'Boca Raton', district: 'palm-beach' },
  'boynton-beach': { greatSchools: 'boynton-beach', label: 'Boynton Beach', district: 'palm-beach' },
  'delray-beach': { greatSchools: 'delray-beach', label: 'Delray Beach', district: 'palm-beach' },
  'hobe-sound': { greatSchools: 'hobe-sound', label: 'Hobe Sound', district: 'martin', alsoCheck: 'palm-beach' },
  'juno-beach': { greatSchools: 'juno-beach', label: 'Juno Beach', district: 'palm-beach' },
  jupiter: { greatSchools: 'jupiter', label: 'Jupiter', district: 'palm-beach', alsoCheck: 'martin' },
  'lake-worth-beach': { greatSchools: 'lake-worth-beach', label: 'Lake Worth Beach', district: 'palm-beach' },
  loxahatchee: { greatSchools: 'loxahatchee', label: 'Loxahatchee', district: 'palm-beach' },
  'north-palm-beach': { greatSchools: 'north-palm-beach', label: 'North Palm Beach', district: 'palm-beach' },
  'palm-beach': { greatSchools: 'palm-beach', label: 'Palm Beach', district: 'palm-beach' },
  'palm-beach-gardens': { greatSchools: 'palm-beach-gardens', label: 'Palm Beach Gardens', district: 'palm-beach' },
  'palm-city': { greatSchools: 'palm-city', label: 'Palm City', district: 'martin' },
  'port-st-lucie': { greatSchools: 'port-st.-lucie', label: 'Port St. Lucie', district: 'st-lucie' }, // the period matters
  'royal-palm-beach': { greatSchools: 'royal-palm-beach', label: 'Royal Palm Beach', district: 'palm-beach' },
  // GreatSchools files Singer Island under Riviera Beach.
  'singer-island': { greatSchools: 'riviera-beach', label: 'Riviera Beach', district: 'palm-beach' },
  stuart: { greatSchools: 'stuart', label: 'Stuart', district: 'martin' },
  tequesta: { greatSchools: 'tequesta', label: 'Tequesta', district: 'palm-beach', alsoCheck: 'martin' },
  wellington: { greatSchools: 'wellington', label: 'Wellington', district: 'palm-beach' },
  'west-palm-beach': { greatSchools: 'west-palm-beach', label: 'West Palm Beach', district: 'palm-beach' },
  // No GreatSchools page of their own: these fall back to the Florida page.
  westlake: { label: 'Westlake', district: 'palm-beach' },
  'port-salerno': { label: 'Port Salerno', district: 'martin' },
  'ocean-ridge': { label: 'Ocean Ridge', district: 'palm-beach' },
  manalapan: { label: 'Manalapan', district: 'palm-beach' },
}

/**
 * Places that differ from their parent city. Jupiter Island is a town in Martin
 * County, and GreatSchools has no page for it (the nearest is Hobe Sound, which
 * we do not claim is the same area), so it uses the Florida page.
 */
export const PLACE_OVERRIDES: Record<string, SchoolsPlace> = {
  // The Town's southern limit is the county line, so no Palm Beach County address is inside it.
  'jupiter-island': { label: 'Jupiter Island', district: 'martin' },
  // Jupiter Yacht Club is on US-1 in south Jupiter, about nine miles from the
  // Martin County line, so the city's Martin County pointer does not apply.
  'jupiter-yacht-club': { greatSchools: 'jupiter', label: 'Jupiter', district: 'palm-beach' },
  // Pennock Preserve has Jupiter mailing addresses but sits in Martin County.
  prado: { label: 'Pennock Preserve', district: 'martin' },
}

/**
 * Pages with no parent city on file, grouped by the suffix their slug shares.
 * PGA National's 42 neighborhood guides and Avenir's 11 are inside the City of
 * Palm Beach Gardens.
 */
export const SUFFIX_CITIES: Array<[suffix: string, citySlug: string]> = [
  ['-pga-national', 'palm-beach-gardens'],
  ['-avenir', 'palm-beach-gardens'],
]

/**
 * Resolve a community slug to its schools place. `parentCitySlug` is the city
 * page the community is linked from, when it has one.
 */
export function schoolsPlace(slug: string, parentCitySlug?: string): SchoolsPlace | undefined {
  if (PLACE_OVERRIDES[slug]) return PLACE_OVERRIDES[slug]
  if (CITY_PLACES[slug]) return CITY_PLACES[slug]
  if (parentCitySlug && CITY_PLACES[parentCitySlug]) return CITY_PLACES[parentCitySlug]
  const hit = SUFFIX_CITIES.find(([suffix]) => slug.endsWith(suffix))
  return hit ? CITY_PLACES[hit[1]] : undefined
}

export function greatSchoolsUrl(place: SchoolsPlace): string {
  return place.greatSchools ? `${GREATSCHOOLS_FLORIDA}${place.greatSchools}/` : GREATSCHOOLS_FLORIDA
}

/**
 * The private school directory, opened at the area the place is in. Martin County
 * places open the Martin County area whatever their mailing city; Palm Beach County
 * places open the area their city is grouped under; anything else (St. Lucie,
 * Broward) opens the top of the directory, which covers neither county.
 */
export function privateDirectoryHref(place: SchoolsPlace): string {
  if (place.district === 'martin') return `${PRIVATE_SCHOOLS_PATH}#${areaAnchor('martin')}`
  const area = place.district === 'palm-beach' ? areaForCity(place.label) : undefined
  return area ? `${PRIVATE_SCHOOLS_PATH}#${areaAnchor(area)}` : PRIVATE_SCHOOLS_PATH
}

/** Every outbound URL this section can produce, for the link audit. */
export function allSchoolsUrls(): string[] {
  const urls = new Set<string>([GREATSCHOOLS_FLORIDA])
  for (const d of Object.values(DISTRICTS)) urls.add(d.locatorUrl)
  for (const p of [...Object.values(CITY_PLACES), ...Object.values(PLACE_OVERRIDES)]) urls.add(greatSchoolsUrl(p))
  return [...urls]
}
