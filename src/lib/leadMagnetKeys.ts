// ─────────────────────────────────────────────────────────────────────────────
// LEAD-MAGNET KEYS AND PUBLISH SWITCHES
//
// The browser-safe half of the lead-magnet registry. The sitewide pop-up,
// sticky bar, CTAs and routing all run in the browser, and importing
// leadMagnets.ts there shipped every magnet's landing-page copy, FAQs and the
// relocation guide's content (about 100 KB) to every visitor on every page.
// They import this file instead and get each magnet's card fields from
// LeadMagnetProvider, which the root layout fills from leadMagnets.ts.
//
// To take a magnet out of circulation, set its switch below to false. That
// flips `published` on its record in leadMagnets.ts too (it reads from here).
// A magnet's landing-page path lives here for the same reason.
// ─────────────────────────────────────────────────────────────────────────────

export type LeadMagnetKey =
  | 'palm-beach-county-market-report'
  | 'martin-county-market-report'
  | 'st-lucie-county-market-report'
  | 'relocation-decision-guide'
  | 'condo-due-diligence'
  | 'bears-club-buyer-guide'
  | 'trump-national-jupiter-guide'
  | 'old-palm-guide'

/**
 * What a CTA or the sitewide layer decided to offer. Everything resolves to
 * exactly one magnet except 'martin-and-palm-beach-county', which offers a pair
 * side by side and lets the visitor pick. It exists for Jupiter Island only: the
 * town is in Martin County, but the site files it as a Jupiter neighborhood.
 */
export type LeadMagnetSelection = LeadMagnetKey | MultiMagnetSelection
export type MultiMagnetSelection = 'martin-and-palm-beach-county'

/** `false` = never routed, not in the sitemap, landing page 404s in production. */
export const MAGNET_PUBLISHED: Record<LeadMagnetKey, boolean> = {
  'palm-beach-county-market-report': true,
  'relocation-decision-guide': true,
  'condo-due-diligence': true,
  'martin-county-market-report': true,
  'st-lucie-county-market-report': true,
  'bears-club-buyer-guide': true,
  'trump-national-jupiter-guide': true,
  'old-palm-guide': true,
}

/** Each magnet's landing page. Its record in leadMagnets.ts reads its path from here. */
export const MAGNET_LANDING_PAGES: Record<LeadMagnetKey, string> = {
  'palm-beach-county-market-report': '/palm-beach-county-market-report',
  'relocation-decision-guide': '/palm-beach-county-treasure-coast-relocation-guide',
  'condo-due-diligence': '/florida-condo-buyers-due-diligence-checklist',
  'martin-county-market-report': '/martin-county-market-report',
  'st-lucie-county-market-report': '/st-lucie-county-market-report',
  'bears-club-buyer-guide': '/bears-club-buyer-membership-guide',
  'trump-national-jupiter-guide': '/trump-national-jupiter-eagle-tree-buyer-guide',
  'old-palm-guide': '/old-palm-golf-club-buyer-membership-guide',
}

/** The keys offered by each multi-magnet selection, in picker order. */
export const MULTI_MAGNET_SELECTIONS: Record<MultiMagnetSelection, LeadMagnetKey[]> = {
  'martin-and-palm-beach-county': ['martin-county-market-report', 'palm-beach-county-market-report'],
}

export function isLeadMagnetKey(value: string | undefined): value is LeadMagnetKey {
  return !!value && Object.prototype.hasOwnProperty.call(MAGNET_PUBLISHED, value)
}

/** True for any value a page may publish as its lead-magnet selection. */
export function isLeadMagnetSelection(value: string | undefined): value is LeadMagnetSelection {
  return (
    isLeadMagnetKey(value) ||
    (!!value && Object.prototype.hasOwnProperty.call(MULTI_MAGNET_SELECTIONS, value))
  )
}

/** Keys a selection resolves to (published ones only for a multi-magnet pair). */
export function keysForSelection(selection: LeadMagnetSelection): LeadMagnetKey[] {
  return isLeadMagnetKey(selection)
    ? [selection]
    : MULTI_MAGNET_SELECTIONS[selection].filter((k) => MAGNET_PUBLISHED[k])
}
