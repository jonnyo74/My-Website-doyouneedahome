'use client'

import { useEffect } from 'react'
import { trackEvent } from '@/lib/analytics'

/**
 * Counts clicks on links that lead to or sit on an agent bio, sitewide, with one
 * delegated listener mounted once in the root layout. A link opts in with
 * data-bio-cta="<name>" (and optionally data-bio-agent, default john-oliver).
 * Sends the agent id, CTA name and page path only, never personal data.
 */
export default function BioClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[data-bio-cta]')
      if (!link) return
      trackEvent('bio_cta_click', {
        agent: link.getAttribute('data-bio-agent') ?? 'john-oliver',
        cta: link.getAttribute('data-bio-cta') ?? 'unknown',
        page_url: window.location.pathname,
      })
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return null
}
