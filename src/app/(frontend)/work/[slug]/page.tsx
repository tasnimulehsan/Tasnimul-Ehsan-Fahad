import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { payloadClient } from '@/lib/payload'
import { RichText } from '@/lib/richtext'

export const dynamic = 'force-dynamic'

async function getProject(slug: string) {
  const payload = await payloadClient()
  const res: any = await payload.find({
    collection: 'projects',
    where: { slug: { equals: slug }, _status: { equals: 'published' } },
    limit: 1,
  })
  return res.docs[0]
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const project = await getProject(slug)
  if (!project) return { title: 'Project not found' }
  return {
    title: project.seo?.title || project.title,
    description: project.seo?.description || project.summary,
  }
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = await getProject(slug)
  if (!project) notFound()
  return (
    <article className="py-16 max-w-3xl mx-auto">
      <Link href="/work" className="text-sm font-bold hover:text-pink-400">
        ← All work
      </Link>
      <h1 className="mt-6 text-4xl sm:text-6xl font-black tracking-tight leading-tight">{project.title}</h1>
      <p className="muted mt-4 text-xl leading-relaxed">{project.summary}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {(project.tags || []).map((t: any) => (
          <span key={t.tag} className="chip">
            {t.tag}
          </span>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap gap-4">
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn-primary">
            Visit live ↗
          </a>
        )}
        {project.repoUrl && (
          <a href={project.repoUrl} target="_blank" rel="noreferrer" className="btn-ghost">
            GitHub repo ↗
          </a>
        )}
      </div>
      <div className="glass mt-10 p-7 sm:p-10">
        <RichText data={project.content} />
      </div>
    </article>
  )
}
