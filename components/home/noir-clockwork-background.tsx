'use client'

import { useEffect, useRef } from 'react'

const CX = 250
const CY = 250
const DEG = Math.PI / 180

function pt(r: number, angleDeg: number): [string, string] {
  const rad = angleDeg * DEG
  return [(CX + r * Math.cos(rad)).toFixed(2), (CY + r * Math.sin(rad)).toFixed(2)]
}

/**
 * Involute-inspired machined gear tooth contour (deterministic rounding for
 * byte-for-byte SSR/client hydration parity).
 */
function buildGearPath(
  teeth: number,
  outerR: number,
  rootR: number,
  baseSpanRatio = 0.58,
  tipSpanRatio = 0.34,
): string {
  const pitch = 360 / teeth
  const halfBase = (pitch * baseSpanRatio) / 2
  const halfTip = (pitch * tipSpanRatio) / 2
  const midR = rootR + (outerR - rootR) * 0.62
  const parts: string[] = []

  for (let i = 0; i < teeth; i++) {
    const center = i * pitch - 90
    const rootStart = center - pitch / 2
    const flankStart = center - halfBase
    const tipStart = center - halfTip
    const tipEnd = center + halfTip
    const flankEnd = center + halfBase
    const rootEnd = center + pitch / 2

    const [x0, y0] = pt(rootR, rootStart)
    const [x1, y1] = pt(rootR, flankStart)
    const [x2, y2] = pt(midR, flankStart + (tipStart - flankStart) * 0.65)
    const [x3, y3] = pt(outerR, tipStart)
    const [x4, y4] = pt(outerR, tipEnd)
    const [x5, y5] = pt(midR, flankEnd - (flankEnd - tipEnd) * 0.65)
    const [x6, y6] = pt(rootR, flankEnd)
    const [x7, y7] = pt(rootR, rootEnd)

    if (i === 0) parts.push(`M${x0} ${y0}`)
    parts.push(`A${rootR} ${rootR} 0 0 1 ${x1} ${y1}`)
    parts.push(`L${x2} ${y2}`)
    parts.push(`L${x3} ${y3}`)
    parts.push(`A${outerR} ${outerR} 0 0 1 ${x4} ${y4}`)
    parts.push(`L${x5} ${y5}`)
    parts.push(`L${x6} ${y6}`)
    parts.push(`A${rootR} ${rootR} 0 0 1 ${x7} ${y7}`)
  }
  parts.push('Z')
  return parts.join('')
}

/** Asymmetric Swiss anchor / club-tooth escapement wheel profile. */
function buildEscapeWheelPath(teeth: number, outerR: number, rootR: number): string {
  const pitch = 360 / teeth
  const parts: string[] = []
  for (let i = 0; i < teeth; i++) {
    const a = i * pitch - 90
    const [rx0, ry0] = pt(rootR, a)
    const [mx, my] = pt(rootR + (outerR - rootR) * 0.56, a + pitch * 0.14)
    const [tx0, ty0] = pt(outerR, a + pitch * 0.42)
    const [tx1, ty1] = pt(outerR - 4, a + pitch * 0.54)
    const [bx, by] = pt(rootR + (outerR - rootR) * 0.36, a + pitch * 0.36)
    const [rx1, ry1] = pt(rootR, a + pitch * 0.58)
    const [rx2, ry2] = pt(rootR, a + pitch)

    if (i === 0) parts.push(`M${rx0} ${ry0}`)
    parts.push(`Q${mx} ${my} ${tx0} ${ty0}`)
    parts.push(`L${tx1} ${ty1}`)
    parts.push(`Q${bx} ${by} ${rx1} ${ry1}`)
    parts.push(`A${rootR} ${rootR} 0 0 1 ${rx2} ${ry2}`)
  }
  parts.push('Z')
  return parts.join('')
}

/** Fine-toothed asymmetric ratchet / mainspring wheel contour. */
function buildRatchetPath(teeth: number, outerR: number, rootR: number): string {
  const pitch = 360 / teeth
  const parts: string[] = []
  for (let i = 0; i < teeth; i++) {
    const a = i * pitch - 90
    const [x0, y0] = pt(rootR, a)
    const [x1, y1] = pt(outerR, a + pitch * 0.16)
    const [x2, y2] = pt(outerR, a + pitch * 0.28)
    const [x3, y3] = pt(rootR, a + pitch * 0.92)
    const [x4, y4] = pt(rootR, a + pitch)

    if (i === 0) parts.push(`M${x0} ${y0}`)
    parts.push(`L${x1} ${y1}`)
    parts.push(`L${x2} ${y2}`)
    parts.push(`L${x3} ${y3}`)
    parts.push(`A${rootR} ${rootR} 0 0 1 ${x4} ${y4}`)
  }
  parts.push('Z')
  return parts.join('')
}

/** Compound SVG path for skeletonized sector cutouts (evenodd fill-rule). */
function buildSpokeCutouts(
  spokes: number,
  innerR: number,
  outerR: number,
  spokeAngularWidthDeg = 12,
): string {
  const sector = 360 / spokes
  const halfSpoke = spokeAngularWidthDeg / 2
  const parts: string[] = []

  for (let i = 0; i < spokes; i++) {
    const aStart = i * sector - 90 + halfSpoke
    const aEnd = (i + 1) * sector - 90 - halfSpoke
    const innerPad = spokeAngularWidthDeg * (outerR / innerR - 1) * 0.34
    const aInStart = aStart + innerPad
    const aInEnd = aEnd - innerPad
    if (aInEnd <= aInStart + 2) continue

    const largeArc = aEnd - aStart > 180 ? 1 : 0
    const [ox0, oy0] = pt(outerR, aStart)
    const [ox1, oy1] = pt(outerR, aEnd)
    const [ix1, iy1] = pt(innerR, aInEnd)
    const [ix0, iy0] = pt(innerR, aInStart)

    parts.push(
      `M${ox0} ${oy0}A${outerR} ${outerR} 0 ${largeArc} 1 ${ox1} ${oy1}` +
        `L${ix1} ${iy1}A${innerR} ${innerR} 0 ${largeArc} 0 ${ix0} ${iy0}Z`,
    )
  }
  return parts.join('')
}

