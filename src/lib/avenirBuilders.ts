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

const AS = 'builder pricing changes often; ask us for current figures'

export const BUILDER_FACTS: Record<string, BuilderFacts> = {
  apex: {
    gated: 'Staffed 24-hour gatehouse, per GL Homes',
    age: 'Not age-restricted. GL Homes calls it a community “for all ages”',
    price: { text: 'Pinnacle “from the $960s”, Summit “from $1.4M”', as: AS, source: 'GL Homes' },
  },
  'coral-isles': {
    gated: 'Described as gated by its builder (Kenco)',
    age: 'Not marketed as age-restricted',
    price: { text: '“From over $1.6 million to over $3 million”', as: AS, source: 'Kenco broker page' },
  },
  avondale: {
    gated: 'Described as gated by its builder (DiVosta); confirm staffing with the association',
    age: 'Marketed to all ages',
    price: { text: 'Classic from $742,990, Estate from $925,990', as: AS, source: 'DiVosta' },
  },
  regency: {
    gated: 'Described as gated and guard-gated by its builder (Toll Brothers)',
    age: 'Marketed by Toll Brothers as a 55+ active-adult community; read the association documents for the exact occupancy rule',
    price: { text: 'Palms from $674,995; Tradewinds from $964,995', as: AS, source: 'Toll Brothers' },
  },
  esprit: {
    gated: 'Described as gated by its builder (Kolter); confirm guard staffing with the association',
    age: 'Marketed by Kolter as a 55+ active adult community; read the association documents for the exact occupancy rule',
    price: { text: 'Jordan from $857,990, Sophia from $1,179,990. Kolter says “from the $800s”', as: AS, source: 'Kolter Homes' },
  },
  lambiance: {
    gated: 'Described as gated by its builder (Kolter)',
    age: 'Not marketed as age-restricted',
    price: { text: 'Julia from $842,990, Sydney from $1,132,990. Kolter says “from the $800s”', as: AS, source: 'Kolter Homes' },
  },
  'solana-bay': {
    gated: 'Described as gated by its builder (Akel Homes)',
    age: 'Not marketed as age-restricted',
    price: { text: 'Akel’s navigation says “from $1.2 million”', as: AS, source: 'Akel Homes' },
  },
  watermark: {
    gated: 'Described as gated by brokers; confirm the gate and its rules with the association',
    age: 'Not marketed as age-restricted',
    price: { text: 'Primarily resales; ask us for current listings', as: AS, source: 'Toll Brothers archive and MLS' },
  },
  windgate: {
    gated: 'Described as gated by brokers; confirm the gate and its rules with the association',
    age: 'Not marketed as age-restricted',
    price: { text: 'Primarily resales; ask us for current listings', as: AS, source: 'Toll Brothers archive and MLS' },
  },
  'la-terre': {
    gated: 'Described as gated in builder marketing and by brokers; confirm the gate and its rules with the association',
    age: 'Not marketed as age-restricted',
    price: { text: 'Primarily resales; ask us for current listings', as: AS, source: 'K. Hovnanian marketing and MLS' },
  },
  'orchid-isles': {
    gated: 'DiVosta describes it as a gated enclave; GL Homes’ materials do not say, so confirm with the association',
    age: 'Not marketed as age-restricted',
    price: { text: 'GL Homes from $2.5 million; DiVosta from $1,874,990', as: AS, source: 'GL Homes release and DiVosta' },
  },
}
