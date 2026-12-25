import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'

import { payloadClient, siteUrl } from '@/lib/payload'
import { ThemeToggle } from '@/components/ui'
import { Fx } from '@/components/fx'
import { GooCollab } from '@/components/effects'
import './globals.css'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  let title = 'Tasnimul Ehsan Fahad | AI, Technology & Digital Experiments'
  let description = 'AI, technology, web, and digital experiments by Tasnimul Ehsan Fahad.'
  try {
    const payload = await payloadClient()
    const settings: any = await payload.findGlobal({ slug: 'site-settings' })
    title = settings?.seo?.title || title
    description = settings?.seo?.description || description
  } catch {}
  return {
    metadataBase: new URL(siteUrl),
    title: { default: title, template: '%s · Tasnimul Ehsan Fahad' },
    description,
    openGraph: { title, description, url: siteUrl, siteName: 'tefahad.com', type: 'website' },
    twitter: { card: 'summary_large_image', title, description },
  }
}

const themeScript = `try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}`

export default async function FrontendLayout({ children }: { children: React.ReactNode }) {
  let navItems: any[] = [
    { label: 'Work', href: '/work' },
    { label: 'Blog', href: '/blog' },
    { label: 'Services', href: '/services' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ]
  let socials: any[] = []
  let email = 'hello@tefahad.com'
  try {
    const payload = await payloadClient()
    const nav: any = await payload.findGlobal({ slug: 'navigation' })
    if (nav?.items?.length) navItems = nav.items
    const settings: any = await payload.findGlobal({ slug: 'site-settings' })
    socials = settings?.socials || []
    // Photography profiles (code fallback until added in admin Site Settings)
    for (const extra of [
      { platform: '500px', url: 'https://500px.com/p/tasnimulehsan' },
      { platform: 'Shutterstock', url: 'https://www.shutterstock.com/g/tasnimulehsan' },
    ]) {
      if (!socials.some((s: any) => s.platform?.toLowerCase() === extra.platform.toLowerCase())) {
        socials = [...socials, extra]
      }
    }
    email = settings?.email || email
  } catch {}

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <div className="aurora" aria-hidden />
        <div className="grain" aria-hidden />
        <Fx />
        <header className="site-header sticky top-3 z-50 px-3 sm:px-5">
          <div className="header-pill mx-auto max-w-6xl">
            <div className="header-inner flex items-center justify-between gap-3 px-4 sm:px-5 py-3">
              <Link href="/" className="logo-lockup" aria-label="Tasnimul Ehsan Fahad — home">
                <span className="logo-mark" aria-hidden>FΛHΛD</span>
                <span className="logo-sub">tefahad<span className="gold-text">.com</span></span>
              </Link>
              <nav className="nav-pill hidden lg:flex items-center" aria-label="Primary">
                {navItems.map((item: any) => (
                  <Link key={item.href} href={item.href} className="nav-pill-link">
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="flex items-center gap-2 sm:gap-3">
                <span className="avail-dot hidden xl:inline-flex"><span className="avail-pulse" /> Open to projects</span>
                <ThemeToggle />
                <Link href="/contact" className="btn-primary magnetic header-cta">
                  Say hello <span aria-hidden>↗</span>
                </Link>
              </div>
            </div>
            <nav className="lg:hidden flex gap-1 px-3 pb-3 overflow-x-auto nav-scroll" aria-label="Primary mobile">
              {navItems.map((item: any) => (
                <Link key={item.href} href={item.href} className="nav-pill-link shrink-0">
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>

        <main className="mx-auto max-w-6xl px-5">{children}</main>

        <footer className="mt-24" style={{ borderTop: '1px solid var(--border)' }}>
          <div className="mx-auto max-w-6xl px-5 py-12 grid gap-8 sm:grid-cols-3">
            <div>
              <p className="font-black text-lg">
                Tasnimul Ehsan <span className="gradient-text">Fahad</span>
              </p>
              <p className="muted text-sm mt-2">AI × Web × Open Source. Curious by default, from Bangladesh to the world.</p>
            </div>
            <div className="text-sm space-y-2">
              <p className="font-bold">Explore</p>
              {navItems.map((item: any) => (
                <Link key={item.href} href={item.href} className="block muted hover:text-pink-400">
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="text-sm space-y-2">
              <p className="font-bold">Connect</p>
              {socials.map((s: any) => (
                <a key={s.platform} href={s.url} target="_blank" rel="noreferrer" className="block muted hover:text-pink-400">
                  {s.platform} ↗
                </a>
              ))}
              <a href={`mailto:${email}`} className="block muted hover:text-pink-400">
                {email}
              </a>
            </div>
          </div>
          <div className="footer-wordmark px-2 pt-4" aria-hidden>FAHAD</div>
          <p className="text-center text-xs muted pb-2">© {new Date().getFullYear()} Tasnimul Ehsan Fahad · Built with Next.js + Payload CMS</p>
          <p className="text-center text-[0.65rem] muted pb-8 opacity-70">
            Interactive effects inspired by{' '}
            <a href="https://github.com/zzfahh/portfolio-effects" target="_blank" rel="noreferrer" className="underline">
              zzfahh/portfolio-effects
            </a>{' '}
            (MIT)
          </p>
        </footer>
        <GooCollab />
      </body>
    </html>
  )
}
