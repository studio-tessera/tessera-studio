'use client'

import { type ReactNode } from 'react'

const DEG = Math.PI / 180

function p(r: number, deg: number): [number, number] {
  const rad = deg * DEG
  return [r * Math.cos(rad), r * Math.sin(rad)]
}

function fmt(n: number): string {
  return n.toFixed(2)
}

/**
 * Generates an involute-inspired gear tooth contour centered strictly at (0, 0).
 * Using a shared tooth module `m` guarantees accurate tooth-to-tooth meshing
 * when center distances equal `m * (z1 + z2) / 2`.
 */
function buildGearContour(teeth: number, moduleSize: number, phaseDeg = 0): string {
  const pitchR = (moduleSize * teeth) / 2
  const outerR = pitchR + moduleSize * 0.92
  const rootR = pitchR - moduleSize * 1.12
  const midR = rootR + (outerR - rootR) * 0.58
  const pitchDeg = 360 / teeth
  const halfBase = pitchDeg * 0.29
  const halfTip = pitchDeg * 0.16
  const parts: string[] = []

  for (let i = 0; i < teeth; i++) {
    const c = i * pitchDeg - 90 + phaseDeg
    const [x0, y0] = p(rootR, c - pitchDeg / 2)
    const [x1, y1] = p(rootR, c - halfBase)
    const [x2, y2] = p(midR, c - halfBase * 0.72)
    const [x3, y3] = p(outerR, c - halfTip)
    const [x4, y4] = p(outerR, c + halfTip)
    const [x5, y5] = p(midR, c + halfBase * 0.72)
    const [x6, y6] = p(rootR, c + halfBase)
    const [x7, y7] = p(rootR, c + pitchDeg / 2)

    if (i === 0) parts.push(`M${fmt(x0)} ${fmt(y0)}`)
    parts.push(`A${fmt(rootR)} ${fmt(rootR)} 0 0 1 ${fmt(x1)} ${fmt(y1)}`)
    parts.push(`L${fmt(x2)} ${fmt(y2)}`)
    parts.push(`L${fmt(x3)} ${fmt(y3)}`)
    parts.push(`A${fmt(outerR)} ${fmt(outerR)} 0 0 1 ${fmt(x4)} ${fmt(y4)}`)
    parts.push(`L${fmt(x5)} ${fmt(y5)}`)
    parts.push(`L${fmt(x6)} ${fmt(y6)}`)
    parts.push(`A${fmt(rootR)} ${fmt(rootR)} 0 0 1 ${fmt(x7)} ${fmt(y7)}`)
  }
  parts.push('Z')
  return parts.join('')
}

/** Compound evenodd path for tapered Swiss watchmaker spoke cutouts centered at (0,0). */
function buildSpokeCutouts(
  spokes: number,
  innerR: number,
  outerR: number,
  spokeWidthPx: number,
): string {
  if (outerR - innerR < 10) return ''
  const sector = 360 / spokes
  const parts: string[] = []
  const outerHalfDeg = Math.asin(Math.min(0.45, spokeWidthPx / (2 * outerR))) / DEG
  const innerHalfDeg = Math.asin(Math.min(0.65, (spokeWidthPx * 1.12) / (2 * innerR))) / DEG

  for (let i = 0; i < spokes; i++) {
    const mid = i * sector - 90
    const aO0 = mid + outerHalfDeg
    const aO1 = mid + sector - outerHalfDeg
    const aI0 = mid + innerHalfDeg
    const aI1 = mid + sector - innerHalfDeg
    if (aI1 <= aI0 + 4 || aO1 <= aO0 + 4) continue
    const largeArc = aO1 - aO0 > 180 ? 1 : 0
    const [ox0, oy0] = p(outerR, aO0)
    const [ox1, oy1] = p(outerR, aO1)
    const [ix1, iy1] = p(innerR, aI1)
    const [ix0, iy0] = p(innerR, aI0)
    parts.push(
      `M${fmt(ox0)} ${fmt(oy0)}A${fmt(outerR)} ${fmt(outerR)} 0 ${largeArc} 1 ${fmt(ox1)} ${fmt(oy1)}` +
        `L${fmt(ix1)} ${fmt(iy1)}A${fmt(innerR)} ${fmt(innerR)} 0 ${largeArc} 0 ${fmt(ix0)} ${fmt(iy0)}Z`,
    )
  }
  return parts.join('')
}

type GearFinish = 'gold' | 'bronze' | 'obsidian-gold' | 'dark-steel'

type GearNode = {
  id: string
  cx: number
  cy: number
  teeth: number
  moduleSize: number
  spokes: number
  finish: GearFinish
  dir: 'cw' | 'ccw'
  dur: number
  phaseDeg?: number
  withScrews?: boolean
  layer: 'deep' | 'main' | 'front'
}

/**
 * Computes exact meshing placement & synchronized angular period for a child
 * gear driven directly by a parent gear at `angleDeg`.
 * Guarantees exact center distance `m * (zA + zB) / 2`, opposite direction,
 * and tooth-ratio speed (`T_B = T_A * zB / zA`).
 */
