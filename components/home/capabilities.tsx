import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { SplitReveal } from '@/components/motion/split-reveal'
import { Reveal } from '@/components/motion/reveal'
import { SectionLabel } from '@/components/ui/cta-link'

export const capabilities = [
  {
    id: 'business',
    title: 'Business websites',
    body: 'Websites for restaurants, cafés, boutiques, service providers and other businesses.',
    features: ['Custom design', 'Menus & services', 'Enquiry forms'],
    glyph: 'grid',
  },
  {
    id: 'ecommerce',
    title: 'E-commerce',
    body: 'Online storefronts, product catalogues and digital shopping experiences.',
    features: ['Product catalogues', 'Cart & checkout', 'Collections'],
    glyph: 'stack',
  },
  {
    id: 'landing',
    title: 'Landing pages',
    body: 'Purpose-built websites for products, campaigns, services and brand launches.',
    features: ['Single narrative', 'Clear calls to action', 'Launch-ready'],
    glyph: 'column',
  },
  {
    id: 'interactive',
    title: 'Interactive experiences',
    body: 'Custom animations, interactive interfaces, immersive web environments and creative digital experiences.',
    features: ['Motion design', 'WebGL & canvas', 'Immersive layouts'],
    glyph: 'orbit',
  },
] as const

function Glyph({ kind }: { kind: (typeof capabilities)[number]['glyph'] }) {
  const common = 'stroke-current transition-transform duration-700 ease-out'
  return (
    <svg viewBox="0 0 64 64" className="size-14 text-[#DFC488]/85 transition-colors duration-500 group-hover:text-[#F5E4B6]" fill="none" aria-hidden="true">
      {kind === 'grid' && (
        <g className={`${common} group-hover:rotate-45`} style={{ transformOrigin: '32px 32px' }}>
          <rect x="12" y="12" width="40" height="40" strokeWidth="1" />
          <path d="M32 12v40M12 32h40" strokeWidth="0.9" strokeOpacity="0.8" />
          <circle cx="32" cy="32" r="2.2" className="fill-current" />
        </g>
      )}
      {kind === 'stack' && (
        <g className={common}>
          <rect
            x="13"
            y="13"
            width="30"
            height="30"
            strokeWidth="1"
            className="transition-transform duration-700 group-hover:-translate-x-1 group-hover:-translate-y-1"
          />
          <rect
            x="21"
            y="21"
            width="30"
            height="30"
            strokeWidth="1"
            strokeOpacity="0.85"
            className="transition-transform duration-700 group-hover:translate-x-1 group-hover:translate-y-1"
          />
        </g>
      )}
      {kind === 'column' && (
        <g className={common}>
          <rect x="22" y="8" width="20" height="48" strokeWidth="1" />
          <path
            d="M22 22h20M22 36h20"
            strokeWidth="0.9"
            className="origin-center transition-transform duration-700 group-hover:scale-x-150"
          />
          <path d="M32 8v48" strokeWidth="0.6" strokeOpacity="0.45" />
        </g>
      )}
      {kind === 'orbit' && (
        <g className={`${common} group-hover:rotate-180`} style={{ transformOrigin: '32px 32px' }}>
          <ellipse cx="32" cy="32" rx="22" ry="9" strokeWidth="0.95" />
          <ellipse cx="32" cy="32" rx="9" ry="22" strokeWidth="0.95" strokeOpacity="0.8" />
          <circle cx="32" cy="32" r="2.8" className="fill-current" />
        </g>
      )}
    </svg>
  )
}

