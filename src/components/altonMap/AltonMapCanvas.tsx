'use client'

import L from 'leaflet'
import { useEffect, useRef } from 'react'
import {
  BOUNDARY, CLUB_POSITION, CLUB_SHAPE, MAP_ENTRANCES, MAP_PLATS, MAP_ROADS, TOWN_CENTER_POSITION, TOWN_CENTER_SHAPE, WATER, mapBounds, type LngLat,
} from '@/lib/altonMap'

/**
 * The Leaflet half of the Alton map, built like the Avenir, PGA National and
 * Abacoa maps: Leaflet from node_modules, OpenStreetMap tiles, divIcon labels.
 * One finger scrolls the page on touch devices; two fingers pinch-zoom. Every
 * name on the map is also plain HTML under it.
 */

const GOLD = '#a8832d'
const INK = '#0f2233'
const BLUE = '#3b82c4'
const PLUM = '#7a4a8a'
const TEAL = '#1f7a74'
const FONT = 'var(--font-sans, system-ui, sans-serif)'

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string)
const ll = (p: LngLat): [number, number] => [p[1], p[0]]
const icon = (html: string) => L.divIcon({ html, className: '', iconSize: undefined, iconAnchor: [0, 0] })
const feature = (geometry: unknown) => ({ type: 'Feature', properties: {}, geometry }) as never
const SHIFT = 'transform:translate(-50%,-50%)'

const pill = (text: string, border: string, narrow: boolean) =>
  `<span style="font:600 ${narrow ? 10 : 11}px/1.2 ${FONT};display:inline-block;white-space:nowrap;${SHIFT};padding:${narrow ? '2px 6px' : '3px 9px'};border-radius:9999px;box-shadow:0 1px 4px rgba(0,0,0,.3);background:#fff;color:${INK};border:2px solid ${border}">${esc(text)}</span>`
const tag = (text: string, bg: string) =>
  `<span style="font:600 10px/1.2 ${FONT};display:inline-block;white-space:nowrap;${SHIFT};padding:2px 6px;background:${bg};color:#fff;border-radius:3px;box-shadow:0 1px 3px rgba(0,0,0,.3)">${esc(text)}</span>`
const roadLabel = (text: string) =>
  `<span style="font:italic 500 11px/1 ${FONT};color:#334155;white-space:nowrap;${SHIFT};display:inline-block;text-shadow:0 0 3px #fff,0 0 3px #fff,0 0 3px #fff">${esc(text)}</span>`

const ARTERIALS = new Set(['DONALD ROSS', 'HOOD', 'ALTON'])

export default function AltonMapCanvas({ description }: { description: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const narrow = window.innerWidth < 640
    const touch = L.Browser.mobile || L.Browser.touch
    const map = L.map(el, { scrollWheelZoom: false, dragging: !touch, keyboard: true, zoomSnap: 0.25, maxZoom: 18, minZoom: 12 })
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors · Parcels, roads and water: Palm Beach County GIS',
    }).addTo(map)

    const b = mapBounds()
    const fit = () => map.fitBounds(b, { padding: [14, 14], maxZoom: 16, animate: false })
    fit()

    L.geoJSON(feature(BOUNDARY), { style: () => ({ color: INK, weight: 2, dashArray: '2 6', fillColor: '#ffffff', fillOpacity: 0.25 }), interactive: false }).addTo(map)
    L.geoJSON(feature(WATER), { style: () => ({ color: BLUE, weight: 0.5, fillColor: BLUE, fillOpacity: 0.55 }), interactive: false }).addTo(map)

    for (const r of MAP_ROADS) {
      const major = ARTERIALS.has(r.key) || !r.internal
      for (const line of r.lines) {
        L.polyline(line.map(ll), { color: major ? '#475569' : '#ffffff', weight: major ? 4 : 3.5, opacity: 0.95, interactive: false }).addTo(map)
        if (!major) L.polyline(line.map(ll), { color: '#64748b', weight: 1.2, opacity: 1, interactive: false }).addTo(map)
      }
    }

    // The four recorded plats.
    for (const p of MAP_PLATS) {
      const layer = L.geoJSON(feature(p.outline), { style: () => ({ color: GOLD, weight: 2.5, fillColor: GOLD, fillOpacity: 0.3 }) }).addTo(map)
      layer.bindPopup(
        `<div style="font:600 13px/1.45 ${FONT};color:${INK}">${esc(p.label)}<br><span style="font-weight:500;font-size:12px">${esc(p.homeTypes.join(' and '))}<br>${esc(p.streets.slice(0, 6).join(', '))}</span></div>`,
        { closeButton: false },
      )
      L.marker(ll(p.position), { icon: icon(pill(p.label, GOLD, narrow)), interactive: false, keyboard: false }).addTo(map)
    }

    // Town Center and The Club at Alton.
    const tc = L.geoJSON(feature(TOWN_CENTER_SHAPE), { style: () => ({ color: PLUM, weight: 1.5, fillColor: '#a56bb5', fillOpacity: 0.4 }) }).addTo(map)
    tc.bindPopup(`<div style="font:600 13px/1.45 ${FONT};color:${INK}">Alton Town Center<br><span style="font-weight:500;font-size:12px">Shopping, dining and services on Donald Ross Road</span></div>`, { closeButton: false })
    L.marker(ll(TOWN_CENTER_POSITION), { icon: icon(tag('Alton Town Center', PLUM)), interactive: false, keyboard: false }).addTo(map)

    const club = L.geoJSON(feature(CLUB_SHAPE), { style: () => ({ color: TEAL, weight: 2, fillColor: TEAL, fillOpacity: 0.45 }) }).addTo(map)
    club.bindPopup(`<div style="font:600 13px/1.45 ${FONT};color:${INK}">The Club at Alton<br><span style="font-weight:500;font-size:12px">Resident club on Alton Road</span></div>`, { closeButton: false })
    L.marker(ll(CLUB_POSITION), { icon: icon(tag('The Club at Alton', TEAL)), interactive: false, keyboard: false }).addTo(map)

    for (const e of MAP_ENTRANCES) {
      const p = ll(e.position)
      L.circleMarker(p, { radius: 5, color: INK, weight: 2, fillColor: '#fff', fillOpacity: 1, interactive: false }).addTo(map)
    }

    // Road names: the longest segment of each arterial, placed once.
    const names: [string, string][] = [['DONALD ROSS', 'Donald Ross Road'], ['HOOD', 'Hood Road'], ['ALTON', 'Alton Road']]
    for (const [key, text] of names) {
      const r = MAP_ROADS.find((x) => x.key === key)
      if (!r) continue
      const inFrame = map.getBounds().pad(-0.04)
      let best: { len: number; p: [number, number] } | null = null
      for (const line of r.lines) {
        if (line.length < 2) continue
        let len = 0
        for (let i = 1; i < line.length; i++) len += Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1])
        const p = ll(line[Math.floor(line.length / 2)])
        if (inFrame.contains(p) && (!best || len > best.len)) best = { len, p }
      }
      if (best) L.marker(best.p, { icon: icon(roadLabel(text)), interactive: false, keyboard: false }).addTo(map)
    }

    el.setAttribute('role', 'region')
    el.setAttribute('aria-label', description)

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
  }, [description])

  return <div ref={ref} className="h-full w-full" />
}
