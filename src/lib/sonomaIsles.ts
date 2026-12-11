// Sonoma Isles, Jupiter: the facts and copy behind /communities/sonoma-isles.
// Rendering lives in components/SonomaIslesLanding.tsx; listing scopes in lib/sonomaIslesScope;
// map geometry in lib/sonomaIslesMap (county data, scripts/build-sonoma-isles-map-data.py).
//
// EDITORIAL STANDARD: public text reads as a local guide, not a research file. No market
// counts, prices, dues or school names are stored here. The research behind each statement is
// in docs/sonoma-isles-research-2026-12-11.md.
//
// WHAT IS DELIBERATELY NOT HERE (nothing found that could be stated as fact): a current HOA
// dollar figure (an undated $519 on third-party sites is not primary), the gate's staffing, any
// CDD or special-district status, rental and pet rules, the specifications of the Clubview and
// Pinnacle plans (the builder's pages for them are gone), build dates by section, school
// names, assignments or ratings, and the number of floor plans (sources say 4, 5 and 8).

import { LAKE_COUNTS, TOTAL_LOTS, TOTAL_WATER_TOUCHING } from './sonomaIslesMap.ts'

export const SLUG = 'sonoma-isles'
export const NAME = 'Sonoma Isles'
export const PATH = `/communities/${SLUG}`
export const DATE_MODIFIED = '2026-12-11'

export const META = {
  title: 'Sonoma Isles Jupiter FL Homes for Sale | Map, Plans & Clubhouse',
  description:
    'Sonoma Isles Jupiter homes for sale: community map, DiVosta floor plans, clubhouse video, living guide, live listings and recently sold homes from local Realtors.',
} as const

export const PHOTO_CREDIT = 'Photo: DO Homes Group'
export const AERIAL_CREDIT = 'Aerial: Palm Beach County, 2026'

export interface Photo { src: string; alt: string; caption: string; width: number; height: number }

export const HERO: Photo = {
  src: '/images/sonoma-isles/sonoma-isles-aerial-wide.webp',
  alt: "Aerial view of Sonoma Isles in Jupiter, Florida, showing homes on a series of peninsulas around a large lake, the clubhouse and pool, and Florida's Turnpike to the east",
  caption: 'Sonoma Isles from above: homes along the water, the clubhouse right of center, the Turnpike beyond.',
  width: 2000,
  height: 900,
}
export const AERIAL_FULL: Photo = {
  src: '/images/sonoma-isles/sonoma-isles-aerial-900.webp',
  alt: 'Aerial view of the whole Sonoma Isles community in Jupiter, with Indiantown Road along the bottom and the Turnpike and I-95 on the right',
  caption: 'The whole community, with Indiantown Road along the bottom and the highways on the right.',
  width: 900,
  height: 865,
}
export const PHOTO_OG = '/images/sonoma-isles/sonoma-isles-og.jpg'

export const MODEL_PHOTOS: Photo[] = [
  { src: '/images/sonoma-isles/sonoma-isles-model-kitchen-island.webp', alt: 'Kitchen with dark wood cabinets, granite island, stainless appliances and pendant lights in a furnished Sonoma Isles model home', caption: 'Island kitchen in a furnished model.', width: 1600, height: 1200 },
  { src: '/images/sonoma-isles/sonoma-isles-model-dining-lake-view.webp', alt: 'Dining room with a long wood table and a window looking out over the lake in a furnished Sonoma Isles model home', caption: 'Dining room with a lake view through the window.', width: 1600, height: 1200 },
  { src: '/images/sonoma-isles/sonoma-isles-model-dining-room.webp', alt: 'Dining room with a long wood table, black chairs and a metal pendant light in a furnished Sonoma Isles model home', caption: 'The same dining room from the other side.', width: 1600, height: 1200 },
  { src: '/images/sonoma-isles/sonoma-isles-model-primary-bedroom.webp', alt: 'Primary bedroom with a tall upholstered headboard, plank accent wall and crystal light fixture in a furnished Sonoma Isles model home', caption: 'Primary bedroom.', width: 1600, height: 1200 },
  { src: '/images/sonoma-isles/sonoma-isles-model-primary-shower.webp', alt: 'Walk-in tile shower with a mosaic accent band beside the walk-in closet in a Sonoma Isles model home', caption: 'Walk-in shower and closet beyond.', width: 1600, height: 1200 },
]
export const MODEL_NOTE =
  'A furnished Sonoma Isles model home. Furniture, finishes and lighting shown are the builder’s staging and selections, not standard on every home. Ask for the specifics of any home you are considering.'

