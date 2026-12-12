import ExtLink from '@/components/ExtLink'
import Link from 'next/link'
import AvenirMapLazy from './AvenirMapLazy'
import { MAP_HEADING, MAP_HOODS, SOURCE_LINKS, UNPLATTED, mapDescription } from '@/lib/avenirMap'
import { STATUS_LABELS } from '@/lib/avenirNeighborhoods'

// Server-rendered half of the Avenir map: heading, key, the plain list that
// still works if the interactive map never loads, and the sources and limits.

const link = 'font-semibold text-gold-600 underline-offset-4 hover:text-gold-700 hover:underline'

function Swatch({ cls }: { cls: string }) {
  return <span aria-hidden="true" className={`inline-block h-4 w-8 shrink-0 align-middle rounded-sm ${cls}`} />
}

const KEY: [string, string][] = [
  ['rounded-full border-[3px] border-report-gold bg-report-gold/40', 'Neighborhood with its own page (star label; tap to open)'],
  ['rounded-full border-2 border-report-gold bg-report-gold/40', 'Neighborhood outline: active construction or largely built out (not a link)'],
  ['rounded-full border-2 border-dashed border-[#8a6e33] bg-[#e7d9b5]/60', 'Neighborhood approved but with no sales found'],
  ['bg-[#3f7d4e]/50', 'Golf course parcel'],
  ['bg-[#9bbf8a]/50', 'City-owned or park-use land (county land-use code; not a conservation survey)'],
  ['bg-[#a56bb5]/50', 'Commercial parcels (open Town Center, Health Park, Parcel D)'],
  ['bg-[#3b82c4]/60', 'Lake or canal'],
]

export default function AvenirMapSection({ id = 'avenir-map', focus, headingLevel = 3 }: { id?: string; focus?: string; headingLevel?: 2 | 3 }) {
  const headingId = `${id}-heading`
  const description = mapDescription(focus)
  const Heading = (headingLevel === 2 ? 'h2' : 'h3') as 'h2'
  const sorted = [...MAP_HOODS].sort((a, b) => a.name.localeCompare(b.name))
  return (
    <div id={id} className="scroll-mt-24" role="group" aria-labelledby={headingId}>
      <Heading id={headingId} className="font-serif text-2xl font-semibold text-slate-900">{focus ? `Map of ${MAP_HOODS.find((h) => h.key === focus)?.name ?? ""} inside Avenir` : MAP_HEADING}</Heading>
      <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600">
        Each outline is the set of Palm Beach County parcels recorded under that neighborhood’s plat. Neighborhoods that are
        approved but not yet platted are not drawn, because no recorded boundary exists yet.
      </p>
      <figure className="mt-4">
        <AvenirMapLazy description={description} focus={focus} />
        <figcaption className="sr-only">{description}</figcaption>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-700" aria-label="Map key">
          {KEY.map(([cls, text]) => (
            <li key={text} className="flex items-center gap-2"><Swatch cls={cls} />{text}</li>
          ))}
          <li className="flex items-center gap-2"><span aria-hidden="true" className="inline-block h-3.5 w-3.5 rounded-full border-2 border-navy-950 bg-white" />Road crossing with Northlake Boulevard</li>
          <li className="flex items-center gap-2"><span aria-hidden="true" className="inline-block h-4 w-8 rounded-sm bg-navy-950" />Named county parcel (Blue Heron and Great Egret clubhouses, school, commercial)</li>
        </ul>
        <p className="mt-2 text-xs text-slate-600 sm:hidden">On a small screen some names appear only when you zoom in. Tap any gold area for its name and status, or use the list below.</p>
      </figure>

      <details className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700" open>
        <summary className="cursor-pointer font-semibold text-slate-900">All {MAP_HOODS.length} mapped neighborhoods, A to Z</summary>
        <ul className="mt-3 grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
          {sorted.map((h) => (
            <li key={h.key}>
              {h.info.page ? (
                <Link href={h.info.page} className={link}>{h.name} page →</Link>
              ) : (
                <span className="font-semibold text-slate-900">{h.name}</span>
              )}{' '}
              <span className="text-slate-600">· {h.info.pods} · {STATUS_LABELS[h.info.status]}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-slate-600">
          Approved, not yet platted, so not drawn: {UNPLATTED.map((n) => `${n.name} (${n.pods})`).join('; ')}.
        </p>
      </details>

      <details className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700">
        <summary className="cursor-pointer font-semibold text-slate-900">Map sources and limits</summary>
        <div className="mt-3 space-y-3 leading-6">
          <p>
            Neighborhood shapes are county parcels filed under each neighborhood’s recorded plat, dissolved into one outline
            (lots, lakes and common areas). Pod-to-name ties come from the City of Palm Beach Gardens project pages and match
            the streets and association owners in the county record. Clubhouse, school, Town Center and Health
            Park markers sit on the county parcels that carry those names; they are not building footprints. The Great Egret marker sits on the parcel the county names “Avenir West Clubhouse”. GL Homes’ own page uses both names for the same clubhouse, and no street address is published for Great Egret, so we treat them as one. Entrances are
            where county road centerlines cross Northlake Boulevard, and they do not show gates.
          </p>
          <p>
            The dashed community line is the outer edge of the Avenir plats and City-owned tracts and is approximate. It is not
            a survey and does not show a gate, school zone, district or association for any address. Planned roads and future
            development are not drawn: only parcels and roads that exist in county records on the date above.
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li><ExtLink className={link} href={SOURCE_LINKS.parcels} target="_blank" rel="noopener noreferrer">Palm Beach County parcel layer (PARCEL_INFO)</ExtLink></li>
            <li><ExtLink className={link} href={SOURCE_LINKS.centerline} target="_blank" rel="noopener noreferrer">Palm Beach County road centerlines</ExtLink></li>
            <li><ExtLink className={link} href={SOURCE_LINKS.water} target="_blank" rel="noopener noreferrer">Palm Beach County waterbodies</ExtLink></li>
            <li><ExtLink className={link} href="https://www.pbgfl.gov/650/Projects-Under-Construction" target="_blank" rel="noopener noreferrer">City of Palm Beach Gardens: Projects Under Construction</ExtLink></li>
            <li><ExtLink className={link} href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">Basemap: OpenStreetMap contributors</ExtLink></li>
          </ul>
        </div>
      </details>
    </div>
  )
}
