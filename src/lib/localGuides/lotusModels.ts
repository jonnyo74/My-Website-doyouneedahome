// Original Lotus base plans: GL Homes plan figures as reproduced by
// premierlivingfl.com/community/lotus, checked 2026-12-12 (names matched across
// two other brokerage lists). Living area is the builder's air-conditioned
// figure. The county does not record model names, and builder total area,
// drawings and option lists are not published here.

export interface LotusModel {
  name: string
  collection: 'Fiji' | 'Bali'
  beds: string
  baths: string
  livingSqft: number
  garage: number
  stories: 1 | 2
  elevations: string
  options?: string
}

export const LOTUS_MODELS: LotusModel[] = [
  { name: 'Bora', collection: 'Fiji', beds: '2', baths: '2', livingSqft: 1966, garage: 2, stories: 1, elevations: 'Select, Select Front, Premium', options: 'Den, or optional third bedroom' },
  { name: 'Tahiti', collection: 'Fiji', beds: '2', baths: '2.5', livingSqft: 2110, garage: 2, stories: 1, elevations: 'Select, Premium', options: 'Den, or optional third bedroom' },
  { name: 'Maui', collection: 'Fiji', beds: '3', baths: '3', livingSqft: 2239, garage: 2, stories: 1, elevations: 'Select, Premium, Premium Front', options: 'Den or optional fourth bedroom; an expanded version exists' },
  { name: 'Kauai', collection: 'Fiji', beds: '4', baths: '3', livingSqft: 2646, garage: 2, stories: 2, elevations: 'Select, Premium', options: 'Loft' },
  { name: 'Moorea', collection: 'Fiji', beds: '3, optional 4th', baths: '4', livingSqft: 2990, garage: 2, stories: 2, elevations: 'Select, Premium', options: 'Den or fourth bedroom, loft' },
  { name: 'Samoa', collection: 'Fiji', beds: '4', baths: '4.5', livingSqft: 3249, garage: 2, stories: 2, elevations: 'Select, Premium', options: 'Den or fifth bedroom, loft' },
  { name: 'Caledonia', collection: 'Fiji', beds: '4', baths: '5', livingSqft: 3307, garage: 2, stories: 2, elevations: 'Select, Premium, Premium Front', options: 'Den or fifth bedroom, loft, game room' },
  { name: 'Honolulu', collection: 'Fiji', beds: '5 plus loft', baths: '5', livingSqft: 3591, garage: 3, stories: 2, elevations: 'Select, Premium', options: 'An extended version exists' },
  { name: 'Mariana', collection: 'Fiji', beds: '4', baths: '5', livingSqft: 3805, garage: 2, stories: 2, elevations: 'Select, Premium, Premium Front', options: 'Den or fifth bedroom, loft' },
  { name: 'Polynesia', collection: 'Fiji', beds: '5', baths: '7', livingSqft: 4486, garage: 2, stories: 2, elevations: 'Select, Select Front, Premium', options: 'Loft' },
  { name: 'Santo', collection: 'Bali', beds: '3', baths: '3.5', livingSqft: 2759, garage: 3, stories: 1, elevations: 'Select, Select Front, Premium', options: 'Den or optional fourth bedroom' },
  { name: 'Java', collection: 'Bali', beds: '3', baths: '3.5', livingSqft: 2762, garage: 3, stories: 1, elevations: 'Select, Premium', options: 'Den; optional fourth bedroom' },
  { name: 'Pacifica', collection: 'Bali', beds: '4 plus den and loft', baths: '4.5', livingSqft: 3652, garage: 3, stories: 2, elevations: 'Select, Premium' },
  { name: 'Laguna', collection: 'Bali', beds: '5 plus den and loft', baths: '5.5', livingSqft: 3993, garage: 3, stories: 2, elevations: 'Select, Premium' },
  { name: 'Sumatra', collection: 'Bali', beds: '5', baths: '5.5', livingSqft: 4875, garage: 3, stories: 2, elevations: 'Select, Premium', options: 'Media room, gym, loft and club room or den in some homes' },
  { name: 'Maldives', collection: 'Bali', beds: '5', baths: '5 full, 2 half', livingSqft: 5160, garage: 4, stories: 2, elevations: 'Select, Premium, Premium Front', options: 'Media room or sixth bedroom, den, loft, game room' },
]
