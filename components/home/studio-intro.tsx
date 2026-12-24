import { SplitReveal } from '@/components/motion/split-reveal'
import { Reveal } from '@/components/motion/reveal'
import { ParallaxImage } from '@/components/motion/parallax-image'
import { CtaLink, SectionLabel } from '@/components/ui/cta-link'

export function StudioIntro() {
  return (
    <section className="env-portfolio bg-background text-foreground">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 py-28 md:grid-cols-12 md:px-10 md:py-40">
        <div className="flex flex-col gap-10 md:col-span-7">
          <SectionLabel>The studio</SectionLabel>
          <SplitReveal
            text={'We make\ndigital matter.'}
            className="font-serif text-6xl leading-[0.92] tracking-tight md:text-8xl lg:text-[8.5rem]"
          />
          <Reveal className="flex flex-col gap-8 md:ml-[30%]">
            <p className="max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
              Tessera is an independent creative studio focused on building thoughtful, visually distinctive and
              functional websites. We bring together design, storytelling and development to create digital experiences
              that communicate a brand&apos;s identity.
            </p>
            <CtaLink href="/studio" variant="text" className="w-fit">
              Discover the Studio
            </CtaLink>
          </Reveal>
        </div>
        <div className="flex flex-col gap-4 md:col-span-5 md:pt-24">
          <ParallaxImage
            src="/images/geometry-porcelain.webp"
            alt="Abstract porcelain and brass geometric forms casting soft shadows"
            className="aspect-[4/5] w-full"
            sizes="(min-width: 768px) 40vw, 100vw"
          />
          <p className="label-mono flex justify-between text-muted-foreground">
            <span>Study in form</span>
            <span>Fig. 01</span>
          </p>
        </div>
      </div>
    </section>
  )
}
