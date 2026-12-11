// Hero and share images for /communities/sonoma-isles.
//  * the hero and OG card are cut from Palm Beach County's public aerial photography of the
//    community itself (cropped and resized, mild saturation lift; nothing added or removed)
//  * the model-home photographs are John Oliver's originals already in the repository,
//    re-encoded to WebP and renamed for what they show (the originals stay untouched)
//   node scripts/build-sonoma-isles-images.mjs
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const DIR = new URL('../public/images/sonoma-isles/', import.meta.url)
const out = (n) => fileURLToPath(new URL(n, DIR))
const SERVER = 'https://gis.pbcgov.org/image/rest/services/Aerialphotgraphy_2026_WebMercator/ImageServer/exportImage'
const my = (lat) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360))

async function aerial([w, s, e, n], width) {
  const ratio = (e - w) / (my(n) - my(s)) / (180 / Math.PI)
  const height = Math.round(width / ratio)
  const p = new URLSearchParams({ bbox: `${w},${s},${e},${n}`, bboxSR: '4326', imageSR: '3857', size: `${width},${height}`, format: 'tiff', f: 'image' })
  // The county image server answers 500 now and then; a retry succeeds.
  for (let i = 0; i < 6; i++) {
    const res = await fetch(`${SERVER}?${p}`)
    if (res.ok && res.headers.get('content-type')?.startsWith('image/')) return Buffer.from(await res.arrayBuffer())
    await new Promise((r) => setTimeout(r, 1500))
  }
  throw new Error('aerial failed')
}

const src = await aerial([-80.1745, 26.9335, -80.1535, 26.9515], 2400)
const base = () => sharp(src).removeAlpha().modulate({ saturation: 1.12, brightness: 1.06 })
await base().resize({ width: 2000 }).webp({ quality: 74 }).toFile(out('sonoma-isles-aerial.webp'))
await base().resize({ width: 900 }).webp({ quality: 72 }).toFile(out('sonoma-isles-aerial-900.webp'))
const hh = await sharp(out('sonoma-isles-aerial.webp')).metadata()
await sharp(out('sonoma-isles-aerial.webp')).extract({ left: 0, top: Math.round(hh.height * 0.27), width: hh.width, height: 900 }).webp({ quality: 74 }).toFile(out('sonoma-isles-aerial-wide.webp'))
const meta = await sharp(out('sonoma-isles-aerial.webp')).metadata()
console.log('aerial', meta.width, meta.height)

const card = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0B1929" stop-opacity="0.92"/><stop offset="0.42" stop-color="#0B1929" stop-opacity="0.8"/><stop offset="0.7" stop-color="#0B1929" stop-opacity="0"/></linearGradient></defs>
<rect width="1200" height="630" fill="url(#g)"/>
<g fill="#fff" font-family="Georgia, serif" font-size="64" font-weight="700"><text x="56" y="250">Sonoma Isles</text><text x="56" y="326">Jupiter, Florida</text></g>
<text x="56" y="388" font-family="Georgia, serif" font-size="28" fill="#E2C581">Homes for sale and real estate guide</text>
<g font-family="Arial, sans-serif" font-size="20" fill="#E2E8F0"><text x="56" y="560">DO Homes Group</text><text x="56" y="590">Aerial: Palm Beach County, 2026</text></g></svg>`
const share = await sharp(src).removeAlpha().modulate({ saturation: 1.12, brightness: 1.06 }).resize({ width: 1200, height: 630, fit: 'cover', position: 'attention' }).toBuffer()
await sharp(share).composite([{ input: Buffer.from(card) }]).jpeg({ quality: 82, mozjpeg: true }).toFile(out('sonoma-isles-og.jpg'))

const PHOTOS = [
  ['sonoma-isles-001.jpeg', 'sonoma-isles-model-dining-lake-view.webp'],
  ['sonoma-isles-003.jpeg', 'sonoma-isles-model-kitchen-island.webp'],
  ['sonoma-isles-004.jpeg', 'sonoma-isles-model-dining-room.webp'],
  ['sonoma-isles-006.jpeg', 'sonoma-isles-model-primary-bedroom.webp'],
  ['sonoma-isles-008.jpeg', 'sonoma-isles-model-primary-shower.webp'],
]
for (const [from, to] of PHOTOS) await sharp(out(from)).resize({ width: 1600 }).webp({ quality: 76 }).toFile(out(to))
console.log('done')
