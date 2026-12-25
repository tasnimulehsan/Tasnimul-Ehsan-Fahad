import Image from 'next/image'
import Link from 'next/link'
import { payloadClient } from '@/lib/payload'
import { PHOTOS } from '@/lib/photography'

export const dynamic = 'force-dynamic'

const SECTIONS = [
  { no: '01', name: 'Header + Hero', note: 'Live — cinematic', done: true },
  { no: '02', name: 'Marquee + Stats', note: 'Redesign in progress' },
  { no: '03', name: 'Selected Work', note: 'Redesign in progress' },
  { no: '04', name: 'Services', note: 'Redesign in progress' },
  { no: '05', name: 'About · Skills · Timeline', note: 'Redesign in progress' },
  { no: '06', name: 'Blog — English + বাংলা', note: 'Redesign in progress' },
  { no: '07', name: 'Photography', note: 'Redesign in progress' },
  { no: '08', name: 'Testimonials + Contact', note: 'Redesign in progress' },
  { no: '09', name: 'Footer + Inner Pages', note: 'Redesign in progress' },
]

const SOCIALS = [
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/tasnimulehsanfahad/' },
  { label: 'GitHub', url: 'https://github.com/tasnimulehsan' },
  { label: '500px', url: 'https://500px.com/p/tasnimulehsan' },
  { label: 'Shutterstock', url: 'https://www.shutterstock.com/g/tasnimulehsan' },
]

export default async function HomePage() {
  let sub = 'I build with AI, ship for the web, and chase light with a camera — from Khulna to the world.'
  try {
    const payload = await payloadClient()
    const home: any = await payload.findGlobal({ slug: 'homepage' })
    if (home?.heroSubheading) sub = home.heroSubheading
  } catch {}
  const hero = PHOTOS[0]
  return (
    <>
      {/* SECTION 1 — Cinematic hero (total blank redesign) */}
      <section className="cine" aria-label="Tasnimul Ehsan Fahad">
        <div className="cine-bg" aria-hidden>
          <Image src={hero.src} alt="" fill priority sizes="100vw" />
        </div>
        <div className="cine-veil" aria-hidden />
        <div className="cine-grain" aria-hidden />
        <div className="cine-frame" aria-hidden />
        <div className="cine-meta" aria-hidden>
          <span><span className="rec">●</span>&nbsp; Portfolio — 2026</span>
          <span className="hide-m">22.84° N · 89.54° E</span>
          <span>AI × Web × Photography</span>
        </div>

        <nav className="cine-socials" aria-label="Social profiles">
          {SOCIALS.map((s) => (
            <a key={s.label} href={s.url} target="_blank" rel="noreferrer">{s.label}</a>
          ))}
        </nav>

        <div className="cine-body">
          <p className="cine-kicker">Tasnimul Ehsan Fahad presents</p>
          <h1 className="cine-name" aria-label="Tasnimul Ehsan Fahad">
            <span className="row"><span>Tasnimul</span></span>
            <span className="row"><span>Ehsan <span className="serif">Fahad</span></span></span>
          </h1>
          <p className="cine-role">{sub}</p>
          <div className="cine-row">
            <Link href="/work" className="btn btn-gold">Explore my work ↓</Link>
            <Link href="/contact" className="btn btn-ghost">Let’s collab ↗</Link>
            <span className="chip"><i />AI</span>
            <span className="chip"><i />Web</span>
            <span className="chip"><i />Photography</span>
          </div>
        </div>

        <p className="cine-caption" aria-hidden>
          <b>“{hero.title}”</b>
          Shot by me · Khulna, Bangladesh
        </p>
        <a href="#redesign" className="cine-scroll" aria-label="Scroll to redesign index">
          Scroll<span className="wire" aria-hidden />
        </a>
      </section>

      {/* Below-hero placeholder until each section's redesign turn */}
      <section className="wip" id="redesign" aria-label="Redesign in progress">
        <div className="wip-head">
          <h2>Rebuilt from <em>a blank page,</em><br />section by section.</h2>
          <p>The old frontend is gone. Every section below returns as a brand-new design — approved one at a time. Content, admin and media stay live underneath.</p>
        </div>
        <ol className="wip-list">
          {SECTIONS.map((s) => (
            <li key={s.no} className={s.done ? 'done' : undefined}>
              <span className="no">{s.no}</span>
              <span className="name">{s.name}</span>
              <span className="note">{s.note}</span>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}
