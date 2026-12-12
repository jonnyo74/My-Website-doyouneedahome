'use client'

import L from 'leaflet'
import { useEffect, useRef } from 'react'
import shapes from '@/lib/historicWpb/districtShapes.generated.json'
import type { DistrictShape, LngLat } from '@/lib/historicWpb/listings'

/**
 * The Leaflet half of the historic district map, built like the Sonoma Isles,
 * Alton and Abacoa maps: Leaflet from node_modules, OpenStreetMap tiles,
 * divIcon labels. Boundaries are the City of West Palm Beach's own district
 * polygons (lib/historicWpb/districtShapes.generated.json). One finger scrolls
 * the page on touch devices. Every district on the map is also listed as plain
 * HTML under it.
 */

export interface MapDistrict {
  id: string
  name: string
  kind: 'residential' | 'commercial' | 'institutional'
  nrYear?: number
  guideHref?: string
}

export const NR_COLOR = '#a8832d'
export const LOCAL_COLOR = '#1f7a74'
export const OTHER_COLOR = '#64748b'
export const SITE_COLOR = '#b4233c'
const INK = '#0f2233'
const FONT = 'var(--font-sans, system-ui, sans-serif)'

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string)
const ll = (p: LngLat): [number, number] => [p[1], p[0]]
const SHIFT = 'transform:translate(-50%,-50%)'
const pill = (text: string, border: string, narrow: boolean) =>
  `<span style="font:600 ${narrow ? 10 : 11}px/1.2 ${FONT};display:inline-block;white-space:nowrap;${SHIFT};padding:${narrow ? '2px 6px' : '3px 8px'};border-radius:9999px;box-shadow:0 1px 4px rgba(0,0,0,.3);background:#fff;color:${INK};border:2px solid ${border}">${esc(text)}</span>`

const DATA = shapes as unknown as { districts: DistrictShape[]; sites: LngLat[][] }

/** Rough label point: the middle of the ring's bounding box. */
function centre(ring: LngLat[]): LngLat {
  const xs = ring.map((p) => p[0])
  const ys = ring.map((p) => p[1])
  return [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2]
}

/** Labels appear from this zoom up; below it the districts are too close to label legibly. */
const LABEL_ZOOM = 15

export default function HistoricMapCanvas({ districts, description, showSites, focus }: { districts: MapDistrict[]; description: string; showSites: boolean; focus: { id: string; n: number } | null }) {
  const ref = useRef<HTMLDivElement>(null)
  const sitesRef = useRef<L.LayerGroup | null>(null)
  const mapRef = useRef<L.Map | null>(null)
  const polysRef = useRef(new Map<string, L.Polygon>())

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const narrow = window.innerWidth < 640
    const touch = L.Browser.mobile || L.Browser.touch
    const map = L.map(el, { scrollWheelZoom: false, dragging: !touch, keyboard: true, zoomSnap: 0.25, maxZoom: 18, minZoom: 12 })
    mapRef.current = map
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors · Historic district boundaries: City of West Palm Beach GIS',
    }).addTo(map)

    const byId = new Map(districts.map((d) => [d.id, d]))
    const labels = L.layerGroup()
    polysRef.current.clear()
    const all: [number, number][] = []
    for (const s of DATA.districts) {
      const d = byId.get(s.id)
      if (!d) continue
      const color = d.kind !== 'residential' ? OTHER_COLOR : d.nrYear ? NR_COLOR : LOCAL_COLOR
      const latlngs = s.rings.map((r) => r.map(ll))
      latlngs.flat().forEach((p) => all.push(p))
      const poly = L.polygon(latlngs, { color, weight: 2, fillColor: color, fillOpacity: 0.32 }).addTo(map)
      polysRef.current.set(s.id, poly)
      const lines = [
        `<strong>${esc(d.name)}</strong>`,
        'City of West Palm Beach historic district',
        d.nrYear ? `Also on the National Register, listed ${d.nrYear}` : 'Not a National Register district',
        d.guideHref ? `<a href="${esc(d.guideHref)}" style="color:${INK};font-weight:700">Read the ${esc(d.name)} guide →</a>` : '',
      ].filter(Boolean)
      poly.bindPopup(`<div style="font:500 12px/1.5 ${FONT};color:${INK}">${lines.join('<br>')}</div>`, { closeButton: false })
      if (d.kind === 'residential') {
        L.marker(ll(centre(s.rings[0])), { icon: L.divIcon({ html: pill(d.name, color, narrow), className: '', iconSize: undefined, iconAnchor: [0, 0] }), interactive: false, keyboard: false }).addTo(labels)
      }
    }

    const sites = L.layerGroup()
    for (const ring of DATA.sites) {
      L.polygon(ring.map(ll), { color: SITE_COLOR, weight: 2, fillColor: SITE_COLOR, fillOpacity: 0.55 })
        .bindPopup(`<div style="font:500 12px/1.5 ${FONT};color:${INK}"><strong>Individually designated site</strong><br>A property the City designates on its own, outside or inside a district</div>`, { closeButton: false })
        .addTo(sites)
    }
    sitesRef.current = sites

    const syncLabels = () => (map.getZoom() >= LABEL_ZOOM ? labels.addTo(map) : labels.remove())
    map.on('zoomend', syncLabels)

    const bounds = L.latLngBounds(all)
    const fit = () => map.fitBounds(bounds, { padding: [12, 12], maxZoom: 15, animate: false })
    fit()
    syncLabels()

    el.setAttribute('role', 'region')
    el.setAttribute('aria-label', description)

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
      if (lastWidth === 0 && w > 0) fit()
      lastWidth = w
    })
    ro.observe(el)
    return () => {
      ro.disconnect()
      map.remove()
      mapRef.current = null
    }
  }, [districts, description])

  useEffect(() => {
    const map = mapRef.current
    const poly = focus ? polysRef.current.get(focus.id) : undefined
    if (!map || !poly) return
    map.fitBounds(poly.getBounds(), { padding: [30, 30], maxZoom: 17 })
    poly.openPopup(poly.getBounds().getCenter())
  }, [focus])

  useEffect(() => {
    const map = mapRef.current
    const sites = sitesRef.current
    if (!map || !sites) return
    if (showSites) sites.addTo(map)
    else sites.remove()
  }, [showSites])

  return <div ref={ref} className="h-full w-full" />
}
