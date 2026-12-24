import { SplitReveal } from '@/components/motion/split-reveal'
import { Reveal } from '@/components/motion/reveal'
import { SectionLabel } from '@/components/ui/cta-link'

const reasons = [
  {
    lead: 'Distinctive',
    rest: 'by design',
    body: 'Every project receives its own visual direction, rather than looking like a copy of another website.',
  },
  {
    lead: 'Built around',
    rest: 'your business',
    body: 'Structure, design and functionality are planned around the business’s actual requirements.',
  },
  {
    lead: 'Responsive',
    rest: 'by default',
    body: 'Websites designed to work across desktop, tablet and mobile devices.',
  },
  {
    lead: 'Attention',
    rest: 'to detail',
    body: 'Thoughtful typography, refined layouts, considered interactions and functional execution.',
  },
]

export function WhyTessera() {
  return (
    <section className="env-portfolio bg-background text-foreground">
      <div className="mx-auto flex max-w-7xl flex-col gap-20 px-6 py-28 md:px-10 md:py-40">
        <div className="flex flex-col gap-8">
          <SectionLabel>Why Tessera</SectionLabel>
          <SplitReveal
            text={'Details make\nthe difference.'}
            className="font-serif text-6xl leading-[0.92] tracking-tight md:text-8xl"
          />
        </div>

        <div className="grid gap-x-16 gap-y-20 md:grid-cols-2">
          {reasons.map((r, i) => (
            <Reveal key={r.lead} className={i % 2 === 1 ? 'md:mt-32' : ''}>
              <article className="flex flex-col gap-5 border-t border-foreground/15 pt-6">
                <h3 className="font-serif text-5xl leading-[0.95] tracking-tight md:text-6xl">
                  {r.lead} <em className="text-muted-foreground">{r.rest}</em>
                </h3>
                <p className="max-w-sm leading-relaxed text-muted-foreground">{r.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