function buildTicks(
  count: number,
  outerR: number,
  minorInnerR: number,
  majorInnerR: number,
  majorEvery: number,
) {
  const ticks: Array<{ x1: string; y1: string; x2: string; y2: string; major: boolean }> = []
  for (let i = 0; i < count; i++) {
    const angle = (360 / count) * i - 90
    const major = i % majorEvery === 0
    const [x1, y1] = pt(major ? majorInnerR : minorInnerR, angle)
    const [x2, y2] = pt(outerR, angle)
    ticks.push({ x1, y1, x2, y2, major })
  }
  return ticks
}

function buildScrewPositions(count: number, r: number, offsetDeg = 0) {
  const screws: Array<{ x: string; y: string; angle: number }> = []
  for (let i = 0; i < count; i++) {
    const angle = (360 / count) * i - 90 + offsetDeg
    const [x, y] = pt(r, angle)
    screws.push({ x, y, angle })
  }
  return screws
}

type Gear3DProps = {
  id: string
  variant: 'obsidian-gold' | 'antique-gold' | 'charcoal-brass'
  kind?: 'standard' | 'ratchet' | 'escape'
  teeth: number
  spokes: number
  outerR?: number
  rootR?: number
  rimInnerR?: number
  hubR?: number
  centerHoleR?: number
  spokeWidthDeg?: number
  withScrews?: boolean
}

/**
 * Multi-layered 3D-style SVG watch gear assembly:
 * - Offset dark cast shadow for stacked physical depth (zero expensive blur filter)
 * - Brushed antique-gold beveled tooth ring (#C5A059 / #D4AF37 / #F4E0A4)
 * - Recessed matte-obsidian / charcoal inner spokes with chamfered brass edges
 * - Slotted watchmaker rim screws and radial-lit 3D cap-jewel arbor hub
 */
