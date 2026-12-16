// Editorial rules for the estates & acreage pages (editorial overhaul, 2026-12-16).
//
// John's brief (.superpowers/sdd/2026-12-16-estates-editorial/john-brief.md) sets the
// voice and the house rules; editorial.test.ts enforces them for each page a rewrite
// task has finished (its EDITED set). factTokens() and factPageTexts() back the
// fact-preservation test: every number and year on a page before the rewrite must
// still be on it after, in the main text, a "How we know" panel or the sources.
//
// Test-side only: no component imports this file.

import { getLocalGuide } from '../localGuides/index.ts'
import type { LocalGuide } from '../localGuides/types.ts'
import { comparisonTable, publishedComparisons, type Comparison } from './comparisons.ts'
import { HOW_WE_KNOW } from './howWeKnow.ts'
import { HUB_STARTS, hubIntro, LIFESTYLES } from './hub.ts'
import { SOURCES, type SourceId } from './sources.ts'
import { hubRows, hubSourceGroups } from './table.ts'

/** The five estate guides, by LocalGuide slug. Each is also its own page key. */
export const ESTATE_GUIDE_SLUGS = ['steeplechase', 'horseshoe-acres', 'bay-hill-estates', 'preserve-at-bay-hill-estates', 'rustic-lakes'] as const
export type EstateGuideSlug = (typeof ESTATE_GUIDE_SLUGS)[number]
/** The hub's page key. Comparisons use their own slugs. */
export const HUB_KEY = 'hub'

/** The author line every estate guide carries once, beside its review date. */
export const AUTHOR_NOTE = 'John Oliver has lived in Palm Beach County since 2007 and Palm Beach Gardens since 2009.'

