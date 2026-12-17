import { FEATURE_FETCH_RADIUS_M } from './config'
import { bboxAround, quantiseBBox } from './geo'

/**
 * The exact request URLs the analyzer makes for a property.
 *
 * Shared by the server page and the client component on purpose. The page asks
 * the browser to start these fetches while the HTML is still arriving
 * (`preload(..., { as: 'fetch' })`), and the browser only hands a preloaded
 * response to a later `fetch()` when the URL matches byte for byte. Building
 * both from one function is what keeps that true.
 */
export function featuresUrl(lat: number, lng: number): string {
  const bbox = quantiseBBox(bboxAround(lat, lng, FEATURE_FETCH_RADIUS_M))
  return `/api/sunshade/features?bbox=${bbox.join(',')}`
}

/** Pools come on their own, slower request so they never delay the shadows. */
export function poolsUrl(lat: number, lng: number): string {
  return `${featuresUrl(lat, lng)}&layer=pools`
}

export function parcelUrl(lat: number, lng: number, query = ''): string {
  const params = new URLSearchParams({ lat: String(lat), lng: String(lng) })
  if (query) params.set('q', query)
  return `/api/sunshade/parcel?${params.toString()}`
}
