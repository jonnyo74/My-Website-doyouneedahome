'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { bedsLabel, cardRotationMs, priceDisplay, showsNewListing, showsOpenHouse, showsPriceReduced, soldDateDisplay, statusBadgeClasses, type Listing } from '@/lib/listings'

export default function ListingCard({ listing }: { listing: Listing; index?: number }) {
  const bathsDisplay = listing.bathsHalf > 0
    ? `${listing.bathsFull}.${listing.bathsHalf === 1 ? 5 : listing.bathsHalf}`
    : `${listing.bathsFull}`

  // Best three: hero shot plus the first two gallery photos (curated exterior
  // shots). A listing with no photos of the house yet falls back to its
  // community shots so the card still moves instead of sitting frozen.
  const ownPhotos = [listing.heroPhoto, ...listing.photos].filter(
    (p): p is { src: string; alt: string } => Boolean(p),
  )
  const photos = (
    ownPhotos.length > 1
      ? ownPhotos
      : [...ownPhotos, ...(listing.communityPhotos ?? [])]
  ).slice(0, 3)

  const [active, setActive] = useState(0)
  const intervalMs = cardRotationMs(listing.slug)

  // The crossfade already stands down under prefers-reduced-motion via
  // motion-reduce:transition-none, but the photos kept swapping regardless —
  // a hard cut is arguably worse than the fade. Freeze the rotation entirely
  // for anyone who asked for reduced motion (WCAG 2.3.3), and stay on the
  // hero shot, which is the one the card is meant to lead with.
  useEffect(() => {
    if (photos.length <= 1) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduced.matches) return
    const id = setInterval(() => {
      setActive((i) => (i + 1) % photos.length)
    }, intervalMs)
    const onChange = () => {
      if (reduced.matches) {
        clearInterval(id)
        setActive(0)
      }
    }
    reduced.addEventListener('change', onChange)
    return () => {
      clearInterval(id)
      reduced.removeEventListener('change', onChange)
    }
  }, [photos.length, intervalMs])

  // Same problem the listing page's banner has: the cards are statically
  // generated, so a build from before the open house would keep advertising it
  // afterwards. Render it server-side, then drop it in the browser once the
  // last window has closed.
  const openHouses = listing.openHouses
  const [openHouseOver, setOpenHouseOver] = useState(false)
  useEffect(() => {
    if (!openHouses?.length) return
    const latest = Math.max(...openHouses.map((o) => new Date(o.endsAt).getTime()))
    if (Number.isFinite(latest) && Date.now() > latest) setOpenHouseOver(true)
  }, [openHouses])

  const showOpenHouse = showsOpenHouse(listing) && !openHouseOver

  return (
    <Link
      href={`/listings/${listing.slug}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card transition hover:-translate-y-1 hover:border-gold-500/40 hover:shadow-card-hover"
    >
      {/* Photo thumbnail */}
      <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
        {photos.length > 0 ? (
          photos.map((photo, i) => (
            // next/image, not <img>: the source JPEGs run 300–500 KB each and
            // every card carries three, so a page of cards was megabytes of
            // full-size photos. Lazy because cards always sit below the fold.
            <Image
              key={photo.src}
              fill
              sizes="(min-width: 1280px) 400px, (min-width: 640px) 50vw, 100vw"
              // All three frames sit in the DOM at once, so three alt strings
              // would land in this link's accessible name. Only the lead photo
              // describes the card; the rotation is presentational.
              alt={i === 0 ? photo.alt : ''}
              src={photo.src}
              loading="lazy"
              // Crossfade plus a slow settle out of a 4% overscan, so the
              // incoming photo drifts in rather than snapping into place.
              className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[1400ms] ease-out motion-reduce:transition-none ${
                i === active ? 'scale-100 opacity-100' : 'scale-[1.04] opacity-0'
              }`}
            />
          ))
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-sky-100 via-blue-50 to-slate-100" />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="absolute left-4 top-3 flex flex-wrap gap-2">
          <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${statusBadgeClasses(listing.status, 'solid')}`}>
            {listing.status}
          </span>
          {showsNewListing(listing) && (
            <span className="rounded-full bg-red-600/95 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
              New Listing
            </span>
          )}
          {showsPriceReduced(listing) && (
            <span className="rounded-full bg-gold-500/90 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
              Price Reduced
            </span>
          )}
          {showOpenHouse && (
            <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-gold-700">
              Open House
            </span>
          )}
        </div>
        <span className="absolute bottom-3 left-4 font-serif text-xl font-semibold text-white drop-shadow">
          {priceDisplay(listing)}
        </span>
      </div>

      {/* The badge above says there is one; this says when. Sits between the
          photo and the content block so it reads as part of the card rather
          than as an overlay competing with the price. */}
      {showOpenHouse && (
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 border-b border-gold-200 bg-gold-50 px-6 py-2.5">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-700">
            Open House
          </span>
          {openHouses?.map((oh) => (
            <span key={oh.endsAt} className="text-sm font-semibold text-slate-900">
              {oh.date} · {oh.time}
            </span>
          ))}
        </div>
      )}

      {/* The closing date, in the slot the open house strip uses — the two can
          never collide, since a home under contract stops advertising showings.
          "SOLD" alone reads as undated and could be from any year; the date is
          what makes it proof. */}
      {listing.status === 'Sold' && soldDateDisplay(listing) && (
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 border-b border-slate-200 bg-slate-50 px-6 py-2.5">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
            Sold
          </span>
          <span className="text-sm font-semibold text-slate-900">{soldDateDisplay(listing)}</span>
        </div>
      )}

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-600">
          {listing.city}, {listing.state}
        </p>
        <h3 className="mt-2 text-lg font-semibold text-slate-900 transition group-hover:text-gold-600">
          {listing.address}
        </h3>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-600">
          <span>{bedsLabel(listing)}</span>
          <span>{bathsDisplay} Baths</span>
          <span>{listing.livingSqft.toLocaleString()} Sq Ft</span>
        </div>
        <span className="mt-5 inline-flex text-sm font-semibold text-gold-600 transition group-hover:text-gold-700">
          View Listing →
        </span>
      </div>
    </Link>
  )
}
