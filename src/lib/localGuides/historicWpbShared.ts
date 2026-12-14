// Shared parts of the West Palm Beach historic district guides (batch 1, 2026-12-12).
// The guides use the El Cid layout (LocalGuideLanding) with `historicDistrict` set,
// so their listings and sales are matched to the City boundary by map position.
//
// Boundaries come from the City's own GIS layer, already stored for the hub in
// historicWpb/districtShapes.generated.json. Parcel figures quoted in the guides
// (single-family counts, year built, FEMA zones) were read on 2026-12-12 from the
// Florida statewide cadastral layer (Palm Beach County rows, parcel centroid inside
// the City line) and FEMA's National Flood Hazard Layer.

import shapes from '../historicWpb/districtShapes.generated.json' with { type: 'json' }
import type { GuideLink, GuidePhoto, GuideSection, LngLat } from './types.ts'

const DISTRICTS = (shapes as unknown as { districts: { id: string; name: string; rings: LngLat[][] }[] }).districts

/** The City boundary rings for a district id ("HD-12"). */
export function districtRings(id: string): LngLat[][] {
  const d = DISTRICTS.find((x) => x.id === id)
  if (!d) throw new Error(`No City district ${id}`)
  return d.rings
}

export const HUB_PATH = '/communities/historic-west-palm-beach'

/**
 * No photo John owns was taken inside a district (GPS scan, 2026-12-12), so the
 * guides carry the hub's labeled Unsplash photo until his own street photos exist.
 * See public/images/historic-west-palm-beach/SOURCES.md.
 */
export function illustrativeHero(district: string): GuidePhoto {
  return {
    src: '/images/historic-west-palm-beach/stucco-house-wide.webp',
    width: 1600,
    height: 900,
    alt: 'White 1920s-style stucco house with a shaped parapet behind palms and a garden',
    caption: `Illustrative photo of a 1920s-style Florida stucco house in St. Petersburg. Not ${/^[AEIOU]/.test(district) ? 'an' : 'a'} ${district} home.`,
    credit: 'Photo by Zach Miller / Unsplash',
  }
}

const CITY_HP = 'https://www.wpb.org/Departments/Development-Services/Planning-Division/Historic-Preservation'
const CITY_FAQ = 'https://www.wpb.org/Departments/Development-Services/Planning-Division/Historic-Preservation/Historic-Preservation-FAQs'

/** What local designation asks of an owner. City rules, the same in every district; the lead paragraph is the district's own. */
export function preservationSection(name: string, lead: string): GuideSection {
  return {
    id: 'district',
    nav: 'Preservation',
    eyebrow: 'Historic preservation',
    title: `What owning in ${name} involves`,
    paragraphs: [
      lead,
      'Exterior work generally needs a Certificate of Appropriateness from the City before a building permit. Staff can approve minor items; larger changes go to the Historic Preservation Board. The City does not review interiors, paint color or landscaping, but fences, walls, decks and sheds are reviewed.',
    ],
    points: [
      { title: 'Contributing or not', text: 'Contributing buildings carry the character the district was designated for and get closer review. Noncontributing ones have more latitude. Look up the specific address before you plan work.' },
      { title: 'Windows and doors', text: 'The City asks owners to repair original wood windows where possible. Where replacement is justified, impact-rated aluminum is commonly approved and vinyl generally is not. Ask staff before ordering.' },
      { title: 'Roofs', text: 'Tile roofs are expected to be replaced in kind, and metal is not considered suitable on Spanish styles. Ask before changing any roof material.' },
      { title: 'Additions and new houses', text: 'Both are possible. Scale, placement and materials are reviewed, and new construction usually goes to the board.' },
      { title: 'Demolition', text: 'Demolition of a contributing building is generally not supported, and the board can delay one while alternatives are considered.' },
      { title: 'Tax exemption', text: 'The City offers a 10-year property tax exemption on the added value of qualifying improvements to historic properties. Apply for preconstruction approval before work starts.' },
    ],
    note: 'Rules differ by property and change over time. Confirm with the City’s Historic Preservation staff before you rely on any of this for a specific house.',
    links: [
      { label: 'City of West Palm Beach historic preservation', href: CITY_HP },
      { label: 'City preservation FAQs', href: CITY_FAQ },
    ],
  }
}

