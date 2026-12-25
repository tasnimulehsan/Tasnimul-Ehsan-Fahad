import Link from 'next/link'
// Minimal functional cards — inner pages get their redesign in their own section turn.
export function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div style={{ marginBottom: '2.5rem' }}>
      <p style={{ color: 'var(--gold)', fontSize: '.78rem', fontWeight: 700, letterSpacing: '.3em', textTransform: 'uppercase', margin: 0 }}>{eyebrow}</p>
      <h2 style={{ margin: '.6rem 0 0', fontSize: 'var(--step-3)', lineHeight: 1.05, fontWeight: 900 }}>{title}</h2>
    </div>
  )
}
export function ProjectCard({ project, index = 0 }: { project: any; index?: number }) {
  return (
    <Link href={`/work/${project.slug}`} className="glass" style={{ display: 'block', padding: '1.8rem' }}>
      <p className="muted" style={{ margin: 0, fontSize: '.8rem', letterSpacing: '.2em' }}>0{index + 1} · {project.category || 'Project'}</p>
      <h3 style={{ margin: '.7rem 0 0', fontSize: '1.5rem', fontWeight: 800 }}>{project.title}</h3>
      <p className="muted" style={{ marginTop: '.6rem' }}>{project.summary}</p>
      <span style={{ fontWeight: 700, fontSize: '.9rem' }}>View case study →</span>
    </Link>
  )
}
export function PostCard({ post }: { post: any }) {
  return (
    <Link href={`/blog/${post.slug}`} className="glass" style={{ display: 'block', padding: '1.6rem' }}>
      <p className="muted" style={{ margin: 0, fontSize: '.8rem' }}>{post.locale === 'bn' ? 'বাংলা' : 'English'}{post.publishedAt ? ` · ${new Date(post.publishedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}` : ''}</p>
      <h3 style={{ margin: '.7rem 0 0', fontSize: '1.3rem', fontWeight: 800 }}>{post.title}</h3>
      <p className="muted" style={{ marginTop: '.6rem' }}>{post.excerpt}</p>
      <span style={{ fontWeight: 700, fontSize: '.9rem' }}>Read →</span>
    </Link>
  )
}
