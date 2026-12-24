'use client'

import { useEffect, useRef } from 'react'

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, opts: Record<string, unknown>) => string
      reset: (id?: string) => void
    }
    __turnstileToken?: string
    __turnstileFetchPatched?: boolean
  }
}

/**
 * Renders the Cloudflare Turnstile widget on the Payload login /
 * forgot-password views and injects the token into the auth request body.
 * Renders nothing when no site key is configured.
 */
export default function TurnstileLogin() {
  const ref = useRef<HTMLDivElement>(null)
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY

  useEffect(() => {
    // Login page layout: captcha under the Password field, no forgot-password link.
    const place = () => {
      const wrap = document.getElementById('tefahad-turnstile')
      const inputWrap = document.querySelector('.login__form__inputWrap')
      if (wrap && inputWrap && wrap.parentElement !== inputWrap) inputWrap.appendChild(wrap)
      document.querySelectorAll('a[href*="/forgot"]').forEach((a) => {
        ;(a as HTMLElement).style.display = 'none'
      })
    }
    place()
    const observer = new MutationObserver(place)
    observer.observe(document.body, { childList: true, subtree: true })
    const stop = setTimeout(() => observer.disconnect(), 10000)
    if (!siteKey) return () => { observer.disconnect(); clearTimeout(stop) }

    // Inject turnstileToken into login / forgot-password API calls.
    // Payload's admin Form submits multipart FormData with the fields as a
    // JSON string in `_payload` — NOT a JSON string body — so both shapes
    // must be handled or the token never reaches the server.
    if (!window.__turnstileFetchPatched) {
      window.__turnstileFetchPatched = true
      const originalFetch = window.fetch.bind(window)
      const currentToken = () =>
        window.__turnstileToken ||
        document.querySelector<HTMLInputElement>('input[name="cf-turnstile-response"]')?.value ||
        ''
      window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
        let isAuthAttempt = false
        try {
          const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url
          isAuthAttempt = /\/api\/users\/(login|forgot-password)(\?|$)/.test(url)
          if (isAuthAttempt) {
            const headers = new Headers(init?.headers)
            headers.set('x-turnstile-token', currentToken())
            init = { ...init, headers }
          }
          if (isAuthAttempt && init?.body) {
            if (typeof init.body === 'string') {
              const parsed = JSON.parse(init.body) as Record<string, unknown>
              parsed.turnstileToken = currentToken()
              init = { ...init, body: JSON.stringify(parsed) }
            } else if (init.body instanceof FormData) {
              const raw = init.body.get('_payload')
              const parsed = (typeof raw === 'string' ? JSON.parse(raw) : {}) as Record<
                string,
                unknown
              >
              parsed.turnstileToken = currentToken()
              init.body.set('_payload', JSON.stringify(parsed))
            }
          }
        } catch {
          // never block the auth request on captcha plumbing errors client-side;
          // the server fails closed when keys are configured.
        }
        const res = await originalFetch(input, init)
        // Turnstile tokens are single-use: reset after auth attempts only
        // (resetting on every fetch would wipe a solved captcha).
        if (isAuthAttempt) {
          try {
            window.__turnstileToken = ''
            window.turnstile?.reset()
          } catch {}
        }
        return res
      }
    }

    const render = () => {
      if (ref.current && window.turnstile && !ref.current.hasChildNodes()) {
        window.turnstile.render(ref.current, {
          sitekey: siteKey,
          theme: 'auto',
          callback: (token: string) => {
            window.__turnstileToken = token
          },
          'expired-callback': () => {
            window.__turnstileToken = ''
          },
          'error-callback': () => {
            window.__turnstileToken = ''
          },
        })
      }
    }

    if (window.turnstile) {
      render()
    } else {
      const script = document.createElement('script')
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
      script.async = true
      script.defer = true
      script.onload = render
      document.head.appendChild(script)
    }
    return () => { observer.disconnect(); clearTimeout(stop) }
  }, [siteKey])

  return (
    <>
      {/* Forgot-password is disabled: never show the link (no flash). */}
      <style>{'a[href*="/forgot"]{display:none !important}'}</style>
      {siteKey ? (
        <div id="tefahad-turnstile" style={{ display: 'flex', justifyContent: 'center', margin: '1rem 0 0.25rem' }}>
          <div ref={ref} />
        </div>
      ) : null}
    </>
  )
}
