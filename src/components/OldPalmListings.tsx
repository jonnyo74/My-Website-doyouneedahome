'use client'

import AbacoaListings from '@/components/AbacoaListings'
import { OLDPALM_SCOPE } from '@/lib/oldPalmScope'

/** The scoped MLS feed for Old Palm homes, with the shared loading, empty and failure states. */
export default function OldPalmListings({ children }: { children: React.ReactNode }) {
  return (
    <AbacoaListings
      slug={OLDPALM_SCOPE.slug}
      scope={OLDPALM_SCOPE}
      noun="homes"
      areaNote="Old Palm, Palm Beach Gardens"
      inquiryType="listing-alerts"
      submitLabel="Receive New Old Palm Listings"
    >
      {children}
    </AbacoaListings>
  )
}
