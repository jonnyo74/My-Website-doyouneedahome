'use client'

import { useEffect, useState } from 'react'
import ClubInquiry from '@/components/clubCommunity/ClubInquiry'
import type { ClubInquiryType } from '@/lib/clubInquiry'
import { LIFESTYLES, type Lifestyle } from '@/lib/estates/hub'

const TYPES: ClubInquiryType[] = ['listing-alerts', 'private-consultation', 'private-showing']

const legendCls = 'mb-2 text-xs font-medium text-slate-600'
const listCls = 'grid gap-x-4 gap-y-1 rounded-xl border border-slate-300 p-3 sm:grid-cols-2'
const labelCls = 'flex cursor-pointer items-start gap-2 py-1 text-sm leading-5 text-slate-800'
const boxCls = 'mt-0.5 h-4 w-4 flex-shrink-0 accent-navy-950'

/**
 * The estates hub's one inquiry form, built like the country club hub's
 * ClubShortlistInquiry. The reader ticks the communities they are weighing and
 * the kinds of estate living that fit; the browser sends slugs and keys in
 * `interests`, and the server turns the recognised ones into `Community:` and
 * `Lifestyle:` tags (lib/estates/leadTags). The names also travel as the first
 * line of the message. Any link with `data-estate="<slug>"` (the table's "Ask
 * us" cells) ticks that community on the way down to the form.
 *
 * A comparison page passes `preselected` (the communities it compares, ticked
 * from the start) and `source` (its title, the first words of the lead note, so
 * the note shows where the lead came from). `community` stays the hub's lead
 * name, which is what lets the server read the picks (leadTags.ts).
 */
export default function EstatesShortlistInquiry({
  community,
  communities,
  preselected = [],
  source,
}: {
  community: string
  communities: { slug: string; name: string }[]
  preselected?: string[]
  source?: string
}) {
  const [picked, setPicked] = useState<string[]>(() => preselected.filter((s) => communities.some((c) => c.slug === s)))
  const [lifestyles, setLifestyles] = useState<Lifestyle[]>([])

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const slug = (e.target as Element | null)?.closest?.('[data-estate]')?.getAttribute('data-estate')
      if (slug && communities.some((c) => c.slug === slug)) {
        setPicked((prev) => (prev.includes(slug) ? prev : [...prev, slug]))
      }
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [communities])

  const names = communities.filter((c) => picked.includes(c.slug)).map((c) => c.name)
  const interests =
    picked.length || lifestyles.length
      ? {
          ...(picked.length > 0 && { communities: communities.filter((c) => picked.includes(c.slug)).map((c) => c.slug).join(',') }),
          ...(lifestyles.length > 0 && { lifestyles: LIFESTYLES.filter((l) => lifestyles.includes(l.key)).map((l) => l.key).join(',') }),
        }
      : undefined

  return (
    <div>
      <fieldset className="mb-4">
        <legend className={legendCls}>
          Communities you are weighing <span className="text-slate-500">(Optional)</span>
        </legend>
        <ul className={listCls}>
          {communities.map((c) => (
            <li key={c.slug}>
              <label className={labelCls}>
                <input
                  type="checkbox"
                  checked={picked.includes(c.slug)}
                  onChange={(e) =>
                    setPicked((prev) => (e.target.checked ? [...prev, c.slug] : prev.filter((s) => s !== c.slug)))
                  }
                  className={boxCls}
                />
                {c.name}
              </label>
            </li>
          ))}
        </ul>
      </fieldset>
      <fieldset className="mb-5">
        <legend className={legendCls}>
          The kind of estate living you want <span className="text-slate-500">(Optional)</span>
        </legend>
        <ul className={listCls}>
          {LIFESTYLES.map((l) => (
            <li key={l.key}>
              <label className={labelCls}>
                <input
                  type="checkbox"
                  checked={lifestyles.includes(l.key)}
                  onChange={(e) =>
                    setLifestyles((prev) => (e.target.checked ? [...prev, l.key] : prev.filter((k) => k !== l.key)))
                  }
                  className={boxCls}
                />
                {l.label}
              </label>
            </li>
          ))}
        </ul>
      </fieldset>
      <ClubInquiry
        community={community}
        defaultType="listing-alerts"
        types={TYPES}
        interests={interests}
        messagePrefix={[source, names.length ? `Communities being compared: ${names.join(', ')}.` : ''].filter(Boolean).join(' ') || undefined}
      />
    </div>
  )
}
