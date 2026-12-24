import { cn } from '@/lib/utils'

// Interim Tessera mark (four tesserae forming a lozenge). Replace with the approved emblem SVG when supplied.
export function Emblem({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={cn('size-8', className)}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      fill="none"
    >
      <defs>
        <linearGradient id="tessera-gold" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#8c744f" />
          <stop offset="0.45" stopColor="#efe2c8" />
          <stop offset="0.65" stopColor="#b49a72" />
          <stop offset="1" stopColor="#7d6747" />
        </linearGradient>
      </defs>
      <g stroke="url(#tessera-gold)" strokeWidth="1.5">
        <path d="M24 3 L45 24 L24 45 L3 24 Z" />
        <path d="M24 3 V45 M3 24 H45" />
      </g>
      <path data-tile d="M24 9 L39 24 L24 24 Z" fill="url(#tessera-gold)" />
      <path data-tile d="M9 24 L24 24 L24 39 Z" fill="url(#tessera-gold)" opacity="0.55" />
    </svg>
  )
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn('flex items-baseline gap-2 leading-none', className)}>
      <span className="font-serif text-2xl tracking-tight">Tessera</span>
      <span className="label-mono text-[0.625rem] opacity-70">Studio</span>
    </span>
  )
}
