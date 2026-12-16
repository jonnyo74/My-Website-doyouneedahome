import CitySold from '@/components/city/CitySold'
import CitySeller from '@/components/city/CitySeller'
import ExtLink from '@/components/ExtLink'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import {
  getCommunityBySlug,
  getCommunityPaths,
  getLinkedNeighborhoods,
  getNeighborhoodGroups,
  type CommunityItem,
  getParentCity,
  cities,
  communities,
} from '@/lib/communities'
import { getAgentQuotes } from '@/lib/agentQuotes'
import { getArticlesByCity, marketTrendsCity } from '@/lib/articles'
import MarketTrendsBlock from '@/components/MarketTrendsBlock'
import YlopoResultsWidget from '@/components/YlopoResultsWidget'
import NeighborhoodListings from '@/components/NeighborhoodListings'
import YlopoInit from '@/components/YlopoInit'
import TransportMapWrapper from '@/components/TransportMapWrapper'
import CitySearchButtons from '@/components/CitySearchButtons'
import CommunityVideo from '@/components/CommunityVideo'
import { getYlopoCitySearch, ylopoLocationParams } from '@/lib/ylopoAliases'
import { neighborhoodSearch } from '@/lib/neighborhoodSearch'
import SchoolsEducation from '@/components/SchoolsEducation'
import PaddleCommunityLink from '@/components/paddle/PaddleCommunityLink'
import ContactForm from '@/components/ContactForm'
import LeadMagnetCTA from '@/components/leadMagnet/LeadMagnetCTA'
import { selectMagnetForCommunity } from '@/lib/leadMagnetRouting'
import AbacoaLanding from '@/components/AbacoaLanding'
import AbacoaVillageLanding from '@/components/AbacoaVillageLanding'
import { VILLAGES } from '@/lib/abacoaVillages'
import JupiterInletColonyLanding from '@/components/JupiterInletColonyLanding'
import { COLONY_SLUG } from '@/lib/colonyScope'
import AdmiralsCoveLanding from '@/components/AdmiralsCoveLanding'
import { ADMIRALS_COVE_SLUG } from '@/lib/admiralsCoveScope'
import BallenIslesLanding from '@/components/BallenIslesLanding'
import OldPalmLanding from '@/components/OldPalmLanding'
import { OLDPALM_SLUG } from '@/lib/oldPalmScope'
import { PHOTOS as OLDPALM_PHOTOS } from '@/lib/oldPalm'
import { BALLENISLES_SLUG } from '@/lib/ballenIslesScope'
import IbisLanding from '@/components/IbisLanding'
import { IBIS_SLUG } from '@/lib/ibisScope'
import FrenchmansCreekLanding from '@/components/FrenchmansCreekLanding'
import TrumpNationalLanding from '@/components/TrumpNationalLanding'
import { TNJ_SLUG } from '@/lib/trumpNationalScope'
import JonathansLandingLanding from '@/components/JonathansLandingLanding'
import { JL_SLUG } from '@/lib/jonathansLandingScope'
import { PHOTOS as JL_PHOTOS } from '@/lib/jonathansLanding'
import { FRENCHMANS_CREEK_SLUG } from '@/lib/frenchmansCreekScope'
import EastpointeLanding from '@/components/EastpointeLanding'
import { EASTPOINTE_SLUG } from '@/lib/eastpointeScope'
import { OG_IMAGE as EASTPOINTE_OG } from '@/lib/eastpointe'
import PantherNationalLanding from '@/components/PantherNationalLanding'
import ArtistryLanding from '@/components/ArtistryLanding'
import { ARTISTRY_SLUG } from '@/lib/artistryScope'
import AvenirLanding from '@/components/AvenirLanding'
import { SLUG as AVENIR_SLUG } from '@/lib/avenir'
import { SLUG as ALTON_SLUG, META as ALTON_META, DATE_MODIFIED as ALTON_MODIFIED, PHOTO_OG as ALTON_OG } from '@/lib/alton'
import AltonLanding from '@/components/AltonLanding'
import { SLUG as SONOMA_SLUG, META as SONOMA_META, DATE_MODIFIED as SONOMA_MODIFIED, PHOTO_OG as SONOMA_OG } from '@/lib/sonomaIsles'
import SonomaIslesLanding from '@/components/SonomaIslesLanding'
import { SLUG as HWPB_SLUG, META as HWPB_META, DATE_MODIFIED as HWPB_MODIFIED } from '@/lib/historicWpb/content'
import HistoricWpbLanding, { HERO as HWPB_HERO } from '@/components/HistoricWpbLanding'
import { getHood } from '@/lib/avenirHoods'
import AvenirHoodLanding from '@/components/AvenirHoodLanding'
import { PANTHER_SLUG } from '@/lib/pantherNationalScope'
import { PHOTOS as PANTHER_PHOTOS } from '@/lib/pantherNational'
import MirasolLanding from '@/components/MirasolLanding'
import { MIRASOL_SLUG } from '@/lib/mirasolScope'
import LoxahatcheeClubLanding from '@/components/LoxahatcheeClubLanding'
import { LOXCLUB_SLUG } from '@/lib/loxahatcheeClubScope'
import JupiterCountryClubLanding from '@/components/JupiterCountryClubLanding'
import { JCC_SLUG } from '@/lib/jupiterCountryClubScope'
import { OG as JCC_OG } from '@/lib/jupiterCountryClub'
import { PHOTOS as LOXCLUB_PHOTOS } from '@/lib/loxahatcheeClub'
import { PHOTOS as FRENCHMANS_CREEK_PHOTOS } from '@/lib/frenchmansCreek'
import { PHOTOS as BALLENISLES_PHOTOS } from '@/lib/ballenIsles'
import BearsClubLanding from '@/components/BearsClubLanding'
import { BEARS_SLUG } from '@/lib/bearsClubScope'
import { OG_IMAGE as BEARS_OG } from '@/lib/bearsClub'
import WhatsNew from '@/components/WhatsNew'
import PgaNationalLanding from '@/components/PgaNationalLanding'
import PgaNeighborhoodLanding from '@/components/PgaNeighborhoodLanding'
import { HEROES as PGA_HEROES, HUB_META as PGA_HUB_META, HUB_SLUG as PGA_SLUG, getGuide as getPgaGuide } from '@/lib/pgaNational'
import { SITE_URL } from '@/lib/site'
import LocalGuideLanding from '@/components/LocalGuideLanding'
import { getLocalGuide } from '@/lib/localGuides'
import { HUB_PATH, isHubClub } from '@/lib/countryClubs'

const ARTISTRY_OG = {
  url: '/images/artistry/artistry-og.jpg',
  alt: 'Artistry Residence B model home in Palm Beach Gardens with a black garage door and paver driveway',
}

const SEARCH_URL = 'https://search.doyouneedahome.com'

/** Social-share image for Admirals Cove: John Oliver's photo of the entrance. */
const ADMIRALS_OG = {
  url: '/images/admirals-cove/entrance.jpg',
  width: 1600,
  height: 1067,
  alt: 'The Admirals Cove entrance sign behind hedges and palms',
}

/**
 * Social-share image for Jupiter Inlet Colony: John Oliver's frame from the
 * lighthouse gallery, where the Colony is the north bank on the left. The
 * sitewide og-image.jpg is a West Palm Beach condo tower, the wrong picture
 * for this town.
 */
const MIRASOL_OG = {
  url: '/images/mirasol/mirasol-sign-lake-fountain.jpg',
  width: 2048,
  height: 1536,
  alt: 'The Mirasol sign wall beside a lake with a fountain in Palm Beach Gardens',
}

const COLONY_OG = {
  url: '/images/jupiter/jupiter-inlet-aerial-hero.webp',
  width: 2048,
  height: 1152,
  alt: 'Jupiter Inlet Colony homes and docks on the north bank of Jupiter Inlet, seen from the lighthouse',
}

/**
 * Abacoa's villages are neighborhoods-within-a-neighborhood: their region is
 * "Jupiter", but buyers cross-shop them against each other inside Abacoa, not
 * against the rest of Jupiter. Everything else rolls up to its own city page.
 */
const ABACOA_VILLAGES = new Set([
  'mallory-creek', 'newhaven', 'osceola-woods', 'antigua', 'canterbury-place',
  'windsor-park', 'valencia', 'martinique', 'dakota', 'tuscany', 'charleston-court',
])

// Neighborhoods whose homes sit under the widget's $600K default (John, 2026-12-12).
// Downtown WPB: condos from $400K are a large share of its market.
const LOW_FLOOR_NEIGHBORHOODS = new Set(['sea-oats', 'downtown-west-palm'])

