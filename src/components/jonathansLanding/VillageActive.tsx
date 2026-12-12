'use client'

import ExtLink from '@/components/ExtLink'
import { asPrice, useActiveListings, villageRows } from './activeListings'

const link = 'font-semibold text-gold-600 underline-offset-4 hover:underline'

/** What is for sale in one village right now, from the live feed. */
export default function VillageActive({ slug, name, searchUrl }: { slug: string; name: string; searchUrl?: string }) {
  const view = useActiveListings()
  if (!searchUrl) {
    return <p className="text-sm text-slate-600">The listing feed has no village name for {name} yet. Ask us to watch it for you.</p>
  }
  const all = (
    <ExtLink href={searchUrl} target="_blank" rel="noopener noreferrer" className={link} aria-label={`Open the ${name} search`}>
      Open the {name} search →
    </ExtLink>
  )
  if (view.state !== 'ready') {
    return (
      <p className="text-sm text-slate-600" aria-live="polite">
        {view.state === 'loading' ? 'Checking the MLS feed… ' : 'The live count did not load. '}
        {all}
      </p>
    )
  }
  const rows = villageRows(view.rows, slug, name) ?? []
  return (
    <div className="text-sm text-slate-700">
      <p className="font-semibold text-slate-900">
        {rows.length === 0 ? 'No active listing filed under this village just now' : `${rows.length} active ${rows.length === 1 ? 'listing' : 'listings'} now`}
      </p>
      {rows.length > 0 && (
        <ul className="mt-2 space-y-2">
          {rows.slice(0, 3).map((r) => (
            <li key={String(r.mlsNumber ?? r.id)}>
              <ExtLink href={`https://search.doyouneedahome.com/search/detail/${r.id}`} target="_blank" rel="noopener noreferrer" className={link}>
                {asPrice(r.price) ?? 'Price on request'} · {r.address?.fullStreetAddress}
              </ExtLink>
              <span className="block text-xs text-slate-500">
                {[r.bedrooms ? `${r.bedrooms} bd` : null, r.bathrooms ? `${r.bathrooms} ba` : null, r.listingOfficeName ? `Listing courtesy of ${r.listingOfficeName}` : null]
                  .filter(Boolean)
                  .join(' · ')}
              </span>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-2">{all}</p>
    </div>
  )
}
