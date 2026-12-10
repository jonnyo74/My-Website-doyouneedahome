// The shape of one Avenir neighborhood page. Everything a page says that is not
// a county, registry or MLS figure lives in one of these objects, so the eight
// pages share a template but never share copy.
//
// RULES (same as lib/avenir.ts)
//  * Every fact traces to a `sources` entry or to the county / MLS datasets.
//  * `Verified` = builder, City, county or district document. `Reported` = a
//    broker, listing site or marketing page. `Open` = could not be confirmed.
//  * No drive-time promises, no appreciation talk, no commission or savings
//    claims, no school assignments, no fee that lacks a date and a source.

import type { AbacoaScope } from '../abacoaScopes'

export type Confidence = 'Verified' | 'Reported' | 'Open'

export interface Fact { label: string; value: string; confidence: Confidence }
export interface Block { heading: string; body: string }
export interface Faq { q: string; a: string }
export interface Source { label: string; url: string; used: string }

export interface Collection {
  name: string
  /** Sizes, bedrooms, stories, garage, as the builder states them. */
  detail: string
  /** current: builder shows it for sale now. historical: sold out or retired. unconfirmed: cannot tell. */
  status: 'Current' | 'Historical' | 'Unconfirmed'
  confidence: Confidence
  url?: string
}

export interface Photo { src: string; alt: string; width: number; height: number; credit: string }

export interface CostRow {
  label: string
  amount: string
  /** Always say whether the number is per month or per year. */
  period: 'per year' | 'per month' | 'one time' | 'varies'
  note?: string
  confidence: Confidence
}

export interface Amenity { name: string; text: string; scope: 'Neighborhood only' | 'Avenir community-wide' | 'Optional or paid' | 'Not included'; status?: 'Open' | 'Under construction' | 'Confirm'; /** Optional link to fuller detail, e.g. the Avenir hub amenities section. */ href?: string; hrefLabel?: string }

export interface Similar { key: string; why: string }
export interface CrossLink { href: string; label: string; text: string }

export interface HoodPage {
  /** Registry key in avenirNeighborhoods.ts. */
  key: string
  /** Route: /communities/{slug}. */
  slug: string
  name: string
  /** What the MLS and builders call it in one phrase, for the H1 and meta. */
  fullName: string
  metaTitle: string
  metaDescription: string
  /** One-sentence positioning under the H1. */
  lede: string
  /** Optional authentic photograph. Leave undefined until a real one exists. */
  photo?: Photo
  quickFacts: Fact[]
  /** Genuinely distinct editorial, written as a local advisor. */
  about: string[]
  /** What sets it apart from named Avenir neighbors. */
  versus: Block[]
  homes: { intro: string; collections: Collection[]; styles: string; lots: string; features: string; officialLinks: { label: string; url: string }[] }
  amenities: { intro: string; items: Amenity[] }
  costs: { intro: string; rows: CostRow[]; lotNote?: string; extra: Block[]; /** Filled from avenirCosts.ts when the page is built; never written in a module. */ hoaMonthly?: number; hoaAsOf?: string; clubhouseCharged?: boolean }
  /** Set when a builder is still selling here. Omit for a built-out neighborhood. */
  newConstruction?: { intro: string; points: Block[] }
  seller: { intro: string; points: Block[] }
  listings: {
    /** Provider-valid names, verified against the MLS. Null when none exist (Orchid Isles). */
    scope: AbacoaScope | null
    /** Neighborhood-specific price bands: [label, min, max]. */
    bands: [string, number | undefined, number | undefined][]
    note: string
    seniorOnly?: boolean
  }
  similar: Similar[]
  crossLinks: CrossLink[]
  faqs: Faq[]
  sources: Source[]
  notVerified: string[]
  /** The date the page's own facts were last checked. */
  reviewed: string
  reviewedIso: string
}
