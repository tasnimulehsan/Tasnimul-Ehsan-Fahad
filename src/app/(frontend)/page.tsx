import Link from 'next/link'

import { payloadClient } from '@/lib/payload'
import { PostCard, ProjectCard, SectionHeading } from '@/components/cards'
import { ContactForm } from '@/components/ui'
import { WordCycle } from '@/components/fx'
import { PhotographySlideshow } from '@/components/slideshow'
import { HangingIdCard, LensReveal } from '@/components/effects'
import { PHOTOS } from '@/lib/photography'
import Image from 'next/image'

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
      {/* HERO — Section 1 radical redesign: award editorial */}
      <section className="hero">
        <div className="hero-bg-word" aria-hidden>FAHAD</div>
        <div className="hero-orb hero-orb-a" aria-hidden />
        <div className="hero-orb hero-orb-b" aria-hidden />
        <p className="hero-side hero-side-l" aria-hidden>Khulna, Bangladesh — 22.84° N, 89.54° E</p>
        <p className="hero-side hero-side-r" aria-hidden>AI × Web × Photography</p>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-avail reveal"><span className="avail-pulse" /> Available for projects &amp; collaborations</p>
            <h1 className="hero-name" aria-label="Tasnimul Ehsan Fahad">
              <span className="hero-line hero-line-outline reveal">TASNIMUL</span>
              <span className="hero-line reveal reveal-1">EHSAN<span className="hero-asterisk" aria-hidden>✦</span></span>
              <span className="hero-line hero-line-gold reveal reveal-2">FAHAD</span>
            </h1>
            <p className="hero-tag reveal reveal-2">
              I build things <WordCycle words={['worth exploring.', 'with AI ✦', 'for the web.', 'from Bangladesh.']} />
            </p>
            <p className="hero-sub reveal reveal-3">
              {home.heroSubheading || 'Tech, experiments, design, and the occasional rabbit hole. Curious by default.'}
            </p>
            <div className="hero-ctas reveal reveal-3">
              <Link href={home.ctaHref || '/work'} className="btn-primary magnetic hero-cta-main">
                {home.ctaLabel || 'Explore my work'} <span aria-hidden>↓</span>
              </Link>
              <Link href="/contact" className="btn-ghost magnetic">
                Got an idea? Let’s make it ↗
              </Link>
            </div>
          </div>

          <div className="hero-collage reveal reveal-2" aria-label="Photography by Tasnimul Ehsan Fahad">
            <figure className="hero-photo hero-photo-main">
              <Image src={PHOTOS[0].src} alt={PHOTOS[0].title} fill sizes="(max-width:900px) 70vw, 34vw" className="hero-photo-img" priority />
              <figcaption>{PHOTOS[0].title} · Khulna</figcaption>
            </figure>
            <figure className="hero-photo hero-photo-tall">
              <Image src={PHOTOS[1].src} alt={PHOTOS[1].title} fill sizes="(max-width:900px) 42vw, 18vw" className="hero-photo-img" />
            </figure>
            <figure className="hero-photo hero-photo-wide">
              <Image src={PHOTOS[2].src} alt={PHOTOS[2].title} fill sizes="(max-width:900px) 55vw, 24vw" className="hero-photo-img" />
              <figcaption>Sundarbans</figcaption>
            </figure>
            <div className="hero-badge" aria-hidden>
              <svg viewBox="0 0 120 120" className="hero-badge-svg">
                <defs><path id="badge-circle" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" /></defs>
                <text><textPath href="#badge-circle">AI · WEB · PHOTOGRAPHY · BANGLADESH · </textPath></text>
              </svg>
              <span className="hero-badge-core">✦</span>
            </div>
            <p className="hero-photo-note">Shot by me — 500px / Shutterstock ↗</p>
          </div>
        </div>

        <div className="hero-foot">
          <a href="#about" className="hero-scroll"><span className="hero-scroll-line" aria-hidden /> Scroll to explore</a>
          <div className="marquee-wrap overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
            <div className="marquee py-1">
              {marquee.map((s: string, i: number) => (
                <span key={i} className="hero-marquee-item">
                  {s} <span className="gold-text">✦</span>
                </span>
              ))}
            </div>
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
      <section id="about" className="py-14 grid gap-10 lg:grid-cols-[21rem_1fr] items-start scroll-mt-28">
        <div className="sr">
          <p className="section-label text-xs font-bold uppercase tracking-[0.3em] gradient-text w-fit">01 / About</p>
          <div className="mt-4">
            <HangingIdCard />
          </div>
        </div>
        <div className="sr lg:pt-16">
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
        <div className="sr mb-8">
          <LensReveal />
        </div>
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
