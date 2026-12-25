'use client'

/*
 * Interactive effects — original implementations inspired by the concepts in
 * github.com/zzfahh/portfolio-effects (MIT License): hanging ID card,
 * lens reveal, and goo "let's collab" button. Rewritten for tefahad.com.
 */

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import { PHOTOS } from '@/lib/photography'

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* ================= 1. Hanging ID card (pendulum + spring lanyard) ================= */

export function HangingIdCard() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const strapRef = useRef<SVGPathElement>(null)
  const strap2Ref = useRef<SVGPathElement>(null)
  const [grabbed, setGrabbed] = useState(false)

  useEffect(() => {
    const wrap = wrapRef.current
    const card = cardRef.current
    if (!wrap || !card) return
    const W = () => wrap.clientWidth
    const anchor = () => ({ x: W() / 2, y: 6 })
    const REST_LEN = 150
    // physics state: pendulum angle + elastic length
    const s = { angle: 0.55, angVel: 0, len: 60, lenVel: 0, dragging: false, started: false, visible: false }
    let raf = 0
    let last = performance.now()
    const pointer = { x: 0, y: 0, px: 0, py: 0, t: 0 }

    const render = () => {
      const a = anchor()
      const x = a.x + Math.sin(s.angle) * s.len
      const y = a.y + Math.cos(s.angle) * s.len
      card.style.transform = `translate(${x - card.offsetWidth / 2}px, ${y}px) rotate(${s.angle * 0.72}rad)`
      const clipY = y + 4
      const sag = Math.min(46, Math.abs(x - a.x) * 0.16 + 14)
      const d = (off: number) =>
        `M ${a.x + off} ${a.y} Q ${a.x + off + (x - a.x) * 0.35} ${a.y + (clipY - a.y) * 0.55 + sag * 0.4} ${x} ${clipY}`
      strapRef.current?.setAttribute('d', d(-26))
      strap2Ref.current?.setAttribute('d', d(26))
    }

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)
      const dt = Math.min(0.032, (now - last) / 1000)
      last = now
      if (!s.started || !s.visible) return
      if (!s.dragging) {
        // pendulum gravity + damping, springy length
        const g = 1500
        s.angVel += (-(g / Math.max(60, s.len)) * Math.sin(s.angle) - s.angVel * 0.55) * dt
        s.angle += s.angVel * dt
        s.lenVel += ((REST_LEN - s.len) * 42 - s.lenVel * 5.2) * dt
        s.len += s.lenVel * dt
        // gentle idle sway so it always feels alive
        if (Math.abs(s.angVel) < 0.02 && Math.abs(s.angle) < 0.02) {
          s.angle = Math.sin(now / 2400) * 0.018
        }
      }
      render()
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          s.visible = e.isIntersecting
          if (e.isIntersecting && !s.started) {
            s.started = true
            if (reducedMotion()) {
              s.angle = 0.04
              s.len = REST_LEN
            }
            render()
          }
        }
      },
      { threshold: 0.25 },
    )
    io.observe(wrap)
    render()
    raf = requestAnimationFrame(tick)

    const onDown = (e: PointerEvent) => {
      s.dragging = true
      setGrabbed(true)
      card.setPointerCapture(e.pointerId)
      const r = wrap.getBoundingClientRect()
      pointer.x = pointer.px = e.clientX - r.left
      pointer.y = pointer.py = e.clientY - r.top
      pointer.t = performance.now()
    }
    const onMove = (e: PointerEvent) => {
      if (!s.dragging) return
      const r = wrap.getBoundingClientRect()
      pointer.px = pointer.x
      pointer.py = pointer.y
      pointer.x = e.clientX - r.left
      pointer.y = e.clientY - r.top
      pointer.t = performance.now()
      const a = anchor()
      const dx = pointer.x - a.x
      const dy = Math.max(30, pointer.y - a.y - 30)
      s.angle = Math.max(-1.15, Math.min(1.15, Math.atan2(dx, dy)))
      s.len = Math.max(70, Math.min(300, Math.hypot(dx, dy)))
      render()
    }
    const onUp = () => {
      if (!s.dragging) return
      s.dragging = false
      setGrabbed(false)
      // fling velocity from last pointer movement
      s.angVel = Math.max(-4.5, Math.min(4.5, (pointer.x - pointer.px) / 26))
      s.lenVel = Math.max(-260, Math.min(260, (pointer.y - pointer.py) * 6))
    }
    card.addEventListener('pointerdown', onDown)
    card.addEventListener('pointermove', onMove)
    card.addEventListener('pointerup', onUp)
    card.addEventListener('pointercancel', onUp)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      card.removeEventListener('pointerdown', onDown)
      card.removeEventListener('pointermove', onMove)
      card.removeEventListener('pointerup', onUp)
      card.removeEventListener('pointercancel', onUp)
    }
  }, [])

  return (
    <div ref={wrapRef} className="idcard-wrap" aria-label="Crew pass card — drag to pull it">
      <svg className="idcard-strap" aria-hidden>
        <defs>
          <linearGradient id="strap-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="55%" stopColor="#ec4899" />
            <stop offset="100%" stopColor="#ff8a00" />
          </linearGradient>
        </defs>
        <path ref={strapRef} fill="none" stroke="url(#strap-grad)" strokeWidth="7" strokeLinecap="round" />
        <path ref={strap2Ref} fill="none" stroke="url(#strap-grad)" strokeWidth="7" strokeLinecap="round" opacity="0.75" />
      </svg>
      <div className="idcard-anchor" aria-hidden />
      <div ref={cardRef} className={`idcard ${grabbed ? 'is-grabbed' : ''}`} role="img"
        aria-label="ID card: Tasnimul Ehsan Fahad, AI, Web and Photography, Khulna, Bangladesh">
        <div className="idcard-clip" aria-hidden />
        <div className="idcard-photo">
          <Image src={PHOTOS[0].src} alt="" fill sizes="260px" className="idcard-photo-img" />
          <span className="idcard-pass">CREW PASS ✦ ALL ACCESS</span>
        </div>
        <div className="idcard-body">
          <p className="idcard-brand">FΛHΛD</p>
          <p className="idcard-name">Tasnimul Ehsan Fahad</p>
          <p className="idcard-roles">AI × Web × Photography</p>
          <div className="idcard-meta">
            <span>Khulna, BD</span>
            <span className="idcard-chip" aria-hidden />
            <span>EST. CURIOSITY</span>
          </div>
          <div className="idcard-barcode" aria-hidden />
          <p className="idcard-hint">↕ pull me</p>
        </div>
      </div>
    </div>
  )
}

