'use client'

import L from 'leaflet'
import { useEffect, useRef } from 'react'
import {
  BOUNDARY,
  GOLF,
  MAP_ENTRANCES,
  MAP_ROADS,
  NEIGHBORHOODS,
  RESORT_PIN,
  WATER,
  viewBounds,
  type LngLat,
  type PgaMapView,
  type PgaNeighborhood,
} from '@/lib/pgaNationalMap'

/**
 * The Leaflet half of the PGA National maps, built the same way as the Abacoa
 * maps (components/abacoaMap): Leaflet from node_modules, OpenStreetMap tiles,
 * divIcon labels, a fixed-height box owned by the parent.
 *
 * Mobile: one finger scrolls the page, never the map (dragging is off on touch
 * devices); two fingers pinch-zoom and the +/- buttons work. Labels for the
 * neighborhoods that have a guide are real <a> links, so they are
 * keyboard-focusable; the same links are ordinary HTML under the map.
 */

const GOLD = '#a8832d'
const INK = '#0f2233'
const MUTED = '#8a97a6'
const GREEN = '#3f7d4e'
const BLUE = '#3b82c4'

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string)
const ll = (p: LngLat): [number, number] => [p[1], p[0]]
const FONT_BASE = 'var(--font-sans, system-ui, sans-serif)'
const font = (narrow: boolean) => `font:600 ${narrow ? 11 : 12}px/1.2 ${FONT_BASE}`
const SHIFT = 'transform:translate(calc(-50% + var(--dx,0px)),calc(-50% + var(--dy,0px)))'

function labelIcon(html: string) {
  return L.divIcon({ html, className: '', iconSize: undefined, iconAnchor: [0, 0] })
}

/** Neighborhood label. Selected: dark fill, star and thick border, so it never relies on colour alone. */
function neighborhoodLabel(n: PgaNeighborhood, opts: { selected: boolean; muted: boolean; narrow: boolean }): string {
  const base = `${font(opts.narrow)};display:inline-block;white-space:nowrap;${SHIFT};padding:${opts.narrow ? '3px 8px' : '4px 10px'};border-radius:9999px;box-shadow:0 1px 4px rgba(0,0,0,.3);`
  if (opts.selected) {
    return `<span aria-current="true" style="${base}background:${INK};color:#fff;border:3px solid ${GOLD};font-size:13px">&#9733; ${esc(n.name)}</span>`
  }
  if (n.guide) {
    const style = `${base}background:#fff;color:${INK};border:2px solid ${opts.muted ? MUTED : GOLD};text-decoration:none;${opts.muted ? 'opacity:.92;' : ''}`
    return `<a href="/communities/${esc(n.key)}" style="${style}" aria-label="${esc(n.name)} guide">${esc(n.name)}</a>`
  }
  return `<span style="${font(true)};display:inline-block;white-space:nowrap;${SHIFT};padding:2px 6px;border-radius:9999px;background:rgba(241,245,249,.92);color:#475569;border:1px dashed ${MUTED}">${esc(n.name)}</span>`
}

function pinLabel(name: string, narrow: boolean): string {
  return `<span style="${font(narrow)};display:inline-block;white-space:nowrap;${SHIFT};padding:3px 7px;box-shadow:0 1px 4px rgba(0,0,0,.3);background:${INK};color:#fff;border-radius:3px;font-weight:500">&#9670; ${esc(name)}</span>`
}

function entranceLabel(name: string): string {
  return `<span style="font:600 10px/1.2 ${FONT_BASE};display:inline-block;white-space:nowrap;${SHIFT};padding:2px 6px;background:#fff;color:${INK};border:1.5px solid ${INK};border-radius:3px">&#9650; ${esc(name)}</span>`
}

function roadLabel(name: string): string {
  return `<span style="font:italic 500 11px/1 ${FONT_BASE};color:#334155;white-space:nowrap;${SHIFT};display:inline-block;text-shadow:0 0 3px #fff,0 0 3px #fff,0 0 3px #fff">${esc(name)}</span>`
}

/** Midpoint of the longest segment whose midpoint is inside the current frame. */
function labelPoint(lines: LngLat[][], bounds: L.LatLngBounds): [number, number] | null {
  let best: { len: number; p: [number, number] } | null = null
  for (const line of lines) {
    if (line.length < 2) continue
    let len = 0
    for (let i = 1; i < line.length; i++) len += Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1])
    const p = ll(line[Math.floor(line.length / 2)])
    if (!bounds.contains(p)) continue
    if (!best || len > best.len) best = { len, p }
  }
  return best ? best.p : null
}

