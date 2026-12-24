import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/motion/reveal'
import { cn } from '@/lib/utils'
import styles from '@/app/portfolio/portfolio.module.css'

export function PortfolioClosingCta() {
  return (
    <section
      aria-labelledby="portfolio-cta-heading"
      className={cn('relative overflow-hidden border-t border-[#D9BC8C]/20', styles.closingBackdrop)}
    >
      <div className="relative mx-auto flex max-w-7xl flex-col items-start gap-10 px-6 py-28 md:px-10 md:py-40">
        <Reveal className="flex flex-col gap-6">
          <p className="flex items-center gap-3 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[#D9BC8C]">
            <span aria-hidden="true" className="size-1.5 rotate-45 bg-[#D9BC8C]" />
            Start a conversation
          </p>
          <h2
            id="portfolio-cta-heading"
            className="max-w-4xl font-serif text-6xl leading-[0.95] tracking-tight text-[#F1E6D2] md:text-8xl"
          >
            Let&rsquo;s create something{' '}
            <span className={cn(styles.fontCalligraphy, 'block text-[1.28em] leading-[0.95] font-normal text-[#D9BC8C] sm:inline')}>
              amazing
            </span>
          </h2>
        </Reveal>

        <Reveal className="flex flex-col gap-7" delay={0.1}>
          <p className="max-w-md text-pretty text-base leading-relaxed text-[#F1E6D2]/70">
            Have an idea, brand, or website that deserves a distinctive digital identity? Tell us what you&rsquo;re building.
          </p>
          <Link
            href="/contact"
            className="group inline-flex w-fit items-center gap-3 border border-[#D9BC8C] bg-[#D9BC8C] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B0708] transition-colors duration-300 hover:bg-[#F1E6D2]"
          >
            <span>Contact</span>
            <ArrowUpRight
              className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
