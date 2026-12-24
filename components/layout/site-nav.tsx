'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Emblem, Wordmark } from '@/components/brand/emblem'
import { navLinks } from '@/lib/site'
import { cn } from '@/lib/utils'

const lightRoutes = ['/portfolio', '/studio', '/portfolio/savore']

export function SiteNav() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const light = lightRoutes.includes(pathname) && !open

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-4">
      <nav
        aria-label="Primary"
        className={cn(
          'mx-auto flex max-w-7xl items-center justify-between gap-6 border px-4 py-3 backdrop-blur-md transition-colors duration-500 md:px-6',
          light
            ? scrolled
              ? 'border-obsidian/10 bg-ivory/85 text-obsidian'
              : 'border-obsidian/5 bg-ivory/30 text-obsidian'
            : scrolled
              ? 'border-porcelain/10 bg-obsidian/80 text-porcelain'
              : 'border-porcelain/5 bg-obsidian/20 text-porcelain',
        )}
      >
        <Link href="/" className="flex items-center gap-3" aria-label="Tessera Studio, home">
          <Emblem className="size-7" />
          <Wordmark />
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={isActive(l.href) ? 'page' : undefined}
                className="group relative flex items-center gap-2 py-1 text-sm"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'size-1 rotate-45 bg-gold transition-transform duration-500',
                    isActive(l.href) ? 'scale-100' : 'scale-0',
                  )}
                />
                <span className="link-underline">{l.label}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="sheen-on-hover hidden items-center gap-2 bg-gold-metal px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-obsidian md:flex"
          >
            Start a Project
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex size-10 flex-col items-center justify-center gap-1.5 lg:hidden"
          >
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            <span className={cn('h-px w-6 bg-current transition-transform', open && 'translate-y-[3.5px] rotate-45')} />
            <span className={cn('h-px w-6 bg-current transition-transform', open && '-translate-y-[3.5px] -rotate-45')} />
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-0 -z-10 flex flex-col justify-between bg-obsidian px-6 pb-10 pt-28 text-porcelain lg:hidden"
      >
        <ul className="flex flex-col gap-2">
          {navLinks.map((l, i) => (
            <li key={l.href} className="border-b border-porcelain/10">
              <Link
                href={l.href}
                aria-current={isActive(l.href) ? 'page' : undefined}
                className="flex items-baseline justify-between py-4"
              >
                <span className={cn('font-serif text-5xl', isActive(l.href) && 'text-gold-metal')}>{l.label}</span>
                <span className="label-mono text-stone">{`0${i + 1}`}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/contact"
          className="flex items-center justify-center bg-gold-metal py-4 text-xs font-semibold uppercase tracking-[0.14em] text-obsidian"
        >
          Start a Project
        </Link>
      </div>
    </header>
  )
}
