// Hero and share images for the Batch 3 pages that have no owned photography:
// Delaire Country Club, Seven Bridges and Seagate. Each is cut from Palm Beach
// County's public aerial photography of the community itself (2026 where the
// county image service answers, otherwise its 2023 map service). Cropped,
// resized and given a mild saturation lift. Nothing added or removed.
//
//   node scripts/build-batch3-aerials.mjs [slug]
import { mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

// The 2026 county ImageServer first; the county's 2023 map service if it is unreachable.
const SERVERS = [
  { year: 2026, url: 'https://gis.pbcgov.org/image/rest/services/Aerialphotgraphy_2026_WebMercator/ImageServer/exportImage', format: 'tiff' },
  { year: 2023, url: 'https://maps.co.palm-beach.fl.us/arcgis/rest/services/Aerials/2023/MapServer/export', format: 'png32' },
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

const JOBS = [
  // Clubhouse, the three nines and the homes along Live Oak Boulevard and White Cedar Lane
  { slug: 'delaire-country-club', title: ['Delaire', 'Country Club'], bbox: '-80.1199,26.4248,-80.1051,26.4323' },
  // Clubhouse, the central lakes and the bridges, with Lyons Road on the east edge
  { slug: 'seven-bridges', title: ['Seven Bridges'], bbox: '-80.2039,26.4243,-80.1881,26.4323' },
  // The neighborhood between the Intracoastal and A1A, with the beach to the east
  { slug: 'seagate', title: ['Seagate', 'Delray Beach'], bbox: '-80.0684,26.4462,-80.0566,26.4522' },
]

const only = process.argv[2]
for (const job of JOBS.filter((j) => !only || j.slug === only)) {
  const dir = new URL(`../public/images/${job.slug}/`, import.meta.url)
  mkdirSync(dir, { recursive: true })
  const out = (name) => fileURLToPath(new URL(name, dir))
  const { year, source } = await exportAerial(job.bbox)

  const base = () => sharp(source).removeAlpha().modulate({ saturation: 1.15, brightness: 1.08 })
  const jpeg = { quality: 74, mozjpeg: true }
  await base().jpeg(jpeg).toFile(out(`${job.slug}-aerial.jpg`))
  await base().resize({ width: 1000 }).jpeg(jpeg).toFile(out(`${job.slug}-aerial-1000.jpg`))

  const lines = job.title.map((t, i) => `<text x="56" y="${250 + i * 72}">${t}</text>`).join('')
  const sub = 250 + (job.title.length - 1) * 72 + 64
  const card = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
<stop offset="0" stop-color="#0B1929" stop-opacity="0.96"/><stop offset="0.38" stop-color="#0B1929" stop-opacity="0.86"/><stop offset="0.68" stop-color="#0B1929" stop-opacity="0"/>
</linearGradient></defs>
<rect width="1200" height="630" fill="url(#g)"/>
<g fill="#fff" font-family="Georgia, serif" font-size="60" font-weight="700">${lines}</g>
<text x="56" y="${sub}" font-family="Georgia, serif" font-size="28" fill="#E2C581">Homes for sale and real estate guide</text>
<g font-family="Arial, sans-serif" font-size="20" fill="#E2E8F0"><text x="56" y="560">DO Homes Group</text><text x="56" y="590">Aerial: Palm Beach County, ${year}</text></g>
</svg>`
  const share = await base().resize({ width: 1200, height: 630, fit: 'cover' }).toBuffer()
  await sharp(share).composite([{ input: Buffer.from(card) }]).jpeg({ quality: 82, mozjpeg: true }).toFile(out(`${job.slug}-aerial-og.jpg`))
  console.log(`${job.slug}: ${year} aerial, source ${(source.length / 1048576).toFixed(1)} MB`)
}
