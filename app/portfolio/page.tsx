import type { Metadata } from 'next'
import { Bodoni_Moda, Cormorant_Garamond, Pinyon_Script } from 'next/font/google'
import { PortfolioHero } from '@/components/portfolio/portfolio-hero'
import { PortfolioProcess } from '@/components/portfolio/portfolio-process'
import { PortfolioTools } from '@/components/portfolio/portfolio-tools'
import { PortfolioGallery } from '@/components/portfolio/portfolio-gallery'
import { PortfolioClosingCta } from '@/components/portfolio/portfolio-closing-cta'
import { cn } from '@/lib/utils'
import styles from './portfolio.module.css'

const bodoniModa = Bodoni_Moda({
  subsets: ['latin'],
  weight: '800',
  variable: '--font-portfolio-bodoni',
})

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  weight: '500',
  style: 'italic',
  variable: '--font-portfolio-cormorant',
})

const pinyonScript = Pinyon_Script({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-portfolio-script',
})

export const metadata: Metadata = {
  title: 'Portfolio',
  description: 'Selected work from Tessera Studio: distinctive websites and interactive digital experiences.',
}

export default function PortfolioPage() {
  return (
    <main
      id="main"
      className={cn(styles.page, bodoniModa.variable, cormorantGaramond.variable, pinyonScript.variable)}
    >
      <PortfolioHero />
      <PortfolioProcess />
      <PortfolioTools />
      <section
        aria-labelledby="portfolio-projects-heading"
        className="mx-auto flex max-w-7xl flex-col gap-12 px-6 py-24 md:px-10 md:py-32"
      >
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="flex items-center gap-3 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[#D9BC8C]">
              <span aria-hidden="true" className="size-1.5 rotate-45 bg-[#D9BC8C]" />
              Selected projects
            </p>
            <h2
              id="portfolio-projects-heading"
              className="mt-4 font-serif text-4xl leading-none tracking-tight text-[#F1E6D2] md:text-6xl"
            >
              Work shaped with{' '}
              <span className={cn(styles.fontCalligraphy, 'text-[1.28em] font-normal text-[#D9BC8C]')}>
                intention.
              </span>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-[#F1E6D2]/65">
            Every project begins with a different idea. Every outcome deserves its own identity.
          </p>
        </div>
        <PortfolioGallery />
      </section>
      <PortfolioClosingCta />
    </main>
  )
}
