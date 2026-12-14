import ExtLink from '@/components/ExtLink'
import Link from 'next/link'
import type { WhatsNewItem } from '@/lib/communities'

/**
 * Dated local-news roundup for a city page: headline, a short plain-English
 * read on what it means for a buyer, and where the news came from. Always
 * rendered newest first regardless of the order the items are stored in.
 */

// Noon UTC so the calendar date can't roll back a day in any US zone.
// Month-only dates ('2026-08') render as "Aug 2026" rather than a made-up day.
function formatDate(iso: string) {
  const monthOnly = iso.length === 7
  return new Date(`${monthOnly ? `${iso}-01` : iso}T12:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    ...(monthOnly ? {} : { day: 'numeric' as const }),
    timeZone: 'UTC',
  })
}

/** Newest items shown up front; the rest fold away so the section stays short on phones. */
const VISIBLE = 3

/**
 * The heading promises recent news, so an item older than this is not shown
 * (it stays in lib/communities as a record). When nothing is left the section
 * disappears rather than presenting year-old news as new. Evaluated when the
 * page is built, which happens on every deploy.
 */
const MAX_AGE_DAYS = 365
const isCurrent = (item: WhatsNewItem, now = Date.now()) =>
  now - new Date(`${item.date.length === 7 ? `${item.date}-01` : item.date}T12:00:00Z`).getTime() <= MAX_AGE_DAYS * 864e5

function NewsItem({ item }: { item: WhatsNewItem }) {
  return (
    <li className="rounded-2xl border border-slate-200 bg-white p-6">
      <time dateTime={item.date} className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
        {formatDate(item.date)}
      </time>
      <h3 className="mt-2 font-serif text-lg font-semibold text-slate-900">{item.headline}</h3>
      <p className="mt-2 leading-7 text-slate-600">{item.take}</p>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
        <span className="text-slate-500">
          Source:{' '}
          {item.source.url ? (
            <ExtLink
              href={item.source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-gold-600 transition hover:text-gold-700"
            >
              {item.source.name}
            </ExtLink>
          ) : (
            <span className="font-medium text-slate-700">{item.source.name}</span>
          )}
        </span>
        {item.link && (
          <Link href={item.link.href} className="font-semibold text-gold-600 transition hover:text-gold-700">
            {item.link.label} →
          </Link>
        )}
      </div>
    </li>
  )
}

export default function WhatsNew({
  cityName,
  items,
  updated,
}: {
  cityName: string
  items: WhatsNewItem[]
  /** ISO date the section was last reviewed — shown to readers. */
  updated?: string
}) {
  const current = items.filter((item) => isCurrent(item))
  if (current.length === 0) return null
  const sorted = [...current].sort((a, b) => b.date.localeCompare(a.date))
  const shown = sorted.slice(0, VISIBLE)
  const older = sorted.slice(VISIBLE)

  return (
    <section aria-labelledby="whats-new-heading">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-gold-600">Local News</p>
      <h2 id="whats-new-heading" className="mt-1 font-serif text-2xl font-semibold text-slate-900 sm:text-3xl">
        What&apos;s New in {cityName}
      </h2>
      <p className="mt-2 text-sm text-slate-500">
        Recent news and what it means if you&apos;re buying here, newest first.
        {updated && <> Last updated <time dateTime={updated}>{formatDate(updated)}</time>.</>}
      </p>
      <ol className="mt-6 space-y-4">
        {shown.map((item) => (
          <NewsItem key={`${item.date}-${item.headline}`} item={item} />
        ))}
      </ol>
      {/* Native disclosure: no JavaScript, and the folded items stay in the HTML for search. */}
      {older.length > 0 && (
        <details className="group mt-4">
          <summary className="inline-flex cursor-pointer list-none items-center gap-2 rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-gold-500 hover:text-gold-600 [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">More {cityName} news ({older.length})</span>
            <span className="hidden group-open:inline">Show less</span>
            <span aria-hidden="true" className="transition group-open:rotate-180">▾</span>
          </summary>
          <ol start={VISIBLE + 1} className="mt-4 space-y-4">
            {older.map((item) => (
              <NewsItem key={`${item.date}-${item.headline}`} item={item} />
            ))}
          </ol>
        </details>
      )}
    </section>
  )
}
