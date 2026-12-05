'use client'

import { useEffect, useState } from 'react'
import ClubInquiry from '@/components/clubCommunity/ClubInquiry'
import type { ClubInquiryType } from '@/lib/clubInquiry'

const TYPES: ClubInquiryType[] = [
  'club-options',
  'membership-fees',
  'membership-check',
  'private-showing',
  'boat-fit',
  'listing-alerts',
]

/**
 * The comparison page's one inquiry form. The reader ticks the clubs they are
 * weighing, and the names travel with the message to the CRM. Any link with
 * `data-club="<slug>"` ticks that club on the way down to the form.
 */
export default function ClubShortlistInquiry({
  community,
  clubs,
}: {
  community: string
  clubs: { slug: string; name: string }[]
}) {
  const [picked, setPicked] = useState<string[]>([])

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const slug = (e.target as Element | null)?.closest?.('[data-club]')?.getAttribute('data-club')
      if (slug && clubs.some((c) => c.slug === slug)) {
        setPicked((prev) => (prev.includes(slug) ? prev : [...prev, slug]))
      }
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [clubs])

  const names = clubs.filter((c) => picked.includes(c.slug)).map((c) => c.name)

  return (
    <div>
      <fieldset className="mb-5">
        <legend className="mb-2 text-xs font-medium text-slate-600">
          Clubs you are weighing <span className="text-slate-500">(Optional)</span>
        </legend>
        <ul className="grid max-h-52 gap-x-4 gap-y-1 overflow-y-auto rounded-xl border border-slate-300 p-3 sm:grid-cols-2">
          {clubs.map((c) => (
            <li key={c.slug}>
              <label className="flex cursor-pointer items-start gap-2 py-1 text-sm leading-5 text-slate-800">
                <input
                  type="checkbox"
                  checked={picked.includes(c.slug)}
                  onChange={(e) =>
                    setPicked((prev) => (e.target.checked ? [...prev, c.slug] : prev.filter((s) => s !== c.slug)))
                  }
                  className="mt-0.5 h-4 w-4 flex-shrink-0 accent-navy-950"
                />
                {c.name}
              </label>
            </li>
          ))}
        </ul>
      </fieldset>
      <ClubInquiry
        community={community}
        defaultType="club-options"
        types={TYPES}
        messagePrefix={names.length ? `Clubs being compared: ${names.join(', ')}.` : undefined}
      />
    </div>
  )
}
