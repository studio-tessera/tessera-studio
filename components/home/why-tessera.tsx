import { SplitReveal } from '@/components/motion/split-reveal'
import { Reveal } from '@/components/motion/reveal'
import { SectionLabel } from '@/components/ui/cta-link'

const reasons = [
  {
    numeral: 'I',
    lead: 'Distinctive',
    rest: 'by design',
    body: 'Every project receives its own visual direction, rather than looking like a copy of another website.',
  },
  {
    numeral: 'II',
    lead: 'Built around',
    rest: 'your business',
    body: 'Structure, design and functionality are planned around the business’s actual requirements.',
  },
  {
    numeral: 'III',
    lead: 'Responsive',
    rest: 'by default',
    body: 'Websites designed to work across desktop, tablet and mobile devices.',
  },
  {
    numeral: 'IV',
    lead: 'Attention',
    rest: 'to detail',
    body: 'Thoughtful typography, refined layouts, considered interactions and functional execution.',
  },
]

export function WhyTessera() {
  return (
    <section className="env-home relative overflow-x-clip border-t border-[#C5A059]/18 bg-[#0C0B09] text-porcelain">
      {/* Subtle warm central ambient wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: [
            'radial-gradient(ellipse 46% 36% at 50% 18%, rgba(212, 175, 55, 0.08) 0%, transparent 72%)',
            'radial-gradient(ellipse 52% 40% at 50% 88%, rgba(197, 160, 89, 0.06) 0%, transparent 74%)',
          ].join(', '),
        }}
      />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-20 px-6 py-28 md:gap-28 md:px-10 md:py-40">
        {/* Centered Regal Editorial Header flanked by brass drafting rules */}
        <div className="flex flex-col items-center gap-8 text-center">
          <div className="flex w-full max-w-md items-center justify-center gap-5">
            <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C5A059]/45" />
            <SectionLabel className="shrink-0 tracking-[0.26em] text-[#DFC488]">Why Tessera</SectionLabel>
            <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C5A059]/45" />
          </div>

          <SplitReveal
            text={'Details make\nthe difference.'}
            className="font-serif text-5xl leading-[0.94] tracking-tight text-[#F3ECE0] sm:text-6xl md:text-7xl lg:text-[5.75rem]"
          />
        </div>

        {/* Staggered Two-Column Manifesto Spread with central golden architectural monolith line */}
        <div className="relative grid gap-x-20 gap-y-16 md:grid-cols-2 lg:gap-x-28">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-1/2 top-4 hidden w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#C5A059]/28 to-transparent md:block"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 hidden size-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-[#C5A059]/55 bg-[#0C0B09] md:block"
          />

          {reasons.map((r, i) => (
            <Reveal key={r.lead} className={i % 2 === 1 ? 'md:mt-28' : ''}>
              <article className="group relative flex flex-col gap-6 border-t border-[#C5A059]/30 pt-8 transition-colors duration-500 hover:border-[#E5C982]/65">
                {/* Tiny corner registration square on top-left */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-[3px] left-0 size-[5px] rotate-45 bg-[#C5A059]/75 transition-transform duration-500 group-hover:scale-125"
                />

                {/* Oversized quiet watermark Roman numeral */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2 top-3 select-none font-luxury text-6xl tracking-[0.12em] text-[#C5A059]/[0.07] transition-colors duration-700 group-hover:text-[#D4AF37]/[0.14] md:text-7xl"
                >
                  {r.numeral}
                </span>

                <span className="label-mono text-[#C5A059]/90">{`Pillar ${r.numeral}`}</span>

                <h3 className="font-serif text-4xl leading-[0.98] tracking-tight text-[#F3ECE0] sm:text-5xl md:text-6xl">
                  {r.lead}{' '}
                  <em className="bg-gradient-to-b from-[#FBF1DA] via-[#E8CC8E] to-[#C5A059] bg-clip-text text-transparent">
                    {r.rest}
                  </em>
                </h3>

                <p className="max-w-sm border-l border-[#C5A059]/20 pl-5 leading-relaxed text-[#B9B0A0] transition-colors duration-500 group-hover:border-[#D4AF37]/60">
                  {r.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
