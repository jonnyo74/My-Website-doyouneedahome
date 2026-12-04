'use client'

import AbacoaListings from '@/components/AbacoaListings'
import { FRENCHMANS_CREEK_LEAD_CTA, FRENCHMANS_CREEK_SCOPE } from '@/lib/frenchmansCreekScope'

/**
 * The scoped listings block for Frenchman's Creek: the Abacoa listings wrapper
 * (loading, results, verified-empty and feed-unavailable states) with this
 * community's own scope, as the BallenIsles and Admirals Cove pages do.
 */
export default function FrenchmansCreekListings({ children }: { children: React.ReactNode }) {
  return (
    <AbacoaListings
      slug={FRENCHMANS_CREEK_SCOPE.slug}
      scope={FRENCHMANS_CREEK_SCOPE}
      areaNote="Frenchman’s Creek, Palm Beach Gardens"
      submitLabel={FRENCHMANS_CREEK_LEAD_CTA}
    >
      {children}
    </AbacoaListings>
  )
}