/** The clubhouse, pool and fitness center tour already on the page. */
export const VIDEO = {
  id: 'UC102bsbYQM',
  title: 'Inside Sonoma Isles | Clubhouse, Pool & Fitness Center Tour in Jupiter, FL',
  durationSeconds: 70,
  uploadDate: '2025-12-18',
  description:
    'A walkthrough of the clubhouse, fitness center, and resort-style community pool inside Sonoma Isles, a DiVosta-built gated community in Jupiter, Florida.',
}
export const VIDEO_TEXT =
  'In about a minute, the tour walks through the clubhouse, the fitness center and the community pool, so you can see the amenity center before you visit. Use it as a first look, then ask the association for the current rules and hours.'

// ── Overview ────────────────────────────────────────────────────────────────
const pct = Math.round((TOTAL_WATER_TOUCHING / TOTAL_LOTS) * 100)

export const QUICK_FACTS: { label: string; value: string }[] = [
  { label: 'Where', value: 'Town of Jupiter, ZIP 33478, north of Indiantown Road and west of Florida’s Turnpike and I-95' },
  { label: 'Homes', value: `${TOTAL_LOTS} single-family lots in four recorded plats; one- and two-story homes` },
  { label: 'Builder', value: 'DiVosta Homes (PulteGroup); sales opened in late 2015' },
  { label: 'Water', value: `County records put ${TOTAL_WATER_TOUCHING} of the ${TOTAL_LOTS} lots (${pct}%) against a mapped lake` },
  { label: 'Amenities', value: 'Clubhouse, fitness center, pool and courts, owned by the homeowners association' },
  { label: 'Access', value: 'Gated; no golf course or golf membership of its own' },
]

export const OVERVIEW: string[] = [
  'Sonoma Isles is a gated community of single-family homes in the Town of Jupiter, set on a large lake just north of Indiantown Road. DiVosta Homes, a PulteGroup brand, bought the 275 lots in 2015 and started selling in late 2015, describing the 260-acre site as the last large new-construction opportunity in Jupiter. A decade on it is an established resale neighborhood: the builder’s own site no longer lists homes for sale here, so what comes to market is owned, lived-in houses.',
  `The plan is built around the water. The homes sit on a series of peninsulas reached by one looping main street, Sonoma Isles Circle, with short lanes and points branching off it. County parcel records show ${TOTAL_WATER_TOUCHING} of the ${TOTAL_LOTS} lots touching a mapped lake or canal, which is where the “Isles” comes from. The builder’s 2015 announcement promised water views from nearly every homesite, and the aerial photograph bears that out.`,
  'Daily life centers on the amenity center, a clubhouse with a pool, fitness center and courts near the middle of the community. Across the entry road is the Grand Clubhouse of Jupiter Country Club, a separate community with its own golf club. Sonoma Isles has no golf course and no golf membership of its own. Indiantown Road, the Turnpike and I-95 are minutes away, which makes the commute easy and, for a few lots, makes the highway a noticeable neighbor. The notes below cover both sides.',
]

