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
          x: 24,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: step, start: 'top 72%', toggleActions: 'play none none reverse' },
        })
      })
    },
    { scope: ref },
  )

  return (
    <section ref={ref} className={cn('bg-graphite text-porcelain', className)}>
      <div className="mx-auto grid max-w-7xl gap-16 px-6 py-28 md:grid-cols-12 md:px-10 md:py-40">
        <div className="flex flex-col gap-8 md:sticky md:top-32 md:col-span-5 md:self-start">
          <SectionLabel className="text-stone">The process</SectionLabel>
          <SplitReveal
            text={'A clearer way\nto create.'}
            className="font-serif text-6xl leading-[0.92] tracking-tight md:text-7xl"
          />
          <p className="max-w-sm leading-relaxed text-porcelain/60">
            Five stages, each with a clear purpose, so you always know where your project stands.
          </p>
        </div>

        <ol data-steps className="relative flex flex-col gap-16 pl-10 md:col-span-6 md:col-start-7">
          <span aria-hidden="true" className="absolute bottom-0 left-[5px] top-2 w-px bg-porcelain/10" />
          <span aria-hidden="true" data-line className="absolute bottom-0 left-[5px] top-2 w-px origin-top bg-gold" />
          {processSteps.map((s, i) => (
            <li key={s.title} data-step className="relative flex flex-col gap-3">
              <span aria-hidden="true" className="absolute -left-10 top-2 size-[11px] rotate-45 border border-gold bg-graphite" />
              <span className="label-mono text-gold">{`Stage 0${i + 1}`}</span>
              <h3 className="font-serif text-4xl leading-none tracking-tight md:text-5xl">{s.title}</h3>
              <p className="max-w-sm leading-relaxed text-porcelain/65">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
