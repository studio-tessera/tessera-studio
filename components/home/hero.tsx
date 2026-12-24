'use client'

import dynamic from 'next/dynamic'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap'
import { CtaLink } from '@/components/ui/cta-link'

const Sculpture = dynamic(() => import('@/components/three/sculpture'), { ssr: false })

function canUseWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const [mode, setMode] = useState<'pending' | '3d' | 'image'>('pending')

  useEffect(() => {
    setMode(canUseWebGL() && !prefersReducedMotion() ? '3d' : 'image')
  }, [])

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const tl = gsap.timeline({ delay: 1.9 })
      tl.from('[data-hero-word]', { yPercent: 110, duration: 1.3, ease: 'power4.out', stagger: 0.08 })
        .from('[data-hero-fade]', { opacity: 0, y: 20, duration: 1, ease: 'power3.out', stagger: 0.1 }, '-=0.8')
        .from('[data-hero-stage]', { opacity: 0, scale: 0.92, duration: 1.8, ease: 'expo.out' }, 0)
      gsap.to('[data-hero-back]', {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    },
    { scope: ref },
  )

  return (
    <section ref={ref} className="relative flex min-h-[100svh] flex-col overflow-hidden bg-obsidian text-porcelain">
      <div
        aria-hidden="true"
        data-hero-back
        className="pointer-events-none absolute inset-x-0 top-[18%] flex select-none justify-center font-serif text-[34vw] italic leading-none text-porcelain/[0.035] md:text-[24vw]"
      >
        Tessera
      </div>

      <div data-hero-stage className="absolute inset-0 md:left-[18%]">
        {mode === '3d' && <Sculpture />}
        {mode === 'image' && (
          <Image
            src="/images/sculpture.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-80"
          />
        )}
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end gap-10 px-6 pb-10 pt-32 md:px-10 md:pb-14">
        <h1 className="flex flex-col font-serif leading-[0.88] tracking-tight" aria-label="Ideas, refined. Digital, reimagined.">
          <span className="overflow-hidden pb-2" aria-hidden="true">
            <span data-hero-word className="block text-[17vw] md:text-[9.5rem] lg:text-[11rem]">
              Ideas, <em className="text-gold-metal">refined.</em>
            </span>
          </span>
          <span className="overflow-hidden pb-2 md:pl-[22%]" aria-hidden="true">
            <span data-hero-word className="block text-[17vw] md:text-[9.5rem] lg:text-[11rem]">
              Digital, <span className="font-sans text-[0.42em] font-light uppercase tracking-[0.04em] align-middle">reimagined.</span>
            </span>
          </span>
        </h1>

        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p data-hero-fade className="max-w-md text-pretty text-base leading-relaxed text-porcelain/70">
            We design and develop distinctive digital experiences for businesses and brands that deserve more than
            ordinary.
          </p>
          <div data-hero-fade className="flex flex-wrap items-center gap-4">
            <CtaLink href="/portfolio">Explore Our Work</CtaLink>
            <CtaLink href="/contact" variant="outline">
              Start a Project
            </CtaLink>
          </div>
        </div>

        <div
          data-hero-fade
          className="label-mono flex items-center justify-between border-t border-porcelain/10 pt-5 text-stone"
        >
          <span>Independent creative studio</span>
          <span className="hidden md:inline">Design / Development / Interaction</span>
          <span className="flex items-center gap-2">
            Scroll
            <span aria-hidden="true" className="animate-drift block h-4 w-px bg-gold" />
          </span>
        </div>
      </div>
    </section>
  )
}