export function Capabilities() {
  return (
    <section className="env-home relative overflow-x-clip border-t border-[#C5A059]/18 bg-[#080808] text-porcelain">
      {/* Subtle architectural golden hairline vertical drafting grid & soft upper light wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: [
            'radial-gradient(ellipse 60% 38% at 50% 0%, rgba(197, 160, 89, 0.1) 0%, transparent 72%)',
            'linear-gradient(90deg, rgba(197, 160, 89, 0.032) 1px, transparent 1px)',
          ].join(', '),
          backgroundSize: '100% 100%, 96px 100%',
        }}
      />

      {/* Minimal abstract corner drafting arc (pure architectural geometry, no gears) */}
      <svg
        viewBox="0 0 360 360"
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 hidden size-72 text-[#C5A059]/[0.09] md:block lg:size-96"
        fill="none"
      >
        <path d="M 360 60 A 300 300 0 0 0 60 360" stroke="currentColor" strokeWidth="0.8" />
        <path d="M 360 140 A 220 220 0 0 0 140 360" stroke="currentColor" strokeWidth="0.6" strokeDasharray="3 8" />
        <line x1="220" y1="0" x2="220" y2="180" stroke="currentColor" strokeWidth="0.5" />
      </svg>

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-16 px-6 py-28 md:gap-20 md:px-10 md:py-40">
        {/* Architectural Split Header */}
        <div className="grid items-end gap-8 md:grid-cols-12">
          <div className="flex flex-col gap-7 md:col-span-9">
            <SectionLabel className="tracking-[0.24em] text-[#DFC488]">Capabilities</SectionLabel>
            <SplitReveal
              text={'From first thought\nto final pixel.'}
              className="font-serif text-5xl leading-[0.94] tracking-tight text-[#F3ECE0] sm:text-6xl md:text-7xl lg:text-[5.5rem]"
            />
          </div>
          <div className="hidden items-center justify-end gap-4 pb-2 md:col-span-3 md:flex">
            <span aria-hidden="true" className="h-px w-12 bg-[#C5A059]/40" />
            <span className="label-mono text-[#C5A059]/80">01 — 04</span>
          </div>
        </div>

        {/* 2×2 Architectural Exhibition Folio Grid */}
        <Reveal
          stagger={0.08}
          className="grid border-l border-t border-[#C5A059]/22 bg-[#0A0908]/60 md:grid-cols-2"
        >
          {capabilities.map((c, i) => (
            <Link
              key={c.id}
              href={`/services#${c.id}`}
              className="group relative flex flex-col justify-between gap-12 overflow-hidden border-b border-r border-[#C5A059]/22 p-8 transition-colors duration-500 hover:bg-[#12100D]/90 md:min-h-[340px] md:p-12"
            >
              {/* Animated golden top hairline accent on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-[#C5A059] via-[#F5E4B6] to-transparent transition-transform duration-700 ease-out group-hover:scale-x-100"
              />

              {/* Subtle corner registration tick */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 size-2.5 border-b border-l border-[#C5A059]/25 transition-colors duration-500 group-hover:border-[#D4AF37]/70"
              />

              {/* Top Row: Index + Abstract Geometric Glyph + Arrow */}
              <div className="flex items-start justify-between gap-6">
                <span className="font-luxury text-lg tracking-[0.22em] text-[#C5A059]">
                  {`0${i + 1}`}
                </span>
                <div className="flex items-center gap-6">
                  <Glyph kind={c.glyph} />
                  <ArrowUpRight
                    className="size-5 text-[#C5A059]/70 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#F5E4B6]"
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Content Row */}
              <div className="flex flex-col gap-5">
                <h3 className="font-serif text-4xl leading-[0.98] tracking-tight text-[#F3ECE0] transition-transform duration-700 ease-out group-hover:translate-x-2 md:text-5xl">
                  {c.title}
                </h3>
                <p className="max-w-md text-pretty leading-relaxed text-[#B9B0A0]">
                  {c.body}
                </p>

                {/* Features hairline bar */}
                <ul className="label-mono mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#C5A059]/15 pt-5 text-[#DFC488]/80">
                  {c.features.map((f, fi) => (
                    <li key={f} className="flex items-center gap-4">
                      {fi > 0 && (
                        <span aria-hidden="true" className="size-1 rotate-45 bg-[#C5A059]/55" />
                      )}
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
