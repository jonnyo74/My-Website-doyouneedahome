// Seven Bridges floor plans: GL Homes plan figures from the builder's own Seven Bridges
// pages as archived by the Wayback Machine (launch lineup 2014-05-12, full lineup
// 2016-05-23), checked 2026-12-12. Source record: docs/batch-3/seven-bridges-models.json.
// Living area is GL's air-conditioned figure, measured from the outside of exterior
// walls; the county does not record model names. Plans offered in 2014 only were
// later dropped or renamed.

export interface SevenBridgesModel {
  name: string
  plan: number
  collection: 'Atlantic' | 'Pacific' | 'Coastal' | 'Empire'
  beds: number
  baths: string
  livingSqft: number
  totalSqft: number
  garage: number
  stories: 1 | 2
  /** Lineups the plan appears in: 2014 launch, 2016 full lineup. */
  offered: string
  rooms?: string
}

export const SEVEN_BRIDGES_MODELS: SevenBridgesModel[] = [
  { name: 'Summit', plan: 501, collection: 'Atlantic', beds: 3, baths: '3', livingSqft: 2450, totalSqft: 3275, garage: 2, stories: 1, offered: '2014, 2016', rooms: 'Library or optional 4th bedroom' },
  { name: 'Coronado', plan: 502, collection: 'Atlantic', beds: 3, baths: '3', livingSqft: 2605, totalSqft: 3303, garage: 2, stories: 1, offered: '2014, 2016', rooms: 'Library or optional 4th bedroom' },
  { name: 'Summit Grande', plan: 506, collection: 'Atlantic', beds: 3, baths: '3.5', livingSqft: 3184, totalSqft: 4009, garage: 2, stories: 2, offered: '2016', rooms: 'Bonus room; Library or optional 4th bedroom' },
  { name: 'Coronado Grande', plan: 507, collection: 'Atlantic', beds: 3, baths: '3.5', livingSqft: 3306, totalSqft: 4081, garage: 2, stories: 2, offered: '2016', rooms: 'Bonus room; Library or optional 4th bedroom' },
  { name: 'Somerset', plan: 503, collection: 'Atlantic', beds: 4, baths: '4', livingSqft: 3481, totalSqft: 4242, garage: 2, stories: 2, offered: '2014, 2016', rooms: 'Loft or optional 5th bedroom' },
  { name: 'Manchester', plan: 504, collection: 'Atlantic', beds: 5, baths: '5', livingSqft: 3953, totalSqft: 4713, garage: 2, stories: 2, offered: '2014, 2016', rooms: 'Loft' },
  { name: 'Newport', plan: 505, collection: 'Atlantic', beds: 4, baths: '5', livingSqft: 4265, totalSqft: 5204, garage: 3, stories: 2, offered: '2014, 2016', rooms: 'Loft; Media room; Library or optional 5th bedroom' },
  { name: 'Anabelle', plan: 508, collection: 'Atlantic', beds: 5, baths: '6', livingSqft: 4735, totalSqft: 5716, garage: 3, stories: 2, offered: '2016', rooms: 'Club room; Loft' },
  { name: 'Rialto', plan: 551, collection: 'Pacific', beds: 3, baths: '3.5', livingSqft: 3043, totalSqft: 3917, garage: 2, stories: 1, offered: '2014', rooms: 'Library or optional 4th bedroom' },
  { name: 'Rialto II', plan: 556, collection: 'Pacific', beds: 3, baths: '3.5', livingSqft: 3042, totalSqft: 4038, garage: 3, stories: 1, offered: '2016', rooms: 'Library or optional 4th bedroom' },
  { name: 'Paseo', plan: 552, collection: 'Pacific', beds: 3, baths: '3.5', livingSqft: 3258, totalSqft: 4031, garage: 2, stories: 1, offered: '2014, 2016', rooms: 'Library or optional 4th bedroom' },
  { name: 'Sydney', plan: 553, collection: 'Pacific', beds: 4, baths: '5', livingSqft: 3839, totalSqft: 4699, garage: 2, stories: 2, offered: '2014, 2016', rooms: 'Library; Retreat' },
  { name: 'Rialto Grande', plan: 557, collection: 'Pacific', beds: 4, baths: '4.5', livingSqft: 3891, totalSqft: 4969, garage: 3, stories: 2, offered: '2016', rooms: 'Bonus room; Library or optional 5th bedroom' },
  { name: 'Vizcaya', plan: 554, collection: 'Pacific', beds: 3, baths: '4.5', livingSqft: 4209, totalSqft: 5316, garage: 3, stories: 2, offered: '2014, 2016', rooms: 'Loft; Library or optional 4th bedroom; Media room or optional 5th bedroom' },
  { name: 'Sanibel (Sanibel I)', plan: 555, collection: 'Pacific', beds: 5, baths: '6.5', livingSqft: 5015, totalSqft: 6110, garage: 3, stories: 2, offered: '2014, 2016', rooms: 'Club room; Loft' },
  { name: 'Sanibel II', plan: 558, collection: 'Pacific', beds: 5, baths: '6.5', livingSqft: 5171, totalSqft: 6276, garage: 3, stories: 2, offered: '2016', rooms: 'Club room; Loft' },
  { name: 'Victoria', plan: 751, collection: 'Coastal', beds: 3, baths: '3.5', livingSqft: 3396, totalSqft: 4530, garage: 3, stories: 1, offered: '2014, 2016', rooms: 'Club room or optional 4th bedroom' },
  { name: 'Venetian', plan: 752, collection: 'Coastal', beds: 3, baths: '3.5', livingSqft: 3795, totalSqft: 4739, garage: 3, stories: 1, offered: '2014, 2016', rooms: 'Club room; Library or optional 4th bedroom' },
  { name: 'Sebastian', plan: 753, collection: 'Coastal', beds: 4, baths: '4.5', livingSqft: 4435, totalSqft: 5839, garage: 3, stories: 2, offered: '2014', rooms: 'Library; In-home fitness room' },
  { name: 'Charleston Grande', plan: 757, collection: 'Coastal', beds: 4, baths: '5', livingSqft: 3970, totalSqft: 4914, garage: 3, stories: 1, offered: '2016', rooms: 'Club room or optional 5th bedroom' },
  { name: 'Colonnade', plan: 754, collection: 'Coastal', beds: 5, baths: '6.5', livingSqft: 5075, totalSqft: 6259, garage: 3, stories: 2, offered: '2014, 2016', rooms: 'Library; Loft; Study; Retreat' },
  { name: 'Bassano', plan: 755, collection: 'Coastal', beds: 4, baths: '7.5', livingSqft: 5263, totalSqft: 6519, garage: 3, stories: 2, offered: '2014, 2016', rooms: 'Club room; Study; Library or 5th bedroom; Loft or 6th bedroom' },
  { name: 'Colonnade Grande', plan: 756, collection: 'Coastal', beds: 5, baths: '6 full, 2 half', livingSqft: 5520, totalSqft: 6705, garage: 3, stories: 2, offered: '2014, 2016', rooms: 'Library; Loft; Study; Retreat; Game room' },
  { name: 'Bassano Grande', plan: 758, collection: 'Coastal', beds: 5, baths: '8.5', livingSqft: 5892, totalSqft: 7214, garage: 3, stories: 2, offered: '2016', rooms: 'Loft; Retreat; Club room; Study; Library or optional 6th bedroom' },
  { name: 'Palermo', plan: 759, collection: 'Coastal', beds: 5, baths: '6.5', livingSqft: 6176, totalSqft: 7995, garage: 4, stories: 2, offered: '2016', rooms: 'Club room; Loft; Media room' },
  { name: 'Versailles', plan: 901, collection: 'Empire', beds: 3, baths: '4.5', livingSqft: 4590, totalSqft: 6301, garage: 4, stories: 1, offered: '2014, 2016', rooms: 'Library; Game room' },
  { name: 'Windsor', plan: 910, collection: 'Empire', beds: 4, baths: '4 full, 2 half', livingSqft: 4734, totalSqft: 6116, garage: 4, stories: 1, offered: '2016', rooms: 'Play room; Library or optional 5th bedroom' },
  { name: 'Belvedere', plan: 902, collection: 'Empire', beds: 4, baths: '5.5', livingSqft: 4840, totalSqft: 5980, garage: 3, stories: 1, offered: '2014, 2016', rooms: 'Club room; Game room' },
  { name: 'Juliana', plan: 905, collection: 'Empire', beds: 5, baths: '6.5', livingSqft: 6094, totalSqft: 8282, garage: 4, stories: 2, offered: '2014', rooms: 'Loft; Library; Exercise room' },
  { name: 'Kensington', plan: 913, collection: 'Empire', beds: 5, baths: '6.5', livingSqft: 5928, totalSqft: 8425, garage: 4, stories: 2, offered: '2016', rooms: 'Club room; Loft' },
  { name: 'Chantilly', plan: 903, collection: 'Empire', beds: 5, baths: '6.5', livingSqft: 6898, totalSqft: 8383, garage: 4, stories: 2, offered: '2014, 2016', rooms: 'Library; Game room; Media room' },
  { name: 'Palazzo', plan: 904, collection: 'Empire', beds: 6, baths: '6 full, 2 half', livingSqft: 7506, totalSqft: 9484, garage: 4, stories: 2, offered: '2014, 2016', rooms: 'Media room; Game room; Loft' },
  { name: 'Vanderbilt', plan: 912, collection: 'Empire', beds: 6, baths: '8.5', livingSqft: 7879, totalSqft: 9869, garage: 4, stories: 2, offered: '2016', rooms: 'Home office; Game room; Loft; Media room' },
]