function meshFrom(
  parent: GearNode,
  id: string,
  teeth: number,
  angleDeg: number,
  spokes: number,
  finish: GearFinish,
  layer: GearNode['layer'] = 'main',
  withScrews = true,
): GearNode {
  const m = parent.moduleSize
  const dist = (m * (parent.teeth + teeth)) / 2
  const [dx, dy] = p(dist, angleDeg)
  const dir: 'cw' | 'ccw' = parent.dir === 'cw' ? 'ccw' : 'cw'
  const dur = Number(((parent.dur * teeth) / parent.teeth).toFixed(2))
  // Align tooth valley cleanly with parent tooth peak at mesh angle
  const phaseDeg = 180 / teeth
  return {
    id,
    cx: Number((parent.cx + dx).toFixed(1)),
    cy: Number((parent.cy + dy).toFixed(1)),
    teeth,
    moduleSize: m,
    spokes,
    finish,
    dir,
    dur,
    phaseDeg,
    withScrews,
    layer,
  }
}

// ── Build mathematically meshed mechanical trains inside 1440×900 viewBox ──
const GEARS: GearNode[] = (() => {
  const list: GearNode[] = []

  // LEFT UPPER TRAIN (Anchored at L1 hero black-and-gold wheel)
  const L1: GearNode = {
    id: 'L1',
    cx: 274,
    cy: 222,
    teeth: 42,
    moduleSize: 5.8,
    spokes: 5,
    finish: 'obsidian-gold',
    dir: 'cw',
    dur: 34,
    layer: 'main',
    withScrews: true,
  }
  const L2 = meshFrom(L1, 'L2', 24, 148, 4, 'bronze', 'main', false)
  const L3 = meshFrom(L2, 'L3', 32, 92, 5, 'gold', 'deep', true)
  const L8 = meshFrom(L1, 'L8', 28, -56, 5, 'bronze', 'deep', true)
  const L7 = meshFrom(L1, 'L7', 30, 198, 5, 'dark-steel', 'deep', false)
  const L9 = meshFrom(L1, 'L9', 18, 28, 4, 'gold', 'front', false)

  // LEFT LOWER TRAIN (Anchored at L4 huge antique-gold wheel extending off bottom-left)
  const L4: GearNode = {
    id: 'L4',
    cx: 224,
    cy: 758,
    teeth: 52,
    moduleSize: 6.2,
    spokes: 6,
    finish: 'gold',
    dir: 'ccw',
    dur: 42,
    layer: 'main',
    withScrews: true,
  }
  const L5 = meshFrom(L4, 'L5', 22, -40, 4, 'obsidian-gold', 'main', false)
  const L6 = meshFrom(L5, 'L6', 32, 54, 5, 'bronze', 'deep', true)
  const L10 = meshFrom(L4, 'L10', 26, -158, 5, 'dark-steel', 'deep', false)
  const L11 = meshFrom(L6, 'L11', 26, 4, 5, 'dark-steel', 'deep', false)

  // RIGHT UPPER TRAIN (Anchored at R1 huge right-edge antique-gold wheel)
  const R1: GearNode = {
    id: 'R1',
    cx: 1244,
    cy: 314,
    teeth: 46,
    moduleSize: 5.8,
    spokes: 6,
    finish: 'gold',
    dir: 'ccw',
    dur: 38,
    layer: 'main',
    withScrews: true,
  }
  const R2 = meshFrom(R1, 'R2', 36, 178, 5, 'gold', 'main', true)
  const R3 = meshFrom(R2, 'R3', 24, 126, 5, 'bronze', 'front', false)
  const R4 = meshFrom(R2, 'R4', 28, -124, 5, 'gold', 'main', true)
  const R5 = meshFrom(R4, 'R5', 18, 178, 4, 'bronze', 'deep', false)
  const R11 = meshFrom(R1, 'R11', 36, -64, 6, 'obsidian-gold', 'deep', true)

  // RIGHT LOWER TRAIN (Anchored at R6 huge lower-right antique-gold wheel)
  const R6: GearNode = {
    id: 'R6',
    cx: 1102,
    cy: 768,
    teeth: 48,
    moduleSize: 6.0,
    spokes: 5,
    finish: 'gold',
    dir: 'cw',
    dur: 40,
    layer: 'main',
    withScrews: true,
  }
  const R7 = meshFrom(R6, 'R7', 26, -138, 5, 'bronze', 'deep', true)
  const R8 = meshFrom(R6, 'R8', 30, -34, 5, 'obsidian-gold', 'main', true)
  const R9 = meshFrom(R6, 'R9', 20, -96, 4, 'gold', 'front', false)

  // Additional recessed background perimeter fill gears (zero bare voids along edges!)
  const extra: GearNode[] = [
    { id: 'D1', cx: 64, cy: 368, teeth: 28, moduleSize: 5.8, spokes: 5, finish: 'dark-steel', dir: 'ccw', dur: 32, layer: 'deep' },
    { id: 'D2', cx: 516, cy: 38, teeth: 30, moduleSize: 5.6, spokes: 5, finish: 'bronze', dir: 'cw', dur: 30, layer: 'deep' },
    { id: 'D3', cx: 928, cy: 20, teeth: 34, moduleSize: 5.6, spokes: 6, finish: 'obsidian-gold', dir: 'ccw', dur: 34, layer: 'deep' },
    { id: 'D4', cx: 1384, cy: 616, teeth: 34, moduleSize: 5.8, spokes: 5, finish: 'dark-steel', dir: 'cw', dur: 36, layer: 'deep' },
    { id: 'D5', cx: 40, cy: 76, teeth: 32, moduleSize: 5.6, spokes: 5, finish: 'bronze', dir: 'cw', dur: 34, layer: 'deep' },
    { id: 'D6', cx: 1386, cy: 830, teeth: 36, moduleSize: 5.6, spokes: 6, finish: 'obsidian-gold', dir: 'ccw', dur: 38, layer: 'deep' },
    { id: 'D7', cx: 642, cy: 868, teeth: 28, moduleSize: 5.6, spokes: 5, finish: 'dark-steel', dir: 'ccw', dur: 29, layer: 'deep' },
  ]

  list.push(L1, L2, L3, L8, L7, L9, L4, L5, L6, L10, L11, R1, R2, R3, R4, R5, R11, R6, R7, R8, R9, ...extra)
  return list
})()

