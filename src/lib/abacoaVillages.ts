// Fact-checked content for the Abacoa village pages.
//
// Source: the village fact sheets researched 2026-10-17 (kept in
// "Claude outputs/village-facts/"). The abacoa.com pages are the Abacoa
// Property Owners' Assembly (APOA) and count as official; builder names and
// build years mostly come from public listings and brokerage pages. The page copy
// states facts plainly; attribution lives in each village's source links.
//
// Re-checked 2026-11-18 against the POA, village HOA sites, Florida Sunbiz and county
// records (see docs/abacoa-fact-check-2026-11-18.md for what is still unconfirmed).
//
// Never add: fee amounts, rental/pet/age rules, school ratings, or a
// "walking distance" claim without a source. The old copy in communities.ts
// had all of those wrong in places; see the fact sheets for the conflicts.

export type VillageFact = { label: string; value: string }
export type VillageFaq = { q: string; a: string }

export interface VillageContent {
  slug: string
  /** Short line under the H1 and on cards; also the meta description lead. */
  tagline: string
  metaTitle: string
  metaDescription: string
  story: string[]
  living: string
  highlights: string[]
  facts: VillageFact[]
  /** How the village sits inside the master association. */
  association: string
  /** Streets, boundaries and what's next to it. */
  location: string[]
  faqs: VillageFaq[]
  related: string[]
  /** Heading over the listings feed. The feed itself comes from lib/abacoaScopes. */
  listingsHeading?: string
  /** Hero H1 override. */
  heading?: string
  /** A pointer to another guide, shown under the story (used for the Dakota Drive guide). */
  guideLink?: { text: string; href: string }
  /** Where the facts on the page come from, linked from the page. */
  sources: { label: string; url: string }[]
  /** Set when this page is a street guide instead of describing a village. It shows no listings. */
  nameExplainer?: boolean
}

const POA = (slug: string, name: string) => ({ label: `Abacoa POA: ${name}`, url: `https://www.abacoa.com/neighborhoods/${slug}` })
const SUNBIZ = (name: string, doc: string) => ({ label: `Florida Sunbiz: ${name} (document ${doc})`, url: "https://search.sunbiz.org/" })
const DAKOTA_GUIDE = { text: "Dakota Drive runs through several villages. See which village your address is in", href: "/communities/dakota" }

const ASSOC_NOTE =
  "Ask for the master association and village association documents (dues, rental and pet rules, parking, reserves, any assessments) for the exact address before you write an offer."

