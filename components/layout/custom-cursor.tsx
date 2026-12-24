'use client'

import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '@/lib/gsap'

// Decorative follower only: the native cursor stays visible so pointer affordances remain intact.
export function CustomCursor() {
  const ring = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ring.current
    if (!el) return
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!finePointer || prefersReducedMotion()) return

    el.style.display = 'block'
    const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' })

    const move = (e: PointerEvent) => {
      xTo(e.clientX)
      yTo(e.clientY)
      const interactive = (e.target as HTMLElement)?.closest('a, button, [data-cursor="view"], input, select, textarea, summary')
      const isView = (e.target as HTMLElement)?.closest('[data-cursor="view"]')
      gsap.to(el, { scale: isView ? 3.2 : interactive ? 1.8 : 1, duration: 0.35, ease: 'power3.out' })
      el.dataset.view = isView ? 'true' : 'false'
    }
    const leave = () => gsap.to(el, { opacity: 0, duration: 0.2 })
    const enter = () => gsap.to(el, { opacity: 1, duration: 0.2 })

    window.addEventListener('pointermove', move)
    document.addEventListener('pointerleave', leave)
    document.addEventListener('pointerenter', enter)
    return () => {
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
      document.removeEventListener('pointerenter', enter)
    }
  }, [])

  return (
    <div
      ref={ring}
      aria-hidden="true"
      className="group pointer-events-none fixed left-0 top-0 z-[90] hidden size-6 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold mix-blend-difference"
      style={{ display: 'none' }}
    >
      <span className="absolute inset-0 flex items-center justify-center font-mono text-[3px] uppercase tracking-widest text-gold opacity-0 group-data-[view=true]:opacity-100">
        View
      </span>
    </div>
  )
}
