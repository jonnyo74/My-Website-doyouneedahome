import type { Metadata } from 'next'
import EstatesHub from '@/components/estates/EstatesHub'
import { HUB_PATH } from '@/lib/estates/hub'

const title = 'Palm Beach County Estates & Acreage Communities | Gated, Equestrian & Large-Lot Homes'
const description =
  'Compare estate and acreage communities in Palm Beach County: guard-gated estates, private-stable zoning, large-lot golf, lot sizes, public water and what is for sale now.'

// A county aerial of Rustic Lakes itself (public/images/rustic-lakes/SOURCES.md),
// described as what it is. The sitewide og-image.jpg is a condo tower.
const image = {
  url: '/images/rustic-lakes/rustic-lakes-aerial.jpg',
  width: 2000,
  height: 1140,
  alt: 'Aerial of Rustic Lakes, Palm Beach Gardens (Aerial: Palm Beach County, 2026)',
}

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: HUB_PATH },
  openGraph: { title, description, url: HUB_PATH, images: [image] },
  twitter: { card: 'summary_large_image', title, description, images: [image.url] },
}

export default function Page() {
  return <EstatesHub />
}
