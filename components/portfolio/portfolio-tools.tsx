import { cn } from '@/lib/utils'
import styles from '@/app/portfolio/portfolio.module.css'

type ToolItem = {
  name: string
  role: string
  mark: React.ReactNode
}

const TOOLS: ToolItem[] = [
  {
    name: 'Figma',
    role: 'Interface & Design',
    mark: (
      <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M9 3.5h3v5H9a2.5 2.5 0 0 1 0-5Z" />
        <path d="M12 3.5h3a2.5 2.5 0 0 1 0 5h-3v-5Z" />
        <path d="M9 8.5h3v5H9a2.5 2.5 0 0 1 0-5Z" />
        <circle cx="14.5" cy="11" r="2.5" />
        <path d="M9 13.5h3V16a2.5 2.5 0 1 1-3-2.5Z" />
      </svg>
    ),
  },
  {
    name: 'v0',
    role: 'UI Prototyping',
    mark: (
      <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M3.5 7.5 8.8 16.5V7.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12.5 9.5a3.5 3.5 0 0 1 3.5-3.5h4.5v4.5" strokeLinecap="round" />
        <path d="M20.5 14.5A3.5 3.5 0 0 1 17 18h-4.5v-4.5" strokeLinecap="round" />
        <path d="M12.5 18 20.5 6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'Antigravity',
    role: 'AI Engineering',
    mark: (
      <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M12 4 19 19l-7-4-7 4 7-15Z" strokeLinejoin="round" />
        <path d="M12 4v11" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'GitHub',
    role: 'Version Control',
    mark: (
      <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" />
        <path d="M9.5 16.5v-2.2c-1.8.4-2.2-.8-2.2-.8-.3-.8-.7-1-.7-1-.6-.4 0-.4 0-.4.7 0 1 .7 1 .7.6 1 1.5.7 1.9.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14.5 16.5v-2.3c0-.7-.2-1.1-.5-1.3 1.7-.2 3.5-.8 3.5-3.7 0-.8-.3-1.5-.8-2 .1-.2.3-1-.1-2 0 0-.7-.2-2.1.8a7.4 7.4 0 0 0-3.9 0c-1.4-1-2.1-.8-2.1-.8-.4 1-.2 1.8-.1 2-.5.5-.8 1.2-.8 2 0 2.9 1.8 3.5 3.5 3.7-.2.2-.4.6-.5 1" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: 'Vercel',
    role: 'Hosting & Deploy',
    mark: (
      <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M12 5 21 19H3L12 5Z" strokeLinejoin="round" />
      </svg>
    ),
  },
]

export function PortfolioTools() {
  return (
    <section
      aria-labelledby="portfolio-tools-heading"
      className="border-b border-[#D9BC8C]/20 bg-[#0B0708] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="flex items-center gap-3 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[#D9BC8C]">
              <span aria-hidden="true" className="size-1.5 rotate-45 bg-[#D9BC8C]" />
              Tools we use
            </p>
            <h2
              id="portfolio-tools-heading"
              className="mt-4 font-serif text-4xl leading-none tracking-tight text-[#F1E6D2] md:text-6xl"
            >
              Crafted with a{' '}
              <span className={cn(styles.fontCalligraphy, 'text-[1.3em] font-normal text-[#D9BC8C]')}>
                modern
              </span>{' '}
              stack.
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-[#F1E6D2]/65">
            From first concept to fast global deployment.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {TOOLS.map((tool, i) => (
            <li
              key={tool.name}
              className={cn(
                'group border px-6 py-8 md:py-10',
                styles.toolCard,
                i === TOOLS.length - 1 && 'col-span-2 sm:col-span-1',
              )}
            >
              <div className="relative z-10 flex flex-col items-start gap-5">
                <span className="flex size-11 items-center justify-center border border-[#D9BC8C]/25 text-[#D9BC8C]/85 transition-colors duration-300 group-hover:border-[#D9BC8C] group-hover:text-[#F1E6D2]">
                  {tool.mark}
                </span>
                <div>
                  <h3 className="font-serif text-2xl leading-none text-[#F1E6D2] transition-colors duration-300 group-hover:text-[#D9BC8C] md:text-[1.7rem]">
                    {tool.name}
                  </h3>
                  <p className="mt-2 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-[#F1E6D2]/55 transition-colors duration-300 group-hover:text-[#F1E6D2]/80">
                    {tool.role}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