const GEAR_MAP = Object.fromEntries(GEARS.map((g) => [g.id, g])) as Record<string, GearNode>

function MechGear({ node }: { node: GearNode }) {
  const pitchR = (node.moduleSize * node.teeth) / 2
  const rootR = pitchR - node.moduleSize * 1.12
  const rimInnerR = Math.max(20, rootR * 0.78)
  const hubR = Math.max(15, rootR * 0.34)
  const holeR = Math.max(6, hubR * 0.34)
  const spokePx = Math.max(9, rootR * 0.145)

  const contour = buildGearContour(node.teeth, node.moduleSize, node.phaseDeg ?? 0)
  const cutouts = buildSpokeCutouts(node.spokes, hubR + 3, rimInnerR, spokePx)

  const toothGrad =
    node.finish === 'dark-steel'
      ? 'url(#mg-steel-teeth)'
      : node.finish === 'bronze'
        ? 'url(#mg-bronze-teeth)'
        : 'url(#mg-gold-teeth)'
  const bodyGrad =
    node.finish === 'gold'
      ? 'url(#mg-gold-body)'
      : node.finish === 'bronze'
        ? 'url(#mg-bronze-body)'
        : 'url(#mg-obsidian-body)'
  const rimStroke = node.finish === 'dark-steel' ? 'url(#mg-steel-rim)' : 'url(#mg-gold-rim)'
  const layerOpacity = node.layer === 'deep' ? 0.56 : node.layer === 'front' ? 0.98 : 0.94

  const screwR = (rimInnerR + rootR) / 2
  const screws = node.withScrews
    ? Array.from({ length: node.spokes }, (_, i) => {
        const a = (360 / node.spokes) * i - 90 + 180 / node.spokes
        const [sx, sy] = p(screwR, a)
        return { sx, sy, a }
      })
    : []

  return (
    <g transform={`translate(${node.cx} ${node.cy})`} opacity={layerOpacity}>
      {/* Static drop shadow beneath rotating gear */}
      <path d={`${contour}${cutouts}`} transform="translate(5 8)" fill="rgba(0,0,0,0.68)" fillRule="evenodd" />

      {/* Independently rotating gear assembly strictly centered at (0,0) */}
      <g
        className={node.dir === 'cw' ? 'mech-gear-cw' : 'mech-gear-ccw'}
        style={{ animationDuration: `${node.dur}s` }}
      >
        {/* Inner wheel plate & chamfered spokes */}
        <path
          d={`M${fmt(rootR)} 0A${fmt(rootR)} ${fmt(rootR)} 0 1 0 ${fmt(-rootR)} 0A${fmt(rootR)} ${fmt(rootR)} 0 1 0 ${fmt(rootR)} 0Z${cutouts}`}
          fill={bodyGrad}
          fillRule="evenodd"
          stroke={rimStroke}
          strokeWidth="1.2"
        />

        {/* Raised machined tooth ring */}
        <path
          d={`${contour}M${fmt(rootR - 2)} 0A${fmt(rootR - 2)} ${fmt(rootR - 2)} 0 1 0 ${fmt(-(rootR - 2))} 0A${fmt(rootR - 2)} ${fmt(rootR - 2)} 0 1 0 ${fmt(rootR - 2)} 0Z`}
          fill={toothGrad}
          fillRule="evenodd"
          stroke="#F6E5AF"
          strokeOpacity="0.28"
          strokeWidth="0.6"
        />

        {/* Concentric recessed grooves & bevel specular lines */}
        <circle r={rootR - 2} fill="none" stroke="#080807" strokeWidth="2.4" strokeOpacity="0.72" />
        <circle r={rootR - 4} fill="none" stroke={rimStroke} strokeWidth="0.85" strokeOpacity="0.7" />
        <circle r={rimInnerR + 2} fill="none" stroke={rimStroke} strokeWidth="1.15" strokeOpacity="0.72" />
        <circle r={rimInnerR} fill="none" stroke="#060605" strokeWidth="1.8" strokeOpacity="0.72" />

        {/* Subtle rim screws */}
        {screws.map((s, i) => (
          <g key={i} transform={`translate(${fmt(s.sx)} ${fmt(s.sy)}) rotate(${fmt(s.a + 28)})`}>
            <circle r="4.6" fill="#080807" />
            <circle r="3.8" fill="url(#mg-screw)" />
            <line x1="-2.7" y1="0" x2="2.7" y2="0" stroke="#221807" strokeWidth="1.15" />
          </g>
        ))}

        {/* Layered central hub & cap bearing */}
        <circle r={hubR} fill="url(#mg-obsidian-hub)" stroke={rimStroke} strokeWidth="1.6" />
        <circle r={hubR * 0.72} fill="none" stroke="#C5A059" strokeWidth="0.7" strokeOpacity="0.55" strokeDasharray="2.5 4" />
        <circle r={holeR + 5.5} fill={toothGrad} stroke="#070706" strokeWidth="1.1" />
        <circle r={holeR} fill="#090908" stroke="#EED794" strokeWidth="0.65" strokeOpacity="0.65" />
      </g>
    </g>
  )
}

