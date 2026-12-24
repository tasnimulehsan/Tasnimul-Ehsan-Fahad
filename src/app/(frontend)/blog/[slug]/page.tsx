import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { payloadClient } from '@/lib/payload'
import { RichText } from '@/lib/richtext'

export const dynamic = 'force-dynamic'

async function getPost(slug: string) {
  const payload = await payloadClient()
  const res: any = await payload.find({
    collection: 'posts',
    where: { slug: { equals: slug }, _status: { equals: 'published' } },
    limit: 1,
  })
  return res.docs[0]
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) return { title: 'Post not found' }
  return { title: post.seo?.title || post.title, description: post.seo?.description || post.excerpt }
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()
  return (
    <article className="py-16 max-w-3xl mx-auto" lang={post.locale === 'bn' ? 'bn' : 'en'}>
      <Link href="/blog" className="text-sm font-bold hover:text-pink-400">
        ← All posts
      </Link>
      <div className="mt-6 flex items-center gap-3 text-xs">
        <span className="chip">{post.locale === 'bn' ? '🇧🇩 বাংলা' : '🌍 English'}</span>
        {post.publishedAt && (
          <time className="muted">
            {new Date(post.publishedAt).toLocaleDateString(post.locale === 'bn' ? 'bn-BD' : 'en-GB', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </time>
        )}
      </div>
      <h1 className="mt-4 text-4xl sm:text-5xl font-black tracking-tight leading-tight">{post.title}</h1>
      <p className="muted mt-4 text-xl leading-relaxed">{post.excerpt}</p>
      <div className="glass mt-10 p-7 sm:p-10">
        <RichText data={post.content} />
      </div>
    </article>
  )
}