function GearSvg3D({
  id,
  variant,
  kind = 'standard',
  teeth,
  spokes,
  outerR = 238,
  rootR = 208,
  rimInnerR = 172,
  hubR = 72,
  centerHoleR = 22,
  spokeWidthDeg = 14,
  withScrews = true,
}: Gear3DProps) {
  const outerPath =
    kind === 'ratchet'
      ? buildRatchetPath(teeth, outerR, rootR)
      : kind === 'escape'
        ? buildEscapeWheelPath(teeth, outerR, rootR)
        : buildGearPath(teeth, outerR, rootR)

  const cutoutPath = buildSpokeCutouts(spokes, hubR + 8, rimInnerR, spokeWidthDeg)
  const toothRingPath = `${outerPath}M${CX + rootR - 4} ${CY}A${rootR - 4} ${rootR - 4} 0 1 0 ${CX - (rootR - 4)} ${CY}A${rootR - 4} ${rootR - 4} 0 1 0 ${CX + rootR - 4} ${CY}Z`
  const innerWheelPath = `M${CX + rootR - 2} ${CY}A${rootR - 2} ${rootR - 2} 0 1 0 ${CX - (rootR - 2)} ${CY}A${rootR - 2} ${rootR - 2} 0 1 0 ${CX + rootR - 2} ${CY}Z${cutoutPath}`

  const isGoldBody = variant === 'antique-gold'
  const isCharcoal = variant === 'charcoal-brass'
  const teethGrad = `${id}-tg`
  const bodyGrad = `${id}-bg`
  const rimGrad = `${id}-rg`
  const hubGrad = `${id}-hg`
  const screwGrad = `${id}-sg`

  const ticks = buildTicks(spokes * 10, rimInnerR + 14, rimInnerR + 8, rimInnerR + 3, 5)
  const screwR = (rimInnerR + rootR - 2) / 2
  const screws = withScrews ? buildScrewPositions(spokes, screwR, 180 / spokes) : []

  return (
    <svg viewBox="0 0 500 500" className="h-full w-full overflow-visible" fill="none" aria-hidden="true">
      <defs>
        {/* Brushed antique-gold machined teeth */}
        <linearGradient id={teethGrad} x1="8%" y1="6%" x2="92%" y2="94%">
          <stop offset="0%" stopColor="#6B4F1C" />
          <stop offset="18%" stopColor="#C5A059" />
          <stop offset="34%" stopColor="#F1DC9E" />
          <stop offset="52%" stopColor="#B88E38" />
          <stop offset="72%" stopColor="#4F3912" />
          <stop offset="88%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#6B4E1A" />
        </linearGradient>

        {/* Wheel spoke plate material */}
        {isGoldBody ? (
          <linearGradient id={bodyGrad} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5D4417" />
            <stop offset="28%" stopColor="#C5A059" />
            <stop offset="48%" stopColor="#EDD594" />
            <stop offset="74%" stopColor="#8E6C2A" />
            <stop offset="100%" stopColor="#3F2D0D" />
          </linearGradient>
        ) : isCharcoal ? (
          <linearGradient id={bodyGrad} x1="10%" y1="5%" x2="90%" y2="95%">
            <stop offset="0%" stopColor="#2F2C27" />
            <stop offset="34%" stopColor="#191815" />
            <stop offset="68%" stopColor="#24221E" />
            <stop offset="100%" stopColor="#0D0C0B" />
          </linearGradient>
        ) : (
          <linearGradient id={bodyGrad} x1="12%" y1="8%" x2="88%" y2="92%">
            <stop offset="0%" stopColor="#26231F" />
            <stop offset="30%" stopColor="#12110F" />
            <stop offset="62%" stopColor="#1C1A16" />
            <stop offset="100%" stopColor="#080807" />
          </linearGradient>
        )}

        {/* Specular chamfer rim light */}
        <linearGradient id={rimGrad} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5E4AF" stopOpacity="0.95" />
          <stop offset="36%" stopColor="#D4AF37" stopOpacity="0.72" />
          <stop offset="68%" stopColor="#8E6C2B" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#C5A059" stopOpacity="0.8" />
        </linearGradient>

        {/* Radial metallic hub sheen */}
        <radialGradient id={hubGrad} cx="35%" cy="30%" r="72%">
          <stop offset="0%" stopColor={isGoldBody ? '#F6E4AC' : '#3C372F'} />
          <stop offset="40%" stopColor={isGoldBody ? '#C5A059' : '#1E1C18'} />
          <stop offset="82%" stopColor={isGoldBody ? '#6E501C' : '#0E0D0C'} />
          <stop offset="100%" stopColor="#070706" />
        </radialGradient>

        {/* Watchmaker screw sheen */}
        <radialGradient id={screwGrad} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#F6E5AF" />
          <stop offset="55%" stopColor="#C5A059" />
          <stop offset="100%" stopColor="#5C4214" />
        </radialGradient>
      </defs>

      {/* Offset cast drop shadow for stacked 3D depth */}
      <path
        d={`${outerPath}${cutoutPath}`}
        transform="translate(6 10)"
        fill="rgba(0, 0, 0, 0.78)"
        fillRule="evenodd"
      />

      {/* Matte inner spoke plate & rim */}
      <path
        d={innerWheelPath}
        fill={`url(#${bodyGrad})`}
        fillRule="evenodd"
        stroke={`url(#${rimGrad})`}
        strokeWidth={isGoldBody ? '1.25' : '1.45'}
      />

      {/* Raised brushed antique-gold machined tooth crown */}
      <path
        d={toothRingPath}
        fill={`url(#${teethGrad})`}
        fillRule="evenodd"
        stroke="#F3DFA0"
        strokeOpacity="0.42"
        strokeWidth="0.7"
      />

      {/* Recessed bevel grooves & specular rim highlight */}
      <circle cx={CX} cy={CY} r={rootR - 3} stroke="#070706" strokeWidth="3.2" strokeOpacity="0.78" />
      <circle cx={CX} cy={CY} r={rootR - 5} stroke={`url(#${rimGrad})`} strokeWidth="1" strokeOpacity="0.75" />
      <circle cx={CX} cy={CY} r={rimInnerR + 16} stroke="#C5A059" strokeWidth="0.65" strokeOpacity="0.42" />
      <circle cx={CX} cy={CY} r={rimInnerR} stroke={`url(#${rimGrad})`} strokeWidth="1.6" strokeOpacity="0.78" />
      <circle cx={CX} cy={CY} r={rimInnerR - 2.5} stroke="#060605" strokeWidth="2.2" strokeOpacity="0.7" />

      {/* Crisp dial graduation ticks along inner bevel */}
      <g stroke={isGoldBody ? '#2B1F0A' : '#D4AF37'} strokeOpacity={isGoldBody ? 0.52 : 0.45}>
        {ticks.map((t, i) => (
          <line
            key={i}
            x1={t.x1}
            y1={t.y1}
            x2={t.x2}
            y2={t.y2}
            strokeWidth={t.major ? '1.1' : '0.6'}
          />
        ))}
      </g>

      {/* Slotted brushed-brass watchmaker rim screws */}
      {withScrews &&
        screws.map((s, i) => (
          <g key={i} transform={`translate(${s.x} ${s.y}) rotate(${(s.angle + 34).toFixed(1)})`}>
            <circle r="7.4" fill="#060605" stroke="#000" strokeWidth="0.6" />
            <circle r="6.2" fill={`url(#${screwGrad})`} stroke="#F6E6B4" strokeWidth="0.45" strokeOpacity="0.6" />
            <line x1="-4.6" y1="-0.4" x2="4.6" y2="-0.4" stroke="#241908" strokeWidth="1.7" />
            <line x1="-4.2" y1="0.8" x2="4.2" y2="0.8" stroke="#F8E8B7" strokeWidth="0.5" strokeOpacity="0.55" />
          </g>
        ))}

      {/* 3D layered center arbor hub & cap jewel bearing */}
      <circle cx={CX + 3} cy={CY + 4} r={hubR + 2} fill="rgba(0,0,0,0.62)" />
      <circle cx={CX} cy={CY} r={hubR} fill={`url(#${hubGrad})`} stroke={`url(#${rimGrad})`} strokeWidth="2.2" />
      <circle cx={CX} cy={CY} r={hubR - 10} stroke="#D4AF37" strokeWidth="0.95" strokeOpacity="0.65" />
      <circle cx={CX} cy={CY} r={hubR - 19} stroke="#070706" strokeWidth="3.5" strokeOpacity="0.72" />
      <circle cx={CX} cy={CY} r={hubR - 20} stroke="#C5A059" strokeWidth="0.75" strokeOpacity="0.55" strokeDasharray="3 5" />

      {/* Center gold collet & arbor shaft */}
      <circle cx={CX} cy={CY} r={centerHoleR + 13} fill={`url(#${teethGrad})`} stroke="#070706" strokeWidth="1.6" />
      <circle cx={CX} cy={CY} r={centerHoleR + 5} fill="#0B0B0A" stroke="#F2DD9E" strokeWidth="0.85" strokeOpacity="0.75" />
      <circle cx={CX} cy={CY} r={centerHoleR - 2} fill="#050504" stroke="#C5A059" strokeWidth="0.65" strokeOpacity="0.45" />
      <line x1={CX - centerHoleR + 3} y1={CY} x2={CX + centerHoleR - 3} y2={CY} stroke="#D4AF37" strokeWidth="0.6" strokeOpacity="0.42" />
      <line x1={CX} y1={CY - centerHoleR + 3} x2={CX} y2={CY + centerHoleR - 3} stroke="#D4AF37" strokeWidth="0.6" strokeOpacity="0.42" />
    </svg>
  )
}

