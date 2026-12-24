'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap'
import { cn } from '@/lib/utils'

type Props = {
  src: string
  alt: string
  className?: string
  imageClassName?: string
  priority?: boolean
  sizes?: string
  /** Parallax travel in percent of the frame height. */
  strength?: number
  reveal?: 'up' | 'left' | 'right'
}

const clipFrom = {
  up: 'inset(100% 0% 0% 0%)',
  left: 'inset(0% 100% 0% 0%)',
  right: 'inset(0% 0% 0% 100%)',
}

export function ParallaxImage({
  src,
  alt,
  className,
  imageClassName,
  priority,
  sizes = '(min-width: 1024px) 60vw, 100vw',
  strength = 10,
  reveal = 'up',
}: Props) {
  const frame = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!frame.current || !inner.current || prefersReducedMotion()) return
      gsap.fromTo(
        frame.current,
        { clipPath: clipFrom[reveal] },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.6,
          ease: 'expo.inOut',
          scrollTrigger: { trigger: frame.current, start: 'top 85%', once: true },
        },
      )
      gsap.fromTo(inner.current, { scale: 1.18 }, {
        scale: 1,
        duration: 2,
        ease: 'expo.out',
        scrollTrigger: { trigger: frame.current, start: 'top 85%', once: true },
      })
      gsap.fromTo(
        inner.current,
        { yPercent: -strength / 2 },
        {
          yPercent: strength / 2,
          ease: 'none',
          scrollTrigger: { trigger: frame.current, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )
    },
    { scope: frame },
  )

  return (
    <div ref={frame} className={cn('relative overflow-hidden', className)}>
      <div ref={inner} className="absolute -inset-y-[8%] inset-x-0">
        <Image src={src || '/placeholder.svg'} alt={alt} fill priority={priority} sizes={sizes} className={cn('object-cover', imageClassName)} />
      </div>
    </div>
  )
}
