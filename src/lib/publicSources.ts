// Public rendering of a source's "used for" note. The raw note stays in the data for audits;
// notes that carry read-dates or source-grading language are not shown to visitors.
export const publicSourceNote = (used: string): string | null =>
  /\bread \d{4}|secondary|not verified|unverified|could not/i.test(used) ? null : used
