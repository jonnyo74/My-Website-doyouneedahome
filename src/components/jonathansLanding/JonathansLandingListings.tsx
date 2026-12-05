'use client'

import AbacoaListings from '@/components/AbacoaListings'
import { JL_LEAD_CTA, JL_SCOPE } from '@/lib/jonathansLandingScope'

/** The scoped listings block, using the shared loading, results, empty and failed states. */
export default function JonathansLandingListings({ children }: { children: React.ReactNode }) {
  return (
    <AbacoaListings slug={JL_SCOPE.slug} scope={JL_SCOPE} areaNote="Jonathan's Landing, Jupiter" submitLabel={JL_LEAD_CTA}>
      {children}
    </AbacoaListings>
  )
}
