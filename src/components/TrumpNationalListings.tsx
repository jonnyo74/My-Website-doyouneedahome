'use client'

import AbacoaListings from '@/components/AbacoaListings'
import { TNJ_LEAD_CTA, TNJ_SCOPE } from '@/lib/trumpNationalScope'

/**
 * The scoped listings block for Trump National Jupiter and Eagle Tree: the
 * Abacoa listings wrapper (loading, results, verified-empty and
 * feed-unavailable states) with this community's own scope.
 */
export default function TrumpNationalListings({ children }: { children: React.ReactNode }) {
  return (
    <AbacoaListings
      slug={TNJ_SCOPE.slug}
      scope={TNJ_SCOPE}
      areaNote="Eagle Tree at Trump National, Jupiter"
      submitLabel={TNJ_LEAD_CTA}
    >
      {children}
    </AbacoaListings>
  )
}
