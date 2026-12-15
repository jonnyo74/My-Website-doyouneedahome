// Search matching for the private school directory. Data-free, so the client
// component can import it without bundling school records.

/**
 * Search text in a forgiving form: case, accents, apostrophes, periods, hyphens,
 * slashes and extra spaces are ignored, and "St" and "Saint" match each other,
 * so "st andrews", "Saint Andrew's" and "SAINT-ANDREWS" find the same school.
 */
export const searchKey = (s: string) =>
  ` ${s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/['\u2018\u2019`.]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\bst\b/g, 'saint')
    .trim()} `

/**
 * True when each word typed starts a word somewhere in the text, in any order:
 * "andr boca" and "boca st andrews" both find "Saint Andrew's School, Boca Raton".
 */
export const matchesSearch = (text: string, query: string) => {
  const words = searchKey(query).trim().split(' ').filter(Boolean)
  if (!words.length) return true
  const hay = searchKey(text)
  return words.every((w) => hay.includes(` ${w}`))
}
