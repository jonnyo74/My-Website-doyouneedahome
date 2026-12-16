// CRM tags from the estates hub form. The browser sends slugs and keys only,
// as comma-separated strings in `interests.communities` and
// `interests.lifestyles`; the names and labels that become Follow Up Boss tags
// are looked up here, so nothing a visitor types can become a tag. Same rule as
// clubInterests.ts, which this sits beside in contactRequestHelpers.ts.
//
// Kept light: this file sits on the import path of /api/contact-requests (every
// contact form on the site), so it never imports facts.ts, which computes the
// fact table at module load. The names below are a static copy, held equal to
// the fact table by leadTags.test.ts. hub.ts is self-contained. The form gets its
// community names from the hub page as props.
//
// Tag names are fixed (docs/estates-acreage-research.md, "CRM tags"). Club rows
// on the hub (The Bear's Club) are not tagged here: they travel in the message,
// the way the country club hub sends the clubs being compared.

import { HUB_LEAD_NAME, LIFESTYLES } from './hub.ts'

/**
 * The batch-1 flagships, in hub order. Only these become `Community: <name>` tags.
 * A static copy of the fact table's names (ESTATES, kind 'flagship', batch 1); the
 * test fails if the two differ.
 */
export const TAGGED_COMMUNITIES: readonly { slug: string; name: string }[] = [
  { slug: 'steeplechase', name: 'Steeplechase' },
  { slug: 'horseshoe-acres', name: 'Horseshoe Acres' },
  { slug: 'bay-hill-estates', name: 'Bay Hill Estates' },
  { slug: 'preserve-at-bay-hill-estates', name: 'The Preserve at Bay Hill Estates' },
  { slug: 'rustic-lakes', name: 'Rustic Lakes' },
]

/** Page names (the form's `pageName`) whose submissions are read for estate interests. */
export const ESTATE_LEAD_PAGES: ReadonlySet<string> = new Set([HUB_LEAD_NAME, ...TAGGED_COMMUNITIES.map((c) => c.name)])

/** Longer than any honest list of picks; anything longer is ignored whole. */
const MAX_LIST_LENGTH = 500

const COMMUNITY_NAMES = new Map(TAGGED_COMMUNITIES.map((c) => [c.slug, c.name]))
const LIFESTYLE_LABELS = new Map(LIFESTYLES.map((l) => [l.key as string, l.label]))

/** The picked keys found in `allowed`, in the table's own order, each once. */
function picked(value: unknown, allowed: Map<string, string>): string[] {
  if (typeof value !== 'string' || value.length > MAX_LIST_LENGTH) return []
  const given = new Set(value.split(',').map((s) => s.trim()))
  return [...allowed.entries()].filter(([key]) => given.has(key)).map(([, text]) => text)
}

/** The recognised picks as CRM tags and note lines. Anything else is ignored. */
export function estateInterestAnswers(pageName: string | undefined, interests: unknown): { tag: string; line: string }[] {
  if (typeof pageName !== 'string' || !ESTATE_LEAD_PAGES.has(pageName)) return []
  if (!interests || typeof interests !== 'object' || Array.isArray(interests)) return []
  const given = interests as Record<string, unknown>
  return [
    ...picked(given.communities, COMMUNITY_NAMES).map((name) => `Community: ${name}`),
    ...picked(given.lifestyles, LIFESTYLE_LABELS).map((label) => `Lifestyle: ${label}`),
  ].map((tag) => ({ tag, line: `${tag}.` }))
}
