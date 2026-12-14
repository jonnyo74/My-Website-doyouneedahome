// The closest other residential districts that have a guide, for a district
// page with nothing listed. Distance is between boundary centers.

import shapes from './districtShapes.generated.json' with { type: 'json' }
import { DISTRICTS } from './content.ts'

const centers = new Map(
  (shapes as unknown as { districts: { id: string; rings: [number, number][][] }[] }).districts.map((d) => {
    const pts = d.rings.flat()
    return [d.id, [pts.reduce((a, p) => a + p[0], 0) / pts.length, pts.reduce((a, p) => a + p[1], 0) / pts.length]]
  }),
)

export function nearbyDistricts(id: string, count = 3): { name: string; href: string }[] {
  const [x, y] = centers.get(id) ?? [0, 0]
  // A degree of longitude is about 0.89 of a degree of latitude this far south.
  const far = (other: string) => {
    const [ox, oy] = centers.get(other) ?? [0, 0]
    return Math.hypot((ox - x) * 0.89, oy - y)
  }
  return DISTRICTS.filter((d) => d.id !== id && d.guide)
    .sort((a, b) => far(a.id) - far(b.id))
    .slice(0, count)
    .map((d) => ({ name: d.name, href: d.guide!.href }))
}
