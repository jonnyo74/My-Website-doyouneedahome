'use client'

import AbacoaListings from '@/components/AbacoaListings'
import InquiryLink from '@/components/clubCommunity/InquiryLink'
import { btnPrimary } from '@/components/clubCommunity/ui'
import { LOXCLUB_SCOPE } from '@/lib/loxahatcheeClubScope'

/**
 * The club-only listings block. Reuses the Abacoa listings wrapper (loading,
 * results, verified-empty and feed-unavailable states) with the club's scope.
 * Its empty and unavailable states send the visitor to the page's one form.
 */
export default function LoxahatcheeClubListings({ children }: { children: React.ReactNode }) {
  return (
    <AbacoaListings
      slug={LOXCLUB_SCOPE.slug}
      scope={LOXCLUB_SCOPE}
      areaNote="Jupiter"
      inquiryAction={
        <div className="mt-5">
          <InquiryLink type="private-showing" className={btnPrimary}>
            Ask About Club Homes and Showings
          </InquiryLink>
        </div>
      }
    >
      {children}
    </AbacoaListings>
  )
}