export const DISTINCTIONS: { t: string; d: string }[] = [
  { t: 'One builder, one look', d: 'All 275 homes were built by DiVosta, so the streets read consistently and the same architectural rules apply throughout.' },
  { t: 'Peninsulas instead of a grid', d: 'Homes are grouped on points and lanes that reach into the lake. Most lots have water on at least one side, and many back directly to it.' },
  { t: 'Lots a little over a quarter acre', d: 'The county’s median lot is about 0.28 acre, with the largest over half an acre: enough room for a pool and a lanai on many lots.' },
  { t: 'Amenities inside the gate', d: 'The clubhouse, pool, fitness center and courts belong to the homeowners association, not to a separate club you buy into.' },
  { t: 'Next to, not part of, a golf club', d: 'Jupiter Country Club is across the entry road. It is a different community with its own membership terms.' },
]

// ── Map ────────────────────────────────────────────────────────────────────
export interface PlatSection { key: string; name: string; lots: string; streets: string; note: string }
const lc = (k: string) => LAKE_COUNTS[k]
export const PLAT_SECTIONS: PlatSection[] = [
  { key: 'plat-1', name: 'Plat 1 (“Sonoma Isles”)', lots: `${lc('plat-1').lots} lots`, streets: 'Sonoma Isles Circle', note: `${lc('plat-1').waterTouching} of its lots touch a mapped lake.` },
  { key: 'plat-2', name: 'Plat 2 (“Sonoma Isles Pl 2”)', lots: `${lc('plat-2').lots} lots`, streets: 'Sonoma Isles Circle', note: `${lc('plat-2').waterTouching} of its lots touch a mapped lake.` },
  { key: 'plat-3', name: 'Plat 3 (“Sonoma Isles Pl 3” and its replat)', lots: `${lc('plat-3').lots} lots`, streets: 'Blanca Isles Lane, Indigo River Point, Alcove Point Lane, Croft Inlet Point', note: `The largest plat, on lanes and points that reach into the lake. ${lc('plat-3').waterTouching} of its lots touch a mapped lake.` },
  { key: 'plat-4', name: 'Plat 4 (“Sonoma Isles Pl 4”)', lots: `${lc('plat-4').lots} lots`, streets: 'Crimson Isles Drive, Echelon Crest Trail, Cinder Dunes Point, Cerulean Key Way, Blessed Isles Lane, part of Sonoma Isles Circle', note: `${lc('plat-4').waterTouching} of its lots touch a mapped lake.` },
]
export const MAP_NOTE =
  'The four outlines are the four residential plats recorded with Palm Beach County, labeled Plat 1 to 4 because the county and the MLS use those section names, not marketing names. Outlines, roads and lakes come from county records and are approximate. The gate is as mapped in OpenStreetMap.'

// ── Homes and floor plans ─────────────────────────────────────────────────
export interface PlanRow {
  name: string
  living: string
  beds: string
  baths: string
  garage: string
  stories: string
  features: string
  source: 'garden' | 'stonewater' | 'tangerly'
}
export const PLANS: PlanRow[] = [
  { name: 'Garden Vista', living: '4,345+ sq ft', beds: '4 to 7', baths: '4.5 to 7.5', garage: '3-car', stories: 'Two', features: 'First-floor owner’s suite and flex room, open kitchen with walk-in pantry, covered lanai, upstairs loft with up to four more bedrooms, optional media room', source: 'garden' },
  { name: 'Stonewater', living: '2,852+ sq ft', beds: '3 to 4', baths: '3 to 4.5', garage: '2- to 3-car', stories: 'One', features: 'Open gathering and dining areas, large center-island kitchen, optional second-story loft with an added bedroom and bath', source: 'stonewater' },
  { name: 'Tangerly Oak', living: '2,589+ sq ft', beds: '2 to 4', baths: '2.5 to 4', garage: '2-car', stories: 'One', features: 'Center-island kitchen with walk-in pantry, optional sunroom, optional second story with an added bedroom and bath', source: 'tangerly' },
]
export const PLAN_SOURCES = {
  garden: 'https://www.divosta.com/homes/florida/palm-beach/jupiter/sonoma-isles-209518/garden-vista-685722',
  stonewater: 'https://www.divosta.com/homes/florida/palm-beach/jupiter/sonoma-isles-209518/stonewater-685709',
  tangerly: 'https://www.divosta.com/homes/florida/palm-beach/jupiter/sonoma-isles-209518/tangerly-oak-685719',
}
export const HOMES = {
  intro:
    'Every Sonoma Isles home is a detached single-family house; the county records no condos or townhomes here. DiVosta built them in a small set of repeating plans, and owners have personalized them since with pools, outdoor kitchens and interior upgrades.',
  plansNote:
    'The three plans above are the ones DiVosta’s own plan pages still describe. “Clubview” and “Pinnacle” also appear in resale listings for the community, but their builder pages are no longer online, so no square footage is stated for them here. The builder’s 2015 announcement gave a launch range of about 2,400 to more than 5,000 square feet. Sizes are the builder’s base figures (“+” means at least that size); optional lofts, sunrooms and second stories, and later owner additions, change them. Verify the living area, bedroom count and any addition for a specific house from the county record and the listing.',
  styles:
    'Because plans repeat, two houses of the same size can feel very different. Lot position, the direction the back faces, whether there is a pool and which options were chosen do more to set a Sonoma Isles house apart than the plan name does.',
  originalNote:
    'Layouts, base square footage and the optional-feature lists in the table are the builder’s. Pools, enclosures, outdoor kitchens, added rooms, flooring and lighting were either builder options chosen at purchase or owner projects done later. Ask which, and check permits for anything added after closing.',
}

