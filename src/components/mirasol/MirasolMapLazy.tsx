'use client'

// The stylesheet is imported here, not in the lazy chunk (see AbacoaMapLazy).
import 'leaflet/dist/leaflet.css'
import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'
import type { MapStreet } from './types'

function Placeholder({ text }: { text: string }) {
  return (
    <div className="flex h-full w-full items-center justify-center px-6 text-center text-sm text-slate-600" role="status">
      {text}
    </div>
  )
}

const Canvas = dynamic(() => import('./MirasolMapCanvas'), { ssr: false, loading: () => <Placeholder text="Loading map" /> })

/** Loads Leaflet and the county shapes only when the map is about to scroll into view. */
export default function MirasolMapLazy({ streets }: { streets: MapStreet[] }) {
  const box = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)

  useEffect(() => {
    const el = box.current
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
    <div ref={box} className="relative isolate h-[430px] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 sm:h-[640px]">
      {near ? <Canvas streets={streets} /> : <Placeholder text="Map loads as you scroll here. The written street guide below works without it." />}
    </div>
  )
}
