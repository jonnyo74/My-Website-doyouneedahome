// Filtering and sorting for the PGA National comparison table. Pure and free of
// the guide copy, so the client component stays small and node:test can load it.

export interface CompareRow {
  slug: string
  path: string
  name: string
  /** Index into the hub's home-type groups. */
  group: number
  homes: string
  median: number | null
  salesRange: string
  salesNote: string
  sizeMedian: number | null
  sizeText: string
  sizeNote: string
  lotText: string
  golfWater: string
  gate: string
  association: string
  distinguishing: string
  sales: number
}

export type CompareSort = 'type' | 'name' | 'price-low' | 'price-high' | 'size' | 'sales'

export const COMPARE_SORTS: { value: CompareSort; label: string }[] = [
  { value: 'type', label: 'Home type' },
  { value: 'name', label: 'Name, A to Z' },
  { value: 'price-low', label: 'Median price, low to high' },
  { value: 'price-high', label: 'Median price, high to low' },
  { value: 'size', label: 'Typical size, large to small' },
  { value: 'sales', label: 'Sales volume, most first' },
]

/** Budgets by median recorded sale. `max` is exclusive. */
export const COMPARE_BUDGETS: { label: string; min: number; max: number }[] = [
  { label: 'Under $500k', min: 0, max: 500_000 },
  { label: '$500k to $800k', min: 500_000, max: 800_000 },
  { label: '$800k to $1.2M', min: 800_000, max: 1_200_000 },
  { label: '$1.2M and up', min: 1_200_000, max: Number.POSITIVE_INFINITY },
]

export function selectRows(rows: CompareRow[], opts: { group: number | null; budget: number | null; sort: CompareSort }): CompareRow[] {
  const band = opts.budget == null ? null : COMPARE_BUDGETS[opts.budget]
  const kept = rows.filter(
    (r) => (opts.group == null || r.group === opts.group) && (!band || (r.median != null && r.median >= band.min && r.median < band.max)),
  )
  const byName = (a: CompareRow, b: CompareRow) => a.name.localeCompare(b.name)
  // A neighborhood with no figure goes last whichever way the column is sorted.
  const by = (pick: (r: CompareRow) => number | null, dir: 1 | -1) => (a: CompareRow, b: CompareRow) => {
    const x = pick(a)
    const y = pick(b)
    if (x == null || y == null) return x == null ? (y == null ? byName(a, b) : 1) : -1
    return (x - y) * dir || byName(a, b)
  }
  const orders: Record<CompareSort, (a: CompareRow, b: CompareRow) => number> = {
    type: (a, b) => a.group - b.group || by((r) => r.median, -1)(a, b),
    name: byName,
    'price-low': by((r) => r.median, 1),
    'price-high': by((r) => r.median, -1),
    size: by((r) => r.sizeMedian, -1),
    sales: by((r) => r.sales, -1),
  }
  return kept.sort(orders[opts.sort])
}
