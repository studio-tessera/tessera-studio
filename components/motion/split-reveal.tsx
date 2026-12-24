'use client'

import { useRef, type ElementType } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap'
import { cn } from '@/lib/utils'

type Props = {
  /** Use "\n" to force line breaks. Each line is masked and its words rise in sequence. */
  text: string
  as?: ElementType
  className?: string
  delay?: number
  /** Animate on mount instead of on scroll. */
  immediate?: boolean
  stagger?: number
}

export function SplitReveal({ text, as: Tag = 'h2', className, delay = 0, immediate = false, stagger = 0.06 }: Props) {
  const ref = useRef<HTMLElement>(null)
  const lines = text.split('\n')

  useGSAP(
    () => {
      if (!ref.current || prefersReducedMotion()) return
      const words = ref.current.querySelectorAll('.split-word')
      gsap.from(words, {
        yPercent: 110,
        rotate: 2,
        duration: 1.2,
        ease: 'power4.out',
        stagger,
        delay,
        scrollTrigger: immediate ? undefined : { trigger: ref.current, start: 'top 85%', once: true },
      })
    },
    { scope: ref },
  )

  return (
    <Tag ref={ref} className={cn(className)} aria-label={text.replace(/\n/g, ' ')}>
      {lines.map((line, i) => (
        <span key={i} className="split-line" aria-hidden="true">
          {line.split(' ').map((word, j, arr) => (
            <span key={j} className="split-word">
              {word}
              {j < arr.length - 1 ? '\u00A0' : ''}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  )
}
