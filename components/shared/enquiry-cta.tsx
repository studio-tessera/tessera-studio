import Image from 'next/image'
import { SplitReveal } from '@/components/motion/split-reveal'
import { Reveal } from '@/components/motion/reveal'
import { CtaLink } from '@/components/ui/cta-link'

export function EnquiryCta({
  heading = 'Your next idea deserves\na place on the web.',
  body = 'Have a business, brand or idea that deserves a distinctive digital presence? Let’s explore what we can create together.',
}: {
  heading?: string
  body?: string
}) {
  return (
    <section className="relative overflow-hidden bg-obsidian text-porcelain">
      <Image
        src="/images/sculpture.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-35 md:object-right"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-obsidian/40" />
      <div className="relative mx-auto flex max-w-7xl flex-col items-start gap-10 px-6 py-32 md:px-10 md:py-48">
        <SplitReveal
          text={heading}
          className="max-w-5xl font-serif text-5xl leading-[0.95] tracking-tight md:text-8xl"
        />
        <Reveal className="flex flex-col gap-8">
          <p className="max-w-md text-pretty leading-relaxed text-porcelain/70">{body}</p>
          <CtaLink href="/contact" className="w-fit">
            Start a Project
          </CtaLink>
        </Reveal>
      </div>
    </section>
  )
}
