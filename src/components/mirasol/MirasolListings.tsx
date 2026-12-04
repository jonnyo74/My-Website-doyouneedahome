'use client'

import AbacoaListings from '@/components/AbacoaListings'
import { MIRASOL_LEAD_CTA, MIRASOL_SCOPE } from '@/lib/mirasolScope'

/** The Mirasol listings block: loading, results, verified-empty and feed-unavailable states. */
export default function MirasolListings({ children }: { children: React.ReactNode }) {
  return (
    <AbacoaListings slug={MIRASOL_SCOPE.slug} scope={MIRASOL_SCOPE} areaNote="Mirasol, Palm Beach Gardens" submitLabel={MIRASOL_LEAD_CTA}>
      {children}
    </AbacoaListings>
  )
}
