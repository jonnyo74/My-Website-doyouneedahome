import raw from '@/lib/sandalwoodMapData.generated.json'

// A static neighborhood map of Sandalwood Estates, drawn as inline SVG from
// Palm Beach County GIS (see scripts/build-sandalwood-map-data.mjs). No tiles
// and no script. The lots are the Property Appraiser's parcels, the streets are
// the county's road centerlines. The court and playground are placed from the
// USGS aerial (see the script), so treat them as orientation, not a survey.

type LngLat = [number, number]
type Ring = LngLat[]

const [WEST, SOUTH, EAST, NORTH] = raw.window as [number, number, number, number]
const COS = Math.cos((((NORTH + SOUTH) / 2) * Math.PI) / 180)
const W = 760
const SCALE = W / ((EAST - WEST) * COS) // SVG units per degree of latitude
const H = Math.round((NORTH - SOUTH) * SCALE)

const x = (lng: number) => (lng - WEST) * COS * SCALE
const y = (lat: number) => (NORTH - lat) * SCALE
const d = (rings: Ring[], close: boolean) =>
  rings
    .map((pts) => pts.map(([lng, lat], i) => `${i ? 'L' : 'M'}${x(lng).toFixed(1)} ${y(lat).toFixed(1)}`).join('') + (close ? 'Z' : ''))
    .join('')

const lots = (raw.lots as Ring[][]).map((rings) => d(rings, true)).join('')
const commons = (raw.commons as Ring[][]).map((rings) => d(rings, true)).join('')
const roads = raw.roads as { name: string; lines: Ring[] }[]

// Streets that get a name on the map. Everything else is drawn but unlabeled so
// the map stays readable; the courts are numbered streets inside the community.
const MAJOR = new Set(['Burns Rd', 'Alternate A1A'])
const LABELED = new Set(['Burns Rd', 'Alternate A1A', 'Sandalwood Cir', 'Gardens East Dr', 'Allamanda Blvd'])

/** Midpoint and readable angle of a street's longest segment that sits well inside the frame. */
function labelFor(name: string) {
  const road = roads.find((r) => r.name === name)
  if (!road) return null
  let best: { len: number; mx: number; my: number; angle: number } | null = null
  for (const line of road.lines) {
    for (let i = 1; i < line.length; i++) {
      const ax = x(line[i - 1][0]), ay = y(line[i - 1][1]), bx = x(line[i][0]), by = y(line[i][1])
      const mx = (ax + bx) / 2, my = (ay + by) / 2
      if (mx < 60 || mx > W - 60 || my < 30 || my > H - 30) continue
      const len = Math.hypot(bx - ax, by - ay)
      if (best && len <= best.len) continue
      let angle = (Math.atan2(by - ay, bx - ax) * 180) / Math.PI
      if (angle > 90) angle -= 180
      if (angle < -90) angle += 180
      best = { len, mx, my, angle }
    }
  }
  return best ? { x: best.mx, y: best.my, angle: best.angle } : null
}

const home = raw.landmarks.home.position as LngLat
const court = raw.landmarks.court.position as LngLat
const playground = raw.landmarks.playground.position as LngLat
const hospital = raw.landmarks.hospital.position as LngLat
const rec: LngLat = [(court[0] + playground[0]) / 2, (court[1] + playground[1]) / 2]

const FT_500 = (152.4 / 111_320) * SCALE

export const SANDALWOOD_MAP_DESCRIPTION =
  'Map of the Sandalwood Estates townhome community in Palm Beach Gardens, 364 townhomes. ' +
  'Burns Road runs along the north side of the community, and Alternate A1A runs north and south to the west. ' +
  'Sandalwood Circle loops through the middle of the community, with numbered courts branching off it. ' +
  '603 6th Court is on the southeast side of the loop. The community basketball court and playground are in the green space at the center of the loop. ' +
  'Palm Beach Gardens Medical Center is on Burns Road, between Alternate A1A and the community.'

function Pin({ at, fill, lines, anchor = 'start', dx = 14, dy = 5 }: { at: LngLat; fill: string; lines: string[]; anchor?: 'start' | 'middle'; dx?: number; dy?: number }) {
  const px = x(at[0])
  const py = y(at[1])
  return (
    <g>
      <circle cx={px} cy={py} r="9" fill={fill} stroke="#fff" strokeWidth="3" />
      <text
        x={px + (anchor === 'start' ? dx : 0)}
        y={py + dy}
        textAnchor={anchor}
        fontSize="20"
        fontWeight="700"
        fill="#0B1929"
        stroke="#fff"
        strokeWidth="5"
        paintOrder="stroke"
        strokeLinejoin="round"
      >
        {lines.map((line, i) => (
          <tspan key={line} x={px + (anchor === 'start' ? dx : 0)} dy={i === 0 ? 0 : 22}>{line}</tspan>
        ))}
      </text>
    </g>
  )
}