/** The common "before you buy" checks for a house from the 1910s to 1940s. */
export const OLD_HOUSE_POINTS: { title: string; text: string }[] = [
  { title: 'Plumbing and electrical', text: 'Ask what has been replaced and when. Cast iron drains, galvanized supply lines and old wiring affect both safety and insurability.' },
  { title: 'Wood, termites and moisture', text: 'Order a wood-destroying organism inspection. Have the inspector look at floor framing, porch posts and ledgers, sills and drainage. No material from this era is immune to rot or termites.' },
  { title: 'Insurance', text: 'Get quotes during your inspection period. Roof age, wiring, plumbing and window protection drive both the price and whether a carrier will write the policy.' },
  { title: 'Flooding', text: 'A Zone X mapping is not a promise that a house stays dry. Check the address on FEMA’s map and ask the City’s floodplain staff. Flood insurance is generally required with a federally backed or regulated loan in a high-risk (A or V) zone, a lender may require it elsewhere, and Citizens is phasing in a flood insurance requirement for policies with wind coverage.' },
  { title: 'Permits and approvals', text: 'Search City permit history for additions, windows and roofs, and ask whether a Certificate of Appropriateness was issued for the work.' },
  { title: 'Year built', text: 'County year-built figures can be wrong for houses this old. Check them against permits and the City’s survey records.' },
]

export const DUE_DILIGENCE_LINKS: GuideLink[] = [
  { label: 'Check sun and shade for an address', href: '/sun-shade' },
  { label: 'FEMA flood map lookup', href: 'https://msc.fema.gov/portal/search' },
  { label: 'Citizens flood insurance requirement', href: 'https://www.citizensfla.com/flood' },
]

/** Seller points shared by the district guides. */
export function sellPoints(name: string): { title: string; text: string }[] {
  return [
    { title: 'Document the house', text: `Style, original features, and the year built as permits show it. Buyers for a ${name} house read the details.` },
    { title: 'Renovation record', text: 'Gather permits, City approvals, and roof, plumbing and electrical dates before you list.' },
    { title: 'Designation status', text: 'Know whether the City counts the house as contributing, and what that means for a buyer’s plans.' },
    { title: 'Condition', text: 'A pre-listing inspection and an insurance four-point report cut surprises during the buyer’s inspection period.' },
  ]
}

export const SHARED_SOURCES = [
  { label: 'City of West Palm Beach Historic Preservation', url: CITY_HP },
  { label: 'City GIS: historic district boundaries', url: 'https://wpbgisportal.wpb.org/server/rest/services/Planning/HistoricDistrict/FeatureServer/0' },
  { label: 'Florida statewide cadastral (parcel records)', url: 'https://services9.arcgis.com/Gh9awoU677aKree0/arcgis/rest/services/Florida_Statewide_Cadastral/FeatureServer/0' },
  { label: 'FEMA National Flood Hazard Layer', url: 'https://hazards.fema.gov/arcgis/rest/services/public/NFHL/MapServer/28' },
]

export const READING: GuideLink[] = [
  { label: 'Best neighborhoods in West Palm Beach', href: '/blog/best-neighborhoods-in-west-palm-beach-florida' },
  { label: 'Cost of living in West Palm Beach', href: '/blog/cost-of-living-in-west-palm-beach-florida' },
  { label: 'Pros and cons of living in West Palm Beach', href: '/blog/pros-and-cons-of-living-in-west-palm-beach-florida' },
]

export const DISCLAIMER =
  'Parcel counts, ages and flood mapping come from public records retrieved December 2026 and describe the district, not any one property. Historical facts come from the documents named in the sources. Verify designation, permitted work, flood zone, insurance and school assignment for the address you are considering.'
