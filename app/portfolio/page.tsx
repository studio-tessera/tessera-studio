import type { Metadata } from 'next'
import { SplitReveal } from '@/components/motion/split-reveal'
import { Reveal } from '@/components/motion/reveal'
import { SectionLabel } from '@/components/ui/cta-link'
import { PortfolioGallery } from '@/components/portfolio/portfolio-gallery'
import { EnquiryCta } from '@/components/shared/enquiry-cta'

export const metadata: Metadata = {
  title: 'Portfolio',
  description: 'Selected work from Tessera Studio: distinctive websites and interactive digital experiences.',
}

export default function PortfolioPage() {
  return (
    <main id="main" className="env-portfolio bg-background text-foreground">
      <section className="mx-auto flex max-w-7xl flex-col gap-24 px-6 pb-32 pt-40 md:px-10 md:pt-52">
        <header className="flex flex-col gap-10">
          <SectionLabel>Portfolio</SectionLabel>
          <SplitReveal
            as="h1"
            immediate
            delay={0.3}
            text={'Selected work\n/ 2026'}
            className="font-serif text-[18vw] leading-[0.85] tracking-tight md:text-[10rem]"
          />
          <Reveal className="md:ml-[40%]">
            <p className="max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
              Every project begins with a different idea. Every outcome deserves its own identity.
            </p>
          </Reveal>
        </header>
        <PortfolioGallery />
      </section>
      <EnquiryCta heading={'Have a project\nthat belongs here?'} />
    </main>
  )
}
