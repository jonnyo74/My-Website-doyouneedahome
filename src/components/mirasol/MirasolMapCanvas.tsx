'use client'

import L from 'leaflet'
import { useEffect, useRef } from 'react'
import map from '@/lib/mirasolMap.generated.json'
import type { MapStreet } from './types'

/**
 * The Leaflet half of the Mirasol street map, after the Abacoa maps: county lot
 * shapes and OpenStreetMap golf holes over OpenStreetMap tiles. Every label is
 * a real link to its entry in the written guide, built from the same records.
 * On touch screens one finger scrolls the page, never the map.
 */

const GOLD = '#a8832d'
const INK = '#0f2233'
const SUNRISE = '#c2410c'
const SUNSET = '#6d28d9'

type LngLat = number[]
const ll = (p: LngLat): [number, number] => [p[1], p[0]]
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string)
const FONT = 'var(--font-sans, system-ui, sans-serif)'
const icon = (html: string) => L.divIcon({ html, className: '', iconSize: undefined, iconAnchor: [0, 0] })
const shifted = 'display:inline-flex;align-items:center;white-space:nowrap;transform:translate(calc(-50% + var(--dx,0px)),calc(-50% + var(--dy,0px)));box-shadow:0 1px 4px rgba(0,0,0,.3);'

function streetPin(s: MapStreet, narrow: boolean): string {
  const size = narrow ? 18 : 22
  const style = `${shifted}gap:6px;font:600 12px/1 ${FONT};text-decoration:none;color:${INK};background:#fff;border:${narrow ? 1 : 2}px solid ${s.featured ? GOLD : '#64748b'};border-radius:9999px;padding:${narrow ? 1 : 2}px;`
  const num = `<span style="display:inline-flex;align-items:center;justify-content:center;min-width:${size}px;height:${size}px;border-radius:9999px;background:${s.featured ? GOLD : INK};color:${s.featured ? INK : '#fff'};font-size:${narrow ? 10 : 12}px">${s.marker}</span>`
  const name = narrow ? '' : `<span data-name style="padding-right:7px">${esc(s.label)}</span>`
  return `<a href="#${esc(s.anchor)}" style="${style}" aria-label="${s.marker}: ${esc(s.title)}. Open its guide entry">${num}${name}</a>`
}

function placeLabel(text: string): string {
  return `<span style="${shifted}font:600 11px/1.2 ${FONT};background:${INK};color:#fff;border-radius:3px;padding:4px 7px">${esc(text)}</span>`
}

