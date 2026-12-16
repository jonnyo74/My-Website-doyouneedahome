import { card } from '@/components/clubCommunity/ui'

/**
 * A guide section's point cards. With a `heading` (GuideSection.pointsHeading, e.g.
 * "What to check" on the estates guides) a small heading sits directly above the
 * cards and each card title steps down a level under it. Without one the markup is
 * exactly what every guide rendered before the heading existed.
 */
export default function GuidePoints({ points, heading }: { points: { title: string; text: string }[]; heading?: string }) {
  const Title = heading ? 'h4' : 'h3'
  const list = (
    <ul className={`${heading ? 'mt-4' : 'mt-8'} grid gap-5 md:grid-cols-2 lg:grid-cols-3`}>
      {points.map((p) => (
        <li key={p.title} className={card}>
          <Title className="font-serif text-lg font-semibold text-slate-900">{p.title}</Title>
          <p className="mt-2 text-sm leading-7 text-slate-600">{p.text}</p>
        </li>
      ))}
    </ul>
  )
  if (!heading) return list
  return (
    <>
      <h3 className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">{heading}</h3>
      {list}
    </>
  )
}
