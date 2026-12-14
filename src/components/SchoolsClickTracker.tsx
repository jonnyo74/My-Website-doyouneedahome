'use client'

import { useEffect } from 'react'
import { trackEvent } from '@/lib/analytics'
// Same id as SCHOOLS_SECTION_ID in SchoolsEducation.tsx; not imported, so the
// card's module stays out of the browser bundle. A test keeps the two in step.
const SCHOOLS_SECTION_ID = 'schools-education'

/**
 * Counts clicks on the Schools & Education card on community pages, with one
 * delegated listener so the card itself stays a server component.
 *
 * - `school_directory_click`: the link to this site's private school directory,
 *   with the area it opens at.
 * - `outbound_school_click`: GreatSchools or a school district's locator.
 *
 * Clicks out to individual schools from the directory are already counted there
 * (`private_school_outbound`). Nothing about the visitor is sent.
 */
export default function SchoolsClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.(`#${SCHOOLS_SECTION_ID} a[href]`)
      if (!link) return
      const href = link.getAttribute('href') ?? ''
      const page_url = window.location.pathname
      if (href.startsWith('/private-schools')) {
        const area = href.split('#')[1]
        trackEvent('school_directory_click', { page_url, ...(area ? { area } : {}) })
        return
      }
      if (!/^https?:/.test(href)) return
      const resource = /greatschools\.org/.test(href) ? 'greatschools' : 'district_locator'
      trackEvent('outbound_school_click', { resource, page_url })
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return null
}
