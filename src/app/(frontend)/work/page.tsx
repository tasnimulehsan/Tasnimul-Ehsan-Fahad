import type { Metadata } from 'next'
import { payloadClient } from '@/lib/payload'
import { ProjectCard, SectionHeading } from '@/components/cards'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Work', description: 'Selected projects and experiments by Tasnimul Ehsan Fahad.' }

export default async function WorkPage() {
  const payload = await payloadClient()
  const projects: any = await payload.find({
    collection: 'projects',
    where: { _status: { equals: 'published' } },
    sort: 'order',
    limit: 50,
  })
  const experiments: any = await payload.find({ collection: 'experiments', limit: 20 })
  return (
    <section className="sr py-16">
      <SectionHeading eyebrow="Selected work" title="Things I made." />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.docs.map((p: any, i: number) => (
          <ProjectCard key={p.id} project={p} index={i} />
        ))}
      </div>
      {experiments.docs.length > 0 && (
        <>
          <div className="mt-20">
            <SectionHeading eyebrow="Lab" title="Experiments in progress." />
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {experiments.docs.map((e: any) => (
              <div key={e.id} className="glass spot sr p-7">
                <span className="chip capitalize">{e.status}</span>
                <h3 className="mt-4 text-xl font-extrabold">{e.title}</h3>
                <p className="muted mt-2 leading-relaxed">{e.description}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  )
}
