'use client'

import AbacoaListings from '@/components/AbacoaListings'
import { EASTPOINTE_LEAD_CTA, EASTPOINTE_SCOPE } from '@/lib/eastpointeScope'

/**
 * The scoped listings block for Eastpointe: the Abacoa listings wrapper
 * (loading, results, verified-empty and feed-unavailable states) with this
 * community's own scope, as the BallenIsles and Admirals Cove pages do.
 */
export default function EastpointeListings({ children }: { children: React.ReactNode }) {
  return (
    <AbacoaListings
      slug={EASTPOINTE_SCOPE.slug}
      scope={EASTPOINTE_SCOPE}
      areaNote="Eastpointe, Palm Beach Gardens"
      submitLabel={EASTPOINTE_LEAD_CTA}
    >
      {children}
    </AbacoaListings>
  )
}
