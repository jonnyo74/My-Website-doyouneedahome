'use client'

import AbacoaListings from '@/components/AbacoaListings'
import { PANTHER_HOMES_SCOPE, PANTHER_LAND_SCOPE } from '@/lib/pantherNationalScope'

const FEEDS = {
  homes: { scope: PANTHER_HOMES_SCOPE, noun: 'homes' },
  homesites: { scope: PANTHER_LAND_SCOPE, noun: 'homesites' },
} as const

/**
 * One scoped MLS feed for Panther National: homes or vacant homesites. Reuses
 * the Abacoa listings wrapper (loading, results, verified-empty and
 * feed-unavailable states), as the other club pages do.
 */
export default function PantherNationalListings({ feed, children }: { feed: keyof typeof FEEDS; children: React.ReactNode }) {
  const { scope, noun } = FEEDS[feed]
  return (
    <AbacoaListings
      slug={scope.slug}
      scope={scope}
      noun={noun}
      areaNote="Panther National, Palm Beach Gardens"
      inquiryType="current-inventory"
      submitLabel="Request Current Homes & Homesites"
    >
      {children}
    </AbacoaListings>
  )
}
