// Hero (and share) images for community guides with no owned ground photography:
// a crop of Palm Beach County's public aerial photography of the community itself
// (2026 where the county image service answers, otherwise its 2023 map service).
// Cropped, resized and given a mild saturation lift. Nothing added or removed.
//
//   node scripts/build-guide-aerials.mjs [slug]
import { mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const SERVERS = [
  { year: 2026, url: 'https://gis.pbcgov.org/image/rest/services/Aerialphotgraphy_2026_WebMercator/ImageServer/exportImage', format: 'tiff' },
  { year: 2023, url: 'https://maps.co.palm-beach.fl.us/arcgis/rest/services/Aerials/2023/MapServer/export', format: 'png32' },
]

const JOBS = [
  // The plat, its canals and the North Palm Beach Waterway on the east edge.
  { slug: 'harbour-isles', bbox: '-80.0772,26.8276,-80.0610,26.8358' },
  // The townhouse rows and houses, with West Boynton Beach Boulevard along the south.
  { slug: 'boynton-gardens', bbox: '-80.13548,26.52729,-80.12862,26.53079' },
  // The 364-townhome plat, Burns Road along the north and the hospital campus at the northwest.
  { slug: 'sandalwood-estates', bbox: '-80.08947,26.82442,-80.07481,26.83192' },
  // The 584 townhomes, framed on MLS rooftop positions with padding (no recorded plat line pulled yet).
  { slug: 'garden-lakes', bbox: '-80.1150,26.8405,-80.1035,26.8465' },
]

async function exportAerial(bbox) {
  for (const s of SERVERS) {
    const params = new URLSearchParams({ bbox, bboxSR: '4326', imageSR: '3857', size: '2000,1140', format: s.format, f: 'image' })
    try {
      const res = await fetch(`${s.url}?${params}`, { signal: AbortSignal.timeout(90_000) })
      if (res.ok && res.headers.get('content-type')?.startsWith('image/')) return { year: s.year, source: Buffer.from(await res.arrayBuffer()) }
      console.warn(`${s.year}: ${res.status} ${res.headers.get('content-type')}`)
    } catch (e) {
      console.warn(`${s.year}: ${e.cause?.code ?? e.message}`)
    }
  }
  throw new Error('no county aerial service answered')
}

const only = process.argv[2]
for (const job of JOBS.filter((j) => !only || j.slug === only)) {
  const dir = new URL(`../public/images/${job.slug}/`, import.meta.url)
  mkdirSync(dir, { recursive: true })
  const { year, source } = await exportAerial(job.bbox)
  await sharp(source).removeAlpha().modulate({ saturation: 1.15, brightness: 1.08 }).jpeg({ quality: 74, mozjpeg: true })
    .toFile(fileURLToPath(new URL(`${job.slug}-aerial.jpg`, dir)))
  console.log(`${job.slug}: ${year} aerial, source ${(source.length / 1048576).toFixed(1)} MB`)
}