// ── Amenities ────────────────────────────────────────────────────────────
export const AMENITIES: { t: string; d: string }[] = [
  { t: 'Clubhouse', d: 'The builder’s 2015 plan described a 6,000 square foot clubhouse with a community room, fitness facility, catering kitchen and card and activity rooms. The county aerial shows the finished building and its parking near the center of the community.' },
  { t: 'Resort-style pool', d: 'A community pool with a landscaped deck sits beside the clubhouse. Listing descriptions mention lap lanes, a spa and a fire pit.' },
  { t: 'Fitness center', d: 'Inside the clubhouse, as shown in our tour video below.' },
  { t: 'Sports courts', d: 'Two court surfaces are visible beside the clubhouse in the county aerial. Listing descriptions name tennis and pickleball.' },
  { t: 'Walking and gathering', d: 'A landscaped path loops around the amenity center and the main street runs past it, so it is a short walk or bike ride for homes near the middle of the community.' },
  { t: 'Gated entrance', d: 'The builder described Sonoma Isles as gated, and a gate is mapped on Sonoma Isles Boulevard at the entry. Ask the association how access and guests are handled.' },
]
export const AMENITY_NOTE =
  'Amenities belong to the Sonoma Isles Homeowners Association, Inc., which the county lists as owner of the clubhouse parcel and the common areas. Hours, guest rules and any restrictions are the association’s to state; ask for the current rules and what dues cover before you buy.'

// ── Location ────────────────────────────────────────────────────────────
export const LOCATION_NOTE =
  'Sonoma Isles sits in the western part of Jupiter, in the corner formed by Indiantown Road to the south and the Turnpike and I-95 to the east. Distances below are straight-line figures from county records, for orientation rather than driving times.'
export const LOCATION: { place: string; where: string; link?: { href: string; label: string } }[] = [
  { place: 'Indiantown Road', where: 'The main east-west road, about 600 feet south of the nearest homes.' },
  { place: 'Florida’s Turnpike and I-95', where: 'The Turnpike interchange ramps are roughly a quarter to a half mile from the clubhouse in a straight line, and the I-95 ramps about a half mile to a mile. The Turnpike runs along the east edge of the community.', link: { href: '/blog/local-guide-to-jupiter-florida', label: 'Local guide to Jupiter' } },
  { place: 'Jupiter Country Club', where: 'Across the entry road. A separate community with its own golf and membership terms.', link: { href: '/communities/jupiter-country-club', label: 'Jupiter Country Club guide' } },
  { place: 'Dining, shopping and the beach', where: 'Harbourside Place, the Jupiter Riverwalk and the beaches lie east of I-95, so most outings start with a short drive on Indiantown Road.', link: { href: '/blog/best-places-to-eat-drink-hang-out-in-jupiter-florida', label: 'Where to eat in Jupiter' } },
  { place: 'Other golf and clubs', where: 'Sonoma Isles itself has no course. Compare the area’s country club communities side by side.', link: { href: '/palm-beach-county-country-clubs', label: 'Palm Beach County country clubs' } },
  { place: 'Woodland on the west side', where: 'The aerial shows woodland along the west side of the community, so the back of many homes faces trees and open water rather than other houses.' },
]

