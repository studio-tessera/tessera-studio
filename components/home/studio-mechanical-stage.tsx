'use client'

import Image from 'next/image'
import { useRef, type ReactNode } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap'

type Props = {
  children: ReactNode
}

/**
 * Photorealistic interconnected mechanical clockwork stage for the second
 * homepage section, matching the reference image's dark horological chamber,
 * antique-brass bridges, and warm upper ambient haze. Applies subtle
 * GPU-composited scroll parallax without disturbing text reveals.
 */
export function StudioMechanicalStage({ children }: Props) {
  const sectionRef = useRef<HTMLElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!sectionRef.current || prefersReducedMotion() || !bgRef.current) return

      gsap.fromTo(
        bgRef.current,
        { scale: 1.07, yPercent: -3.5 },
        {
          scale: 1.0,
          yPercent: 3.5,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      )
    },
    { scope: sectionRef },
  )

  return (
    <section
      ref={sectionRef}
      className="relative z-[2] flex min-h-[92svh] items-center justify-center overflow-hidden bg-[#070706] text-porcelain md:min-h-[100svh]"
    >
      {/* Full-bleed photorealistic interconnected antique-brass & obsidian machinery */}
      <div
        ref={bgRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[5%] will-change-transform select-none"
      >
        <Image
          src="/images/studio-clockwork-bg.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Subtle warm upper ambient lighting & deep edge vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: [
            'radial-gradient(ellipse 38% 36% at 50% 42%, rgba(212, 175, 55, 0.14) 0%, rgba(197, 160, 89, 0.04) 44%, transparent 74%)',
            'radial-gradient(ellipse 52% 58% at 50% 48%, rgba(7, 7, 6, 0.24) 0%, rgba(6, 6, 5, 0.44) 68%, rgba(5, 5, 5, 0.72) 100%)',
          ].join(', '),
        }}
      />

      {/* Soft dark lower velvet backing so body copy & CTA stay sharp on every viewport */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 46% 28% at 50% 78%, rgba(5, 5, 4, 0.78) 0%, rgba(5, 5, 4, 0.45) 58%, transparent 100%)',
        }}
      />

      {/* Extra gentle dimming strictly on small portrait viewports */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#070706]/28 md:hidden"
      />

      {/* Seamless top fade from the untouched Hero (#11110f) into the mechanical frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-24 md:h-36"
        style={{
          background:
            'linear-gradient(to bottom, #11110f 0%, rgba(17, 17, 15, 0.78) 28%, rgba(10, 10, 9, 0.28) 68%, rgba(7, 7, 6, 0) 100%)',
        }}
      />

      {/* Seamless bottom fade transitioning gently into Selected Work (#080808) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-20 md:h-28"
        style={{
          background:
            'linear-gradient(to top, #080808 0%, rgba(8, 8, 8, 0.56) 46%, rgba(8, 8, 8, 0) 100%)',
        }}
      />

      {/* Foreground composition anchored directly inside the dark circular opening */}
      <div className="relative z-10 flex w-full flex-col items-center justify-center">
        {children}
      </div>
    </section>
  )
}

/**
 * Central 3D faceted brushed-gold geometric core anchored directly behind
 * the heading so it never drifts into the body paragraph on any screen size.
 */
export function StudioGoldenCore() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 select-none"
    >
      <div
        className="studio-core-float relative aspect-square w-[clamp(230px,52vw,290px)] sm:w-[clamp(270px,38vw,335px)] md:w-[clamp(310px,27vw,380px)]"
        style={{
          filter: 'drop-shadow(0 24px 56px rgba(0, 0, 0, 0.9)) drop-shadow(0 0 34px rgba(197, 160, 89, 0.16))',
        }}
      >
        <Image
          src="/images/studio-golden-core.webp"
          alt=""
          fill
          priority
          sizes="(min-width: 768px) 380px, 290px"
          className="object-contain"
        />
      </div>
    </div>
  )
}
