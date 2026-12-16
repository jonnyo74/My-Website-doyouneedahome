// Sorting for the estates hub table. Self-contained, so the client table and
// the tests both load it. Sorts a copy; the table reorders its rows by key and
// never unmounts one, so a row's live listing count is not read again.

export type SortKey = 'name' | 'medianAcres' | 'vacant'
export type SortDir = 'asc' | 'desc'

/** What a row offers to sorting. A value is absent where the fact may not render. */
export interface SortValues {
  medianAcres?: number
  vacant?: number
}

/**
 * The rows in order of `key`. A row with no value sorts last in both
 * directions; rows that compare equal keep their input order (stable).
 */
export function sortRows<T extends { name: string; sort: SortValues }>(rows: T[], key: SortKey, dir: SortDir): T[] {
  const sign = dir === 'asc' ? 1 : -1
  return rows
    .map((row, i) => ({ row, i }))
    .sort((a, b) => {
      if (key === 'name') {
        const c = a.row.name.localeCompare(b.row.name, 'en', { sensitivity: 'base' })
        return c !== 0 ? sign * c : a.i - b.i
      }
      const x = a.row.sort[key]
      const y = b.row.sort[key]
      if (x === undefined && y === undefined) return a.i - b.i
      if (x === undefined) return 1
      if (y === undefined) return -1
      return x !== y ? sign * (x - y) : a.i - b.i
    })
    .map((e) => e.row)
}
