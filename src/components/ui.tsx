'use client'

import { useEffect, useState } from 'react'

export function ThemeToggle() {
  const [theme, setTheme] = useState<string | null>(null)
  useEffect(() => {
    setTheme(document.documentElement.dataset.theme || 'system')
  }, [])
  const cycle = () => {
    const next = theme === 'dark' ? 'light' : theme === 'light' ? 'system' : 'dark'
    setTheme(next)
    if (next === 'system') {
      delete document.documentElement.dataset.theme
      localStorage.removeItem('theme')
    } else {
      document.documentElement.dataset.theme = next
      localStorage.setItem('theme', next)
    }
  }
  return (
    <button onClick={cycle} className="chip" aria-label="Toggle theme" title={`Theme: ${theme || 'system'}`}>
      {theme === 'dark' ? '🌙 Dark' : theme === 'light' ? '☀️ Light' : '🌓 Auto'}
    </button>
  )
}

export function ContactForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setState('sending')
    const form = new FormData(e.currentTarget)
    try {
      const res = await fetch('/api/contact-submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.get('name'),
          email: form.get('email'),
          subject: form.get('subject'),
          message: form.get('message'),
          status: 'new',
        }),
      })
      if (!res.ok) throw new Error('failed')
      setState('sent')
      e.currentTarget.reset()
    } catch {
      setState('error')
    }
  }
  if (state === 'sent') {
    return (
      <div className="glass p-8 text-center">
        <div className="text-4xl mb-3">🎉</div>
        <p className="font-bold text-lg">Message received!</p>
        <p className="muted mt-1">Thanks for reaching out — I’ll reply soon.</p>
      </div>
    )
  }
  return (
    <form onSubmit={onSubmit} className="glass p-6 sm:p-8 space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm font-semibold">Your name</span>
          <input name="name" required placeholder="Jane Doe" className="mt-1" />
        </label>
        <label className="block">
          <span className="text-sm font-semibold">Email</span>
          <input name="email" type="email" required placeholder="jane@example.com" className="mt-1" />
        </label>
      </div>
      <label className="block">
        <span className="text-sm font-semibold">Subject</span>
        <input name="subject" required placeholder="Got an idea? Let’s make it." className="mt-1" />
      </label>
      <label className="block">
        <span className="text-sm font-semibold">Message</span>
        <textarea name="message" required rows={5} placeholder="Tell me about your project, idea, or just say hello…" className="mt-1" />
      </label>
      {state === 'error' && <p className="text-pink-400 text-sm">Something went wrong — please try again or email me directly.</p>}
      <button type="submit" disabled={state === 'sending'} className="btn-primary w-full justify-center disabled:opacity-60">
        {state === 'sending' ? 'Sending…' : 'Send message ✉️'}
      </button>
    </form>
  )
}
