import type { Metadata } from 'next'
import Link from 'next/link'
import { payloadClient } from '@/lib/payload'
import { SectionHeading } from '@/components/cards'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = {
  title: 'About',
  description: 'About Tasnimul Ehsan Fahad — AI, technology and digital experiments from Bangladesh.',
}

export default async function AboutPage() {
  const payload = await payloadClient()
  const [settings, skills, timeline]: any[] = await Promise.all([
    payload.findGlobal({ slug: 'site-settings' }).catch(() => ({})),
    payload.find({ collection: 'skills', sort: 'order', limit: 30 }),
    payload.find({ collection: 'timeline-items', sort: 'order', limit: 30 }),
  ])
  const resumeUrl = settings?.resume?.url
  return (
    <section className="py-16">
      <p className="chip">👋 {settings.location || 'Bangladesh'} → World</p>
      <h1 className="mt-6 text-5xl sm:text-7xl font-black tracking-tight leading-[0.95]">
        Tasnimul Ehsan
        <br />
        <span className="gradient-text">Fahad</span>
      </h1>
      <p className="muted mt-6 text-xl leading-relaxed max-w-3xl">
        I explore software, AI, web technologies, creative experiments, and whatever catches my curiosity.
        Right now that means <strong>AI × Web × Open Source</strong> — turning “what if?” into small working
        prototypes and documenting the useful bits along the way. Curious by default.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link href="/contact" className="btn-primary">
          Work with me
        </Link>
        {resumeUrl ? (
          <a href={resumeUrl} className="btn-ghost" download>
            Download resume ↓
          </a>
        ) : (
          <span className="btn-ghost opacity-70" title="Upload a resume in Admin → Site Settings">
            Resume coming soon
          </span>
        )}
        {(settings.socials || []).map((s: any) => (
          <a key={s.platform} href={s.url} target="_blank" rel="noreferrer" className="btn-ghost">
            {s.platform} ↗
          </a>
        ))}
      </div>

      <div className="mt-20">
        <SectionHeading eyebrow="Toolbox" title="Skills." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.docs.map((s: any) => (
            <div key={s.id} className="glass card-hover p-6">
              <div className="flex justify-between items-baseline">
                <h3 className="font-extrabold text-lg">{s.name}</h3>
                <span className="text-xs muted">{s.category}</span>
              </div>
              <div className="mt-4 h-2 rounded-full overflow-hidden" style={{ background: 'var(--border)' }}>
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${s.level || 0}%`,
                    background: 'linear-gradient(90deg,#8b5cf6,#ec4899,#f59e0b,#22d3ee)',
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-20">
        <SectionHeading eyebrow="Journey" title="Timeline." />
        <div className="relative pl-8 space-y-8" style={{ borderLeft: '2px solid var(--border)' }}>
          {timeline.docs.map((t: any) => (
            <div key={t.id} className="relative">
              <span
                className="absolute -left-[2.55rem] top-1 w-4 h-4 rounded-full"
                style={{ background: 'linear-gradient(135deg,#ec4899,#8b5cf6)' }}
              />
              <p className="font-black gradient-text w-fit">{t.year}</p>
              <h3 className="text-xl font-extrabold mt-1">{t.title}</h3>
              {t.description && <p className="muted mt-1 leading-relaxed max-w-2xl">{t.description}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
