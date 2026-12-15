// How a shaded zone is drawn on a guide map (Leaflet polygon options) and in the
// legend under it. One function, so the map and its legend cannot disagree.
//
// 'light' and 'strong' are the airport-noise style every guide used before
// 2026-12-15 (a muted red, dashed, under the gold boundary); they are unchanged.
// 'context' is a neutral slate for a neighbouring place that carries no warning,
// such as Steeplechase and Horseshoe Acres showing each other.

import type { GuideMapZone } from './types.ts'

export interface ZoneStyle {
  color: string
  weight: number
  opacity: number
  dashArray: string
  fillColor: string
  fillOpacity: number
  /** Legend swatch border and fill. */
  swatchBorder: string
  swatchFill: string
}

const NOISE = '#b4413a'
const SLATE = '#64748b'

export function zoneStyle(tone: GuideMapZone['tone']): ZoneStyle {
  if (tone === 'context') {
    return {
      color: SLATE,
      weight: 2,
      opacity: 0.8,
      dashArray: '4 4',
      fillColor: SLATE,
      fillOpacity: 0.1,
      swatchBorder: SLATE,
      swatchFill: 'rgba(100,116,139,0.15)',
    }
  }
  const strong = tone === 'strong'
  return {
    color: NOISE,
    weight: 2,
    opacity: 0.85,
    dashArray: '6 5',
    fillColor: NOISE,
    fillOpacity: strong ? 0.3 : 0.17,
    swatchBorder: NOISE,
    swatchFill: strong ? 'rgba(180,65,58,0.36)' : 'rgba(180,65,58,0.2)',
  }
}
