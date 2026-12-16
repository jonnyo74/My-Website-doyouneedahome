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
    // The rule (facts.ts deriveLifestyles): a median lot of two acres or more, and no guard gate.
    blurb: 'Room to spread out, on lots of two acres or more at the median. What you can build or keep still depends on the zoning and any deed restrictions, so check both.',
  },
  {
    key: 'gated-estate',
    label: 'Luxury gated estate communities',
    // The rule (facts.ts deriveLifestyles): a guard or gate fact and a median lot of an acre or more.
    blurb: 'A gate at the entrance and a real yard. Each has a guard gate or gated entry on record, and the median lot is an acre or more.',
  },
  {
    key: 'equestrian',
    label: 'Equestrian properties',
    // Note 75(b): a private stable for horses owned by the occupants or owners, accessory to a home.
    blurb: 'Thinking about bringing your horses? Start here. The zoning allows a private stable for the owners’ own horses under certain conditions, which is not the same as a commercial barn. Each property’s own restrictions still matter, so ask before you buy.',
  },
  {
    key: 'large-lot-golf',
    label: 'Large-lot golf communities',
    blurb: 'A golf course inside the community and a median lot of half an acre or more. The course in Bay Hill Estates is being rebuilt; its operator’s page, checked December 16, 2026, says it opens in late fall 2026. Buying a home there does not by itself make you a member, so ask whether joining is required, optional or not offered for the address.',
  },
  {
    key: 'established-acreage',
    label: 'Established residential acreage',
    // The rule (facts.ts deriveLifestyles): oldest recorded home built in or before 1990, median lot of half an acre or more.
    blurb: 'Settled neighborhoods, with homes from several decades side by side. The oldest were built in 1990 or earlier, on a median lot of half an acre or more.',
  },
  {
    key: 'newer-large-lot',
    label: 'Newer homes on half-acre-plus lots',
    // The rule (facts.ts deriveLifestyles): oldest recorded home built in 2000 or later, median lot of half an acre or more.
    blurb: 'Newer neighborhoods: even the oldest home on record was built in 2000 or later, with a median lot of half an acre or more.',
  },
  {
    key: 'land-custom',
    label: 'Vacant land and custom home opportunities',
    // A lot with no recorded home is not a lot for sale, nor one ready to build on (brief, accuracy item 2).
    blurb: `Want to design your own home? Each of these has ${numberWord(LAND_CUSTOM_MIN_VACANT)} or more lots without a recorded home. That is not the same as a lot for sale or one ready to build on. In Bay Hill Estates, most of them sit in one developer-held section where the City requires a new plat before any building permit. Check the land listings, and ask what approvals a lot needs.`,
  },
]

export const lifestyleLabel = (key: Lifestyle) => LIFESTYLES.find((l) => l.key === key)!.label

/** The hub's opening paragraph. `count` is the number of communities in the table. */
export const hubIntro = (count: number) =>
  `Want space between you and the neighbors? In Palm Beach Gardens and Jupiter it comes in very different forms: an acre behind a guard gate, lots of about five acres where the zoning allows a private stable under certain conditions, newer homes on half-acre lots, and golf communities with room to breathe. Here are ${numberWord(count)} of them side by side, with what each is like, what to ask before you buy and what is for sale right now.`

/** The hub's "Where we would start looking" cards: each restates what the table and comparisons already hold. */
export const HUB_STARTS: { want: string; text: string; slugs: string[] }[] = [
  {
    want: 'I want to keep horses',
    text: 'Look at Rustic Lakes. Its zoning allows a private stable for your own horses under certain conditions, and each property’s own restrictions still matter.',
    slugs: ['rustic-lakes'],
  },
  {
    want: 'I want a guard gate and about an acre',
    text: 'Compare Steeplechase and Bay Hill Estates. The big difference is the golf course running through Bay Hill, which is being rebuilt; the operator’s page, checked December 16, 2026, says it opens in late fall 2026.',
    slugs: ['steeplechase', 'bay-hill-estates'],
  },
  {
    want: 'I want a bigger lot and no golf course',
    text: 'Horseshoe Acres has a larger median lot than Steeplechase next door, and older first homes. Ask how its entrances work.',
    slugs: ['horseshoe-acres'],
  },
  {
    want: 'I want less yard to look after',
    text: 'The Preserve at Bay Hill Estates has lots of about half an acre and homes close in age.',
    slugs: ['preserve-at-bay-hill-estates'],
  },
  {
    want: 'I want a club to be part of it',
    text: 'The Bear’s Club in Jupiter requires membership, so weigh the club as carefully as the house.',
    slugs: ['bears-club'],
  },
  {
    want: 'I want to build',
    text: 'Bay Hill Estates, Steeplechase and Rustic Lakes each have lots with no recorded home. That does not mean a lot is for sale or ready to build on. In Bay Hill Estates, most of them are in one developer-held section the City approved in 2025 for 34 homesites, and a new plat must be approved there before any building permit. Check the land listings and ask what approvals a lot needs.',
    slugs: ['bay-hill-estates', 'steeplechase', 'rustic-lakes'],
  },
]
