import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'
import { payloadClient, siteUrl } from '@/lib/payload'
import { KhulnaClock } from '@/components/clock'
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

const NAV = [
  { label: 'Work', href: '/work' },
  { label: 'Blog', href: '/blog' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export default async function FrontendLayout({ children }: { children: React.ReactNode }) {
  let email = 'hello@tefahad.com'
  try {
    const payload = await payloadClient()
    const settings: any = await payload.findGlobal({ slug: 'site-settings' })
    email = settings?.email || email
  } catch {}
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <header className="topbar">
          <Link href="/" className="brand" aria-label="Tasnimul Ehsan Fahad — home">
            F<span className="lambda">Λ</span>H<span className="lambda">Λ</span>D
            <small>TEFAHAD.COM</small>
          </Link>
          <nav className="topnav" aria-label="Primary">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href}>{item.label}</Link>
            ))}
          </nav>
          <KhulnaClock />
        </header>
        <main className="site-main">{children}</main>
        <footer className="foot">
          <span>© {new Date().getFullYear()} Tasnimul Ehsan Fahad · Khulna, Bangladesh</span>
          <nav aria-label="Footer">
            <a href="https://www.linkedin.com/in/tasnimulehsanfahad/" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="https://github.com/tasnimulehsan" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://500px.com/p/tasnimulehsan" target="_blank" rel="noreferrer">500px</a>
            <a href="https://www.shutterstock.com/g/tasnimulehsan" target="_blank" rel="noreferrer">Shutterstock</a>
            <a href={`mailto:${email}`}>{email}</a>
          </nav>
        </footer>
      </body>
    </html>
  )
}