/** The brief's banned phrases, case-insensitive. */
export const BANNED_PHRASES: RegExp[] = [
  /nestled in the heart of/i,
  /hidden gem/i,
  /\bboasts\b/i,
  /unparalleled luxury/i,
  /discover the epitome/i,
  /perfect blend/i,
  /something for everyone/i,
  /best of both worlds/i,
  /coveted enclave/i,
  /a lifestyle like no other/i,
  /where luxury meets/i,
  /imagine waking up/i,
  /look no further/i,
  /whether you['’]re seeking/i,
  /more than just a home/i,
  /truly exceptional/i,
]

/** Research-status wording that never belongs in buyer copy: open issues become questions to ask. */
export const RESEARCH_STATUS = /unconfirmed|could not (be )?verif|data unavailable|not verified|unable to verify/i

/** Municipal and legal terms that live in "How we know" panels or the sources, never in a guide's main text. */
export const MUNICIPAL_TERMS: RegExp[] = [
  /\bPUD\b/,
  /Plat (No\.? )?\d+[A-Z]?\b/,
  /plat book|\bPB \d/i,
  /\bRes(olution)?\.? (No\.? )?\d+/,
  /\bOrd(inance)?\.? (No\.? )?\d+/,
  /\bPCN\b|\b\d{17}\b/,
  /\b(AR|AE|RL-?\d?|CONS|RE|RR\d*)\b(?= (zon|distr|lot))/,
  /Sec(tion)?\.? ?\d+-\d+/,
  /\bF\.S\.|Fla\. Stat/,
  /\bOR \d+\/\d+/,
  /SPLA-|PPUD|\bSP-\d/,
  /Table \d+/,
]

/** The title every technical fold-out panel uses (declared once, in howWeKnow.ts). */
export { HOW_WE_KNOW }

const pointText = (p: { title: string; text: string }) => [p.title, p.text]

/**
 * The guide's main text: the intro, the hero facts' values, every section's
 * paragraphs and points (title and text), the selling section's paragraphs and
 * points, and the FAQ answers. Panels, sources, notes and tables are left out.
 */
export function mainCopy(guide: LocalGuide): string[] {
  return [
    guide.intro,
    ...(guide.heroFacts ?? []).map((f) => f.value),
    ...guide.sections.flatMap((s) => [...(s.paragraphs ?? []), ...(s.points ?? []).flatMap(pointText)]),
    ...guide.sell.paragraphs,
    ...guide.sell.points.flatMap(pointText),
    ...guide.faqs.map((f) => f.a),
  ]
}

/**
 * Every piece of text the guide renders, main text and reference material alike:
 * panels, quick facts, tables, notes, photo captions, the map's text, link labels,
 * source labels, the sold note and the land intro. Metadata that changes with each
 * review (`reviewedLabel`, `dateModified`) and URLs are left out.
 */
export function allCopy(guide: LocalGuide): string {
  const photo = (p?: { alt: string; caption?: string }) => (p ? [p.alt, p.caption ?? ''] : [])
  const link = (l: { label: string; note?: string }) => [l.label, l.note ?? '']
  const parts: string[] = [
    guide.name,
    guide.eyebrow,
    guide.h1,
    guide.intro,
    guide.meta.title,
    guide.meta.description,
    guide.authorNote ?? '',
    ...(guide.heroFacts ?? []).flatMap((f) => [f.label, f.value]),
    ...(guide.heroInquiry ? [guide.heroInquiry.label] : []),
    ...photo(guide.hero),
    ...guide.quickFacts.flatMap((f) => [f.label, f.value]),
    guide.listings.noun,
    guide.listings.areaNote,
    guide.listings.intro,
    ...(guide.land ? [guide.land.intro, guide.land.noun] : []),
    ...(guide.searches ?? []).flatMap(link),
    guide.soldNoun,
    guide.soldNote ?? '',
    ...guide.sections.flatMap((s) => [
      s.nav ?? '',
      s.eyebrow,
      s.title,
      ...(s.paragraphs ?? []),
      ...(s.points ?? []).flatMap(pointText),
      ...(s.panels ?? []).flatMap((p) => [p.title, ...(p.paragraphs ?? []), ...(p.points ?? []).flatMap(pointText)]),
      ...(s.table ? [s.table.label, ...s.table.head, ...s.table.rows.flat(), s.table.note ?? ''] : []),
      ...(s.photos ?? []).flatMap(photo),
      ...(s.directory
        ? [
            s.directory.noun,
            s.directory.note ?? '',
            s.directory.typeLabel ?? '',
            ...s.directory.entries.flatMap((e) => [e.name, e.type, e.details, ...(e.facts ?? []).flatMap((f) => [f.label, f.value]), ...photo(e.photo)]),
          ]
        : []),
      ...(s.links ?? []).flatMap(link),
      ...(s.inquiry ? [s.inquiry.label] : []),
      s.note ?? '',
    ]),
    guide.sell.title,
    ...guide.sell.paragraphs,
    ...guide.sell.points.flatMap(pointText),
    ...guide.related.flatMap(link),
    ...guide.reading.flatMap(link),
    ...guide.faqs.flatMap((f) => [f.q, f.a]),
    ...guide.sources.map((s) => s.label),
    guide.disclaimer,
    ...(guide.map
      ? [
          guide.map.description,
          guide.map.caption,
          guide.map.attribution,
          ...(guide.map.points ?? []).flatMap((p) => [p.label, p.detail ?? '']),
          ...(guide.map.zones ?? []).map((z) => z.label),
        ]
      : []),
  ]
  return parts.filter(Boolean).join('\n')
}

/**
 * The distinct numeric tokens in a text: integers of 10 or more (so every year),
 * and decimals, with thousands separators removed and leading zeros dropped.
 * "1,673 lots in 2005, about 1.07 acres" gives ["1.07", "1673", "2005"].
 */
export function factTokens(text: string): string[] {
  const found = new Set<string>()
  for (const m of text.matchAll(/(?<![\d.])(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?(?!\d)/g)) {
    const [whole, frac = ''] = m[0].replace(/,/g, '').split('.')
    const int = whole.replace(/^0+(?=\d)/, '')
    if (frac) found.add(`${int}.${frac}`)
    else if (int.length >= 2) found.add(int)
  }
  return [...found].sort()
}

/**
 * The text values in a data structure, one per line: every string and number leaf,
 * no keys and no JSON punctuation. A JSON array of numbers such as [159,100] would
 * otherwise read as the thousands-separated "159,100" and give the token "159100".
 */
export function leafText(value: unknown): string {
  const out: string[] = []
  const walk = (v: unknown) => {
    if (typeof v === 'string') out.push(v)
    else if (typeof v === 'number') out.push(String(v))
    else if (Array.isArray(v)) v.forEach(walk)
    else if (v && typeof v === 'object') Object.values(v).forEach(walk)
  }
  walk(value)
  return out.join('\n')
}

/** Banned phrases and research-status wording in any page text, one message per hit. */
export function textViolations(text: string): string[] {
  const out: string[] = []
  for (const re of BANNED_PHRASES) {
    const m = re.exec(text)
    if (m) out.push(`banned phrase ${re}: …${snippet(text, m.index, m[0].length)}…`)
  }
  const r = RESEARCH_STATUS.exec(text)
  if (r) out.push(`research-status wording: …${snippet(text, r.index, r[0].length)}…`)
  return out
}

const snippet = (text: string, at: number, len: number) => text.slice(Math.max(0, at - 40), at + len + 40)

/** The most FAQs a rewritten guide may carry. */
export const MAX_FAQS = 18
/** A guide that had at least this many FAQs before the rewrite keeps at least this many (ruling R2). */
export const MIN_FAQS_IF_HAD = 10

/**
 * Every copy rule a rewritten guide breaks, one message per breach; empty when it
 * passes. `beforeFaqCount` is the guide's FAQ count in the pre-rewrite fixture.
 */
export function editorialViolations(guide: LocalGuide, beforeFaqCount: number): string[] {
  const out = [...textViolations(allCopy(guide)), ...municipalViolations(mainCopy(guide))]
  for (const s of guide.sections) {
    for (const p of s.panels ?? []) {
      if (p.title !== HOW_WE_KNOW) continue
      const body = [...(p.paragraphs ?? []), ...(p.points ?? []).map((x) => x.text)].filter((x) => x.trim())
      if (body.length === 0) out.push(`section ${s.id}: empty "${HOW_WE_KNOW}" panel`)
    }
  }
  const n = guide.faqs.length
  if (n > MAX_FAQS) out.push(`${n} FAQs, more than ${MAX_FAQS}`)
  if (beforeFaqCount >= MIN_FAQS_IF_HAD && n < MIN_FAQS_IF_HAD) out.push(`${n} FAQs; the page had ${beforeFaqCount}, so it keeps at least ${MIN_FAQS_IF_HAD}`)
  return out
}

/** Municipal and legal terms in main text, one message per hit. */
export function municipalViolations(texts: string[]): string[] {
  const out: string[] = []
  for (const t of texts) {
    for (const re of MUNICIPAL_TERMS) {
      const m = re.exec(t)
      if (m) out.push(`municipal term ${re} in the main text: …${snippet(t, m.index, m[0].length)}…`)
    }
  }
  return out
}

/**
 * The hub's main copy: the hero intro, each lifestyle's label and blurb, and the
 * shortcut cards. The table's cells, its "How to read" panel and the sources are
 * reference material and are left out.
 */
export function hubCopy(): string[] {
  return [
    hubIntro(hubRows().length),
    ...LIFESTYLES.flatMap((l) => [l.label, l.blurb]),
    ...HUB_STARTS.flatMap((s) => [s.want, s.text]),
  ]
}

/**
 * A comparison's main copy: the intro, the takeaways, the "suits you" cards and each
 * section's heading and paragraphs. The "records behind this" panels, link notes and
 * the side-by-side table are reference material and are left out.
 */
export function comparisonCopy(c: Comparison): string[] {
  return [
    c.intro,
    ...c.takeaways.flatMap((t) => [t.title, t.text]),
    ...(c.suits ?? []).map((x) => x.text),
    ...c.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.links ?? []).map((l) => l.note ?? '')]),
  ]
}

