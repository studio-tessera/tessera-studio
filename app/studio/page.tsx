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
    <main id="main" className="env-home overflow-x-clip bg-[#080808] text-porcelain">
      {/* 01 / The philosophy — Architectural Monograph Opening */}
      <section className="relative overflow-hidden bg-[#080808]">
        {/* Soft upper warm-gold studio ambient haze */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: [
              'radial-gradient(ellipse 56% 42% at 68% 22%, rgba(197, 160, 89, 0.11) 0%, transparent 72%)',
              'linear-gradient(90deg, rgba(197, 160, 89, 0.025) 1px, transparent 1px)',
            ].join(', '),
            backgroundSize: '100% 100%, 112px 100%',
          }}
        />

        {/* Minimalist abstract hairline tessera motif (pure architectural geometry, zero gears) */}
        <svg
          viewBox="0 0 420 420"
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 top-24 hidden size-[380px] text-[#C5A059]/[0.12] md:block lg:right-4 lg:size-[460px]"
          fill="none"
        >
          <rect x="110" y="110" width="200" height="200" stroke="currentColor" strokeWidth="0.7" transform="rotate(45 210 210)" />
          <rect x="148" y="148" width="124" height="124" stroke="currentColor" strokeWidth="0.6" transform="rotate(45 210 210)" />
          <rect x="64" y="64" width="292" height="292" stroke="currentColor" strokeWidth="0.45" strokeDasharray="3 10" />
          <line x1="210" y1="0" x2="210" y2="420" stroke="currentColor" strokeWidth="0.4" strokeOpacity="0.55" />
          <line x1="0" y1="210" x2="420" y2="210" stroke="currentColor" strokeWidth="0.4" strokeOpacity="0.55" />
          <circle cx="210" cy="210" r="3" fill="currentColor" />
        </svg>

        <div className="relative z-10 mx-auto grid max-w-7xl gap-14 px-6 pb-28 pt-40 md:grid-cols-12 md:px-10 md:pb-36 md:pt-52">
          <div className="flex flex-col gap-10 md:col-span-10">
            <SectionLabel className="tracking-[0.26em] text-[#DFC488]">01 / The philosophy</SectionLabel>
            <SplitReveal
              as="h1"
              immediate
              delay={0.3}
              text={'Good design\nshould mean\nsomething.'}
              className="font-serif text-5xl leading-[0.9] tracking-tight text-[#F3ECE0] sm:text-7xl md:text-8xl lg:text-[8.5rem]"
            />
          </div>

          <Reveal className="flex flex-col gap-7 border-t border-[#C5A059]/25 pt-8 md:col-span-6 md:col-start-6">
            <p className="text-lg leading-relaxed text-[#E7E0D2] first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-[#D4AF37]">
              Tessera began with a simple belief: a website should do more than exist. It should express who a business
              is, guide people with clarity and leave a lasting impression.
            </p>
            <p className="leading-relaxed text-[#B2A999]">
              Creativity sets the direction, design gives it form and functionality makes it work. Each project is
              approached as a single piece of a larger picture, a tessera, carefully shaped so the whole feels
              intentional.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 02 / Behind the studio — Smoked-Charcoal Atelier Feature */}
      <section className="relative border-y border-[#C5A059]/22 bg-[#0F0E0B] text-porcelain">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 48% 58% at 78% 48%, rgba(197, 160, 89, 0.08) 0%, transparent 72%)',
          }}
        />

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 px-6 py-28 md:grid-cols-12 md:px-10 md:py-36">
          <div className="md:col-span-5">
            {/* Architectural corner-bracket plate framing the studio photograph */}
            <div className="relative p-3 md:p-4">
              <span aria-hidden="true" className="pointer-events-none absolute left-0 top-0 size-5 border-l border-t border-[#C5A059]/60" />
              <span aria-hidden="true" className="pointer-events-none absolute right-0 top-0 size-5 border-r border-t border-[#C5A059]/60" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 size-5 border-b border-l border-[#C5A059]/60" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 size-5 border-b border-r border-[#C5A059]/60" />
              <ParallaxImage
                src="/images/studio-desk.webp"
                alt="A quiet studio desk with sketches, paper samples and a laptop in soft daylight"
                reveal="up"
                className="aspect-[4/5] w-full"
                sizes="(min-width: 768px) 40vw, 100vw"
              />
            </div>
            <p className="label-mono mt-4 flex items-center justify-between text-[#C5A059]/80">
              <span>The studio, in work</span>
              <span aria-hidden="true" className="h-px w-10 bg-[#C5A059]/35" />
            </p>
          </div>

          <Reveal className="flex flex-col gap-7 md:col-span-6 md:col-start-7">
            <SectionLabel className="tracking-[0.26em] text-[#DFC488]">02 / Behind the studio</SectionLabel>
            <h2 className="font-serif text-4xl leading-[1.04] tracking-tight text-[#F3ECE0] sm:text-5xl md:text-7xl">
              An independent{' '}
              <em className="bg-gradient-to-b from-[#FBF1DA] via-[#E8CC8E] to-[#C5A059] bg-clip-text text-transparent">
                creative practice.
              </em>
            </h2>
            <p className="max-w-lg border-l border-[#C5A059]/30 pl-6 leading-relaxed text-[#C6BDAE]">
              Tessera is led by its founder, a designer and creative developer who works on every project from first
              conversation to final launch. Keeping the studio independent means each website is designed and built by
              the same hands, with direct communication throughout.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 03 / The journey — Gold-Spined Editorial Chronicle */}
      <section className="relative bg-[#080808]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 46% 34% at 22% 18%, rgba(197, 160, 89, 0.08) 0%, transparent 72%)',
          }}
        />
        <div className="relative z-10 mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-40">
          <SectionLabel className="tracking-[0.26em] text-[#DFC488]">03 / The journey</SectionLabel>
          <SplitReveal
            text="The journey so far"
            className="mb-16 mt-8 font-serif text-5xl italic leading-none text-[#F3ECE0] sm:text-6xl md:text-8xl"
          />

          <ol className="relative flex flex-col gap-12 border-l border-[#C5A059]/30 pl-9 md:ml-[24%] md:pl-12">
            {journey.map((j, i) => (
              <Reveal key={j.title}>
                <li className="group relative flex flex-col gap-3 rounded-sm border border-[#C5A059]/12 bg-[#0E0D0B]/70 p-6 transition-colors duration-500 hover:border-[#C5A059]/38 hover:bg-[#12100D] md:p-8">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[42px] top-8 size-[11px] rotate-45 border border-[#D4AF37] bg-[#080808] transition-colors duration-500 group-hover:bg-[#C5A059] md:-left-[54px]"
                  />
                  <div className="flex items-center justify-between gap-4">
                    <span className="label-mono text-[#D4AF37]">{j.when}</span>
                    <span aria-hidden="true" className="font-luxury text-sm tracking-[0.2em] text-[#C5A059]/35">
                      {`0${i + 1}`}
                    </span>
                  </div>
                  <h3 className="font-serif text-3xl text-[#F3ECE0] md:text-4xl">{j.title}</h3>
                  <p className="max-w-lg leading-relaxed text-[#B2A999]">{j.body}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 04 / Principles — Monumental Typographic Index */}
      <section className="relative border-y border-[#C5A059]/22 bg-[#0C0B09]">
        <div className="mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-36">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <SectionLabel className="tracking-[0.26em] text-[#DFC488]">04 / Principles</SectionLabel>
            <span aria-hidden="true" className="label-mono text-[#C5A059]/60">{`01 — 0${principles.length}`}</span>
          </div>

          <ul className="mt-12 flex flex-col border-t border-[#C5A059]/18">
            {principles.map((p, i) => (
              <Reveal key={p}>
                <li className="group relative flex items-baseline justify-between gap-6 border-b border-[#C5A059]/18 py-7 transition-colors duration-500 hover:bg-[#13110D]/75 md:px-4 md:py-9">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-[#C5A059] via-[#F5E4B6] to-transparent transition-transform duration-700 ease-out group-hover:scale-x-100"
                  />
                  <span className="font-serif text-3xl leading-tight text-[#F3ECE0] transition-all duration-500 group-hover:translate-x-2 group-hover:text-[#F0D89B] sm:text-5xl md:text-7xl">
                    {i % 2 === 0 ? p : <em className="text-[#DFC488]">{p}</em>}
                  </span>
                  <span className="label-mono shrink-0 text-[#C5A059]/70 transition-colors duration-500 group-hover:text-[#F5E4B6]">
                    {`${i + 1}/${principles.length}`}
                  </span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 05 / The future — Minimal Closing Vista */}
      <section className="relative overflow-hidden bg-[#080808]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 52% 48% at 50% 100%, rgba(197, 160, 89, 0.11) 0%, transparent 72%)',
          }}
        />
        <div className="relative z-10 mx-auto grid max-w-7xl gap-10 px-6 py-28 md:grid-cols-12 md:px-10 md:py-40">
          <div className="md:col-span-6">
            <SectionLabel className="tracking-[0.26em] text-[#DFC488]">05 / The future</SectionLabel>
            <SplitReveal
              text={'What comes\nnext.'}
              className="mt-8 font-serif text-5xl leading-[0.9] tracking-tight text-[#F3ECE0] sm:text-6xl md:text-8xl"
            />
          </div>
          <Reveal className="flex flex-col gap-8 border-t border-[#C5A059]/25 pt-8 md:col-span-5 md:col-start-8 md:self-end md:border-l md:border-t-0 md:pl-8 md:pt-0">
            <p className="text-lg leading-relaxed text-[#C6BDAE]">
              Tessera will keep exploring new creative possibilities: richer interaction, real-time 3D and increasingly
              sophisticated digital experiences, always in service of the businesses and ideas behind them.
            </p>
            <CtaLink
              href="/contact"
              variant="outline"
              className="w-fit border-[#C5A059]/60 bg-[#0D0C0A] text-[#F5E6C8] tracking-[0.22em] hover:border-[#D4AF37] hover:bg-[#C5A059]/14 hover:text-[#FBF2DC]"
            >
              Start a Project
            </CtaLink>
          </Reveal>
        </div>
      </section>
    </main>
  )
}
