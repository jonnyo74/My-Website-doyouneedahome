// Optional questions a community inquiry form can ask. The browser sends keys
// only; the labels and CRM tags are looked up here, so nothing a visitor types
// can become a Follow Up Boss tag. A page opts in by its community name.

import { VILLAGES } from './jonathansLandingVillages.ts'

export interface InterestField {
  key: 'village' | 'propertyType' | 'golf' | 'boating'
  label: string
  /** Starts the CRM tag and note line, e.g. "Village Interest: Waterbend". */
  crm: string
  options: Record<string, string>
}

export const CLUB_INTERESTS: Record<string, InterestField[]> = {
  "Jonathan's Landing": [
    {
      key: 'village',
      label: 'Village',
      crm: 'Village Interest',
      options: Object.fromEntries([...VILLAGES].sort((a, b) => a.name.localeCompare(b.name)).map((v) => [v.slug, v.name])),
    },
    {
      key: 'propertyType',
      label: 'Home type',
      crm: 'Home Type Interest',
      options: { house: 'Single-family home', waterfront: 'Waterfront estate', townhome: 'Villa or townhome', condo: 'Condominium' },
    },
    {
      key: 'golf',
      label: 'Golf',
      crm: 'Golf Interest',
      options: { member: 'Plan to join for golf', maybe: 'Considering membership', social: 'Racquets, fitness or social only', none: 'Not joining' },
    },
    {
      key: 'boating',
      label: 'Boating',
      crm: 'Boating Interest',
      options: { dock: 'Need a dock at the home', slip: 'Slip or dry storage is fine', view: 'Water views only', none: 'No boat' },
    },
  ],
}

const own = (o: object, k: string) => Object.prototype.hasOwnProperty.call(o, k)

/** The recognised answers as CRM tags and note lines. Anything else is ignored. */
export function interestAnswers(pageName: string | undefined, interests: unknown): { tag: string; line: string }[] {
  if (!pageName || !own(CLUB_INTERESTS, pageName) || !interests || typeof interests !== 'object') return []
  const given = interests as Record<string, unknown>
  return CLUB_INTERESTS[pageName].flatMap((f) => {
    const v = given[f.key]
    if (typeof v !== 'string' || !own(f.options, v)) return []
    return [{ tag: `${f.crm}: ${f.options[v]}`, line: `${f.crm}: ${f.options[v]}.` }]
  })
}
