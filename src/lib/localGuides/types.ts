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
  links?: GuideLink[]
  /** Short line printed under the section in small type. */
  note?: string
  /** The section that carries the community map, when the page has one. */
  map?: boolean
}

export type LngLat = [number, number]

export interface GuideMapData {
  /** What the map shows, for assistive technology and the caption. */
  description: string
  caption: string
  attribution: string
  /** Outer rings, [lng, lat]. */
  boundary: LngLat[][]
  lines?: LngLat[][]
  points?: { label: string; detail?: string; position: LngLat; showLabel?: boolean }[]
}

export interface LocalGuide {
  slug: string
  name: string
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
  listings: {
    scope: AbacoaScope
    /** "homes", "condos" */
    noun: string
    areaNote: string
    intro: string
  }
  /** Extra full-search links that keep the community filter. */
  searches?: GuideLink[]
  sold: SoldConfig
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
