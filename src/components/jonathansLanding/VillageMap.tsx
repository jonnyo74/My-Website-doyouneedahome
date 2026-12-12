'use client'

import ExtLink from '@/components/ExtLink'
import { useEffect, useRef, useState } from 'react'
import { btnOutline } from '@/components/clubCommunity/ui'

const SRC = '/images/jonathans-landing/jonathans-landing-map.svg'
const TITLE = 'Interactive map of the villages of Jonathan’s Landing'
const ZOOMS = [1, 1.5, 2, 3]

/**
 * The village map. It is an SVG document in a frame so its numbered villages
 * are real links: choosing one moves the page to that village. The full-screen
 * view uses a native dialog (Escape closes it) with zoom steps and scrolling.
 *
 * Also opens a village's details panel whenever the address points at it.
 */
export default function VillageMap() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)
  const [zoom, setZoom] = useState(0)

  useEffect(() => {
    const reveal = () => {
      const id = window.location.hash.slice(1)
      if (!id.startsWith('village-')) return
      const card = document.getElementById(id)
      const panel = card?.querySelector('details')
      if (!card || !panel) return
      if (dialog.current?.open) dialog.current.close()
      panel.open = true
      card.scrollIntoView({ block: 'start' })
    }
    reveal()
    // Arriving on a village link, the listings above are still loading and push
    // the card down. Settle on it again, unless the reader has started to move.
    let moved = false
    const stop = () => (moved = true)
    const inputs = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const
    inputs.forEach((e) => window.addEventListener(e, stop, { passive: true, once: true }))
    const timers = [1200, 3500].map((ms) => window.setTimeout(() => !moved && reveal(), ms))
    window.addEventListener('hashchange', reveal)
    return () => {
      timers.forEach(clearTimeout)
      inputs.forEach((e) => window.removeEventListener(e, stop))
      window.removeEventListener('hashchange', reveal)
    }
  }, [])

  const show = () => {
    setZoom(0)
    setOpen(true)
    dialog.current?.showModal()
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={show} className={btnOutline}>Open full-screen map</button>
        <ExtLink href={SRC} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-gold-600 underline-offset-4 hover:underline">
          Open the map on its own →
        </ExtLink>
      </div>
      <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
        <iframe src={SRC} title={TITLE} loading="lazy" className="block aspect-[1000/1394] w-full" />
      </div>
      <dialog
        ref={dialog}
        onClose={() => setOpen(false)}
        aria-label={TITLE}
        className="m-0 h-[100dvh] max-h-none w-screen max-w-none bg-white p-0 backdrop:bg-navy-950/80"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-3">
            <div className="flex gap-2">
              <button type="button" className="h-10 w-10 rounded-full border border-slate-300 text-lg font-semibold disabled:opacity-40" onClick={() => setZoom((z) => z - 1)} disabled={zoom === 0} aria-label="Zoom out">−</button>
              <button type="button" className="h-10 w-10 rounded-full border border-slate-300 text-lg font-semibold disabled:opacity-40" onClick={() => setZoom((z) => z + 1)} disabled={zoom === ZOOMS.length - 1} aria-label="Zoom in">+</button>
            </div>
            <p className="hidden text-sm text-slate-600 sm:block">Choose a numbered village to read about it.</p>
            <button type="button" onClick={() => dialog.current?.close()} className="rounded-full bg-navy-950 px-5 py-2.5 text-sm font-semibold text-white">Close map</button>
          </div>
          <div className="min-h-0 flex-1 overflow-auto">
            {open && (
              <div className="mx-auto" style={{ width: `${ZOOMS[zoom] * 100}%`, maxWidth: `${ZOOMS[zoom] * 1000}px` }}>
                <iframe src={SRC} title={`${TITLE}, full screen`} className="block aspect-[1000/1394] w-full" />
              </div>
            )}
          </div>
        </div>
      </dialog>
    </div>
  )
}
