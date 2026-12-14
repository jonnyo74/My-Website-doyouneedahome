// Shared shape for the source-backed neighborhood guides rendered by
// components/LocalGuideLanding. Each community supplies its own sections in its
// own order: a condominium, a historic district and an estate community do not
// answer the same buyer questions.

import type { AbacoaScope } from '../abacoaScopes.ts'
import type { SoldConfig } from '../communitySold.ts'

export interface GuidePhoto {
  src: string
  width: number
  height: number
  alt: string
  caption?: string
  /** Who took it. Printed on the image. */
  credit: string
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
}

export interface GuideDirectory {
  /** "village", "neighborhood" */
  noun: string
  entries: GuideDirectoryEntry[]
  note?: string
}

export interface GuideSection {
  id: string
  /** Jump-link label. Leave out to keep the section off the jump bar. */
  nav?: string
  eyebrow: string
  title: string
  paragraphs?: string[]
  points?: { title: string; text: string }[]
  table?: { label: string; head: string[]; rows: string[][]; note?: string }
  photos?: GuidePhoto[]
  directory?: GuideDirectory
  /** Renders the shared membership-fee request block under this section (club pages). */
  membershipCta?: boolean
  links?: GuideLink[]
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
  tone: 'light' | 'strong'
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
  /** A country club page: adds the membership request type and the club comparison link. */
  club?: boolean
  /** The /communities/{citySlug} page this one belongs to. */
  citySlug: string
  cityName: string
  /** Mailing address parts for structured data. */
  locality: string
  postalCode: string
  eyebrow: string
  h1: string
  intro: string
  meta: { title: string; description: string }
  dateModified: string
  reviewedLabel: string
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
