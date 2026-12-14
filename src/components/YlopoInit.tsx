'use client'

import { useEffect } from 'react'

const SCRIPT_SRC = 'https://search.doyouneedahome.com/build/js/widgets-1.0.0.js'

/**
 * Ylopo's listing cards render an icon button with no name and a photo link
 * whose only text is a status badge. Give each an address-based name, read
 * from the card itself, wherever one is missing. AbacoaListings does the same
 * for its own feeds (and sets names first); this covers every other results
 * widget on the site. Idempotent: it only fills in empty names.
 */
function nameWidgetCards() {
  document.querySelectorAll<HTMLElement>('.YLOPO_resultsWidget .gallery-card-b').forEach((card) => {
    const street = card.querySelector('.gallery-card-b-address-block .layout > div')?.textContent?.trim()
    if (!street) return
    const place = card.querySelector('.gallery-card-b-address-block .locality')?.textContent?.replace(/\s+/g, ' ').trim()
    const address = place ? `${street}, ${place}` : street
    const link = card.querySelector('.gallery-card-b-image-container a')
    if (link && !link.getAttribute('aria-label')) link.setAttribute('aria-label', `${address}: view listing`)
    const toggle = card.querySelector('button.card-icon')
    if (toggle && !toggle.getAttribute('aria-label')) toggle.setAttribute('aria-label', `Map and photo for ${street}`)
  })
}

/**
 * Loads (or reloads) the Ylopo widget script once per city change so that
 * market-trends and results widget divs rendered by React are picked up.
 *
 * Intentionally no cleanup — removing the script on unmount was causing it to
 * disappear permanently after the first client-side navigation away, because
 * the layout-level Script no longer re-injects it in App Router.
 */
export default function YlopoInit({ city }: { city: string }) {
  useEffect(() => {
    ;(window as any).YLOPO_WIDGETS = { domain: 'search.doyouneedahome.com' }

    // Remove any stale copy so the new one re-runs widget discovery on load.
    document.querySelectorAll(`script[src="${SCRIPT_SRC}"]`).forEach(s => s.remove())

    const script = document.createElement('script')
    script.src = SCRIPT_SRC
    document.body.appendChild(script)
  }, [city])

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined
    const observer = new MutationObserver(() => {
      clearTimeout(timer)
      timer = setTimeout(nameWidgetCards, 50)
    })
    observer.observe(document.body, { childList: true, subtree: true })
    nameWidgetCards()
    return () => {
      clearTimeout(timer)
      observer.disconnect()
    }
  }, [])

  return null
}
