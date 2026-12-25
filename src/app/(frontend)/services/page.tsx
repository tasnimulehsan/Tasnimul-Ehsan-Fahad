import type { Metadata } from 'next'
import Link from 'next/link'
import { payloadClient } from '@/lib/payload'
import { SectionHeading } from '@/components/cards'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = {
  title: 'Services',
  description: 'AI automation, websites and web apps, and creative experiments by Tasnimul Ehsan Fahad.',
}

export default async function ServicesPage() {
  const payload = await payloadClient()
  const services: any = await payload.find({ collection: 'services', sort: 'order', limit: 20 })
  return (
    <section className="sr py-16">
      <SectionHeading eyebrow="Services" title="What I can build for you." />
      <div className="grid gap-6 md:grid-cols-3">
        {services.docs.map((s: any) => (
          <div key={s.id} className="glass spot sr p-8 flex flex-col">
            <span className="text-5xl" aria-hidden>
              {s.icon || '✨'}
            </span>
            <h3 className="mt-5 text-2xl font-extrabold">{s.title}</h3>
            <p className="muted mt-2 leading-relaxed">{s.description}</p>
            <ul className="mt-5 space-y-2 text-sm flex-1">
              {(s.features || []).map((f: any) => (
                <li key={f.feature}>✦ {f.feature}</li>
              ))}
            </ul>
            {s.priceLabel && <p className="mt-6 font-black text-lg gradient-text w-fit">{s.priceLabel}</p>}
            <Link href="/contact" className="btn-primary mt-5 justify-center">
              Start a project
            </Link>
          </div>
        ))}
      </div>
      <div className="glass mt-12 p-8 text-center">
        <h3 className="text-2xl font-black">
          Something else in mind? <span className="gradient-text">Ask anyway.</span>
        </h3>
        <p className="muted mt-2">Interesting projects, experiments and collaborations are always welcome.</p>
        <Link href="/contact" className="btn-ghost mt-5">
          Say hello →
        </Link>
      </div>
    </section>
  )
}
