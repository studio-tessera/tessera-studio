import Image from 'next/image'
import type { Project } from '@/lib/projects'
import { SplitReveal } from '@/components/motion/split-reveal'
import { Reveal } from '@/components/motion/reveal'
import { ParallaxImage } from '@/components/motion/parallax-image'
import { LiveCta, NextProject, ProjectMeta } from './case-parts'

const decisions = [
  {
    title: 'An editorial menu',
    body: 'Dishes are presented like the pages of a printed menu, with generous spacing and serif typography so the food remains the focus.',
  },
  {
    title: 'A restrained palette',
    body: 'Deep burgundy and warm ivory echo the atmosphere of an evening dining room rather than a bright, generic restaurant template.',
  },
  {
    title: 'Photography first',
    body: 'Large, warmly lit imagery carries the mood of each section, with interface elements kept quiet around it.',
  },
]

const features = [
  'Menu presentation organised by course',
  'Reservation enquiry pathway',
  'Location, opening hours and contact details',
  'Responsive navigation for mobile visitors',
  'Considered scroll-based entrance animations',
]

export function SavoreCase({ project }: { project: Project }) {
  const [desktop, detail, mobile] = project.gallery
  return (
    <main id="main" className="env-savore bg-background text-foreground">
      <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-burgundy text-ivory">
        <Image src={project.cover.src} alt={project.cover.alt} fill priority sizes="100vw" className="object-cover opacity-70" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-burgundy via-burgundy/30 to-transparent" />
        <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 pb-14 md:px-10">
          <p className="label-mono text-ivory/70">{`Case study ${project.index} / ${project.category}`}</p>
          <SplitReveal
            as="h1"
            immediate
            delay={0.3}
            text={project.title}
            className="font-serif text-[26vw] italic leading-[0.8] tracking-tight md:text-[14rem]"
          />
          <ProjectMeta project={project} className="text-ivory" />
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-14 px-6 py-28 md:grid-cols-12 md:px-10 md:py-40">
        <p className="label-mono text-muted-foreground md:col-span-3">Introduction</p>
        <Reveal className="flex flex-col gap-8 md:col-span-8">
          <p className="font-serif text-4xl leading-tight tracking-tight md:text-6xl">
            A digital destination for a contemporary dining experience.
          </p>
          <p className="max-w-xl leading-relaxed text-muted-foreground">
            {project.summary} Savorè is a {project.type.toLowerCase()} created by Tessera to explore how a restaurant
            website can feel as considered as the meal itself.
          </p>
        </Reveal>
      </section>

      <section className="border-y border-foreground/10">
        <div className="mx-auto grid max-w-7xl md:grid-cols-2">
          <Reveal className="flex flex-col gap-6 border-foreground/10 px-6 py-20 md:border-r md:px-10">
            <p className="label-mono text-burgundy-soft">Objective</p>
            <h2 className="font-serif text-4xl leading-tight md:text-5xl">Translate atmosphere into an interface.</h2>
            <p className="leading-relaxed text-muted-foreground">
              Give visitors a sense of the dining room before they arrive, while making menus, hours and enquiries
              simple to find on any device.
            </p>
          </Reveal>
          <Reveal className="flex flex-col gap-6 px-6 py-20 md:px-10">
            <p className="label-mono text-burgundy-soft">Creative direction</p>
            <h2 className="font-serif text-4xl leading-tight md:text-5xl">Quiet luxury, served warm.</h2>
            <p className="leading-relaxed text-muted-foreground">
              Elegant editorial typography, rich food photography and a burgundy-and-ivory palette inspired by
              candlelit tables and linen.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-40">
        <SplitReveal text="Design decisions" className="mb-16 font-serif text-6xl italic leading-none md:text-8xl" />
        <ol className="flex flex-col">
          {decisions.map((d, i) => (
            <Reveal key={d.title}>
              <li className="grid gap-4 border-t border-foreground/10 py-10 md:grid-cols-12">
                <span className="font-serif text-3xl italic text-burgundy-soft md:col-span-2">{`${['i', 'ii', 'iii'][i]}.`}</span>
                <h3 className="font-serif text-3xl md:col-span-4">{d.title}</h3>
                <p className="leading-relaxed text-muted-foreground md:col-span-6">{d.body}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="bg-burgundy py-24 text-ivory md:py-36">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 md:px-10">
          <p className="label-mono text-ivory/60">Interface showcase</p>
          <ParallaxImage src={desktop.src} alt={desktop.alt} className="aspect-[16/10] w-full" sizes="100vw" />
          <div className="grid gap-10 md:grid-cols-12">
            <ParallaxImage src={detail.src} alt={detail.alt} reveal="left" className="aspect-[4/3] md:col-span-7" />
            <Reveal className="flex flex-col gap-6 md:col-span-5 md:self-center">
              <h2 className="font-serif text-4xl leading-tight md:text-5xl">Functional features</h2>
              <ul className="flex flex-col">
                {features.map((f) => (
                  <li key={f} className="border-t border-ivory/15 py-4 leading-relaxed text-ivory/80">
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-28 md:grid-cols-12 md:px-10 md:py-40">
        <div className="md:col-span-5 md:col-start-2">
          <ParallaxImage src={mobile.src} alt={mobile.alt} reveal="up" className="aspect-[3/4] w-full" sizes="(min-width: 768px) 40vw, 100vw" />
        </div>
        <Reveal className="flex flex-col gap-6 md:col-span-5">
          <p className="label-mono text-burgundy-soft">Responsive presentation</p>
          <h2 className="font-serif text-5xl leading-tight md:text-6xl">
            The same evening, <em>in the palm of a hand.</em>
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            Layouts recompose for smaller screens so menus remain legible and the reservation enquiry is always within
            reach.
          </p>
          <LiveCta project={project} />
        </Reveal>
      </section>

      <NextProject project={project} />
    </main>
  )
}
