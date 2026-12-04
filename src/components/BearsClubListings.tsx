'use client'

import AbacoaListings from '@/components/AbacoaListings'
import { BEARS_SCOPE } from '@/lib/bearsClubScope'

/**
 * The scoped MLS feed for The Bear's Club. Reuses the Abacoa listings wrapper
 * (loading, results, verified-empty and feed-unavailable states), as the other
 * club pages do.
 */
export default function BearsClubListings({ children }: { children: React.ReactNode }) {
  return (
    <AbacoaListings
      slug={BEARS_SCOPE.slug}
      scope={BEARS_SCOPE}
      noun="homes"
      areaNote="The Bear’s Club, Jupiter"
      inquiryType="listing-alerts"
      submitLabel="Request Property Alerts"
    >
      {children}
    </AbacoaListings>
  )
}
