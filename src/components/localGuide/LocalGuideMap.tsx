'use client'

// The stylesheet is imported here, not in the lazy canvas (see SonomaIslesMapLazy).
import 'leaflet/dist/leaflet.css'
import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'
import type { GuideMapData } from '@/lib/localGuides/types'
import { zoneStyle } from '@/lib/localGuides/zoneStyle'

const Canvas = dynamic(() => import('./LocalGuideMapCanvas'), { ssr: false })

/** Loads Leaflet only as the map approaches the screen; the box keeps its height. */
export default function LocalGuideMap({ data }: { data: GuideMapData }) {
  const ref = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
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
    <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
      <div ref={ref} className="relative isolate h-[340px] w-full bg-slate-100 sm:h-[460px]">
        {near ? <Canvas data={data} /> : null}
      </div>
      <figcaption className="px-4 py-3 text-xs leading-5 text-slate-600">
        {data.zones?.length ? (
          <ul className="mb-2 flex flex-col gap-1">
            {data.zones.map((z) => {
              const style = zoneStyle(z.tone)
              return (
                <li key={z.label} className="flex items-center gap-2">
                  <span aria-hidden="true" className="inline-block h-3 w-5 shrink-0 rounded-sm border border-dashed" style={{ borderColor: style.swatchBorder, backgroundColor: style.swatchFill }} />
                  {z.label}
                </li>
              )
            })}
          </ul>
        ) : null}
        {data.caption}
      </figcaption>
    </figure>
  )
}