export const VILLAGES: Record<string, VillageContent> = {
  "mallory-creek": {
    guideLink: DAKOTA_GUIDE,
    slug: "mallory-creek",
    sources: [POA('mallory-creek', 'Mallory Creek'), { label: 'Mallory Creek HOA', url: 'https://mallorycreekhoa.com/wp/' }, SUNBIZ("Mallory Creek Homeowners Association, Inc.", "N06000003793")],
    tagline:
      "A Key West–inspired DiVosta village of about 580 homes, townhomes and single-family, with a clubhouse and two heated pools.",
    metaTitle: "Mallory Creek at Abacoa, Jupiter FL | Homes for Sale & Village Guide",
    metaDescription:
      "Mallory Creek is a Key West–inspired Abacoa village of single-family homes and townhomes in Jupiter. See what the village offers and what to check with the association.",
    story: [
      "Mallory Creek is one of Abacoa’s larger villages, with 581 homes: 267 single-family houses and 314 townhomes. DiVosta Homes built it in phases after the plan was approved in 2005, so the year varies from home to home.",
      "The styling is Key West–inspired, and the streets carry the theme: Islamorada Drive, Key Largo Street, Windley Key Way. With more than twenty floor plans, about 1,500 to 4,800 square feet and three to six bedrooms, there is room here for many kinds of buyers.",
    ],
    living:
      "Life here centers on the village clubhouse (with an on-site management office), two heated pools and a playground, with several lakes running through the neighborhood. It sits just south of Indian Creek Parkway between Florida’s Turnpike and Military Trail. One thing to know: the village’s Walk Score is low, so plan on a short bike ride or drive to Abacoa Town Center rather than a stroll.",
    highlights: [
      "267 single-family homes and 314 townhomes in one village",
      "Clubhouse, two heated pools and a playground",
      "Key West–inspired styling; 3–6 bedrooms across 20+ floor plans",
      "Streets named for the Keys, with lakes through the village",
      "Managed by Triton Property Management inside the master Abacoa association",
    ],
    facts: [
      { label: "Home types", value: "Single-family homes and townhomes (267 and 314)" },
      { label: "Builder", value: "DiVosta Homes" },
      { label: "Built", value: "Built in phases after a 2005 site-plan approval; the year varies by address" },
      { label: "Size and bedrooms", value: "About 1,500–4,800 sq ft; 3–6 bedrooms" },
      { label: "Village amenities", value: "Clubhouse, two heated pools, playground" },
      { label: "Management", value: "Triton Property Management" },
    ],
    association:
      "Mallory Creek has its own homeowners association, inside the master Abacoa Property Owners’ Assembly. A sale also needs an estoppel letter from the master association, which shows what is owed on the home. " + ASSOC_NOTE,
    location: [
      "Main streets: South and North Jeaga Drive, Windley Key Way, Islamorada Drive, Key Largo Street, Hemingway Drive",
      "Clubhouse: 1221 S Jeaga Drive",
      "South of Indian Creek Parkway, between Florida’s Turnpike and Military Trail",
    ],
    faqs: [
      { q: "Is Mallory Creek single-family or townhomes?", a: "Both. There are 267 single-family homes and 314 townhomes, 581 in all, so check the property type on any listing." },
      { q: "Who built Mallory Creek?", a: "DiVosta Homes built Mallory Creek." },
      { q: "Can I walk to Abacoa Town Center from Mallory Creek?", a: "It’s a short bike ride or drive for most addresses. The village’s Walk Score is low, so walk the route yourself before relying on it." },
      { q: "What amenities does Mallory Creek have?", a: "A clubhouse, two heated pools and a playground, managed on site by Triton Property Management." },
    ],
    related: ["newhaven", "windsor-park", "martinique"],
  },

  newhaven: {
    slug: "newhaven",
    sources: [POA('newhaven', 'Newhaven'), { label: 'Newhaven HOA', url: 'https://newhavenabacoa.sites.townsq.io/0' }, SUNBIZ("NewHaven at Abacoa Homeowners Association, Inc.", "N97000004612")],
    tagline:
      "Abacoa’s first neighborhood: about 500 homes begun in 1998, tree-lined streets, two clubhouses and two pools.",
    metaTitle: "Newhaven at Abacoa, Jupiter FL | Homes for Sale & Village Guide",
    metaDescription:
      "Newhaven is the first neighborhood built in Abacoa, Jupiter: single-family homes and townhomes on tree-lined streets with two clubhouses and pools. A buyer’s guide.",
    story: [
      "Newhaven is where Abacoa began. It was the first neighborhood here, and DiVosta finished the first homes in 1998. Today it has 505 homes, 405 single-family houses and 100 townhomes, on about 114 acres in two sections.",
      "Single-family homes run from about 1,300 to 3,500 square feet, three to five bedrooms, each with a private patio, and include one-story courtyard plans alongside two-story homes. The townhomes are three bedrooms with two-car garages. Exteriors vary even where interior plans are similar.",
    ],
    living:
      "Because it’s one of the oldest parts of Abacoa, the trees have had time to grow in. Narrow streets are lined with magnolia, live oak, holly and maple. The village has two resident clubhouses, two pools and a playground at each. If court access matters, ask the association which courts this address can use and where they are. It is managed by Castle Group.",
    highlights: [
      "The first neighborhood built in Abacoa, begun in 1998",
      "405 single-family homes and 100 townhomes",
      "Two clubhouses, two pools and playgrounds",
      "Narrow, tree-lined streets with varied exteriors",
      "One-story courtyard plans and two-story homes",
    ],
    facts: [
      { label: "Home types", value: "Single-family homes (405) and townhomes (100)" },
      { label: "Builder", value: "DiVosta Homes" },
      { label: "Built", value: "Began in 1998" },
      { label: "Size and bedrooms", value: "Single-family about 1,300–3,500 sq ft, 3–5 bedrooms; townhomes 3 bedrooms" },
      { label: "Village amenities", value: "Two clubhouses, two pools, playgrounds" },
      { label: "Management", value: "Castle Group" },
    ],
    association:
      "Newhaven has its own HOA within the master Abacoa Property Owners’ Assembly. A sale also needs an estoppel letter from the master association, which shows what is owed on the home. " + ASSOC_NOTE,
    location: [
      "Main streets: Newhaven Boulevard, Poinciana Drive, Sweet Bay Circle, Honeysuckle Drive",
      "HOA office: 112 New Haven Boulevard",
      "The village comes in two separate sections",
    ],
    faqs: [
      { q: "Is Newhaven the oldest part of Abacoa?", a: "Yes. It was the first neighborhood built in Abacoa, with the first homes finished in 1998." },
      { q: "What kinds of homes are in Newhaven?", a: "About 405 single-family homes (3–5 bedrooms) and 100 three-bedroom townhomes." },
      { q: "Are the streets wide?", a: "No. The streets are narrow and lined with trees." },
      { q: "What are the amenities?", a: "Two resident clubhouses and two pools, with a playground at each clubhouse." },
    ],
    related: ["mallory-creek", "windsor-park", "tuscany"],
  },

  antigua: {
    slug: "antigua",
    sources: [POA('antigua-town-center', 'Antigua at Town Center'), SUNBIZ("Antigua at Town Center Homeowners Association, Inc.", "N02000009107")],
    tagline:
      "Antigua at Town Center: live/work and residential townhomes by Main Street, with a clubhouse, resort-style pool and central green.",
    metaTitle: "Antigua at Abacoa Town Center, Jupiter FL | Townhomes for Sale",
    metaDescription:
      "Antigua at Town Center is Abacoa’s live/work townhome village, with walkable access to Main Street. What to know about commercial-use units, plus the association checklist.",
    story: [
      "Antigua, officially Antigua at Town Center, is the Abacoa village closest to the Main Street shops and restaurants. It’s a townhome community of two- and three-story units built in the early 2000s; its homeowners association dates to 2002. Town & Country Builders built part of the village.",
      "The distinctive feature is live/work: some units on Main Street, West Main, East Main and Cades Bay allow a business on the first floor with your home above. The rest of the village is residential only, so confirm what is allowed for the unit you like.",
    ],
    living:
      "Antigua has a clubhouse, a resort-style pool and a central green. You can walk along Main Street to Downtown Abacoa, and the village’s Walk Score is in the 60s. If walking to Roger Dean Stadium matters to you, try the route from the home you are considering. A typical unit is a three-bedroom of about 1,900 square feet with a two-car garage. Realtime Property Management handles the village.",
    highlights: [
      "Live/work option on Main Street, West Main, East Main and Cades Bay",
      "Walkable to Downtown Abacoa along Main Street",
      "Clubhouse, resort-style pool and central green",
      "Two- and three-story townhomes",
    ],
    facts: [
      { label: "Home types", value: "Townhomes, some live/work" },
      { label: "Builder", value: "Town & Country Builders (part of the village)" },
      { label: "Built", value: "Early 2000s; the HOA dates to 2002" },
      { label: "Typical unit", value: "Often 3 bedrooms, about 1,900 sq ft, two-car garage" },
      { label: "Village amenities", value: "Clubhouse, resort-style pool, central green" },
      { label: "Management", value: "Realtime Property Management" },
    ],
    association:
      "Antigua at Town Center has its own HOA inside the master Abacoa Property Owners’ Assembly. A sale also needs an estoppel letter from the master association, which shows what is owed on the home. Ask whether a specific unit is approved for commercial use. " + ASSOC_NOTE,
    location: [
      "Live/work frontage: Main Street, West Main, East Main and Cades Bay",
      "Other streets include Parkside Drive and Blowing Point Place",
      "Next to Downtown Abacoa, with Abacoa Golf Club and Abacoa Community Park nearby",
    ],
    faqs: [
      { q: "What does live/work mean in Antigua?", a: "Select units on Main Street, West Main, East Main and Cades Bay allow first-floor commercial use with living space above. Most of the village is residential only." },
      { q: "Is Antigua walkable to Town Center?", a: "Yes. You can walk along Main Street to Downtown Abacoa." },
      { q: "Who manages Antigua?", a: "Realtime Property Management." },
      { q: "What amenities does Antigua have?", a: "A clubhouse, a resort-style pool and a central green." },
    ],
    related: ["tuscany", "valencia", "martinique"],
  },

  "windsor-park": {
    slug: "windsor-park",
    sources: [POA('windsor-park', 'Windsor Park'), SUNBIZ("Windsor Park Abacoa Homeowners Association, Inc.", "N06000010430")],
    tagline:
      "Abacoa’s newest village: DiVosta-built single-family homes and townhomes, 3–6 bedrooms, with a clubhouse, pool and fire pit.",
    metaTitle: "Windsor Park at Abacoa, Jupiter FL | Homes & Townhomes for Sale",
    metaDescription:
      "Windsor Park is the newest village in Abacoa, Jupiter: DiVosta-built single-family homes and townhomes from the mid-2010s, with a clubhouse, heated pool and fire pit.",
    story: [
      "Windsor Park at Abacoa is Abacoa’s last and youngest village. DiVosta built it and was still selling homes here in 2015, so most date from the mid-2010s. If you want a newer home in a community mostly built in the early 2000s, start here.",
      "There are about 16 floor plans, mixing single-family homes and townhomes, from three to five bedrooms in the original plans (some resales have six) and roughly 1,500 to 3,800 square feet, in one- and two-story layouts with up to three-car garages. The look has been called both Old Florida bungalow and Mediterranean-inspired, so see the exteriors for yourself.",
    ],
    living:
      "Residents have a clubhouse with a fitness center, a heated pool and a fire pit, plus a playground and lighted sidewalks and bike paths. Because the homes are newer, the trees and landscaping are young compared with older Abacoa villages. Ask about window protection, roof age and lanai details for the specific home rather than assuming them. When you search, look for “Windsor Park At Abacoa.” The Windsor Park in North Palm Beach is a different place.",
    highlights: [
      "The newest and final residential village in Abacoa",
      "Single-family homes and townhomes, 3–6 bedrooms",
      "Clubhouse with fitness center, heated pool and fire pit",
      "Built by DiVosta in the mid-2010s",
    ],
    facts: [
      { label: "Home types", value: "Single-family homes and townhomes" },
      { label: "Builder", value: "DiVosta Homes" },
      { label: "Built", value: "Mid-2010s (DiVosta was selling here in 2015)" },
      { label: "Size and bedrooms", value: "About 1,500–3,800 sq ft in the original plans, 3–5 bedrooms (some resales are larger, up to six); up to 3-car garage" },
      { label: "Village amenities", value: "Clubhouse with fitness center, heated pool, fire pit" },
    ],
    association:
      "Windsor Park sits within the master Abacoa Property Owners’ Assembly. The homeowners association is Windsor Park Abacoa Homeowners Association, Inc., managed by Capital Realty Advisors. " + ASSOC_NOTE,
    location: [
      "Streets include Prescott Drive, Sweet Hill Drive, Wymberly Drive, Avalon Way and Turnbridge Drive",
      "West of Military Trail, south of Indian Creek Parkway",
    ],
    faqs: [
      { q: "Is Windsor Park new construction?", a: "It’s the newest village in Abacoa, with most homes built in the mid-2010s. Resale only, so ask about the specific home’s year." },
      { q: "Is it the same as Windsor Park in North Palm Beach?", a: "No. That is a different community. Search for Windsor Park At Abacoa, Jupiter." },
      { q: "What types of homes are there?", a: "The original plans run three to five bedrooms across about 16 layouts. Some resales are larger, including six-bedroom homes." },
      { q: "Does the HOA cover exterior maintenance?", a: "It can depend on the home. Some listings mention lawn care and exterior painting, so ask for the maintenance responsibility schedule for the home you are considering." },
    ],
    related: ["mallory-creek", "newhaven", "tuscany"],
  },

  valencia: {
    slug: "valencia",
    sources: [POA('valencia', 'Valencia'), { label: 'Valencia HOA FAQ', url: 'https://valenciahoa.org/frequently-asked-questions.html' }, SUNBIZ("Valencia at Abacoa Homeowners Association, Inc.", "N01000000067")],
    tagline:
      "Abacoa’s custom-home village: 137 Mediterranean single-family estates, 3–6 bedrooms, many with private pools.",
    metaTitle: "Valencia at Abacoa, Jupiter FL | Custom Mediterranean Homes for Sale",
    metaDescription:
      "Valencia is Abacoa’s custom-home village in Jupiter: 137 Mediterranean single-family estates, many with pools, near lakes and a nature preserve. A buyer’s guide.",
    story: [
      "Valencia at Abacoa is a village of 137 custom-built single-family homes, the earliest from about 2003. Frankel-Paone and The Spear Group are among the builders, and Spear built 52 of the homes. There are no condos or townhomes here.",
      "Homes run from about 2,300 to over 5,000 square feet under air, three to six bedrooms, in a Mediterranean style: stucco, arched doorways or iron gates and terra-cotta tile roofs, with private pools and lanais common.",
    ],
    living:
      "The village has a clubhouse, fitness center, heated pool, playground and green space, along with two large lakes, trails and a nature preserve on its southeast edge. It sits at the northeast corner of Frederick Small Road and Central Boulevard, west of Military Trail. If walking to Town Center matters to you, try the route from the home you like.",
    highlights: [
      "137 custom single-family homes, 3–6 bedrooms",
      "Mediterranean styling, private pools and lanais common",
      "Two lakes, trails and a nature preserve edge",
      "Village clubhouse, fitness center, heated pool and playground",
    ],
    facts: [
      { label: "Home types", value: "Custom single-family homes (137)" },
      { label: "Builders", value: "Frankel-Paone and The Spear Group, among others" },
      { label: "Built", value: "From about 2003" },
      { label: "Size and bedrooms", value: "About 2,300–5,000+ sq ft; 3–6 bedrooms" },
      { label: "Village amenities", value: "Clubhouse, fitness center, heated pool, playground, green space" },
      { label: "Management", value: "Harbor Management of South Florida" },
    ],
    association:
      "Valencia sits within the master Abacoa Property Owners’ Assembly. The homeowners association is Valencia at Abacoa Homeowners Association, Inc., managed by Harbor Management of South Florida. " + ASSOC_NOTE,
    location: [
      "Streets: Santiago Drive, Avila Way, Segovia Way",
      "Northeast corner of Frederick Small Road and Central Boulevard, west of Military Trail",
    ],
    faqs: [
      { q: "Is Valencia condos or townhomes?", a: "Neither. Valencia is made up of custom single-family homes." },
      { q: "What styles are the homes?", a: "Mediterranean: stucco, tile roofs and arched details, with private pools common." },
      { q: "How big are the homes?", a: "Roughly 2,300 to over 5,000 square feet, three to six bedrooms." },
      { q: "Where is Valencia?", a: "At the northeast corner of Frederick Small Road and Central Boulevard, west of Military Trail. If walking to Town Center matters to you, try the route first." },
    ],
    related: ["mallory-creek", "newhaven", "tuscany"],
  },

  martinique: {
    guideLink: DAKOTA_GUIDE,
    slug: "martinique",
    sources: [POA('martinique', 'Martinique'), { label: 'Martinique HOA FAQ', url: 'https://mymartiniquehoa.com/frequently-asked-questions.html' }, SUNBIZ("Martinique Homeowners Association, Inc.", "N03000008208")],
    tagline:
      "A Caribbean-style Abacoa village of townhomes and single-family homes, with a clubhouse, pool, fitness center and picnic pavilion.",
    metaTitle: "Martinique at Abacoa, Jupiter FL | Townhomes & Homes for Sale",
    metaDescription:
      "Martinique at Abacoa is a Caribbean-style village of townhomes and single-family homes in Jupiter, with a clubhouse, pool and fitness center. A buyer’s guide.",
    story: [
      "Martinique at Abacoa is a Caribbean-style village of townhomes and single-family houses in the northwest part of Abacoa. DiVosta built most of it in the mid-2000s, and you will find custom homes along Greenway Drive. In all there are 456 homes and lots: 200 townhomes, 220 single-family homes and 36 custom homes or lots.",
      "Townhomes are three-bedroom units in two- and three-story layouts, while the houses run three to five bedrooms. There are no condos here. If you are searching online, the Martinique in Coconut Creek is a different place.",
    ],
    living:
      "You will find a clubhouse, pool, picnic pavilion, fitness center and tot lot, plus a Village Green, a Civic Center and trails. If court access matters, ask the association which courts this address can use and where they are. The east edge borders a nature preserve, and Roger Dean Stadium is a few minutes away by car or bike.",
    highlights: [
      "Townhomes and single-family houses, not condos",
      "Caribbean-style architecture",
      "Clubhouse, pool, picnic pavilion, fitness center and tot lot",
      "East edge borders a nature preserve",
    ],
    facts: [
      { label: "Home types", value: "200 townhomes, 220 single-family homes and 36 custom homes or lots (456 in all)" },
      { label: "Builders", value: "DiVosta (most homes); custom homes along Greenway Drive" },
      { label: "Built", value: "Mid-2000s, including homes from 2006" },
      { label: "Bedrooms", value: "Townhomes 3; houses 3–5" },
      { label: "Village amenities", value: "Clubhouse, pool, picnic pavilion, fitness center, tot lot" },
      { label: "Management", value: "Triton Property Management" },
    ],
    association:
      "Martinique sits within the master Abacoa Property Owners’ Assembly. One homeowners association, Martinique Homeowners Association, Inc., is managed by Triton Property Management. The village has two sections, Martinique 1 and 2, so confirm which documents apply to the address. " + ASSOC_NOTE,
    location: [
      "Streets: Soriano Drive, Lagrange Way, Greenway Drive, West Community Drive",
      "Northwest part of Abacoa, with a nature preserve on the east edge",
    ],
    faqs: [
      { q: "Is Martinique a condo community?", a: "No. It has townhomes and single-family houses, with no condo buildings." },
      { q: "Why does searching “Martinique” miss homes?", a: "Homes here are listed as Martinique At Abacoa 1 or 2, and other Florida cities use the Martinique name too. The search on this page covers both Abacoa sections, in Jupiter only." },
      { q: "What are the amenities?", a: "A clubhouse, pool, picnic pavilion, fitness center and tot lot." },
    ],
    related: ["antigua", "tuscany", "canterbury-place"],
  },

  "canterbury-place": {
    guideLink: DAKOTA_GUIDE,
    slug: "canterbury-place",
    sources: [POA('canterbury-place', 'Canterbury Place'), SUNBIZ("Canterbury Place Homeowners’ Association, Inc.", "N05000000206")],
    tagline:
      "A lake-view village of 144 single-family homes and 173 townhomes in a Tuscan and French country style, with a pool and clubhouse.",
    metaTitle: "Canterbury Place at Abacoa, Jupiter FL | Homes & Townhomes for Sale",
    metaDescription:
      "Canterbury Place at Abacoa has 144 single-family homes and 173 townhomes around a lake, with a heated pool and clubhouse. Includes some Dakota Drive townhomes.",
    story: [
      "Canterbury Place mixes 144 single-family homes with 173 townhomes. The style is Tuscan and French country, with barrel clay tile roofs, arched entries and louvered shutters. Centex Homes built it, mostly around 2006–2007, though some homes date from about 2005 to 2010.",
      "The homes surround a natural lake with tropical landscaping, and you can walk or bike to Abacoa restaurants and shops. Looking at a townhome on Dakota Drive? Some belong to Canterbury Place and others on the same street do not.",
    ],
    living:
      "Amenities are a heated pool and a clubhouse with a grand room, fitness center and aerobics studio. Townhomes on Dakota Drive are typically two-story, three-bedroom units; the single-family homes go up to five bedrooms. Canterbury Place has its own management company, Triton Property Management, under the master association.",
    highlights: [
      "144 single-family homes and 173 townhomes",
      "Tuscan and French country architecture around a lake",
      "Heated pool, clubhouse, fitness center and aerobics studio",
      "Includes some Dakota Drive townhomes; the street also serves other villages",
    ],
    facts: [
      { label: "Home types", value: "Single-family homes (144) and townhomes (173)" },
      { label: "Builder", value: "Centex Homes" },
      { label: "Built", value: "About 2006–2007" },
      { label: "Style", value: "Tuscan and French country" },
      { label: "Village amenities", value: "Lake, heated pool, clubhouse, fitness center, aerobics studio" },
      { label: "Management", value: "Triton Property Management" },
    ],
    association:
      "Canterbury Place sits under the master Abacoa Property Owners’ Assembly and has its own management company. A sale also needs an estoppel letter from the master association, which shows what is owed on the home. " + ASSOC_NOTE,
    location: [
      "Neighborhood address: 318 Mulligan Place",
      "Some townhomes in the 500s block of Dakota Drive are part of Canterbury Place. Check the village name on the listing.",
    ],
    faqs: [
      { q: "Are there condos in Canterbury Place?", a: "No. The village is 144 single-family homes and 173 townhomes." },
      { q: "Are the Dakota Drive townhomes part of Canterbury Place?", a: "Some are. Dakota Drive runs through several Abacoa villages, so go by the village name on the listing, not the street name. Our Dakota Drive guide explains how to tell them apart." },
      { q: "What amenities does it have?", a: "A lake, a heated pool, a clubhouse with a grand room, a fitness center and an aerobics studio." },
    ],
    related: ["charleston-court", "martinique", "antigua"],
  },

  "charleston-court": {
    slug: "charleston-court",
    sources: [POA('charleston-court', 'Charleston Court'), { label: 'Charleston Court HOA FAQ', url: 'https://charlestoncourthoa.org/frequently-asked-questions.html' }, SUNBIZ("Charleston Court at Abacoa Homeowners Association, Inc.", "N98000003326")],
    tagline:
      "Victorian-style three-bedroom townhomes overlooking Abacoa Golf Club, a short walk to Downtown Abacoa and Roger Dean Stadium.",
    metaTitle: "Charleston Court at Abacoa, Jupiter FL | Townhomes for Sale",
    metaDescription:
      "Charleston Court is a Victorian-style Abacoa townhome community overlooking the golf club in Jupiter. Three-bedroom townhomes near Downtown Abacoa. A buyer’s guide.",
    story: [
      "Charleston Court overlooks Abacoa Golf Club and is a short walk to Downtown Abacoa and Roger Dean Stadium. Its 188 Victorian-style townhomes were built in two phases in 1999 and 2000 by Abacoa Homes, a DiVosta company.",
      "There are two floor plans, both three bedrooms: about 1,600 and 1,825 square feet, and the larger plan has a detached garage and private patio. Residents share a community pool with a bathhouse.",
    ],
    living:
      "The draw is the location: golf-course views on one side and the Town Center and stadium on the other, in one of the older parts of Abacoa. The village is managed by Harbor Management of South Florida under the master association.",
    highlights: [
      "Overlooks Abacoa Golf Club",
      "Short walk to Downtown Abacoa and Roger Dean Stadium",
      "Victorian styling, a distinct look in South Florida",
      "Three-bedroom townhomes in two floor plans",
      "Community pool with bathhouse",
    ],
    facts: [
      { label: "Home types", value: "Townhomes (188)" },
      { label: "Builder", value: "Abacoa Homes, a DiVosta company" },
      { label: "Built", value: "1999–2000, in two phases" },
      { label: "Floor plans", value: "Two, both 3 bedrooms (about 1,600 and 1,825 sq ft)" },
      { label: "Style", value: "Victorian" },
      { label: "Village amenities", value: "Community pool with bathhouse" },
      { label: "Management", value: "Harbor Management of South Florida" },
    ],
    association:
      "Charleston Court has its own management company under the master Abacoa Property Owners’ Assembly. A sale also needs an estoppel letter from the master association, which shows what is owed on the home. The village has a community pool with a bathhouse. " + ASSOC_NOTE,
    location: [
      "Overlooks Abacoa Golf Club",
      "Short walk to Downtown Abacoa and Roger Dean Stadium",
    ],
    faqs: [
      { q: "What types of homes are in Charleston Court?", a: "Three-bedroom townhomes in two floor plans, about 1,600 and 1,825 square feet." },
      { q: "Is Charleston Court on the golf course?", a: "It overlooks Abacoa Golf Club, and many homes face the course." },
      { q: "Does it have a pool?", a: "Yes, a community pool with a bathhouse. If a separate clubhouse matters to you, ask us to check." },
    ],
    related: ["canterbury-place", "osceola-woods", "antigua"],
  },

  "osceola-woods": {
    slug: "osceola-woods",
    sources: [POA('osceola-woods', 'Osceola Woods'), SUNBIZ("Osceola Woods Homeowners Association, Inc.", "N01000003459")],
    tagline:
      "About 146 three-story townhomes near Downtown Abacoa, with a community pool and a nature preserve behind them.",
    metaTitle: "Osceola Woods at Abacoa, Jupiter FL | Townhomes for Sale",
    metaDescription:
      "Osceola Woods is a three-story townhome village in Abacoa, Jupiter, a short walk to Downtown Abacoa, with a community pool and a nature preserve. A buyer’s guide.",
    story: [
      "Osceola Woods is a village of 146 three-story townhomes built in the early 2000s, in a coastal Mediterranean style. It is an easy walk to Abacoa Plaza and Downtown Abacoa. New Urban Communities developed it. If a listing says “CBS,” that means block-and-stucco construction, not a builder.",
      "These are not single-level homes. The floor plans stack three stories, which suits buyers who want space and a garage in a townhome but may not suit anyone avoiding stairs.",
    ],
    living:
      "Residents share a community pool, and the homes back onto a nature preserve rather than a lake. The village is managed by Community ACE under the master association.",
    highlights: [
      "Short walk to Abacoa Plaza and Downtown Abacoa",
      "Three-story townhomes, 146 homes",
      "Community pool",
      "Backs onto a nature preserve",
    ],
    facts: [
      { label: "Home types", value: "Three-story townhomes (146)" },
      { label: "Developer", value: "New Urban Communities" },
      { label: "Built", value: "Early 2000s" },
      { label: "Style", value: "Coastal Mediterranean" },
      { label: "Village amenities", value: "Community pool" },
      { label: "Management", value: "Community ACE" },
    ],
    association:
      "Osceola Woods has its own management company under the master Abacoa Property Owners’ Assembly. A sale also needs an estoppel letter from the master association, which shows what is owed on the home. " + ASSOC_NOTE,
    location: [
      "Association address: Apalachee Lane",
      "Within easy walking distance of Abacoa Plaza and Downtown Abacoa",
      "Backs onto a nature preserve",
    ],
    faqs: [
      { q: "How many stories are the Osceola Woods townhomes?", a: "Three. These are not single-level homes." },
      { q: "Can I walk to Downtown Abacoa?", a: "Yes. It is an easy walk to Abacoa Plaza and Downtown Abacoa." },
      { q: "What amenities does it have?", a: "A community pool, which is the village’s main amenity." },
    ],
    related: ["charleston-court", "antigua", "canterbury-place"],
  },

  tuscany: {
    slug: "tuscany",
    sources: [POA('tuscany', 'Tuscany at Abacoa'), { label: 'Tuscany HOA', url: 'https://tuscanyabacoa.com/' }, SUNBIZ("Tuscany at Abacoa Homeowners Association, Inc.", "N01000006205")],
    tagline:
      "A Mediterranean-style DiVosta village of 446 single-family homes and townhomes, with a clubhouse, pool and playground.",
    metaTitle: "Tuscany at Abacoa, Jupiter FL | Homes & Townhomes for Sale",
    metaDescription:
      "Tuscany at Abacoa is a Mediterranean-style village of 446 single-family homes and townhomes in Jupiter, with a clubhouse and heated pool. A buyer’s guide.",
    story: [
      "Tuscany at Abacoa is a DiVosta-built village of 446 single-family homes and townhomes, with the earliest homes from about 2003. The look is Mediterranean: stucco, barrel tile roofs and arched entryways. Single-family plans run from two to five bedrooms, and the townhomes are roughly 1,800 square feet.",
      "Streets include San Remo Drive and Community Drive, among others. Because it is a large village with different home types, always check which part you are looking at.",
    ],
    living:
      "Residents share a reservable clubhouse with a heated pool, a playground and trails. The village has its own homeowners association, formed in 2001 and managed by Triton Property Management.",
    highlights: [
      "446 single-family homes and townhomes",
      "Mediterranean architecture with barrel tile roofs",
      "Clubhouse with heated pool, playground and trails",
      "Own homeowners association within Abacoa",
    ],
    facts: [
      { label: "Home types", value: "Single-family homes and townhomes (446)" },
      { label: "Builder", value: "DiVosta Homes" },
      { label: "Built", value: "From about 2003" },
      { label: "Size and bedrooms", value: "Single-family 2–5 bedrooms; townhomes about 1,800 sq ft" },
      { label: "Village amenities", value: "Reservable clubhouse, heated pool, playground, trails" },
      { label: "Management", value: "Triton Property Management" },
    ],
    association:
      "Tuscany at Abacoa Homeowners Association sits within the master Abacoa Property Owners’ Assembly. Ask exactly what the village dues cover for your home type, including lawn care and cable. " + ASSOC_NOTE,
    location: [
      "Streets include San Remo Drive and Community Drive",
    ],
    faqs: [
      { q: "What types of homes are in Tuscany?", a: "Single-family homes (2–5 bedrooms) and townhomes of about 1,800 square feet." },
      { q: "Who built Tuscany?", a: "DiVosta Homes, with homes built from about 2003." },
      { q: "What does the HOA cover?", a: "It can differ by home type. Ask for the current documents, including what lawn care covers and whether cable is included." },
    ],
    related: ["newhaven", "windsor-park", "antigua"],
  },

  dakota: {
    slug: "dakota",
    sources: [POA('dakota-abacoa', 'Dakota at Abacoa')],
    heading: "Dakota Drive in Abacoa: Which Village Is Your Address In?",
    nameExplainer: true,
    tagline:
      "Dakota Drive runs through several Abacoa villages, and Dakota at Abacoa is a rental community. Here is how to tell which one an address belongs to.",
    metaTitle: "Dakota Drive in Abacoa, Jupiter FL | Which Village Is Your Address In?",
    metaDescription:
      "Dakota Drive runs through several Abacoa villages, and Dakota at Abacoa is a separate rental community. See how to tell a Canterbury Place townhome from a Somerset condo before you search.",
    story: [
      "In Abacoa, “Dakota” means two different things, and neither is a for-sale village. Dakota Drive is a long street that passes through several neighborhoods. Dakota at Abacoa is a rental community of 190 apartments and townhomes, with its leasing office at 3334 South Bismark Lane and part of the property along the south side of Dakota Drive. Those homes are for rent, not for sale.",
      "For-sale homes on Dakota Drive are listed by village name, not street name. Some townhomes in the 500s block belong to Canterbury Place, and condos in the 700s block belong to Somerset at Abacoa. Martinique has an address at 1812 Dakota Drive, and Mallory Creek borders the street. So a search for “Dakota” alone will not find them.",
    ],
    living:
      "Which village a Dakota Drive address belongs to decides everything that matters to an owner: the association, its dues and rules, the amenities and, for Canterbury Place, the heated pool and clubhouse. Treat each address on its own. Look at the village name on the listing, then ask for the association documents for that exact village.",
    highlights: [
      "Dakota Drive passes through several Abacoa villages",
      "Some townhomes in the 500s block belong to Canterbury Place",
      "Somerset at Abacoa condominiums also have Dakota Drive addresses",
      "Dakota at Abacoa is a rental community with its leasing office on South Bismark Lane and frontage on Dakota Drive",
    ],
    facts: [
      { label: "What it is", value: "A street running through several Abacoa villages" },
      { label: "Listed for sale as", value: "The village name on each listing, such as Canterbury Place or Somerset at Abacoa" },
      { label: "Dakota at Abacoa", value: "A rental community of 190 apartments and townhomes; leasing office at 3334 S. Bismark Lane, with frontage on Dakota Drive" },
      { label: "Not to confuse with", value: "Dakota in Delray Beach, a different community" },
    ],
    association:
      "There is no Dakota Drive association. The association depends on the village the home belongs to. " + ASSOC_NOTE,
    location: [
      "Dakota Drive crosses several Abacoa villages",
      "Dakota at Abacoa: leasing office at 3334 South Bismark Lane, with frontage on Dakota Drive; a rental community",
      "For Canterbury Place homes, see the Canterbury Place page",
    ],
    faqs: [
      { q: "Is Dakota an Abacoa village?", a: "Not as a for-sale village. Dakota Drive is a street that runs through several villages, and Dakota at Abacoa is a rental community." },
      { q: "Why do some Dakota Drive townhomes show up under Canterbury Place?", a: "Because homes are listed by village. Some townhomes on the street belong to Canterbury Place; others on the same street do not." },
      { q: "What is Dakota at Abacoa?", a: "A rental community of 190 apartments and townhomes. Its leasing office is on South Bismark Lane and the property also fronts Dakota Drive. Those homes are not for sale." },
      { q: "How should I search?", a: "Search by village name, then check the village name on any Dakota Drive listing. We can confirm the village and association for a specific address." },
    ],
    related: ["canterbury-place", "martinique", "mallory-creek"],
  },
}

export const VILLAGE_SLUGS = Object.keys(VILLAGES)
