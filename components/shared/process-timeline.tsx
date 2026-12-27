'use client'

import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap'
import { processSteps } from '@/lib/site'
import { SplitReveal } from '@/components/motion/split-reveal'
import { SectionLabel } from '@/components/ui/cta-link'
import { cn } from '@/lib/utils'

export function ProcessTimeline({ className }: { className?: string }) {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.fromTo(
        '[data-line]',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: '[data-steps]', start: 'top 70%', end: 'bottom 70%', scrub: true },
        },
      )
      gsap.utils.toArray<HTMLElement>('[data-step]').forEach((step) => {
        gsap.from(step, {
          opacity: 0.15,
          x: 20,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: step, start: 'top 74%', toggleActions: 'play none none reverse' },
        })
      })
    },
    { scope: ref },
  )

  return (
    <section
      ref={ref}
      className={cn(
        'env-home relative overflow-x-clip border-t border-[#C5A059]/18 bg-[#0A0907] text-porcelain',
        className,
      )}
    >
      {/* Subtle directional warm-bronze ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: [
            'radial-gradient(ellipse 46% 42% at 16% 28%, rgba(197, 160, 89, 0.09) 0%, transparent 72%)',
            'radial-gradient(ellipse 44% 38% at 86% 78%, rgba(197, 160, 89, 0.06) 0%, transparent 72%)',
          ].join(', '),
        }}
      />

      <div className="relative z-10 mx-auto grid max-w-7xl gap-16 px-6 py-28 md:grid-cols-12 md:px-10 md:py-40">
        {/* Sticky Editorial Anchor Column */}
        <div className="flex flex-col gap-8 md:sticky md:top-32 md:col-span-5 md:self-start">
          <SectionLabel className="tracking-[0.26em] text-[#DFC488]">The process</SectionLabel>
          <SplitReveal
            text={'A clearer way\nto create.'}
            className="font-serif text-5xl leading-[0.94] tracking-tight text-[#F3ECE0] sm:text-6xl md:text-7xl"
          />
          <p className="max-w-sm leading-relaxed text-[#B9B0A0]">
            Five stages, each with a clear purpose, so you always know where your project stands.
          </p>

          {/* Architectural 5-stage index bar */}
          <div aria-hidden="true" className="mt-4 flex items-center gap-3">
            {processSteps.map((s, i) => (
              <div key={s.title} className="flex items-center gap-3">
                <span className="h-px w-6 bg-[#C5A059]/45 md:w-8" />
                {i === processSteps.length - 1 && (
                  <span className="label-mono text-[#C5A059]/75">05</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Sequential Architectural Progression */}
        <ol data-steps className="relative flex flex-col gap-8 pl-12 md:col-span-7 md:pl-14 lg:col-span-6 lg:col-start-7">
          {/* Base bronze rail & GSAP scroll-scrubbed luminous gold progress rail */}
          <span aria-hidden="true" className="absolute bottom-4 left-[5px] top-4 w-px bg-[#C5A059]/18" />
          <span
            aria-hidden="true"
            data-line
            className="absolute bottom-4 left-[5px] top-4 w-px origin-top bg-gradient-to-b from-[#F5E4B6] via-[#D4AF37] to-[#C5A059]"
          />

          {processSteps.map((s, i) => (
            <li
              key={s.title}
              data-step
              className="group relative rounded-sm border border-[#C5A059]/18 bg-[#11100C]/85 p-6 backdrop-blur-[2px] transition-colors duration-500 hover:border-[#C5A059]/48 hover:bg-[#15130E] md:p-8"
            >
              {/* Diamond spine node linked by fine horizontal hairline tick */}
              <span
                aria-hidden="true"
                className="absolute -left-12 top-1/2 size-[11px] -translate-y-1/2 rotate-45 border border-[#D4AF37] bg-[#0A0907] transition-colors duration-500 group-hover:bg-[#C5A059] md:-left-14"
              />
              <span
                aria-hidden="true"
                className="absolute -left-[37px] top-1/2 h-px w-[37px] bg-[#C5A059]/30 transition-colors duration-500 group-hover:bg-[#D4AF37]/75 md:-left-[45px] md:w-[45px]"
              />

              {/* Subtle corner registration marks */}
              <span aria-hidden="true" className="pointer-events-none absolute right-0 top-0 size-2 border-b border-l border-[#C5A059]/20" />

              <div className="flex items-start justify-between gap-4">
                <span className="label-mono text-[#D4AF37]">{`Stage 0${i + 1}`}</span>
                <span
                  aria-hidden="true"
                  className="font-luxury text-3xl leading-none tracking-[0.14em] text-[#C5A059]/18 transition-colors duration-500 group-hover:text-[#D4AF37]/40 md:text-4xl"
                >
                  {`0${i + 1}`}
                </span>
              </div>

              <h3 className="mt-3 font-serif text-3xl leading-[1.02] tracking-tight text-[#F3ECE0] sm:text-4xl md:text-[2.75rem]">
                {s.title}
              </h3>
              <p className="mt-3 max-w-md leading-relaxed text-[#B9B0A0]">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
