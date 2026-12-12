'use client'

import ExtLink from '@/components/ExtLink'
import { useEffect, useState } from 'react'
import ContactForm from '@/components/ContactForm'
import YlopoResultsWidget, { resultsWidgetSearch } from '@/components/YlopoResultsWidget'
import { trackEvent } from '@/lib/analytics'

// The listings widget for a neighborhood page, with something to show when the
// feed has no homes for it. Ylopo renders an empty box and gives no signal, so
// this asks the provider the widget's own search and swaps in an alert request
// only when the answer is zero rows. A failed or slow request changes nothing.

let callbackSeq = 0

interface Props {
  slug: string
  name: string
  city: string
  neighborhood: string
  minPrice?: number
  searchHref: string
  searchLabel: string
}

export default function NeighborhoodListings({ slug, name, city, neighborhood, minPrice, searchHref, searchLabel }: Props) {
  const [empty, setEmpty] = useState(false)
  const [formOpen, setFormOpen] = useState(false)
  // Byte-for-byte the widget's search, so the two share the provider's cache.
  const search = JSON.stringify(resultsWidgetSearch({ city, neighborhood, minPrice }))

  useEffect(() => {
    const callback = `__neighborhoodProbe${callbackSeq++}`
    const w = window as unknown as Record<string, unknown>
    const script = document.createElement('script')
    w[callback] = (rows: unknown) => setEmpty(Array.isArray(rows) && rows.length === 0)
    script.src =
      'https://portal.ylopo.com/api/1.0/listings?partyWebsite=search.doyouneedahome.com' +
      `&s=${encodeURIComponent(search)}&callback=${callback}`
    script.async = true
    document.body.appendChild(script)
    return () => {
      w[callback] = () => {}
      script.remove()
    }
  }, [search])

  return (
    <>
      {/* The widget stays mounted at full width: Ylopo sizes itself from its container. */}
      <div className={empty ? 'h-0 overflow-hidden opacity-0' : ''} {...(empty ? { inert: true, 'aria-hidden': true } : {})}>
        <YlopoResultsWidget city={city} neighborhood={neighborhood} minPrice={minPrice} />
      </div>

      {empty && (
        <div role="status" className="rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center">
          <h3 className="font-serif text-xl font-semibold text-slate-900">No listings to show for {name} right now</h3>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-7 text-slate-600">
            Tell us what you are looking for and we will send you matching homes as they come up.
          </p>
          {formOpen ? (
            <div className="mx-auto mt-6 max-w-md rounded-2xl border border-slate-200 bg-white p-5 text-left">
              <ContactForm
                ctaPlacement="community-inline"
                pageName={name}
                idPrefix={`alert-${slug}`}
                inquiryType="listing-alerts"
                initialMessage={`Please send me new listing alerts for ${name}.`}
                submitLabel="Request Listing Alerts"
              />
            </div>
          ) : (
            <div className="mt-5 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  setFormOpen(true)
                  trackEvent('listing_alert_cta_click', { scope: slug })
                }}
                className="inline-flex items-center rounded-full bg-gold-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-gold-600"
              >
                Request listing alerts
              </button>
              <ExtLink
                href={searchHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-gold-600 transition hover:text-gold-700"
              >
                {searchLabel} →
              </ExtLink>
            </div>
          )}
        </div>
      )}
    </>
  )
}