/** Static machined slotted antique-brass axle bolt drawn atop bridges & hubs. */
function BridgeBolt({ x, y, r = 11 }: { x: number; y: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx="2" cy="3" r={r + 1.5} fill="rgba(0,0,0,0.72)" />
      <circle r={r + 5.5} fill="url(#mg-obsidian-hub)" stroke="url(#mg-gold-rim)" strokeWidth="1.1" />
      <circle r={r} fill="url(#mg-screw)" stroke="#F6E5AF" strokeWidth="0.6" strokeOpacity="0.55" />
      <line x1={-r * 0.72} y1={-r * 0.28} x2={r * 0.72} y2={r * 0.28} stroke="#231908" strokeWidth={r * 0.26} strokeLinecap="round" />
      <line x1={-r * 0.68} y1={-r * 0.16} x2={r * 0.68} y2={r * 0.4} stroke="#FAF0C8" strokeWidth="0.7" strokeOpacity="0.55" />
    </g>
  )
}

/** Concentric independently rotating bezel rings framing the central chamber. */
function CentralChamberRings() {
  const ticks = Array.from({ length: 120 }, (_, i) => {
    const a = i * 3 - 90
    const major = i % 5 === 0
    const [x1, y1] = p(major ? 327 : 334, a)
    const [x2, y2] = p(342, a)
    return { x1, y1, x2, y2, major }
  })

  return (
    <g transform="translate(720 450)">
      {/* Deep dark circular chamber backdrop separating center from perimeter trains */}
      <circle r="392" fill="url(#mg-chamber-void)" />

      {/* Outer machined dark-steel housing flange */}
      <circle r="416" fill="none" stroke="rgba(0,0,0,0.82)" strokeWidth="42" />
      <circle r="408" fill="none" stroke="url(#mg-bridge-body)" strokeWidth="26" />
      <circle r="421" fill="none" stroke="url(#mg-gold-rim)" strokeWidth="1.2" strokeOpacity="0.62" />
      <circle r="395" fill="none" stroke="url(#mg-gold-rim)" strokeWidth="1.1" strokeOpacity="0.55" />

      {/* Rotating outer brass escapement tick ring (CW 72s) */}
      <g className="mech-gear-cw" style={{ animationDuration: '72s' }}>
        <circle r="343" fill="none" stroke="#C5A059" strokeWidth="0.9" strokeOpacity="0.46" />
        <circle r="325" fill="none" stroke="#D4AF37" strokeWidth="0.7" strokeOpacity="0.3" strokeDasharray="3 7" />
        <g stroke="#DFC173" strokeOpacity="0.48">
          {ticks.map((t, i) => (
            <line key={i} x1={fmt(t.x1)} y1={fmt(t.y1)} x2={fmt(t.x2)} y2={fmt(t.y2)} strokeWidth={t.major ? '1.15' : '0.55'} />
          ))}
        </g>
      </g>

      {/* Counter-rotating segmented inner bearing race (CCW 54s) */}
      <g className="mech-gear-ccw" style={{ animationDuration: '54s' }}>
        <circle r="304" fill="none" stroke="#B48D3C" strokeWidth="1.2" strokeOpacity="0.38" strokeDasharray="44 16" />
        <circle r="292" fill="none" stroke="#D4AF37" strokeWidth="0.6" strokeOpacity="0.28" />
        {[0, 60, 120, 180, 240, 300].map((a) => {
          const [x, y] = p(304, a)
          return <circle key={a} cx={fmt(x)} cy={fmt(y)} r="2.6" fill="#E6C97D" fillOpacity="0.62" />
        })}
      </g>
    </g>
  )
}

/**
 * Pure code-generated curved matte-obsidian structural bridges & connecting
 * rods locking gear hubs into one cohesive horological machine (mirroring
 * the reference image's exact sweeping arches and dark arm struts).
 */
