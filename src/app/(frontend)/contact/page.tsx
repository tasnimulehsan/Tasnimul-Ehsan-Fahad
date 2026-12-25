import type { Metadata } from 'next'
import { payloadClient } from '@/lib/payload'
import { ContactForm } from '@/components/ui'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Tasnimul Ehsan Fahad for projects, experiments and collaborations.',
}

export default async function ContactPage() {
  const payload = await payloadClient()
  const settings: any = await payload.findGlobal({ slug: 'site-settings' }).catch(() => ({}))
  return (
    <section className="sr py-16 grid gap-10 md:grid-cols-2 items-start">
      <div>
        <p className="chip">✉️ Say hello</p>
        <h1 className="mt-6 text-5xl sm:text-6xl font-black leading-[0.95]">
          Got an idea?
          <br />
          <span className="gradient-text">Let’s make it.</span>
        </h1>
        <p className="muted mt-5 text-lg leading-relaxed">
          Open to interesting projects, experiments, collaborations, and conversations about tech.
          Messages land in my admin inbox — I read every one.
        </p>
        <div className="mt-8 space-y-3 text-sm">
          {settings.email && (
            <a href={`mailto:${settings.email}`} className="block font-bold hover:text-pink-400">
              {settings.email} ↗
            </a>
          )}
          {(settings.socials || []).map((s: any) => (
            <a key={s.platform} href={s.url} target="_blank" rel="noreferrer" className="block muted hover:text-pink-400">
              {s.platform} ↗
            </a>
          ))}
          <p className="muted">📍 {settings.location || 'Bangladesh'} · working worldwide</p>
        </div>
      </div>
      <ContactForm />
    </section>
  )
}
