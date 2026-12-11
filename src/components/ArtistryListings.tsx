'use client'

import AbacoaListings from '@/components/AbacoaListings'
import { ARTISTRY_HOMES_SCOPE } from '@/lib/artistryScope'

/**
 * The scoped MLS feed for Artistry. Reuses the Abacoa listings wrapper
 * (loading, results, verified-empty and feed-unavailable states), as the other
 * community pages do.
 */
export default function ArtistryListings({ children }: { children: React.ReactNode }) {
  return (
    <AbacoaListings
      slug={ARTISTRY_HOMES_SCOPE.slug}
      scope={ARTISTRY_HOMES_SCOPE}
      noun="homes"
      areaNote="Artistry, Palm Beach Gardens"
      inquiryType="current-inventory"
      submitLabel="Request Current Artistry Homes"
    >
      {children}
    </AbacoaListings>
  )
}
