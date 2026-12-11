// Coordinates for the Artistry location map, as [latitude, longitude].
// Geocoded from OpenStreetMap data. The highway points sit on the roadway itself;
// the road lines are drawn by the OpenStreetMap tiles, these only place the labels.

export const ARTISTRY_POINT: [number, number] = [26.866585, -80.121486] // 5513 Renoir Place sales center

export const MAP_HIGHWAYS = [
  { name: 'I-95', long: 'Interstate 95', at: [26.8496, -80.1086] as [number, number] },
  { name: 'Florida’s Turnpike', long: 'Florida’s Turnpike', at: [26.8769, -80.1292] as [number, number] },
] as const

export const MAP_PLACES = [
  { name: 'The Gardens Mall', at: [26.848316, -80.082274] as [number, number] },
  { name: 'Alton Town Center', at: [26.881523, -80.115934] as [number, number] },
] as const

export const MAP_BOUNDS: [[number, number], [number, number]] = [[26.835, -80.145], [26.892, -80.072]]

export const MAP_DESCRIPTION =
  'Map of Artistry in Palm Beach Gardens. Florida’s Turnpike runs just west of the community and I-95 runs just to the east and southeast. The Gardens Mall is to the southeast and Alton Town Center is to the north.'