// ── Buyer and seller points ──────────────────────────────────────────────
export const BUYER_POINTS: { t: string; d: string }[] = [
  { t: 'Lakefront versus interior lots', d: `Most lots here are on the water. The ${TOTAL_LOTS - TOTAL_WATER_TOUCHING} that are not are interior or street-side lots without the water frontage. Water frontage is not one thing: a long open-lake view, a narrow arm of water and a view across to another row of houses feel very different. Walk the back of the lot, not just the front.` },
  { t: 'Backyard privacy', d: 'Lots are a little over a quarter acre, so privacy comes from the water, the landscaping and the angle to neighbors more than from distance. Look at what the lot faces across the water and how close the next house is on each side.' },
  { t: 'Lot orientation, afternoon sun and the pool', d: 'The direction the back of the house faces decides how hot the lanai and pool get on a summer afternoon and how much morning light the kitchen gets. Our Sun & Shade Analyzer shows how sunlight and shadows fall on a specific address through the day and the seasons. Check it before you fall for a pool.' },
  { t: 'Road noise and the Turnpike', d: 'County records put the nearest lots roughly 300 feet from the Turnpike centerline and about 500 feet from I-95; the rest of the community is farther. Most homes will not notice, but lots on the east side may hear traffic, and sound carries across open water. Visit the specific lot at rush hour with the windows open.' },
  { t: 'Single-story or two-story', d: 'The one-story plans suit buyers who want everything on one level and a lanai facing the water. The two-story plan adds bedrooms and a loft. Neither is better in the abstract; the right one matches who will live there and how the lot sits.' },
  { t: 'Builder specification versus later improvements', d: 'Look for what is original and what was added: pool and enclosure, outdoor kitchen, additions, flooring, lighting and impact glass. Ask for permits and final inspections on anything built after closing, and for the age of the roof, air handlers and pool equipment.' },
  { t: 'Outdoor living and pools', d: 'Pools were either a builder option at purchase or an owner project later. Check the pool’s age and equipment, the screen enclosure, the deck and how close the cage sits to the water, and whether the lot leaves room for what you want to add.' },
  { t: 'Insurance', d: 'Homes built since 2015 follow current Florida construction codes, which insurers often reflect through wind-mitigation credits. Still, price insurance on the specific address before you commit, and check its flood zone and elevation on FEMA’s map, since this is a lake community.' },
  { t: 'HOA responsibilities and restrictions', d: 'The Sonoma Isles Homeowners Association owns the common areas and amenity center. Ask for the declaration, rules and current budget: what dues cover, architectural review for changes, rental and guest limits, and rules on boats, fishing and fences along the water.' },
  { t: 'Taxes and assessments', d: 'Do not rely on a seller’s tax bill: Florida resets a home’s assessed value after a sale. Look up the parcel at the Palm Beach County Property Appraiser, and check the tax bill for any non-ad valorem assessments.' },
]
export const SELLER_POINTS: { t: string; d: string }[] = [
  { t: 'Floor plan', d: 'One-story and two-story plans attract different buyers and are compared with their own kind. Pricing starts from sales of the same plan.' },
  { t: 'Waterfront position', d: 'Open-lake frontage, a quiet arm of water and an interior lot are different products, even on the same street.' },
  { t: 'Lot orientation and privacy', d: 'A back that stays shaded in the afternoon, with open water behind it, shows well in a showing.' },
  { t: 'Pool and outdoor living', d: 'Pools, screen enclosures and outdoor kitchens are valued by their condition and fit with the lot, not by what they cost to build.' },
  { t: 'Interior condition and upgrades', d: 'Buyers compare finishes with the model homes and with each other. Current flooring, lighting and kitchens matter more than the original cost of an upgrade.' },
  { t: 'Road proximity', d: 'Lots on the Turnpike side are compared on their distance and screening, not with interior lots.' },
  { t: 'Comparable sales and competing inventory', d: 'We look at recent closings of the same plan and lot type, and at what else is for sale right now, since buyers see both.' },
]
export const SELL_COPY =
  'We start with the plan and the lot, not a neighborhood average. We compare your home with recent closings of the same plan and lot position, check it against what is on the market now, and walk the property to see the pool, the water view and the updates buyers will see. Then we give you a clear range and explain how we got there.'

