import ExtLink from '@/components/ExtLink'
import SoldListings from '@/components/clubCommunity/SoldListings'
import InquiryLink from '@/components/clubCommunity/InquiryLink'
import { btnOutline, btnPrimary, eyebrow, h2, section, textLink, wrap } from '@/components/clubCommunity/ui'
import type { SoldConfig } from '@/lib/communitySold'

// The site-wide "Recently Sold Homes in {name}" section. Any community page can
// use it by supplying a SoldConfig (src/lib/communitySold.ts); the page decides
// where it sits. Standard order on a community page:
//   Homes for Sale in {name}  →  Recently Sold Homes in {name}  →  seller section.
//
// The six cards are read in the visitor's browser from the same IDX feed the
// site search uses, so a new closing shows up with no edit and no deploy. With
// no config (the MLS has no name for the community yet) or no closings, the
// section says so and offers a consultation. It never fills a gap with sales
// from somewhere else.

export default function CommunitySoldSection({
  config,
  name,
  id = 'sold',
  headingId = 'sold-heading',
  /** In-page link to the seller section. */
  sellHref = '#sell',
  /** Extra sentence under the intro, e.g. what the widget does and does not include. */
  scopeNote,
  /** A second link, e.g. every sale across the master community. */
  alsoLink,
  notes,
  homeNoun = 'single-family homes',
  /** Rendered after the cards: used where a community adds a second, separate list (Panther National homesites). */
  children,
}: {
  config: SoldConfig | null
  name: string
  id?: string
  headingId?: string
  sellHref?: string
  scopeNote?: string
  alsoLink?: { href: string; label: string }
  /** A caution printed on one card, keyed by MLS number. */
  notes?: Record<string, string>
  /** What the list covers, e.g. 'single-family homes and townhomes'. */
  homeNoun?: string
  children?: React.ReactNode
}) {
  const ext = { target: '_blank', rel: 'noopener noreferrer' } as const
  const consult = (
    <div className="mt-4 flex flex-col gap-3 sm:flex-row">
      <InquiryLink type="recent-sales" className={btnPrimary}>Ask about recent {name} sales</InquiryLink>
      <InquiryLink type="home-valuation" className={btnOutline}>Request your {name} home valuation</InquiryLink>
    </div>
  )

  return (
    <section id={id} className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby={headingId}>
      <div className={wrap}>
        <p className={eyebrow}>Live MLS feed · Closed sales</p>
        <h2 id={headingId} className={h2}>Recently Sold Homes in {name}</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
          The six most recent closings of {homeNoun}, newest closing date first, with the price each one sold for. The list
          reads the MLS feed behind our search each time the page opens, so a new closing appears on its own.
          {scopeNote ? ` ${scopeNote}` : ''}
        </p>

        {config ? (
          <>
            <div className="mt-6">
              <SoldListings
                config={config}
                count={6}
                community={name}
                noun="closed home sales"
                fullSearchUrl={config.fullSearchUrl}
                emptyAction={consult}
                notes={notes}
              />
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <ExtLink href={config.fullSearchUrl} {...ext} className={btnPrimary}>
                {config.fullSearchCovers ? `View Recently Sold Homes in ${config.fullSearchCovers} →` : 'View All Recently Sold Homes →'}
              </ExtLink>
              {alsoLink && <ExtLink href={alsoLink.href} {...(alsoLink.href.startsWith('/') ? {} : ext)} className={`text-sm ${textLink}`}>{alsoLink.label} →</ExtLink>}
            </div>
          </>
        ) : (
          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-7 text-slate-700">
            <p>
              {name} has no name in the MLS yet, so there are no closed sales to show. We will not stand in sales from a neighboring
              neighborhood. Ask us and we will tell you what has closed nearby and why it does or does not compare.
            </p>
            {consult}
          </div>
        )}

        {children}

        <p className="mt-6 max-w-3xl text-sm leading-7 text-slate-700">
          Selling in {name}? These closings are the comparison a buyer’s agent will bring to your price.{' '}
          <ExtLink href={sellHref} className={textLink}>See what your {name} home is worth</ExtLink>.
        </p>
        <p className="mt-3 max-w-3xl text-xs leading-6 text-slate-500">
          Sales information comes from the MLS through our IDX feed; each card names the listing office. Closed prices and dates come from MLS
          records, which can be corrected after posting. Sales made outside the MLS, such as some builder sales, do not appear. Information
          is deemed reliable but not guaranteed.
        </p>
      </div>
    </section>
  )
}
