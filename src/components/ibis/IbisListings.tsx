'use client'

import AbacoaListings from '@/components/AbacoaListings'
import { IBIS_LEAD_CTA, IBIS_SCOPE } from '@/lib/ibisScope'

/**
 * The scoped listings block for Ibis. Reuses the Abacoa listings wrapper
 * (loading, results, verified-empty and feed-unavailable states) with this
 * community's own scope, as the other club pages do.
 */
export default function IbisListings({ children }: { children: React.ReactNode }) {
  return (
    <AbacoaListings slug={IBIS_SCOPE.slug} scope={IBIS_SCOPE} areaNote="The Club at Ibis, West Palm Beach" submitLabel={IBIS_LEAD_CTA}>
      {children}
    </AbacoaListings>
  )
}
