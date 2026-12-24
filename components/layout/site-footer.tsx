'use client'

import Link from 'next/link'
import { ArrowUp } from 'lucide-react'
import { Emblem, Wordmark } from '@/components/brand/emblem'
import { navLinks, serviceLinks, site } from '@/lib/site'
import { scrollToTop } from '@/components/motion/smooth-scroll'

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-obsidian text-porcelain">
      <div className="mx-auto flex max-w-7xl flex-col gap-16 px-6 pb-10 pt-24 md:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="flex flex-col gap-6 md:col-span-5">
            <Link href="/" className="flex items-center gap-3" aria-label="Tessera Studio, home">
              <Emblem className="size-9" />
              <Wordmark />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-porcelain/60">
              An independent creative studio designing and developing distinctive websites and thoughtful digital
              experiences.
            </p>
            <a href={`mailto:${site.email}`} className="link-underline w-fit font-serif text-2xl text-champagne">
              {site.email}
            </a>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <p className="label-mono mb-5 text-stone">Navigate</p>
            <ul className="flex flex-col gap-3 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-underline text-porcelain/80 hover:text-porcelain">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="label-mono mb-5 text-stone">Services</p>
            <ul className="flex flex-col gap-3 text-sm">
              {serviceLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-underline text-porcelain/80 hover:text-porcelain">
                    {l.label}
                  </Link>
                </li>
              ))}
              {site.socials.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-underline">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex md:col-span-1 md:justify-end">
            <button
              type="button"
              onClick={scrollToTop}
              className="group flex size-12 items-center justify-center border border-porcelain/20 transition-colors hover:border-gold"
            >
              <ArrowUp className="size-4 transition-transform duration-500 group-hover:-translate-y-1" aria-hidden="true" />
              <span className="sr-only">Back to top</span>
            </button>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="select-none font-serif text-[18vw] leading-[0.8] tracking-tight text-porcelain/[0.06] md:text-[13vw]"
        >
          Ideas shaped <em className="text-gold-metal not-italic opacity-60">into</em> experiences.
        </p>

        <div className="flex flex-col justify-between gap-3 border-t border-porcelain/10 pt-6 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-stone md:flex-row">
          <span>{`© ${new Date().getFullYear()} Tessera Studio`}</span>
          <span>Independent creative studio</span>
        </div>
      </div>
    </footer>
  )
}
