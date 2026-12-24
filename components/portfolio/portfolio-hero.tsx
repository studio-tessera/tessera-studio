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

      // Load sequence: maroon curtain lifts -> letters rise -> photo fades up -> text follows -> shimmer once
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

      // Scroll parallax: word and photo move at slightly different speeds (transform only)
      if (wordParallaxRef.current) {
        gsap.to(wordParallaxRef.current, {
          yPercent: 18,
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
          yPercent: -7,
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

      <div className="relative mx-auto flex max-w-7xl flex-col px-6 pb-0 pt-28 md:px-10 md:pt-32">
        {/* Top micro labels */}
        <div
          data-hero-text
          className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D9BC8C]/15 pb-4 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[#F1E6D2]/70"
        >
          <span>Creative Web Design &amp; Development Studio</span>
          <span>Tessera Studio / Portfolio</span>
        </div>

        {/* Centerpiece: giant PORTFOLIO lettering behind centered cutout portrait */}
        <div className="relative mt-6 flex flex-col justify-end md:mt-8 md:min-h-[600px] lg:min-h-[660px]">
          {/* Giant condensed serif PORTFOLIO (behind portrait) */}
          <div
            ref={wordParallaxRef}
            className="relative z-10 flex w-full justify-center pt-2 md:absolute md:inset-x-0 md:top-2 md:pt-0 lg:top-0"
          >
            <div className="relative overflow-hidden px-1">
              <h1
                aria-label="Portfolio"
                className={cn('flex justify-center', styles.portfolioWord)}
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

          {/* 3-column composition: left tagline+CTA, center portrait overlapping lettering, right bio */}
          <div className="relative z-20 mt-2 grid grid-cols-1 items-end gap-8 md:mt-0 md:grid-cols-12 md:gap-6">
            {/* Left column */}
            <div
              data-hero-text
              className="order-2 flex flex-col items-start gap-6 pb-8 md:order-1 md:col-span-4 md:pb-12"
            >
              <p className="max-w-xs text-pretty font-serif text-3xl leading-[1.08] tracking-tight text-[#F1E6D2] md:text-[2.1rem]">
                We design digital experiences that leave a mark.
              </p>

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

              <p className="font-serif text-xl italic text-[#D9BC8C]/90">
                “Every detail has a place. Every idea has a story.”
              </p>
            </div>

            {/* Center cutout portrait overlapping giant lettering (smaller on mobile so PORTFOLIO stays visible) */}
            <div className="order-1 flex justify-center md:order-2 md:col-span-4">
              <div
                ref={portraitParallaxRef}
                data-hero-portrait
                className={cn(
                  'relative -mt-8 w-[64vw] max-w-[270px] will-change-transform sm:w-[54vw] sm:max-w-[310px] md:mt-16 md:w-[34vw] md:max-w-[400px] lg:mt-12 lg:max-w-[445px]',
                  styles.portraitFade,
                )}
              >
                <Image
                  src="/images/portfolio-hero-portrait.png"
                  alt="Tamanna Prakash, Founder and Creative Director of Tessera Studio"
                  width={768}
                  height={1024}
                  priority
                  className="block h-auto w-full select-none object-contain object-bottom"
                />
              </div>
            </div>

            {/* Right column: Name, Role, Bio, Working worldwide (no city) */}
            <div
              data-hero-text
              className="order-3 flex flex-col gap-4 pb-10 md:col-span-4 md:items-end md:pb-12 md:text-right"
            >
              <div>
                <h2 className="font-serif text-3xl leading-none text-[#D9BC8C] md:text-4xl">
                  Tamanna Prakash
                </h2>
                <p className="mt-2 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-[#F1E6D2]/75">
                  Founder &amp; Creative Director, Tessera Studio
                </p>
              </div>

              <p className="max-w-xs text-pretty text-sm leading-relaxed text-[#F1E6D2]/80">
                A creative mind with an interest in design, technology, and digital experiences. I founded Tessera Studio to transform ideas into thoughtfully crafted digital spaces, blending creativity, functionality, and attention to detail.
              </p>

              <p className="inline-flex items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-[#D9BC8C]">
                <Globe className="size-3.5" aria-hidden="true" />
                <span>Working worldwide</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Hairline-bordered studio credentials strip (Founder's Note + Specialities) */}
      <div className="border-t border-[#D9BC8C]/20 bg-[#0B0708]/75">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 md:grid-cols-12 md:gap-10 md:px-10 md:py-12">
          <div data-hero-text className="md:col-span-6 md:border-r md:border-[#D9BC8C]/15 md:pr-10">
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[#D9BC8C]">
              Founder&rsquo;s Note
            </p>
            <p className="mt-3 max-w-xl text-pretty font-serif text-xl leading-relaxed text-[#F1E6D2]/90 md:text-2xl">
              &ldquo;Tessera is built on the belief that a website should be more than just a digital presence. It should have character, purpose, and an identity of its own.&rdquo;
            </p>
          </div>

          <div data-hero-text className="flex flex-col justify-between gap-4 md:col-span-6">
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