// ── Compare ────────────────────────────────────────────────────────────
export interface CompareRow { name: string; href?: string; homes: string; gated: string; club: string; location: string; age: string }
export const COMPARE: CompareRow[] = [
  { name: 'Sonoma Isles', homes: 'Single-family; one- and two-story on lots of about a quarter acre', gated: 'Gated', club: 'Association clubhouse, pool, fitness and courts; no golf', location: 'West Jupiter, north of Indiantown Road', age: 'Resale; built since late 2015' },
  { name: 'Jupiter Country Club', href: '/communities/jupiter-country-club', homes: 'Single-family homes and condominiums', gated: 'Gated, behind the Cortona Boulevard gate', club: 'Golf; club membership required with ownership', location: 'Beside Sonoma Isles, across Indiantown Road and the entry road', age: 'Established resale' },
  { name: 'Alton', href: '/communities/alton', homes: 'Single-family homes and three-story townhomes', gated: 'Open streets', club: 'The Club at Alton: pool, fitness, courts; no golf', location: 'Palm Beach Gardens, east of I-95', age: 'Resale; built from about 2016' },
  { name: 'Artistry', href: '/communities/artistry', homes: 'Contemporary single-family homes', gated: 'Gated', club: 'Clubhouse with pool, fitness center and courts; no golf', location: 'Palm Beach Gardens, west of I-95', age: 'Newer; Kolter Homes' },
  { name: 'Avenir', href: '/communities/avenir', homes: 'Townhomes to estate homes across many neighborhoods', gated: 'Varies by neighborhood', club: 'Several amenity centers; golf in some neighborhoods', location: 'Northwest Palm Beach Gardens', age: 'Mix of new construction and resale' },
  { name: 'Abacoa', href: '/communities/abacoa', homes: 'Villages of single-family homes, townhomes and condos', gated: 'Varies by village', club: 'Parks and trails; varies by village', location: 'Jupiter, around a walkable Town Center', age: 'Established resale' },
]
export const COMPARE_NOTE =
  'No community here is better in every way. They are built differently and suit different priorities, so compare them on the points that matter to you, and confirm the details for any specific home. Rows are general descriptions, not rankings.'

export const ARTICLE_LINKS: { href: string; label: string; note: string }[] = [
  { href: '/blog/what-its-really-like-living-in-jupiter-florida', label: 'What living in Jupiter is really like', note: 'Daily life, traffic and the seasons.' },
  { href: '/blog/best-neighborhoods-in-jupiter-florida', label: 'Best neighborhoods in Jupiter', note: 'How the town’s communities compare.' },
  { href: '/blog/cost-of-living-in-jupiter-florida', label: 'Cost of living in Jupiter', note: 'Insurance, taxes and housing costs.' },
  { href: '/blog/local-guide-to-jupiter-florida', label: 'Local guide to Jupiter', note: 'The town by corridor and neighborhood.' },
]

