'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

export interface FadeGalleryPhoto {
  src: string
  alt: string
}

// Three photos across (one on a phone). Every few seconds the set fades slowly
// out and the next set fades in. Arrows and dots jump around, hovering or
// focusing the gallery pauses it, and for anyone who asked for reduced motion
// it never advances on its own. Clicking a photo opens it full size.
const FADE_MS = 1100
const HOLD_MS = 5500

export default function FadeGallery({ photos, label }: { photos: FadeGalleryPhoto[]; label: string }) {
  const [perPage, setPerPage] = useState(3)
  const [page, setPage] = useState(0)
  const [visible, setVisible] = useState(true)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const wide = window.matchMedia('(min-width: 640px)')
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => {
      setPerPage(wide.matches ? 3 : 1)
      setReduced(motion.matches)
    }
    sync()
    wide.addEventListener('change', sync)
    motion.addEventListener('change', sync)
    return () => {
      wide.removeEventListener('change', sync)
      motion.removeEventListener('change', sync)
    }
  }, [])

  const pages = Math.max(1, Math.ceil(photos.length / perPage))
  const current = Math.min(page, pages - 1)
  // The last page slides back so it is always full instead of ending short.
  const start = Math.max(0, Math.min(current * perPage, photos.length - perPage))
  const shown = photos.slice(start, start + perPage)

  const goTo = useCallback(
    (next: number) => {
      if (next === current) return
      if (reduced) {
        setPage(next)
        return
      }
      setVisible(false)
      if (timer.current) clearTimeout(timer.current)
      timer.current = setTimeout(() => {
        setPage(next)
        setVisible(true)
      }, FADE_MS)
    },
    [current, reduced],
  )

  // Warm the next set so the fade-in never waits on the network.
  useEffect(() => {
    const next = (current + 1) % pages
    const s = Math.max(0, Math.min(next * perPage, photos.length - perPage))
    photos.slice(s, s + perPage).forEach((p) => {
      const img = new Image()
      img.src = p.src
    })
  }, [current, pages, perPage, photos])

  useEffect(() => {
    if (reduced || paused || pages < 2) return
    const id = setTimeout(() => goTo((current + 1) % pages), HOLD_MS)
    return () => clearTimeout(id)
  }, [current, pages, paused, reduced, goTo])

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current)
  }, [])

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
    >
      <div
        className="grid grid-cols-1 gap-1.5 overflow-hidden rounded-2xl sm:grid-cols-3"
        style={{ opacity: visible ? 1 : 0, transition: `opacity ${FADE_MS}ms ease-in-out` }}
      >
        {shown.map((photo) => (
          <a key={photo.src} href={photo.src} target="_blank" rel="noopener noreferrer" className="relative block aspect-[4/3] overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photo.src} alt={photo.alt} className="h-full w-full object-cover" />
          </a>
        ))}
      </div>

      {pages > 1 && (
        <div className="mt-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => goTo((current - 1 + pages) % pages)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 text-slate-600 transition hover:border-gold-500 hover:text-gold-600"
              aria-label="Previous photos"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => goTo((current + 1) % pages)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 text-slate-600 transition hover:border-gold-500 hover:text-gold-600"
              aria-label="Next photos"
            >
              →
            </button>
          </div>
          <div className="flex flex-wrap items-center justify-end gap-2">
            {Array.from({ length: pages }, (_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show photos ${i * perPage + 1} to ${Math.min((i + 1) * perPage, photos.length)}`}
                aria-current={i === current}
                className={`h-2.5 rounded-full transition-all ${i === current ? 'w-6 bg-gold-500' : 'w-2.5 bg-slate-300 hover:bg-slate-400'}`}
              />
            ))}
          </div>
        </div>
      )}
      <p className="mt-3 text-xs text-slate-500">Click any photo to view it full-size.</p>
    </div>
  )
}
