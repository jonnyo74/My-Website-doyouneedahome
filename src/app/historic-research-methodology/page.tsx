import type { Metadata } from 'next'
import Link from 'next/link'
import ExtLink from '@/components/ExtLink'
import { PBI_NOISE_SOURCE } from '@/lib/historicWpb/pbiNoise'
import { SITE_URL } from '@/lib/site'

// The methods the Historic West Palm Beach hub and district guides actually use.
// Change this page when the method changes (docs/historic-community-development-playbook.md).

const PATH = '/historic-research-methodology'
const HUB = '/communities/historic-west-palm-beach'
const TITLE = 'Historic Neighborhood Research Methodology & Editorial Standards'
const DESCRIPTION = 'How DO Homes Group researches West Palm Beach historic districts: boundaries, parcel figures, flood and airport noise mapping, listings, sources and corrections.'

export const metadata: Metadata = {
  title: 'Historic Neighborhood Research Methodology | DO Homes Group',
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}${PATH}`,
    images: [{ url: '/images/el-cid/el-cid-wpb-home.webp', alt: 'A home in the El Cid historic district, West Palm Beach' }],
  },
}

type Block = { id: string; title: string; text: React.ReactNode[] }

const link = 'font-semibold text-gold-600 underline underline-offset-4'
const Out = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <ExtLink href={href} target="_blank" rel="noopener noreferrer" className={link}>{children}</ExtLink>
)

const BLOCKS: Block[] = [
  {
    id: 'boundaries',
    title: 'District boundaries',
    text: [
      <>We use the City of West Palm Beach’s own map of local historic districts, <Out href="https://wpbgisportal.wpb.org/server/rest/services/Planning/HistoricDistrict/FeatureServer/0">published in the City’s mapping system (GIS)</Out>, as of December 12, 2026. It shows 19 districts: 15 residential, which each have a guide, and four commercial or institutional ones, which do not because there are no homes to list.</>,
      'Some City web pages give other totals. We use the count on the map. A subdivision plat, a neighborhood association area or an MLS neighborhood name is not the same thing as a district.',
    ],
  },
  {
    id: 'designation',
    title: 'Local designation and the National Register',
    text: [
      'Local designation by the City is what brings design review. Listing on the National Register of Historic Places is a separate, honorary recognition with its own boundary. We say a district is on the National Register only when we have read its nomination.',
      'A house being old does not make it designated, and a house inside a district is not necessarily contributing to it. Contributing and noncontributing status comes from the City; ask the City about the specific address.',
    ],
  },
  {
    id: 'parcels',
    title: 'Single-family counts, year built and lot size',
    text: [
      <>Parcel figures come from the <Out href="https://services9.arcgis.com/Gh9awoU677aKree0/arcgis/rest/services/Florida_Statewide_Cadastral/FeatureServer/0">Florida statewide cadastral layer</Out> (Palm Beach County), read in December 2026. A parcel counts for a district when its center point falls inside the City line and its state use code is single family (001).</>,
      'Median year built uses the parcels that carry an actual year built; parcels with none are left out, which is why a year-built count can be one or two lower than the parcel count. Median lot size uses the recorded land area. Duplexes, condos, small apartment buildings and vacant land are not in the single-family figures. County year-built figures can be wrong for old houses.',
      <>Building counts and styles come from the City’s <Out href="https://wpbgisportal.wpb.org/server/rest/services/Planning/Historic_Structures/FeatureServer/0">historic structures survey</Out>, with each building assigned to a district by its center point.</>,
    ],
  },
  {
    id: 'flood',
    title: 'Flood mapping',
    text: [
      <>Flood zone counts place each single-family parcel’s center point on the <Out href="https://hazards.fema.gov/arcgis/rest/services/public/NFHL/MapServer/28">FEMA National Flood Hazard Layer</Out> as read in December 2026. “Shaded Zone X” is the 0.2 percent annual chance area.</>,
      'These numbers describe a district as a whole. They do not tell you about one property. A parcel can span two zones, maps are revised, and homes outside a mapped high-risk zone can flood. Check the FEMA map, elevation and insurance quotes for the address.',
    ],
  },
  {
    id: 'noise',
    title: 'Airport noise contours',
    text: [
      <>The noise lines come from slide 12, “PBI 2024 DNL Noise Contours,” of the <Out href={PBI_NOISE_SOURCE}>April 23, 2026 presentation to the county’s Citizens Committee on Airport Noise</Out>. The airport is now President Donald J. Trump International Airport. These are modeled annual noise exposure for 2024, not sound measurements.</>,
      'DNL is the day-night average sound level: a year of noise energy, with flights from 10 p.m. to 7 a.m. counted 10 decibels louder. It does not describe how loud one aircraft is, and aircraft are heard outside the lines. The FAA treats homes below DNL 65 as compatible, which is a land-use standard and not a promise of quiet. Flight procedures at the airport changed in January 2026, after the year the map models.',
      'No downloadable version of the contours was available to us, so we traced them. We rendered the slide at 400 dpi, fitted it to latitude and longitude (WGS 84) on six runway ends from the FAA’s runway data, with leftover error of about 40 meters or less at those points, traced the DNL 60 and 65 lines by hand, and checked the fit against road junctions. It is close, but it is not a survey.',
      'A parcel is counted inside a contour when its center point is inside the traced line. In Prospect Park / Southland Park about 47 parcel centers, and in Vedado-Hillcrest about 33, lie within 40 meters of the DNL 60 line, so the counts on those pages are rounded and could differ by that order.',
    ],
  },
  {
    id: 'listings',
    title: 'How listings are matched to a district',
    text: [
      'Active listings and recent sales are single-family homes from the MLS feed, matched by the map position in the listing to the City’s district boundary. MLS neighborhood and subdivision names are not used, because they also cover homes outside the districts.',
      'The limits: a listing with a missing or wrong map position, or a withheld street number, is left out; property types other than single family are not shown; and the page shows nothing from elsewhere when a district has no listing. If the feed cannot be read, the page says so instead of claiming there is no inventory. Sales shown are the most recent the feed returned, not a complete sales history.',
    ],
  },
  {
    id: 'sources',
    title: 'Historical sources and architects',
    text: [
      'We start with National Register nominations, then City preservation records and county records, then the Historical Society of Palm Beach County. Each guide lists its sources. Where sources disagree, the page says so or leaves the point out. A draft document is labelled as a draft.',
      'We name an architect or builder for a house only when a document does. A style or the influence of Addison Mizner is never treated as authorship. Private historic houses are named by street, without house numbers. We do not publish information about current residents.',
    ],
  },
  {
    id: 'photography',
    title: 'Photography',
    text: [
      'We use our own photographs where we have them, then properly licensed ones. An illustrative photo says it is not a home in the district. We do not present AI-generated images as photographs, and we do not copy listing, street-view or other sites’ photographs.',
    ],
  },
  {
    id: 'corrections',
    title: 'Review dates and corrections',
    text: [
      'Each guide shows when it was last reviewed. Listings update on their own; history, parcel, flood and noise figures are a dated reading.',
      <>If you find a mistake, <Link href="/contact" className={link}>tell us</Link> with the page and your source. We check it and correct the page when the source supports it.</>,
    ],
  },
]

const BREADCRUMBS = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Historic West Palm Beach', item: `${SITE_URL}${HUB}` },
    { '@type': 'ListItem', position: 3, name: 'Research methodology', item: `${SITE_URL}${PATH}` },
  ],
}

export default function HistoricResearchMethodologyPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMBS) }} />
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-600">Editorial standards</p>
      <h1 className="mt-3 font-serif text-4xl font-semibold leading-tight text-slate-900">{TITLE}</h1>
      <p className="mt-4 leading-8 text-slate-700">
        How we research the <Link href={HUB} className={link}>Historic West Palm Beach</Link> pages, what the figures on them mean, and where they can be wrong. Last reviewed December 2026. John Oliver and Christine Dekant, DO Homes Group, Premier Brokers International.
      </p>
      <nav aria-label="On this page" className="mt-6">
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-700">
          {BLOCKS.map((b) => <li key={b.id}><a href={`#${b.id}`} className="underline underline-offset-4">{b.title}</a></li>)}
        </ul>
      </nav>
      {BLOCKS.map((b) => (
        <section key={b.id} id={b.id} className="scroll-mt-24 pt-10" aria-labelledby={`${b.id}-h`}>
          <h2 id={`${b.id}-h`} className="font-serif text-2xl font-semibold text-slate-900">{b.title}</h2>
          {b.text.map((t, i) => <p key={i} className="mt-3 leading-8 text-slate-700">{t}</p>)}
        </section>
      ))}
    </div>
  )
}