/** Crisp brushed-gold concentric escapement bezel ring framing the Studio opening. */
function DialRingSvg({
  id,
  ticksCount = 96,
  majorEvery = 8,
  dashed = true,
  withCrosshair = false,
}: {
  id: string
  ticksCount?: number
  majorEvery?: number
  dashed?: boolean
  withCrosshair?: boolean
}) {
  const ticks = buildTicks(ticksCount, 240, 232, 222, majorEvery)
  const gradId = `${id}-ring`

  return (
    <svg viewBox="0 0 500 500" className="h-full w-full overflow-visible" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F4E2A9" stopOpacity="0.78" />
          <stop offset="48%" stopColor="#C5A059" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#7C5E22" stopOpacity="0.66" />
        </linearGradient>
      </defs>
      <circle cx={CX} cy={CY} r={243} stroke={`url(#${gradId})`} strokeWidth="1.15" />
      <circle cx={CX} cy={CY} r={239} stroke="#060605" strokeWidth="1.4" strokeOpacity="0.8" />
      <circle cx={CX} cy={CY} r={218} stroke={`url(#${gradId})`} strokeWidth="0.85" strokeOpacity="0.65" />
      {dashed && (
        <circle
          cx={CX}
          cy={CY}
          r={204}
          stroke="#D4AF37"
          strokeWidth="0.7"
          strokeOpacity="0.42"
          strokeDasharray="2 8"
        />
      )}
      <g stroke="#D4AF37" strokeOpacity="0.62">
        {ticks.map((t, i) => (
          <line
            key={i}
            x1={t.x1}
            y1={t.y1}
            x2={t.x2}
            y2={t.y2}
            strokeWidth={t.major ? '1.15' : '0.5'}
          />
        ))}
      </g>
      {withCrosshair && (
        <g stroke="#C5A059" strokeWidth="0.65" strokeOpacity="0.38">
          <line x1={CX} y1={10} x2={CX} y2={48} />
          <line x1={CX} y1={452} x2={CX} y2={490} />
          <line x1={10} y1={CY} x2={48} y2={CY} />
          <line x1={452} y1={CY} x2={490} y2={CY} />
        </g>
      )}
    </svg>
  )
}

/**
 * Sweeping architectural bridge plates & dual-rail antique-gold arcs linking
 * the corner gear clusters around the dark central circular opening.
 */
function StudioBridgesSvg() {
  return (
    <svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 h-full w-full"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sb-gold-arc" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#6E521C" stopOpacity="0.85" />
          <stop offset="25%" stopColor="#D4AF37" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#F5E5B0" stopOpacity="0.55" />
          <stop offset="75%" stopColor="#C5A059" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#6E521C" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="sb-plate" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#26231F" stopOpacity="0.92" />
          <stop offset="50%" stopColor="#12110F" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#1E1B16" stopOpacity="0.94" />
        </linearGradient>
      </defs>

      {/* Outer sweeping top framing arc */}
      <path d="M -60 220 C 260 20, 1180 20, 1500 220" stroke="url(#sb-plate)" strokeWidth="26" />
      <path d="M -60 208 C 260 8, 1180 8, 1500 208" stroke="url(#sb-gold-arc)" strokeWidth="1.4" />
      <path d="M -60 232 C 260 32, 1180 32, 1500 232" stroke="url(#sb-gold-arc)" strokeWidth="1.1" strokeOpacity="0.72" />

      {/* Outer sweeping bottom framing arc flowing down into Selected Work */}
      <path d="M -60 680 C 260 880, 1180 880, 1500 680" stroke="url(#sb-plate)" strokeWidth="26" />
      <path d="M -60 668 C 260 868, 1180 868, 1500 668" stroke="url(#sb-gold-arc)" strokeWidth="1.1" strokeOpacity="0.72" />
      <path d="M -60 692 C 260 892, 1180 892, 1500 692" stroke="url(#sb-gold-arc)" strokeWidth="1.4" />

      {/* Sculpted curved side-bridge struts hugging the circular sanctuary opening */}
      <path d="M 380 110 A 470 470 0 0 0 380 790" stroke="url(#sb-gold-arc)" strokeWidth="1.2" strokeOpacity="0.34" />
      <path d="M 1060 110 A 470 470 0 0 1 1060 790" stroke="url(#sb-gold-arc)" strokeWidth="1.2" strokeOpacity="0.34" />

      {/* Diagonal watchmaker bridge arms anchoring upper-left & upper-right clusters */}
      <path d="M 0 185 Q 240 245 360 105" stroke="url(#sb-plate)" strokeWidth="18" />
      <path d="M 0 185 Q 240 245 360 105" stroke="url(#sb-gold-arc)" strokeWidth="1.1" strokeOpacity="0.65" />
      <path d="M 1440 185 Q 1200 245 1080 105" stroke="url(#sb-plate)" strokeWidth="18" />
      <path d="M 1440 185 Q 1200 245 1080 105" stroke="url(#sb-gold-arc)" strokeWidth="1.1" strokeOpacity="0.65" />

      {/* Lower corner bridge arms */}
      <path d="M 0 715 Q 240 655 360 795" stroke="url(#sb-plate)" strokeWidth="18" />
      <path d="M 0 715 Q 240 655 360 795" stroke="url(#sb-gold-arc)" strokeWidth="1.1" strokeOpacity="0.65" />
      <path d="M 1440 715 Q 1200 655 1080 795" stroke="url(#sb-plate)" strokeWidth="18" />
      <path d="M 1440 715 Q 1200 655 1080 795" stroke="url(#sb-gold-arc)" strokeWidth="1.1" strokeOpacity="0.65" />

      {/* Polished bridge mounting screws */}
      {[
        [248, 180],
        [1192, 180],
        [248, 720],
        [1192, 720],
        [360, 108],
        [1080, 108],
        [360, 792],
        [1080, 792],
      ].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <circle r="7.5" fill="#070706" stroke="#C5A059" strokeWidth="0.9" strokeOpacity="0.7" />
          <circle r="4.8" fill="#D4AF37" fillOpacity="0.82" />
          <line x1="-3.4" y1="-1" x2="3.4" y2="1" stroke="#241908" strokeWidth="1.2" />
        </g>
      ))}
    </svg>
  )
}

