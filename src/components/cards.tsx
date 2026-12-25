import Link from 'next/link'

const categoryEmoji: Record<string, string> = { ai: '🤖', web: '🌐', learn: '🧪' }
const categoryLabel: Record<string, string> = { ai: 'AI / Automation', web: 'Web / Creative', learn: 'Code / Learn' }

export function ProjectCard({ project, index = 0 }: { project: any; index?: number }) {
  return (
    <Link href={`/work/${project.slug}`} className="glass spot sr block p-6 sm:p-8 group">
      <div className="flex items-start justify-between">
        <span className="text-4xl float-slow" aria-hidden>
          {categoryEmoji[project.category] || '✨'}
        </span>
        <span className="text-xs font-mono muted">0{index + 1}</span>
      </div>
      <p className="mt-5 text-xs font-bold uppercase tracking-widest gradient-text w-fit">
        {categoryLabel[project.category] || 'Project'}
      </p>
      <h3 className="mt-2 text-2xl font-extrabold group-hover:text-pink-400 transition-colors">{project.title}</h3>
      <p className="muted mt-2 leading-relaxed">{project.summary}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {(project.tags || []).map((t: any) => (
          <span key={t.tag} className="chip">
            {t.tag}
          </span>
        ))}
      </div>
      <span className="mt-6 inline-block font-bold text-sm">View case study →</span>
    </Link>
  )
}

export function PostCard({ post }: { post: any }) {
  return (
    <Link href={`/blog/${post.slug}`} className="glass spot sr block p-6 group">
      <div className="flex items-center gap-3 text-xs">
        <span className="chip">{post.locale === 'bn' ? '🇧🇩 বাংলা' : '🌍 English'}</span>
        {post.publishedAt && (
          <time className="muted">
            {new Date(post.publishedAt).toLocaleDateString(post.locale === 'bn' ? 'bn-BD' : 'en-GB', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            })}
          </time>
        )}
      </div>
      <h3 className="mt-4 text-xl font-extrabold group-hover:text-pink-400 transition-colors">{post.title}</h3>
      <p className="muted mt-2 leading-relaxed">{post.excerpt}</p>
      <span className="mt-4 inline-block font-bold text-sm">Read →</span>
    </Link>
  )
}

export function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-10 sr">
      <p className="section-label text-xs font-bold uppercase tracking-[0.3em] gradient-text w-fit">{eyebrow}</p>
      <h2 className="mt-3 text-3xl sm:text-5xl font-black tracking-tight">{title}</h2>
    </div>
  )
}
