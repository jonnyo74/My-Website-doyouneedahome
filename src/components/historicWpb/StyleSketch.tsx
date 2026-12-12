import type { StyleKey } from '@/lib/historicWpb/content'

// Schematic line drawings of each house form, drawn for this page. They show
// the shape that identifies a style, not any real house.

const G = 92 // ground line

const shapes: Record<StyleKey, React.ReactNode> = {
  mediterranean: (
    <>
      <path d="M22 50 L80 34 L138 50" />
      <path d="M28 50 H132 V92 H28 Z" />
      <path d="M44 92 V72 a8 8 0 0 1 16 0 V92" />
      <path d="M70 92 V72 a8 8 0 0 1 16 0 V92" />
      <path d="M96 92 V72 a8 8 0 0 1 16 0 V92" />
      <rect x="44" y="56" width="10" height="9" /><rect x="104" y="56" width="10" height="9" />
      <path d="M100 66 H118" />
    </>
  ),
  mission: (
    <>
      <path d="M30 92 V48 H52 Q58 40 66 40 Q72 30 80 30 Q88 30 94 40 Q102 40 108 48 H130 V92" />
      <path d="M72 92 V70 a8 8 0 0 1 16 0 V92" />
      <rect x="42" y="60" width="14" height="14" /><rect x="104" y="60" width="14" height="14" />
      <path d="M34 48 H126" strokeDasharray="3 3" />
    </>
  ),
  bungalow: (
    <>
      <path d="M14 60 L80 30 L146 60" />
      <path d="M26 60 V92 M134 60 V92" />
      <path d="M26 66 H134" />
      <path d="M40 92 L42 70 H50 L52 92 M108 92 L110 70 H118 L120 92" />
      <rect x="66" y="70" width="12" height="22" /><rect x="86" y="72" width="16" height="10" />
      <path d="M70 46 L80 40 L90 46" />
    </>
  ),
  frame: (
    <>
      <path d="M36 52 L80 26 L124 52" />
      <path d="M40 52 H120 V84 H40 Z" />
      <path d="M40 60 H120" />
      <path d="M44 84 V92 M60 84 V92 M80 84 V92 M100 84 V92 M116 84 V92" />
      <rect x="74" y="64" width="12" height="20" /><rect x="50" y="64" width="12" height="12" /><rect x="98" y="64" width="12" height="12" />
      <path d="M44 72 H40 M124 72 H120" />
    </>
  ),
  masonry: (
    <>
      <path d="M38 44 H122 V92 H38 Z" />
      <path d="M34 44 H126" />
      <rect x="74" y="68" width="12" height="24" /><rect x="50" y="60" width="14" height="12" /><rect x="96" y="60" width="14" height="12" />
    </>
  ),
  foursquare: (
    <>
      <path d="M36 34 L80 16 L124 34 Z" />
      <path d="M42 34 H118 V92 H42 Z" />
      <path d="M70 26 h20 v8 h-20 z" />
      <path d="M36 68 H124 M42 68 V92 M118 68 V92" />
      <rect x="52" y="42" width="12" height="16" /><rect x="96" y="42" width="12" height="16" /><rect x="74" y="74" width="12" height="18" />
    </>
  ),
  monterey: (
    <>
      <path d="M30 36 L80 22 L130 36" />
      <path d="M36 36 H124 V92 H36 Z" />
      <path d="M30 58 H130 M30 58 V64 H130 V58" />
      <path d="M40 64 V58 M56 64 V58 M72 64 V58 M88 64 V58 M104 64 V58 M120 64 V58" />
      <rect x="50" y="40" width="10" height="14" /><rect x="76" y="40" width="10" height="14" /><rect x="100" y="40" width="10" height="14" />
      <rect x="74" y="72" width="12" height="20" />
    </>
  ),
  colonial: (
    <>
      <path d="M32 46 L80 24 L128 46" />
      <path d="M36 46 H124 V92 H36 Z" />
      <path d="M128 46 V30 H136 V92" />
      <rect x="74" y="70" width="12" height="22" /><path d="M70 70 L80 62 L90 70" />
      <rect x="48" y="54" width="10" height="14" /><rect x="102" y="54" width="10" height="14" /><rect x="48" y="74" width="10" height="12" /><rect x="102" y="74" width="10" height="12" />
    </>
  ),
  moderne: (
    <>
      <path d="M36 92 V44 H108 Q124 44 124 60 V92" />
      <path d="M32 44 H112" />
      <path d="M108 60 H124 M108 68 H124 M108 76 H124" />
      <rect x="46" y="56" width="26" height="10" /><rect x="80" y="70" width="12" height="22" />
      <path d="M46 61 H72" />
    </>
  ),
  minimal: (
    <>
      <path d="M38 58 L80 40 L122 58" />
      <path d="M42 58 H118 V92 H42 Z" />
      <path d="M86 58 L100 50 L114 58" />
      <rect x="62" y="70" width="12" height="22" /><rect x="88" y="66" width="18" height="12" />
    </>
  ),
  ranch: (
    <>
      <path d="M10 64 L40 52 H120 L150 64" />
      <path d="M16 64 H144 V92 H16 Z" />
      <rect x="26" y="72" width="34" height="20" /><rect x="76" y="72" width="12" height="20" /><rect x="100" y="72" width="30" height="10" />
    </>
  ),
  shotgun: (
    <>
      <path d="M58 46 L80 30 L102 46" />
      <path d="M62 46 H98 V84 H62 Z" />
      <path d="M58 54 H102 M62 54 V84 M98 54 V84" />
      <path d="M62 84 V92 M80 84 V92 M98 84 V92" />
      <rect x="66" y="60" width="10" height="24" /><rect x="84" y="62" width="10" height="12" />
    </>
  ),
}

export default function StyleSketch({ style, title }: { style: StyleKey; title: string }) {
  return (
    <svg viewBox="0 0 160 100" role="img" aria-label={`Schematic drawing of a ${title} house form`} className="h-auto w-full text-slate-800">
      <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
        {shapes[style]}
        <path d={`M6 ${G} H154`} strokeWidth="1" />
      </g>
    </svg>
  )
}
