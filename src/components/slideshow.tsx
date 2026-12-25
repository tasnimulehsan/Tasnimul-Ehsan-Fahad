'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'

import { PHOTOS, PHOTOGRAPHY_PROFILES } from '@/lib/photography'

const AUTOPLAY_MS = 5200

export function PhotographySlideshow() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchX = useRef<number | null>(null)
  const total = PHOTOS.length

  const go = useCallback(
    (next: number) => setIndex(((next % total) + total) % total),
    [total],
  )

  useEffect(() => {
    if (paused) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => setIndex((i) => (i + 1) % total), AUTOPLAY_MS)
    return () => window.clearInterval(id)
  }, [paused, total, index])

  const photo = PHOTOS[index]

  return (
    <div
      className="slideshow"
      role="region"
      aria-roledescription="carousel"
      aria-label="Photography slideshow"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        if (Math.abs(dx) > 42) go(index + (dx < 0 ? 1 : -1))
        touchX.current = null
      }}
    >
      <div className="slideshow-stage">
        {PHOTOS.map((p, i) => (
          <div
            key={p.src}
            className={`slideshow-slide${i === index ? ' is-active' : ''}`}
            aria-hidden={i !== index}
          >
            <Image
              src={p.src}
              alt={p.title}
              fill
              sizes="(max-width: 768px) 100vw, 1152px"
              className="slideshow-img"
              priority={i === 0}
            />
          </div>
        ))}

        <div className="slideshow-shade" aria-hidden />

        <div className="slideshow-caption" key={photo.src}>
          <p className="slideshow-kicker">
            {photo.category} · {index + 1} / {total}
          </p>
          <h3 className="slideshow-title">{photo.title}</h3>
          <p className="slideshow-text">{photo.caption}</p>
        </div>

        <button
          type="button"
          className="slideshow-arrow slideshow-prev"
          aria-label="Previous photo"
          onClick={() => go(index - 1)}
        >
          ←
        </button>
        <button
          type="button"
          className="slideshow-arrow slideshow-next"
          aria-label="Next photo"
          onClick={() => go(index + 1)}
        >
          →
        </button>

        <div className="slideshow-progress" aria-hidden>
          <span
            key={`${index}-${paused}`}
            className={paused ? 'is-paused' : ''}
            style={{ animationDuration: `${AUTOPLAY_MS}ms` }}
          />
        </div>
      </div>

      <div className="slideshow-thumbs" role="tablist" aria-label="Choose photo">
        {PHOTOS.map((p, i) => (
          <button
            key={p.src}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Show ${p.title}`}
            className={`slideshow-thumb${i === index ? ' is-active' : ''}`}
            onClick={() => go(i)}
          >
            <Image src={p.src} alt="" fill sizes="96px" className="slideshow-thumb-img" />
          </button>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <span className="muted text-sm font-semibold">More of my photography:</span>
        {PHOTOGRAPHY_PROFILES.map((profile) => (
          <a
            key={profile.platform}
            href={profile.url}
            target="_blank"
            rel="noreferrer"
            className="btn-ghost magnetic !py-2 !px-4 text-sm"
          >
            {profile.platform} ↗
          </a>
        ))}
      </div>
    </div>
  )
}