function StructuralBridges() {
  const L1 = GEAR_MAP.L1
  const L2 = GEAR_MAP.L2
  const L4 = GEAR_MAP.L4
  const L5 = GEAR_MAP.L5
  const R1 = GEAR_MAP.R1
  const R2 = GEAR_MAP.R2
  const R4 = GEAR_MAP.R4
  const R6 = GEAR_MAP.R6
  const R7 = GEAR_MAP.R7

  // Main upper arch connecting L1 across the top chamber rim to R2/R1
  const upperArch = `M ${L1.cx} ${L1.cy} Q 430 62 720 62 Q 1000 62 ${R2.cx} ${R2.cy}`
  // Left sweeping structural arm connecting L1 down to L4 and off bottom-left
  const leftArm = `M -20 618 Q 104 712 ${L4.cx} ${L4.cy} Q 252 548 ${L1.cx} ${L1.cy}`
  // Right sweeping structural arm connecting R1/R2 down along right flank to R6
  const rightArm = `M 1460 156 Q 1344 260 ${R1.cx} ${R1.cy} Q 1338 564 ${R6.cx} ${R6.cy}`
  // Lower sweeping frame bar anchoring L4 to R6 along bottom chamber rim
  const lowerArch = `M ${L4.cx} ${L4.cy} Q 520 848 720 854 Q 930 848 ${R6.cx} ${R6.cy}`

  const bridges = [
    { d: upperArch, w: 30 },
    { d: leftArm, w: 28 },
    { d: rightArm, w: 28 },
    { d: lowerArch, w: 26 },
    { d: `M ${L1.cx} ${L1.cy} L ${L2.cx} ${L2.cy}`, w: 18 },
    { d: `M ${L4.cx} ${L4.cy} Q 340 622 ${L5.cx} ${L5.cy}`, w: 18 },
    { d: `M ${R2.cx} ${R2.cy} L ${R4.cx} ${R4.cy}`, w: 18 },
    { d: `M ${R6.cx} ${R6.cy} Q 1020 658 ${R7.cx} ${R7.cy}`, w: 18 },
  ]

  return (
    <g>
      {/* Offset cast shadows of all bridges falling over rotating gears below */}
      {bridges.map((b, i) => (
        <path
          key={`sh-${i}`}
          d={b.d}
          transform="translate(5 9)"
          fill="none"
          stroke="rgba(0,0,0,0.74)"
          strokeWidth={b.w + 4}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
      {/* Solid matte-obsidian chamfered bridge plates */}
      {bridges.map((b, i) => (
        <path
          key={`pl-${i}`}
          d={b.d}
          fill="none"
          stroke="url(#mg-bridge-body)"
          strokeWidth={b.w}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
      {/* Specular antique-gold top rim bevels */}
      {bridges.map((b, i) => (
        <path
          key={`hl-${i}`}
          d={b.d}
          fill="none"
          stroke="url(#mg-gold-rim)"
          strokeWidth="1.2"
          strokeOpacity="0.45"
          strokeLinecap="round"
        />
      ))}

      {/* Subtle coordinated oscillating escapement lever arms */}
      <g transform="translate(342 540)">
        <g className="studio-rocker-a">
          <path d="M 0 0 L 72 -44 L 84 -32 L 10 12 Z" fill="url(#mg-bridge-body)" stroke="url(#mg-gold-rim)" strokeWidth="1" />
          <path d="M 0 0 L -52 38" stroke="url(#mg-gold-rim)" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="76" cy="-38" r="4.5" fill="url(#mg-screw)" />
          <BridgeBolt x={0} y={0} r={6.5} />
        </g>
      </g>

      <g transform="translate(1108 552)">
        <g className="studio-rocker-b">
          <path d="M 0 0 L -74 -36 L -64 -50 L 10 -14 Z" fill="url(#mg-bridge-body)" stroke="url(#mg-gold-rim)" strokeWidth="1" />
          <path d="M 0 0 L 58 26" stroke="url(#mg-gold-rim)" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="-68" cy="-42" r="4.5" fill="url(#mg-screw)" />
          <BridgeBolt x={0} y={0} r={6.5} />
        </g>
      </g>

      {/* Slotted brushed-brass axle bolts anchored on every major hub */}
      <BridgeBolt x={L1.cx} y={L1.cy} r={14} />
      <BridgeBolt x={L2.cx} y={L2.cy} r={8.5} />
      <BridgeBolt x={L4.cx} y={L4.cy} r={15} />
      <BridgeBolt x={L5.cx} y={L5.cy} r={8.5} />
      <BridgeBolt x={R1.cx} y={R1.cy} r={13} />
      <BridgeBolt x={R2.cx} y={R2.cy} r={11.5} />
      <BridgeBolt x={R4.cx} y={R4.cy} r={9} />
      <BridgeBolt x={R6.cx} y={R6.cy} r={14} />
      <BridgeBolt x={R7.cx} y={R7.cy} r={9} />
      <BridgeBolt x={720} y={62} r={8} />
      <BridgeBolt x={720} y={854} r={8} />
    </g>
  )
}

/**
 * Full-bleed pure SVG/CSS mechanical clockwork system — zero raster images.
 * Every gear rotates continuously around its own mathematical axle with
 * opposite directions and exact tooth-ratio speeds for interlocking pairs.
 */
export function StudioMechanicalStage({ children }: { children: ReactNode }) {
  const deepGears = GEARS.filter((g) => g.layer === 'deep')
  const mainGears = GEARS.filter((g) => g.layer === 'main')
  const frontGears = GEARS.filter((g) => g.layer === 'front')

  return (
    <section className="relative z-[2] flex min-h-[92svh] items-center justify-center overflow-hidden bg-[#060605] text-porcelain md:min-h-[100svh]">
      {/* Pure code-generated interconnected mechanical architecture */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full select-none"
      >
        <defs>
          {/* Obsidian chamber depth & warm upper antique-gold ambient haze */}
          <radialGradient id="mg-chamber-void" cx="50%" cy="42%" r="60%">
            <stop offset="0%" stopColor="#1B160C" stopOpacity="0.96" />
            <stop offset="32%" stopColor="#0C0B09" stopOpacity="0.98" />
            <stop offset="72%" stopColor="#060605" stopOpacity="1" />
            <stop offset="100%" stopColor="#030302" stopOpacity="1" />
          </radialGradient>

          {/* Machined antique-gold tooth ring */}
          <linearGradient id="mg-gold-teeth" x1="8%" y1="6%" x2="92%" y2="94%">
            <stop offset="0%" stopColor="#5B4114" />
            <stop offset="22%" stopColor="#C5A059" />
            <stop offset="40%" stopColor="#F3DEA1" />
            <stop offset="58%" stopColor="#B68C34" />
            <stop offset="78%" stopColor="#503810" />
            <stop offset="100%" stopColor="#D4AF37" />
          </linearGradient>

          {/* Aged bronze tooth ring */}
          <linearGradient id="mg-bronze-teeth" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#463210" />
            <stop offset="32%" stopColor="#9E7932" />
            <stop offset="54%" stopColor="#C5A059" />
            <stop offset="82%" stopColor="#5C4216" />
            <stop offset="100%" stopColor="#3B290C" />
          </linearGradient>

          {/* Deep dark-steel tooth ring */}
          <linearGradient id="mg-steel-teeth" x1="12%" y1="8%" x2="88%" y2="92%">
            <stop offset="0%" stopColor="#38342E" />
            <stop offset="40%" stopColor="#201E1B" />
            <stop offset="74%" stopColor="#2B2823" />
            <stop offset="100%" stopColor="#12110F" />
          </linearGradient>

          {/* Wheel bodies */}
          <linearGradient id="mg-gold-body" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5B4214" />
            <stop offset="30%" stopColor="#BC9547" />
            <stop offset="50%" stopColor="#E6CB84" />
            <stop offset="76%" stopColor="#7C5E22" />
            <stop offset="100%" stopColor="#3B2A0C" />
          </linearGradient>

          <linearGradient id="mg-bronze-body" x1="10%" y1="5%" x2="90%" y2="95%">
            <stop offset="0%" stopColor="#4E3814" />
            <stop offset="38%" stopColor="#8E6C2D" />
            <stop offset="68%" stopColor="#694E1D" />
            <stop offset="100%" stopColor="#2D200A" />
          </linearGradient>

          <linearGradient id="mg-obsidian-body" x1="12%" y1="8%" x2="88%" y2="92%">
            <stop offset="0%" stopColor="#2B2823" />
            <stop offset="34%" stopColor="#141311" />
            <stop offset="68%" stopColor="#1F1D19" />
            <stop offset="100%" stopColor="#090908" />
          </linearGradient>

          {/* Structural bridge matte anodized charcoal */}
          <linearGradient id="mg-bridge-body" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2B2824" />
            <stop offset="40%" stopColor="#181715" />
            <stop offset="72%" stopColor="#23211D" />
            <stop offset="100%" stopColor="#0E0D0C" />
          </linearGradient>

          {/* Specular chamfer rim highlights */}
          <linearGradient id="mg-gold-rim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5E4AF" stopOpacity="0.92" />
            <stop offset="38%" stopColor="#C5A059" stopOpacity="0.68" />
            <stop offset="72%" stopColor="#7A5B21" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.78" />
          </linearGradient>

          <linearGradient id="mg-steel-rim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#736B5E" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#3B3730" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#5E574C" stopOpacity="0.55" />
          </linearGradient>

          {/* Hubs & slotted watchmaker screws */}
          <radialGradient id="mg-obsidian-hub" cx="35%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#3A352E" />
            <stop offset="45%" stopColor="#1A1815" />
            <stop offset="100%" stopColor="#080807" />
          </radialGradient>

          <radialGradient id="mg-screw" cx="35%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#F8E7B2" />
            <stop offset="54%" stopColor="#C5A059" />
            <stop offset="100%" stopColor="#5B4214" />
          </radialGradient>
        </defs>

        {/* Layer 1: Deep shadow perimeter gear trains */}
        {deepGears.map((g) => (
          <MechGear key={g.id} node={g} />
        ))}

        {/* Layer 2: Central machined bezel rings & counter-rotating escapement tracks */}
        <CentralChamberRings />

        {/* Layer 3: Primary interlocking golden & obsidian gear trains */}
        {mainGears.map((g) => (
          <MechGear key={g.id} node={g} />
        ))}

        {/* Layer 4: Foreground pinions */}
        {frontGears.map((g) => (
          <MechGear key={g.id} node={g} />
        ))}

        {/* Layer 5: Curved structural bridges, oscillating lever arms & brass bolts */}
        <StructuralBridges />
      </svg>

      {/* Soft warm upper ambient glow & subtle outer vignette (pure CSS) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: [
            'radial-gradient(ellipse 36% 32% at 50% 42%, rgba(212, 175, 55, 0.14) 0%, rgba(197, 160, 89, 0.04) 44%, transparent 74%)',
            'radial-gradient(ellipse 56% 62% at 50% 50%, rgba(6, 6, 5, 0.16) 0%, rgba(5, 5, 4, 0.42) 68%, rgba(4, 4, 3, 0.72) 100%)',
          ].join(', '),
        }}
      />

      {/* Gentle dimming on narrow portrait mobile so centered copy pops cleanly */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#060605]/36 md:hidden" />

      {/* Seamless top fade from the untouched Hero (#11110f) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-24 md:h-36"
        style={{
          background:
            'linear-gradient(to bottom, #11110f 0%, rgba(17, 17, 15, 0.78) 28%, rgba(9, 9, 8, 0.28) 68%, rgba(6, 6, 5, 0) 100%)',
        }}
      />

      {/* Seamless bottom fade transitioning into Selected Work (#080808) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-20 md:h-28"
        style={{
          background:
            'linear-gradient(to top, #080808 0%, rgba(8, 8, 8, 0.56) 46%, rgba(8, 8, 8, 0) 100%)',
        }}
      />

      {/* Foreground composition */}
      <div className="relative z-10 flex w-full flex-col items-center justify-center">{children}</div>
    </section>
  )
}

/**
 * Pure code-generated 3D faceted point-topped hexagonal golden star-crystal cage
 * mirroring the reference image's central architectural emblem — zero images.
 * Includes openwork chamfered pockets, 12 individually lit brushed-gold star
 * facets, an animated subtle metallic sheen sweep, and a calm brass gimbal ring.
 */
export function StudioGoldenCore() {
  const outerHex = Array.from({ length: 6 }, (_, i) => p(188, i * 60 - 90))
  const frameIn = Array.from({ length: 6 }, (_, i) => p(150, i * 60 - 90))
  const starTip = Array.from({ length: 6 }, (_, i) => p(162, i * 60 - 90))
  const starVal = Array.from({ length: 6 }, (_, i) => p(82, i * 60 - 60))
  const ptStr = (v: [number, number]) => `${fmt(v[0])},${fmt(v[1])}`

  // Facet metallic light gradients tuned to directional upper-left/top studio lighting
  const starFacetColors = [
    ['#FAF0CC', '#DFBF72', '#9A752E'], // 0 top-left-right bright
    ['#FBF1D4', '#E5C67B', '#A37E32'], // 1 top-right highlight
    ['#E8CA82', '#C09848', '#6F511A'], // 2 upper-right left
    ['#F5E2AC', '#D1AD5E', '#836122'], // 3 upper-right bright
    ['#CFA856', '#98722B', '#4B3611'], // 4 mid-right dark
    ['#BA9344', '#7C5B20', '#38260B'], // 5 lower-right shadow
    ['#9C7730', '#5E4315', '#271A07'], // 6 bottom-right deep
    ['#AC8539', '#6E501B', '#312109'], // 7 bottom-left mid
    ['#C9A252', '#8B6725', '#43300E'], // 8 lower-left warm
    ['#E5C67B', '#AE873A', '#5E4415'], // 9 mid-left left
    ['#F6E4B0', '#D4B062', '#8B6826'], // 10 upper-left bright
    ['#E2C175', '#B0893B', '#644817'], // 11 upper-left inner
  ]

  // Openwork cutout triangles between outer hexagonal cage and inner star arms
  const cageBars = Array.from({ length: 6 }, (_, i) => {
    const oA = outerHex[i]
    const oB = outerHex[(i + 1) % 6]
    const iA = frameIn[i]
    const iB = frameIn[(i + 1) % 6]
    const midO: [number, number] = [(oA[0] + oB[0]) / 2, (oA[1] + oB[1]) / 2]
    const midI: [number, number] = [(iA[0] + iB[0]) / 2, (iA[1] + iB[1]) / 2]
    return { oA, oB, iA, iB, midO, midI, i }
  })

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 select-none"
    >
      <div
        className="studio-core-float relative aspect-square w-[clamp(235px,52vw,295px)] sm:w-[clamp(275px,38vw,340px)] md:w-[clamp(310px,28vw,390px)]"
        style={{
          filter: 'drop-shadow(0 26px 54px rgba(0, 0, 0, 0.92)) drop-shadow(0 0 32px rgba(197, 160, 89, 0.16))',
        }}
      >
        <svg viewBox="-220 -220 440 440" className="h-full w-full overflow-visible" fill="none">
          <defs>
            {starFacetColors.map(([c0, c1, c2], i) => {
              const a = i * 30 - 90
              const [x2, y2] = p(140, a)
              return (
                <linearGradient
                  key={i}
                  id={`gc-f-${i}`}
                  gradientUnits="userSpaceOnUse"
                  x1="0"
                  y1="0"
                  x2={fmt(x2)}
                  y2={fmt(y2)}
                >
                  <stop offset="0%" stopColor={c0} />
                  <stop offset="52%" stopColor={c1} />
                  <stop offset="100%" stopColor={c2} />
                </linearGradient>
              )
            })}
            <linearGradient id="gc-cage-light" x1="-180" y1="-190" x2="180" y2="190" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F5E2AB" />
              <stop offset="32%" stopColor="#C5A059" />
              <stop offset="68%" stopColor="#7C5C22" />
              <stop offset="100%" stopColor="#3B2A0C" />
            </linearGradient>
            <linearGradient id="gc-cage-dark" x1="180" y1="190" x2="-180" y2="-190" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3B2A0C" />
              <stop offset="50%" stopColor="#8C6928" />
              <stop offset="100%" stopColor="#E4C478" />
            </linearGradient>
            <clipPath id="gc-star-clip">
              <polygon points={starTip.flatMap((t, i) => [ptStr(t), ptStr(starVal[i])]).join(' ')} />
            </clipPath>
            <linearGradient id="gc-sheen" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFF5D6" stopOpacity="0" />
              <stop offset="50%" stopColor="#FFF5D6" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#FFF5D6" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Subtle counter-rotating outer brass gimbal halo ring */}
          <g className="mech-gear-cw" style={{ animationDuration: '52s' }} opacity="0.45">
            <circle r="204" fill="none" stroke="#C5A059" strokeWidth="0.9" strokeDasharray="18 10 3 10" />
            <circle r="196" fill="none" stroke="#D4AF37" strokeWidth="0.55" strokeOpacity="0.5" />
          </g>

          {/* Outer faceted beveled hexagonal cage (openwork pockets stay transparent!) */}
          {cageBars.map(({ oA, oB, iA, iB, midO, midI, i }) => (
            <g key={i}>
              <polygon
                points={`${ptStr(oA)} ${ptStr(midO)} ${ptStr(midI)} ${ptStr(iA)}`}
                fill={i < 2 || i === 5 ? 'url(#gc-cage-light)' : 'url(#gc-cage-dark)'}
                stroke="#231907"
                strokeWidth="0.9"
              />
              <polygon
                points={`${ptStr(midO)} ${ptStr(oB)} ${ptStr(iB)} ${ptStr(midI)}`}
                fill={i === 0 || i === 4 || i === 5 ? 'url(#gc-cage-dark)' : 'url(#gc-cage-light)'}
                stroke="#231907"
                strokeWidth="0.9"
              />
              {/* Crisp corner bevel rib joining outer hex to star tip */}
              <line x1={fmt(oA[0])} y1={fmt(oA[1])} x2={fmt(iA[0])} y2={fmt(iA[1])} stroke="#FAF0C8" strokeOpacity="0.48" strokeWidth="1.2" />
            </g>
          ))}

          {/* Fine structural struts connecting star tips firmly into outer hex corners */}
          {outerHex.map((o, i) => (
            <polygon
              key={`strut-${i}`}
              points={`${ptStr(o)} ${ptStr(starTip[i])} ${ptStr(frameIn[i])}`}
              fill={i < 3 ? '#D6B466' : '#6A4E1A'}
              stroke="#241908"
              strokeWidth="0.8"
            />
          ))}

          {/* 12 primary faceted brushed-gold 3D star-pyramid surfaces converging at apex (0,0) */}
          {starTip.map((tip, i) => {
            const val = starVal[i]
            const nextTip = starTip[(i + 1) % 6]
            const idxA = i * 2
            const idxB = i * 2 + 1
            return (
              <g key={`star-${i}`}>
                <polygon
                  points={`0,0 ${ptStr(tip)} ${ptStr(val)}`}
                  fill={`url(#gc-f-${idxA})`}
                  stroke="#F7E8BA"
                  strokeOpacity="0.22"
                  strokeWidth="0.6"
                />
                <polygon
                  points={`0,0 ${ptStr(val)} ${ptStr(nextTip)}`}
                  fill={`url(#gc-f-${idxB})`}
                  stroke="#2B1D08"
                  strokeOpacity="0.45"
                  strokeWidth="0.7"
                />
              </g>
            )
          })}

          {/* Subtle diagonal animated metallic sheen sweep clipped strictly to the star facets */}
          <g clipPath="url(#gc-star-clip)">
            <rect
              x="-70"
              y="-220"
              width="140"
              height="440"
              fill="url(#gc-sheen)"
              className="studio-core-sheen"
              style={{ mixBlendMode: 'soft-light' }}
            />
          </g>

          {/* Crisp central ridge lines & specular pinpoint apex */}
          {starTip.map((t, i) => (
            <line key={`r-${i}`} x1="0" y1="0" x2={fmt(t[0])} y2={fmt(t[1])} stroke="#FFF3CC" strokeOpacity="0.42" strokeWidth="1.1" />
          ))}
          {starVal.map((v, i) => (
            <line key={`v-${i}`} x1="0" y1="0" x2={fmt(v[0])} y2={fmt(v[1])} stroke="#2B1D08" strokeOpacity="0.58" strokeWidth="1" />
          ))}
          <circle r="3.4" fill="#FFF7DE" opacity="0.92" />
        </svg>
      </div>
    </div>
  )
}
