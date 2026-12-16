// Module hooks for node:test files that load app code written for the bundler:
// `@/` resolves to src/ (adding .ts or .tsx where the import leaves the extension
// off, as Next allows), and a JSON import loads as a module exporting the parsed
// file. Registered by a test with
//   register('<relative path to this file>', import.meta.url)
// before it dynamically imports the code under test. Test-only; Next never loads it.
//
// For static-render tests of client components: a .tsx file under src/ is
// transpiled with TypeScript (JSX to react/jsx-runtime), since Node strips types
// from .ts only, and a relative import inside src/ that leaves the extension off
// gets one, as for `@/`.

import { existsSync, readFileSync, statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const SRC = new URL('../src/', import.meta.url)
const EXTENSIONS = ['', '.ts', '.tsx', '/index.ts', '/index.tsx']

function withExtension(base) {
  for (const ext of EXTENSIONS) {
    const url = new URL(base + ext)
    const file = fileURLToPath(url)
    if (existsSync(file) && statSync(file).isFile()) return url.href
  }
  return undefined
}

export async function resolve(specifier, context, next) {
  if (specifier.startsWith('@/')) {
    const found = withExtension(new URL(specifier.slice(2), SRC).href)
    if (found) return next(found, context)
  }
  if ((specifier.startsWith('./') || specifier.startsWith('../')) && context.parentURL?.startsWith(SRC.href)) {
    const found = withExtension(new URL(specifier, context.parentURL).href)
    if (found) return next(found, context)
  }
  try {
    return await next(specifier, context)
  } catch (err) {
    // A package subpath with no exports map, as the bundler allows (`next/link` is next/link.js).
    if (err?.code === 'ERR_MODULE_NOT_FOUND' && /^[@a-z]/i.test(specifier) && specifier.includes('/') && !specifier.endsWith('.js')) {
      return next(`${specifier}.js`, context)
    }
    throw err
  }
}

let ts
export async function load(url, context, next) {
  if (url.startsWith('file:') && url.endsWith('.json')) {
    return { format: 'module', source: `export default ${readFileSync(fileURLToPath(url), 'utf8')};`, shortCircuit: true }
  }
  if (url.startsWith(SRC.href) && url.endsWith('.tsx')) {
    ts ??= (await import('typescript')).default
    const { outputText } = ts.transpileModule(readFileSync(fileURLToPath(url), 'utf8'), {
      fileName: fileURLToPath(url),
      compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
    })
    return { format: 'module', source: outputText, shortCircuit: true }
  }
  return next(url, context)
}
