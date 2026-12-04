import type { Metadata } from 'next'
import CountryClubHub from '@/components/CountryClubHub'
import { HUB_PATH } from '@/lib/countryClubs'

const title = 'Palm Beach County Country Clubs Compared | DO Homes Group'
const description =
  'Compare country club communities in Jupiter, Palm Beach Gardens and across Palm Beach County: which require membership, golf, boating, home types and what to ask.'

// John Oliver's own photo (public/images/mirasol/SOURCES.md). The sitewide
// og-image.jpg is a condo tower, the wrong picture for this page.
const image = {
  url: '/images/mirasol/mirasol-sign-lake-fountain.jpg',
  width: 2048,
  height: 1536,
  alt: 'The Mirasol sign wall beside a lake with a fountain in Palm Beach Gardens',
}

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: HUB_PATH },
  openGraph: { title, description, url: HUB_PATH, images: [image] },
  twitter: { card: 'summary_large_image', title, description, images: [image.url] },
}

export default function Page() {
  return <CountryClubHub />
}
