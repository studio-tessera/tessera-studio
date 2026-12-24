import Image from 'next/image'
import type { Project } from '@/lib/projects'
import { SplitReveal } from '@/components/motion/split-reveal'
import { Reveal } from '@/components/motion/reveal'
import { ParallaxImage } from '@/components/motion/parallax-image'
import { LiveCta, NextProject, ProjectMeta } from './case-parts'

const identity = [
  { name: 'Void', role: 'Background', swatch: 'bg-background' },
  { name: 'Signal violet', role: 'Primary accent', swatch: 'bg-violet' },
  { name: 'Relic gold', role: 'Highlights', swatch: 'bg-gold' },
  { name: 'Haze', role: 'Text', swatch: 'bg-foreground' },
]

const interactions = [
  { k: 'Library', v: 'Browse the game collection with hover previews and clear entry points.' },
  { k: 'Play', v: 'Games run directly in the browser, with no downloads or installs.' },
  { k: 'Atmosphere', v: 'Ambient motion and lighting give each screen a cinematic sense of depth.' },
  { k: 'Touch', v: 'Controls and layouts adapt for tablet play in landscape orientation.' },
]

export function NexusCase({ project }: { project: Project }) {
  const [desktop, tablet] = project.gallery
  return (
    <main id="main" className="env-nexus bg-background text-foreground">
      <section className="relative flex min-h-[100svh] items-center overflow-hidden">
        <Image src={project.cover.src} alt={project.cover.alt} fill priority sizes="100vw" className="object-cover opacity-60" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background" />
        <div className="relative mx-auto flex w-full max-w-7xl flex-col items-center gap-10 px-6 pt-24 text-center md:px-10">
          <p className="label-mono text-gold">{`Case study ${project.index} // ${project.category}`}</p>
          <SplitReveal
            as="h1"
            immediate
            delay={0.3}
            text={project.title.toUpperCase()}
            className="font-sans text-[15vw] font-extrabold leading-[0.85] tracking-[-0.04em] md:text-[10rem]"
          />
          <p className="label-mono border border-gold/40 px-4 py-2 text-gold">{project.type}</p>
        </div>
      </section>

      <section className="mx-auto flex max-w-7xl flex-col gap-16 px-6 py-28 md:px-10 md:py-40">
        <ProjectMeta project={project} />
        <div className="grid gap-12 md:grid-cols-2">
          <Reveal className="flex flex-col gap-6">
            <p className="label-mono text-violet">Overview</p>
            <p className="text-2xl leading-relaxed md:text-3xl">{project.summary}</p>
          </Reveal>
          <Reveal className="flex flex-col gap-6 md:pt-24">
            <p className="label-mono text-violet">Concept & objectives</p>
            <p className="leading-relaxed text-muted-foreground">
              Nexus Arcade is an independent concept exploring how a games website could feel less like a directory and
              more like entering a place. The aim was an environment that is atmospheric yet fast to navigate, where
              every game is one step away.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6 py-24 md:px-10">
          <SplitReveal text="Visual identity" className="font-sans text-5xl font-extrabold tracking-tight md:text-7xl" />
          <ul className="grid grid-cols-2 gap-px bg-foreground/10 md:grid-cols-4">
            {identity.map((c) => (
              <li key={c.name} className="flex flex-col gap-4 bg-background p-6">
                <span aria-hidden="true" className={`block aspect-square w-full ${c.swatch} ring-1 ring-foreground/10`} />
                <span className="font-semibold">{c.name}</span>
                <span className="label-mono text-muted-foreground">{c.role}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto flex max-w-7xl flex-col gap-12 px-6 py-28 md:px-10 md:py-40">
        <div className="flex flex-col gap-4">
          <p className="label-mono text-gold">Interface design / Game collection</p>
          <h2 className="max-w-3xl font-sans text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
            A library that feels like a lobby.
          </h2>
        </div>
        <ParallaxImage src={desktop.src} alt={desktop.alt} className="aspect-[16/10] w-full ring-1 ring-violet/30" sizes="100vw" />
      </section>

      <section className="mx-auto grid max-w-7xl gap-16 px-6 pb-28 md:grid-cols-12 md:px-10 md:pb-40">
        <div className="md:col-span-5">
          <h2 className="mb-10 font-sans text-4xl font-extrabold tracking-tight md:text-5xl">Interactive features</h2>
          <dl className="flex flex-col">
            {interactions.map((i) => (
              <Reveal key={i.k}>
                <div className="grid grid-cols-[7rem_1fr] gap-4 border-t border-foreground/10 py-6">
                  <dt className="label-mono text-gold">{i.k}</dt>
                  <dd className="leading-relaxed text-muted-foreground">{i.v}</dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
        <div className="flex flex-col gap-8 md:col-span-6 md:col-start-7">
          <ParallaxImage src={tablet.src} alt={tablet.alt} reveal="right" className="aspect-[4/3] w-full" sizes="(min-width: 768px) 50vw, 100vw" />
          <Reveal className="flex flex-col gap-6">
            <p className="label-mono text-violet">Desktop & iPad</p>
            <p className="leading-relaxed text-muted-foreground">
              Designed for large displays and adapted for tablet, keeping the atmosphere intact while controls remain
              comfortable to use.
            </p>
            <LiveCta project={project} />
          </Reveal>
        </div>
      </section>

      <NextProject project={project} />
    </main>
  )
}
