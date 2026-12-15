'use client'

import L from 'leaflet'
import { useEffect, useRef } from 'react'
import type { GuideMapData, LngLat } from '@/lib/localGuides/types'
import { zoneStyle } from '@/lib/localGuides/zoneStyle'

// Leaflet half of the neighborhood-guide map, built like the Sonoma Isles map:
// OpenStreetMap tiles, county or city geometry on top. One finger scrolls the
// page on touch devices; two fingers pinch-zoom.

const INK = '#0f2233'
const GOLD = '#a8832d'
// Zones (airport noise in muted red, or a neutral slate neighbour) sit under the
// gold boundary; their colours come from zoneStyle so the legend matches.
const FONT = 'var(--font-sans, system-ui, sans-serif)'

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string)
const ll = (p: LngLat): [number, number] => [p[1], p[0]]

export default function LocalGuideMapCanvas({ data }: { data: GuideMapData }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const touch = L.Browser.mobile || L.Browser.touch
    const map = L.map(el, { scrollWheelZoom: false, dragging: !touch, keyboard: true, zoomSnap: 0.25, maxZoom: 19, minZoom: 11 })
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: `&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors · ${esc(data.attribution)}`,
    }).addTo(map)

    const all: [number, number][] = [...data.boundary.flat(), ...(data.points ?? []).map((p) => p.position)].map(ll)
    const bounds = L.latLngBounds(all)
    const fit = () => map.fitBounds(bounds, { padding: [24, 24], maxZoom: 18, animate: false })
    fit()

    for (const z of data.zones ?? []) {
      const { color, weight, opacity, dashArray, fillColor, fillOpacity } = zoneStyle(z.tone)
      for (const ring of z.rings) {
        L.polygon(ring.map(ll), { color, weight, opacity, dashArray, fillColor, fillOpacity, interactive: false }).addTo(map)
      }
    }
    for (const ring of data.boundary) {
      L.polygon(ring.map(ll), { color: GOLD, weight: 3, fillColor: GOLD, fillOpacity: 0.14, interactive: false }).addTo(map)
    }
    for (const line of data.lines ?? []) {
      L.polyline(line.map(ll), { color: INK, weight: 2, opacity: 0.6, interactive: false }).addTo(map)
    }
    for (const p of data.points ?? []) {
      const marker = L.circleMarker(ll(p.position), { radius: 6, color: INK, weight: 2, fillColor: '#fff', fillOpacity: 1 }).addTo(map)
      marker.bindPopup(
        `<div style="font:600 13px/1.45 ${FONT};color:${INK}">${esc(p.label)}${p.detail ? `<br><span style="font-weight:500;font-size:12px">${esc(p.detail)}</span>` : ''}</div>`,
        { closeButton: false },
      )
      if (p.showLabel) marker.bindTooltip(esc(p.label), { permanent: true, direction: 'top', offset: [0, -6] })
    }

    el.setAttribute('role', 'region')
    el.setAttribute('aria-label', data.description)

    let lastWidth = el.clientWidth
    const ro = new ResizeObserver(() => {
      map.invalidateSize({ animate: false })
      const w = el.clientWidth
      if (lastWidth === 0 && w > 0) fit()
      lastWidth = w
    })
    ro.observe(el)
    return () => {
      ro.disconnect()
      map.remove()
    }
  }, [data])

  return <div ref={ref} className="h-full w-full" />
}
