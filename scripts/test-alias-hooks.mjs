// Module hooks for node:test files that load app code written for the bundler:
// `@/` resolves to src/ (adding .ts or .tsx where the import leaves the extension
// off, as Next allows), and a JSON import loads as a module exporting the parsed
// file. Registered by a test with
//   register('<relative path to this file>', import.meta.url)
// before it dynamically imports the code under test. Test-only; Next never loads it.

import { existsSync, readFileSync, statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const SRC = new URL('../src/', import.meta.url)
const EXTENSIONS = ['', '.ts', '.tsx', '/index.ts', '/index.tsx']

export async function resolve(specifier, context, next) {
  if (specifier.startsWith('@/')) {
    const base = new URL(specifier.slice(2), SRC).href
    for (const ext of EXTENSIONS) {
      const url = new URL(base + ext)
      const file = fileURLToPath(url)
      if (existsSync(file) && statSync(file).isFile()) return next(url.href, context)
    }
  }
  return next(specifier, context)
}

export async function load(url, context, next) {
  if (url.startsWith('file:') && url.endsWith('.json')) {
    return { format: 'module', source: `export default ${readFileSync(fileURLToPath(url), 'utf8')};`, shortCircuit: true }
  }
  return next(url, context)
}
