'use client'

import L from 'leaflet'
import { useEffect, useRef } from 'react'
import {
  BOUNDARY, LAND, MAP_ENTRANCES, MAP_FACILITIES, MAP_HOODS, MAP_ROADS, WATER, hoodBounds, hubBounds, type LngLat, type MapHood,
} from '@/lib/avenirMap'
import { STATUS_LABELS } from '@/lib/avenirNeighborhoods'

/**
 * The Leaflet half of the Avenir map, built like the PGA National and Abacoa
 * maps: Leaflet from node_modules, OpenStreetMap tiles, divIcon labels.
 *
 * A neighborhood is a link only when its registry entry has a live `page`.
 * Every other neighborhood is a plain label and a popup with its name, status
 * and builder: no dead links. One finger scrolls the page on touch devices; two
 * fingers pinch-zoom. The same names are plain HTML under the map.
 */

const GOLD = '#a8832d'
const INK = '#0f2233'
const GREEN = '#3f7d4e'
const BLUE = '#3b82c4'
const SAND = '#8a6e33'
const FONT = 'var(--font-sans, system-ui, sans-serif)'

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string)
const ll = (p: LngLat): [number, number] => [p[1], p[0]]
const SHIFT = 'transform:translate(calc(-50% + var(--dx,0px)),calc(-50% + var(--dy,0px)))'
const icon = (html: string) => L.divIcon({ html, className: '', iconSize: undefined, iconAnchor: [0, 0] })
const feature = (geometry: unknown) => ({ type: 'Feature', properties: {}, geometry }) as never

function hoodLabel(h: MapHood, narrow: boolean, focused = false): string {
  if (focused) return `<span style="font:700 ${narrow ? 12 : 14}px/1.2 ${FONT};display:inline-block;white-space:nowrap;${SHIFT};padding:4px 12px;border-radius:9999px;box-shadow:0 2px 6px rgba(0,0,0,.35);background:${INK};color:#fff;border:2px solid ${GOLD}">${esc(h.name)}</span>`
  const live = !!h.info.page
  const base = `font:600 ${narrow ? 10 : 11}px/1.2 ${FONT};display:inline-block;white-space:nowrap;${SHIFT};padding:${narrow ? '2px 6px' : '3px 9px'};border-radius:9999px;box-shadow:0 1px 4px rgba(0,0,0,.3);background:#fff;color:${INK};`
  if (live) return `<a href="${esc(h.info.page!)}" style="${base}border:2.5px solid ${GOLD};text-decoration:none" aria-label="${esc(h.name)} page">&#9733; ${esc(h.name)}</a>`
  const dashed = h.info.status === 'approved' ? 'dashed' : 'solid'
  return `<span style="${base}border:1.5px ${dashed} ${SAND}">${esc(h.name)}</span>`
}

function facilityLabel(text: string): string {
  return `<span style="font:600 10px/1.2 ${FONT};display:inline-block;white-space:nowrap;${SHIFT};padding:2px 6px;background:${INK};color:#fff;border-radius:3px;box-shadow:0 1px 3px rgba(0,0,0,.3)">${esc(text)}</span>`
}
function entranceLabel(text: string): string {
  return `<span style="font:600 10px/1.2 ${FONT};display:inline-block;white-space:nowrap;${SHIFT};padding:2px 6px;background:#fff;color:${INK};border:1.5px solid ${INK};border-radius:3px">&#9650; ${esc(text)}</span>`
}
function roadLabel(text: string): string {
  return `<span style="font:italic 500 11px/1 ${FONT};color:#334155;white-space:nowrap;${SHIFT};display:inline-block;text-shadow:0 0 3px #fff,0 0 3px #fff,0 0 3px #fff">${esc(text)}</span>`
}

const SHORT: Record<string, string> = {
  clubhouse: 'Blue Heron Clubhouse',
  'west-clubhouse': 'Great Egret Clubhouse (parcel)',
  school: 'Charter school',
  'town-center': 'Town Center',
  'health-park': 'Health Park (site)',
  'city-golf': 'City golf course',
}

