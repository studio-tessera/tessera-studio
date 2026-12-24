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
    <svg viewBox="0 0 64 64" className="size-16 text-champagne" fill="none" aria-hidden="true">
      {kind === 'grid' && (
        <g className={`${common} group-hover:rotate-45`} style={{ transformOrigin: '32px 32px' }}>
          <rect x="12" y="12" width="40" height="40" />
          <path d="M32 12v40M12 32h40" />
        </g>
      )}
      {kind === 'stack' && (
        <g className={common}>
          <rect x="14" y="14" width="30" height="30" className="transition-transform duration-700 group-hover:-translate-x-1 group-hover:-translate-y-1" />
          <rect x="20" y="20" width="30" height="30" className="transition-transform duration-700 group-hover:translate-x-1 group-hover:translate-y-1" />
        </g>
      )}
      {kind === 'column' && (
        <g className={common}>
          <rect x="22" y="8" width="20" height="48" />
          <path d="M22 22h20M22 36h20" className="origin-center transition-transform duration-700 group-hover:scale-x-150" />
        </g>
      )}
      {kind === 'orbit' && (
        <g className={`${common} group-hover:rotate-180`} style={{ transformOrigin: '32px 32px' }}>
          <ellipse cx="32" cy="32" rx="22" ry="9" />
          <ellipse cx="32" cy="32" rx="9" ry="22" />
          <circle cx="32" cy="32" r="3" className="fill-current" />
        </g>
      )}
    </svg>
  )
}

export function Capabilities() {
  return (
    <section className="env-services blueprint-grid bg-background text-foreground">
      <div className="mx-auto flex max-w-7xl flex-col gap-16 px-6 py-28 md:px-10 md:py-40">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="flex flex-col gap-8 md:col-span-8">
            <SectionLabel>Capabilities</SectionLabel>
            <SplitReveal
              text={'From first thought\nto final pixel.'}
              className="font-serif text-6xl leading-[0.92] tracking-tight md:text-8xl"
            />
          </div>
        </div>

        <Reveal stagger={0.08} className="flex flex-col border-t border-border">
          {capabilities.map((c, i) => (
            <Link
              key={c.id}
              href={`/services#${c.id}`}
              className="group grid items-center gap-6 border-b border-border py-10 transition-colors duration-500 hover:bg-navy-line/30 md:grid-cols-12 md:px-4"
            >
              <span className="label-mono text-gold md:col-span-1">{`0${i + 1}`}</span>
              <h3 className="font-serif text-4xl leading-none tracking-tight transition-transform duration-700 group-hover:translate-x-3 md:col-span-4 md:text-6xl">
                {c.title}
              </h3>
              <div className="flex flex-col gap-4 md:col-span-5">
                <p className="max-w-md leading-relaxed text-muted-foreground">{c.body}</p>
                <ul className="label-mono flex flex-wrap gap-x-5 gap-y-2 text-champagne/80">
                  {c.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
              <div className="flex items-center justify-between md:col-span-2 md:justify-end md:gap-6">
                <Glyph kind={c.glyph} />
                <ArrowUpRight className="size-5 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
