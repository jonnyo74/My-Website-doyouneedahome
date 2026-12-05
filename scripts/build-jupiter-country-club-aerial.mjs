// Hero and share images for /communities/jupiter-country-club, cut from Palm
// Beach County's public aerial photography of the community itself.
// Cropped, resized and given a mild saturation lift. Nothing added or removed.
//
//   node scripts/build-jupiter-country-club-aerial.mjs
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const SERVER = 'https://gis.pbcgov.org/image/rest/services/Aerialphotgraphy_2026_WebMercator/ImageServer/exportImage'
const BBOX = '-80.1708,26.9347,-80.1578,26.9413' // clubhouse, practice ground, golf holes and homes
const DIR = new URL('../public/images/jupiter-country-club/', import.meta.url)
const out = (name) => fileURLToPath(new URL(name, DIR))

const params = new URLSearchParams({ bbox: BBOX, bboxSR: '4326', imageSR: '3857', size: '2000,1140', format: 'tiff', f: 'image' })
const res = await fetch(`${SERVER}?${params}`)
if (!res.ok || !res.headers.get('content-type')?.startsWith('image/')) throw new Error(`county aerial export failed: ${res.status} ${res.headers.get('content-type')}`)
const source = Buffer.from(await res.arrayBuffer())

const base = () => sharp(source).removeAlpha().modulate({ saturation: 1.15, brightness: 1.08 })
const jpeg = { quality: 74, mozjpeg: true }
await base().jpeg(jpeg).toFile(out('jupiter-country-club-aerial.jpg'))
await base().resize({ width: 1000 }).jpeg(jpeg).toFile(out('jupiter-country-club-aerial-1000.jpg'))

const card = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
<stop offset="0" stop-color="#0B1929" stop-opacity="0.96"/><stop offset="0.38" stop-color="#0B1929" stop-opacity="0.86"/><stop offset="0.68" stop-color="#0B1929" stop-opacity="0"/>
</linearGradient></defs>
<rect width="1200" height="630" fill="url(#g)"/>
<g fill="#fff" font-family="Georgia, serif" font-size="60" font-weight="700"><text x="56" y="250">Jupiter</text><text x="56" y="322">Country Club</text></g>
<text x="56" y="386" font-family="Georgia, serif" font-size="28" fill="#E2C581">Homes for sale and real estate guide</text>
<g font-family="Arial, sans-serif" font-size="20" fill="#E2E8F0"><text x="56" y="560">DO Homes Group</text><text x="56" y="590">Aerial: Palm Beach County, 2026</text></g>
</svg>`
const share = await base().resize({ width: 1200, height: 630, fit: 'cover' }).toBuffer()
await sharp(share).composite([{ input: Buffer.from(card) }]).jpeg({ quality: 82, mozjpeg: true }).toFile(out('jupiter-country-club-aerial-og.jpg'))

console.log(`source ${(source.length / 1048576).toFixed(1)} MB from ${SERVER}`)
