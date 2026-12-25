import Link from 'next/link'

import { payloadClient } from '@/lib/payload'
import { PostCard, ProjectCard, SectionHeading } from '@/components/cards'
import { ContactForm } from '@/components/ui'
import { WordCycle } from '@/components/fx'
import { PhotographySlideshow } from '@/components/slideshow'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const payload = await payloadClient()
  const [home, projects, posts, services, testimonials, skills]: any[] = await Promise.all([
    payload.findGlobal({ slug: 'homepage' }).catch(() => ({})),
    payload.find({ collection: 'projects', where: { _status: { equals: 'published' } }, sort: 'order', limit: 6 }),
    payload.find({ collection: 'posts', where: { _status: { equals: 'published' } }, sort: '-publishedAt', limit: 3 }),
    payload.find({ collection: 'services', sort: 'order', limit: 6 }),
    payload.find({ collection: 'testimonials', limit: 4 }),
    payload.find({ collection: 'skills', sort: 'order', limit: 20 }),
  ])

  const skillNames = skills.docs.map((s: any) => s.name)
  const marquee = [...skillNames, 'Curious by default', 'Bangladesh → World', ...skillNames, 'Curious by default', 'Bangladesh → World']

  return (
    <>
      {/* HERO */}
      <section className="pt-20 pb-16 sm:pt-28 text-center relative">
        <p className="reveal chip mx-auto">{home.heroEyebrow || 'Tasnimul Ehsan Fahad · Bangladesh'}</p>
        <h1 className="reveal reveal-1 mt-6 text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight leading-[0.95]">
          <span className="hero-word" style={{ animationDelay: '.05s' }}>I</span>{' '}
          <span className="hero-word" style={{ animationDelay: '.14s' }}>build</span>{' '}
          <span className="hero-word" style={{ animationDelay: '.23s' }}>things</span>
          <br />
          <WordCycle words={['worth exploring.', 'with AI ✦', 'for the web.', 'from Bangladesh.']} />
        </h1>
        <p className="reveal reveal-2 muted mt-6 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
          {home.heroSubheading || 'Tech, experiments, design, and the occasional rabbit hole. Curious by default.'}
        </p>
        <div className="reveal reveal-3 mt-9 flex flex-wrap justify-center gap-4">
          <Link href={home.ctaHref || '/work'} className="btn-primary magnetic">
            {home.ctaLabel || 'Explore my work'} ↓
          </Link>
          <Link href="/contact" className="btn-ghost magnetic">
            Got an idea? Let’s make it
          </Link>
        </div>
        <div className="marquee-wrap mt-14 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
          <div className="marquee py-2">
            {marquee.map((s: string, i: number) => (
              <span key={i} className="font-black text-xl sm:text-2xl whitespace-nowrap opacity-70">
                {s} <span className="gradient-text">✦</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="sr grid grid-cols-2 md:grid-cols-4 gap-4 pb-4" aria-label="Highlights">
        {[
          { n: projects.docs.length, label: 'Projects shipped' },
          { n: skills.docs.length, label: 'Core skills' },
          { n: posts.docs.length, label: 'Lab notes' },
          { n: services.docs.length, label: 'Services offered' },
        ].map((st) => (
          <div key={st.label} className="glass spot p-5 text-center">
            <p className="stat-num text-4xl font-black gold-text"><span data-count={st.n}>0</span>+</p>
            <p className="muted text-sm mt-1 font-semibold">{st.label}</p>
          </div>
        ))}
      </section>

      {/* ABOUT STRIP */}
      <section className="sr py-14 grid gap-8 md:grid-cols-[1fr_2fr] items-start">
        <p className="section-label text-xs font-bold uppercase tracking-[0.3em] gradient-text w-fit">01 / About</p>
        <div>
          <h2 className="text-3xl sm:text-4xl font-black leading-tight">
            I like finding the “oh, I didn’t know that” hiding inside technology.
          </h2>
          <p className="muted mt-4 text-lg leading-relaxed">
            I explore software, AI, web technologies, creative experiments, and whatever catches my curiosity.
            This site is a living collection of things I build, learn, test, and share.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {skillNames.map((s: string) => (
              <span key={s} className="chip font-semibold">
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* WORK */}
      {home.showWork !== false && (
        <section className="py-14">
          <SectionHeading eyebrow="02 / Selected work" title="Things I made." />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.docs.map((p: any, i: number) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/work" className="btn-ghost">
              All work →
            </Link>
          </div>
        </section>
      )}

      {/* SERVICES */}
      {home.showServices !== false && services.docs.length > 0 && (
        <section className="py-14">
          <SectionHeading eyebrow="03 / Services" title="What I can build for you." />
          <div className="grid gap-6 md:grid-cols-3">
            {services.docs.map((s: any) => (
              <div key={s.id} className="glass spot sr p-7">
                <span className="text-4xl" aria-hidden>
                  {s.icon || '✨'}
                </span>
                <h3 className="mt-4 text-xl font-extrabold">{s.title}</h3>
                <p className="muted mt-2 leading-relaxed">{s.description}</p>
                <ul className="mt-4 space-y-1.5 text-sm">
                  {(s.features || []).map((f: any) => (
                    <li key={f.feature}>✦ {f.feature}</li>
                  ))}
                </ul>
                {s.priceLabel && <p className="mt-5 font-black gradient-text w-fit">{s.priceLabel}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* POSTS */}
      {home.showPosts !== false && posts.docs.length > 0 && (
        <section className="py-14">
          <SectionHeading eyebrow="04 / Lab notes" title="Always learning." />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.docs.map((p: any) => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/blog" className="btn-ghost">
              All posts →
            </Link>
          </div>
        </section>
      )}

      {/* PHOTOGRAPHY */}
      <section className="py-14">
        <SectionHeading eyebrow="05 / Photography" title="Through my lens." />
        <p className="muted -mt-4 mb-8 max-w-2xl text-lg leading-relaxed">
          Nature from Khulna to the Sundarbans — shot by me, also on 500px and Shutterstock.
        </p>
        <div className="sr">
          <PhotographySlideshow />
        </div>
      </section>

      {/* TESTIMONIALS */}
      {home.showTestimonials !== false && testimonials.docs.length > 0 && (
        <section className="py-14">
          <SectionHeading eyebrow="06 / Kind words" title="People say." />
          <div className="grid gap-6 md:grid-cols-2">
            {testimonials.docs.map((t: any) => (
              <figure key={t.id} className="glass spot sr p-7">
                <div className="gradient-text font-black">{'★'.repeat(t.rating || 5)}</div>
                <blockquote className="mt-3 text-lg leading-relaxed">“{t.quote}”</blockquote>
                <figcaption className="mt-4 text-sm">
                  <span className="font-bold">{t.name}</span>
                  {t.role && <span className="muted"> · {t.role}</span>}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* CONTACT */}
      <section className="sr py-14 grid gap-10 md:grid-cols-2 items-start">
        <div>
          <p className="section-label text-xs font-bold uppercase tracking-[0.3em] gradient-text w-fit">07 / Say hello</p>
          <h2 className="mt-3 text-4xl sm:text-5xl font-black leading-tight">
            Got an idea?
            <br />
            <span className="gradient-text">Let’s make it.</span>
          </h2>
          <p className="muted mt-4 text-lg leading-relaxed">
            Open to interesting projects, experiments, collaborations, and conversations about tech — from Bangladesh to anywhere.
          </p>
        </div>
        <ContactForm />
      </section>
    </>
  )
}
