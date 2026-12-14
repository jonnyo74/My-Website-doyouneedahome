'use client'

import { useEffect } from 'react'
import { trackEvent } from '@/lib/analytics'

/**
 * Counts clicks on the home page's discovery links (featured communities,
 * research tiles, lifestyle searches) with one delegated listener. A link
 * opts in with data-home-section and data-home-item. Sends only those two
 * labels: no URL, query or personal data.
 */
export default function HomeClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[data-home-section]')
      if (!link) return
      trackEvent('home_research_click', {
        section: link.getAttribute('data-home-section') ?? '',
        item: link.getAttribute('data-home-item') ?? '',
      })
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return null
}
