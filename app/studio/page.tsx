import type { Metadata } from 'next'
import { SplitReveal } from '@/components/motion/split-reveal'
import { Reveal } from '@/components/motion/reveal'
import { ParallaxImage } from '@/components/motion/parallax-image'
import { CtaLink, SectionLabel } from '@/components/ui/cta-link'
import { journey, principles } from '@/lib/studio'

export const metadata: Metadata = {
  title: 'Studio',
  description: 'The philosophy, story and principles behind Tessera, an independent creative studio.',
}

export default function StudioPage() {
  return (
    <main id="main" className="env-studio bg-background text-foreground">
      <section className="mx-auto grid max-w-7xl gap-12 px-6 pb-28 pt-40 md:grid-cols-12 md:px-10 md:pt-52">
        <div className="flex flex-col gap-10 md:col-span-9">
          <SectionLabel>01 / The philosophy</SectionLabel>
          <SplitReveal
            as="h1"
            immediate
            delay={0.3}
            text={'Good design\nshould mean\nsomething.'}
            className="font-serif text-6xl leading-[0.88] tracking-tight md:text-[9rem]"
          />
        </div>
        <Reveal className="flex flex-col gap-6 md:col-span-6 md:col-start-6">
          <p className="first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-burgundy text-lg leading-relaxed">
            Tessera began with a simple belief: a website should do more than exist. It should express who a business
            is, guide people with clarity and leave a lasting impression.
          </p>
          <p className="leading-relaxed text-muted-foreground">
            Creativity sets the direction, design gives it form and functionality makes it work. Each project is
            approached as a single piece of a larger picture, a tessera, carefully shaped so the whole feels
            intentional.
          </p>
        </Reveal>
      </section>

      <section className="bg-burgundy text-ivory">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-28 md:grid-cols-12 md:px-10 md:py-36">
          <div className="md:col-span-5">
            <ParallaxImage
              src="/images/studio-desk.webp"
              alt="A quiet studio desk with sketches, paper samples and a laptop in soft daylight"
              reveal="up"
              className="aspect-[4/5] w-full"
              sizes="(min-width: 768px) 40vw, 100vw"
            />
            <p className="label-mono mt-3 text-ivory/60">The studio, in work</p>
          </div>
          <Reveal className="flex flex-col gap-6 md:col-span-6 md:col-start-7">
            <p className="label-mono text-ivory/60">02 / Behind the studio</p>
            <h2 className="font-serif text-5xl leading-tight md:text-7xl">
              An independent <em>creative practice.</em>
            </h2>
            <p className="leading-relaxed text-ivory/80">
              Tessera is led by its founder, a designer and creative developer who works on every project from first
              conversation to final launch. Keeping the studio independent means each website is designed and built by
              the same hands, with direct communication throughout.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-40">
        <SectionLabel>03 / The journey</SectionLabel>
        <SplitReveal text="The journey so far" className="mb-16 mt-8 font-serif text-6xl italic leading-none md:text-8xl" />
        <ol className="relative flex flex-col gap-14 border-l border-burgundy/30 pl-8 md:ml-[25%]">
          {journey.map((j) => (
            <Reveal key={j.title}>
              <li className="relative flex flex-col gap-3">
                <span aria-hidden="true" className="absolute -left-[37px] top-2 size-2.5 rounded-full bg-burgundy" />
                <span className="label-mono text-burgundy">{j.when}</span>
                <h3 className="font-serif text-3xl md:text-4xl">{j.title}</h3>
                <p className="max-w-lg leading-relaxed text-muted-foreground">{j.body}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="border-y border-foreground/10">
        <div className="mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-36">
          <SectionLabel>04 / Principles</SectionLabel>
          <ul className="mt-12 flex flex-col">
            {principles.map((p, i) => (
              <Reveal key={p}>
                <li className="group flex items-baseline justify-between gap-6 border-b border-foreground/10 py-6">
                  <span className="font-serif text-4xl leading-tight transition-colors duration-500 group-hover:text-burgundy md:text-7xl">
                    {i % 2 === 0 ? p : <em>{p}</em>}
                  </span>
                  <span className="label-mono text-muted-foreground">{`${i + 1}/${principles.length}`}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-28 md:grid-cols-12 md:px-10 md:py-40">
        <div className="md:col-span-6">
          <SectionLabel>05 / The future</SectionLabel>
          <SplitReveal text={'What comes\nnext.'} className="mt-8 font-serif text-6xl leading-[0.9] md:text-8xl" />
        </div>
        <Reveal className="flex flex-col gap-8 md:col-span-5 md:col-start-8 md:self-end">
          <p className="text-lg leading-relaxed text-muted-foreground">
            Tessera will keep exploring new creative possibilities: richer interaction, real-time 3D and increasingly
            sophisticated digital experiences, always in service of the businesses and ideas behind them.
          </p>
          <CtaLink href="/contact" className="w-fit">
            Start a Project
          </CtaLink>
        </Reveal>
      </section>
    </main>
  )
}
