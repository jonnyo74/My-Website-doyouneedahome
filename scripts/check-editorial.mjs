// Source scan for material that must never be published. Runs before every build
// (package.json "prebuild"), so a draft with open TODOs cannot deploy again: in
// December 2026 the Garden Lakes guide shipped with [TODO] notes, photo
// placeholders and dues figures because nothing checked for them.
//
// Reads only strings and JSX text, through the TypeScript parser, so code
// comments and identifiers are free to say what they like.
//
//   node scripts/check-editorial.mjs

import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, sep } from 'node:path'
import { pathToFileURL } from 'node:url'
import ts from 'typescript'
import { blocking, chargeAmounts } from './lib/editorial-rules.mjs'

/** Object keys holding research records that no page renders. */
const NOT_RENDERED = new Set(['evidence'])

export function strings(source, file = 'x.tsx') {
  const sf = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, file.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS)
  const out = []
  const visit = (n) => {
    if (ts.isPropertyAssignment(n) && NOT_RENDERED.has(n.name.getText(sf))) return
    if (ts.isImportDeclaration(n) || ts.isRegularExpressionLiteral(n)) return
    // A Set of strings is a lookup table in code ("TBD" rows to skip), not copy.
    if (ts.isNewExpression(n) && n.expression.getText(sf) === 'Set') return
    const text = ts.isStringLiteralLike(n) || ts.isJsxText(n) || ts.isTemplateHead(n) || ts.isTemplateMiddle(n) || ts.isTemplateTail(n) ? n.text : null
    if (text && text.trim()) out.push({ text, line: sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1 })
    n.forEachChild(visit)
  }
  visit(sf)
  return out
}

export function problemsIn(source, file) {
  return strings(source, file).flatMap(({ text, line }) => [
    // {{tokens}} are filled in at build time; the rendered-page audit catches any left over.
    ...blocking(text).filter((r) => r.id !== 'template-variable').map((r) => ({ file, line, rule: r.id, text })),
    ...chargeAmounts(text).map((s) => ({ file, line, rule: 'fee-amount', text: s })),
  ])
}

function* files(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) yield* files(p)
    else if (/\.(ts|tsx)$/.test(name) && !/\.test\.tsx?$/.test(name)) yield p
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const found = []
  for (const f of files('src')) {
    // Server routes write CRM notes and emails to the team, not public copy.
    if (f.includes(`${sep}app${sep}api${sep}`)) continue
    found.push(...problemsIn(readFileSync(f, 'utf8'), f))
  }
  for (const p of found) console.error(`${p.file}:${p.line} [${p.rule}] ${p.text.replace(/\s+/g, ' ').slice(0, 200)}`)
  if (found.length) {
    console.error(`\n${found.length} editorial violation(s). See docs/editorial-standards.md.`)
    process.exit(1)
  }
  console.log('Editorial check passed.')
}
