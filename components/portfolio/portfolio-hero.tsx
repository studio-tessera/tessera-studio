'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRef, useState } from 'react'
import { ArrowUpRight, Globe } from 'lucide-react'
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap'
import { cn } from '@/lib/utils'
import styles from '@/app/portfolio/portfolio.module.css'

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
        '[data-hero-heading]',
        {
          y: 34,
          opacity: 0,
          duration: 1.0,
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
          '-=0.6',
        )
        .from(
          '[data-hero-text]',
          {
            y: 22,
            opacity: 0,
            duration: 0.85,
            stagger: 0.1,
            ease: 'power3.out',
          },
          '-=0.65',
        )
        .call(() => setShimmerActive(true), [], '-=0.3')

      if (wordParallaxRef.current) {
        gsap.to(wordParallaxRef.current, {
          yPercent: 14,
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

      {/* Atmospheric hero background layers (painterly color splash, maroon spotlight, drifting wine silk folds, Tessera diamond lattice, 4% film grain) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {/* Painterly dry-brush color splash complementing maroon, black, and antique gold */}
        <Image
          src="/images/portfolio-hero-splash.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-88"
        />
        <div className={cn('absolute inset-0', styles.splashVignette)} />

        {/* Drifting silk-like light folds in deeper wine tones */}
        <div className={cn(styles.silkFold, styles.silkFoldOne)} />
        <div className={cn(styles.silkFold, styles.silkFoldTwo)} />
        <div className={cn(styles.silkFold, styles.silkFoldThree)} />

        {/* Soft warm spotlight glow behind the model */}
        <div className={cn('absolute inset-0', styles.heroSpotlight)} />

        {/* Fine diamond-shaped gold lattice echoing the Tessera emblem (6-8% opacity, faded toward edges & text) */}
        <svg
          className={cn('absolute inset-0 h-full w-full', styles.diamondLattice)}
          xmlns="http://www.w3.org/2000/svg"
          width="100%"
          height="100%"
        >
          <defs>
            <pattern
              id="tessera-hero-diamond-lattice"
              width="56"
              height="56"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M28 0 L56 28 L28 56 L0 28 Z"
                fill="none"
                stroke="#D9BC8C"
                strokeWidth="0.75"
                strokeOpacity="0.065"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#tessera-hero-diamond-lattice)" />
        </svg>

        {/* Subtle 4% film grain */}
        <div className={cn('absolute inset-0', styles.filmGrain)} />
      </div>

      {/* Top micro labels echoing reference layout */}
      <div className="relative z-20 mx-auto max-w-[1440px] px-4 pt-24 sm:px-6 md:px-10">
        <div
          data-hero-text
          className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D9BC8C]/15 pb-3 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[#F1E6D2]/70"
        >
          <span>Creative Web Design &amp; Development</span>
          <span>Tessera Studio / Portfolio</span>
        </div>
      </div>

      {/* Centerpiece stage: full 95%-width SVG PORTFOLIO behind flush-bottom portrait */}
      <div className="relative z-10 mt-1 flex flex-col justify-end lg:min-h-[705px] xl:min-h-[740px]">
        {/* Full-bleed 95vw SVG PORTFOLIO heading in ultra-bold Anton matching reference image */}
        <div
          ref={wordParallaxRef}
          data-hero-heading
          className="relative z-10 mx-auto w-[95vw] pt-1 lg:absolute lg:inset-x-0 lg:top-0.5 lg:pt-0"
        >
          <h1 className="sr-only">PORTFOLIO</h1>
          <svg
            viewBox="0 0 1000 230"
            preserveAspectRatio="none"
            aria-hidden="true"
            className={cn(styles.portfolioSvg, styles.portfolioSvgShadow)}
          >
            <defs>
              <linearGradient id="portfolio-gold-shimmer" x1="0%" y1="0%" x2="100%" y2="12%">
                <stop offset="0%" stopColor="#FFF7E4" stopOpacity="0" />
                <stop offset="40%" stopColor="#F1E6D2" stopOpacity="0.4" />
                <stop offset="50%" stopColor="#FFF7E4" stopOpacity="0.88" />
                <stop offset="60%" stopColor="#F1E6D2" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#FFF7E4" stopOpacity="0" />
              </linearGradient>
              <mask id="portfolio-text-mask">
                <rect x="0" y="0" width="1000" height="230" fill="#000" />
                <text
                  x="500"
                  y="206"
                  textAnchor="middle"
                  textLength="992"
                  lengthAdjust="spacingAndGlyphs"
                  fill="#fff"
                  stroke="#fff"
                  className={styles.portfolioSvgText}
                >
                  PORTFOLIO
                </text>
              </mask>
            </defs>

            {/* Primary ultra-bold Anton cream-gold lettering */}
            <text
              x="500"
              y="206"
              textAnchor="middle"
              textLength="992"
              lengthAdjust="spacingAndGlyphs"
              fill="#D9BC8C"
              stroke="#D9BC8C"
              className={styles.portfolioSvgText}
            >
              PORTFOLIO
            </text>

            {/* Slow gold shimmer pass masked strictly to the letterforms */}
            <g mask="url(#portfolio-text-mask)">
              <rect
                x="0"
                y="0"
                width="300"
                height="230"
                fill="url(#portfolio-gold-shimmer)"
                className={cn(styles.shimmerRect, shimmerActive && styles.shimmerPlay)}
              />
            </g>
          </svg>
        </div>

        {/* Flush bottom portrait (Image 2 cutout, positioned so head/hair overlap middle letters while F stays legible) */}
        <div className="pointer-events-none relative z-20 mx-auto -mt-[12vw] flex w-[76vw] max-w-[330px] justify-center sm:-mt-[11vw] sm:w-[56vw] sm:max-w-[380px] md:-mt-[10vw] md:max-w-[410px] lg:absolute lg:bottom-0 lg:left-1/2 lg:mt-0 lg:h-[600px] lg:w-auto lg:max-w-none lg:-translate-x-1/2 xl:h-[635px]">
          <div
            ref={portraitParallaxRef}
            data-hero-portrait
            className={cn('h-full w-full will-change-transform lg:w-auto', styles.portraitMobileFade)}
          >
            <Image
              src="/images/portfolio-hero-portrait.png"
              alt="Tamanna Prakash, Founder and Creative Director of Tessera Studio"
              width={595}
              height={957}
              priority
              className="block h-auto w-full select-none object-contain object-bottom lg:h-full lg:w-auto"
            />
          </div>
        </div>

        {/* Left & Right flanking text blocks (clean 2-col below portrait on tablet, flanking overlay on lg+) */}
        <div className="relative z-30 mx-auto mt-6 grid w-full max-w-[1440px] grid-cols-1 items-start gap-8 px-4 pb-8 sm:grid-cols-2 sm:px-6 md:px-10 lg:mt-0 lg:grid-cols-12 lg:items-end lg:gap-6 lg:pb-6">
          {/* Left: Pinyon Script calligraphy tagline (3 lines, no tilt, straight fading gold rule) + Start a project CTA */}
          <div
            data-hero-text
            className="flex flex-col items-start gap-4 lg:col-span-4"
          >
            <div className="relative">
              <p
                className={cn(
                  styles.tagline,
                  'text-[2.45rem] sm:text-[2.65rem] lg:text-[2.9rem]',
                )}
              >
                <span className="block whitespace-nowrap">We design digital</span>
                <span className="block whitespace-nowrap">experiences that</span>
                <span className="block whitespace-nowrap">leave a mark.</span>
              </p>
              <span
                aria-hidden="true"
                className={cn('mt-2.5 block w-48 sm:w-56', styles.taglineRule)}
              />
            </div>

            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 whitespace-nowrap border border-[#D9BC8C] bg-[#D9BC8C] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B0708] transition-colors duration-300 hover:bg-[#F1E6D2]"
            >
              <span>Start a project</span>
              <ArrowUpRight
                className="size-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Right: Name (Pinyon Script), Role, Bio, Working worldwide (NO city) */}
          <div
            data-hero-text
            className="flex flex-col items-start gap-2.5 sm:items-end sm:text-right lg:col-span-4 lg:col-start-9"
          >
            <div className="flex flex-col sm:items-end">
              <div className="flex items-center gap-2.5">
                <h2
                  className={cn(
                    styles.fontCalligraphy,
                    'whitespace-nowrap text-[2.6rem] leading-[0.88] text-[#D9BC8C] sm:text-[2.85rem] md:text-[3.1rem] lg:text-[3.35rem]',
                  )}
                >
                  Tamanna Prakash
                </h2>
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="hidden size-4.5 shrink-0 text-[#D9BC8C] lg:block"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                >
                  <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9 4.9 19.1" />
                </svg>
              </div>
              <p className="mt-1.5 font-mono text-[0.6875rem] uppercase tracking-[0.15em] text-[#F1E6D2]/80">
                Founder &amp; Creative Director, Tessera Studio
              </p>
            </div>

            <p className="max-w-xs text-pretty text-[0.8125rem] leading-relaxed text-[#F1E6D2]/80">
              A creative mind with an interest in design, technology, and digital experiences. I founded Tessera Studio to transform ideas into thoughtfully crafted digital spaces, blending creativity, functionality, and attention to detail.
            </p>

            <p className="inline-flex items-center gap-2 border-t border-[#D9BC8C]/25 pt-2.5 font-mono text-[0.6875rem] uppercase tracking-[0.15em] text-[#D9BC8C]">
              <Globe className="size-3.5" aria-hidden="true" />
              <span>Working worldwide</span>
            </p>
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
