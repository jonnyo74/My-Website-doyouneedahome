import ExtLink from '@/components/ExtLink'
import Image from 'next/image'
import Link from 'next/link'
import { agents } from '@/lib/agents'
import type { AgentQuotes } from '@/lib/agentQuotes'
import { HUB_PATH } from '@/lib/countryClubs'

/**
 * Who stands behind a community guide. Names, designations and license
 * numbers come from lib/agents, the same record the team page uses. It makes
 * no claim about club membership or past sales in the community.
 */
export default function ReviewedBy({
  community,
  reviewed,
  authorNote,
  quotes,
  /** Off on the comparison page itself. */
  compareLink = true,
  /** The club and association disclaimer. Off where there is no club to disclaim. */
  clubNote = true,
}: {
  community: string
  /** Leave out to drop the "last reviewed" sentence. */
  reviewed?: string
  /** A line about the author, in small type under the review sentence. Leave out for none. */
  authorNote?: string
  /** Each agent's own words about the community, shown on their card. */
  quotes?: AgentQuotes
  compareLink?: boolean
  clubNote?: boolean
}) {
  const quoteFor: Record<string, string | undefined> = { john: quotes?.johnQuote, christine: quotes?.christineQuote }
  return (
    <div>
      <p className="max-w-3xl leading-8 text-slate-600">
        This guide to {community} {reviewed ? 'was researched and is kept by' : 'is written and kept up to date by'} John Oliver and Christine Dekant of DO Homes
        Group, licensed Florida real estate agents with Premier Brokers International. We work as buyer’s and
        seller’s agents across northern Palm Beach County.
        {clubNote ? ' We are not affiliated with the club or the associations, and nothing here speaks for them.' : ''}
        {reviewed ? ` Last reviewed ${reviewed}.` : ''}
      </p>
      {authorNote && <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600">{authorNote}</p>}
      {compareLink && (
        <p className="mt-4 text-sm">
          <Link href={HUB_PATH} className="font-semibold text-gold-600 underline-offset-4 hover:underline">
            Weighing other clubs? Compare Palm Beach County country club communities →
          </Link>
        </p>
      )}
      <ul className="mt-8 grid gap-5 md:grid-cols-2">
        {agents.map((a) => (
          <li key={a.slug} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
            <div className="flex items-center gap-5">
              <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-full bg-slate-100">
                <Image src={a.photo} alt={a.name} fill sizes="80px" className={`object-cover ${a.photoPosition}`} />
              </div>
              <div className="min-w-0">
                <p className="font-serif text-xl font-semibold text-slate-900">{a.name}</p>
                <p className="text-sm text-slate-600">
                  {a.title} · {a.credentials.join(' · ')}
                </p>
                <p className="mt-1 text-xs text-slate-500">Florida license #{a.license} · Premier Brokers International</p>
                <p className="mt-2 text-sm">
                  <ExtLink href={a.phoneHref} className="font-semibold text-slate-900 hover:underline">{a.phone}</ExtLink>
                  <span className="text-slate-400"> · </span>
                  <Link href="/team" className="font-semibold text-gold-600 hover:underline">Profile</Link>
                </p>
              </div>
            </div>
            {quoteFor[a.slug] && (
              <blockquote className="mt-4 border-l-2 border-report-gold pl-4 text-sm leading-7 text-slate-700">
                “{quoteFor[a.slug]}”
              </blockquote>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
