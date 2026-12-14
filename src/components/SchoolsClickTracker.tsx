'use client'

import { useEffect } from 'react'
import { trackEvent } from '@/lib/analytics'

/**
 * Counts clicks on the Schools & Education links (GreatSchools, the district
 * locator, the private school directory) with one delegated listener, so the
 * section itself stays a server component. A link opts in with
 * data-schools-link; the community slug comes from data-schools-slug. Sends
 * only those labels and the page path: no query text or personal data.
 * Rendered once per page, inside the section (which itself renders once).
 */
export default function SchoolsClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[data-schools-link]')
      if (!link) return
      trackEvent('schools_resource_click', {
        link: link.getAttribute('data-schools-link') ?? '',
        community: link.getAttribute('data-schools-slug') ?? '',
        page_path: window.location.pathname,
      })
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return null
}
