'use client'

import AbacoaListings from '@/components/AbacoaListings'
import InquiryLink from '@/components/clubCommunity/InquiryLink'
import { btnPrimary } from '@/components/clubCommunity/ui'
import { JCC_LEAD_CTA, JCC_SCOPE } from '@/lib/jupiterCountryClubScope'

/**
 * The community-only listings block. Reuses the Abacoa listings wrapper
 * (loading, results, verified-empty and feed-unavailable states) with this
 * community's scope. Its empty and unavailable states send the visitor to the
 * page's one form.
 */
export default function JupiterCountryClubListings({ children }: { children: React.ReactNode }) {
  return (
    <AbacoaListings
      slug={JCC_SCOPE.slug}
      scope={JCC_SCOPE}
      areaNote="Jupiter"
      inquiryAction={
        <div className="mt-5">
          <InquiryLink type="listing-alerts" className={btnPrimary}>
            {JCC_LEAD_CTA}
          </InquiryLink>
        </div>
      }
    >
      {children}
    </AbacoaListings>
  )
}
