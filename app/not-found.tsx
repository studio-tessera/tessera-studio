import { CtaLink } from '@/components/ui/cta-link'
import { Emblem } from '@/components/brand/emblem'

export default function NotFound() {
  return (
    <main id="main" className="flex min-h-[100svh] flex-col items-center justify-center gap-8 bg-obsidian px-6 text-center text-porcelain">
      <Emblem className="size-14 text-gold" />
      <p className="label-mono text-stone">Error 404</p>
      <h1 className="max-w-3xl text-balance font-serif text-6xl leading-[0.95] md:text-8xl">
        This piece is <em className="text-gold-metal">missing.</em>
      </h1>
      <p className="max-w-sm leading-relaxed text-porcelain/60">The page you were looking for has moved or never existed.</p>
      <CtaLink href="/">Return Home</CtaLink>
    </main>
  )
}
