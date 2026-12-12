import Link from 'next/link'
import ContactForm from '@/components/ContactForm'

// "River Road" could not be matched to a recorded subdivision or an MLS name
// (county layers and Ylopo autocomplete, 2026-12-12), so this page shows no
// listings and makes no claims about one place. It is noindexed and left out of
// the sitemap until a redirect or a real definition is approved.

export default function RiverRoadNotice() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <nav aria-label="Breadcrumb" className="text-sm text-gray-600">
        <Link href="/communities" className="underline">Communities</Link> /{' '}
        <Link href="/communities/jupiter" className="underline">Jupiter</Link> / River Road
      </nav>
      <h1 className="mt-4 text-3xl font-semibold sm:text-4xl">Buying or selling on a River Road address in Jupiter?</h1>
      <p className="mt-4 text-lg leading-relaxed">
        River Road is a street name used in more than one part of Jupiter, not a single neighborhood with its own listing
        search. Those streets differ in waterfront access, ownership and rules, so we would rather look up your address than
        show you homes from somewhere else.
      </p>
      <p className="mt-4 leading-relaxed">
        Send us the address and we will pull what public records show about it: the parcel, the flood zone, any recorded
        association and recent sales nearby. For water access, ask about seawall condition, permitted dockage and bridge
        clearances on the route you would take.
      </p>
      <ul className="mt-6 list-disc space-y-2 pl-5">
        <li><Link href="/communities/jupiter" className="underline">Jupiter homes and neighborhoods</Link></li>
        <li><Link href="/kayak-launches-jupiter-tequesta" className="underline">Kayak launches in Jupiter and Tequesta</Link></li>
      </ul>
      <div className="mt-10">
        <h2 className="mb-4 text-2xl font-semibold">Ask us about an address</h2>
        <ContactForm ctaPlacement="community-inline" pageName="River Road" idPrefix="river-road" />
      </div>
    </main>
  )
}
