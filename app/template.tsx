'use client'

import { useRef, type ReactNode } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap'

export default function Template({ children }: { children: ReactNode }) {
  const curtain = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!curtain.current || prefersReducedMotion()) {
      if (curtain.current) curtain.current.style.display = 'none'
      return
    }
    gsap.fromTo(
      curtain.current,
      { clipPath: 'inset(0% 0% 0% 0%)' },
      {
        clipPath: 'inset(0% 0% 100% 0%)',
        duration: 0.9,
        ease: 'expo.inOut',
        delay: 0.05,
        onComplete: () => {
          if (curtain.current) curtain.current.style.display = 'none'
        },
      },
    )
  })

  return (
    <>
      <div ref={curtain} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[80] bg-graphite" />
      {children}
    </>
  )
}
