import Link from 'next/link'
import type { Project } from '@/lib/projects'
import { getNextProject } from '@/lib/projects'
import { CtaLink } from '@/components/ui/cta-link'
import { Reveal } from '@/components/motion/reveal'
import { cn } from '@/lib/utils'

export function ProjectMeta({ project, className }: { project: Project; className?: string }) {
  const items = [
    { k: 'Type', v: project.type },
    { k: 'Year', v: project.year },
    { k: 'Role', v: project.role.join(', ') },
    { k: 'Built with', v: project.stack.join(', ') },
  ]
  return (
    <dl className={cn('grid grid-cols-2 gap-6 md:grid-cols-4', className)}>
      {items.map((i) => (
        <div key={i.k} className="flex flex-col gap-2 border-t border-current/15 pt-4">
          <dt className="label-mono opacity-60">{i.k}</dt>
          <dd className="text-sm leading-relaxed">{i.v}</dd>
        </div>
      ))}
    </dl>
  )
}

export function LiveCta({ project, className }: { project: Project; className?: string }) {
  return (
    <Reveal className={cn('flex flex-col items-start gap-6', className)}>
      {project.liveUrl ? (
        <CtaLink href={project.liveUrl} external>
          Visit Live Website
        </CtaLink>
      ) : (
        <p className="label-mono border border-current/25 px-4 py-3 opacity-80">
          Live website link to be added on publication
        </p>
      )}
    </Reveal>
  )
}

export function NextProject({ project, className }: { project: Project; className?: string }) {
  const next = getNextProject(project.slug)
  return (
    <Link
      href={`/portfolio/${next.slug}`}
      className={cn('group block overflow-hidden border-t border-current/15', className)}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-20 md:flex-row md:items-end md:justify-between md:px-10 md:py-28">
        <div className="flex flex-col gap-4">
          <span className="label-mono opacity-60">Next project</span>
          <span className="font-serif text-7xl leading-none tracking-tight transition-transform duration-700 group-hover:translate-x-4 md:text-[9rem]">
            {next.title}
          </span>
        </div>
        <span className="label-mono link-underline w-fit">{next.category}</span>
      </div>
    </Link>
  )
}