/** Long sweeping metallic rails continuing uninterrupted behind Selected Work. */
function FlankRailsSvg() {
  return (
    <svg
      viewBox="0 0 1440 1600"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 h-full w-full"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="fr-gold" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#D4AF37" stopOpacity="0" />
          <stop offset="12%" stopColor="#D4AF37" stopOpacity="0.48" />
          <stop offset="50%" stopColor="#C5A059" stopOpacity="0.32" />
          <stop offset="88%" stopColor="#D4AF37" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="fr-plate" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#181613" stopOpacity="0" />
          <stop offset="12%" stopColor="#181613" stopOpacity="0.62" />
          <stop offset="88%" stopColor="#181613" stopOpacity="0.62" />
          <stop offset="100%" stopColor="#181613" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Left continuous curved spine rail */}
      <path d="M 110 0 Q 20 400 130 800 T 105 1600" stroke="url(#fr-plate)" strokeWidth="18" />
      <path d="M 102 0 Q 12 400 122 800 T 97 1600" stroke="url(#fr-gold)" strokeWidth="1" />
      <path d="M 118 0 Q 28 400 138 800 T 113 1600" stroke="url(#fr-gold)" strokeWidth="0.8" />
      {/* Right continuous curved spine rail */}
      <path d="M 1330 0 Q 1420 400 1310 800 T 1335 1600" stroke="url(#fr-plate)" strokeWidth="18" />
      <path d="M 1322 0 Q 1412 400 1302 800 T 1327 1600" stroke="url(#fr-gold)" strokeWidth="0.8" />
      <path d="M 1338 0 Q 1428 400 1318 800 T 1343 1600" stroke="url(#fr-gold)" strokeWidth="1" />
    </svg>
  )
}

type GearPlacement = {
  id: string
  className: string
  style: React.CSSProperties
  duration: string
  direction: 'cw' | 'ccw'
  gear: Omit<Gear3DProps, 'id'>
}

function RenderedGear({ item }: { item: GearPlacement }) {
  return (
    <div
      className={`${item.direction === 'cw' ? 'clockwork-cw' : 'clockwork-ccw'} pointer-events-none absolute ${item.className}`}
      style={{ ...item.style, animationDuration: item.duration, aspectRatio: '1 / 1' }}
    >
      <GearSvg3D id={item.id} {...item.gear} />
    </div>
  )
}

/**
 * Dense 3D matte-black and brushed antique-gold interlocking frame locked
 * mathematically around the centered "The Studio" circular opening.
 * Every gear rotates continuously in infinite linear counter-motion (10s–29s).
 */
const STUDIO_GEARS: GearPlacement[] = [
  // ── Top-Left Interlocking Cluster (4 gears) ──
  {
    id: 'st-ul-outer',
    className: 'opacity-[0.82]',
    style: { top: '-18%', left: '-12%', width: 'clamp(280px, 34vw, 520px)' },
    duration: '28s',
    direction: 'cw',
    gear: { variant: 'obsidian-gold', teeth: 56, spokes: 6, spokeWidthDeg: 13 },
  },
  {
    id: 'st-ul-gold',
    className: 'opacity-[0.78]',
    style: { top: '6%', left: '7%', width: 'clamp(170px, 20vw, 310px)' },
    duration: '16s',
    direction: 'ccw',
    gear: { variant: 'antique-gold', teeth: 40, spokes: 5, spokeWidthDeg: 15 },
  },
  {
    id: 'st-ul-mid',
    className: 'opacity-[0.86]',
    style: { top: '23%', left: '-7.5%', width: 'clamp(145px, 16.5vw, 255px)' },
    duration: '13s',
    direction: 'cw',
    gear: { variant: 'charcoal-brass', teeth: 30, spokes: 5, spokeWidthDeg: 16 },
  },
  {
    id: 'st-ul-pinion',
    className: 'opacity-[0.9]',
    style: { top: '19%', left: '9.5%', width: 'clamp(72px, 8vw, 126px)' },
    duration: '10s',
    direction: 'ccw',
    gear: { variant: 'antique-gold', teeth: 16, spokes: 4, outerR: 234, rootR: 192, rimInnerR: 156, hubR: 60, spokeWidthDeg: 18, withScrews: false },
  },

  // ── Top-Right Interlocking Cluster (4 gears) ──
  {
    id: 'st-ur-outer',
    className: 'opacity-[0.82]',
    style: { top: '-18%', right: '-12%', width: 'clamp(280px, 34vw, 520px)' },
    duration: '26s',
    direction: 'ccw',
    gear: { variant: 'obsidian-gold', teeth: 58, spokes: 8, spokeWidthDeg: 10 },
  },
  {
    id: 'st-ur-gold',
    className: 'opacity-[0.78]',
    style: { top: '7%', right: '7%', width: 'clamp(170px, 20vw, 310px)' },
    duration: '15s',
    direction: 'cw',
    gear: { variant: 'antique-gold', teeth: 42, spokes: 5, spokeWidthDeg: 14 },
  },
  {
    id: 'st-ur-escape',
    className: 'opacity-[0.88]',
    style: { top: '23%', right: '-7%', width: 'clamp(140px, 16vw, 245px)' },
    duration: '12s',
    direction: 'ccw',
    gear: { variant: 'charcoal-brass', kind: 'escape', teeth: 18, spokes: 3, outerR: 236, rootR: 166, rimInnerR: 146, hubR: 56, spokeWidthDeg: 14, withScrews: false },
  },
  {
    id: 'st-ur-pinion',
    className: 'opacity-[0.9]',
    style: { top: '19%', right: '9.5%', width: 'clamp(70px, 7.8vw, 122px)' },
    duration: '10s',
    direction: 'cw',
    gear: { variant: 'antique-gold', teeth: 14, spokes: 4, outerR: 234, rootR: 188, rimInnerR: 152, hubR: 58, spokeWidthDeg: 19, withScrews: false },
  },

  // ── Bottom-Left Interlocking Cluster (3 gears) ──
  {
    id: 'st-bl-outer',
    className: 'opacity-[0.84]',
    style: { bottom: '-14%', left: '-10%', width: 'clamp(250px, 31vw, 470px)' },
    duration: '24s',
    direction: 'ccw',
    gear: { variant: 'charcoal-brass', teeth: 48, spokes: 6, spokeWidthDeg: 13 },
  },
  {
    id: 'st-bl-gold',
    className: 'opacity-[0.8]',
    style: { bottom: '10%', left: '9%', width: 'clamp(135px, 15vw, 235px)' },
    duration: '14s',
    direction: 'cw',
    gear: { variant: 'antique-gold', kind: 'ratchet', teeth: 32, spokes: 5, outerR: 236, rootR: 204, rimInnerR: 170, spokeWidthDeg: 15 },
  },
  {
    id: 'st-bl-pinion',
    className: 'opacity-[0.9]',
    style: { bottom: '28%', left: '1%', width: 'clamp(80px, 9vw, 138px)' },
    duration: '11s',
    direction: 'ccw',
    gear: { variant: 'obsidian-gold', teeth: 16, spokes: 4, outerR: 232, rootR: 192, rimInnerR: 154, hubR: 58, spokeWidthDeg: 18, withScrews: false },
  },

  // ── Bottom-Right Interlocking Cluster (3 gears) ──
  {
    id: 'st-br-outer',
    className: 'opacity-[0.84]',
    style: { bottom: '-14%', right: '-10%', width: 'clamp(250px, 31vw, 470px)' },
    duration: '25s',
    direction: 'cw',
    gear: { variant: 'antique-gold', teeth: 50, spokes: 6, spokeWidthDeg: 13 },
  },
  {
    id: 'st-br-obs',
    className: 'opacity-[0.86]',
    style: { bottom: '10%', right: '9%', width: 'clamp(135px, 15vw, 235px)' },
    duration: '15s',
    direction: 'ccw',
    gear: { variant: 'obsidian-gold', teeth: 34, spokes: 5, spokeWidthDeg: 14 },
  },
  {
    id: 'st-br-pinion',
    className: 'opacity-[0.9]',
    style: { bottom: '28%', right: '1%', width: 'clamp(80px, 9vw, 138px)' },
    duration: '11s',
    direction: 'cw',
    gear: { variant: 'antique-gold', teeth: 16, spokes: 4, outerR: 232, rootR: 192, rimInnerR: 154, hubR: 58, spokeWidthDeg: 18, withScrews: false },
  },
]

