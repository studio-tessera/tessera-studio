import type { Metadata } from 'next'
import { Hero } from '@/components/home/hero'
import { StudioIntro } from '@/components/home/studio-intro'
import { SelectedWork } from '@/components/home/selected-work'
import { Capabilities } from '@/components/home/capabilities'
import { WhyTessera } from '@/components/home/why-tessera'
import { ProcessTimeline } from '@/components/shared/process-timeline'
import { EnquiryCta } from '@/components/shared/enquiry-cta'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  other: {
    description: site.description,
  },
}

export default function HomePage() {
  return (
    <main id="main">
      <Hero />
      <StudioIntro />
      <SelectedWork />
      <Capabilities />
      <WhyTessera />
      <ProcessTimeline />
      <EnquiryCta />
    </main>
  )
}
