// Hero and share images for /communities/sonoma-isles, cut from John Oliver's photograph of the
// community pool (Doyouneedphotos/Sonoma Isles/pool.jpg). Re-encode and crop only.
//   node scripts/build-sonoma-isles-pool-hero.mjs "<path to pool.jpg>"
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const src = process.argv[2]
if (!src) throw new Error('pass the path to pool.jpg')
const out = (n) => fileURLToPath(new URL(`../public/images/sonoma-isles/${n}`, import.meta.url))

await sharp(src).rotate().webp({ quality: 80 }).toFile(out('sonoma-isles-resort-pool-lake.webp'))
await sharp(src).rotate().resize({ width: 1200, height: 630, fit: 'cover', position: 'centre' }).jpeg({ quality: 82, mozjpeg: true }).toFile(out('sonoma-isles-og.jpg'))
console.log('done')
