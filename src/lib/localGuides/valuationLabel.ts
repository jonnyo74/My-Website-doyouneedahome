// The hero's home-valuation button. A name that starts with "The" reads badly as
// "What is my The Preserve ... home worth?", so it takes "my home in" instead.

export function valuationLabel(name: string): string {
  return name.startsWith('The ') ? `What is my home in ${name} worth?` : `What is my ${name} home worth?`
}