/* ================= 2. Lens reveal (photography) ================= */

export function LensReveal() {
  const ref = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState({ x: 62, y: 42 })
  const [active, setActive] = useState(false)
  const photo = PHOTOS[2] // Sundarbans

  const move = (clientX: number, clientY: number) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    setPos({
      x: Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)),
      y: Math.max(0, Math.min(100, ((clientY - r.top) / r.height) * 100)),
    })
  }

  return (
    <div
      ref={ref}
      className="lens"
      onPointerMove={(e) => { setActive(true); move(e.clientX, e.clientY) }}
      onPointerDown={(e) => { setActive(true); move(e.clientX, e.clientY) }}
      onPointerLeave={() => setActive(false)}
      role="img"
      aria-label={`${photo.title} — move the lens to reveal the vivid grade`}
    >
      <Image src={photo.src} alt={photo.title} fill sizes="(max-width:900px) 100vw, 72rem" className="lens-base" />
      <div
        className="lens-reveal"
        style={{ clipPath: `circle(${active ? 150 : 118}px at ${pos.x}% ${pos.y}%)` }}
        aria-hidden
      >
        <Image src={photo.src} alt="" fill sizes="(max-width:900px) 100vw, 72rem" className="lens-vivid" />
        <div className="lens-duotone" />
      </div>
      <div
        className={`lens-ring ${active ? 'is-active' : ''}`}
        style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
        aria-hidden
      >
        <span>✦</span>
      </div>
      <p className="lens-caption">
        <strong>{photo.title}</strong>
        <span>{active ? 'Vivid grade revealed' : 'Move the lens — reveal the grade 🔍'}</span>
      </p>
    </div>
  )
}

/* ================= 3. Goo "Let's collab" floating button ================= */

export function GooCollab() {
  const pathname = usePathname()
  const blobRef = useRef<HTMLSpanElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const [dismissed, setDismissed] = useState(true)

  useEffect(() => {
    try {
      setDismissed(localStorage.getItem('goo-collab-dismissed') === '1')
    } catch {
      setDismissed(false)
    }
  }, [])

  useEffect(() => {
    if (dismissed || reducedMotion()) return
    if (window.matchMedia('(pointer: coarse)').matches) return
    const blob = blobRef.current
    const wrap = wrapRef.current
    if (!blob || !wrap) return
    let raf = 0
    const cur = { x: 0, y: 0 }
    const target = { x: 0, y: 0 }
    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect()
      const cx = r.left + r.width / 2
      const cy = r.top + r.height / 2
      const dx = e.clientX - cx
      const dy = e.clientY - cy
      const dist = Math.hypot(dx, dy)
      const reach = dist < 260 ? Math.min(1, (260 - dist) / 160) : 0
      target.x = Math.max(-64, Math.min(64, dx * 0.42)) * reach
      target.y = Math.max(-64, Math.min(20, dy * 0.42)) * reach
    }
    const tick = () => {
      raf = requestAnimationFrame(tick)
      cur.x += (target.x - cur.x) * 0.14
      cur.y += (target.y - cur.y) * 0.14
      const stretch = 1 + Math.min(0.55, Math.hypot(cur.x, cur.y) / 130)
      blob.style.transform = `translate(${cur.x}px, ${cur.y}px) scale(${stretch})`
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    raf = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [dismissed])

  if (dismissed || pathname === '/contact') return null

  return (
    <div ref={wrapRef} className="goo-collab">
      <svg width="0" height="0" aria-hidden style={{ position: 'absolute' }}>
        <defs>
          <filter id="goo-filter">
            <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="blur" />
            <feColorMatrix in="blur" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" />
          </filter>
        </defs>
      </svg>
      <div className="goo-stage" aria-hidden>
        <span ref={blobRef} className="goo-blob" />
        <span className="goo-base" />
      </div>
      <Link href="/contact" className="goo-label">
        Let’s collab <span aria-hidden>↗</span>
      </Link>
      <button
        type="button"
        className="goo-dismiss"
        aria-label="Dismiss collab button"
        onClick={() => {
          setDismissed(true)
          try { localStorage.setItem('goo-collab-dismissed', '1') } catch {}
        }}
      >
        ×
      </button>
    </div>
  )
}
