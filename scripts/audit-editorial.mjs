// Editorial audit of the rendered pages: every sitemap URL of a running site.
//
//   node scripts/audit-editorial.mjs                                  # production
//   node scripts/audit-editorial.mjs http://localhost:3000 --out dir  # local, write JSON
//
// Read-only (GET). Exits 1 when a page carries blocking material.

import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { bannedPhrases, blocking, chargeAmounts, RECORDS_JARGON, sentences } from './lib/editorial-rules.mjs'

const args = process.argv.slice(2)
const outIdx = args.indexOf('--out')
const outDir = outIdx >= 0 ? args[outIdx + 1] : null
const base = (args.find((a, i) => !a.startsWith('--') && (outIdx < 0 || i !== outIdx + 1)) ?? 'https://www.doyouneedahome.com').replace(/\/$/, '')

const decode = (s) => s
  .replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')

/** Visible text, one line per block element, without site header and footer. */
export function visibleText(html) {
  return decode(
    html
      .replace(/<(script|style|noscript|header|footer|svg)\b[\s\S]*?<\/\1>/g, ' ')
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<\/(p|li|h[1-6]|td|th|dt|dd|figcaption|summary|div|section|tr)>/g, '\n')
      .replace(/<[^>]+>/g, ' '),
  ).replace(/[ \t]+/g, ' ').replace(/ *\n\s*/g, '\n').trim()
}

async function get(url) {
  for (let i = 0; i < 3; i++) {
    try {
      const res = await fetch(url, { headers: { 'user-agent': 'dynah-editorial-audit/1.0' } })
      return { status: res.status, html: res.ok ? await res.text() : '' }
    } catch {
      await new Promise((r) => setTimeout(r, 700 * (i + 1)))
    }
  }
  return { status: 0, html: '' }
}

const sm = await get(`${base}/sitemap.xml`)
const paths = [...sm.html.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname.replace(/\/$/, '') || '/')
if (paths.length < 100) throw new Error(`sitemap has only ${paths.length} URLs`)

const pages = []
let next = 0
await Promise.all(Array.from({ length: 6 }, async () => {
  while (next < paths.length) {
    const path = paths[next++]
    const { status, html } = await get(base + path)
    const text = visibleText(html)
    const meta = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '')
    const all = `${text}\n${meta}`
    const lines = all.split('\n')
    const words = text.split(/\s+/).filter(Boolean)
    const sents = sentences(text).filter((s) => s.split(' ').length > 3)
    pages.push({
      path,
      status,
      blocking: lines.flatMap((l) => blocking(l).map((r) => ({ rule: r.id, line: l.slice(0, 240) }))),
      charges: [...new Set(chargeAmounts(all))].map((s) => s.slice(0, 260)),
      phrases: bannedPhrases(all),
      jargon: (text.match(RECORDS_JARGON) ?? []).length,
      doubled: [...new Set(text.match(/\b(the|a|an|of|to|in|and|is|for|with|on|at)\s+\1\b/gi) ?? [])],
      emDashes: (text.match(/—/g) ?? []).length,
      words: words.length,
      wordsPerSentence: sents.length ? Math.round(words.length / sents.length) : 0,
    })
  }
}))
pages.sort((a, b) => a.path.localeCompare(b.path))

const count = (f) => pages.filter(f).length
console.log(`Inspected ${pages.length} pages from ${base}`)
console.log(`  not 200: ${count((p) => p.status !== 200)}`)
console.log(`  blocking material: ${count((p) => p.blocking.length)}`)
console.log(`  HOA/club/assessment amounts: ${count((p) => p.charges.length)}`)
console.log(`  banned phrases: ${count((p) => p.phrases.length)}`)
console.log(`  records jargon (3+): ${count((p) => p.jargon >= 3)}`)
console.log(`  doubled words: ${count((p) => p.doubled.length)}`)
if (outDir) {
  mkdirSync(outDir, { recursive: true })
  writeFileSync(join(outDir, 'editorial-audit.json'), JSON.stringify({ base, date: new Date().toISOString(), pages }, null, 1))
}
if (pages.some((p) => p.blocking.length)) process.exit(1)