export default function AvenirMapCanvas({ description, focus }: { description: string; focus?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const narrow = window.innerWidth < 640
    const touch = L.Browser.mobile || L.Browser.touch
    const map = L.map(el, { scrollWheelZoom: false, dragging: !touch, keyboard: true, zoomSnap: 0.25, maxZoom: 18, minZoom: 11 })
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors · Parcels, roads and water: Palm Beach County GIS',
    }).addTo(map)

    const b = (focus && hoodBounds(focus)) || hubBounds()
    const fit = () => map.fitBounds(b, { padding: [14, 14], maxZoom: focus ? 16.5 : 15, animate: false })
    fit()
    const frame = map.getBounds().pad(0.02)

    // Land use under everything else.
    L.geoJSON(feature(BOUNDARY), { style: () => ({ color: INK, weight: 2.5, dashArray: '2 6', fillColor: '#ffffff', fillOpacity: 0.3 }), interactive: false }).addTo(map)
    if (LAND.cityOwned) L.geoJSON(feature(LAND.cityOwned), { style: () => ({ color: '#6b8f5e', weight: 1, dashArray: '4 3', fillColor: '#9bbf8a', fillOpacity: 0.22 }), interactive: false }).addTo(map)
    if (LAND.parkForest) L.geoJSON(feature(LAND.parkForest), { style: () => ({ color: '#6b8f5e', weight: 1, fillColor: '#9bbf8a', fillOpacity: 0.3 }), interactive: false }).addTo(map)
    if (LAND.golf) L.geoJSON(feature(LAND.golf), { style: () => ({ color: GREEN, weight: 1, fillColor: GREEN, fillOpacity: 0.38 }), interactive: false }).addTo(map)
    if (LAND.commercial) L.geoJSON(feature(LAND.commercial), { style: () => ({ color: '#7a4a8a', weight: 1.5, fillColor: '#a56bb5', fillOpacity: 0.4 }), interactive: false }).addTo(map)
    L.geoJSON(feature(WATER), { style: () => ({ color: BLUE, weight: 0.5, fillColor: BLUE, fillOpacity: 0.55 }), interactive: false }).addTo(map)

    for (const r of MAP_ROADS) {
      for (const line of r.lines) {
        L.polyline(line.map(ll), { color: r.internal ? '#ffffff' : '#475569', weight: r.internal ? 4 : 4, opacity: 0.95, interactive: false }).addTo(map)
        if (r.internal) L.polyline(line.map(ll), { color: '#64748b', weight: 1.5, opacity: 1, interactive: false }).addTo(map)
      }
    }

    // Neighborhood outlines.
    for (const h of MAP_HOODS) {
      const st = h.info.status
      const dim = focus && h.key !== focus
      const style: L.PathOptions = focus && h.key === focus ? { color: INK, weight: 3.5, fillColor: GOLD, fillOpacity: 0.55 } : dim ? { color: SAND, weight: 1.5, fillColor: '#e7d9b5', fillOpacity: 0.16 } :
        st === 'approved' ? { color: SAND, weight: 2, dashArray: '5 4', fillColor: '#e7d9b5', fillOpacity: 0.3 }
        : st === 'established' ? { color: GOLD, weight: 2, fillColor: GOLD, fillOpacity: 0.22 }
        : { color: GOLD, weight: 2.5, fillColor: GOLD, fillOpacity: 0.42 }
      const layer = L.geoJSON(feature(h.outline), { style: () => style }).addTo(map)
      const link = h.info.page ? `<br><a href="${esc(h.info.page)}" style="font-weight:700;color:${INK}">Open the ${esc(h.name)} page &#8594;</a>` : ''
      layer.bindPopup(
        `<div style="font:600 13px/1.4 ${FONT};color:${INK}">${esc(h.name)}<br><span style="font-weight:500;font-size:12px">${esc(STATUS_LABELS[st])} · ${esc(h.info.pods)}</span>${link}</div>`,
        { closeButton: false },
      )
    }

    type Item = { m: L.Marker; priority: number; anchor?: L.LatLng; leader?: L.Polyline }
    const items: Item[] = []

    for (const r of MAP_ROADS) {
      let best: { len: number; p: [number, number] } | null = null
      for (const line of r.lines) {
        if (line.length < 2) continue
        let len = 0
        for (let i = 1; i < line.length; i++) len += Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1])
        const p = ll(line[Math.floor(line.length / 2)])
        if (frame.contains(p) && (!best || len > best.len)) best = { len, p }
      }
      if (best) items.push({ m: L.marker(best.p, { icon: icon(roadLabel(r.name)), interactive: false, keyboard: false }).addTo(map), priority: 4 })
    }

    for (const h of MAP_HOODS) {
      const anchor = L.latLng(ll(h.position))
      const leader = L.polyline([], { color: INK, weight: 1, interactive: false }).addTo(map)
      const m = L.marker(anchor, { icon: icon(hoodLabel(h, narrow, h.key === focus)), keyboard: false, riseOnHover: true, zIndexOffset: h.key === focus ? 2000 : h.info.page ? 1000 : 500 }).addTo(map)
      items.push({ m, priority: h.key === focus ? -1 : h.info.page ? 0 : 1, anchor, leader })
    }

    for (const f of MAP_FACILITIES) {
      const anchor = L.latLng(ll(f.position))
      L.circleMarker(anchor, { radius: 5, color: '#fff', weight: 2, fillColor: INK, fillOpacity: 1, interactive: false }).addTo(map)
      const leader = L.polyline([], { color: INK, weight: 1.2, interactive: false }).addTo(map)
      const m = L.marker(anchor, { icon: icon(facilityLabel(SHORT[f.id] ?? f.label)), interactive: false, keyboard: false }).addTo(map)
      items.push({ m, priority: 2, anchor, leader })
    }

    for (const e of MAP_ENTRANCES) {
      const anchor = L.latLng(ll(e.position))
      L.circleMarker(anchor, { radius: 5, color: INK, weight: 2, fillColor: '#fff', fillOpacity: 1, interactive: false }).addTo(map)
      const leader = L.polyline([], { color: INK, weight: 1, interactive: false }).addTo(map)
      const m = L.marker(anchor, { icon: icon(entranceLabel(narrow ? 'Entry' : e.label.replace(' at Northlake Boulevard', ''))), interactive: false, keyboard: false }).addTo(map)
      items.push({ m, priority: 3, anchor, leader })
    }

    el.setAttribute('role', 'region')
    el.setAttribute('aria-label', description)

    // Greedy de-cluttering as on the PGA and Abacoa maps: important labels stay, others slide or hide.
    const OFFSETS: [number, number][] = []
    for (const dy of [0, 16, -16, 32, -32, 48, -48, 64, -64, 80, -80, 96, -96]) for (const dx of [0, 24, -24, 48, -48, 72, -72, 96, -96, 120, -120]) OFFSETS.push([dx, dy])
    OFFSETS.sort((p, q) => Math.abs(p[0]) + Math.abs(p[1]) - (Math.abs(q[0]) + Math.abs(q[1])))
    const declutter = () => {
      const placed: DOMRect[] = []
      const box = el.getBoundingClientRect()
      for (const { m, priority, anchor, leader } of [...items].sort((x, y) => x.priority - y.priority)) {
        const inner = m.getElement()?.firstElementChild as HTMLElement | null
        if (!inner) continue
        inner.style.visibility = ''
        leader?.setLatLngs([])
        let done = false
        const maxShift = priority <= 1 ? 110 : 70
        for (const [dx, dy] of OFFSETS) {
          if (Math.abs(dx) > maxShift || Math.abs(dy) > maxShift) continue
          inner.style.setProperty('--dx', `${dx}px`)
          inner.style.setProperty('--dy', `${dy}px`)
          const r = inner.getBoundingClientRect()
          const hit = placed.some((p) => !(r.right < p.left - 2 || r.left > p.right + 2 || r.bottom < p.top - 2 || r.top > p.bottom + 2))
          const inside = r.left >= box.left && r.right <= box.right && r.top >= box.top + 4 && r.bottom <= box.bottom - 24
          if (!hit && inside) {
            placed.push(r)
            done = true
            if (anchor && leader && Math.abs(dx) + Math.abs(dy) > 30) {
              const pt = map.latLngToContainerPoint(anchor)
              leader.setLatLngs([anchor, map.containerPointToLatLng(pt.add([dx, dy]))])
            }
            break
          }
        }
        if (!done) {
          inner.style.setProperty('--dx', '0px')
          inner.style.setProperty('--dy', '0px')
          // Hidden labels reappear on zoom; every name is also listed under the map.
          if (priority >= 1) inner.style.visibility = 'hidden'
          else placed.push(inner.getBoundingClientRect())
        }
      }
    }
    let timer: ReturnType<typeof setTimeout> | undefined
    const schedule = () => { clearTimeout(timer); timer = setTimeout(declutter, 30) }
    map.on('zoomend moveend resize', schedule)
    schedule()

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
      if (lastWidth === 0 && w > 0) { fit(); schedule() }
      lastWidth = w
    })
    ro.observe(el)
    return () => { clearTimeout(timer); ro.disconnect(); map.remove() }
  }, [description, focus])

  return <div ref={ref} className="h-full w-full" />
}
