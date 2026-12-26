import { SplitReveal } from '@/components/motion/split-reveal'
import { Reveal } from '@/components/motion/reveal'
import { CtaLink, SectionLabel } from '@/components/ui/cta-link'
import { StudioClockworkFrame } from '@/components/home/noir-clockwork-background'

export function StudioIntro() {
  return (
    <section className="relative flex min-h-[90svh] items-center justify-center bg-transparent text-porcelain overflow-visible">
      <StudioClockworkFrame />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center justify-center px-6 py-36 text-center md:px-10 md:py-48">
        <Reveal y={20} className="mb-8 flex justify-center">
          <SectionLabel className="justify-center text-[#DFC488] tracking-[0.26em]">The studio</SectionLabel>
        </Reveal>

        <SplitReveal
          text={'We make\ndigital matter.'}
          className="studio-gold-headline font-luxury text-center text-3xl font-medium uppercase leading-[1.22] tracking-[0.12em] sm:text-4xl md:text-[3.05rem] md:tracking-[0.15em] lg:text-[4.35rem] lg:tracking-[0.17em]"
        />

        <Reveal delay={0.12} className="mt-10 flex flex-col items-center gap-10">
          <p className="font-luxury-sans max-w-[580px] text-pretty text-center text-sm font-light leading-[1.9] tracking-[0.06em] text-[#D8D4CC] md:text-[0.95rem]">
            Tessera is an independent creative studio focused on building thoughtful, visually distinctive and
            functional websites. We bring together design, storytelling and development to create digital experiences
            that communicate a brand&apos;s identity.
          </p>

          <CtaLink
            href="/studio"
            variant="outline"
            className="w-fit border-[#C5A059]/55 text-[#F5E6C8] tracking-[0.22em] hover:border-[#D4AF37] hover:bg-[#C5A059]/12 hover:text-[#F5E6C8]"
          >
            Discover the Studio
          </CtaLink>
        </Reveal>
      </div>
    </section>
  )
}
