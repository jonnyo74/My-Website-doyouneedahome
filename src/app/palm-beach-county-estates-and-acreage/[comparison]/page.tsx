import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import ComparisonPage from '@/components/estates/ComparisonPage'
import { comparisonParams, comparisonPath, comparedSlugs, getComparison } from '@/lib/estates/comparisons'

// The estates comparisons (src/lib/estates/comparisons.ts): batch 1 publishes three
// head-to-heads and the no-mandatory-golf theme. Only those slugs are built; any
// other path under the hub is a 404 (dynamicParams = false, and notFound() below).

export const dynamicParams = false

export function generateStaticParams() {
  return comparisonParams()
}

/** A county aerial of the first community compared, described as what it is (public/images/<slug>/SOURCES.md). */
const AERIAL_ALT: Record<string, string> = {
  steeplechase: 'Aerial of Steeplechase, Palm Beach Gardens (Aerial: Palm Beach County, 2026)',
  'bay-hill-estates': 'Aerial of Bay Hill Estates, Palm Beach Gardens (Aerial: Palm Beach County, 2026)',
}

export async function generateMetadata({ params }: { params: Promise<{ comparison: string }> }): Promise<Metadata> {
  const { comparison } = await params
  const c = getComparison(comparison)
  if (!c) return {}
  const path = comparisonPath(c.slug)
  const first = comparedSlugs(c)[0]
  const image = AERIAL_ALT[first]
    ? { url: `/images/${first}/${first}-aerial.jpg`, width: 2000, height: 1140, alt: AERIAL_ALT[first] }
    : undefined
  return {
    title: c.meta.title,
    description: c.meta.description,
    alternates: { canonical: path },
    openGraph: { title: c.meta.title, description: c.meta.description, url: path, ...(image && { images: [image] }) },
    twitter: { card: image ? 'summary_large_image' : 'summary', title: c.meta.title, description: c.meta.description, ...(image && { images: [image.url] }) },
  }
}

export default async function Page({ params }: { params: Promise<{ comparison: string }> }) {
  const { comparison } = await params
  const c = getComparison(comparison)
  if (!c) notFound()
  return <ComparisonPage c={c} />
}
