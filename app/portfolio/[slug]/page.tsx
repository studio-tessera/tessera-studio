import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getProject, projects } from '@/lib/projects'
import { SavoreCase } from '@/components/case-study/savore-case'
import { NexusCase } from '@/components/case-study/nexus-case'

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const project = getProject((await params).slug)
  if (!project) return {}
  return {
    title: `${project.title} — Case Study`,
    description: project.summary,
    openGraph: { images: [project.cover.src] },
  }
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug)
  if (!project) notFound()
  if (project.slug === 'nexus-arcade') return <NexusCase project={project} />
  return <SavoreCase project={project} />
}
