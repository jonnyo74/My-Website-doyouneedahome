/** What the interactive map needs about a street: a slice of the same record the directory prints. */
export interface MapStreet {
  id: string
  anchor: string
  marker: number
  /** Village name, or the street name where no village name is confirmed. */
  label: string
  title: string
  position: number[]
  featured: boolean
}
