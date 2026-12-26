import { Hero } from '@/components/home/hero'
import { StudioIntro } from '@/components/home/studio-intro'
import { SelectedWork } from '@/components/home/selected-work'
import { NoirClockworkBackground } from '@/components/home/noir-clockwork-background'
import { Capabilities } from '@/components/home/capabilities'
import { WhyTessera } from '@/components/home/why-tessera'
import { ProcessTimeline } from '@/components/shared/process-timeline'
import { EnquiryCta } from '@/components/shared/enquiry-cta'

export default function HomePage() {
  return (
    <main id="main">
      <Hero />
      <div className="relative isolate overflow-x-clip bg-[#080808]">
        <NoirClockworkBackground />
        <StudioIntro />
        <SelectedWork />
      </div>
      <Capabilities />
      <WhyTessera />
      <ProcessTimeline />
      <EnquiryCta />
    </main>
  )
}