export default function MirasolMapCanvas({ streets }: { streets: MapStreet[] }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const narrow = window.innerWidth < 640
    const touch = L.Browser.mobile || L.Browser.touch
    const m = L.map(el, { scrollWheelZoom: false, dragging: !touch, keyboard: true, zoomSnap: 0.25, minZoom: 12.5, maxZoom: 18 })
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors · Lots and roads: Palm Beach County GIS',
    }).addTo(m)

    const bounds = L.latLngBounds(map.villages.flatMap((v) => v.lots.flatMap((r) => r.map(ll))))
    const frame = () => m.fitBounds(bounds, { padding: [14, 14], animate: false })
    frame()

    const byId = new Map(streets.map((s) => [s.id, s]))
    for (const v of map.villages) {
      const s = byId.get(v.id)
      for (const ring of v.lots) {
        L.polygon(ring.map(ll), { color: s?.featured ? GOLD : '#475569', weight: 1, fillColor: s?.featured ? GOLD : '#64748b', fillOpacity: s?.featured ? 0.55 : 0.3, interactive: false }).addTo(m)
      }
    }
    for (const line of map.routes) L.polyline(line.map(ll), { color: INK, weight: 3, opacity: 0.75, interactive: false }).addTo(m)
    for (const h of map.holes) L.polyline(h.line.map(ll), { color: h.course === 'Sunrise' ? SUNRISE : SUNSET, weight: 2, dashArray: '5 4', opacity: 0.9, interactive: false }).addTo(m)

    // Hole numbers appear once the lots are big enough to read them against.
    const holeNumbers = L.layerGroup(
      map.holes.map((h) =>
        L.marker(ll(h.line[h.line.length - 1]), {
          interactive: false,
          keyboard: false,
          icon: icon(`<span style="display:inline-block;transform:translate(-50%,-50%);font:700 10px/16px ${FONT};min-width:16px;text-align:center;border-radius:9999px;background:#fff;border:1px solid ${h.course === 'Sunrise' ? SUNRISE : SUNSET};color:${h.course === 'Sunrise' ? SUNRISE : SUNSET}">${h.n}</span>`),
        }),
      ),
    )

    const labels: { marker: L.Marker; priority: number }[] = []
    const place = (at: LngLat, text: string, priority: number) => {
      L.circleMarker(ll(at), { radius: 5, color: '#fff', weight: 2, fillColor: INK, fillOpacity: 1, interactive: false }).addTo(m)
      labels.push({ marker: L.marker(ll(at), { icon: icon(placeLabel(text)), interactive: false, keyboard: false, zIndexOffset: 500 }).addTo(m), priority })
    }
    place(map.places.clubhouse, narrow ? 'Clubhouse' : 'Clubhouse, fitness and pool (approx.)', 0)
    // A phone has room for the clubhouse and gates; courts and course names wait for a wider screen.
    if (!narrow) place(map.places.courts, 'Racquet courts', 3)
    place(map.places.westGate, narrow ? 'Blvd gate' : 'Mirasol Blvd gate', 1)
    place(map.places.eastGate, narrow ? 'Way gate' : 'Mirasol Way gate', 1)
    for (const [course, color] of narrow ? [] : ([['sunrise', SUNRISE], ['sunset', SUNSET]] as const)) {
      labels.push({
        priority: 2,
        marker: L.marker(ll(map.places[course]), { interactive: false, keyboard: false, icon: icon(`<span style="${shifted}font:italic 700 12px/1 ${FONT};background:#fff;color:${color};border:1px solid ${color};border-radius:3px;padding:4px 7px">${course === 'sunrise' ? 'Sunrise Course' : 'Sunset Course'}</span>`) }).addTo(m),
      })
    }
    for (const s of streets) labels.push({ marker: L.marker(ll(s.position), { icon: icon(streetPin(s, narrow)), keyboard: false, riseOnHover: true, zIndexOffset: s.featured ? 1000 : 800 }).addTo(m), priority: s.featured ? 4 : 5 })

    el.setAttribute('role', 'region')
    el.setAttribute('aria-label', 'Map of Mirasol villages, golf holes, clubhouse and gates. The numbered list under the map links to the same entries.')

    // De-cluttering: a street label first tries its full name nearby, then
    // falls back to its number alone, which the key under the map explains.
    const offsets: [number, number][] = []
    // A label may only step a little way off its street: on a phone every pixel is about 12 metres.
    for (const dy of narrow ? [0, 12, -12, 22, -22] : [0, 24, -24, 44, -44]) for (const dx of narrow ? [0, 12, -12, 22, -22] : [0, 40, -40, 72, -72]) offsets.push([dx, dy])
    offsets.sort((p, q) => Math.abs(p[0]) + Math.abs(p[1]) - (Math.abs(q[0]) + Math.abs(q[1])))
    const declutter = () => {
      if (m.getZoom() >= 15.5) holeNumbers.addTo(m)
      else holeNumbers.remove()
      const box = el.getBoundingClientRect()
      const placed: DOMRect[] = []
      for (const { marker } of [...labels].sort((a, b) => a.priority - b.priority)) {
        const inner = marker.getElement()?.firstElementChild as HTMLElement | null
        if (!inner) continue
        const name = inner.querySelector<HTMLElement>('[data-name]')
        const forms = name ? ['', 'none'] : ['']
        let done = false
        for (const form of forms) {
          if (name) name.style.display = form
          for (const [dx, dy] of offsets) {
            inner.style.setProperty('--dx', `${dx}px`)
            inner.style.setProperty('--dy', `${dy}px`)
            const r = inner.getBoundingClientRect()
            const hit = placed.some((p) => !(r.right < p.left - 1 || r.left > p.right + 1 || r.bottom < p.top - 1 || r.top > p.bottom + 1))
            if (!hit && r.left >= box.left && r.right <= box.right && r.top >= box.top && r.bottom <= box.bottom - 18) {
              placed.push(r)
              done = true
              break
            }
          }
          if (done) break
        }
        if (!done) {
          inner.style.setProperty('--dx', '0px')
          inner.style.setProperty('--dy', '0px')
          placed.push(inner.getBoundingClientRect())
        }
      }
    }
    let timer: ReturnType<typeof setTimeout> | undefined
    const schedule = () => {
      clearTimeout(timer)
      timer = setTimeout(declutter, 30)
    }
    m.on('zoomend moveend resize', schedule)
    schedule()

    const reset = new L.Control({ position: 'topleft' })
    reset.onAdd = () => {
      const a = L.DomUtil.create('a', 'leaflet-bar')
      a.href = '#street-map'
      a.role = 'button'
      a.title = 'Reset map view'
      a.setAttribute('aria-label', 'Reset map view')
      a.style.cssText = `display:flex;align-items:center;justify-content:center;width:34px;height:34px;background:#fff;color:${INK};font:700 16px/1 system-ui;text-decoration:none`
      a.innerHTML = '&#8634;'
      L.DomEvent.on(a, 'click', (e) => {
        L.DomEvent.preventDefault(e)
        frame()
      })
      L.DomEvent.disableClickPropagation(a)
      return a
    }
    reset.addTo(m)

    let width = el.clientWidth
    const ro = new ResizeObserver(() => {
      m.invalidateSize({ animate: false })
      if (width === 0 && el.clientWidth > 0) frame()
      width = el.clientWidth
    })
    ro.observe(el)
    return () => {
      clearTimeout(timer)
      ro.disconnect()
      m.remove()
    }
  }, [streets])

  return <div ref={ref} className="h-full w-full" />
}
