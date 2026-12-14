'use client'

import { useEffect, useRef, useState } from 'react'

const SCRIPT_SRC = 'https://search.doyouneedahome.com/build/js/widgets-1.0.0.js'
const PLACEHOLDER = 'City, Neighborhood or Zipcode'

/**
 * The home page hero's property search. Ylopo's widget script is the largest
 * single long task on the page (about 350 ms on a throttled phone), so it is
 * not loaded with the page. A look-alike box shows straight away; the first
 * tap, click or focus on it loads the real widget into the same spot, moves
 * focus to it and carries over anything already typed. If the script cannot
 * load, the box becomes a plain link to the full search.
 */
export default function HeroSearch({ fallbackHref }: { fallbackHref: string }) {
  const host = useRef<HTMLDivElement>(null)
  const typed = useRef('')
  const [state, setState] = useState<'idle' | 'loading' | 'ready' | 'failed'>('idle')

  const load = () => {
    if (state !== 'idle') return
    setState('loading')
    ;(window as unknown as { YLOPO_WIDGETS: unknown }).YLOPO_WIDGETS = { domain: 'search.doyouneedahome.com' }
    const script = document.createElement('script')
    script.src = SCRIPT_SRC
    script.async = true
    script.onerror = () => setState('failed')
    document.body.appendChild(script)
  }

  // The widget renders its own input into the host div. Once it is there,
  // drop the look-alike and hand over focus and any typed text.
  useEffect(() => {
    if (state !== 'loading' || !host.current) return
    const el = host.current
    const done = () => {
      const input = el.querySelector('input')
      if (!input) return false
      setState('ready')
      if (typed.current) {
        const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set
        set?.call(input, typed.current)
        input.dispatchEvent(new Event('input', { bubbles: true }))
      }
      input.focus()
      return true
    }
    if (done()) return
    const observer = new MutationObserver(() => { if (done()) observer.disconnect() })
    observer.observe(el, { childList: true, subtree: true })
    const timeout = setTimeout(() => { observer.disconnect(); setState((s) => (s === 'loading' ? 'failed' : s)) }, 8000)
    return () => { observer.disconnect(); clearTimeout(timeout) }
  }, [state])

  return (
    <div className="min-w-0">
      <div ref={host} className="YLOPO_searchWidget min-w-0" />
      {state === 'failed' ? (
        <a
          href={fallbackHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-[52px] items-center gap-3 rounded bg-white px-4 text-sm font-semibold text-slate-700"
        >
          Search all Palm Beach County homes ↗<span className="sr-only"> (opens in a new tab)</span>
        </a>
      ) : state !== 'ready' ? (
        <form role="search" aria-label="Property search" onSubmit={(e) => { e.preventDefault(); load() }}>
          <label className="flex h-[52px] items-center gap-3 rounded bg-white px-4 text-slate-500">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="shrink-0 text-slate-400">
              <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
            </svg>
            <span className="sr-only">Search homes by city, neighborhood or ZIP code</span>
            <input
              type="text"
              placeholder={PLACEHOLDER}
              autoComplete="off"
              onPointerDown={load}
              onFocus={load}
              onChange={(e) => { typed.current = e.target.value }}
              className="w-full min-w-0 bg-transparent text-base text-slate-800 placeholder:text-slate-500 focus:outline-none"
            />
            {state === 'loading' && <span className="sr-only" role="status">Loading search</span>}
          </label>
        </form>
      ) : null}
    </div>
  )
}