function searchUrl(city: string, opts: {
  minPrice?: number
  maxPrice?: number
  amenities?: string[]
  propertyTypes?: string[]
} = {}) {
  const c = encodeURIComponent(city)
  // Cities with a hand-built search (lib/ylopoAliases) use it for every link
  // except condo searches, which keep the plain city search.
  const citySearch = opts.propertyTypes?.includes('condo') ? undefined : getYlopoCitySearch(city)
  const locations = citySearch
    ? ylopoLocationParams(citySearch.locations)
    : `&s[locations][0][city]=${c}&s[locations][0][state]=FL`
  let url = `${SEARCH_URL}/search?area=${c}&hvl=3&s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1${locations}`
  // Site-wide floor — never show listings under $400K.
  url += `&s[minPrice]=${Math.max(opts.minPrice ?? 0, 400000)}`
  if (opts.maxPrice) url += `&s[maxPrice]=${opts.maxPrice}`
  if (opts.amenities) opts.amenities.forEach((a, i) => { url += `&s[amenities][${i}]=${encodeURIComponent(a)}` })
  const propertyTypes = citySearch?.propertyTypes ?? opts.propertyTypes
  if (propertyTypes) propertyTypes.forEach((t, i) => { url += `&s[propertyTypes][${i}]=${encodeURIComponent(t)}` })
  return url
}

const MEMBERSHIP_AMENITY = 'sa_rapb_membership_required'
const SENIOR_AMENITY = 'sa_is_senior_community'

/**
 * The link-preview image for a community page. A page with its own photos uses
 * the first. One without borrows a photo already published for its city (the
 * city's own, or failing that the cover of a city article), so a Jupiter
 * community never previews with the sitewide West Palm Beach photo. The alt
 * text names what the photo actually shows: the city, not the community.
 */
function previewImage(community: NonNullable<ReturnType<typeof getCommunityBySlug>>, slug: string): { url: string; alt: string } {
  if (community.photos?.[0]) return { url: encodeURI(community.photos[0]), alt: `${community.name} real estate` }
  const city = community.type === 'City' ? community : getParentCity(slug)
  if (city) {
    const borrowed =
      (city !== community ? city.photos?.[0] : undefined) ??
      // A photograph, not one of the drawn covers or diagrams.
      getArticlesByCity(city.slug).find((a) => a.heroImage && !/illustration|graphic|schematic|map/i.test(a.heroImage))?.heroImage
    if (borrowed) return { url: encodeURI(borrowed), alt: `${city.name}, Florida` }
  }
  return { url: '/images/og-image.jpg', alt: `${community.name} real estate` }
}

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return getCommunityPaths()
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const community = getCommunityBySlug(slug)
  if (!community) return { title: 'Community not found' }
  if (VILLAGES[slug]) {
    const v = VILLAGES[slug]
    const img = '/images/abacoa/abacoa-og.jpg'
    return {
      title: v.metaTitle,
      description: v.metaDescription,
      alternates: { canonical: `/communities/${slug}` },
      openGraph: { title: v.metaTitle, description: v.metaDescription, url: `/communities/${slug}`, images: [{ url: img, width: 1200, height: 630, alt: 'Palm-lined main street in Abacoa Town Center at sunset' }] },
      twitter: { card: 'summary_large_image' as const, title: v.metaTitle, description: v.metaDescription, images: [img] },
    }
  }
  if (slug === 'abacoa') {
    const img = '/images/abacoa/abacoa-og.jpg'
    const title = 'Abacoa Homes for Sale in Jupiter, FL | DO Homes Group'
    const description = 'Explore Abacoa homes, townhomes and condos for sale in Jupiter, FL. Compare neighborhoods, Town Center access and HOA considerations.'
    return {
      title,
      description,
      alternates: { canonical: '/communities/abacoa' },
      openGraph: { title, description, url: '/communities/abacoa', images: [{ url: img, width: 1200, height: 630, alt: 'Palm-lined main street in Abacoa Town Center at sunset' }] },
      twitter: { card: 'summary_large_image' as const, title, description, images: [img] },
    }
  }
  if (slug === PGA_SLUG || getPgaGuide(slug)) {
    // PGA National hub and its neighborhood guides. Title and description come
    // from lib/pgaNational; the share image is the page's own hero, and its alt
    // text says when that hero is an illustrative stock photo.
    const guide = getPgaGuide(slug)
    const title = guide ? guide.metaTitle : PGA_HUB_META.title
    const description = guide ? guide.metaDescription : PGA_HUB_META.description
    const hero = guide ? PGA_HEROES[guide.hero] : PGA_HEROES.bearTrap
    const url = `/communities/${slug}`
    const image = { url: hero.og, alt: hero.alt }
    return {
      title,
      description,
      alternates: { canonical: url },
      other: { ...(community.dateModified && { 'last-modified': community.dateModified }) },
      openGraph: { title, description, url: `${SITE_URL}${url}`, images: [image] },
      twitter: { card: 'summary_large_image' as const, title, description, images: [image.url] },
    }
  }
  if (slug === OLDPALM_SLUG) {
    const title = community.metaTitle!
    const description = community.metaDescription!
    const url = `/communities/${slug}`
    return {
      title,
      description,
      alternates: { canonical: url },
      other: { ...(community.dateModified && { 'last-modified': community.dateModified }) },
      openGraph: { title, description, url: `${SITE_URL}${url}`, images: [OLDPALM_PHOTOS.og] },
      twitter: { card: 'summary_large_image' as const, title, description, images: [OLDPALM_PHOTOS.og.url] },
    }
  }
  if (slug === TNJ_SLUG) {
    const title = community.metaTitle!
    const description = community.metaDescription!
    const url = `/communities/${slug}`
    const image = { url: '/images/trump-national-jupiter/og-aerial.jpg', width: 1200, height: 630, alt: 'County aerial view of Eagle Tree and Trump National Golf Club Jupiter' }
    return {
      title,
      description,
      alternates: { canonical: url },
      other: { ...(community.dateModified && { 'last-modified': community.dateModified }) },
      openGraph: { title, description, url: `${SITE_URL}${url}`, images: [image] },
      twitter: { card: 'summary_large_image' as const, title, description, images: [image.url] },
    }
  }
  if (slug === IBIS_SLUG) {
    // Club-community template. The share image is the club's aerial of its campus, the page's hero.
    const title = community.metaTitle!
    const description = community.metaDescription!
    const url = `/communities/${slug}`
    const preview = { url: '/images/ibis/ibis-club-campus-aerial-og.jpg', alt: 'Aerial view of the club campus at The Club at Ibis, West Palm Beach' }
    return {
      title,
      description,
      alternates: { canonical: url },
      other: { ...(community.dateModified && { 'last-modified': community.dateModified }) },
      openGraph: { title, description, url: `${SITE_URL}${url}`, images: [{ url: preview.url, width: 1200, height: 630, alt: preview.alt }] },
      twitter: { card: 'summary_large_image' as const, title, description, images: [preview.url] },
    }
  }
  if (getHood(slug)) {
    const title = community.metaTitle!
    const description = community.metaDescription!
    const url = `/communities/${slug}`
    return {
      title,
      description,
      alternates: { canonical: url },
      other: { ...(community.dateModified && { 'last-modified': community.dateModified }) },
      openGraph: { title, description, url: `${SITE_URL}${url}`, images: [{ url: '/images/avenir/avenir-og.jpg', width: 1200, height: 630, alt: 'Avenir, Palm Beach Gardens: neighborhoods, builders, costs and homes for sale' }] },
      twitter: { card: 'summary_large_image' as const, title, description, images: ['/images/avenir/avenir-og.jpg'] },
    }
  }
  if (slug === ALTON_SLUG) {
    const url = `/communities/${slug}`
    const img = ALTON_OG
    return {
      title: ALTON_META.title,
      description: ALTON_META.description,
      alternates: { canonical: url },
      other: { 'last-modified': ALTON_MODIFIED },
      openGraph: { title: ALTON_META.title, description: ALTON_META.description, url: `${SITE_URL}${url}`, images: [{ url: img, width: 1200, height: 630, alt: 'Resort-style pool deck at The Club at Alton, Palm Beach Gardens' }] },
      twitter: { card: 'summary_large_image' as const, title: ALTON_META.title, description: ALTON_META.description, images: [img] },
    }
  }
  if (slug === HWPB_SLUG) {
    const url = `/communities/${slug}`
    return {
      title: HWPB_META.title,
      description: HWPB_META.description,
      alternates: { canonical: url },
      other: { 'last-modified': HWPB_MODIFIED },
      openGraph: { title: HWPB_META.title, description: HWPB_META.description, url: `${SITE_URL}${url}`, images: [{ url: HWPB_HERO.og, width: 1200, height: 630, alt: HWPB_HERO.alt }] },
      twitter: { card: 'summary_large_image' as const, title: HWPB_META.title, description: HWPB_META.description, images: [HWPB_HERO.og] },
    }
  }
  if (slug === SONOMA_SLUG) {
    const url = `/communities/${slug}`
    return {
      title: SONOMA_META.title,
      description: SONOMA_META.description,
      alternates: { canonical: url },
      other: { 'last-modified': SONOMA_MODIFIED },
      openGraph: { title: SONOMA_META.title, description: SONOMA_META.description, url: `${SITE_URL}${url}`, images: [{ url: SONOMA_OG, width: 1200, height: 630, alt: 'Aerial view of Sonoma Isles in Jupiter, Florida. DO Homes Group' }] },
      twitter: { card: 'summary_large_image' as const, title: SONOMA_META.title, description: SONOMA_META.description, images: [SONOMA_OG] },
    }
  }
  if (slug === AVENIR_SLUG) {
    const title = community.metaTitle!
    const description = community.metaDescription!
    const url = `/communities/${slug}`
    return {
      title,
      description,
      alternates: { canonical: url },
      other: { ...(community.dateModified && { 'last-modified': community.dateModified }) },
      openGraph: { title, description, url: `${SITE_URL}${url}`, images: [{ url: '/images/avenir/avenir-og.jpg', width: 1200, height: 630, alt: 'Avenir, Palm Beach Gardens: neighborhoods, builders, costs and homes for sale' }] },
      twitter: { card: 'summary_large_image' as const, title, description, images: ['/images/avenir/avenir-og.jpg'] },
    }
  }
  if (slug === ARTISTRY_SLUG) {
    const title = community.metaTitle!
    const description = community.metaDescription!
    const url = `/communities/${slug}`
    return {
      title,
      description,
      alternates: { canonical: url },
      other: { ...(community.dateModified && { 'last-modified': community.dateModified }) },
      openGraph: { title, description, url: `${SITE_URL}${url}`, images: [{ url: ARTISTRY_OG.url, width: 1200, height: 630, alt: ARTISTRY_OG.alt }] },
      twitter: { card: 'summary_large_image' as const, title, description, images: [ARTISTRY_OG.url] },
    }
  }
  if (slug === PANTHER_SLUG) {
    const title = community.metaTitle!
    const description = community.metaDescription!
    const url = `/communities/${slug}`
    return {
      title,
      description,
      alternates: { canonical: url },
      other: { ...(community.dateModified && { 'last-modified': community.dateModified }) },
      openGraph: { title, description, url: `${SITE_URL}${url}`, images: [PANTHER_PHOTOS.og] },
      twitter: { card: 'summary_large_image' as const, title, description, images: [PANTHER_PHOTOS.og.url] },
    }
  }
  if (slug === COLONY_SLUG || slug === ADMIRALS_COVE_SLUG || slug === MIRASOL_SLUG || slug === LOXCLUB_SLUG || slug === FRENCHMANS_CREEK_SLUG || slug === BALLENISLES_SLUG || slug === BEARS_SLUG || slug === JL_SLUG || slug === JCC_SLUG || slug === EASTPOINTE_SLUG) {
    // Its own town (or, for Admirals Cove and Mirasol, its own club-community template), with its own page template. Title and description come
    // from the community entry so the directory and this page cannot drift.
    const title = community.metaTitle!
    const description = community.metaDescription!
    const url = `/communities/${slug}`
    const og = slug === BEARS_SLUG ? BEARS_OG : slug === EASTPOINTE_SLUG ? EASTPOINTE_OG : slug === ADMIRALS_COVE_SLUG ? ADMIRALS_OG : slug === MIRASOL_SLUG ? MIRASOL_OG : slug === LOXCLUB_SLUG ? LOXCLUB_PHOTOS.og : slug === FRENCHMANS_CREEK_SLUG ? FRENCHMANS_CREEK_PHOTOS.og : slug === BALLENISLES_SLUG ? BALLENISLES_PHOTOS.og : slug === JL_SLUG ? JL_PHOTOS.og : slug === JCC_SLUG ? JCC_OG : COLONY_OG
    return {
      title,
      description,
      alternates: { canonical: url },
      other: { ...(community.dateModified && { 'last-modified': community.dateModified }) },
      openGraph: { title, description, url: `${SITE_URL}${url}`, images: [og] },
      twitter: { card: 'summary_large_image' as const, title, description, images: [og.url] },
    }
  }
  const guide = getLocalGuide(slug)
  if (guide) {
    const url = `/communities/${slug}`
    const { title, description } = guide.meta
    // A placeholder hero is not an image: leave the social card to the site default.
    const image = guide.hero.placeholder ? null : { url: guide.hero.src, width: guide.hero.width, height: guide.hero.height, alt: guide.hero.alt }
    return {
      title,
      description,
      alternates: { canonical: url },
      other: {
        'lead-magnet-selection': selectMagnetForCommunity(community, guide.citySlug),
        'last-modified': guide.dateModified,
      },
      openGraph: { title, description, url: `${SITE_URL}${url}`, ...(image && { images: [image] }) },
      twitter: { card: 'summary_large_image' as const, title, description, ...(image && { images: [image.url] }) },
    }
  }
  const preview = previewImage(community, slug)
  const ogImage = preview.url
  return {
    title: community.metaTitle ?? `${community.name} Real Estate | DO Homes Group`,
    description: community.metaDescription ?? community.description,
    alternates: { canonical: `/communities/${slug}` },
    // Tells the sitewide sticky bar and exit-intent offer which magnet this page
    // chose, so they can't offer something different from the in-page CTAs.
    other: {
      'lead-magnet-selection': selectMagnetForCommunity(
        community,
        community.type === 'City' ? community.slug : getParentCity(slug)?.slug,
      ),
      ...(community.dateModified && { 'last-modified': community.dateModified }),
    },
    openGraph: {
      url: `${SITE_URL}/communities/${slug}`,
      images: [{ url: ogImage, width: 1200, height: 630, alt: preview.alt }],
    },
    twitter: {
      card: 'summary_large_image' as const,
      images: [ogImage],
    },
  }
}

