// Shared shape for the source-backed neighborhood guides rendered by
// components/LocalGuideLanding. Each community supplies its own sections in its
// own order: a condominium, a historic district and an estate community do not
// answer the same buyer questions.

import type { AbacoaScope } from '../abacoaScopes.ts'
import type { SoldConfig } from '../communitySold.ts'
import type { ClubInquiryType } from '../clubInquiry.ts'

export interface GuidePhoto {
  src: string
  width: number
  height: number
  alt: string
  caption?: string
  /** Who took it. Printed on the image. */
  credit: string
  /** CSS object-position for the wide hero crop, e.g. 'center 65%'. Default is centered. */
  position?: string
}

export interface GuideLink {
  label: string
  href: string
  note?: string
}

export interface GuideDirectoryEntry {
  name: string
  /** Home type, used by the filter: "Condominium", "Single-family", ... */
  type: string
  /** One or two sourced facts. */
  details: string
  /** A full search kept to this village, only where its MLS names were checked. */
  searchUrl?: string
  /** Short labelled facts shown as a list on the card (a building directory). */
  facts?: { label: string; value: string }[]
  /** One photo of this entry, only where the subject was identified. */
  photo?: GuidePhoto
}

export interface GuideDirectory {
  /** "village", "neighborhood" */
  noun: string
  entries: GuideDirectoryEntry[]
  note?: string
  /** Label for the type filter, default "home type". */
  typeLabel?: string
}

export interface GuideSection {
  id: string
  /** Jump-link label. Leave out to keep the section off the jump bar. */
  nav?: string
  eyebrow: string
  title: string
  paragraphs?: string[]
  points?: { title: string; text: string }[]
  /** A small heading directly above `points` ("What to check"). Leave out for none: the points render as before. */
  pointsHeading?: string
  /** Reference material in tap-to-open panels, after the section's points. Closed by default. */
  panels?: { title: string; paragraphs?: string[]; points?: { title: string; text: string }[] }[]
  table?: { label: string; head: string[]; rows: string[][]; note?: string }
  photos?: GuidePhoto[]
  directory?: GuideDirectory
  /** Renders the shared membership-fee request block under this section (club pages). */
  membershipCta?: boolean
  links?: GuideLink[]
  /** A call to action that opens the page's inquiry form with this topic chosen. */
  inquiry?: { type: ClubInquiryType; label: string }
  /** Short line printed under the section in small type. */
  note?: string
  /** The section that carries the community map, when the page has one. */
  map?: boolean
}

export type LngLat = [number, number]

/** A shaded area drawn under the boundary, such as an airport noise contour. Not used to fit the view. */
export interface GuideMapZone {
  label: string
  rings: LngLat[][]
  /**
   * 'light' and 'strong' draw the airport-noise style (muted red). 'context' is a
   * neutral slate for a neighbouring place that carries no warning. See zoneStyle.ts.
   */
  tone: 'light' | 'strong' | 'context'
}

export interface GuideMapData {
  /** What the map shows, for assistive technology and the caption. */
  description: string
  caption: string
  attribution: string
  /** Outer rings, [lng, lat]. */
  boundary: LngLat[][]
  lines?: LngLat[][]
  points?: { label: string; detail?: string; position: LngLat; showLabel?: boolean }[]
  /** Context areas with a legend under the map. */
  zones?: GuideMapZone[]
}

export interface LocalGuide {
  slug: string
  name: string
  /** One of our agents owns here, so the page does not claim no association affiliation. */
  residentAuthor?: boolean
  /** A country club page: adds the membership request type and the club comparison link. */
  club?: boolean
  /** The /communities/{citySlug} page this one belongs to. */
  citySlug: string
  cityName: string
  /**
   * The breadcrumb between Communities and this page. Defaults to the city page.
   * `null` leaves it out, for a place that is its own municipality and belongs to
   * no city page on the site (Jupiter Island).
   */
  breadcrumbParent?: GuideLink | null
  /** Inquiry topics added to the page's form, ahead of the standard ones. */
  inquiryTypes?: ClubInquiryType[]
  /** Replaces the hero's valuation button, for pages where another request leads. */
  heroInquiry?: { type: ClubInquiryType; label: string }
  /** Mailing address parts for structured data. */
  locality: string
  postalCode: string
  eyebrow: string
  h1: string
  intro: string
  meta: { title: string; description: string }
  dateModified: string
  reviewedLabel: string
  /** One line about the author, printed in small type beside the review date. Leave out for none. */
  authorNote?: string
  /**
   * A compact facts strip in the hero, under the intro and above the buttons: 2 to 4
   * short pairs, two columns on a phone and four from `sm`. Leave out for none.
   */
  heroFacts?: { label: string; value: string }[]
  hero: GuidePhoto
  quickFacts: { label: string; value: string }[]
  /**
   * A City of West Palm Beach historic district id ("HD-12"). When set, the page's
   * listings and sales come from /api/historic-wpb-listings, matched by MLS map
   * position to the City's district boundary, and `listings.scope` and `sold` are
   * left out: the MLS names for these districts also cover homes outside them
   * (see lib/historicWpb/listings). Exactly one of the two sources is set.
   */
  historicDistrict?: string
  listings: {
    /** Name-based provider scope. Required unless `historicDistrict` is set. */
    scope?: AbacoaScope
    /** "homes", "condos" */
    noun: string
    /** Shown with name-scoped listings. District guides keep it as a record of scope; the footnote under their listings already says it. */
    areaNote: string
    intro: string
  }
  /**
   * Active vacant land: a second listings section (id="land", "Land & homesites")
   * after the first content section and before Recently Sold. Its scope asks for
   * land only and shares the homes scope's names and `within` ring (estates:
   * ESTATE_SCOPES[slug].land). Empty, it shows the listing-alert request.
   */
  land?: {
    scope: AbacoaScope
    intro: string
    /** "lots", "homesites" */
    noun: string
  }
  /** Extra full-search links that keep the community filter. */
  searches?: GuideLink[]
  /** Quick facts and jump links follow the listings, keeping the hero compact. */
  factsBelowListings?: boolean
  /** Required unless `historicDistrict` is set. */
  sold?: SoldConfig
  soldNoun: string
  soldNote?: string
  sections: GuideSection[]
  sell: { title: string; paragraphs: string[]; points: { title: string; text: string }[] }
  related: GuideLink[]
  reading: GuideLink[]
  faqs: { q: string; a: string }[]
  sources: { label: string; url: string }[]
  disclaimer: string
  map?: GuideMapData
}
