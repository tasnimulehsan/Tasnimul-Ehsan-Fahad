'use client'
import { useState } from 'react'
// Minimal functional contact form — Contact section redesign comes in its own turn.
export function ContactForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState('sending')
    const form = new FormData(e.currentTarget)
    try {
      const res = await fetch('/api/contact-submissions', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: form.get('name'), email: form.get('email'), subject: form.get('subject'), message: form.get('message'), status: 'new' }),
      })
      if (!res.ok) throw new Error('failed')
      setState('sent'); e.currentTarget.reset()
    } catch { setState('error') }
  }
  if (state === 'sent') return <div className="glass" style={{ padding: '2rem', textAlign: 'center' }}><p style={{ fontWeight: 800, fontSize: '1.2rem', margin: 0 }}>Message received.</p><p className="muted">Thanks for reaching out — I’ll reply soon.</p></div>
  return (
    <form onSubmit={onSubmit} className="glass" style={{ padding: '1.8rem', display: 'grid', gap: '1rem' }}>
      <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit,minmax(13rem,1fr))' }}>
        <label>Your name<input name="name" required placeholder="Jane Doe" style={{ marginTop: '.35rem' }} /></label>
        <label>Email<input name="email" type="email" required placeholder="jane@example.com" style={{ marginTop: '.35rem' }} /></label>
      </div>
      <label>Subject<input name="subject" required placeholder="Got an idea? Let’s make it." style={{ marginTop: '.35rem' }} /></label>
      <label>Message<textarea name="message" required rows={5} placeholder="Tell me about your project, idea, or just say hello…" style={{ marginTop: '.35rem' }} /></label>
      {state === 'error' && <p style={{ color: '#f472b6', margin: 0 }}>Something went wrong — please try again or email me directly.</p>}
      <button type="submit" disabled={state === 'sending'} className="btn-primary" style={{ justifyContent: 'center', opacity: state === 'sending' ? .6 : 1 }}>
        {state === 'sending' ? 'Sending…' : 'Send message'}
      </button>
    </form>
  )
}