export default async function CommunityPage({ params }: Props) {
  const { slug } = await params
  const community = getCommunityBySlug(slug)

  // Unknown slugs must be a real HTTP 404, not a 200 "not found" page — a
  // soft-404 here would let Google index an unbounded /communities/* space.
  if (!community) notFound()

  if (slug === 'abacoa') return <AbacoaLanding />
  if (slug === PGA_SLUG) return <PgaNationalLanding />
  if (getPgaGuide(slug)) return <PgaNeighborhoodLanding slug={slug} />
  if (VILLAGES[slug]) return <AbacoaVillageLanding slug={slug} />
  if (slug === COLONY_SLUG) return <JupiterInletColonyLanding />
  if (slug === ADMIRALS_COVE_SLUG) return <AdmiralsCoveLanding />
  if (slug === OLDPALM_SLUG) return <OldPalmLanding />
  if (slug === BALLENISLES_SLUG) return <BallenIslesLanding />
  if (slug === IBIS_SLUG) return <IbisLanding />
  if (slug === FRENCHMANS_CREEK_SLUG) return <FrenchmansCreekLanding />
  if (slug === EASTPOINTE_SLUG) return <EastpointeLanding />
  if (slug === TNJ_SLUG) return <TrumpNationalLanding />
  if (slug === JL_SLUG) return <JonathansLandingLanding />
  const hood = getHood(slug)
  if (hood) return <AvenirHoodLanding page={hood} />
  if (slug === AVENIR_SLUG) return <AvenirLanding />
  if (slug === ALTON_SLUG) return <AltonLanding />
  if (slug === HWPB_SLUG) return <HistoricWpbLanding />
  if (slug === SONOMA_SLUG) return <SonomaIslesLanding />
  if (slug === PANTHER_SLUG) return <PantherNationalLanding />
  if (slug === ARTISTRY_SLUG) return <ArtistryLanding />
  if (slug === MIRASOL_SLUG) return <MirasolLanding />
  if (slug === LOXCLUB_SLUG) return <LoxahatcheeClubLanding />
  if (slug === BEARS_SLUG) return <BearsClubLanding />
  if (slug === JCC_SLUG) return <JupiterCountryClubLanding />

  const guide = getLocalGuide(slug)
  if (guide) return <LocalGuideLanding guide={guide} magnet={selectMagnetForCommunity(community, guide.citySlug)} />

  const isCity = community.type === 'City'
  const linkedNeighborhoods = isCity ? getLinkedNeighborhoods(community) : []
  const parentCity = !isCity ? getParentCity(community.slug) : undefined
  // Other neighborhoods in the same city. Without this, a neighborhood page is
  // linked only from /communities and its parent city.
  const siblingNeighborhoods = parentCity
    ? getLinkedNeighborhoods(parentCity).filter(
        (n) => n.slug !== community.slug && getParentCity(n.slug)?.slug === parentCity.slug,
      )
    : []
  const hasPhotos = community.photos && community.photos.length > 0
  const galleryPhotos = community.photos && community.photos.length > 1
    ? community.photos.slice(1, 6)
    : []
  // Alternate which agent leads per page
  const christineOnTop = community.slug.charCodeAt(0) % 2 === 0
  const quotes = getAgentQuotes(community.slug)
  // Relocation articles: cities show their own cluster; neighborhoods borrow the parent city's.
  const articleCity = isCity ? community : parentCity
  const cityArticles = articleCity ? getArticlesByCity(articleCity.slug) : []
  const shownArticles = isCity ? cityArticles : cityArticles.slice(0, 4)
  // The one magnet this page offers. Treasure Coast communities are routed to a
  // Treasure Coast offer rather than Palm Beach County report language; a
  // neighborhood inherits its parent city's geography.
  const magnetSelection = selectMagnetForCommunity(community, articleCity?.slug ?? community.slug)
  // A city page offering the county report says so, instead of promising
  // "what homes sold for" in a town the report has no figures for.
  const countyReportCopy =
    isCity && magnetSelection === 'palm-beach-county-market-report'
      ? {
          headline: `The Palm Beach County Numbers Behind ${community.name}`,
          description: `Single-family and condo medians, days to contract and months of supply for the whole county — the baseline we start from before pulling ${community.name} sales with you. Free instant PDF.`,
        }
      : {}
  // For neighborhoods, search by parent city not the neighborhood name — Ylopo's
  // search only resolves real municipalities, not subdivision/community names
  // (e.g. searching city="Abacoa" returns zero results; it must be "Jupiter").
  const searchName = community.searchCity ?? parentCity?.name ?? community.name
  // What the listings widget on this page searches.
  const widgetCity = parentCity?.name ?? community.searchCity ?? community.name
  const widgetNeighborhood = community.ylopoLocation ?? community.name
  // A neighborhood's links search what its widget searches (lib/neighborhoodSearch).
  // One the feed cannot resolve links to the city, and its labels say so.
  const scope = isCity
    ? undefined
    : neighborhoodSearch({ slug: community.slug, name: community.name, city: widgetCity, neighborhood: widgetNeighborhood })
  // Every plain "search listings" button.
  const listingsHref = scope ? scope.url() : community.listingsSearchUrl ?? searchUrl(searchName)
  const viewAllHref = scope
    ? listingsHref
    : community.listingsSearchUrl ?? searchUrl(searchName, { minPrice: 600000 })
  // The place a search button names: the city when that is all it can search.
  const searchPlace = scope?.citywide ? widgetCity : community.name
  const heroHeading = community.heroHeading ?? `${community.name} Real Estate`
  // A city whose listings the feed cannot isolate (listingsNote) sends every
  // search button to the question form instead of an empty or mixed search.
  const noFeed = isCity && !!community.listingsNote
  const searchLinkProps = noFeed
    ? { href: '#ask' }
    : { href: listingsHref, target: '_blank', rel: 'noopener noreferrer' }
  const heroSearchLabel = noFeed
    ? `Ask for ${community.name} Listings`
    : scope?.citywide
      ? `Search all ${widgetCity} listings`
      : community.heroSearchLabel ?? `Search ${community.name} Listings`
  const sisterSiteBlock = community.sisterSite ? (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-600">
        {community.sisterSite.eyebrow}
      </p>
      <h2 className="mt-1 font-serif text-2xl font-semibold text-slate-900">
        {community.sisterSite.heading}
      </h2>
      <p className="mt-2 text-sm leading-7 text-slate-500">{community.sisterSite.intro}</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {community.sisterSite.links.map((link) => (
          <ExtLink
            key={link.url}
            href={link.url}
            className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:border-gold-500/40 hover:shadow-card-hover"
          >
            <p className="text-sm font-semibold leading-6 text-slate-900 transition group-hover:text-gold-600">
              {link.label}
            </p>
            {link.sublabel && (
              <p className="mt-1 text-xs leading-5 text-slate-500">{link.sublabel}</p>
            )}
            <span className="mt-2 inline-block text-xs font-semibold text-gold-600">Explore →</span>
          </ExtLink>
        ))}
      </div>
    </div>
  ) : null

  const heroSecondary = community.heroSecondaryCta ?? { label: 'Talk to an Agent', href: '/contact' }

  // Mirrors the rendered FAQ block above. Emitted only when the community
  // actually has FAQs, so pages without them are unchanged.
  const faqSchema = community.faqs?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: community.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a },
        })),
      }
    : null

  // Mirrors the visible breadcrumb nav (Home / Communities / parent city / page).
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { name: 'Home', item: SITE_URL },
      { name: 'Communities', item: `${SITE_URL}/communities` },
      ...(parentCity ? [{ name: parentCity.name, item: `${SITE_URL}/communities/${parentCity.slug}` }] : []),
      { name: community.name, item: `${SITE_URL}/communities/${community.slug}` },
    ].map((crumb, i) => ({ '@type': 'ListItem', position: i + 1, ...crumb })),
  }

  // Freshness signal for pages that record when their content last changed.
  const webPageSchema = community.dateModified
    ? {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        '@id': `${SITE_URL}/communities/${community.slug}`,
        url: `${SITE_URL}/communities/${community.slug}`,
        name: community.metaTitle ?? `${community.name} Real Estate | DO Homes Group`,
        dateModified: community.dateModified,
      }
    : null

  // A plain way to ask a question without choosing a download. It never sits
  // above a page's listings (docs/community-page-standard.md); on a city page it
  // follows the recent sales and the seller section.
  const inquiry = (
    <section id="ask" className={`scroll-mt-24 px-6 sm:px-8 ${isCity ? 'pt-10' : 'pt-14'}`} aria-labelledby="community-inquiry-heading">
      <div className="mx-auto grid max-w-7xl gap-8 rounded-3xl border border-slate-200 bg-white p-7 shadow-card sm:p-9 lg:grid-cols-[1fr_minmax(0,28rem)] lg:items-start">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-600">
            Ask Us
          </p>
          <h2
            id="community-inquiry-heading"
            className="mt-2 font-serif text-2xl font-semibold text-slate-900 sm:text-3xl"
          >
            Questions About {community.name}?
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
            Tell us what you are weighing and we will reply, usually the same day: recent sales,
            what is for sale now, HOA and club details, or whether {community.name} fits at all.
            No account, no obligation.
          </p>
        </div>
        <ContactForm
          ctaPlacement="community-inline"
          pageName={community.name}
          idPrefix="community-inquiry"
          messagePlaceholder={`What would you like to know about ${community.name}?`}
        />
      </div>
    </section>
  )

  return (
    <div className="min-h-screen bg-white">
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c') }}
      />
      {webPageSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema).replace(/</g, '\\u003c') }}
        />
      )}

      {/* ── Hero ──────────────────────────────────────────────────── */}
      {hasPhotos ? (
        <section className="relative h-[72vh] min-h-[520px] overflow-hidden">
          {/* Hero image */}
          {/* The LCP element. A raw <img> served the original upload (up to 13.9 MB
              on Ibis, 3.7 MB on Boca Raton); next/image resizes it to the viewer. */}
          <Image
            src={community.photos![0]}
            alt={`${community.name} real estate`}
            fill
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
            className="object-cover"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent" />
          {community.photoCredits?.[0] && (
            <span className="absolute bottom-2 right-3 rounded bg-black/50 px-1.5 py-0.5 text-[10px] text-white/80">{community.photoCredits[0]}</span>
          )}

          {/* Content */}
          <div className="absolute inset-0 flex flex-col justify-end px-6 pb-12 sm:px-8">
            <div className="mx-auto w-full max-w-7xl">
              {/* Breadcrumb */}
              <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-xs text-white/80">
                <Link href="/" className="transition hover:text-white">Home</Link>
                <span aria-hidden="true">/</span>
                <Link href="/communities" className="transition hover:text-white">Communities</Link>
                {parentCity && (
                  <>
                    <span aria-hidden="true">/</span>
                    <Link href={`/communities/${parentCity.slug}`} className="transition hover:text-white">
                      {parentCity.name}
                    </Link>
                  </>
                )}
                <span aria-hidden="true">/</span>
                <span aria-current="page" className="text-white/90">{community.name}</span>
              </nav>

              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-gold-200">
                {community.type} · {community.region}
              </p>
              <h1 className="mt-2 font-serif text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
                {heroHeading}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-white/80 sm:text-lg">
                {community.description}
              </p>
              <div className="mt-7 flex flex-wrap gap-4">
                <ExtLink
                  {...searchLinkProps}
                  className="inline-flex items-center rounded-full bg-gold-500 px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-gold-600"
                >
                  {heroSearchLabel} →
                </ExtLink>
                <Link
                  href={heroSecondary.href}
                  className="inline-flex items-center rounded-full border border-white/40 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
                >
                  {heroSecondary.label}
                </Link>
              </div>
              {!isCity && (
                <a href="#listings" className="mt-4 inline-block text-sm font-semibold text-white underline underline-offset-4 hover:text-gold-200">
                  View {community.name} homes for sale ↓
                </a>
              )}
            </div>
          </div>
        </section>
      ) : (
        <section className="bg-gradient-to-br from-sky-50 via-blue-50 to-white px-6 py-16 sm:px-8 sm:py-20">
          <div className="mx-auto max-w-7xl">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-slate-500">
              <Link href="/" className="hover:text-gold-600">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/communities" className="hover:text-gold-600">Communities</Link>
              {parentCity && (
                <>
                  <span aria-hidden="true">/</span>
                  <Link href={`/communities/${parentCity.slug}`} className="hover:text-gold-600">
                    {parentCity.name}
                  </Link>
                </>
              )}
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="text-slate-700">{community.name}</span>
            </nav>

            <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:items-start">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-gold-600">
                  {community.type} · {community.region}
                </p>
                <h1 className="mt-3 font-serif text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl">
                  {heroHeading}
                </h1>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
                  {community.description}
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <ExtLink
                    {...searchLinkProps}
                    className="inline-flex items-center rounded-full bg-gold-500 px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-gold-600"
                  >
                    {heroSearchLabel} →
                  </ExtLink>
                  <Link
                    href={heroSecondary.href}
                    className="inline-flex items-center rounded-full border border-slate-300 px-7 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-gold-500 hover:text-gold-600"
                  >
                    {heroSecondary.label}
                  </Link>
                </div>
                {!isCity && (
                  <a href="#listings" className="mt-4 inline-block text-sm font-semibold text-slate-700 underline underline-offset-4 hover:text-gold-600">
                    View {community.name} homes for sale ↓
                  </a>
                )}
              </div>

              {/* Sidebar CTA */}
              <aside className="hidden lg:block">
                <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-card">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-600">
                    Ready to buy or sell?
                  </p>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    Get a personalized market consultation from Christine or John — same-day response guaranteed.
                  </p>
                  <div className="mt-5 space-y-3">
                    <ExtLink
                      {...searchLinkProps}
                      className="flex w-full items-center justify-center rounded-full bg-gold-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-gold-600"
                    >
                      {noFeed ? `Ask for ${searchPlace} Listings` : scope?.citywide ? `Search ${searchPlace} Listings` : 'Search Listings'}
                    </ExtLink>
                    <Link
                      href="/contact"
                      className="flex w-full items-center justify-center rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-gold-500 hover:text-gold-600"
                    >
                      Contact Us
                    </Link>
                  </div>
                  <div className="mt-6 border-t border-slate-100 pt-5 space-y-3">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Christine Dekant</p>
                      <a href="tel:+15617787042" className="mt-0.5 block text-sm text-slate-500 transition hover:text-gold-600">
                        (561) 778-7042
                      </a>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">John Oliver</p>
                      <a href="tel:+15617863630" className="mt-0.5 block text-sm text-slate-500 transition hover:text-gold-600">
                        (561) 786-3630
                      </a>
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>
      )}

      {/* ── Live Listings ─────────────────────────────────────────── */}
      <section id={isCity ? undefined : 'listings'} className={`scroll-mt-24 px-6 pb-2 sm:px-8 ${isCity ? 'pt-14' : 'pt-10'}`}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-600">Live MLS Data</p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-slate-900 sm:text-3xl">
                {isCity && getYlopoCitySearch(community.name)
                  ? `${community.name} Single-Family Homes for Sale`
                  : `Homes for Sale in ${community.name}`}
              </h2>
            </div>
            {!noFeed && (
              <ExtLink
                href={viewAllHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-gold-600 transition hover:text-gold-700"
              >
                {scope?.citywide ? `View all ${widgetCity} listings →` : 'View all listings →'}
              </ExtLink>
            )}
          </div>
          <YlopoInit city={isCity ? community.name : widgetCity} />
          {noFeed ? (
            // The feed cannot separate this city's listings, so say so instead of
            // showing an empty or mixed search (communities.ts listingsNote).
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
              <p className="max-w-3xl text-sm leading-7 text-slate-700 sm:text-base">{community.listingsNote}</p>
              <a href="#ask" className="mt-4 inline-block text-sm font-semibold text-gold-600 underline-offset-4 hover:underline">
                Ask us for the current {community.name} listings →
              </a>
            </div>
          ) : isCity ? (
            <YlopoResultsWidget city={community.name} />
          ) : (
            <NeighborhoodListings
              key={community.slug}
              slug={community.slug}
              name={community.name}
              city={widgetCity}
              neighborhood={widgetNeighborhood}
              // Abacoa's townhome villages sell under the widget's $600K default, so it hid them.
              minPrice={ABACOA_VILLAGES.has(community.slug) || LOW_FLOOR_NEIGHBORHOODS.has(community.slug) ? 400000 : undefined}
              searchHref={listingsHref}
              searchLabel={scope?.citywide ? `Search all ${widgetCity} listings` : `Open the full ${community.name} search`}
            />
          )}

          {community.savedSearches && community.savedSearches.length > 0 && (
            <div className="mt-8">
              <CitySearchButtons
                eyebrow="Start Your Search"
                heading={`Popular Searches in ${community.name}`}
                searches={community.savedSearches}
              />
            </div>
          )}

          {/* Similar-priced neighborhoods. Abacoa's villages roll up to the Abacoa page;
              every other community rolls up to its own city page. */}
          {community.similarNeighborhoods && community.similarNeighborhoods.length > 0 && (() => {
            const similar = community.similarNeighborhoods!
              .map(s => communities.find(c => c.slug === s))
              .filter(Boolean) as import('@/lib/communities').CommunityItem[]
            const groupSlug = ABACOA_VILLAGES.has(community.slug)
              ? 'abacoa'
              : community.region.toLowerCase().replace(/\s+/g, '-')
            const group = communities.find(c => c.slug === groupSlug)
            return similar.length > 0 ? (
              <div className="mt-10">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-600">
                  Similar Pricing{group ? ` in ${group.name}` : ''}
                </p>
                <h3 className="mt-1 font-serif text-xl font-semibold text-slate-900">
                  {group ? `Other ${group.name} Neighborhoods to Consider` : 'Other Neighborhoods to Consider'}
                </h3>
                <div className="mt-4 flex flex-wrap gap-3">
                  {similar.map(n => (
                    <Link
                      key={n.slug}
                      href={`/communities/${n.slug}`}
                      className="inline-flex flex-col rounded-2xl border border-slate-200 bg-white px-5 py-3.5 shadow-card transition hover:-translate-y-0.5 hover:border-gold-500/40 hover:shadow-card-hover"
                    >
                      <span className="text-sm font-semibold text-slate-900">{n.name}</span>
                      {n.priceRanges?.[0] && (
                        <span className="mt-0.5 text-xs font-medium text-gold-600">{n.priceRanges[0].range}</span>
                      )}
                    </Link>
                  ))}
                  {group && (
                    <Link
                      href={`/communities/${group.slug}`}
                      className="inline-flex items-center rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3.5 text-sm font-semibold text-slate-500 transition hover:border-gold-500/40 hover:text-gold-600"
                    >
                      All of {group.name} →
                    </Link>
                  )}
                </div>
              </div>
            ) : null
          })()}
        </div>
      </section>

      {/* City pages: what sold, then the seller path, then the question form. */}
      {isCity && <CitySold city={community.name} slug={community.slug} />}
      {isCity && <CitySeller city={community.name} slug={community.slug} />}
      {inquiry}

      {/* ── Main content ───────────────────────────────────────────── */}
      <section className="px-6 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[1fr_320px] lg:items-start">
            <div className="space-y-14">

              {/* Overview */}
              <div>
                <h2 className="font-serif text-2xl font-semibold text-slate-900 sm:text-3xl">
                  About {community.name}
                </h2>
                <p className="mt-4 leading-8 text-slate-600">{community.overview}</p>
                {(isHubClub(community.slug) || community.slug === 'jupiter' || community.slug === 'palm-beach-gardens') && (
                  <p className="mt-4">
                    <Link href={HUB_PATH} className="font-semibold text-gold-600 underline-offset-4 hover:underline">
                      Compare Palm Beach County country club communities →
                    </Link>
                  </p>
                )}
              </div>

              {/* Place explainer — only for communities whose county, boundaries
                  or name genuinely confuse buyers in search (see PlaceNote). */}
              {community.placeNotes && community.placeNotes.length > 0 && (
                <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-7 sm:p-9">
                  <div className="space-y-7">
                    {community.placeNotes.map((note) => (
                      <div key={note.heading}>
                        <h2 className="font-serif text-xl font-semibold text-slate-900 sm:text-2xl">
                          {note.heading}
                        </h2>
                        <p className="mt-3 leading-8 text-slate-600">{note.body}</p>
                        {note.links && note.links.length > 0 && (
                          <div className="mt-4 flex flex-wrap gap-2">
                            {note.links.map((l) => (
                              <Link
                                key={l.href}
                                href={l.href}
                                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-gold-500/50 hover:text-gold-600"
                              >
                                {l.label}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {!isCity && sisterSiteBlock}

              {/* Dated local news with a buyer's read on each item */}
              {community.whatsNew && community.whatsNew.length > 0 && (
                <WhatsNew cityName={community.name} items={community.whatsNew} updated={community.dateModified} />
              )}


              {/* Agent blurb — top */}
              <AgentBlurb
                name={christineOnTop ? 'Christine Dekant' : 'John Oliver'}
                credentials={christineOnTop ? 'REALTOR® · RENE · GRI · CLA' : 'REALTOR® · ABR · RENE · RSPS · SRS'}
                photo={christineOnTop ? '/images/christine.jpg' : '/images/john.jpg'}
                phone={christineOnTop ? '(561) 778-7042' : '(561) 786-3630'}
                phoneHref={christineOnTop ? 'tel:+15617787042' : 'tel:+15617863630'}
                quote={christineOnTop ? quotes.christineQuote : quotes.johnQuote}
              />

              {/* Sub-Neighborhoods */}
              {community.subNeighborhoods && community.subNeighborhoods.length > 0 && (
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-slate-900">Neighborhoods Within {community.name}</h2>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {community.subNeighborhoods.map((n) => (
                      <div key={n.name} className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                        <p className="font-semibold text-slate-900">{n.name}</p>
                        <p className="mt-1.5 text-sm leading-6 text-slate-600">{n.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Highlights */}
              {community.highlights && community.highlights.length > 0 && (
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-slate-900">
                    Why {community.name}?
                  </h2>
                  <ul className="mt-5 space-y-3">
                    {community.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-3">
                        <span className="mt-1 flex-shrink-0 text-gold-500">
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                            <path d="M13.485 3.515a1 1 0 0 1 0 1.414l-7 7a1 1 0 0 1-1.414 0l-3-3a1 1 0 1 1 1.414-1.414L6 9.808l6.293-6.293a1 1 0 0 1 1.192 0z" />
                          </svg>
                        </span>
                        <span className="text-sm leading-7 text-slate-600">{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Photo Gallery */}
              {galleryPhotos.length > 0 && (
                <div>
                  <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-gold-600">
                    A Look at {community.name}
                  </p>

                  {/* Desktop bento grid (4+ photos) */}
                  {galleryPhotos.length >= 4 && (
                    <div className="hidden overflow-hidden rounded-2xl md:grid md:h-[460px] md:grid-cols-3 md:grid-rows-2 md:gap-1.5">
                      <div className="relative col-span-1 row-span-2 overflow-hidden">
                        <Image
                          src={galleryPhotos[0]}
                          alt={`${community.name} 1`}
                          fill
                          sizes="(min-width: 1280px) 420px, 33vw"
                          className="object-cover transition duration-500 hover:scale-105"
                        />
                      </div>
                      {galleryPhotos.slice(1, 5).map((src, i) => (
                        <div key={i} className="relative overflow-hidden">
                          <Image
                            src={src}
                            alt={`${community.name} ${i + 2}`}
                            fill
                            sizes="(min-width: 1280px) 420px, 33vw"
                            className="object-cover transition duration-500 hover:scale-105"
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Desktop simple row (1–3 photos) */}
                  {galleryPhotos.length < 4 && (
                    <div className="hidden gap-1.5 overflow-hidden rounded-2xl md:flex md:h-[340px]">
                      {galleryPhotos.map((src, i) => (
                        <div key={i} className="relative flex-1 overflow-hidden">
                          <Image
                            src={src}
                            alt={`${community.name} ${i + 1}`}
                            fill
                            sizes="(min-width: 1280px) 420px, 33vw"
                            className="object-cover transition duration-500 hover:scale-105"
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Mobile 2-col grid */}
                  <div className="grid grid-cols-2 gap-1.5 overflow-hidden rounded-2xl md:hidden">
                    {galleryPhotos.slice(0, 4).map((src, i) => (
                      <div key={i} className="relative aspect-[4/3] overflow-hidden">
                        <Image
                          src={src}
                          alt={`${community.name} ${i + 1}`}
                          fill
                          sizes="50vw"
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>

                  {community.photoNote && (
                    <p className="mt-3 text-xs text-slate-500">{community.photoNote}</p>
                  )}
                </div>
              )}

              {/* Video tour */}
              {community.video && (
                <CommunityVideo video={community.video} communityName={community.name} />
              )}

              {/* Lifestyle */}
              {community.lifestyle && (
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-slate-900">The {community.name} Lifestyle</h2>
                  <p className="mt-4 leading-8 text-slate-600">{community.lifestyle}</p>
                </div>
              )}

              {/* What Locals Love */}
              {community.localLoves && community.localLoves.length > 0 && (
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-slate-900">What Locals Love</h2>
                  <ul className="mt-5 space-y-3">
                    {community.localLoves.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="mt-1 flex-shrink-0 text-gold-500">
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                            <path d="M13.485 3.515a1 1 0 0 1 0 1.414l-7 7a1 1 0 0 1-1.414 0l-3-3a1 1 0 1 1 1.414-1.414L6 9.808l6.293-6.293a1 1 0 0 1 1.192 0z" />
                          </svg>
                        </span>
                        <span className="text-sm leading-7 text-slate-600">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Quick Search Shortcuts */}
              {community.hasMembershipCommunities && (
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-slate-900">Quick Property Searches</h2>
                  <p className="mt-2 text-sm text-slate-500">Filtered searches for the most common buyer requests in {community.name}.</p>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <ExtLink href={searchUrl(searchName, { propertyTypes: ['condo'], minPrice: 450000 })} target="_blank" rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-card transition hover:border-gold-500/40 hover:shadow-card-hover">
                      <div>
                        <p className="font-semibold text-slate-900">Condos & Townhomes</p>
                        <p className="text-xs text-slate-500">$450K+ · All condo listings</p>
                      </div>
                      <span className="text-gold-600">→</span>
                    </ExtLink>
                    <ExtLink href={searchUrl(searchName, { amenities: [MEMBERSHIP_AMENITY] })} target="_blank" rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-card transition hover:border-gold-500/40 hover:shadow-card-hover">
                      <div>
                        <p className="font-semibold text-slate-900">Membership Communities</p>
                        <p className="text-xs text-slate-500">Golf clubs · Country clubs · Private communities</p>
                      </div>
                      <span className="text-gold-600">→</span>
                    </ExtLink>
                    <ExtLink href={searchUrl(searchName, { amenities: [SENIOR_AMENITY] })} target="_blank" rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-card transition hover:border-gold-500/40 hover:shadow-card-hover">
                      <div>
                        <p className="font-semibold text-slate-900">55+ Active Adult</p>
                        <p className="text-xs text-slate-500">Age-restricted communities</p>
                      </div>
                      <span className="text-gold-600">→</span>
                    </ExtLink>
                    <ExtLink href={searchUrl(searchName, { minPrice: 600000 })} target="_blank" rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-card transition hover:border-gold-500/40 hover:shadow-card-hover">
                      <div>
                        <p className="font-semibold text-slate-900">All Homes $600K+</p>
                        <p className="text-xs text-slate-500">Every active listing above $600K</p>
                      </div>
                      <span className="text-gold-600">→</span>
                    </ExtLink>
                  </div>
                </div>
              )}

              {/* Price Ranges */}
              {community.priceRanges && community.priceRanges.length > 0 && (
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-slate-900">
                    {community.name} Home Prices
                  </h2>
                  <p className="mt-2 text-sm text-slate-500">Typical price ranges by home type in today's market.</p>
                  <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200">
                    {community.priceRanges.map((pr, i) => (
                      <ExtLink
                        key={pr.type}
                        href={(scope?.url ?? ((f: Parameters<typeof searchUrl>[1]) => searchUrl(searchName, f)))({ minPrice: pr.minPrice, maxPrice: pr.maxPrice, amenities: pr.amenities, propertyTypes: pr.propertyTypes })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center justify-between px-6 py-4 transition hover:bg-gold-50 ${
                          i % 2 === 0 ? 'bg-white' : 'bg-slate-50'
                        }`}
                      >
                        <span className="text-sm font-medium text-slate-700">{pr.type}</span>
                        <span className="text-sm font-semibold text-gold-600">{pr.range} →</span>
                      </ExtLink>
                    ))}
                  </div>
                  <p className="mt-3 text-xs text-slate-500">
                    Ranges are approximate and reflect current market conditions. Contact us for a precise valuation.
                  </p>
                  {community.priceNote && (
                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {community.priceNote.lead}
                      <ExtLink
                        href={community.priceNote.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-gold-600 underline underline-offset-2 transition hover:text-gold-700"
                      >
                        {community.priceNote.linkText}
                      </ExtLink>
                      {community.priceNote.tail}
                    </p>
                  )}
                  <ExtLink
                    {...searchLinkProps}
                    className="mt-4 inline-flex text-sm font-semibold text-gold-600 transition hover:text-gold-700"
                  >
                    {noFeed ? 'Ask for current listings →' : 'Browse active listings →'}
                  </ExtLink>
                </div>
              )}

              {/* Neighborhoods */}
              {linkedNeighborhoods.length > 0 && (
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-slate-900">
                    Neighborhoods & Communities in {community.name}
                  </h2>
                  <p className="mt-2 text-sm leading-7 text-slate-500">
                    Explore the featured neighborhoods and gated communities within {community.name}.
                    Each community has its own character, amenity set, and price profile.
                  </p>
                  {(() => {
                    const card = (n: CommunityItem, grouped: boolean) => {
                      const Name = grouped ? 'h4' : 'h3'
                      return (
                        <Link
                          key={n.slug}
                          href={`/communities/${n.slug}`}
                          className="group flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition hover:-translate-y-0.5 hover:border-gold-500/40 hover:shadow-card-hover"
                        >
                          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-600">
                            {n.typeLabel ?? n.type}
                          </p>
                          <Name className="text-base font-semibold text-slate-900 group-hover:text-gold-600 transition">
                            {n.name}
                          </Name>
                          <p className="text-sm leading-6 text-slate-500">{n.description}</p>
                          <span className="mt-auto text-sm font-semibold text-gold-600 transition group-hover:text-gold-700">
                            Explore {n.name} →
                          </span>
                        </Link>
                      )
                    }
                    // Cities with many guides list them under headings (communities.ts
                    // neighborhoodGroups); the rest keep one list.
                    const groups = getNeighborhoodGroups(community)
                    if (!groups) {
                      return <div className="mt-6 grid gap-5 sm:grid-cols-2">{linkedNeighborhoods.map((n) => card(n, false))}</div>
                    }
                    return groups.map((g) => (
                      <div key={g.label} className="mt-8">
                        <h3 className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">
                          {g.label} <span className="font-normal text-slate-500">({g.items.length})</span>
                        </h3>
                        <div className="mt-4 grid gap-5 sm:grid-cols-2">{g.items.map((n) => card(n, true))}</div>
                        {g.more && (
                          <p className="mt-4 text-sm">
                            <Link href={g.more.href} className="font-semibold text-gold-600 transition hover:text-gold-700 hover:underline">{g.more.label} →</Link>
                          </p>
                        )}
                      </div>
                    ))
                  })()}
                </div>
              )}

              {/* Sister-site hand-off (e.g. WPB → CondoWPB.com). Cities show it here;
                  neighborhoods show it straight after the overview. */}
              {isCity && sisterSiteBlock}

              {/* Schools & Education: links only, see docs/schools-education.md */}
              <SchoolsEducation slug={community.slug} parentCitySlug={parentCity?.slug} variant="inline" />

              {/* Hospitals */}
              {community.hospitals && community.hospitals.length > 0 && (
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-slate-900">Nearby Hospitals</h2>
                  <div className="mt-5 space-y-3">
                    {community.hospitals.map((h) => (
                      <div key={h.name} className="flex items-start gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-5">
                        <div>
                          <ExtLink href={h.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-gold-600 transition hover:text-gold-700 hover:underline">
                            {h.name} ↗
                          </ExtLink>
                          {h.note && <p className="mt-1 text-sm text-slate-500">{h.note}</p>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Commute Times + Map */}
              {(community.commuteTimes?.length || community.lat) && (
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-slate-900">Commute & Connectivity</h2>
                  {community.commuteTimes && community.commuteTimes.length > 0 && (
                    <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200">
                      {community.commuteTimes.map((c, i) => (
                        <div key={c.destination} className={`flex items-center justify-between px-6 py-3.5 ${i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}>
                          <span className="text-sm text-slate-700">{c.destination}</span>
                          <span className="text-sm font-semibold text-gold-600">{c.time}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  {community.lat && community.lng && (
                    <div className="mt-6">
                      <p className="mb-3 text-sm text-slate-500">Airports, Brightline, and Tri-Rail near {community.name}</p>
                      <TransportMapWrapper lat={community.lat} lng={community.lng} cityName={community.name} />
                    </div>
                  )}
                </div>
              )}

              {/* Outdoor Activities */}
              {community.outdoorActivities && community.outdoorActivities.length > 0 && (
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-slate-900">Parks & Outdoor Activities</h2>
                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {community.outdoorActivities.map((item) => (
                      <li key={item} className="text-sm leading-7 text-slate-600">· {item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Paddle guides — offered only for the towns those guides actually
                  cover; the component returns null everywhere else. */}
              <PaddleCommunityLink slug={community.slug} name={community.name} />

              {/* Dining */}
              {community.dining && community.dining.length > 0 && (
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-slate-900">Local Dining</h2>
                  <ul className="mt-5 space-y-2">
                    {community.dining.map((item) => (
                      <li key={item} className="text-sm leading-7 text-slate-600">· {item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Hidden Gems */}
              {community.hiddenGems && community.hiddenGems.length > 0 && (
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-slate-900">Hidden Gems</h2>
                  <ul className="mt-5 space-y-3">
                    {community.hiddenGems.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="mt-1 flex-shrink-0 text-gold-500">✦</span>
                        <span className="text-sm leading-7 text-slate-600">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Lead-magnet CTA. Mobile only: the desktop sidebar card is
                  sticky, so an in-content copy of the same offer sat beside it
                  on screen. Placed this far down so a phone reader meets it
                  after the substance of the page, not before it. */}
              <LeadMagnetCTA
                selection={magnetSelection}
                {...countyReportCopy}
                variant="inline"
                pageCategory="community"
                className="lg:hidden"
              />

              {/* Key Links */}
              {community.keyLinks && community.keyLinks.length > 0 && (
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-slate-900">Local Resources & Links</h2>
                  {(() => {
                    const categories = [...new Set(community.keyLinks!.map(l => l.category))]
                    return (
                      <div className="mt-6 space-y-6">
                        {categories.map(cat => (
                          <div key={cat}>
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">{cat}</p>
                            <div className="mt-3 grid gap-2 sm:grid-cols-2">
                              {community.keyLinks!.filter(l => l.category === cat).map(link => (
                                <ExtLink
                                  key={link.url}
                                  href={link.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-gold-500/40 hover:bg-white hover:text-gold-600"
                                >
                                  {link.label}
                                  <span className="ml-2 flex-shrink-0 text-slate-500">↗</span>
                                </ExtLink>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )
                  })()}
                </div>
              )}

              {/* FAQs — rendered plainly and mirrored into FAQPage JSON-LD
                  further down so the answers are eligible for rich results. */}
              {community.faqs && community.faqs.length > 0 && (
                <div id="faqs" className="scroll-mt-28">
                  <h2 className="font-serif text-2xl font-semibold text-slate-900">
                    Frequently Asked Questions About {community.name}
                  </h2>
                  <dl className="mt-6 space-y-5">
                    {community.faqs.map((faq) => (
                      <div
                        key={faq.q}
                        className="rounded-2xl border border-slate-100 bg-slate-50 p-5"
                      >
                        <dt className="font-semibold text-slate-900">{faq.q}</dt>
                        <dd className="mt-2 text-sm leading-7 text-slate-600">{faq.a}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}


              {/* Quick Facts */}
              <div>
                <h2 className="font-serif text-2xl font-semibold text-slate-900">
                  Market Snapshot
                </h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {community.quickFacts.map((fact) => (
                    <div key={fact.label} className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
                        {fact.label}
                      </p>
                      <p className="mt-2 text-sm leading-7 text-slate-600">{fact.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Agent blurb — bottom */}
              <AgentBlurb
                name={christineOnTop ? 'John Oliver' : 'Christine Dekant'}
                credentials={christineOnTop ? 'REALTOR® · ABR · RENE · RSPS · SRS' : 'REALTOR® · RENE · GRI · CLA'}
                photo={christineOnTop ? '/images/john.jpg' : '/images/christine.jpg'}
                phone={christineOnTop ? '(561) 786-3630' : '(561) 778-7042'}
                phoneHref={christineOnTop ? 'tel:+15617863630' : 'tel:+15617787042'}
                quote={christineOnTop ? quotes.johnQuote : quotes.christineQuote}
              />

              {/* Market Trends — omitted where Ylopo has no single-family data,
                  rather than rendering a heading over an empty box. */}
              {(() => {
                const base = isCity ? community.name : (parentCity?.name ?? community.name)
                const trends = marketTrendsCity(base)
                if (!trends) return null
                return (
                  <MarketTrendsBlock
                    city={trends.city}
                    heading="Market Trends"
                    // What the widget shows was checked against its own feed (Dec 2026): the
                    // headline count and median are Altos Research's single-family figures for
                    // active listings; condos are tracked separately and not shown.
                    caption={`${
                      trends.substituted
                        ? `Data for ${trends.city}, FL, the closest market with full single-family coverage. ${base} is not reported separately. `
                        : ''
                    }Single-family homes only, all price ranges: active listings and asking prices by month over the last 12 months, from Altos Research through our search provider. Asking prices are not sale prices${isCity ? '; the recent closings above are from the MLS' : ''}.`}
                    frameClassName="mt-6"
                  />
                )
              })()}

              {/* Relocation guides */}
              {shownArticles.length > 0 && articleCity && (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-600">Relocation Guides</p>
                  <h2 className="mt-1 font-serif text-2xl font-semibold text-slate-900">
                    Living in {articleCity.name}: Guides & Insights
                  </h2>
                  <p className="mt-2 text-sm leading-7 text-slate-500">
                    Everything we tell our own buyers about {articleCity.name} — cost of living, best
                    neighborhoods, pros and cons, and local favorites.
                  </p>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {shownArticles.map((a) => (
                      <Link
                        key={a.slug}
                        href={`/blog/${a.slug}`}
                        className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:border-gold-500/40 hover:shadow-card-hover"
                      >
                        <p className="text-sm font-semibold leading-6 text-slate-900 transition group-hover:text-gold-600">
                          {a.h1}
                        </p>
                        <span className="mt-2 inline-block text-xs font-semibold text-gold-600">Read the guide →</span>
                      </Link>
                    ))}
                  </div>
                  {!isCity && cityArticles.length > shownArticles.length && (
                    <Link
                      href={`/communities/${articleCity.slug}`}
                      className="mt-4 inline-flex text-sm font-semibold text-gold-600 transition hover:text-gold-700"
                    >
                      All {articleCity.name} guides →
                    </Link>
                  )}
                </div>
              )}

              {/* Parent city link (neighborhood pages only) */}
              {parentCity && (
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-600">
                    Part of {parentCity.name}
                  </p>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {community.name} is a community within {parentCity.name}. Explore the full {parentCity.name} market for context on pricing, schools, and lifestyle.
                  </p>
                  <Link
                    href={`/communities/${parentCity.slug}`}
                    className="mt-4 inline-flex text-sm font-semibold text-gold-600 transition hover:text-gold-700"
                  >
                    Explore {parentCity.name} →
                  </Link>
                  {siblingNeighborhoods.length > 0 && (
                    <div className="mt-6 border-t border-slate-200 pt-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
                        Other communities in {parentCity.name}
                      </p>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {siblingNeighborhoods.map((n) => (
                          <li key={n.slug}>
                            <Link
                              href={`/communities/${n.slug}`}
                              className="inline-flex rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 transition hover:border-gold-500/40 hover:text-gold-600"
                            >
                              {n.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Sticky sidebar (desktop) */}
            <aside className="hidden lg:block">
              <div className="sticky top-24 space-y-6">
                <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-card">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-600">
                    Your Local Experts
                  </p>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    Our team knows {community.name} inside and out. Tell us what you're looking for
                    and we'll send you matching homes as they come on the market.
                  </p>
                  <div className="mt-5 space-y-3">
                    <ExtLink
                      {...searchLinkProps}
                      className="flex w-full items-center justify-center rounded-full bg-gold-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-gold-600"
                    >
                      {noFeed ? `Ask for ${searchPlace} Listings` : scope?.citywide ? `Search ${searchPlace} Listings` : 'Search Listings'}
                    </ExtLink>
                    <Link
                      href="/contact"
                      className="flex w-full items-center justify-center rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-gold-500 hover:text-gold-600"
                    >
                      Contact Us
                    </Link>
                  </div>
                  <div className="mt-6 border-t border-slate-100 pt-5 space-y-4">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Christine Dekant</p>
                      <p className="text-xs text-slate-500">REALTOR® · RENE · GRI · CLA</p>
                      <a href="tel:+15617787042" className="mt-1 block text-sm text-slate-500 transition hover:text-gold-600">
                        (561) 778-7042
                      </a>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">John Oliver</p>
                      <p className="text-xs text-slate-500">REALTOR® · ABR · RENE · RSPS · SRS</p>
                      <a href="tel:+15617863630" className="mt-1 block text-sm text-slate-500 transition hover:text-gold-600">
                        (561) 786-3630
                      </a>
                    </div>
                  </div>
                </div>

                {/* Lead-magnet card */}
                <LeadMagnetCTA
                  selection={magnetSelection}
                  {...countyReportCopy}
                  variant="sidebar"
                  pageCategory="community"
                />

                {/* Nearby communities */}
                {isCity && (
                  <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-600">
                      Nearby Communities
                    </p>
                    <ul className="mt-4 space-y-2">
                      {cities
                        .filter((c) => c.slug !== community.slug)
                        .slice(0, 6)
                        .map((c) => (
                          <li key={c.slug}>
                            <Link
                              href={`/communities/${c.slug}`}
                              className="text-sm text-slate-600 transition hover:text-gold-600"
                            >
                              {c.name} →
                            </Link>
                          </li>
                        ))}
                    </ul>
                    <Link
                      href="/communities"
                      className="mt-4 block text-xs font-semibold text-gold-600 transition hover:text-gold-700"
                    >
                      All Communities →
                    </Link>
                  </div>
                )}

                <Link
                  href="/communities"
                  className="block text-sm text-slate-500 transition hover:text-slate-600"
                >
                  ← All Communities
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Mobile CTA */}
      <section className="px-6 pb-16 lg:hidden sm:px-8">
        <div className="mx-auto max-w-7xl rounded-3xl border border-slate-200 bg-white p-7 shadow-card">
          <div className="space-y-3">
            <ExtLink
              {...searchLinkProps}
              className="flex w-full items-center justify-center rounded-full bg-gold-500 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-gold-600"
            >
              {noFeed ? `Ask for ${searchPlace} Listings →` : `Search ${searchPlace} Listings →`}
            </ExtLink>
            <Link
              href="/contact"
              className="flex w-full items-center justify-center rounded-full border border-slate-200 px-5 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-gold-500 hover:text-gold-600"
            >
              Talk to an Agent
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom search banner */}
      <section className="bg-gradient-to-br from-gold-700 to-gold-500 px-6 py-16 sm:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-white">
            {searchPlace} Listings
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-white sm:text-4xl">
            Ready to Find Your Home?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white">
            {noFeed
              ? `Ask us for the current ${searchPlace} listings, checked against the town limits. Or call us and we'll hand-pick homes that match your criteria.`
              : `Browse all active MLS listings in ${searchPlace} — updated daily. Or call us and we'll hand-pick homes that match your criteria.`}
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <ExtLink
              {...searchLinkProps}
              className="inline-flex items-center rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-gold-700 shadow transition hover:bg-blue-50"
            >
              {noFeed ? `Ask for ${searchPlace} Listings` : `Search ${searchPlace} Listings`}
            </ExtLink>
            <a
              href="tel:+15617837733"
              className="inline-flex items-center rounded-full border border-white/40 px-8 py-3.5 text-sm font-semibold text-white transition hover:border-white/80 hover:bg-white/10"
            >
              Call (561) 783-7733
            </a>
          </div>
        </div>
      </section>

      {/* Compliance / buyer-verification note */}
      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-6 pb-16">
          <p className="text-xs leading-6 text-slate-500">
            Community details on this page — including pricing, availability, HOA and membership fees,
            amenities, and school assignments — change frequently and are provided for informational
            purposes only. The best community depends on your individual goals, budget, lifestyle, and
            housing preferences. We encourage buyers to visit neighborhoods personally, consult official
            public safety and crime resources, confirm school boundaries with the appropriate school
            district, and independently verify any information important to their home search. DO Homes
            Group at Premier Brokers International is committed to Equal Housing Opportunity.
          </p>
        </div>
      </section>
    </div>
  )
}

function AgentBlurb({
  name, credentials, photo, phone, phoneHref, quote,
}: {
  name: string; credentials: string; photo: string; phone: string; phoneHref: string; quote: string
}) {
  return (
    <div className="flex gap-6 rounded-3xl border border-slate-200 bg-white p-7 shadow-card">
      <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-2xl">
        <Image src={photo} alt={name} fill className="object-cover object-top" sizes="80px" />
      </div>
      <div className="flex flex-col justify-center gap-2">
        <div>
          <p className="font-semibold text-slate-900">{name}</p>
          <p className="text-xs text-gold-600">{credentials}</p>
        </div>
        <p className="text-sm leading-7 text-slate-600 italic">"{quote}"</p>
        <ExtLink href={phoneHref} className="text-sm font-semibold text-gold-600 transition hover:text-gold-700">
          {phone}
        </ExtLink>
      </div>
    </div>
  )
}