export function StudioClockworkFrame() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 select-none overflow-visible"
    >
      {/* Sweeping metallic top/bottom/corner bridges */}
      <StudioBridgesSvg />

      {/* Dense interlocking 3D corner gear clusters (continuous 10s–28s counter-motion) */}
      {STUDIO_GEARS.map((item) => (
        <RenderedGear key={item.id} item={item} />
      ))}

      {/* Concentric antique-gold hairline dial rings framing the circular center opening */}
      <div
        className="clockwork-cw absolute left-1/2 top-1/2 opacity-[0.42]"
        style={{
          width: 'clamp(360px, 56vw, 760px)',
          aspectRatio: '1 / 1',
          marginLeft: 'calc(clamp(360px, 56vw, 760px) / -2)',
          marginTop: 'calc(clamp(360px, 56vw, 760px) / -2)',
          animationDuration: '29s',
        }}
      >
        <DialRingSvg id="st-dial-outer" ticksCount={96} majorEvery={8} withCrosshair />
      </div>

      <div
        className="clockwork-ccw absolute left-1/2 top-1/2 opacity-[0.28]"
        style={{
          width: 'clamp(300px, 47vw, 640px)',
          aspectRatio: '1 / 1',
          marginLeft: 'calc(clamp(300px, 47vw, 640px) / -2)',
          marginTop: 'calc(clamp(300px, 47vw, 640px) / -2)',
          animationDuration: '22s',
        }}
      >
        <DialRingSvg id="st-dial-inner" ticksCount={60} majorEvery={5} dashed />
      </div>

      {/* Sculpted matte-black circular aperture with subtle warm golden ambient core */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: [
            'radial-gradient(ellipse 36% 40% at 50% 50%, rgba(212, 175, 55, 0.13) 0%, rgba(197, 160, 89, 0.05) 38%, rgba(8, 8, 8, 0) 74%)',
            'radial-gradient(ellipse 46% 52% at 50% 50%, rgba(8, 8, 8, 0.86) 0%, rgba(8, 8, 8, 0.72) 52%, rgba(8, 8, 8, 0.22) 78%, rgba(8, 8, 8, 0) 100%)',
          ].join(', '),
        }}
      />
    </div>
  )
}

/**
 * Continuation of the exact same dense 3D matte-black and brushed antique-gold
 * clockwork frame running seamlessly behind the Selected Work section.
 */
