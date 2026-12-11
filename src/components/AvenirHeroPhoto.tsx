import Image from 'next/image'

// The one real Avenir photograph in the repository: the main-entrance monument,
// photographed by John Oliver in April 2026 (EXIF stripped, 1200x1600).
// Shared by the hub and the neighborhood guides. It is the entrance to the whole
// community, so on a neighborhood page the caption says so and does not pass it
// off as a photo of that neighborhood.
export const AVENIR_ENTRANCE = {
  src: '/images/avenir/avenir-entrance.jpg',
  alt: 'The Avenir entrance monument in Palm Beach Gardens: a coral-stone tower with a copper dome and AVENIR lettering, framed by white pergolas and fountains under a blue sky',
  width: 1200,
  height: 1600,
} as const

export default function AvenirHeroPhoto({ neighborhood }: { neighborhood?: string }) {
  return (
    <figure className="mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:max-w-none">
      <Image
        src={AVENIR_ENTRANCE.src}
        alt={AVENIR_ENTRANCE.alt}
        width={AVENIR_ENTRANCE.width}
        height={AVENIR_ENTRANCE.height}
        preload
        fetchPriority="high"
        sizes="(min-width: 1024px) 360px, (min-width: 640px) 448px, 100vw"
        className="aspect-[4/3] w-full object-cover object-[50%_18%] lg:aspect-[3/4] lg:object-[50%_40%]"
      />
      <figcaption className="px-4 py-2 text-xs leading-5 text-slate-600">
        {neighborhood
          ? `The main entrance to Avenir. This is the entrance to the whole community, not a photo of ${neighborhood}. Photo: John Oliver, April 2026.`
          : 'The main entrance to Avenir, Palm Beach Gardens. Photo: John Oliver, April 2026.'}
      </figcaption>
    </figure>
  )
}
