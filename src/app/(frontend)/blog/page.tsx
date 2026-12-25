import type { Metadata } from 'next'
import { payloadClient } from '@/lib/payload'
import { PostCard, SectionHeading } from '@/components/cards'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = {
  title: 'Blog',
  description: 'Lab notes on AI, web technology and open source — in English and Bangla.',
}

export default async function BlogPage() {
  const payload = await payloadClient()
  const posts: any = await payload.find({
    collection: 'posts',
    where: { _status: { equals: 'published' } },
    sort: '-publishedAt',
    limit: 50,
  })
  return (
    <section className="sr py-16">
      <SectionHeading eyebrow="Blog / Lab notes" title="Always learning." />
      <p className="muted -mt-4 mb-10 text-lg">Notes in English and Bangla (বাংলা) — building, learning, documenting the useful bits.</p>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.docs.map((p: any) => (
          <PostCard key={p.id} post={p} />
        ))}
      </div>
      {posts.docs.length === 0 && <p className="muted">No posts yet — first one coming soon.</p>}
    </section>
  )
}
