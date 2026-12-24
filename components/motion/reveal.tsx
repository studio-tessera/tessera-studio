'use client'

import { useRef, type ReactNode } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap'
import { cn } from '@/lib/utils'

type Props = {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  /** Stagger direct children instead of the wrapper. */
  stagger?: number
}

export function Reveal({ children, className, delay = 0, y = 32, stagger }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!ref.current || prefersReducedMotion()) return
      const targets = stagger ? Array.from(ref.current.children) : ref.current
      gsap.from(targets, {
        y,
        opacity: 0,
        duration: 1.1,
        ease: 'power3.out',
        delay,
        stagger,
        scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true },
      })
    },
    { scope: ref },
  )

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  )
}
