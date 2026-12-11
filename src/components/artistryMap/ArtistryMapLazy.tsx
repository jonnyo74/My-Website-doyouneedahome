'use client'

// Stylesheet imported here, not in the lazy canvas (see AvenirMapLazy).
import 'leaflet/dist/leaflet.css'
import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'

const Canvas = dynamic(() => import('./ArtistryMapCanvas'), { ssr: false, loading: () => <Placeholder text="Loading map" /> })

function Placeholder({ text }: { text: string }) {
  return <div className="flex h-full w-full items-center justify-center text-sm text-slate-600" role="status">{text}</div>
}

// Loads Leaflet only when the map is about to scroll into view; the box has a fixed height so nothing shifts.
export default function ArtistryMapLazy() {
  const boxRef = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)

  useEffect(() => {
    const el = boxRef.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      const id = setTimeout(() => setNear(true), 0)
      return () => clearTimeout(id)
    }
    const io = new IntersectionObserver(
      (entries) => { if (entries.some((e) => e.isIntersecting)) { setNear(true); io.disconnect() } },
      { rootMargin: '400px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={boxRef} className="relative h-[420px] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 sm:h-[520px]">
      {near ? <Canvas /> : <Placeholder text="Map loads as you scroll here" />}
    </div>
  )
}