const SELECTED_WORK_GEARS: GearPlacement[] = [
  // ── Upper Transition Flank Clusters (interlocking below Studio) ──
  {
    id: 'sw-ul-main',
    className: 'opacity-[0.76]',
    style: { top: '4%', left: '-12%', width: 'clamp(260px, 32vw, 490px)' },
    duration: '27s',
    direction: 'cw',
    gear: { variant: 'obsidian-gold', teeth: 52, spokes: 6, spokeWidthDeg: 13 },
  },
  {
    id: 'sw-ul-gold',
    className: 'opacity-[0.72]',
    style: { top: '13%', left: '5%', width: 'clamp(135px, 15vw, 230px)' },
    duration: '16s',
    direction: 'ccw',
    gear: { variant: 'antique-gold', teeth: 36, spokes: 5, spokeWidthDeg: 15 },
  },
  {
    id: 'sw-ur-main',
    className: 'opacity-[0.76]',
    style: { top: '5%', right: '-12%', width: 'clamp(260px, 32vw, 490px)' },
    duration: '25s',
    direction: 'ccw',
    gear: { variant: 'charcoal-brass', teeth: 50, spokes: 6, spokeWidthDeg: 13 },
  },
  {
    id: 'sw-ur-escape',
    className: 'opacity-[0.78]',
    style: { top: '14%', right: '5%', width: 'clamp(125px, 14vw, 215px)' },
    duration: '13s',
    direction: 'cw',
    gear: { variant: 'antique-gold', kind: 'escape', teeth: 20, spokes: 4, outerR: 236, rootR: 168, rimInnerR: 148, hubR: 56, spokeWidthDeg: 14, withScrews: false },
  },

  // ── Mid Flank Clusters (between Project 01 & Project 02) ──
  {
    id: 'sw-ml-main',
    className: 'opacity-[0.78]',
    style: { top: '36%', left: '-13%', width: 'clamp(270px, 34vw, 520px)' },
    duration: '26s',
    direction: 'ccw',
    gear: { variant: 'antique-gold', teeth: 48, spokes: 6, spokeWidthDeg: 12 },
  },
  {
    id: 'sw-ml-obs',
    className: 'opacity-[0.82]',
    style: { top: '46%', left: '5.5%', width: 'clamp(140px, 16vw, 245px)' },
    duration: '15s',
    direction: 'cw',
    gear: { variant: 'obsidian-gold', teeth: 32, spokes: 5, spokeWidthDeg: 14 },
  },
  {
    id: 'sw-ml-pinion',
    className: 'opacity-[0.88]',
    style: { top: '42%', left: '1.5%', width: 'clamp(78px, 8.5vw, 132px)' },
    duration: '10s',
    direction: 'ccw',
    gear: { variant: 'antique-gold', teeth: 16, spokes: 4, outerR: 232, rootR: 192, rimInnerR: 154, hubR: 58, spokeWidthDeg: 18, withScrews: false },
  },
  {
    id: 'sw-mr-main',
    className: 'opacity-[0.78]',
    style: { top: '38%', right: '-13%', width: 'clamp(280px, 34vw, 520px)' },
    duration: '28s',
    direction: 'cw',
    gear: { variant: 'obsidian-gold', teeth: 54, spokes: 8, spokeWidthDeg: 10 },
  },
  {
    id: 'sw-mr-ratchet',
    className: 'opacity-[0.78]',
    style: { top: '48%', right: '5%', width: 'clamp(135px, 15vw, 230px)' },
    duration: '14s',
    direction: 'ccw',
    gear: { variant: 'antique-gold', kind: 'ratchet', teeth: 30, spokes: 5, outerR: 236, rootR: 204, rimInnerR: 170, spokeWidthDeg: 14 },
  },
  {
    id: 'sw-mr-pinion',
    className: 'opacity-[0.86]',
    style: { top: '44%', right: '1.5%', width: 'clamp(76px, 8.5vw, 128px)' },
    duration: '11s',
    direction: 'cw',
    gear: { variant: 'charcoal-brass', teeth: 16, spokes: 4, outerR: 232, rootR: 192, rimInnerR: 154, hubR: 58, spokeWidthDeg: 18, withScrews: false },
  },

  // ── Lower Flank & Bottom Corner Anchors ──
  {
    id: 'sw-bl-main',
    className: 'opacity-[0.82]',
    style: { bottom: '-5%', left: '-11%', width: 'clamp(260px, 32vw, 490px)' },
    duration: '23s',
    direction: 'cw',
    gear: { variant: 'charcoal-brass', teeth: 46, spokes: 6, spokeWidthDeg: 13 },
  },
  {
    id: 'sw-bl-gold',
    className: 'opacity-[0.78]',
    style: { bottom: '8%', left: '7%', width: 'clamp(135px, 15vw, 230px)' },
    duration: '13s',
    direction: 'ccw',
    gear: { variant: 'antique-gold', teeth: 28, spokes: 5, spokeWidthDeg: 15 },
  },
  {
    id: 'sw-br-main',
    className: 'opacity-[0.82]',
    style: { bottom: '-5%', right: '-11%', width: 'clamp(260px, 32vw, 490px)' },
    duration: '22s',
    direction: 'ccw',
    gear: { variant: 'antique-gold', teeth: 44, spokes: 6, spokeWidthDeg: 13 },
  },
  {
    id: 'sw-br-obs',
    className: 'opacity-[0.84]',
    style: { bottom: '8%', right: '7%', width: 'clamp(135px, 15vw, 225px)' },
    duration: '12s',
    direction: 'cw',
    gear: { variant: 'obsidian-gold', teeth: 26, spokes: 5, spokeWidthDeg: 15 },
  },
]

export function SelectedWorkClockworkFrame() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 select-none overflow-hidden"
    >
      {/* Continuous curved metallic flank rails connecting Studio down to the bottom corners */}
      <FlankRailsSvg />

      {/* Subtle repeating hairline dial rings framing project flanks */}
      <div
        className="clockwork-ccw absolute left-[-8%] top-[24%] opacity-[0.26]"
        style={{ width: 'clamp(240px, 32vw, 490px)', aspectRatio: '1 / 1', animationDuration: '28s' }}
      >
        <DialRingSvg id="sw-dial-ml" ticksCount={72} majorEvery={6} withCrosshair />
      </div>
      <div
        className="clockwork-cw absolute right-[-8%] top-[62%] opacity-[0.28]"
        style={{ width: 'clamp(250px, 33vw, 500px)', aspectRatio: '1 / 1', animationDuration: '27s' }}
      >
        <DialRingSvg id="sw-dial-mr" ticksCount={72} majorEvery={6} withCrosshair />
      </div>

      {/* Dense rotating flank & corner gear clusters */}
      {SELECTED_WORK_GEARS.map((item) => (
        <RenderedGear key={item.id} item={item} />
      ))}

      {/* Dark translucent center vignette so all Selected Work details stay effortlessly readable */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(8,8,8,0.18) 0%, rgba(8,8,8,0.68) 20%, rgba(8,8,8,0.8) 50%, rgba(8,8,8,0.68) 80%, rgba(8,8,8,0.18) 100%)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 46% 36% at 50% 48%, rgba(212, 175, 55, 0.06) 0%, transparent 72%)',
        }}
      />
    </div>
  )
}

