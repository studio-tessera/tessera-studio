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
 * Generates an involute-inspired mechanical watch gear contour (deterministic
 * rounding so SSR HTML and client hydration match byte-for-byte).
 */
function buildGearPath(
  teeth: number,
  outerR: number,
  rootR: number,
  baseSpanRatio = 0.56,
  tipSpanRatio = 0.34,
  skewDeg = 0,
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
    const tipStart = center - halfTip + skewDeg
    const tipEnd = center + halfTip + skewDeg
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

/**
 * Generates an asymmetric Swiss anchor / club-tooth escapement wheel profile.
 */
function buildEscapeWheelPath(teeth: number, outerR: number, rootR: number): string {
  const pitch = 360 / teeth
  const parts: string[] = []
  for (let i = 0; i < teeth; i++) {
    const a = i * pitch - 90
    const [rx0, ry0] = pt(rootR, a)
    const [mx, my] = pt(rootR + (outerR - rootR) * 0.55, a + pitch * 0.14)
    const [tx0, ty0] = pt(outerR, a + pitch * 0.42)
    const [tx1, ty1] = pt(outerR - 4, a + pitch * 0.52)
    const [bx, by] = pt(rootR + (outerR - rootR) * 0.35, a + pitch * 0.36)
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

/**
 * Generates a fine-toothed asymmetric ratchet / mainspring wheel contour.
 */
function buildRatchetPath(teeth: number, outerR: number, rootR: number): string {
  const pitch = 360 / teeth
  const parts: string[] = []
  for (let i = 0; i < teeth; i++) {
    const a = i * pitch - 90
    const [x0, y0] = pt(rootR, a)
    const [x1, y1] = pt(outerR, a + pitch * 0.18)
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

/**
 * Generates a single compound SVG path representing sector spoke cutouts
 * using the `evenodd` fill rule so wheels read as precision-skeletonized.
 */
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
    // Slight angular inset on inner radius so spoke arms have parallel visual thickness
    const innerPad = (spokeAngularWidthDeg * (outerR / innerR - 1)) * 0.36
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

/**
 * Builds concentric tick mark line coordinates for hairline escapement rings.
 */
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

type WheelProps = {
  id: string
  variant: 'matte-gold-rim' | 'antique-gold'
  kind?: 'standard' | 'ratchet' | 'escape'
  teeth: number
  spokes: number
  outerR?: number
  rootR?: number
  rimInnerR?: number
  hubR?: number
  centerHoleR?: number
  spokeWidthDeg?: number
  withTicks?: boolean
  withScrews?: boolean
}

function GearSvg({
  id,
  variant,
  kind = 'standard',
  teeth,
  spokes,
  outerR = 236,
  rootR = 212,
  rimInnerR = 178,
  hubR = 68,
  centerHoleR = 24,
  spokeWidthDeg = 13,
  withTicks = true,
  withScrews = true,
}: WheelProps) {
  const outerPath =
    kind === 'ratchet'
      ? buildRatchetPath(teeth, outerR, rootR)
      : kind === 'escape'
        ? buildEscapeWheelPath(teeth, outerR, rootR)
        : buildGearPath(teeth, outerR, rootR)

  const cutoutPath = buildSpokeCutouts(spokes, hubR + 8, rimInnerR, spokeWidthDeg)
  const compoundPath = `${outerPath}${cutoutPath}`

  const isGold = variant === 'antique-gold'
  const fillGradId = `${id}-fill`
  const rimGradId = `${id}-rim`
  const ringTickR = (rootR + rimInnerR) / 2 + 5
  const ticks = withTicks ? buildTicks(spokes * 12, rimInnerR + 12, rimInnerR + 6, rimInnerR + 2, 3) : []
  const screws = withScrews ? buildScrewPositions(spokes, (rimInnerR + rootR) / 2, 180 / spokes) : []

  return (
    <svg viewBox="0 0 500 500" className="h-full w-full overflow-visible" fill="none" aria-hidden="true">
      <defs>
        {isGold ? (
          <linearGradient id={fillGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6D5420" stopOpacity="0.88" />
            <stop offset="28%" stopColor="#C5A059" stopOpacity="0.92" />
            <stop offset="48%" stopColor="#DFC163" stopOpacity="0.85" />
            <stop offset="72%" stopColor="#9A7936" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#463513" stopOpacity="0.9" />
          </linearGradient>
        ) : (
          <linearGradient id={fillGradId} x1="12%" y1="8%" x2="88%" y2="92%">
            <stop offset="0%" stopColor="#1D1B18" />
            <stop offset="38%" stopColor="#10100E" />
            <stop offset="68%" stopColor="#171613" />
            <stop offset="100%" stopColor="#090908" />
          </linearGradient>
        )}
        <linearGradient id={rimGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E4C86E" stopOpacity={isGold ? 0.78 : 0.62} />
          <stop offset="35%" stopColor="#D4AF37" stopOpacity={isGold ? 0.52 : 0.36} />
          <stop offset="65%" stopColor="#C5A059" stopOpacity={isGold ? 0.42 : 0.24} />
          <stop offset="100%" stopColor="#6B5320" stopOpacity={isGold ? 0.56 : 0.32} />
        </linearGradient>
      </defs>

      {/* Main skeletonized gear body */}
      <path
        d={compoundPath}
        fill={`url(#${fillGradId})`}
        fillRule="evenodd"
        stroke={`url(#${rimGradId})`}
        strokeWidth={isGold ? '1.15' : '0.95'}
      />

      {/* Precision recessed rim grooves */}
      <circle cx={CX} cy={CY} r={rootR - 5} stroke={`url(#${rimGradId})`} strokeWidth="0.65" strokeOpacity="0.65" />
      <circle cx={CX} cy={CY} r={rimInnerR + 15} stroke="#D4AF37" strokeWidth="0.5" strokeOpacity="0.28" />
      <circle cx={CX} cy={CY} r={rimInnerR} stroke={`url(#${rimGradId})`} strokeWidth="0.9" strokeOpacity="0.55" />

      {/* Inner hairline dial graduations */}
      {withTicks && (
        <g stroke={isGold ? '#2C220D' : '#C5A059'} strokeOpacity={isGold ? 0.45 : 0.28}>
          {ticks.map((t, i) => (
            <line
              key={i}
              x1={t.x1}
              y1={t.y1}
              x2={t.x2}
              y2={t.y2}
              strokeWidth={t.major ? '0.95' : '0.5'}
            />
          ))}
        </g>
      )}

      {/* Subtle watchmaker rim screws */}
      {withScrews &&
        screws.map((s, i) => (
          <g key={i} transform={`translate(${s.x} ${s.y}) rotate(${(s.angle + 37).toFixed(1)})`}>
            <circle r="5.2" fill={isGold ? '#241C0C' : '#0B0B0A'} stroke="#D4AF37" strokeWidth="0.7" strokeOpacity="0.55" />
            <line x1="-3.4" y1="0" x2="3.4" y2="0" stroke="#C5A059" strokeWidth="0.65" strokeOpacity="0.65" />
          </g>
        ))}

      {/* Concentric arbor hub & jewel bearing ring */}
      <circle
        cx={CX}
        cy={CY}
        r={hubR}
        fill={isGold ? '#191409' : '#0D0C0B'}
        stroke={`url(#${rimGradId})`}
        strokeWidth="1"
      />
      <circle cx={CX} cy={CY} r={hubR - 11} stroke="#C5A059" strokeWidth="0.6" strokeOpacity="0.45" />
      <circle cx={CX} cy={CY} r={ringTickR * 0.23} stroke="#D4AF37" strokeWidth="0.7" strokeOpacity="0.35" strokeDasharray="3 5" />
      <circle cx={CX} cy={CY} r={centerHoleR + 9} fill="#080808" stroke="#D4AF37" strokeWidth="0.85" strokeOpacity="0.58" />
      <circle cx={CX} cy={CY} r={centerHoleR} fill="#060606" stroke="#C5A059" strokeWidth="0.55" strokeOpacity="0.35" />
      {/* Delicate hairline cross inside arbor */}
      <line x1={CX - centerHoleR} y1={CY} x2={CX + centerHoleR} y2={CY} stroke="#C5A059" strokeWidth="0.45" strokeOpacity="0.28" />
      <line x1={CX} y1={CY - centerHoleR} x2={CX} y2={CY + centerHoleR} stroke="#C5A059" strokeWidth="0.45" strokeOpacity="0.28" />
    </svg>
  )
}

type RingProps = {
  id: string
  ticksCount?: number
  majorEvery?: number
  dashed?: boolean
  withCrosshair?: boolean
}

function EscapementRingSvg({ id, ticksCount = 72, majorEvery = 6, dashed = true, withCrosshair = true }: RingProps) {
  const ticks = buildTicks(ticksCount, 240, 233, 224, majorEvery)
  const gradId = `${id}-ring`

  return (
    <svg viewBox="0 0 500 500" className="h-full w-full overflow-visible" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E4C86E" stopOpacity="0.65" />
          <stop offset="50%" stopColor="#C5A059" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#8C6F2E" stopOpacity="0.5" />
        </linearGradient>
      </defs>

      <circle cx={CX} cy={CY} r={242} stroke={`url(#${gradId})`} strokeWidth="0.7" />
      <circle cx={CX} cy={CY} r={220} stroke={`url(#${gradId})`} strokeWidth="0.55" strokeOpacity="0.65" />
      {dashed && (
        <circle
          cx={CX}
          cy={CY}
          r={196}
          stroke="#C5A059"
          strokeWidth="0.6"
          strokeOpacity="0.38"
          strokeDasharray="2 7"
        />
      )}
      <circle cx={CX} cy={CY} r={168} stroke="#D4AF37" strokeWidth="0.45" strokeOpacity="0.26" />
      <circle cx={CX} cy={CY} r={118} stroke="#C5A059" strokeWidth="0.4" strokeOpacity="0.2" strokeDasharray="16 10" />

      <g stroke="#D4AF37" strokeOpacity="0.55">
        {ticks.map((t, i) => (
          <line
            key={i}
            x1={t.x1}
            y1={t.y1}
            x2={t.x2}
            y2={t.y2}
            strokeWidth={t.major ? '0.9' : '0.45'}
          />
        ))}
      </g>

      {withCrosshair && (
        <g stroke="#C5A059" strokeWidth="0.45" strokeOpacity="0.24">
          <line x1={CX} y1={14} x2={CX} y2={76} />
          <line x1={CX} y1={424} x2={CX} y2={486} />
          <line x1={14} y1={CY} x2={76} y2={CY} />
          <line x1={424} y1={CY} x2={486} y2={CY} />
        </g>
      )}
    </svg>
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

const MOTE_COLORS = ['212, 175, 55', '197, 160, 89', '232, 206, 122']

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
      const count = w < 640 ? 30 : w < 1024 ? 50 : 72
      return Array.from({ length: count }, (_, i) => {
        const r = 0.6 + Math.random() * 1.75
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          r,
          alpha: 0.14 + Math.random() * 0.3,
          speedY: 2.2 + Math.random() * 5.2,
          swayAmp: 6 + Math.random() * 16,
          swaySpeed: 0.16 + Math.random() * 0.24,
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.35 + Math.random() * 0.65,
          color: MOTE_COLORS[i % MOTE_COLORS.length],
          glow: r > 1.25,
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
        const twinkle = 0.58 + 0.42 * Math.sin(elapsed * m.twinkleSpeed + m.phase * 1.7)
        // Gently fade motes near the very top/bottom seams and keep center slightly quieter
        const edgeFadeY = Math.min(1, m.y / 140, (height - m.y) / 140)
        const normX = Math.abs((swayX / width) * 2 - 1)
        const centerSoft = 0.58 + 0.42 * Math.min(1, normX * 1.15)
        const alpha = Math.max(0, m.alpha * twinkle * edgeFadeY * centerSoft)

        if (alpha <= 0.008) continue

        if (m.glow) {
          const grd = ctx.createRadialGradient(swayX, m.y, 0, swayX, m.y, m.r * 4.8)
          grd.addColorStop(0, `rgba(${m.color}, ${alpha.toFixed(3)})`)
          grd.addColorStop(0.35, `rgba(${m.color}, ${(alpha * 0.36).toFixed(3)})`)
          grd.addColorStop(1, `rgba(${m.color}, 0)`)
          ctx.fillStyle = grd
          ctx.beginPath()
          ctx.arc(swayX, m.y, m.r * 4.8, 0, Math.PI * 2)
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

export function NoirClockworkBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[#080808] select-none"
    >
      {/* Layer 1: Subtle charcoal ambient pools & faint brushed-gold warmth near edge mechanisms */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: [
            'radial-gradient(ellipse 52% 28% at 6% 14%, rgba(197, 160, 89, 0.055) 0%, rgba(28, 25, 20, 0.08) 42%, transparent 74%)',
            'radial-gradient(ellipse 48% 30% at 96% 8%, rgba(212, 175, 55, 0.04) 0%, rgba(22, 21, 18, 0.14) 45%, transparent 75%)',
            'radial-gradient(ellipse 50% 30% at 94% 38%, rgba(197, 160, 89, 0.048) 0%, rgba(24, 22, 18, 0.1) 42%, transparent 76%)',
            'radial-gradient(ellipse 52% 32% at 4% 62%, rgba(212, 175, 55, 0.05) 0%, rgba(24, 22, 18, 0.12) 44%, transparent 76%)',
            'radial-gradient(ellipse 54% 30% at 95% 84%, rgba(197, 160, 89, 0.045) 0%, rgba(20, 19, 17, 0.12) 44%, transparent 75%)',
          ].join(', '),
        }}
      />

      {/* Layer 2: Deepest background shadow gears with subtle optical depth-of-field blur */}
      <div
        className="clockwork-cw absolute opacity-[0.26]"
        style={{
          top: '-4%',
          right: '-18%',
          width: 'clamp(440px, 60vw, 940px)',
          aspectRatio: '1 / 1',
          animationDuration: '260s',
          filter: 'blur(4px)',
        }}
      >
        <GearSvg
          id="nc-deep-ur"
          variant="matte-gold-rim"
          teeth={52}
          spokes={6}
          spokeWidthDeg={14}
        />
      </div>

      <div
        className="clockwork-ccw absolute opacity-[0.25]"
        style={{
          top: '31%',
          left: '-24%',
          width: 'clamp(460px, 62vw, 980px)',
          aspectRatio: '1 / 1',
          animationDuration: '295s',
          filter: 'blur(4.5px)',
        }}
      >
        <GearSvg
          id="nc-deep-ml"
          variant="matte-gold-rim"
          teeth={60}
          spokes={8}
          spokeWidthDeg={10}
        />
      </div>

      <div
        className="clockwork-cw absolute opacity-[0.2]"
        style={{
          top: '65%',
          right: '-22%',
          width: 'clamp(460px, 64vw, 1020px)',
          aspectRatio: '1 / 1',
          animationDuration: '320s',
          filter: 'blur(5px)',
        }}
      >
        <GearSvg
          id="nc-deep-lr"
          variant="antique-gold"
          teeth={56}
          spokes={6}
          spokeWidthDeg={13}
        />
      </div>

      {/* Ultra-faint central astrolabe ring anchoring the deep void behind Selected Work */}
      <div
        className="clockwork-ccw absolute left-1/2 opacity-[0.075]"
        style={{
          top: '44%',
          width: 'clamp(460px, 70vw, 1080px)',
          aspectRatio: '1 / 1',
          marginLeft: 'calc(clamp(460px, 70vw, 1080px) / -2)',
          animationDuration: '360s',
          filter: 'blur(1px)',
        }}
      >
        <EscapementRingSvg id="nc-center-ring" ticksCount={96} majorEvery={8} dashed withCrosshair />
      </div>

      {/* Layer 3: Mid-depth interlocking horological gear trains along outer margins */}
      {/* Upper-Left Studio Edge Cluster */}
      <div
        className="clockwork-cw absolute opacity-[0.34]"
        style={{
          top: '3.5%',
          left: '-13%',
          width: 'clamp(280px, 37vw, 570px)',
          aspectRatio: '1 / 1',
          animationDuration: '168s',
          filter: 'blur(1px)',
        }}
      >
        <GearSvg
          id="nc-mid-ul-main"
          variant="antique-gold"
          teeth={40}
          spokes={5}
          spokeWidthDeg={15}
        />
      </div>

      <div
        className="clockwork-ccw absolute opacity-[0.36]"
        style={{
          top: '14%',
          left: '4.5%',
          width: 'clamp(125px, 16vw, 250px)',
          aspectRatio: '1 / 1',
          animationDuration: '78s',
          filter: 'blur(0.8px)',
        }}
      >
        <GearSvg
          id="nc-mid-ul-pinion"
          variant="matte-gold-rim"
          teeth={20}
          spokes={4}
          outerR={232}
          rootR={200}
          rimInnerR={164}
          hubR={64}
          spokeWidthDeg={18}
          withTicks={false}
        />
      </div>

      {/* Studio -> Selected Work Transition Cluster (Right Edge) */}
      <div
        className="clockwork-ccw absolute opacity-[0.38]"
        style={{
          top: '27.5%',
          right: '-12%',
          width: 'clamp(290px, 36vw, 560px)',
          aspectRatio: '1 / 1',
          animationDuration: '182s',
          filter: 'blur(1px)',
        }}
      >
        <GearSvg
          id="nc-mid-mr-main"
          variant="matte-gold-rim"
          teeth={44}
          spokes={6}
          spokeWidthDeg={13}
        />
      </div>

      <div
        className="clockwork-cw absolute opacity-[0.28]"
        style={{
          top: '36.5%',
          right: '6.5%',
          width: 'clamp(120px, 15vw, 230px)',
          aspectRatio: '1 / 1',
          animationDuration: '86s',
          filter: 'blur(0.75px)',
        }}
      >
        <GearSvg
          id="nc-mid-mr-ratchet"
          variant="antique-gold"
          kind="ratchet"
          teeth={28}
          spokes={5}
          outerR={234}
          rootR={206}
          rimInnerR={172}
          spokeWidthDeg={14}
          withTicks={false}
        />
      </div>

      {/* Selected Work Left Edge Interlocking Cluster */}
      <div
        className="clockwork-cw absolute opacity-[0.3]"
        style={{
          top: '55.5%',
          left: '-14%',
          width: 'clamp(300px, 38vw, 590px)',
          aspectRatio: '1 / 1',
          animationDuration: '190s',
          filter: 'blur(1.1px)',
        }}
      >
        <GearSvg
          id="nc-mid-ll-main"
          variant="antique-gold"
          teeth={48}
          spokes={6}
          spokeWidthDeg={12}
        />
      </div>

      <div
        className="clockwork-ccw absolute opacity-[0.36]"
        style={{
          top: '67.5%',
          left: '4.8%',
          width: 'clamp(115px, 14vw, 220px)',
          aspectRatio: '1 / 1',
          animationDuration: '70s',
          filter: 'blur(0.7px)',
        }}
      >
        <GearSvg
          id="nc-mid-ll-pinion"
          variant="matte-gold-rim"
          teeth={18}
          spokes={4}
          outerR={232}
          rootR={198}
          rimInnerR={162}
          hubR={62}
          spokeWidthDeg={19}
          withTicks={false}
        />
      </div>

      {/* Lower-Right Sanctuary Anchor */}
      <div
        className="clockwork-ccw absolute opacity-[0.36]"
        style={{
          top: '80%',
          right: '-13%',
          width: 'clamp(280px, 35vw, 540px)',
          aspectRatio: '1 / 1',
          animationDuration: '174s',
          filter: 'blur(1px)',
        }}
      >
        <GearSvg
          id="nc-mid-lr-main"
          variant="matte-gold-rim"
          teeth={36}
          spokes={5}
          spokeWidthDeg={15}
        />
      </div>

      {/* Bottom-Left Quiet Corner Cog */}
      <div
        className="clockwork-cw absolute opacity-[0.26]"
        style={{
          top: '89.5%',
          left: '-9%',
          width: 'clamp(210px, 27vw, 410px)',
          aspectRatio: '1 / 1',
          animationDuration: '152s',
          filter: 'blur(1.2px)',
        }}
      >
        <GearSvg
          id="nc-mid-bl-cog"
          variant="antique-gold"
          teeth={32}
          spokes={5}
          spokeWidthDeg={15}
        />
      </div>

      {/* Layer 4: Crisp hairline escapement rings & delicate Swiss escape wheel */}
      <div
        className="clockwork-ccw absolute opacity-[0.42]"
        style={{
          top: '9.5%',
          right: '-8.5%',
          width: 'clamp(240px, 31vw, 480px)',
          aspectRatio: '1 / 1',
          animationDuration: '240s',
        }}
      >
        <EscapementRingSvg id="nc-ring-ur" ticksCount={72} majorEvery={6} />
      </div>

      <div
        className="clockwork-cw absolute opacity-[0.36]"
        style={{
          top: '19.5%',
          right: '-3%',
          width: 'clamp(112px, 14vw, 210px)',
          aspectRatio: '1 / 1',
          animationDuration: '64s',
        }}
      >
        <GearSvg
          id="nc-escape-ur"
          variant="antique-gold"
          kind="escape"
          teeth={15}
          spokes={3}
          outerR={234}
          rootR={162}
          rimInnerR={146}
          hubR={52}
          centerHoleR={18}
          spokeWidthDeg={14}
          withTicks={false}
          withScrews={false}
        />
      </div>

      <div
        className="clockwork-cw absolute opacity-[0.32]"
        style={{
          top: '41.5%',
          left: '-9%',
          width: 'clamp(210px, 28vw, 430px)',
          aspectRatio: '1 / 1',
          animationDuration: '215s',
        }}
      >
        <EscapementRingSvg id="nc-ring-ml" ticksCount={60} majorEvery={5} />
      </div>

      <div
        className="clockwork-cw absolute opacity-[0.36]"
        style={{
          top: '72%',
          right: '-10.5%',
          width: 'clamp(260px, 34vw, 520px)',
          aspectRatio: '1 / 1',
          animationDuration: '232s',
        }}
      >
        <EscapementRingSvg id="nc-ring-lr" ticksCount={72} majorEvery={6} />
      </div>

      {/* Layer 5: Floating golden brass dust motes (lightweight canvas, pauses off-screen) */}
      <BrassDustCanvas />

      {/* Layer 6: Readability scrim, charcoal vignette, and seamless top/bottom transitions */}
      {/* Center darkening corridor keeps Studio description & Selected Work razor-sharp */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(8,8,8,0.12) 0%, rgba(8,8,8,0.44) 24%, rgba(8,8,8,0.58) 50%, rgba(8,8,8,0.44) 76%, rgba(8,8,8,0.12) 100%)',
        }}
      />

      {/* Subtle deep charcoal edge vignette */}
      <div
        className="absolute inset-0"
        style={{
          boxShadow: 'inset 0 0 180px 36px rgba(4, 4, 4, 0.72)',
        }}
      />

      {/* Smooth seamless top fade matching Hero's solid obsidian (#11110f) */}
      <div
        className="absolute inset-x-0 top-0 h-40 md:h-60"
        style={{
          background:
            'linear-gradient(to bottom, #11110f 0%, rgba(17, 17, 15, 0.88) 18%, rgba(13, 13, 11, 0.56) 46%, rgba(8, 8, 8, 0.22) 74%, rgba(8, 8, 8, 0) 100%)',
        }}
      />

      {/* Gentle bottom fade so lower mechanisms recede cleanly before Capabilities */}
      <div
        className="absolute inset-x-0 bottom-0 h-44 md:h-64"
        style={{
          background:
            'linear-gradient(to top, #080808 0%, rgba(8, 8, 8, 0.72) 45%, rgba(8, 8, 8, 0) 100%)',
        }}
      />
    </div>
  )
}
