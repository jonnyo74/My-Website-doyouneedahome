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

export type Lifestyle = 'rural-acreage' | 'gated-estate' | 'equestrian' | 'large-lot-golf' | 'established-acreage' | 'land-custom'

/** Labels are fixed by the plan; they become `Lifestyle: <label>` CRM tags. Keep them stable. */
export const LIFESTYLES: { key: Lifestyle; label: string; blurb: string }[] = [
  {
    key: 'rural-acreage',
    label: 'Rural and flexible acreage',
    blurb: 'Lots of several acres, with more room between neighbors than a typical subdivision. What you can build or keep on the land depends on zoning and any deed restrictions, so check both first.',
  },
  {
    key: 'gated-estate',
    label: 'Luxury gated estate communities',
    // The rule (facts.ts deriveLifestyles): a guard or gate fact and a median lot of an acre or more.
    blurb: 'Communities entered through a guard-gated or gated entrance, where the median lot is an acre or more.',
  },
  {
    key: 'equestrian',
    label: 'Equestrian properties',
    blurb: 'Land where keeping horses is part of the picture. Rules differ lot by lot, so ask what the zoning and the association allow before you buy.',
  },
  {
    key: 'large-lot-golf',
    label: 'Large-lot golf communities',
    blurb: 'A golf course inside the community, with typical lots of half an acre or more. Ask how membership works for the address you are considering.',
  },
  {
    key: 'established-acreage',
    label: 'Established residential acreage',
    // The rule (facts.ts deriveLifestyles): oldest recorded home built in or before 1990, median lot of half an acre or more.
    blurb: 'Neighborhoods whose oldest homes were built in 1990 or earlier, with a median lot of half an acre or more, where homes from different decades stand side by side.',
  },
  {
    key: 'land-custom',
    label: 'Vacant land and custom home opportunities',
    blurb: `Communities with ${numberWord(LAND_CUSTOM_MIN_VACANT)} or more lots without a recorded home, for a buyer who wants to design and build. Ask what the association’s architectural review requires.`,
  },
]

export const lifestyleLabel = (key: Lifestyle) => LIFESTYLES.find((l) => l.key === key)!.label
