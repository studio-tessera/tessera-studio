import type { Metadata } from 'next'
import { Plus } from 'lucide-react'
import { services, deliverables, faqs } from '@/lib/services'
import { SplitReveal } from '@/components/motion/split-reveal'
import { Reveal } from '@/components/motion/reveal'
import { SectionLabel } from '@/components/ui/cta-link'
import { ProcessTimeline } from '@/components/shared/process-timeline'
import { EnquiryCta } from '@/components/shared/enquiry-cta'

export const metadata: Metadata = {
  title: 'Services',
  description: 'Business websites, e-commerce, landing pages and custom interactive websites by Tessera Studio.',
}

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3 border-t border-border pt-4">
      <h4 className="label-mono text-gold">{label}</h4>
      <div className="text-sm leading-relaxed text-muted-foreground">{children}</div>
    </div>
  )
}

function List({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-col gap-1.5">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  )
}

export default function ServicesPage() {
  return (
    <main id="main" className="env-services bg-background text-foreground">
      <section className="blueprint-grid">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 pb-28 pt-40 md:px-10 md:pt-52">
          <SectionLabel>Services</SectionLabel>
          <SplitReveal
            as="h1"
            immediate
            delay={0.3}
            text={'Digital solutions,\ndesigned around\nyour business.'}
            className="font-serif text-6xl leading-[0.9] tracking-tight md:text-9xl"
          />
          <nav aria-label="Services" className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
            {services.map((s, i) => (
              <a key={s.id} href={`#${s.id}`} className="label-mono link-underline text-champagne">
                {`0${i + 1} ${s.title}`}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {services.map((s, i) => (
        <section key={s.id} id={s.id} className="scroll-mt-24 border-t border-border">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-12 md:px-10 md:py-32">
            <div className="flex flex-col gap-6 md:sticky md:top-28 md:col-span-5 md:self-start">
              <span className="font-mono text-7xl text-navy-line md:text-9xl" aria-hidden="true">{`0${i + 1}`}</span>
              <h2 className="font-serif text-5xl leading-none tracking-tight md:text-6xl">{s.title}</h2>
              <p className="max-w-sm text-lg leading-relaxed text-muted-foreground">{s.lede}</p>
            </div>
            <Reveal stagger={0.06} className="grid gap-8 sm:grid-cols-2 md:col-span-7">
              <Detail label="What it includes">
                <List items={s.includes} />
              </Detail>
              <Detail label="Who it suits">
                <p>{s.suitable}</p>
              </Detail>
              <Detail label="Potential functionality">
                <List items={s.functionality} />
              </Detail>
              <Detail label="Design possibilities">
                <p>{s.design}</p>
              </Detail>
              <div className="sm:col-span-2">
                <Detail label="What you receive">
                  <p className="font-serif text-2xl leading-snug text-foreground">{s.receives}</p>
                </Detail>
              </div>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="blueprint-grid border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-14 px-6 py-28 md:px-10 md:py-36">
          <SplitReveal
            text={'What goes into\nyour website?'}
            className="font-serif text-5xl leading-[0.95] tracking-tight md:text-8xl"
          />
          <Reveal stagger={0.05} className="grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-4">
            {deliverables.map((d, i) => (
              <div key={d} className="flex min-h-40 flex-col justify-between gap-6 border-b border-r border-border p-6">
                <span className="label-mono text-gold">{`D.${String(i + 1).padStart(2, '0')}`}</span>
                <span className="font-serif text-2xl leading-tight">{d}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <ProcessTimeline />

      <section className="border-t border-border">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-28 md:grid-cols-12 md:px-10 md:py-36">
          <div className="flex flex-col gap-6 md:col-span-4">
            <SectionLabel>FAQ</SectionLabel>
            <h2 className="font-serif text-5xl leading-none tracking-tight md:text-6xl">Questions, answered.</h2>
          </div>
          <div className="flex flex-col border-t border-border md:col-span-8">
            {faqs.map((f) => (
              <details key={f.q} className="group border-b border-border">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-serif text-2xl leading-snug md:text-3xl [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus className="size-5 shrink-0 text-gold transition-transform duration-500 group-open:rotate-45" aria-hidden="true" />
                </summary>
                <p className="max-w-2xl pb-8 leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <EnquiryCta heading={'Ready to shape\nyour website?'} />
    </main>
  )
}
