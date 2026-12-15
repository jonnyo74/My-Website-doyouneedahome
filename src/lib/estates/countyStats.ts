// Lot statistics from the county build (scripts/build-estates-data.mjs), cut down to
// the fields the fact table needs. The full build output carries about 1,500 parcel
// numbers; importing it here would ship them to every client component that reads
// the fact table (the hub's table among them). facts.test.ts holds this file equal to
// the build output, so a re-run of the build that changes a number fails the tests
// until this file is updated to match.

export interface CountyStats {
  homes: number
  vacant: number
  acres: { min: number; p25: number; median: number; p75: number; max: number }
  yearBuilt: { min: number; max: number }
  jurisdiction: string
}

export const COUNTY_STATS: Record<string, CountyStats> = {
  'steeplechase': {
    homes: 314,
    vacant: 10,
    acres: { min: 0.8, p25: 1.03, median: 1.07, p75: 1.17, max: 2.56 },
    yearBuilt: { min: 1981, max: 2025 },
    jurisdiction: 'Palm Beach Gardens',
  },
  'horseshoe-acres': {
    homes: 150,
    vacant: 2,
    acres: { min: 0.97, p25: 1.11, median: 1.27, p75: 1.42, max: 3.19 },
    yearBuilt: { min: 1971, max: 2025 },
    jurisdiction: 'Palm Beach Gardens',
  },
  'bay-hill-estates': {
    homes: 254,
    vacant: 44,
    acres: { min: 0.99, p25: 1, median: 1, p75: 1.05, max: 10.42 },
    yearBuilt: { min: 1984, max: 2024 },
    jurisdiction: 'Palm Beach Gardens',
  },
  'preserve-at-bay-hill-estates': {
    homes: 194,
    vacant: 0,
    acres: { min: 0.47, p25: 0.5, median: 0.54, p75: 0.59, max: 1.19 },
    yearBuilt: { min: 2008, max: 2016 },
    jurisdiction: 'Palm Beach Gardens',
  },
  'rustic-lakes': {
    homes: 59,
    vacant: 9,
    acres: { min: 2, p25: 4.21, median: 4.99, p75: 5, max: 11.35 },
    yearBuilt: { min: 1973, max: 2019 },
    jurisdiction: 'Palm Beach Gardens',
  },
  'old-palm': {
    homes: 314,
    vacant: 0,
    acres: { min: 0.25, p25: 0.28, median: 0.44, p75: 0.72, max: 2.09 },
    yearBuilt: { min: 2003, max: 2024 },
    jurisdiction: 'Palm Beach Gardens',
  },
  'bears-club': {
    homes: 63,
    vacant: 5,
    acres: { min: 0.21, p25: 0.97, median: 1.16, p75: 1.41, max: 3.05 },
    yearBuilt: { min: 2001, max: 2025 },
    jurisdiction: 'Jupiter',
  },
}
