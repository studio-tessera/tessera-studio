import type { Metadata } from 'next'
import { SplitReveal } from '@/components/motion/split-reveal'
import { Reveal } from '@/components/motion/reveal'
import { SectionLabel } from '@/components/ui/cta-link'
import { EnquiryForm } from '@/components/contact/enquiry-form'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Start a project with Tessera Studio. Tell us about what you are looking to create.',
}

export default function ContactPage() {
  return (
    <main id="main" className="env-contact relative overflow-hidden bg-background text-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[36rem] w-[36rem] bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-gold)_18%,transparent),transparent)]"
      />
      <div className="relative mx-auto grid max-w-7xl gap-20 px-6 pb-32 pt-40 md:grid-cols-12 md:px-10 md:pt-52">
        <div className="flex flex-col gap-10 md:col-span-5">
          <SectionLabel>Contact</SectionLabel>
          <SplitReveal
            as="h1"
            immediate
            delay={0.3}
            text={'Have a project\nin mind?'}
            className="font-serif text-6xl leading-[0.9] tracking-tight md:text-8xl"
          />
          <Reveal className="flex flex-col gap-10">
            <p className="max-w-sm text-pretty leading-relaxed text-muted-foreground">
              Tell us a little about what you&apos;re looking to create. Let&apos;s explore how we can bring it to life.
            </p>
            <div className="flex flex-col gap-2">
              <span className="label-mono text-muted-foreground">Or write directly</span>
              <a href={`mailto:${site.email}`} className="link-underline w-fit font-serif text-3xl">
                {site.email}
              </a>
            </div>
          </Reveal>
        </div>
        <Reveal className="md:col-span-7 md:pt-24">
          <EnquiryForm />
        </Reveal>
      </div>
    </main>
  )
}
