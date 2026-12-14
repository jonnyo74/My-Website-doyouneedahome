'use client'

import { useEffect } from 'react'
import { trackEvent } from '@/lib/analytics'

// GA4 events for a community guide page. One delegated listener and one
// observer, no PII: every parameter is the community slug, a section or a
// widget state. Lead success is not tracked here: ContactForm already sends
// contact_form_success and generate_lead only after the server accepts a lead.
//
//   listing_widget_view   the active listings section scrolled into view, with
//                         the feed state (results, empty, unavailable, loading)
//   listing_empty_view    the same, when the provider confirmed zero listings
//   listing_click         a listing card in the active widget
//   view_all_listings_click  the View All link or another full-search link
//   sold_listing_click    a card or link in the recently sold section
//   listing_alert_cta_click  any "email me new listings" call to action
//   seller_cta_click      a valuation call to action
//   inquiry_cta_click     any other call to action that opens the inquiry form

export default function GuideTracker({ community }: { community: string }) {
  useEffect(() => {
    const listings = document.getElementById('listings')
    let seen = false
    const report = () => {
      const state = listings?.querySelector('[data-listing-state]')?.getAttribute('data-listing-state') ?? 'unknown'
      if (state === 'loading') return false
      trackEvent('listing_widget_view', { community, state })
      if (state === 'empty') trackEvent('listing_empty_view', { community })
      return true
    }
    let poll: ReturnType<typeof setInterval> | undefined
    const observer = listings
      ? new IntersectionObserver((entries) => {
          if (seen || !entries.some((e) => e.isIntersecting)) return
          seen = true
          observer?.disconnect()
          if (!report()) {
            let tries = 0
            poll = setInterval(() => {
              tries += 1
              if (report() || tries > 20) clearInterval(poll)
            }, 1000)
          }
        }, { threshold: 0.2 })
      : null
    if (listings) observer?.observe(listings)

    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.('a, button')
      if (!el) return
      const href = el.getAttribute('href') ?? ''
      const inquiry = el.getAttribute('data-inquiry')
      if (inquiry === 'listing-alerts') return trackEvent('listing_alert_cta_click', { community })
      if (inquiry === 'home-valuation') return trackEvent('seller_cta_click', { community, cta_location: 'community_guide' })
      if (inquiry) return trackEvent('inquiry_cta_click', { community, inquiry_type: inquiry })
      if (el.closest('#sold')) {
        if (/search\.doyouneedahome\.com|\/detail\//.test(href)) trackEvent('sold_listing_click', { community })
        return
      }
      if (el.getAttribute('data-track') === 'view-all' || (/search\.doyouneedahome\.com\/search/.test(href) && !/\/detail\//.test(href))) {
        return trackEvent('view_all_listings_click', { community })
      }
      if (el.closest('#listings') && /\/detail\//.test(href)) trackEvent('listing_click', { community })
    }
    document.addEventListener('click', onClick, true)
    return () => {
      observer?.disconnect()
      if (poll) clearInterval(poll)
      document.removeEventListener('click', onClick, true)
    }
  }, [community])
  return null
}
