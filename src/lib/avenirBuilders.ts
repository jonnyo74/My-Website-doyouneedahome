// Builder-stated facts shared by the Avenir hub and the neighborhood pages: gating, age rule and starting prices.
// Pure data, no imports. The hub registry (avenirNeighborhoods.ts) and every neighborhood module read these, directly
// or through {{bldg:key}}, {{bldage:key}} and {{bldp:key}} tokens resolved in avenirCosts.ts, so a builder's new price
// is typed once. Prices are asking or starting prices from the builder's own pages on the date shown, never sale prices.
// Refresh quarterly: change `as` together with the text.

export interface BuilderFacts {
  /** Gated status as the builder states it. */
  gated: string
  /** Age rule as stated. */
  age: string
  /** Starting price statement, dated. */
  price: { text: string; as: string; source: string }
}

const AS = 'December 10, 2026'

export const BUILDER_FACTS: Record<string, BuilderFacts> = {
  apex: {
    gated: 'A staffed gatehouse that GL Homes describes as 24-hour. GL does not use the word “gated”',
    age: 'None. GL Homes calls it a community “for all ages”',
    price: { text: 'Pinnacle “from the $960s”, Summit “from $1.4M”', as: AS, source: 'GL Homes' },
  },
  'coral-isles': {
    gated: 'Yes (Kenco)',
    age: 'None found',
    price: { text: '“From over $1.6 million to over $3 million”', as: AS, source: 'Kenco broker page' },
  },
  avondale: {
    gated: 'Yes (DiVosta). Staffing is not stated',
    age: 'None found. Marketed to all ages',
    price: { text: 'Classic from $742,990, Estate from $925,990', as: AS, source: 'DiVosta' },
  },
  regency: {
    gated: 'Yes. Toll lists both “gated” and “guard gated” without explanation',
    age: 'Toll says “55+ active-adult community.” The specific occupancy rule was not in anything we could read',
    price: { text: 'Palms from $674,995; Tradewinds from $964,995', as: AS, source: 'Toll Brothers' },
  },
  esprit: {
    gated: 'Yes (Kolter). Guard staffing is not stated',
    age: 'Kolter says “55+ active adult community.” The occupancy rule was not in anything we could read',
    price: { text: 'Jordan from $857,990, Sophia from $1,179,990. Kolter says “from the $800s”', as: AS, source: 'Kolter Homes' },
  },
  lambiance: {
    gated: 'Yes (Kolter)',
    age: 'None found',
    price: { text: 'Julia from $842,990, Sydney from $1,132,990. Kolter says “from the $800s”', as: AS, source: 'Kolter Homes' },
  },
  'solana-bay': {
    gated: 'Yes (Akel, 2023 builder release)',
    age: 'None found',
    price: { text: 'Akel’s navigation says “from $1.2 million”', as: AS, source: 'Akel Homes' },
  },
  watermark: {
    gated: 'Described as gated by brokers. We found no builder or association statement',
    age: 'None found',
    price: { text: 'Resale market. We found no builder inventory', as: AS, source: 'Toll Brothers archive and MLS' },
  },
  windgate: {
    gated: 'Described as gated by brokers. We found no builder or association statement',
    age: 'None found',
    price: { text: 'Resale market. We found no builder inventory', as: AS, source: 'Toll Brothers archive and MLS' },
  },
  'la-terre': {
    gated: 'Described as gated in builder marketing and by brokers. We found no association statement',
    age: 'None found',
    price: { text: 'Resale market. We found no builder inventory', as: AS, source: 'K. Hovnanian marketing and MLS' },
  },
  'orchid-isles': {
    gated: 'DiVosta calls it a gated enclave. GL Homes does not say',
    age: 'None found',
    price: { text: 'GL Homes from $2.5 million; DiVosta from $1,874,990 on one listing site', as: AS, source: 'GL Homes release and DiVosta' },
  },
}
