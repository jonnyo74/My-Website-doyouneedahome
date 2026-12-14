import ExtLink from '@/components/ExtLink'
import SoldListings from '@/components/clubCommunity/SoldListings'
import { CITY_SOLD_MIN_PRICE, citySoldConfig, citySoldScope } from '@/lib/citySold'

// "Recently Sold Homes in {city}" on a city page. The cards are read from the
// MLS feed in the visitor's browser when the list nears the screen, so a new
// closing appears with no edit. Source, scope, floor and price type are stated
// above the cards (lib/citySold.ts).

export default function CitySold({ city, slug }: { city: string; slug: string }) {
  const config = citySoldConfig(city, slug)
  const floor = `$${CITY_SOLD_MIN_PRICE.toLocaleString('en-US')}`
  return (
    <section id="sold" className="scroll-mt-24 px-6 pt-14 sm:px-8" aria-labelledby="city-sold-heading">
      <div className="mx-auto max-w-7xl">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-600">Live MLS feed · Closed sales</p>
            <h2 id="city-sold-heading" className="mt-1 font-serif text-2xl font-semibold text-slate-900 sm:text-3xl">
              Recently Sold Homes in {city}
            </h2>
          </div>
          <ExtLink href={config.fullSearchUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-gold-600 transition hover:text-gold-700">
            See every recent sale →
          </ExtLink>
        </div>
        <p className="mb-6 max-w-3xl text-sm leading-7 text-slate-600">
          The most recent closings from {floor}, read from the MLS through our search feed each time this page
          opens: every home type, labeled where the MLS record names one. Prices are closed sale prices, not asking
          prices. {citySoldScope(city)}
        </p>
        <SoldListings
          config={config}
          community={city}
          fullSearchUrl={config.fullSearchUrl}
          noun={`sales from ${floor}`}
          deferUntilVisible
          emptyAction={
            <p className="mt-3">
              <a href="#ask" className="font-semibold text-gold-600 underline-offset-4 hover:underline">
                Ask us about recent {city} sales
              </a>
            </p>
          }
        />
      </div>
    </section>
  )
}
