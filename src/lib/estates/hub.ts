// Constants for the estates & acreage hub, /palm-beach-county-estates-and-acreage.
// Self-contained, so client components and node:test can both load it.

export const HUB_PATH = '/palm-beach-county-estates-and-acreage'
/** The community name the inquiry form sends to the CRM. Keep stable: it becomes a tag. */
export const HUB_LEAD_NAME = 'Palm Beach County Estates & Acreage'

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
    blurb: 'Estate lots behind a staffed or controlled gate, with an association that runs the entrances and common areas.',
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
    blurb: 'Neighborhoods first built decades ago on lots of about an acre or more, where homes from different decades stand side by side.',
  },
  {
    key: 'land-custom',
    label: 'Vacant land and custom home opportunities',
    blurb: 'Communities with vacant lots on the county roll, for a buyer who wants to design and build. Ask what the association’s architectural review requires.',
  },
]

export const lifestyleLabel = (key: Lifestyle) => LIFESTYLES.find((l) => l.key === key)!.label
