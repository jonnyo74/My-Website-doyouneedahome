// Data for the home page's discovery sections (src/app/page.tsx). Kept apart
// from the page so scripts/home-sections.test.mjs can check every link and
// search without rendering React. No school, club or community is ranked:
// order is editorial navigation, and every description states facts only.

/** One county-wide Ylopo search: Palm Beach County, from $400,000, newest first. */
export const YLOPO_COUNTY_SEARCH =
  'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][county]=Palm%20Beach&s[locations][0][state]=FL&s[minPrice]=400000'

/**
 * Ylopo amenity filters checked against search.doyouneedahome.com on
 * 2026-12-14, county-wide from $400,000. With no filter the same search
 * returned 6,435 homes. `sa_has_waterfront` and `sa_new_construction` also
 * returned 6,435: Ylopo ignores them, so they must never be used.
 */
export const VERIFIED_AMENITIES = {
  sa_waterfront: 2814,
  sa_has_waterfront_ocean_access: 703,
  sa_is_golf_course_community: 608,
  sa_gated_community: 3033,
  sa_is_new_construction: 479,
} as const
export type Amenity = keyof typeof VERIFIED_AMENITIES
export const IGNORED_AMENITIES = ['sa_has_waterfront', 'sa_new_construction'] as const

export const countySearch = (amenity: Amenity) => `${YLOPO_COUNTY_SEARCH}&s[amenities][0]=${amenity}`

export interface FeaturedCommunity {
  slug: string
  name: string
  city: string
  photo: string
  photoAlt: string
  text: string
}

/** Completed community hubs, each with its own research page and listings. */
export const FEATURED_COMMUNITIES: FeaturedCommunity[] = [
  {
    slug: 'pga-national',
    name: 'PGA National',
    city: 'Palm Beach Gardens',
    photo: '/images/pga-national/pga-national-001.jpg',
    photoAlt: 'PGA National, Palm Beach Gardens',
    text: 'More than 40 neighborhoods around PGA National Resort and its five golf courses. Club membership is optional.',
  },
  {
    slug: 'avenir',
    name: 'Avenir',
    city: 'Palm Beach Gardens',
    photo: '/images/avenir/avenir-entrance.jpg',
    photoAlt: 'The entrance to Avenir, Palm Beach Gardens',
    text: 'A master-planned community of 18 separately named neighborhoods, from townhomes to estate homes and a private golf club.',
  },
  {
    slug: 'abacoa',
    name: 'Abacoa',
    city: 'Jupiter',
    photo: '/images/abacoa/abacoa-town-center-palm-boulevard.jpg',
    photoAlt: 'Abacoa Town Center, Jupiter',
    text: 'A walkable master-planned community in Jupiter with its own town center, golf course and separately named neighborhoods.',
  },
  {
    slug: 'alton',
    name: 'Alton',
    city: 'Palm Beach Gardens',
    photo: '/images/alton/alton-model-courtyard-pool.webp',
    photoAlt: 'Courtyard pool of a furnished model home in Alton',
    text: 'Kolter-built single-family homes and townhomes, with The Club at Alton and Alton Town Center at its edge.',
  },
  {
    slug: 'artistry',
    name: 'Artistry',
    city: 'Palm Beach Gardens',
    photo: '/images/artistry/artistry-model-residence-1-street.jpg',
    photoAlt: 'Street view of a model home in Artistry',
    text: 'A gated community of contemporary single-family homes by Kolter Homes, with a lakeside clubhouse and no golf membership.',
  },
  {
    slug: 'sonoma-isles',
    name: 'Sonoma Isles',
    city: 'Jupiter',
    photo: '/images/sonoma-isles/sonoma-isles-resort-pool-lake.webp',
    photoAlt: 'The Sonoma Isles community pool, with the lake behind it',
    text: '275 DiVosta-built single-family homes on the water in west Jupiter, with a clubhouse, pool and fitness center.',
  },
]

export interface LifestyleLink {
  id: string
  title: string
  text: string
  href: string
  external: boolean
  more?: { label: string; href: string }
}

/**
 * Explore by lifestyle: live county searches on filters checked above, plus
 * the one category that is a research page rather than an MLS filter. 55+,
 * acreage/equestrian and no-HOA are left out until they are checked the same way.
 */
export const LIFESTYLE: LifestyleLink[] = [
  {
    id: 'waterfront',
    title: 'Waterfront homes',
    text: 'Listings the MLS marks as waterfront, lakes included.',
    href: countySearch('sa_waterfront'),
    external: true,
    more: { label: 'Which have real water access', href: '/communities-with-kayak-launches' },
  },
  {
    id: 'ocean-access',
    title: 'Ocean access for boaters',
    text: 'Waterfront listings the MLS marks as having ocean access by water.',
    href: countySearch('sa_has_waterfront_ocean_access'),
    external: true,
  },
  {
    id: 'golf',
    title: 'Golf communities',
    text: 'Listings the MLS marks as inside a golf course community.',
    href: countySearch('sa_is_golf_course_community'),
    external: true,
    more: { label: 'Compare country clubs', href: '/palm-beach-county-country-clubs' },
  },
  {
    id: 'gated',
    title: 'Gated communities',
    text: 'Listings the MLS marks as inside a gated community.',
    href: countySearch('sa_gated_community'),
    external: true,
  },
  {
    id: 'new-construction',
    title: 'New construction',
    text: 'Listings the MLS marks as new construction.',
    href: countySearch('sa_is_new_construction'),
    external: true,
  },
  {
    id: 'historic',
    title: 'Historic homes',
    text: 'West Palm Beach’s historic districts, with a district map, house styles and designation rules.',
    href: '/communities/historic-west-palm-beach',
    external: false,
  },
]

/**
 * The 23 city pages, grouped for the home page. Every city in
 * `cities` (src/lib/communities.ts) appears exactly once; the test enforces it.
 */
export const CITY_REGIONS: { id: string; label: string; slugs: string[] }[] = [
  { id: 'central', label: 'West Palm Beach & the Palm Beaches', slugs: ['west-palm-beach', 'palm-beach', 'singer-island', 'lake-worth-beach'] },
  { id: 'north', label: 'North County', slugs: ['palm-beach-gardens', 'jupiter', 'juno-beach', 'north-palm-beach', 'tequesta'] },
  { id: 'south', label: 'South County', slugs: ['boca-raton', 'delray-beach', 'boynton-beach', 'ocean-ridge', 'manalapan'] },
  { id: 'western', label: 'Western Communities', slugs: ['wellington', 'royal-palm-beach', 'loxahatchee', 'westlake'] },
  { id: 'treasure-coast', label: 'Treasure Coast', slugs: ['hobe-sound', 'stuart', 'palm-city', 'port-salerno', 'port-st-lucie'] },
]
