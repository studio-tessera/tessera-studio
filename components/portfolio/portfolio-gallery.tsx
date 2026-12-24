'use client'

import Link from 'next/link'
import { useState } from 'react'
import { portfolioCategories, projects, type ProjectCategory } from '@/lib/projects'
import { ParallaxImage } from '@/components/motion/parallax-image'
import { Reveal } from '@/components/motion/reveal'
import { CtaLink } from '@/components/ui/cta-link'
import { cn } from '@/lib/utils'

export function PortfolioGallery() {
  const [filter, setFilter] = useState<ProjectCategory | 'All'>('All')
  const visible = filter === 'All' ? projects : projects.filter((p) => p.categories.includes(filter))

  return (
    <div className="flex flex-col gap-20">
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2 border-y border-foreground/10 py-4">
        {(['All', ...portfolioCategories] as const).map((c) => {
          const count = c === 'All' ? projects.length : projects.filter((p) => p.categories.includes(c)).length
          return (
            <button
              key={c}
              type="button"
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
              className={cn(
                'label-mono flex items-center gap-2 px-4 py-2 transition-colors duration-300',
                filter === c ? 'bg-foreground text-background' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {c}
              <span className="opacity-60">{count}</span>
            </button>
          )
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        {`${visible.length} project${visible.length === 1 ? '' : 's'} shown`}
      </p>

      {visible.length === 0 ? (
        <p className="py-20 text-center font-serif text-3xl text-muted-foreground">
          No published projects in this category yet.
        </p>
      ) : (
        <div className="flex flex-col gap-28 md:gap-40">
          {visible.map((p, i) => {
            const flip = i % 2 === 1
            return (
              <article key={p.slug} className="grid gap-8 md:grid-cols-12">
                <Link
                  href={`/portfolio/${p.slug}`}
                  data-cursor="view"
                  aria-label={`${p.title} case study`}
                  className={cn('group block md:col-span-8', flip && 'md:col-start-5')}
                >
                  <ParallaxImage
                    src={p.cover.src}
                    alt={p.cover.alt}
                    priority={i === 0}
                    reveal={flip ? 'right' : 'left'}
                    className="aspect-[16/10] w-full"
                    imageClassName="transition-[transform,filter] duration-[1.4s] ease-out grayscale-[30%] group-hover:scale-105 group-hover:grayscale-0"
                  />
                </Link>
                <Reveal
                  className={cn(
                    'flex flex-col gap-5 md:col-span-4 md:self-end',
                    flip ? 'md:order-first md:col-start-1 md:row-start-1' : '',
                  )}
                >
                  <p className="label-mono flex justify-between text-muted-foreground">
                    <span>{`No. ${p.index}`}</span>
                    <span>{p.year}</span>
                  </p>
                  <h2 className="font-serif text-6xl leading-none tracking-tight md:text-7xl">{p.title}</h2>
                  <p className="label-mono text-muted-foreground">{p.category}</p>
                  <p className="text-pretty leading-relaxed text-muted-foreground">{p.summary}</p>
                  <p className="label-mono w-fit border border-foreground/20 px-3 py-1.5">{p.type}</p>
                  <CtaLink href={`/portfolio/${p.slug}`} variant="text" className="w-fit">
                    Explore Project
                  </CtaLink>
                </Reveal>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}
