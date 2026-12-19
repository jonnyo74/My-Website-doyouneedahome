import Link from 'next/link'
import { AUTHORS, type AuthorId } from '@/lib/authors'

interface Props {
  author: AuthorId
  funFact: string
}

export default function LocalExpertNote({ author, funFact }: Props) {
  const person = AUTHORS[author]

  return (
    <aside className="my-10 flex gap-4 rounded-2xl border border-sky-100 bg-gradient-to-br from-sky-50 via-blue-50 to-white p-5 sm:p-6">
      {/* Headshot */}
      <div className="shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={person.photo}
          alt={person.name}
          className="h-14 w-14 rounded-full object-cover object-top ring-2 ring-sky-200 sm:h-16 sm:w-16"
        />
      </div>

      {/* Content */}
      <div className="min-w-0">
        <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-sky-600">
          Local Expert Note
        </p>
        <p className="text-sm leading-relaxed text-slate-700">{funFact}</p>
        <p className="mt-2 text-xs font-medium text-slate-500">
          — <Link href={person.bioHref} data-bio-cta="article-byline" data-bio-agent={author} className="underline decoration-slate-300 underline-offset-2 hover:text-slate-700">{person.name}</Link>, {person.title}
        </p>
      </div>
    </aside>
  )
}
