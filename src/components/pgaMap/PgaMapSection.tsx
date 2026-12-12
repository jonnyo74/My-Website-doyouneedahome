import ExtLink from '@/components/ExtLink'
import Link from 'next/link'
import PgaMapLazy from './PgaMapLazy'
import {
  COUNTY_PARCELS,
  COUNTY_ROADS,
  COUNTY_WATER,
  DATA_DATE,
  GUIDES,
  MAP_ENTRANCES,
  MAP_HEADINGS,
  RESORT_PIN,
  getNeighborhood,
  mapDescription,
  type PgaMapView,
} from '@/lib/pgaNationalMap'

// The server-rendered half of every PGA National map: heading, key, the
// ordinary HTML links that still work if the interactive map never loads, and
// the sources. Same structure as components/abacoaMap/AbacoaMapSection.

const link = 'font-semibold text-gold-600 underline-offset-4 hover:text-gold-700 hover:underline'
const POA_COMMUNITIES = 'https://pga-poa.com/communities/'

type SwatchKind = 'guide' | 'selected' | 'golf' | 'water' | 'boundary' | 'pin' | 'entrance'

function Swatch({ kind }: { kind: SwatchKind }) {
  const base = 'inline-block shrink-0 align-middle'
  switch (kind) {
    case 'guide':
      return <span aria-hidden="true" className={`${base} h-4 w-8 rounded-full border-2 border-report-gold bg-report-gold/40`} />
    case 'selected':
      return <span aria-hidden="true" className={`${base} h-4 w-8 rounded-full border-[3px] border-report-gold bg-navy-950`} />
    case 'golf':
      return <span aria-hidden="true" className={`${base} h-4 w-8 rounded-sm bg-[#3f7d4e]/50`} />
    case 'water':
      return <span aria-hidden="true" className={`${base} h-4 w-8 rounded-sm bg-[#3b82c4]/60`} />
    case 'boundary':
      return <span aria-hidden="true" className={`${base} h-0 w-8 border-t-[3px] border-dotted border-navy-950`} />
    case 'pin':
      return <span aria-hidden="true" className={`${base} h-4 w-8 rounded-sm bg-navy-950`} />
    case 'entrance':
      return <span aria-hidden="true" className={`${base} h-3.5 w-3.5 rounded-full border-2 border-navy-950 bg-white`} />
  }
}

function Legend({ view }: { view: PgaMapView }) {
  const items: [SwatchKind, string][] =
    view.view === 'hub'
      ? [
          ['guide', 'Neighborhood (tap the outline or label for its guide)'],
          ['golf', 'Golf course'],
          ['water', 'Lake or canal'],
          ['boundary', 'Community outline (approximate)'],
          ['pin', 'Resort and clubhouse'],
          ['entrance', 'Road entrance'],
        ]
      : [
          ['selected', 'This neighborhood (dark label, star, thick outline)'],
          ['guide', 'Other neighborhoods'],
          ['golf', 'Golf course'],
          ['water', 'Lake or canal'],
          ['entrance', 'Road entrance'],
        ]
  return (
    <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-700" aria-label="Map key">
      {items.map(([k, text]) => (
        <li key={k} className="flex items-center gap-2">
          <Swatch kind={k} />
          {text}
        </li>
      ))}
    </ul>
  )
}

export default function PgaMapSection({ view, id, intro }: { view: PgaMapView; id?: string; intro?: string }) {
  const selected = view.view === 'neighborhood' ? getNeighborhood(view.slug) : undefined
  const heading = view.view === 'hub' ? MAP_HEADINGS.hub : MAP_HEADINGS.neighborhood(selected?.name ?? 'this neighborhood')
  const headingId = `${id ?? 'pga-map'}-heading`
  const description = mapDescription(view)

  return (
    <div id={id} className="scroll-mt-24" role="group" aria-labelledby={headingId}>
      <h3 id={headingId} className="font-serif text-2xl font-semibold text-slate-900">
        {heading}
      </h3>
      {intro && <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600">{intro}</p>}

      <figure className="mt-4">
        <PgaMapLazy view={view} description={description} />
        <figcaption className="sr-only">{description}</figcaption>
        <Legend view={view} />
        <p className="mt-2 text-xs text-slate-600 sm:hidden">On a small screen some names appear only when you zoom in. Tap any gold area for its name, or open the list below.</p>
      </figure>

      {view.view === 'neighborhood' && (
        <p className="mt-3 text-sm">
          <Link href="/communities/pga-national#pga-map" className={link}>
            View the full PGA National map →
          </Link>
        </p>
      )}

      {/* Ordinary links: the same destinations, available without the map. */}
      <details className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700">
        <summary className="cursor-pointer font-semibold text-slate-900">All {GUIDES.length} neighborhood guides, A to Z</summary>
        <nav aria-label="PGA National neighborhood guides" className="mt-3">
          <ul className="flex flex-wrap gap-2">
            {[...GUIDES].sort((a, b) => a.name.localeCompare(b.name)).map((n) => (
              <li key={n.key}>
                <Link
                  href={`/communities/${n.key}`}
                  aria-current={selected?.key === n.key ? 'page' : undefined}
                  className={`inline-flex rounded-full border px-4 py-1.5 text-sm font-semibold transition hover:border-report-gold hover:text-gold-600 ${
                    selected?.key === n.key ? 'border-slate-900 bg-slate-900 text-white hover:text-white' : 'border-slate-200 text-slate-800'
                  }`}
                >
                  {selected?.key === n.key ? `★ ${n.name}` : n.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </details>

      <details className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700">
        <summary className="cursor-pointer font-semibold text-slate-900">Map sources and limits</summary>
        <div className="mt-3 space-y-3 leading-6">
          <p>
            Neighborhood shapes are Palm Beach County parcels filed under each neighborhood’s recorded plat, dissolved
            into one outline. Where one plat holds more than one neighborhood, the split follows the county’s street
            addresses. Golf course areas are the parcels the county classes as golf course. Lakes and canals are the
            county waterbody layer. Roads and the {MAP_ENTRANCES.length} entrances are county road centerlines: an
            entrance is marked where a community road meets PGA Boulevard or Northlake Boulevard. The map does not show
            gatehouses.
          </p>
          <p>
            The community outline is drawn around every plat tied to PGA National and is approximate at the
            edges. It is not a survey and does not show which association, gate, school zone or taxing district an
            address is in. {RESORT_PIN.label}: the pin is the centre of the county’s hotel parcel on Avenue of the
            Champions, not the front door. County data read {DATA_DATE}.
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li><ExtLink className={link} href={POA_COMMUNITIES} target="_blank" rel="noopener noreferrer">PGA Property Owners Association: community list</ExtLink></li>
            <li><ExtLink className={link} href={COUNTY_PARCELS} target="_blank" rel="noopener noreferrer">Palm Beach County parcel layer (PARCEL_INFO)</ExtLink></li>
            <li><ExtLink className={link} href={COUNTY_ROADS} target="_blank" rel="noopener noreferrer">Palm Beach County road centerlines</ExtLink></li>
            <li><ExtLink className={link} href={COUNTY_WATER} target="_blank" rel="noopener noreferrer">Palm Beach County waterbodies</ExtLink></li>
            <li><ExtLink className={link} href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">Basemap: OpenStreetMap contributors</ExtLink></li>
          </ul>
        </div>
      </details>
    </div>
  )
}
