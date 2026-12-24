'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowUpRight, Eye } from 'lucide-react'
import { portfolioCategories, projects, type Project, type ProjectCategory } from '@/lib/projects'
import { ParallaxImage } from '@/components/motion/parallax-image'
import { Reveal } from '@/components/motion/reveal'
import { CtaLink } from '@/components/ui/cta-link'
import { PortfolioPreviewModal } from '@/components/portfolio/portfolio-preview-modal'
import { cn } from '@/lib/utils'

export function PortfolioGallery() {
  const [filter, setFilter] = useState<ProjectCategory | 'All'>('All')
  const [previewProject, setPreviewProject] = useState<Project | null>(null)
  const visible = filter === 'All' ? projects : projects.filter((p) => p.categories.includes(filter))

  return (
    <div className="flex flex-col gap-20">
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2 border-y border-[#D9BC8C]/20 py-4">
        {(['All', ...portfolioCategories] as const).map((c) => {
          const count = c === 'All' ? projects.length : projects.filter((p) => p.categories.includes(c)).length
          return (
            <button
              key={c}
              type="button"
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
              className={cn(
                'label-mono flex items-center gap-2 border px-4 py-2 transition-colors duration-300',
                filter === c
                  ? 'border-[#D9BC8C] bg-[#D9BC8C] text-[#0B0708]'
                  : 'border-transparent text-[#F1E6D2]/65 hover:border-[#D9BC8C]/35 hover:text-[#D9BC8C]',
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
        <p className="py-20 text-center font-serif text-3xl text-[#F1E6D2]/65">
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
                  className={cn(
                    'group block overflow-hidden border border-[#D9BC8C]/20 bg-[#3A0D14]/20 transition-colors duration-500 hover:border-[#D9BC8C] focus-visible:border-[#D9BC8C] md:col-span-8',
                    flip && 'md:col-start-5',
                  )}
                >
                  <ParallaxImage
                    src={p.cover.src}
                    alt={p.cover.alt}
                    priority={i === 0}
                    reveal={flip ? 'right' : 'left'}
                    className="aspect-[16/10] w-full"
                    imageClassName="transition-[transform,filter] duration-[1.4s] ease-out grayscale-[20%] group-hover:scale-105 group-hover:grayscale-0"
                  />
                </Link>
                <Reveal
                  className={cn(
                    'flex flex-col gap-5 md:col-span-4 md:self-end',
                    flip ? 'md:order-first md:col-start-1 md:row-start-1' : '',
                  )}
                >
                  <p className="label-mono flex justify-between text-[#D9BC8C]/80">
                    <span>{`No. ${p.index}`}</span>
                    <span>{p.year}</span>
                  </p>
                  <h2 className="font-serif text-6xl leading-none tracking-tight text-[#F1E6D2] md:text-7xl">{p.title}</h2>
                  <p className="label-mono text-[#D9BC8C]">{p.category}</p>
                  <p className="text-pretty leading-relaxed text-[#F1E6D2]/75">{p.summary}</p>
                  <p className="label-mono w-fit border border-[#D9BC8C]/30 bg-[#3A0D14]/30 px-3 py-1.5 text-[#F1E6D2]/90">
                    {p.type}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 pt-1">
                    <CtaLink href={`/portfolio/${p.slug}`} variant="text" className="w-fit whitespace-nowrap text-[#D9BC8C] hover:text-[#F1E6D2]">
                      Explore Project
                    </CtaLink>
                    {p.liveUrl && (
                      <>
                        <button
                          type="button"
                          onClick={() => setPreviewProject(p)}
                          className="label-mono inline-flex items-center gap-1.5 whitespace-nowrap border border-[#D9BC8C]/35 px-2.5 py-1.5 text-[#F1E6D2] transition-colors duration-300 hover:border-[#D9BC8C] hover:bg-[#3A0D14]/50 hover:text-[#D9BC8C]"
                        >
                          <Eye className="size-3.5" aria-hidden="true" />
                          <span>Preview</span>
                        </button>
                        <a
                          href={p.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="label-mono inline-flex items-center gap-1 whitespace-nowrap text-[#F1E6D2]/75 transition-colors duration-300 hover:text-[#D9BC8C]"
                        >
                          <span className="link-underline">Visit site</span>
                          <ArrowUpRight className="size-3.5" aria-hidden="true" />
                          <span className="sr-only">(opens in a new tab)</span>
                        </a>
                      </>
                    )}
                  </div>
                </Reveal>
              </article>
            )
          })}
        </div>
      )}

      <PortfolioPreviewModal
        open={Boolean(previewProject?.liveUrl)}
        title={previewProject?.title ?? ''}
        url={previewProject?.liveUrl ?? ''}
        onClose={() => setPreviewProject(null)}
      />
    </div>
  )
}
