'use client'

import ExtLink from '@/components/ExtLink'
import { useEffect, useRef, useState } from 'react'

/**
 * On phones, the Follow Up Boss call/text widget sits over the photo galleries
 * and the street map. While either section is on screen this hides the vendor
 * frame (data-cta-compact, see globals.css) and offers the same two actions
 * from a small button in the site header, where it covers no page content.
 *
 * Nothing opens by itself. The vendor's own state, including a dismissal, is
 * never read or written, so its widget comes back exactly as the visitor left it.
 */
const SECTIONS = ['photos', 'street-map']
const ATTR = 'data-cta-compact'
const HEADER = 80
const PHONE = '+15617837733'
const PHONE_LABEL = '(561) 783-7733'

const action =
  'flex min-h-11 items-center justify-center rounded-full px-5 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-report-gold-dark'

export default function MirasolCompactContact() {
  const [active, setActive] = useState(false)
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const phone = window.matchMedia('(max-width: 767px)')
    const root = document.documentElement
    let frame = 0
    const update = () => {
      frame = 0
      const on =
        phone.matches &&
        SECTIONS.some((id) => {
          const r = document.getElementById(id)?.getBoundingClientRect()
          return !!r && r.top < window.innerHeight && r.bottom > HEADER
        })
      if (on) root.setAttribute(ATTR, '')
      else {
        root.removeAttribute(ATTR)
        setOpen(false)
      }
      setActive(on)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame) cancelAnimationFrame(frame)
      root.removeAttribute(ATTR)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const outside = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false)
    }
    const escape = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggle.current?.focus()
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [open])

  if (!active) return null

  return (
    <div ref={box} data-compact-contact className="md:hidden">
      <button
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls="mi-compact-contact"
        onClick={() => setOpen((o) => !o)}
        className="fixed right-[66px] top-[14px] z-[60] flex h-11 items-center rounded-full border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-900 shadow-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-report-gold-dark"
      >
        Call / Text
      </button>
      {open && (
        <div id="mi-compact-contact" className="fixed right-3 top-[78px] z-[60] w-64 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl">
          <p className="text-sm font-semibold text-slate-900">DO Homes Group<span className="block whitespace-nowrap">{PHONE_LABEL}</span></p>
          <div className="mt-3 grid gap-2">
            <ExtLink href={`tel:${PHONE}`} className={`${action} bg-navy-950 text-white`}>Call</ExtLink>
            <ExtLink href={`sms:${PHONE}`} className={`${action} border border-slate-300 text-slate-900`}>Text</ExtLink>
            <button
              type="button"
              onClick={() => {
                setOpen(false)
                toggle.current?.focus()
              }}
              className={`${action} text-slate-600`}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
