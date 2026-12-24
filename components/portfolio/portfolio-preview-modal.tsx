'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Monitor, Smartphone, X } from 'lucide-react'
import { cn } from '@/lib/utils'

type Props = {
  open: boolean
  title: string
  url: string
  onClose: () => void
}

export function PortfolioPreviewModal({ open, title, url, onClose }: Props) {
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop')
  const [loading, setLoading] = useState(true)
  const closeRef = useRef<HTMLButtonElement>(null)
  const lastFocusedRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!open) return
    setViewport('desktop')
    setLoading(true)
    lastFocusedRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
      lastFocusedRef.current?.focus()
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Live preview of ${title}`}
      className="fixed inset-0 z-[95] flex flex-col bg-[#0B0708]/95 p-3 backdrop-blur-md md:p-6"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col overflow-hidden border border-[#D9BC8C]/35 bg-[#0B0708] shadow-2xl">
        {/* Header bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D9BC8C]/20 bg-[#3A0D14]/45 px-4 py-3 md:px-6">
          <div className="min-w-0">
            <p className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-[#D9BC8C]/80">Live preview</p>
            <h2 className="truncate font-serif text-xl leading-none text-[#F1E6D2] md:text-2xl">{title}</h2>
          </div>

          <div className="flex items-center gap-2 md:gap-3">
            {/* Desktop / Mobile toggle */}
            <div
              role="group"
              aria-label="Preview viewport size"
              className="flex items-center border border-[#D9BC8C]/25 bg-[#0B0708]/80 p-0.5"
            >
              <button
                type="button"
                aria-pressed={viewport === 'desktop'}
                onClick={() => setViewport('desktop')}
                className={cn(
                  'inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[0.6875rem] uppercase tracking-[0.12em] transition-colors',
                  viewport === 'desktop'
                    ? 'bg-[#D9BC8C] text-[#0B0708]'
                    : 'text-[#F1E6D2]/70 hover:text-[#F1E6D2]',
                )}
              >
                <Monitor className="size-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Desktop</span>
              </button>
              <button
                type="button"
                aria-pressed={viewport === 'mobile'}
                onClick={() => setViewport('mobile')}
                className={cn(
                  'inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[0.6875rem] uppercase tracking-[0.12em] transition-colors',
                  viewport === 'mobile'
                    ? 'bg-[#D9BC8C] text-[#0B0708]'
                    : 'text-[#F1E6D2]/70 hover:text-[#F1E6D2]',
                )}
              >
                <Smartphone className="size-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Mobile</span>
              </button>
            </div>

            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 border border-[#D9BC8C]/30 px-3 py-2 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-[#D9BC8C] transition-colors hover:border-[#D9BC8C] hover:bg-[#D9BC8C]/10 sm:inline-flex"
            >
              Visit site
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>

            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="inline-flex size-9 items-center justify-center border border-[#D9BC8C]/30 text-[#F1E6D2] transition-colors hover:border-[#D9BC8C] hover:text-[#D9BC8C]"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Iframe stage */}
        <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#14090B] p-0 md:p-5">
          {loading && (
            <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-[#0B0708]/75">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#D9BC8C]">Loading {title}…</p>
            </div>
          )}

          <div
            className={cn(
              'relative h-full bg-[#0B0708] transition-[width,max-width] duration-300 ease-out',
              viewport === 'desktop'
                ? 'w-full border-0 md:border md:border-[#D9BC8C]/20'
                : 'w-full max-w-[390px] border-x border-[#D9BC8C]/35 shadow-[0_0_60px_rgba(0,0,0,0.65)] md:h-[min(100%,812px)] md:border',
            )}
          >
            <iframe
              key={url}
              src={url}
              title={`${title} live website preview`}
              onLoad={() => setLoading(false)}
              className="size-full border-0 bg-white"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