const sourceLabels = (ids: (SourceId | undefined)[]) =>
  [...new Set(ids.filter((id): id is SourceId => Boolean(id)))].map((id) => SOURCES[id]?.label ?? id)

/**
 * The text each estates page renders, by page key: a guide's allCopy, and for the
 * hub and each comparison the text values (leafText) of the data it renders. The hub: LIFESTYLES,
 * the hub rows (less the listing scopes, which are feed queries, not copy) and its
 * source register. A comparison: the comparison record, its side-by-side table and
 * the labels of every source either cites.
 */
export function factPageTexts(): Record<string, string> {
  const out: Record<string, string> = {}
  for (const slug of ESTATE_GUIDE_SLUGS) {
    const g = getLocalGuide(slug)
    if (!g) throw new Error(`editorialRules: no LocalGuide for ${slug}`)
    out[slug] = allCopy(g)
  }
  const rows = hubRows()
  out[HUB_KEY] = leafText({
    lifestyles: LIFESTYLES,
    rows: rows.map((r) => {
      const { scopes: _scopes, ...rest } = r
      void _scopes
      return rest
    }),
    sources: hubSourceGroups(rows),
  })
  for (const c of publishedComparisons()) {
    const table = comparisonTable(c)
    const cited = [...table.rows.flatMap((r) => r.cells.flatMap((x) => [x.source, ...(x.also ?? [])])), ...c.sources]
    out[c.slug] = leafText({ comparison: c, table, sources: sourceLabels(cited) })
  }
  return out
}
