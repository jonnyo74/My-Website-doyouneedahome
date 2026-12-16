// Constants for the estates & acreage hub, /palm-beach-county-estates-and-acreage.
// Self-contained, so client components and node:test can both load it.

export const HUB_PATH = '/palm-beach-county-estates-and-acreage'
/** The community name the inquiry form sends to the CRM. Keep stable: it becomes a tag. */
export const HUB_LEAD_NAME = 'Palm Beach County Estates & Acreage'
/** The hub's question-form section. Every "Ask us" cell links to it; Task 9 puts the form there. */
export const HUB_ASK_ID = 'ask'

/**
 * land-custom: at least this many lots without a recorded home (the build's `vacant`:
 * a lot with no recorded year built). Defined here so the blurb below states it;
 * facts.ts applies it and re-exports it.
 */
export const LAND_CUSTOM_MIN_VACANT = 5

const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten']
/** A count in words up to ten, as a numeral above. */
export const numberWord = (n: number) => WORDS[n] ?? String(n)

export type Lifestyle = 'rural-acreage' | 'gated-estate' | 'equestrian' | 'large-lot-golf' | 'established-acreage' | 'newer-large-lot' | 'land-custom'

/** Labels are fixed by the plan; they become `Lifestyle: <label>` CRM tags. Keep them stable. */
export const LIFESTYLES: { key: Lifestyle; label: string; blurb: string }[] = [
  {
    key: 'rural-acreage',
    label: 'Rural and flexible acreage',
    blurb: 'For people who want breathing room: lots of several acres and more space between neighbors. What you can build or keep depends on zoning and deed restrictions, so check both first.',
  },
  {
    key: 'gated-estate',
    label: 'Luxury gated estate communities',
    // The rule (facts.ts deriveLifestyles): a guard or gate fact and a median lot of an acre or more.
    blurb: 'Want a gate at the entrance and a real yard? These have a guard gate or gated entry, and the median lot is an acre or more.',
  },
  {
    key: 'equestrian',
    label: 'Equestrian properties',
    blurb: 'Thinking about bringing your horses? Start here. Rules still differ lot by lot, so ask what the zoning and any association allow before you buy.',
  },
  {
    key: 'large-lot-golf',
    label: 'Large-lot golf communities',
    blurb: 'Golf in the neighborhood and a yard with some size to it, typically half an acre or more. Ask how membership works for the address; living there may not include it.',
  },
  {
    key: 'established-acreage',
    label: 'Established residential acreage',
    // The rule (facts.ts deriveLifestyles): oldest recorded home built in or before 1990, median lot of half an acre or more.
    blurb: 'Settled neighborhoods where homes from different decades sit side by side. The oldest were built in 1990 or earlier, with a median lot of half an acre or more.',
  },
  {
    key: 'newer-large-lot',
    label: 'Newer homes on half-acre-plus lots',
    // The rule (facts.ts deriveLifestyles): oldest recorded home built in 2000 or later, median lot of half an acre or more.
    blurb: 'Neighborhoods where even the oldest recorded home was built in 2000 or later, with a median lot of half an acre or more.',
  },
  {
    key: 'land-custom',
    label: 'Vacant land and custom home opportunities',
    blurb: `Want to design your own home? These have ${numberWord(LAND_CUSTOM_MIN_VACANT)} or more lots without a recorded home. That does not mean a lot is for sale, so check, and ask what building review applies.`,
  },
]

export const lifestyleLabel = (key: Lifestyle) => LIFESTYLES.find((l) => l.key === key)!.label
