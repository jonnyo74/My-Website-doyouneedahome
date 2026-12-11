'use client'

import L from 'leaflet'
import { useEffect, useRef } from 'react'
import { ARTISTRY_POINT, MAP_BOUNDS, MAP_HIGHWAYS, MAP_PLACES } from '@/lib/artistryMap'

const GOLD = '#a8832d'
const INK = '#0f2233'
const FONT = 'var(--font-sans, system-ui, sans-serif)'
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string)
const CENTER = 'transform:translate(-50%,-50%)'
const icon = (html: string) => L.divIcon({ html, className: '', iconSize: undefined, iconAnchor: [0, 0] })

const highway = (t: string) =>
  `<span style="font:800 12px/1 ${FONT};display:inline-block;white-space:nowrap;${CENTER};padding:5px 10px;border-radius:6px;background:#1d4ed8;color:#fff;border:2px solid #fff;box-shadow:0 1px 5px rgba(0,0,0,.45)">${esc(t)}</span>`
const place = (t: string) =>
  `<span style="font:600 11px/1.2 ${FONT};display:inline-block;white-space:nowrap;${CENTER};padding:3px 8px;border-radius:9999px;background:#fff;color:${INK};border:1.5px solid ${INK};box-shadow:0 1px 4px rgba(0,0,0,.3)">${esc(t)}</span>`
const home = (t: string) =>
  `<span style="font:700 13px/1.2 ${FONT};display:inline-block;white-space:nowrap;${CENTER};padding:5px 12px;border-radius:9999px;background:${INK};color:#fff;border:2px solid ${GOLD};box-shadow:0 2px 6px rgba(0,0,0,.4)">&#9733; ${esc(t)}</span>`

export default function ArtistryMapCanvas() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const touch = L.Browser.mobile || L.Browser.touch
    const map = L.map(el, { scrollWheelZoom: false, dragging: !touch, keyboard: true, zoomSnap: 0.25, maxZoom: 17, minZoom: 11 })
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map)

    const fit = () => map.fitBounds(MAP_BOUNDS, { padding: [10, 10], animate: false })
    fit()

    for (const h of MAP_HIGHWAYS) L.marker(h.at, { icon: icon(highway(h.name)), interactive: false, keyboard: false, zIndexOffset: 800 }).addTo(map)
    for (const p of MAP_PLACES) L.marker(p.at, { icon: icon(place(p.name)), interactive: false, keyboard: false, zIndexOffset: 400 }).addTo(map)
    L.marker(ARTISTRY_POINT, { icon: icon(home('Artistry')), interactive: false, keyboard: false, zIndexOffset: 1000 }).addTo(map)

    const reset = new L.Control({ position: 'topleft' })
    reset.onAdd = () => {
      const a = L.DomUtil.create('a', 'leaflet-bar')
      a.href = '#'; a.role = 'button'; a.title = 'Reset map view'
      a.setAttribute('aria-label', 'Reset map view')
      a.style.cssText = 'display:flex;align-items:center;justify-content:center;width:34px;height:34px;background:#fff;color:#0f2233;font:700 16px/1 system-ui;text-decoration:none'
      a.innerHTML = '&#8634;'
      L.DomEvent.on(a, 'click', (e) => { L.DomEvent.preventDefault(e); fit() })
      L.DomEvent.disableClickPropagation(a)
      return a
    }
    reset.addTo(map)

    let lastWidth = el.clientWidth
    const ro = new ResizeObserver(() => {
      map.invalidateSize({ animate: false })
      const w = el.clientWidth
      if (lastWidth === 0 && w > 0) fit()
      lastWidth = w
    })
    ro.observe(el)
    return () => { ro.disconnect(); map.remove() }
  }, [])

  return <div ref={ref} className="h-full w-full" />
}
