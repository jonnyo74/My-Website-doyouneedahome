// Full-search links for the community guides. Every link is built from the same
// locations as the widget on the page, so "View All" can never widen to the city.

import type { ScopeLocation } from '../abacoaScopes.ts'

export interface SearchFilter {
  propertyTypes?: readonly string[]
  minPrice?: number
  maxPrice?: number
  sold?: boolean
}

export function guideSearchUrl(area: string, locations: ScopeLocation[], f: SearchFilter = {}): string {
  const order = f.sold ? 'soldDate%2Cdesc' : 'sourceCreationDate%2Cdesc'
  let url = `https://search.doyouneedahome.com/search?area=${encodeURIComponent(area)}&hvl=3&s[orderBy]=${order}&s[page]=1`
  locations.forEach((loc, i) => {
    for (const [k, v] of Object.entries(loc)) url += `&s[locations][${i}][${k}]=${encodeURIComponent(String(v))}`
  })
  ;(f.propertyTypes ?? []).forEach((t, i) => (url += `&s[propertyTypes][${i}]=${t}`))
  if (f.minPrice) url += `&s[minPrice]=${f.minPrice}`
  if (f.maxPrice) url += `&s[maxPrice]=${f.maxPrice}`
  if (f.sold) url += '&s[includePending]=f&s[soldOnly]=true'
  return url
}
