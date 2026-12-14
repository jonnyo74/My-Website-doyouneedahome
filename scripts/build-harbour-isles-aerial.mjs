// Hero (and share) image for Harbour Isles, which has no owned ground photography:
// a crop of Palm Beach County's public aerial photography of the plat itself
// (2026 where the county image service answers, otherwise its 2023 map service).
// Cropped, resized and given a mild saturation lift. Nothing added or removed.
//
//   node scripts/build-harbour-isles-aerial.mjs
import { mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const SERVERS = [
  { year: 2026, url: 'https://gis.pbcgov.org/image/rest/services/Aerialphotgraphy_2026_WebMercator/ImageServer/exportImage', format: 'tiff' },
  { year: 2023, url: 'https://maps.co.palm-beach.fl.us/arcgis/rest/services/Aerials/2023/MapServer/export', format: 'png32' },
]
// The plat, its canals and the North Palm Beach Waterway on the east edge.
const BBOX = '-80.0772,26.8276,-80.0610,26.8358'

for (const s of SERVERS) {
  const params = new URLSearchParams({ bbox: BBOX, bboxSR: '4326', imageSR: '3857', size: '2000,1140', format: s.format, f: 'image' })
  try {
    const res = await fetch(`${s.url}?${params}`, { signal: AbortSignal.timeout(90_000) })
    if (!res.ok || !res.headers.get('content-type')?.startsWith('image/')) { console.warn(`${s.year}: ${res.status}`); continue }
    const source = Buffer.from(await res.arrayBuffer())
    const dir = new URL('../public/images/harbour-isles/', import.meta.url)
    mkdirSync(dir, { recursive: true })
    await sharp(source).removeAlpha().modulate({ saturation: 1.15, brightness: 1.08 }).jpeg({ quality: 74, mozjpeg: true })
      .toFile(fileURLToPath(new URL('harbour-isles-aerial.jpg', dir)))
    console.log(`harbour-isles: ${s.year} aerial, source ${(source.length / 1048576).toFixed(1)} MB`)
    process.exit(0)
  } catch (e) {
    console.warn(`${s.year}: ${e.cause?.code ?? e.message}`)
  }
}
throw new Error('no county aerial service answered')
