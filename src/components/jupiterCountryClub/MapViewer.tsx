'use client'

import ExtLink from '@/components/ExtLink'
import { useRef, useState } from 'react'
import { btnOutline } from '@/components/clubCommunity/ui'

interface Props {
  src: string
  alt: string
  width: number
  height: number
}

const zoomBtn = 'rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-900 disabled:opacity-40'
const ZOOMS = [100, 150, 220, 300]

/**
 * The community map, with a full-screen view. The full-screen view is a native
 * <dialog>, so Escape closes it and focus stays inside without extra script.
 * The "open the map file" link works with script off.
 */
export default function MapViewer({ src, alt, width, height }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [zoom, setZoom] = useState(0)

  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={() => dialog.current?.showModal()} className={btnOutline}>
          View map full screen
        </button>
        <ExtLink href={src} target="_blank" rel="noopener" className="text-sm font-semibold text-gold-600 underline-offset-4 hover:underline">
          Open the map file ↗
        </ExtLink>
      </div>

      {/* The map is tall, so it is held to a readable width. */}
      <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" className="mx-auto h-auto w-full max-w-[760px]" />
      </div>

      <dialog
        ref={dialog}
        aria-label="Full screen community map"
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-white p-0 backdrop:bg-navy-950/80"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-3">
            <div className="flex gap-2">
              <button type="button" onClick={() => setZoom((z) => Math.max(0, z - 1))} disabled={zoom === 0} className={zoomBtn} aria-label="Zoom out">−</button>
              <button type="button" onClick={() => setZoom((z) => Math.min(ZOOMS.length - 1, z + 1))} disabled={zoom === ZOOMS.length - 1} className={zoomBtn} aria-label="Zoom in">+</button>
            </div>
            <button type="button" onClick={() => dialog.current?.close()} className={zoomBtn}>Close map</button>
          </div>
          {/* A scrollable region must be keyboard-focusable (WCAG 2.1.1). */}
          {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
          <div className="flex-1 overflow-auto" tabIndex={0} role="region" aria-label="Map, scrollable">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" style={{ width: `${ZOOMS[zoom]}%`, maxWidth: 'none' }} className="mx-auto h-auto" />
          </div>
        </div>
      </dialog>
    </>
  )
}
