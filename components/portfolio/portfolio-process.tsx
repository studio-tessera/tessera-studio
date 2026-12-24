'use client'

import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap'
import { cn } from '@/lib/utils'
import styles from '@/app/portfolio/portfolio.module.css'

const STEPS = [
  {
    index: '01',
    title: 'Discover',
    line: 'Understanding your brand, audience, and the goals behind the build.',
  },
  {
    index: '02',
    title: 'Design',
    line: 'Shaping visual direction, layout hierarchy, and every interface detail.',
  },
  {
    index: '03',
    title: 'Develop',
    line: 'Building clean, responsive code with thoughtful motion and performance.',
  },
  {
    index: '04',
    title: 'Deliver',
    line: 'Testing across devices, refining the polish, and launching with care.',
  },
] as const

export function PortfolioProcess() {
  const sectionRef = useRef<HTMLElement>(null)
  const lineDesktopRef = useRef<HTMLDivElement>(null)
  const lineMobileRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!sectionRef.current || prefersReducedMotion()) return

      if (lineDesktopRef.current) {
        gsap.fromTo(
          lineDesktopRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 82%',
              end: 'center 62%',
              scrub: true,
            },
          },
        )
      }

      if (lineMobileRef.current) {
        gsap.fromTo(
          lineMobileRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              end: 'bottom 68%',
              scrub: true,
            },
          },
        )
      }

      gsap.from('[data-process-step]', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      })
    },
    { scope: sectionRef },
  )

  return (
    <section
      ref={sectionRef}
      aria-labelledby="portfolio-process-heading"
      className="border-b border-[#D9BC8C]/20 bg-[#0B0708] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="flex items-center gap-3 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[#D9BC8C]">
              <span aria-hidden="true" className="size-1.5 rotate-45 bg-[#D9BC8C]" />
              Our process
            </p>
            <h2
              id="portfolio-process-heading"
              className="mt-4 font-serif text-5xl leading-[0.95] tracking-tight text-[#F1E6D2] md:text-7xl"
            >
              Thoughtful from{' '}
              <span className={cn(styles.fontCalligraphy, 'inline-block pl-1.5 pr-1 text-[1.24em] font-normal text-[#D9BC8C]')}>
                first sketch
              </span>{' '}
              to launch.
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-[#F1E6D2]/65">
            Four clear stages designed to keep every project intentional and collaborative.
          </p>
        </div>

        {/* Steps joined by a thin gold line that draws as you scroll */}
        <div className="relative mt-16 md:mt-20">
          {/* Desktop horizontal track + drawing gold line */}
          <div aria-hidden="true" className="absolute inset-x-0 top-[7px] hidden h-px bg-[#D9BC8C]/15 md:block">
            <div ref={lineDesktopRef} className="h-full w-full origin-left bg-[#D9BC8C] will-change-transform" />
          </div>

          {/* Mobile vertical track + drawing gold line */}
          <div aria-hidden="true" className="absolute bottom-2 left-[5px] top-2 w-px bg-[#D9BC8C]/15 md:hidden">
            <div ref={lineMobileRef} className="h-full w-full origin-top bg-[#D9BC8C] will-change-transform" />
          </div>

          <ol className="grid grid-cols-1 gap-10 md:grid-cols-4 md:gap-8">
            {STEPS.map((step) => (
              <li
                key={step.title}
                data-process-step
                className="relative flex flex-col gap-3 pl-8 md:pl-0 md:pt-10"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-1.5 size-[11px] rotate-45 border border-[#D9BC8C] bg-[#3A0D14] md:left-0 md:top-0.5 md:size-3"
                />
                <span className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[#D9BC8C]">
                  {step.index}
                </span>
                <h3 className="font-serif text-3xl leading-none text-[#F1E6D2] md:text-4xl">
                  {step.title}
                </h3>
                <p className="max-w-[26ch] text-pretty text-sm leading-relaxed text-[#F1E6D2]/70">
                  {step.line}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