export default function SandalwoodMap() {
  return (
    <figure>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby="sandalwood-map-title sandalwood-map-desc"
        className="h-auto w-full rounded-2xl border border-slate-200 bg-slate-50"
        style={{ fontFamily: 'ui-sans-serif, system-ui, sans-serif' }}
      >
        <title id="sandalwood-map-title">Sandalwood Estates, Palm Beach Gardens: streets, amenities and 603 6th Court</title>
        <desc id="sandalwood-map-desc">{SANDALWOOD_MAP_DESCRIPTION}</desc>

        {/* Streets: all of them faint, the main roads heavier */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          {roads.filter((r) => !MAJOR.has(r.name)).map((r) => (
            <path key={r.name} d={d(r.lines, false)} stroke="#fff" strokeWidth="7" />
          ))}
          {roads.filter((r) => !MAJOR.has(r.name)).map((r) => (
            <path key={`${r.name}-c`} d={d(r.lines, false)} stroke="#B8C2CF" strokeWidth="3" />
          ))}
          {roads.filter((r) => MAJOR.has(r.name)).map((r) => (
            <path key={r.name} d={d(r.lines, false)} stroke="#fff" strokeWidth="14" />
          ))}
          {roads.filter((r) => MAJOR.has(r.name)).map((r) => (
            <path key={`${r.name}-c`} d={d(r.lines, false)} stroke="#8693A3" strokeWidth="8" />
          ))}
        </g>

        {/* The community: shared green space under the lots */}
        <path d={commons} fill="#DCEBD2" stroke="#9DBE8B" strokeWidth="1.5" />
        <path d={lots} fill="#F2DDA8" stroke="#C9A84C" strokeWidth="0.6" />

        {/* Street names */}
        <g fontSize="18" fontWeight="600" fill="#33414F" textAnchor="middle" stroke="#fff" strokeWidth="4" paintOrder="stroke" strokeLinejoin="round">
          {[...LABELED].map((name) => {
            const l = labelFor(name)
            if (!l) return null
            return (
              <text key={name} x={l.x} y={l.y - (MAJOR.has(name) ? 12 : 6)} transform={`rotate(${l.angle.toFixed(1)} ${l.x} ${l.y})`}>
                {name}
              </text>
            )
          })}
        </g>

        {/* Community name */}
        <text x={x(-80.0821)} y={y(26.8252)} textAnchor="middle" fontSize="22" fontWeight="800" letterSpacing="2" fill="#7A5B13" stroke="#F2DDA8" strokeWidth="5" paintOrder="stroke">
          SANDALWOOD ESTATES
        </text>

        {/* Landmarks */}
        <Pin at={hospital} fill="#D14B4B" lines={['Palm Beach Gardens', 'Medical Center']} anchor="middle" dy={30} />
        <Pin at={rec} fill="#2E8B57" lines={['Court & playground']} anchor="start" dx={14} dy={-12} />
        <Pin at={home} fill="#0B1929" lines={['603 6th Ct']} anchor="start" dx={14} dy={6} />

        {/* Scale bar and north */}
        <g transform={`translate(24 ${H - 28})`} fontSize="15" fill="#33414F" fontWeight="600">
          <rect x="0" y="0" width={FT_500} height="5" fill="#33414F" />
          <text x="0" y="-6" fontSize="15">500 ft</text>
        </g>
        <g transform={`translate(${W - 36} 38)`} fill="#33414F" fontWeight="700" fontSize="15" textAnchor="middle">
          <path d="M0 -22 L9 8 L0 2 L-9 8 Z" />
          <text y="26">N</text>
        </g>
      </svg>

      <figcaption className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-500">
        <span className="inline-flex items-center gap-2"><span className="inline-block h-3 w-3 rounded-full bg-[#0B1929]" /> 603 6th Court</span>
        <span className="inline-flex items-center gap-2"><span className="inline-block h-3 w-3 rounded-full bg-[#2E8B57]" /> Community court &amp; playground</span>
        <span className="inline-flex items-center gap-2"><span className="inline-block h-3 w-3 rounded-full bg-[#D14B4B]" /> Hospital</span>
        <span className="inline-flex items-center gap-2"><span className="inline-block h-3 w-3 rounded bg-[#F2DDA8]" /> 364 townhomes</span>
        <span className="w-full text-slate-400">Parcels and streets from Palm Beach County GIS. Amenity positions are approximate.</span>
      </figcaption>
    </figure>
  )
}
