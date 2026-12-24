import type { MetadataRoute } from 'next'
import { payloadClient, siteUrl } from '@/lib/payload'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = ['', '/work', '/blog', '/services', '/about', '/contact'].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
  }))
  try {
    const payload = await payloadClient()
    const [projects, posts]: any[] = await Promise.all([
      payload.find({ collection: 'projects', where: { _status: { equals: 'published' } }, limit: 200 }),
      payload.find({ collection: 'posts', where: { _status: { equals: 'published' } }, limit: 200 }),
    ])
    return [
      ...staticRoutes,
      ...projects.docs.map((p: any) => ({ url: `${siteUrl}/work/${p.slug}`, lastModified: new Date(p.updatedAt) })),
      ...posts.docs.map((p: any) => ({ url: `${siteUrl}/blog/${p.slug}`, lastModified: new Date(p.updatedAt) })),
    ]
  } catch {
    return staticRoutes
  }
}
