'use client'

import { useRef, useState } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap'
import { Emblem } from '@/components/brand/emblem'

export function Loader() {
  const ref = useRef<HTMLDivElement>(null)
  const [done, setDone] = useState(false)

  useGSAP(
    () => {
      if (!ref.current) return
      if (prefersReducedMotion()) {
        setDone(true)
        return
      }
      const tl = gsap.timeline({ onComplete: () => setDone(true) })
      tl.from('[data-loader-emblem]', { scale: 0.6, rotate: -45, opacity: 0, duration: 0.7, ease: 'power3.out' })
        .from('[data-loader-word]', { yPercent: 110, duration: 0.6, ease: 'power4.out' }, '-=0.35')
        .to('[data-loader-bar]', { scaleX: 1, duration: 0.5, ease: 'power2.inOut' }, '-=0.4')
        .to(ref.current, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.8, ease: 'expo.inOut' }, '+=0.1')
    },
    { scope: ref },
  )

  if (done) return null

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-obsidian text-porcelain"
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
    >
      <div data-loader-emblem>
        <Emblem className="size-16" />
      </div>
      <span className="overflow-hidden">
        <span data-loader-word className="block font-serif text-3xl tracking-tight">
          Tessera Studio
        </span>
      </span>
      <span className="h-px w-32 bg-porcelain/15">
        <span data-loader-bar className="block h-px w-full origin-left scale-x-0 bg-gold" />
      </span>
    </div>
  )
}
