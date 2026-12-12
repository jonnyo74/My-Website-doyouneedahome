'use client'

// Imported here, not in the lazy canvas: a stylesheet pulled in by a dynamic chunk
// was not being emitted in dev, which left Leaflet's layers unpositioned.
import 'leaflet/dist/leaflet.css'
import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'
import type { MapDistrict } from './HistoricMapCanvas'

// Same loading rule as the other community maps: Leaflet and the boundaries
// load only when the block is about to scroll into view, in a box with a fixed
// height so nothing shifts when the map arrives.

const Canvas = dynamic(() => import('./HistoricMapCanvas'), {
  ssr: false,
  loading: () => <Placeholder text="Loading the district map" />,
})

function Placeholder({ text }: { text: string }) {
  return (
    <div className="flex h-full w-full items-center justify-center text-sm text-slate-600" role="status">
      {text}
    </div>
  )
}

const Swatch = ({ color, ring = false }: { color: string; ring?: boolean }) => (
  <span aria-hidden="true" className="inline-block h-4 w-4 shrink-0 rounded-sm" style={ring ? { border: `2px dashed ${color}` } : { background: color, opacity: 0.8 }} />
)

export default function HistoricMapLazy({ districts, description }: { districts: MapDistrict[]; description: string }) {
  const boxRef = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  const [sites, setSites] = useState(true)
  const [focus, setFocus] = useState<{ id: string; n: number } | null>(null)
  const residential = districts.filter((d) => d.kind === 'residential').sort((a, b) => a.name.localeCompare(b.name))
  const show = (id: string) => {
    setNear(true)
    setFocus((f) => ({ id, n: (f?.n ?? 0) + 1 }))
    boxRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }

  useEffect(() => {
    const el = boxRef.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      const id = setTimeout(() => setNear(true), 0)
      return () => clearTimeout(id)
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true)
          io.disconnect()
        }
      },
      { rootMargin: '400px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_16rem]">
      <div ref={boxRef} className="relative h-[520px] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 sm:h-[680px]">
        {near ? <Canvas districts={districts} description={description} showSites={sites} focus={focus} /> : <Placeholder text="Map loads as you scroll here" />}
      </div>
      <nav aria-label="Zoom the map to a district">
        <p className="text-sm font-semibold text-slate-900">Zoom to a district</p>
        <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-sm sm:grid-cols-3 lg:grid-cols-1">
          {residential.map((d) => (
            <li key={d.id}>
              <button type="button" onClick={() => show(d.id)} className="text-left text-slate-700 underline-offset-4 hover:text-slate-900 hover:underline">
                {d.name}
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs leading-5 text-slate-500">Zoom in on the map to see district names.</p>
      </nav>
      </div>
      <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <ul className="grid gap-2 text-sm text-slate-700 sm:grid-cols-2" aria-label="Map key">
          <li className="flex items-center gap-2"><Swatch color="#a8832d" /> City historic district also listed on the National Register</li>
          <li className="flex items-center gap-2"><Swatch color="#1f7a74" /> City historic district only</li>
          <li className="flex items-center gap-2"><Swatch color="#64748b" /> Commercial or institutional City district</li>
          <li className="flex items-center gap-2"><Swatch color="#b4233c" /> Individually designated site</li>
          <li className="flex items-center gap-2 sm:col-span-2"><span aria-hidden="true" className="inline-block h-4 w-4 shrink-0 rounded-sm border border-slate-300 bg-white" /> Unshaded land is outside every City historic district</li>
        </ul>
        <label className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900">
          <input type="checkbox" checked={sites} onChange={(e) => setSites(e.target.checked)} className="h-4 w-4 accent-slate-900" />
          Show individually designated sites
        </label>
      </div>
    </div>
  )
}
