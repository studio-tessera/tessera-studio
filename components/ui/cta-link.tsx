import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'

type Props = {
  href: string
  children: React.ReactNode
  variant?: 'gold' | 'outline' | 'text'
  className?: string
  external?: boolean
}

export function CtaLink({ href, children, variant = 'gold', className, external }: Props) {
  const base = 'group inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] transition-colors duration-500'
  const styles = {
    gold: 'sheen-on-hover bg-gold-metal px-7 py-4 text-obsidian',
    outline: 'border border-current/30 px-7 py-4 hover:border-current',
    text: 'py-2',
  }[variant]

  const content = (
    <>
      <span className={cn(variant === 'text' && 'link-underline')}>{children}</span>
      <span className="relative flex size-4 overflow-hidden" aria-hidden="true">
        <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:-translate-y-full group-hover:translate-x-full" />
        <ArrowUpRight className="absolute size-4 -translate-x-full translate-y-full transition-transform duration-500 group-hover:translate-x-0 group-hover:translate-y-0" />
      </span>
    </>
  )

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cn(base, styles, className)}>
        {content}
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    )
  }
  return (
    <Link href={href} className={cn(base, styles, className)}>
      {content}
    </Link>
  )
}

export function SectionLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn('label-mono flex items-center gap-3 text-muted-foreground', className)}>
      <span aria-hidden="true" className="size-1.5 rotate-45 bg-gold" />
      {children}
    </p>
  )
}
