import map from '@/lib/mirasolMap.generated.json'

// A small drawing of one street from the same county and OpenStreetMap shapes as
// the main map. Used where we hold no verified photograph of the street. Server
// rendered, so it costs no script.

const K = Math.cos((26.853 * Math.PI) / 180)
const PAD = 0.0009

export default function MapDetail({ id, label }: { id: string; label: string }) {
  const village = map.villages.find((v) => v.id === id)
  if (!village) return null
  const pts = village.lots.flat()
  let w = Math.min(...pts.map((p) => p[0])) - PAD
  let e = Math.max(...pts.map((p) => p[0])) + PAD
  let s = Math.min(...pts.map((p) => p[1])) - PAD
  let n = Math.max(...pts.map((p) => p[1])) + PAD
  // Hold every drawing to 3:2.
  const width = (e - w) * K
  const height = n - s
  if (width / height < 1.5) {
    const grow = (height * 1.5 - width) / K / 2
    w -= grow
    e += grow
  } else {
    const grow = (width / 1.5 - height) / 2
    s -= grow
    n += grow
  }
  const scale = 600 / ((e - w) * K)
  const x = (lng: number) => ((lng - w) * K * scale).toFixed(1)
  const y = (lat: number) => ((n - lat) * scale).toFixed(1)
  const touches = (line: number[][]) => line.some((p) => p[0] > w && p[0] < e && p[1] > s && p[1] < n)
  const path = (lines: number[][][], close: boolean) =>
    lines
      .filter(touches)
      .map((l) => l.map((p, i) => `${i ? 'L' : 'M'}${x(p[0])} ${y(p[1])}`).join('') + (close ? 'Z' : ''))
      .join('')
  const holes = map.holes.filter((h) => touches(h.line))

  return (
    <svg viewBox="0 0 600 400" className="block h-auto w-full rounded-xl border border-slate-200 bg-[#f6f7f4]" role="img" aria-label={label}>
      <path d={path(map.preserve, true)} fill="#c9dcc0" />
      <path d={path(map.water, true)} fill="#a9cbe3" />
      <path d={path(map.roads, false)} fill="none" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d={path(village.lots, true)} fill="#e7cf8f" fillOpacity="0.85" stroke="#8a6e33" strokeWidth="1" />
      {holes.map((h) => {
        const end = h.line[h.line.length - 1]
        const color = h.course === 'Sunrise' ? '#c2410c' : '#6d28d9'
        return (
          <g key={`${h.course}-${h.n}`}>
            <path d={path([h.line], false)} fill="none" stroke={color} strokeWidth="2.5" strokeDasharray="7 5" />
            {end[0] > w && end[0] < e && end[1] > s && end[1] < n && (
              <>
                <circle cx={x(end[0])} cy={y(end[1])} r="12" fill="#fff" stroke={color} strokeWidth="2" />
                <text x={x(end[0])} y={Number(y(end[1])) + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill={color}>{h.n}</text>
              </>
            )}
          </g>
        )
      })}
      <g fontSize="15" fontWeight="700" fill="#0f2233">
        <text x="580" y="24" textAnchor="middle">N</text>
        <path d="M580 30 l7 18 h-14 z" />
      </g>
    </svg>
  )
}