const feature = (geometry: unknown) => ({ type: 'Feature', properties: {}, geometry }) as never

export default function PgaMapCanvas({ view, description }: { view: PgaMapView; description: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const narrow = window.innerWidth < 640
    const touch = L.Browser.mobile || L.Browser.touch
    const hub = view.view === 'hub'
    const selectedKey = view.view === 'neighborhood' ? view.slug : null
    const map = L.map(el, { scrollWheelZoom: false, dragging: !touch, keyboard: true, zoomSnap: 0.25, maxZoom: 18, minZoom: 12 })

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors · Parcels, roads and water: Palm Beach County GIS',
    }).addTo(map)

    const b = viewBounds(view)
    const fit = () => map.fitBounds(b, { padding: hub ? [14, 14] : [20, 20], maxZoom: hub ? 15 : 17, animate: false })
    fit()
    const frame = map.getBounds().pad(0.02)

    // Community outline, then golf and water, under everything else.
    L.geoJSON(feature(BOUNDARY), { style: () => ({ color: INK, weight: 3, dashArray: '2 6', fillColor: '#ffffff', fillOpacity: 0.35 }), interactive: false }).addTo(map)
    L.geoJSON(feature(GOLF), { style: () => ({ color: GREEN, weight: 1, fillColor: GREEN, fillOpacity: 0.38 }), interactive: false }).addTo(map)
    L.geoJSON(feature(WATER), { style: () => ({ color: BLUE, weight: 0.5, fillColor: BLUE, fillOpacity: 0.55 }), interactive: false }).addTo(map)

    // Roads: boundary highways heavier, community roads lighter.
    for (const r of MAP_ROADS) {
      for (const line of r.lines) {
        L.polyline(line.map(ll), { color: r.internal ? '#ffffff' : '#475569', weight: r.internal ? 5 : 4, opacity: 0.95, interactive: false }).addTo(map)
        if (r.internal) L.polyline(line.map(ll), { color: '#64748b', weight: 2, opacity: 1, interactive: false }).addTo(map)
      }
    }

    // Neighborhood outlines.
    for (const n of NEIGHBORHOODS) {
      const selected = n.key === selectedKey
      let style: L.PathOptions
      if (selected) style = { color: INK, weight: 4, fillColor: GOLD, fillOpacity: 0.5 }
      else if (n.guide) style = hub ? { color: GOLD, weight: 2.5, fillColor: GOLD, fillOpacity: 0.38 } : { color: GOLD, weight: 1.5, fillColor: GOLD, fillOpacity: 0.16 }
      else style = { color: MUTED, weight: 1, dashArray: '4 4', fillColor: '#94a3b8', fillOpacity: hub ? 0.22 : 0.14 }
      L.geoJSON(feature(n.outline), { style: () => style, interactive: false }).addTo(map)
    }

    const labelMarkers: { m: L.Marker; priority: number; anchor?: L.LatLng; leader?: L.Polyline; leaderFrom?: number }[] = []

    // Road names.
    for (const r of MAP_ROADS) {
      if (!hub && !r.internal) continue
      const p = labelPoint(r.lines, frame)
      if (p) labelMarkers.push({ m: L.marker(p, { icon: labelIcon(roadLabel(r.name)), interactive: false, keyboard: false }).addTo(map), priority: r.internal ? 4 : 2 })
    }

    // Neighborhood labels: the selected one, then guides, then the rest (which give way first).
    for (const n of NEIGHBORHOODS) {
      const selected = n.key === selectedKey
      if (!frame.contains(ll(n.position))) continue
      const m = L.marker(ll(n.position), {
        icon: labelIcon(neighborhoodLabel(n, { selected, muted: !hub && !selected, narrow })),
        keyboard: false,
        riseOnHover: true,
        zIndexOffset: selected ? 1000 : n.guide ? 500 : 0,
      }).addTo(map)
      // A guide label pushed well off its neighborhood gets a line back to it.
      const leader = n.guide ? L.polyline([], { color: INK, weight: 1, interactive: false }).addTo(map) : undefined
      labelMarkers.push({ m, priority: selected ? 0 : n.guide ? 1 : 5, anchor: leader && L.latLng(ll(n.position)), leader, leaderFrom: 40 })
    }

    // Resort and clubhouse pin.
    {
      const anchor = L.latLng(ll(RESORT_PIN.position))
      if (frame.contains(anchor)) {
        L.circleMarker(anchor, { radius: 6, color: '#fff', weight: 2, fillColor: INK, fillOpacity: 1, interactive: false }).addTo(map)
        const leader = L.polyline([], { color: INK, weight: 1.5, interactive: false }).addTo(map)
        const m = L.marker(anchor, { icon: labelIcon(pinLabel(narrow ? RESORT_PIN.short : RESORT_PIN.label, narrow)), interactive: false, keyboard: false }).addTo(map)
        labelMarkers.push({ m, priority: 0.5, anchor, leader })
      }
    }

    // Entrances.
    for (const e of MAP_ENTRANCES) {
      const anchor = L.latLng(ll(e.position))
      if (!frame.contains(anchor)) continue
      L.circleMarker(anchor, { radius: 5, color: INK, weight: 2, fillColor: '#fff', fillOpacity: 1, interactive: false }).addTo(map)
      if (hub) {
        const leader = L.polyline([], { color: INK, weight: 1, interactive: false }).addTo(map)
        const m = L.marker(anchor, { icon: labelIcon(entranceLabel('Entrance')), interactive: false, keyboard: false }).addTo(map)
        labelMarkers.push({ m, priority: 3, anchor, leader })
      }
    }

    el.setAttribute('role', 'region')
    el.setAttribute('aria-label', description)

    // Greedy label de-cluttering, as on the Abacoa maps: the most important
    // labels stay put, the rest slide until they stop overlapping, and a
    // neighborhood with no guide is hidden when there is no room for it.
    const OFFSETS: [number, number][] = []
    for (const dy of [0, 18, -18, 36, -36, 54, -54, 72, -72, 90, -90, 108, -108, 126, -126]) {
      for (const dx of [0, 25, -25, 50, -50, 75, -75, 100, -100, 125, -125, 150, -150]) OFFSETS.push([dx, dy])
    }
    OFFSETS.sort((p, q) => Math.abs(p[0]) + Math.abs(p[1]) - (Math.abs(q[0]) + Math.abs(q[1])))
    const declutter = () => {
      const placed: DOMRect[] = []
      const ordered = [...labelMarkers].sort((x, y) => x.priority - y.priority)
      const box = el.getBoundingClientRect()
      for (const { m, priority, anchor, leader, leaderFrom = 0 } of ordered) {
        const inner = m.getElement()?.firstElementChild as HTMLElement | null
        if (!inner) continue
        inner.style.visibility = ''
        leader?.setLatLngs([])
        let done = false
        const maxShift = priority <= 1 ? (narrow ? 50 : 150) : priority >= 5 ? 36 : 72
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
            if (anchor && leader && Math.abs(dx) + Math.abs(dy) > leaderFrom) {
              const pt = map.latLngToContainerPoint(anchor)
              leader.setLatLngs([anchor, map.containerPointToLatLng(pt.add([dx, dy]))])
            }
            break
          }
        }
        if (!done) {
          inner.style.setProperty('--dx', '0px')
          inner.style.setProperty('--dy', '0px')
          // A phone cannot fit every guide name: the rest appear on zooming in, and all are listed under the map.
          if (priority >= 2 || (narrow && priority === 1 && leaderFrom > 0)) inner.style.visibility = 'hidden'
          else placed.push(inner.getBoundingClientRect())
        }
      }
    }
    let declutterTimer: ReturnType<typeof setTimeout> | undefined
    const scheduleDeclutter = () => {
      clearTimeout(declutterTimer)
      declutterTimer = setTimeout(declutter, 30)
    }
    map.on('zoomend moveend resize', scheduleDeclutter)
    scheduleDeclutter()

    const reset = new L.Control({ position: 'topleft' })
    reset.onAdd = () => {
      const a = L.DomUtil.create('a', 'leaflet-bar')
      a.href = '#'
      a.role = 'button'
      a.title = 'Reset map view'
      a.setAttribute('aria-label', 'Reset map view')
      a.style.cssText = 'display:flex;align-items:center;justify-content:center;width:34px;height:34px;background:#fff;color:#0f2233;font:700 16px/1 system-ui;text-decoration:none'
      a.innerHTML = '&#8634;'
      L.DomEvent.on(a, 'click', (e) => {
        L.DomEvent.preventDefault(e)
        fit()
      })
      L.DomEvent.disableClickPropagation(a)
      return a
    }
    reset.addTo(map)

    let lastWidth = el.clientWidth
    const ro = new ResizeObserver(() => {
      map.invalidateSize({ animate: false })
      const w = el.clientWidth
      if (lastWidth === 0 && w > 0) {
        fit()
        scheduleDeclutter()
      }
      lastWidth = w
    })
    ro.observe(el)

    return () => {
      clearTimeout(declutterTimer)
      ro.disconnect()
      map.remove()
    }
  }, [view, description])

  return <div ref={ref} className="h-full w-full" />
}
