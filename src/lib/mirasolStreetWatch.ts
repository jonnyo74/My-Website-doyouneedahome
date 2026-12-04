// Mirasol Street Watch: dated editions of recorded-sale comparisons.
//
// TO PUBLISH A NEW EDITION: run
//   node scripts/mirasol-street-sales.mjs "VIA VERDE" "PLAYA RIENTA" "PORTO VECCHIO"
// paste the rows into a new Edition at the TOP of EDITIONS, write one or two
// comparisons, and run npm test. Older editions stay in the file; the page shows
// the first one. Rows are public records only (Property Appraiser sales history
// and county GIS). No MLS remarks, agent notes or private fields.

export interface WatchSale {
  /** Recorded sale date, ISO. */
  date: string
  number: number
  /** Recorded price. */
  price: number
  /** Living area under air, Property Appraiser. */
  area: number
  lot: number
  stories: string
  built: number
  /** Measured from the lot line: beside county-mapped water. */
  water: boolean
}

export interface WatchStreet {
  id: string
  street: string
  sales: WatchSale[]
  /** What the rows can and cannot support. */
  read: string
}

export interface Comparison {
  title: string
  body: string
}

export interface Edition {
  label: string
  from: string
  to: string
  streets: WatchStreet[]
  comparisons: Comparison[]
}

const s = (date: string, number: number, price: number, area: number, lot: number, stories: string, built: number, water = false): WatchSale => ({ date, number, price, area, lot, stories, built, water })

export const EDITIONS: Edition[] = [
  {
    label: 'First edition, December 2026',
    from: '2024-12-04',
    to: '2026-12-04',
    streets: [
      {
        id: 'via-verde',
        street: 'Via Verde Way',
        sales: [
          s('2026-04-14', 111, 2_691_935, 3819, 0.26, '1', 2002, true),
          s('2026-03-20', 118, 3_986_355, 5213, 0.35, '2', 2003),
          s('2025-04-24', 114, 5_125_000, 5586, 0.43, '2', 2002),
        ],
        read: 'Three sales is too few to describe a street price or a trend. The three homes also differ by almost 1,800 square feet.',
      },
      {
        id: 'playa-rienta',
        street: 'Playa Rienta Way',
        sales: [
          s('2026-07-11', 107, 5_975_000, 5540, 0.37, '2', 2006, true),
          s('2026-06-03', 122, 6_325_000, 5585, 0.33, '1', 2005),
          s('2026-05-27', 125, 6_651_425, 6703, 0.48, '2', 2007, true),
          s('2025-08-14', 135, 5_000_000, 5876, 0.49, '1', 2006, true),
        ],
        read: 'Four sales show the level large homes here have reached, not a value for any one house.',
      },
      {
        id: 'porto-vecchio',
        street: 'Porto Vecchio Way',
        sales: [
          s('2026-10-07', 131, 2_400_000, 3034, 0.19, '2', 2004, true),
          s('2026-09-17', 142, 2_785_000, 3197, 0.17, '1.5', 2004),
          s('2026-05-18', 248, 2_654_350, 3034, 0.22, '2', 2005, true),
          s('2026-03-13', 274, 1_925_450, 3034, 0.19, '2', 2006, true),
          s('2026-03-09', 154, 1_625_000, 2639, 0.27, '1', 2003, true),
          s('2025-12-22', 266, 1_825_000, 2913, 0.19, '1', 2006, true),
          s('2025-08-22', 250, 2_900_000, 3034, 0.24, '2', 2005, true),
          s('2025-08-07', 210, 1_500_000, 2913, 0.21, '1', 2004),
          s('2025-07-02', 227, 1_700_000, 2913, 0.21, '1', 2004),
          s('2025-06-18', 290, 1_737_350, 2913, 0.22, '1', 2006, true),
          s('2025-02-27', 134, 1_041_500, 2639, 0.21, '1', 2004),
          s('2025-02-27', 138, 975_000, 2639, 0.21, '1', 2004),
          s('2024-12-19', 270, 1_325_000, 2913, 0.17, '1', 2006, true),
        ],
        read: 'Thirteen sales is enough to see how wide the range is. It is not enough to put a reliable figure on water, preserve or golf, because each group is small and the homes differ in size, date and condition.',
      },
    ],
    comparisons: [
      {
        title: 'Porto Vecchio: same size, same setting, very different prices',
        body: 'Four 3,034 square foot, two-story homes beside water sold between August 2025 and October 2026, from $1,925,450 to $2,900,000. Records that match on size and setting still leave a gap of close to $1 million. Condition, updates, the width of the view and timing have to be compared house by house before any of them is treated as comparable to yours.',
      },
      {
        title: 'Playa Rienta: the largest lot was not the highest price',
        body: 'The 0.49 acre lot at 135, with a one-story home of 5,876 square feet, sold for $5,000,000 in August 2025. The 0.33 acre lot at 122, also one story at 5,585 square feet and measured beside Sunset hole 13, sold for $6,325,000 ten months later. With four sales and different dates, lot area alone does not explain the difference; exposure and condition need to be checked.',
      },
    ],
  },
]

export const CURRENT = EDITIONS[0]
