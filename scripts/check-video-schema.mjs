// Prebuild guard: every uploadDate literal in src must be a full datetime with a
// timezone, and VideoObject markup may only be built in src/lib/videoSchema.ts.
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { isIsoDateTime } from '../src/lib/videoSchema.ts'

const BUILDER = 'src/lib/videoSchema.ts'
const problems = []

for (const entry of readdirSync('src', { recursive: true })) {
  const file = join('src', entry).replaceAll('\\', '/')
  if (!/\.(ts|tsx|js|jsx|mjs|json|md|mdx|html)$/.test(file) || /\.test\./.test(file) || file === BUILDER) continue
  const text = readFileSync(file, 'utf8')
  if (/['"]VideoObject['"]/.test(text)) problems.push(`${file}: build VideoObject with buildVideoSchema() from ${BUILDER}`)
  for (const [, value] of text.matchAll(/\buploadDate['"]?\s*:\s*['"`]([^'"`]*)['"`]/g)) {
    if (!isIsoDateTime(value)) problems.push(`${file}: uploadDate "${value}" needs a time and timezone`)
  }
}

if (problems.length) {
  console.error(`Video schema check failed:\n  ${problems.join('\n  ')}`)
  process.exit(1)
}
console.log('Video schema check passed')
