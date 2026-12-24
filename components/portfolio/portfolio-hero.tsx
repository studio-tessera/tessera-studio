'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRef, useState } from 'react'
import { ArrowUpRight, Globe } from 'lucide-react'
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap'
import { cn } from '@/lib/utils'
import styles from '@/app/portfolio/portfolio.module.css'

const LETTERS = 'PORTFOLIO'.split('')

const SPECIALITIES = [
  'Digital Design',
  'Website Development',
  'UI/UX Design',
  'Brand Identity',
  'Creative Direction',
]

export function PortfolioHero() {
  const heroRef = useRef<HTMLElement>(null)
  const curtainRef = useRef<HTMLDivElement>(null)
  const wordParallaxRef = useRef<HTMLDivElement>(null)
  const portraitParallaxRef = useRef<HTMLDivElement>(null)
  const [shimmerActive, setShimmerActive] = useState(false)

  useGSAP(
    () => {
      if (!heroRef.current) return
      const reduced = prefersReducedMotion()

      if (reduced) {
        if (curtainRef.current) curtainRef.current.style.display = 'none'
        return
      }

      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

      if (curtainRef.current) {
        tl.fromTo(
          curtainRef.current,
          { yPercent: 0 },
          {
            yPercent: -100,
            duration: 0.85,
            ease: 'expo.inOut',
            delay: 0.08,
            onComplete: () => {
              if (curtainRef.current) curtainRef.current.style.display = 'none'
            },
          },
        )
      }

      tl.from(
        '[data-hero-letter]',
        {
          yPercent: 112,
          opacity: 0,
          duration: 0.9,
          stagger: 0.045,
          ease: 'power4.out',
        },
        '-=0.35',
      )
        .from(
          '[data-hero-portrait]',
          {
            y: 44,
            opacity: 0,
            duration: 1.05,
            ease: 'power3.out',
          },
          '-=0.55',
        )
        .from(
          '[data-hero-text]',
          {
            y: 24,
            opacity: 0,
            duration: 0.85,
            stagger: 0.1,
            ease: 'power3.out',
          },
          '-=0.65',
        )
        .call(() => setShimmerActive(true), [], '-=0.35')

      if (wordParallaxRef.current) {
        gsap.to(wordParallaxRef.current, {
          yPercent: 16,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }

      if (portraitParallaxRef.current) {
        gsap.to(portraitParallaxRef.current, {
          yPercent: -5,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }
    },
    { scope: heroRef },
  )

  return (
    <section
      ref={heroRef}
      aria-label="Portfolio introduction"
      className={cn('relative overflow-hidden border-b border-[#D9BC8C]/20', styles.heroBackdrop)}
    >
      {/* Maroon curtain lift on load */}
      <div
        ref={curtainRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[85] bg-[#3A0D14]"
      />

      <div className="relative mx-auto flex max-w-[1440px] flex-col px-4 pb-0 pt-24 sm:px-6 md:px-10 md:pt-24">
        {/* Top micro labels echoing reference layout */}
        <div
          data-hero-text
          className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D9BC8C]/15 pb-3 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[#F1E6D2]/70"
        >
          <span>Creative Web Design &amp; Development</span>
          <span>Tessera Studio / Portfolio</span>
        </div>

        {/* Centerpiece stage: fits cleanly above the fold on 1440x900 with portrait flush bottom */}
        <div className="relative mt-4 flex flex-col justify-end md:min-h-[600px] lg:min-h-[660px] xl:min-h-[690px]">
          {/* Subtle atmospheric aura behind portrait and lettering */}
          <div
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute left-1/2 top-1/2 z-0 size-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full md:size-[640px] lg:size-[740px]',
              styles.portraitAura,
            )}
          />

          {/* Giant bold wide PORTFOLIO lettering (Anton) behind the portrait */}
          <div
            ref={wordParallaxRef}
            className="relative z-10 flex w-full justify-center pt-1 md:absolute md:inset-x-0 md:top-2 md:pt-0"
          >
            <div className="relative w-full overflow-hidden">
              <h1
                aria-label="Portfolio"
                className={cn('flex w-full justify-between px-0.5 md:justify-center md:gap-x-[0.02em]', styles.portfolioWord)}
              >
                {LETTERS.map((letter, idx) => (
                  <span key={`${letter}-${idx}`} className="inline-block overflow-hidden py-1">
                    <span data-hero-letter className="inline-block will-change-transform">
                      {letter}
                    </span>
                  </span>
                ))}
              </h1>

              {/* Slow gold shimmer passing once across the headline */}
              <span
                aria-hidden="true"
                className={cn(
                  'pointer-events-none absolute inset-0',
                  styles.shimmerOverlay,
                  shimmerActive && styles.shimmerPlay,
                )}
              />
            </div>
          </div>

          {/* Flush bottom portrait (Image 2 cutout, constrained cleanly below navbar & above fold) */}
          <div className="pointer-events-none relative z-20 mx-auto -mt-10 flex w-[74vw] max-w-[320px] justify-center sm:w-[60vw] sm:max-w-[360px] md:absolute md:bottom-0 md:left-1/2 md:mt-0 md:h-[520px] md:w-auto md:max-w-none md:-translate-x-1/2 lg:h-[585px] xl:h-[615px]">
            <div
              ref={portraitParallaxRef}
              data-hero-portrait
              className={cn('h-full w-full will-change-transform md:w-auto', styles.portraitMobileFade)}
            >
              <Image
                src="/images/portfolio-hero-portrait.png"
                alt="Tamanna Prakash, Founder and Creative Director of Tessera Studio"
                width={595}
                height={957}
                priority
                className="block h-auto w-full select-none object-contain object-bottom md:h-full md:w-auto"
              />
            </div>
          </div>

          {/* Left & Right flanking text blocks aligned cleanly over lower hero space like ref image */}
          <div className="relative z-30 mt-6 grid grid-cols-1 items-end gap-8 pb-8 md:mt-0 md:grid-cols-12 md:gap-6 md:pb-10">
            {/* Left: Tilted brush calligraphy tagline + Start a project CTA */}
            <div
              data-hero-text
              className="flex flex-col items-start gap-5 md:col-span-4 lg:col-span-4"
            >
              <div className="relative -rotate-3 md:-rotate-6 md:pb-1">
                <p
                  className={cn(
                    styles.fontBrush,
                    'max-w-[14ch] text-balance text-4xl font-semibold leading-[0.94] tracking-tight text-[#D9BC8C] sm:text-5xl lg:text-[3.35rem]',
                  )}
                >
                  We design digital experiences that leave a mark.
                </p>
                {/* Delicate brush underline accent */}
                <svg
                  viewBox="0 0 220 14"
                  aria-hidden="true"
                  className="mt-1.5 h-3 w-44 text-[#D9BC8C]/65"
                  fill="none"
                >
                  <path
                    d="M3 10.5C58 3.5 138 2 217 7.5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 border border-[#D9BC8C] bg-[#D9BC8C] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B0708] transition-colors duration-300 hover:bg-[#F1E6D2]"
              >
                <span>Start a project</span>
                <ArrowUpRight
                  className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>

            {/* Right: Name (calligraphy signature), Role, Bio, Working worldwide (NO city) */}
            <div
              data-hero-text
              className="flex flex-col items-start gap-4 md:col-span-4 md:col-start-9 md:items-end md:text-right"
            >
              <div className="flex flex-col md:items-end">
                <div className="flex items-center gap-2.5">
                  <h2
                    className={cn(
                      styles.fontCalligraphy,
                      'text-5xl leading-[0.92] text-[#D9BC8C] sm:text-[3.2rem] lg:text-[3.6rem]',
                    )}
                  >
                    Tamanna Prakash
                  </h2>
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="hidden size-5 shrink-0 text-[#D9BC8C] md:block"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  >
                    <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9 4.9 19.1" />
                  </svg>
                </div>
                <p className="mt-2 font-mono text-[0.6875rem] uppercase tracking-[0.15em] text-[#F1E6D2]/80">
                  Founder &amp; Creative Director, Tessera Studio
                </p>
              </div>

              <p className="max-w-xs text-pretty text-sm leading-relaxed text-[#F1E6D2]/80">
                A creative mind with an interest in design, technology, and digital experiences. I founded Tessera Studio to transform ideas into thoughtfully crafted digital spaces, blending creativity, functionality, and attention to detail.
              </p>

              <p className="inline-flex items-center gap-2 border-t border-[#D9BC8C]/25 pt-3 font-mono text-[0.6875rem] uppercase tracking-[0.15em] text-[#D9BC8C]">
                <Globe className="size-3.5" aria-hidden="true" />
                <span>Working worldwide</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Hairline-bordered studio credentials strip (Founder's Note + Motto + Specialities) */}
      <div className="relative z-30 border-t border-[#D9BC8C]/20 bg-[#0B0708]/90">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 md:grid-cols-12 md:gap-10 md:px-10 md:py-12">
          <div data-hero-text className="flex flex-col gap-4 md:col-span-7 md:border-r md:border-[#D9BC8C]/15 md:pr-10">
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[#D9BC8C]">
              Founder&rsquo;s Note
            </p>
            <p className="max-w-2xl text-pretty font-serif text-2xl leading-snug text-[#F1E6D2]/92 md:text-[1.75rem]">
              &ldquo;Tessera is built on the belief that a website should be more than just a digital presence. It should have character, purpose, and an identity of its own.&rdquo;
            </p>
            <p className={cn(styles.fontCalligraphy, 'text-3xl leading-snug text-[#D9BC8C] md:text-4xl')}>
              Every detail has a place. Every idea has a story.
            </p>
          </div>

          <div data-hero-text className="flex flex-col justify-start gap-4 md:col-span-5">
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[#D9BC8C]">
              Specialities
            </p>
            <ul className="flex flex-wrap gap-2">
              {SPECIALITIES.map((item) => (
                <li
                  key={item}
                  className="border border-[#D9BC8C]/25 bg-[#3A0D14]/25 px-3.5 py-2 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-[#F1E6D2]/90"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
