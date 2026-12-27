import { SplitReveal } from '@/components/motion/split-reveal'
import { Reveal } from '@/components/motion/reveal'
import { CtaLink, SectionLabel } from '@/components/ui/cta-link'
import { StudioGoldenCore, StudioMechanicalStage } from '@/components/home/studio-mechanical-stage'

export function StudioIntro() {
  return (
    <StudioMechanicalStage>
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center justify-center px-6 pb-20 pt-28 text-center md:px-10 md:pb-24 md:pt-32">
        <Reveal y={20} className="relative z-10 mb-5 flex justify-center md:mb-6">
          <SectionLabel className="justify-center tracking-[0.28em] text-[#EAD39C]">
            The studio
          </SectionLabel>
        </Reveal>

        {/* Central 3D golden geometric core fused directly behind the main heading */}
        <div className="relative flex min-h-[290px] w-full flex-col items-center justify-center py-10 sm:min-h-[340px] md:min-h-[390px] md:py-16">
          <StudioGoldenCore />

          {/* Controlled dark veil directly behind lettering so every letter stays crisp over bright gold facets */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-6 top-1/2 z-[1] h-[54%] -translate-y-1/2"
            style={{
              background:
                'radial-gradient(ellipse 56% 72% at 50% 50%, rgba(5, 5, 4, 0.86) 0%, rgba(5, 5, 4, 0.62) 48%, rgba(5, 5, 4, 0) 100%)',
            }}
          />

          <div
            className="relative z-10"
            style={{
              filter:
                'drop-shadow(0 3px 14px rgba(0, 0, 0, 1)) drop-shadow(0 0 26px rgba(0, 0, 0, 0.94))',
            }}
          >
            <SplitReveal
              text={'We make\ndigital matter.'}
              className="studio-gold-headline font-luxury text-center text-[2rem] font-medium uppercase leading-[1.22] tracking-[0.12em] sm:text-4xl md:text-[3.1rem] md:tracking-[0.16em] lg:text-[4.25rem] lg:tracking-[0.18em]"
            />
          </div>
        </div>

        {/* Preserved description & CTA cleanly seated in dark obsidian below the core */}
        <Reveal delay={0.12} className="relative z-10 mt-6 flex flex-col items-center gap-8 md:mt-8 md:gap-9">
          <p
            className="font-luxury-sans max-w-[580px] text-pretty text-center text-sm font-light leading-[1.88] tracking-[0.055em] text-[#EAE4D8] md:text-[0.95rem]"
            style={{
              textShadow: '0 2px 14px rgba(0, 0, 0, 0.98), 0 0 24px rgba(0, 0, 0, 0.92)',
            }}
          >
            Tessera is an independent creative studio focused on building thoughtful, visually distinctive and
            functional websites. We bring together design, storytelling and development to create digital experiences
            that communicate a brand&apos;s identity.
          </p>

          <CtaLink
            href="/studio"
            variant="outline"
            className="w-fit border-[#C5A059]/65 bg-[#080807]/75 text-[#F5E6C8] tracking-[0.22em] backdrop-blur-[3px] shadow-[0_10px_32px_rgba(0,0,0,0.72)] hover:border-[#E6C778] hover:bg-[#C5A059]/18 hover:text-[#FBF2DC]"
          >
            Discover the Studio
          </CtaLink>
        </Reveal>
      </div>
    </StudioMechanicalStage>
  )
}