// ── FAQs ──────────────────────────────────────────────────────────────────
export const FAQS: { q: string; a: string }[] = [
  { q: 'Is Sonoma Isles gated?', a: 'Yes. The builder described it as a gated community and a gate is mapped on Sonoma Isles Boulevard at the entrance. For how access, guests and deliveries are handled, ask the homeowners association.' },
  { q: 'Who developed Sonoma Isles?', a: 'DiVosta Homes, a PulteGroup brand, bought the 275 lots in 2015 and began selling in late 2015.' },
  { q: 'What types of homes are in Sonoma Isles?', a: 'Detached single-family homes only, one and two stories, on lots of roughly a quarter acre. DiVosta’s plan pages still describe the Garden Vista, Stonewater and Tangerly Oak; resale listings also mention Clubview and Pinnacle.' },
  { q: 'What amenities are included?', a: 'A clubhouse with a community room, fitness center and catering kitchen, a community pool, and sports courts, all owned by the homeowners association and inside the gate. Ask the association for current hours and rules.' },
  { q: 'Are there waterfront homes in Sonoma Isles?', a: `Yes. County records show ${TOTAL_WATER_TOUCHING} of ${TOTAL_LOTS} lots touching a mapped lake or canal. The views vary: open lake, a narrow arm of water, or a view across to another row of homes. Walk the back of any lot you are considering.` },
  { q: 'Is golf membership required?', a: 'Sonoma Isles has no golf course, and its amenities belong to its own homeowners association. Jupiter Country Club, across the entry road, is a separate community with its own membership terms. Read the Sonoma Isles governing documents for exactly what ownership includes.' },
  { q: 'What should buyers know about the HOA?', a: 'Ask for the declaration, the rules and the current budget. Learn what dues cover, how architectural approval works for changes such as pools, fences and screen enclosures, and what the rental, guest and boat or fishing rules say.' },
  { q: 'How can I verify current fees and assessments?', a: 'Request the association’s current dues and any special assessments in writing through the listing agent or the management company, and look up the parcel at the Palm Beach County Property Appraiser for taxes and non-ad valorem assessments. We will gather them for a specific home on request.' },
  { q: 'How do I evaluate lot orientation and privacy?', a: 'Stand in the backyard at the time of day you will use it. Check which way the back faces, what is across the water, how close the neighbors are, and how the sun falls on the pool and lanai. Our Sun & Shade Analyzer shows the sun at an address through the day and the seasons.' },
  { q: 'How can I find out what my Sonoma Isles home is worth?', a: 'Ask us for a valuation. We compare your home with recent closings of the same plan and lot type and with current competing inventory, then walk the home to adjust for the pool, the water view and the updates.' },
]

// ── Sources ──────────────────────────────────────────────────────────────
export const SOURCES: { label: string; url: string }[] = [
  { label: 'PulteGroup press release, May 13, 2015: DiVosta acquires 275 lots for Sonoma Isles', url: 'https://s204.q4cdn.com/680895981/files/doc_news/2015/05/1/SonomaIsles-v2.pdf' },
  { label: 'DiVosta: Garden Vista plan page', url: PLAN_SOURCES.garden },
  { label: 'DiVosta: Stonewater plan page', url: PLAN_SOURCES.stonewater },
  { label: 'DiVosta: Tangerly Oak plan page', url: PLAN_SOURCES.tangerly },
  { label: 'Palm Beach County GIS: parcels, centerlines and water bodies', url: 'https://gis.pbcgov.org/arcgis/rest/services' },
  { label: 'Palm Beach County aerial photography, 2026', url: 'https://gis.pbcgov.org/image/rest/services/Aerialphotgraphy_2026_WebMercator/ImageServer' },
  { label: 'Palm Beach County Property Appraiser', url: 'https://pbcpao.gov/' },
  { label: 'Non-ad valorem assessments, explained', url: 'https://pbcpao.gov/non-ad-valorem.htm' },
  { label: 'FEMA Flood Map Service Center', url: 'https://msc.fema.gov/portal/home' },
  { label: 'OpenStreetMap contributors (gate location, basemap)', url: 'https://www.openstreetmap.org/copyright' },
]
export const COST_LINKS = {
  propertyAppraiser: 'https://pbcpao.gov/',
  nonAdValorem: 'https://pbcpao.gov/non-ad-valorem.htm',
  flood: 'https://msc.fema.gov/portal/home',
} as const