type Mote = {
  x: number
  y: number
  r: number
  alpha: number
  speedY: number
  swayAmp: number
  swaySpeed: number
  phase: number
  twinkleSpeed: number
  color: string
  glow: boolean
}

const MOTE_COLORS = ['244, 224, 164', '212, 175, 55', '197, 160, 89']

function BrassDustCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let width = 0
    let height = 0
    let dpr = 1
    let motes: Mote[] = []
    let rafId = 0
    let lastTs = 0
    let elapsed = 0
    let isVisible = true
    let isPageVisible = !document.hidden

    const createMotes = (w: number, h: number): Mote[] => {
      const count = w < 640 ? 40 : w < 1024 ? 64 : 92
      return Array.from({ length: count }, (_, i) => {
        const r = 0.65 + Math.random() * 1.9
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          r,
          alpha: 0.16 + Math.random() * 0.34,
          speedY: 4 + Math.random() * 8.5,
          swayAmp: 8 + Math.random() * 18,
          swaySpeed: 0.22 + Math.random() * 0.32,
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.45 + Math.random() * 0.85,
          color: MOTE_COLORS[i % MOTE_COLORS.length],
          glow: r > 1.2,
        }
      })
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      width = rect.width
      height = rect.height
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (!motes.length) {
        motes = createMotes(width, height)
      } else {
        for (const m of motes) {
          if (m.x > width) m.x = Math.random() * width
          if (m.y > height) m.y = Math.random() * height
        }
      }
      drawFrame(0)
    }

    const drawFrame = (dt: number) => {
      elapsed += dt
      ctx.clearRect(0, 0, width, height)

      for (const m of motes) {
        if (dt > 0) {
          m.y -= m.speedY * dt
          if (m.y < -12) {
            m.y = height + 12
            m.x = Math.random() * width
          }
        }
        const swayX = m.x + Math.sin(elapsed * m.swaySpeed + m.phase) * m.swayAmp
        const twinkle = 0.56 + 0.44 * Math.sin(elapsed * m.twinkleSpeed + m.phase * 1.6)
        const edgeFadeY = Math.min(1, m.y / 110, (height - m.y) / 110)
        const alpha = Math.max(0, m.alpha * twinkle * edgeFadeY)

        if (alpha <= 0.008) continue

        if (m.glow) {
          const grd = ctx.createRadialGradient(swayX, m.y, 0, swayX, m.y, m.r * 4.5)
          grd.addColorStop(0, `rgba(${m.color}, ${alpha.toFixed(3)})`)
          grd.addColorStop(0.35, `rgba(${m.color}, ${(alpha * 0.36).toFixed(3)})`)
          grd.addColorStop(1, `rgba(${m.color}, 0)`)
          ctx.fillStyle = grd
          ctx.beginPath()
          ctx.arc(swayX, m.y, m.r * 4.5, 0, Math.PI * 2)
          ctx.fill()
        } else {
          ctx.fillStyle = `rgba(${m.color}, ${alpha.toFixed(3)})`
          ctx.beginPath()
          ctx.arc(swayX, m.y, m.r, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }

    const tick = (ts: number) => {
      if (!isVisible || !isPageVisible || motionQuery.matches) {
        rafId = 0
        return
      }
      const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016
      lastTs = ts
      drawFrame(dt)
      rafId = window.requestAnimationFrame(tick)
    }

    const syncLoop = () => {
      if (isVisible && isPageVisible && !motionQuery.matches) {
        if (!rafId) {
          lastTs = 0
          rafId = window.requestAnimationFrame(tick)
        }
      } else if (rafId) {
        window.cancelAnimationFrame(rafId)
        rafId = 0
      }
    }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true
        syncLoop()
      },
      { rootMargin: '120px 0px' },
    )
    io.observe(canvas)

    const onVisibility = () => {
      isPageVisible = !document.hidden
      syncLoop()
    }
    const onMotionChange = () => {
      if (motionQuery.matches) drawFrame(0)
      syncLoop()
    }

    document.addEventListener('visibilitychange', onVisibility)
    motionQuery.addEventListener('change', onMotionChange)

    resize()
    syncLoop()

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      motionQuery.removeEventListener('change', onMotionChange)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  )
}

/**
 * Shared continuous obsidian base, floating golden brass dust motes, deep edge
 * vignette, and seamless Hero (#11110f) top fade spanning BOTH StudioIntro and SelectedWork.
 */
export function NoirClockworkBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] select-none overflow-hidden"
      style={{ contain: 'layout style paint' }}
    >
      {/* Continuous golden brass dust motes drifting across the entire dark center & edges */}
      <BrassDustCanvas />

      {/* Smooth seamless top fade matching Hero's solid obsidian (#11110f) */}
      <div
        className="absolute inset-x-0 top-0 h-28 md:h-40"
        style={{
          background:
            'linear-gradient(to bottom, #11110f 0%, rgba(17, 17, 15, 0.82) 26%, rgba(10, 10, 9, 0.34) 64%, rgba(8, 8, 8, 0) 100%)',
        }}
      />

      {/* Gentle bottom fade grounding lower corner clockwork before Capabilities */}
      <div
        className="absolute inset-x-0 bottom-0 h-28 md:h-40"
        style={{
          background:
            'linear-gradient(to top, #080808 0%, rgba(8, 8, 8, 0.58) 46%, rgba(8, 8, 8, 0) 100%)',
        }}
      />
    </div>
  )
}
