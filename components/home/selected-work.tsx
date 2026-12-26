import Link from 'next/link'
import { projects } from '@/lib/projects'
import { SplitReveal } from '@/components/motion/split-reveal'
import { Reveal } from '@/components/motion/reveal'
import { ParallaxImage } from '@/components/motion/parallax-image'
import { CtaLink, SectionLabel } from '@/components/ui/cta-link'
import { cn } from '@/lib/utils'

export function SelectedWork() {
  return (
    <section className="relative bg-transparent text-porcelain">
      <div className="mx-auto flex max-w-7xl flex-col gap-24 px-6 py-28 md:gap-36 md:px-10 md:py-40">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-8">
            <SectionLabel className="text-muted-foreground">Selected work</SectionLabel>
            <SplitReveal
              text={'A selection\nof our work.'}
              className="font-serif text-6xl leading-[0.92] tracking-tight md:text-8xl"
            />
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-porcelain/60">
            Two studio projects, each with its own visual language and purpose.
          </p>
        </div>

        {projects.map((p, i) => {
          const flip = i % 2 === 1
          return (
            <article key={p.slug} className="grid items-center gap-10 md:grid-cols-12 md:gap-12">
              <Link
                href={`/portfolio/${p.slug}`}
                data-cursor="view"
                aria-label={`${p.title} case study`}
                className={cn('group block md:col-span-7', flip && 'md:order-2 md:col-start-6')}
              >
                <ParallaxImage
                  src={p.gallery[0].src}
                  alt={p.gallery[0].alt}
                  reveal={flip ? 'right' : 'left'}
                  className="aspect-[16/11] w-full"
                  imageClassName="transition-transform duration-[1.4s] ease-out group-hover:scale-105"
                />
              </Link>
              <Reveal className={cn('flex flex-col gap-6 md:col-span-5', flip ? 'md:order-1 md:pr-6' : 'md:pl-6')}>
                <p className="label-mono flex items-center gap-4 text-muted-foreground">
                  <span className="text-gold">{p.index}</span>
                  <span>{p.category}</span>
                </p>
                <h3 className="font-serif text-5xl leading-none tracking-tight md:text-7xl">{p.title}</h3>
                <p className="text-pretty leading-relaxed text-porcelain/70">{p.summary}</p>
                <dl className="grid grid-cols-2 gap-4 border-t border-porcelain/10 pt-5 text-sm">
                  <div className="flex flex-col gap-1">
                    <dt className="label-mono text-muted-foreground">Role</dt>
                    <dd className="text-porcelain/80">{p.role.slice(0, 2).join(', ')}</dd>
                  </div>
                  <div className="flex flex-col gap-1">
                    <dt className="label-mono text-muted-foreground">Type</dt>
                    <dd className="text-porcelain/80">
                      {p.type}, {p.year}
                    </dd>
                  </div>
                </dl>
                <CtaLink href={`/portfolio/${p.slug}`} variant="text" className="w-fit text-champagne">
                  Explore Project
                </CtaLink>
              </Reveal>
            </article>
          )
        })}

        <div className="flex justify-center">
          <CtaLink href="/portfolio" variant="outline">
            View All Projects
          </CtaLink>
        </div>
      </div>
    </section>
  )
}
