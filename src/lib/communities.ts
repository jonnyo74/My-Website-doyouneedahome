import { getYlopoCitySearch, ylopoLocationParams } from './ylopoAliases'

// Singer Island's house search (see YLOPO_CITY_SEARCHES) as a search-site link.
function singerIslandHomesUrl(minPrice = 400000) {
  const search = getYlopoCitySearch('Singer Island')!
  return `https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1${ylopoLocationParams(search.locations)}&s[propertyTypes][0]=house&s[minPrice]=${minPrice}`
}

export type CommunityType = 'City' | 'Neighborhood'

export type CommunityVideoData = {
  /** YouTube video ID (the `v=` param). */
  id: string
  title: string
  /** Runtime in seconds — used for the badge and the VideoObject schema. */
  durationSeconds: number
  /** ISO date, e.g. '2025-12-18'. Required by Google for VideoObject. */
  uploadDate: string
  description: string
}

export type CommunityFaq = {
  q: string
  a: string
}

/**
 * A short "what is this place, actually" explainer rendered directly under the
 * overview. Added for places whose county, boundaries, or name are a genuine
 * source of confusion in search — Loxahatchee is the clearest case, where the
 * top queries on the page are all "what county is Loxahatchee in" variants.
 */
export type PlaceNote = {
  heading: string
  body: string
  /** Optional in-site follow-on reading, rendered as a row of links. */
  links?: Array<{ label: string; href: string }>
}

/**
 * One entry in a city page's "What's new" roundup. `date` is the date the
 * news was published or announced, not the day it was added here. Use
 * 'YYYY-MM' when only the month is known rather than inventing a day.
 */
export type WhatsNewItem = {
  date: string
  headline: string
  /** Two or three plain-English sentences on what it means for a buyer. */
  take: string
  source: { name: string; url?: string }
  /** Optional follow-on page on this site. */
  link?: { label: string; href: string }
}

export interface CommunityItem {
  slug: string
  name: string
  type: CommunityType
  /** Shown on cards instead of `type`, e.g. for a separate town that is filed under a city for navigation. */
  typeLabel?: string
  region: string
  description: string
  // Optional SEO overrides — used when the generic "{name} Real Estate" title/description
  // isn't earning clicks for a page's actual ranking queries (see Search Console data).
  metaTitle?: string
  metaDescription?: string
  /** Replaces the default "{name} Real Estate" H1. */
  heroHeading?: string
  /** Replaces the default "Search {name} Listings" label on the hero button. */
  heroSearchLabel?: string
  /** Replaces the hero's "Talk to an Agent" button — e.g. an in-page anchor. */
  heroSecondaryCta?: { label: string; href: string }
  /**
   * A search URL scoped to this community, used by every "search listings"
   * button on the page instead of the parent-city search. Only set it when
   * Ylopo resolves the name (see `ylopoLocation`).
   */
  listingsSearchUrl?: string
  overview: string
  /** Direct-answer explainer under the overview — see PlaceNote. */
  placeNotes?: PlaceNote[]
  /** Rendered as an FAQ section plus FAQPage JSON-LD. Optional per community. */
  faqs?: CommunityFaq[]
  quickFacts: Array<{ label: string; value: string }>
  linkedNeighborhoods?: string[]
  priceRanges?: Array<{ type: string; range: string; minPrice?: number; maxPrice?: number; amenities?: string[]; propertyTypes?: string[] }>
  /** Optional one-line editorial note under the price ranges, with one contextual link. */
  priceNote?: { lead: string; linkText: string; tail: string; href: string }
  hasMembershipCommunities?: boolean
  highlights?: string[]
  photos?: string[]
  photoCredits?: string[]  // parallel to photos — e.g. 'Photo by Jane Doe / Unsplash'
  /**
   * Disclosure printed under the gallery, for photos that need one beyond a
   * credit — e.g. AI retouching. Never use it to excuse edits that remove
   * permanent features from a property for sale; see
   * public/images/pga-national/SOURCES.md.
   */
  photoNote?: string
  /** Our own YouTube tour for this community, rendered as a click-to-load facade. */
  video?: CommunityVideoData
  // Curated saved-search buttons (real saved URLs from search.doyouneedahome.com — never auto-generated)
  savedSearches?: Array<{ label: string; sublabel?: string; url: string }>

  // Extended content fields
  lifestyle?: string
  localLoves?: string[]
  schoolOverview?: string
  schoolList?: Array<{ category: string; schools: Array<{ name: string; url?: string }> }>
  hospitals?: Array<{ name: string; url: string; note?: string }>
  commuteTimes?: Array<{ destination: string; time: string }>
  dining?: string[]
  outdoorActivities?: string[]
  hiddenGems?: string[]
  popularNeighborhoods?: string[]
  subNeighborhoods?: Array<{ name: string; description: string }>
  keyLinks?: Array<{ label: string; url: string; category: string }>
  // Cross-domain hand-off module (e.g. WPB → CondoWPB.com) — rendered as its own section
  sisterSite?: {
    eyebrow: string
    heading: string
    intro: string
    links: Array<{ label: string; sublabel?: string; url: string }>
  }
  searchCity?: string
  /**
   * The name Ylopo files this place under, when it differs from ours. Their
   * location index is the MLS's, not the marketing name — Panther National is
   * "Panther National At Avenir Pod" over there. Only set this when the
   * autocomplete disagrees with `name`; check with:
   *   portal.ylopo.com/api/1.0/autocomplete?q=<name>&partyWebsite=search.doyouneedahome.com
   */
  ylopoLocation?: string
  lat?: number
  lng?: number
  // Slugs of similar-priced communities within the same PUD/master-planned community
  similarNeighborhoods?: string[]
  /** Dated local-news roundup, rendered by <WhatsNew /> — see WhatsNewItem. */
  whatsNew?: WhatsNewItem[]
  /**
   * ISO date the page's content last changed. Emitted in metadata and as the
   * WebPage dateModified in JSON-LD. Bump it whenever the entry is edited.
   */
  dateModified?: string
}

export const cities: CommunityItem[] = [
  {
    slug: 'west-palm-beach',
    name: 'West Palm Beach',
    type: 'City',
    dateModified: '2026-09-28',
    whatsNew: [
      {
        date: '2026-09-14',
        headline: 'West Palm Beach leads the U.S. in luxury home sales growth',
        take: 'Luxury sales here rose 43.9% year over year in Redfin data for July, the biggest increase of any major U.S. metro. That money is squeezing entry-level downtown, so if you are shopping the lower end, look at Northwood, Flamingo Park and the south end for value.',
        source: { name: 'The Real Deal', url: 'https://therealdeal.com/miami/2026/09/14/west-palm-beach-leads-the-country-in-luxury-home-sales/' },
      },
      {
        date: '2026-09-10',
        headline: 'Andreessen Horowitz leases a West Palm Beach office',
        take: 'The venture firm a16z has leased space at CityPlace Tower, with an opening expected early next year. The "Wall Street South" relocation wave now includes venture capital, so expect more out-of-state buyers, many paying cash.',
        source: { name: 'The Real Deal', url: 'https://therealdeal.com/miami/2026/09/10/andreessen-horowitz-leases-sofla-office-from-related-ross/' },
      },
      {
        date: '2026-09-08',
        headline: 'Downtown Master Plan update keeps the waterfront low and moves height to the center',
        take: 'The draft keeps the waterfront at 5 stories, allows taller buildings in the downtown core through incentives, and lengthens workforce-housing affordability periods from 20 to 30 years. It was still moving through city boards at last report, so check its status before you count on a view or a skyline.',
        source: { name: 'WLRN' },
      },
      {
        date: '2026-09-04',
        headline: 'West Palm Move electric shuttle launches',
        take: 'The City\'s new electric shuttle connects Northwood, downtown and the Norton Museum area about every 8 to 10 minutes. The fixed route costs $1 and on-demand rides east of I-95 cost $2. Northwood just got a lot more car-optional.',
        source: { name: 'City of West Palm Beach' },
      },
      {
        date: '2026-08-04',
        headline: 'The Club at Ibis starts a $63 million renovation',
        take: 'Members approved a phased plan that adds a new spa, a larger fitness center, padel and pickleball courts, a casual restaurant, and a course renovation. It is a real amenity upgrade. Before you buy, ask how it is being paid for and whether dues or assessments are going up.',
        source: { name: 'Club + Resort Business', url: 'https://clubandresortbusiness.com/south-floridas-the-club-at-ibis-moves-ahead-with-63m-capital-investment-plan/' },
        link: { label: 'The Club at Ibis', href: '/communities/ibis' },
      },
      {
        date: '2026-05-28',
        headline: 'Emelina earns a Michelin star',
        take: 'Downtown\'s Emelina became the first Cuban restaurant in North America to earn a Michelin star.',
        source: { name: 'PR Newswire', url: 'https://www.prnewswire.com/news-releases/emelina-becomes-first-cuban-restaurant-to-earn-a-michelin-star-302794684.html' },
      },
      {
        date: '2026-05-28',
        headline: 'Jeff Greene proposes a 25-story Live Local tower at 120 S. Dixie',
        take: 'The plan calls for 366 apartments, 148 of them workforce units for households earning up to 120% of area median income, about $104,000. These are rentals, not homes for sale. If you earn under that line and want to live downtown, the Live Local pipeline is your most realistic way in for now.',
        source: { name: 'The Real Deal', url: 'https://therealdeal.com/miami/2026/05/28/jeff-greene-plans-live-local-act-project-in-west-palm-beach/' },
      },
    ],
    region: 'Palm Beach County',
    description: 'A vibrant waterfront city blending culture, history, nightlife, and coastal living — directly across the water from Palm Beach Island.',
    overview:
      'West Palm Beach is one of the most dynamic cities in South Florida — known for its Intracoastal waterfront, historic neighborhoods, entertainment districts, cultural venues, restaurants, festivals, and incredible walkability. It sits directly across the water from Palm Beach Island and offers big-city amenities — rail service, an international airport, major cultural venues, and a dense dining and nightlife district — without the Miami density.\n\nWest Palm Beach delivers urban living with coastal energy — a rare combination in Florida. Walkable streets, bike-friendly routes, a striking mix of historic and modern architecture, and a broad range of neighborhoods across nearly every price point. Lively, cultural, scenic, and centrally located.',
    lifestyle: 'West Palm Beach is one of the easiest major cities to navigate in South Florida. Palm Beach Island is 3–5 minutes away, DJT Airport is 8–10 minutes, and the Brightline station is practically walkable. The waterfront green market draws buyers from across the county every Saturday. Clematis by Night, the Kravis Center, Norton Museum, the Boat Show — there is always something happening. Walkable urban living, a year-round arts and culture calendar, and the widest span of condo and historic-home price points in the county are what set WPB apart.',
    localLoves: [
      'Flagler Drive waterfront — walking, biking, and some of the best sunset views in South Florida',
      'West Palm Beach Green Market — one of the top-rated farmers markets in the USA',
      'Clematis Street — waterfront concerts, nightlife, boat shows, and local events',
      'CityPlace — shopping, restaurants, live entertainment, and rooftop dining',
      'Palm Beach Island 3–5 minutes away — Worth Avenue, The Breakers, world-class dining',
      'Kravis Center for the Performing Arts — Broadway, orchestra, concerts year-round',
      'Norton Museum of Art — one of Florida\'s premier art museums',
      'Brightline station 2–4 minutes away — direct rail to Boca, Fort Lauderdale, Miami',
    ],
    subNeighborhoods: [
      { name: 'El Cid', description: 'Historic waterfront neighborhood with Spanish Mediterranean homes, Intracoastal proximity, and one of the most charming streetscapes in WPB.' },
      { name: 'SoSo (South of Southern)', description: 'A renovation-heavy area of WPB — modern updates on historic homes, close to downtown and walkable.' },
      { name: 'Flamingo Park', description: 'Charming historic district with vintage Florida bungalows, tree-lined streets, and a tight-knit community feel.' },
      { name: 'Northwood Village', description: 'Artsy and revitalized district with galleries, independent cafés, piano bars, and a creative community identity.' },
      { name: 'Downtown / CityPlace', description: 'Urban condo living steps from Clematis Street, the Brightline, waterfront parks, and every convenience.' },
      { name: 'Palm Beach Lakes', description: 'Larger single-family homes west of downtown with easy airport and I-95 access at more accessible price points.' },
    ],
    dining: [
      'E.R. Bradley\'s Saloon — iconic waterfront bar on Clematis',
      'Avocado Grill — farm-to-table, consistently one of WPB\'s best',
      'Okeechobee Steakhouse — WPB institution since 1947',
      'Pink Steak — modern steakhouse in a boutique hotel setting',
      'Morton\'s The Steakhouse — classic upscale dining',
      'RH Rooftop Restaurant at CityPlace — spectacular views',
      'Planta — plant-based luxury at CityPlace',
      'Café Centro — piano nights in Northwood Village',
      '3–5 min to Palm Beach Island — Buccan, Le Bilboquet, Honor Bar, Sant Ambroeus',
    ],
    outdoorActivities: [
      'Flagler Drive waterfront trail — running, biking, festivals',
      'Okeeheelee Park — disc golf, wakeboarding, trails, lakes',
      'Grassy Waters Preserve — kayaking, nature trails',
      'Dreher Park — Palm Beach Zoo, walking trails',
      'Currie Park — water views and boat ramps',
      'Palm Harbor Marina & Palm Beach Yacht Club',
    ],
    schoolOverview: 'West Palm Beach is served by Palm Beach County public schools and offers a wide range of public, magnet, charter, and private options — including Dreyfoos School of the Arts, a nationally recognized arts magnet high school. Florida Department of Education school grades are published annually and school assignment depends on the specific address.',
    schoolList: [
      {
        category: 'Public & Magnet Schools',
        schools: [
          { name: 'Dreyfoos School of the Arts — West Palm Beach, arts magnet', url: 'https://www.dreyfoos.com' },
          { name: 'Suncoast High School — Riviera Beach, STEM & IB programs', url: 'https://www.palmbeachschools.org/fs/pages/43314' },
          { name: 'Bak Middle School of the Arts (lottery-based)', url: 'https://www.palmbeachschools.org/fs/pages/15613' },
          { name: 'Forest Hill Community High School', url: 'https://www.palmbeachschools.org/fs/pages/41116' },
          { name: 'Palm Beach Lakes Community High School', url: 'https://www.palmbeachschools.org/fs/pages/42372' },
          { name: 'Conniston Middle School', url: 'https://www.palmbeachschools.org/fs/pages/33080' },
        ],
      },
      {
        category: 'Private Schools',
        schools: [
          { name: 'Palm Beach Day Academy', url: 'https://www.pbda.org' },
          { name: 'Rosarian Academy', url: 'https://www.rosarian.org' },
          { name: 'Cardinal Newman High School', url: 'https://www.cardinalnewman.com' },
          { name: 'The Greene School', url: 'https://www.thegreene.org' },
        ],
      },
    ],
    hospitals: [
      { name: 'St. Mary\'s Medical Center', url: 'https://www.stmarysmc.com', note: 'Full-service hospital — downtown WPB' },
      { name: 'Good Samaritan Medical Center', url: 'https://www.goodsamaritanmc.com', note: 'Level II trauma center — Palm Beach Lakes Blvd' },
      { name: 'Cleveland Clinic — Palm Beach', url: 'https://my.clevelandclinic.org', note: 'Outpatient and specialty care' },
    ],
    commuteTimes: [
      { destination: 'Palm Beach Island', time: '3–5 min' },
      { destination: 'DJT Airport', time: '8–10 min' },
      { destination: 'Brightline Station', time: '2–4 min' },
      { destination: 'Palm Beach Gardens', time: '15 min' },
      { destination: 'Boca Raton', time: '25 min' },
      { destination: 'Miami', time: '70–90 min' },
    ],
    linkedNeighborhoods: ['ibis', 'el-cid', 'harbour-islands', 'downtown-west-palm', 'palm-beach-lakes', 'prado'],
    sisterSite: {
      eyebrow: 'Condo Living',
      heading: 'West Palm Beach Condos',
      intro: 'Condo shopping instead of house hunting? Our sister site CondoWPB.com profiles every condo building in West Palm Beach — floor plans, HOA fees, and current listings for each tower.',
      links: [
        { label: 'West Palm Beach Condos for Sale', sublabel: 'Every building, organized by tier', url: 'https://www.condowpb.com/west-palm-beach-condos-for-sale' },
        { label: 'New Construction Towers', sublabel: 'Olara, South Flagler House, Ritz-Carlton Residences & more', url: 'https://www.condowpb.com/new-construction' },
        { label: 'Waterfront Condos', sublabel: 'Along Flagler Drive & the Intracoastal', url: 'https://www.condowpb.com/waterfront-condos-west-palm-beach' },
        { label: 'WPB Condo Market Report', sublabel: 'Q2 2026 pricing & inventory data', url: 'https://www.condowpb.com/guides/wpb-condo-market-report-2026' },
      ],
    },
    priceRanges: [
      { type: 'Downtown Condos & High-Rise', range: '$400K – $1.5M+', minPrice: 400000, propertyTypes: ['condo'] },
      { type: 'Luxury Waterfront Condos', range: '$1M – $5M+', minPrice: 1000000, propertyTypes: ['condo'], amenities: ['sa_has_waterfront'] },
      { type: 'Historic Homes (El Cid, Flamingo Park, SoSo)', range: '$900K – $4M+', minPrice: 900000, propertyTypes: ['house'] },
      { type: 'Northwood & Urban Single-Family', range: '$600K – $2M+', minPrice: 600000, propertyTypes: ['house'] },
      { type: 'Country Club (Ibis, Breakers West)', range: '$500K – $3M+', minPrice: 500000, amenities: ['sa_rapb_membership_required'] },
      { type: 'Waterfront Estates', range: '$3M – $25M+', minPrice: 3000000, propertyTypes: ['house'], amenities: ['sa_has_waterfront'] },
    ],
    highlights: [
      'Directly across the Intracoastal from Palm Beach Island — 3 minutes to Worth Avenue and The Breakers',
      'Brightline station 2–4 minutes away — direct rail to Boca, Fort Lauderdale, and Miami',
      'Dreyfoos School of the Arts — a Palm Beach County arts magnet high school',
      '41+ condo buildings across all price points — from $200K downtown to $35M+ ultra-luxury on South Flagler',
      'Major new construction wave underway — Olara, Ritz-Carlton Residences, South Flagler House, Shorecrest and more',
      'Historic neighborhoods (El Cid, Flamingo Park, SoSo) rivaling the best in South Florida',
      'DJT Airport 8–10 minutes — the easiest airport access of any city in the county',
      'Kravis Center, Norton Museum, Clematis by Night — endless arts and culture year-round',
    ],
    keyLinks: [
      { label: 'West Palm Beach Green Market', url: 'https://wpb.org/green-market', category: 'Markets & Events' },
      { label: 'Kravis Center for the Performing Arts', url: 'https://www.kravis.org', category: 'Arts & Culture' },
      { label: 'Norton Museum of Art', url: 'https://www.norton.org', category: 'Arts & Culture' },
      { label: 'Palm Beach Zoo at Dreher Park', url: 'https://www.palmbeachzoo.org', category: 'Parks & Recreation' },
      { label: 'Okeeheelee Park', url: 'https://discover.pbcgov.org/parks/pages/Okeeheelee.aspx', category: 'Parks & Recreation' },
      { label: 'Avocado Grill', url: 'https://www.avocadogrillwpb.com', category: 'Dining' },
      { label: 'E.R. Bradley\'s Saloon', url: 'https://www.erbradleys.com', category: 'Dining' },
      { label: 'Okeechobee Steakhouse', url: 'https://www.okeechobeesteakhouse.com', category: 'Dining' },
      { label: 'City of West Palm Beach', url: 'https://www.wpb.org', category: 'City Resources' },
      { label: 'St. Mary\'s Medical Center', url: 'https://www.stmarysmc.com', category: 'Healthcare' },
      { label: 'Good Samaritan Medical Center', url: 'https://www.goodsamaritanmc.com', category: 'Healthcare' },
    ],
    quickFacts: [
      { label: 'Market focus', value: 'Downtown condos, historic homes, waterfront estates, new luxury construction' },
      { label: 'Key advantage', value: 'Brightline 2 min away, DJT Airport 8 min, Palm Beach Island 5 min' },
      { label: 'Best for', value: 'Downtown high-rise condos, historic bungalow districts, Brightline rail and DJT airport access, Kravis Center and Norton Museum, walkable waterfront' },
      { label: 'Standout feature', value: '41+ condo buildings — from $200K downtown studios to $35M+ South Flagler penthouses' },
    ],
    hasMembershipCommunities: true,
    popularNeighborhoods: ['El Cid', 'SoSo', 'Flamingo Park', 'Northwood Village', 'Downtown / CityPlace', 'Palm Beach Lakes'],
    photos: [
      '/images/west-palm-beach/waterfront-024.jpg',
      '/images/west-palm-beach/waterfront-025.jpg',
      '/images/west-palm-beach/waterfront-028.jpeg',
      '/images/west-palm-beach/waterfront-030.jpeg',
      '/images/west-palm-beach/west-palm-beach-003.jpeg',
      '/images/west-palm-beach/flagler-museum-2022-001.jpg',
    ],
    savedSearches: [
      { label: 'Condos & Townhomes', sublabel: 'All price ranges', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=West%20Palm%20Beach&s[locations][0][state]=FL&s[propertyTypes][0]=condo&s[propertyTypes][1]=townhouse&s[minPrice]=400000' },
      { label: 'Waterfront Condos', sublabel: 'Intracoastal & waterway views', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=West%20Palm%20Beach&s[locations][0][state]=FL&s[propertyTypes][0]=condo&s[amenities][0]=sa_has_waterfront&s[minPrice]=400000' },
      { label: 'Waterfront Homes', sublabel: 'Single-family on the water', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=West%20Palm%20Beach&s[locations][0][state]=FL&s[propertyTypes][0]=house&s[amenities][0]=sa_has_waterfront&s[minPrice]=400000' },
      { label: 'Country Club & Membership', sublabel: 'Golf & private club communities', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=West%20Palm%20Beach&s[locations][0][state]=FL&s[amenities][0]=sa_rapb_membership_required&s[minPrice]=400000' },
      { label: 'New Construction', sublabel: 'Builder-new homes', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=West%20Palm%20Beach&s[locations][0][state]=FL&s[amenities][0]=sa_new_construction&s[minPrice]=400000' },
      { label: 'Price Reductions', sublabel: 'Recently reduced listings', url: 'https://search.doyouneedahome.com/search?s[orderBy]=priceReductionDate%2Cdesc&s[page]=1&s[locations][0][city]=West%20Palm%20Beach&s[locations][0][state]=FL&s[minPrice]=400000' },
    ],
    lat: 26.7153, lng: -80.0534,
  },
  {
    slug: 'palm-beach-gardens',
    name: 'Palm Beach Gardens',
    type: 'City',
    dateModified: '2026-09-28',
    whatsNew: [
      {
        date: '2026-09-16',
        headline: 'PGA National Resort adds a members-only golf club and new clubhouse',
        take: 'The resort is redesigning a course as the private Triple Stick Golf Club, with a new clubhouse to follow. It is an amenity upgrade for PGA National homeowners. Before you buy, ask what membership costs, who can join, and whether it is tied to the house.',
        source: { name: 'Club + Resort Business', url: 'https://clubandresortbusiness.com/pga-national-resort-introduces-members-only-triple-stick-golf-club/' },
        link: { label: 'PGA National', href: '/communities/pga-national' },
      },
    ],
    region: 'Northern Palm Beach County',
    description: 'A master-planned city offering golf, shopping, gated and non-gated neighborhoods, and a range of housing types.',
    overview:
      'Palm Beach Gardens offers a rare combination of luxury, convenience, and real community. Just north of West Palm Beach and minutes from Juno and Jupiter beaches, it attracts buyers seeking the Palm Beach lifestyle without the chaos. Wide roads, mature landscaping, gated communities, and public amenities define the city.\n\nGolf carts at dinner, fitness before work, farmers market on Sundays, beach within 20 minutes. Palm Beach Gardens is Florida — just more refined. Less tourist, more local. A place built for full-time living. It\'s everything people love about Palm Beach, just easier to live in.',
    lifestyle: 'Palm Beach Gardens blends laid-back Florida living with an amenity-rich, active setting. Golf and tennis club communities, gated master-planned neighborhoods, and the county\'s second-largest shopping and dining corridor all sit within a few minutes of one another. PGA Boulevard anchors the shopping and dining corridor — The Gardens Mall, Downtown at the Gardens, Legacy Place, PGA Commons, and Midtown each offer their own vibe from casual to fine dining.',
    localLoves: [
      'Gardens Green Market — farmers market with local produce and vendors',
      'Downtown at the Gardens — outdoor concerts, dining, and shopping',
      'PGA Commons — Prezzo, Rocco\'s Tacos, Spotos, La Masseria, The Cooper',
      'Legacy Place — Capital Grille, Coola Fish Bar, and boutique shopping',
      'Midtown — J. Alexander\'s, Bonefish Grill, Café Chardonnay, Christopher\'s Kitchen',
      'Burns Road Community Center — Olympic pool, tennis, pickleball, fitness, youth programs (residents get reduced rates)',
      'Juno & Jupiter beaches under 20 minutes',
      'John D. MacArthur State Park, Peanut Island, Carlin Park, DuBois Park',
    ],
    schoolOverview: 'Palm Beach Gardens is served by Palm Beach County public schools, including Palm Beach Gardens Community High School, along with charter and private options. School access is frequently cited by buyers as a factor in the area\'s housing demand. Buyers should review current Florida Department of Education school grades and confirm attendance boundaries for any specific address.',
    schoolList: [
      {
        category: 'Public Elementary',
        schools: [
          { name: 'Allamanda Elementary School', url: 'https://www.palmbeachschools.org/fs/pages/14921' },
          { name: 'Marsh Pointe Elementary School', url: 'https://www.palmbeachschools.org/fs/pages/24498' },
          { name: 'Timber Trace Elementary School', url: 'https://www.palmbeachschools.org/fs/pages/30311' },
        ],
      },
      {
        category: 'Public Middle & High',
        schools: [
          { name: 'Watson B. Duncan Middle School', url: 'https://www.palmbeachschools.org/fs/pages/36534' },
          { name: 'Palm Beach Gardens Community High School', url: 'https://www.palmbeachschools.org/fs/pages/42215' },
          { name: 'William T. Dwyer High School', url: 'https://www.palmbeachschools.org/fs/pages/43942' },
          { name: 'Suncoast High School — Riviera Beach, STEM & IB programs', url: 'https://www.palmbeachschools.org/fs/pages/43314' },
          { name: 'Bak Middle School of the Arts (lottery-based)', url: 'https://www.palmbeachschools.org/fs/pages/15613' },
        ],
      },
      {
        category: 'Private Schools',
        schools: [
          { name: 'The Benjamin School', url: 'https://www.thebenjaminschool.org' },
          { name: 'St. Mark\'s Episcopal School (PK–8)', url: 'https://www.stmarksfl.net' },
          { name: 'Trinity Christian School', url: 'https://www.trinitypbg.org' },
        ],
      },
    ],
    hospitals: [
      { name: 'Palm Beach Gardens Medical Center', url: 'https://www.pbgmc.com', note: 'Full-service hospital — located within the city' },
      { name: 'Jupiter Medical Center', url: 'https://www.jupitermed.com', note: 'Top-rated — 10 minutes north' },
    ],
    outdoorActivities: [
      'Burns Road Community Center — Olympic pool, splash pad, tennis, pickleball, basketball, fitness classes',
      'John D. MacArthur State Park — snorkeling, kayaking, nature trails',
      'Peanut Island Park — boat-access camping and snorkeling',
      'Sandhill Crane Golf Club — only public course within Palm Beach Gardens',
      'Abacoa Golf Club (Jupiter) — championship layout, no parallel fairways',
      'Palm Beach Par 3 — oceanfront holes, one of Florida\'s best views',
      'North Palm Beach Country Club — scenic, well-designed Nicklaus course',
      'Juno & Jupiter beaches — 15–20 minutes',
    ],
    commuteTimes: [
      { destination: 'Juno Beach', time: '15–18 min' },
      { destination: 'Jupiter', time: '10–12 min' },
      { destination: 'West Palm Beach', time: '20 min' },
      { destination: 'DJT Airport', time: '20 min' },
      { destination: 'Brightline Station (WPB)', time: '18 min' },
      { destination: 'Miami', time: '1 hr 15 min' },
    ],
    linkedNeighborhoods: ['pga-national', 'ballen-isles', 'frenchmans-creek', 'eastpointe', 'avenir', 'mirasol', 'alton', 'east-palm-bay', 'panther-national', 'old-palm'],
    priceRanges: [
      { type: 'Condos & Townhomes', range: '$450K – $750K', minPrice: 450000, maxPrice: 750000, propertyTypes: ['condo', 'townhouse'] },
      { type: 'Non-Gated Single-Family', range: '$650K – $1.2M', minPrice: 650000, maxPrice: 1200000, propertyTypes: ['house'] },
      { type: 'Gated Communities', range: '$850K – $2.5M+', minPrice: 850000, propertyTypes: ['house'] },
      { type: 'New Construction (Avenir)', range: '$700K – $3M+', minPrice: 700000, propertyTypes: ['house'] },
      { type: 'Luxury Country Club Estates', range: '$2M – $10M+', minPrice: 2000000, amenities: ['sa_rapb_membership_required'], propertyTypes: ['house'] },
      { type: '55+ Communities', range: '$400K – $750K', minPrice: 400000, maxPrice: 750000, amenities: ['sa_is_senior_community'] },
    ],
    highlights: [
      'Home to Mirasol, BallenIsles, Old Palm, Frenchman\'s Creek, and PGA National — some of Florida\'s top private clubs',
      'Avenir is one of South Florida\'s largest active new construction corridors — still pre-buildout',
      'Burns Road Community Center gives residents Olympic pool, pickleball, tennis, and fitness at reduced rates',
      'Suncoast High School offers STEM and IB programs',
      'PGA Boulevard corridor offers premier dining from casual to fine — Capital Grille to local favorites',
      'Minutes from Juno and Jupiter beaches — coastal access without barrier island pricing',
      '20 minutes to President Donald J. Trump International Airport and the Brightline station',
    ],
    quickFacts: [
      { label: 'Market focus', value: 'Golf estates, gated communities, new construction, country club living' },
      { label: 'Key advantage', value: 'PGA Boulevard corridor, golf, and beaches nearby' },
      { label: 'Best for', value: 'Golf and tennis club communities, gated master-planned neighborhoods, Gardens Mall and DJT airport access, wide price range' },
      { label: 'Standout feature', value: 'Burns Road Community Center — Olympic pool, pickleball, fitness at resident rates' },
    ],
    keyLinks: [
      { label: 'Burns Road Aquatic Complex', url: 'https://www.pbgfl.gov/600/Aquatics', category: 'Recreation' },
      { label: 'Burns Road Main Pool & Splash Zone', url: 'https://www.pbgfl.gov/886/Main-Pool-Splash-Zone', category: 'Recreation' },
      { label: 'Gardens Green Market', url: 'https://www.pbgfl.gov/711/Green-Market', category: 'Recreation' },
      { label: 'Downtown at the Gardens', url: 'https://downtownatthegardens.com', category: 'Shopping & Dining' },
      { label: 'Legacy Place', url: 'https://www.legacyplacepbg.com', category: 'Shopping & Dining' },
      { label: 'Café Chardonnay', url: 'https://www.cafechardonnay.com', category: 'Dining' },
      { label: 'The Cooper', url: 'https://www.thecooperpbg.com', category: 'Dining' },
      { label: 'Rocco\'s Tacos — PBG', url: 'https://www.roccostacos.com', category: 'Dining' },
      { label: 'Capital Grille — Palm Beach Gardens', url: 'https://www.thecapitalgrille.com', category: 'Dining' },
      { label: 'John D. MacArthur State Park', url: 'https://www.floridastateparks.org/parks-and-trails/john-d-macarthur-beach-state-park', category: 'Parks & Nature' },
      { label: 'PGA National Resort', url: 'https://www.pgaresort.com', category: 'Golf & Recreation' },
      { label: 'Sandhill Crane Golf Club', url: 'https://www.sandhillcranegolf.com', category: 'Golf & Recreation' },
      { label: 'City of Palm Beach Gardens', url: 'https://www.pbgfl.gov', category: 'City Resources' },
    ],
    popularNeighborhoods: ['Alton', 'Avenir', 'Artistry', 'Evergrene', 'Mirabella', 'San Michele', 'Bent Tree', 'PGA National'],
    photos: [
      '/images/palm-beach-gardens/pbg-001.jpg',
      '/images/palm-beach-gardens/pbg-002.jpg',
      '/images/palm-beach-gardens/pbg-003.jpg',
      '/images/palm-beach-gardens/pbg-004.jpg',
      '/images/palm-beach-gardens/pbg-005.jpg',
      '/images/palm-beach-gardens/pbg-006.jpg',
    ],
    savedSearches: [
      { label: 'Condos & Townhomes', sublabel: 'All price ranges', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Palm%20Beach%20Gardens&s[locations][0][state]=FL&s[propertyTypes][0]=condo&s[propertyTypes][1]=townhouse&s[minPrice]=400000' },
      { label: 'Waterfront Condos', sublabel: 'Lake & Intracoastal views', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Palm%20Beach%20Gardens&s[locations][0][state]=FL&s[propertyTypes][0]=condo&s[amenities][0]=sa_has_waterfront&s[minPrice]=400000' },
      { label: 'Country Club & Membership', sublabel: 'Golf & private club communities', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Palm%20Beach%20Gardens&s[locations][0][state]=FL&s[amenities][0]=sa_rapb_membership_required&s[minPrice]=400000' },
      { label: 'Waterfront Homes', sublabel: 'Single-family on the water', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Palm%20Beach%20Gardens&s[locations][0][state]=FL&s[propertyTypes][0]=house&s[amenities][0]=sa_has_waterfront&s[minPrice]=400000' },
      { label: 'New Construction', sublabel: 'Builder-new homes', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Palm%20Beach%20Gardens&s[locations][0][state]=FL&s[amenities][0]=sa_new_construction&s[minPrice]=400000' },
      { label: 'Price Reductions', sublabel: 'Recently reduced listings', url: 'https://search.doyouneedahome.com/search?s[orderBy]=priceReductionDate%2Cdesc&s[page]=1&s[locations][0][city]=Palm%20Beach%20Gardens&s[locations][0][state]=FL&s[minPrice]=400000' },
    ],
    lat: 26.8233, lng: -80.1246,
  },
  {
    slug: 'jupiter',
    name: 'Jupiter',
    type: 'City',
    region: 'Northern Palm Beach County',
    description: 'A coastal town with oceanfront living, top private clubs, and a laid-back Florida lifestyle that attracts buyers from around the world.',
    overview:
      'Welcome to Jupiter — where sunrise paddleboarding, wide beaches, and a small-town feel meet South Florida living. Located at the northern tip of Palm Beach County, Jupiter offers an easygoing coastal lifestyle with quick access to I-95, President Donald J. Trump International Airport, the Brightline, and downtown West Palm Beach. Whether you\'re searching for a waterfront condo, gated golf community, new construction home, or a lock-and-leave townhome — Jupiter delivers a lifestyle that feels like vacation every day.\n\nJupiter is relaxed, outdoorsy, and community-focused — but with just the right amount of luxury. You\'ll see golf carts at dinner, paddleboards on Jeeps, kids biking to school, and neighbors who actually wave back. Housing runs from oceanfront condos to waterfront estates, gated golf communities, and acreage in Jupiter Farms. It\'s one of the most sought-after markets in all of Palm Beach County — and our team has the local knowledge to get you in. Jupiter\'s Town Council is scheduled to hold a first reading on October 29, 2026 for the Suni-Sands (Sperry Property) redevelopment at 961-997 N. A1A — a proposed Planned Unit Development with residential condominiums and retail, plus special-exception hotel, restaurant and marina uses along the Jupiter Inlet.',
    lifestyle: 'Jupiter is one of those rare places where the lifestyle sells itself. The dog-friendly beach, the waterfront dining at Harbourside Place, the Saturday farmers markets, the golf cart nights in Abacoa — it\'s a community that draws people in and keeps them. The low building heights, beach access, and Loxahatchee River frontage are the features buyers cite most often, and a meaningful share of seasonal owners eventually convert to full-time residency. If you\'re looking for a place that feels like vacation but still feels like home, Jupiter is hard to beat.',
    localLoves: [
      'Dog-friendly Jupiter Beach and sunrise paddleboarding on the Intracoastal',
      'Weekend farmers markets and live music at Harbourside Place',
      'Golf cart living in Abacoa and Jupiter Farms',
      'Community events, art festivals, and waterfront dining year-round',
      'Golf, tennis, fishing, and coastal recreation at every level',
      'Bioluminescent kayaking on the Loxahatchee River in summer',
      'Painted Buntings at feeders in winter season',
      'Sandbar parties on weekends',
    ],
    schoolOverview: 'Jupiter is served by Palm Beach County public schools, including Jupiter High School, Jupiter Middle School, and several elementary schools, plus charter and private options. School access is one of several factors buyers weigh in this market. Attendance boundaries and Florida Department of Education grades are updated annually.',
    schoolList: [
      {
        category: 'Public Schools',
        schools: [
          { name: 'Jupiter Elementary School', url: 'https://www.palmbeachschools.org/fs/pages/21847' },
          { name: 'Limestone Creek Elementary', url: 'https://www.palmbeachschools.org/fs/pages/23266' },
          { name: 'Jerry Thomas Elementary', url: 'https://www.palmbeachschools.org/fs/pages/20614' },
          { name: 'Independence Middle School', url: 'https://www.palmbeachschools.org/fs/pages/34022' },
          { name: 'Jupiter Middle School', url: 'https://www.palmbeachschools.org/fs/pages/34336' },
          { name: 'Jupiter High School — Jupiter, medical & engineering academies', url: 'https://www.palmbeachschools.org/fs/pages/41587' },
        ],
      },
      {
        category: 'Private & Charter',
        schools: [
          { name: 'The Benjamin School', url: 'https://www.thebenjaminschool.org' },
          { name: 'Jupiter Christian School', url: 'https://www.jupiterchristian.org' },
          { name: 'All Saints Catholic School', url: 'https://allsaintsjupiter.org' },
          { name: 'Franklin Academy', url: 'https://www.franklinacademy.net' },
        ],
      },
    ],
    hospitals: [
      { name: 'Jupiter Medical Center', url: 'https://www.jupitermed.com', note: 'Top-rated — ranked in top 10% nationally for quality & patient satisfaction' },
      { name: 'Palm Beach Gardens Medical Center', url: 'https://www.pbgmc.com', note: '15 minutes south via I-95' },
    ],
    commuteTimes: [
      { destination: 'West Palm Beach', time: '25 min' },
      { destination: 'DJT Airport', time: '30 min' },
      { destination: 'Brightline Station', time: '22 min' },
      { destination: 'Miami', time: '1 hr 20 min' },
      { destination: 'Orlando', time: '2 hr 15 min' },
    ],
    outdoorActivities: [
      'Jupiter Beach (dog-friendly)',
      'Carlin Park & DuBois Park',
      'John D. MacArthur State Park',
      'Jonathan Dickinson State Park',
      'Blowing Rocks Preserve',
      'Kayaking the Loxahatchee River',
      'Juno Beach Pier & Loggerhead MarineLife Center',
      'Abacoa Golf Club · Golf Club of Jupiter · Jupiter Dunes',
    ],
    dining: [
      'Guanabanas — tropical waterfront',
      'U-Tiki Beach — lighthouse views',
      'Square Grouper — waterfront bar & grill',
      'Little Moir\'s Food Shack — Jupiter institution',
      'Jetty\'s at the inlet',
      'Blue Pointe Bar & Grill — tiki vibes & poolside',
      'Harbourside Place — dining, live music & waterfront shops',
    ],
    hiddenGems: [
      'Sandbar parties on weekends off the inlet',
      'Paddle at sunrise from Coral Cove Park',
      'Painted Buntings at local feeders in winter',
      'Golf cart nights in Abacoa town center',
      'Bioluminescent kayaking on the Loxahatchee in summer',
    ],
    quickFacts: [
      { label: 'Market focus', value: 'Waterfront estates, gated golf communities, master-planned single-family neighborhoods, new construction' },
      { label: 'Key advantage', value: 'Coastal lifestyle, private clubs, beaches, and a range of housing types' },
      { label: 'Hospitals nearby', value: 'Jupiter Medical Center (top-rated), Palm Beach Gardens Medical Center' },
      { label: 'Shopping & dining', value: 'Harbourside Place, Riverwalk, Downtown at The Gardens, Legacy Place, Gardens Mall' },
    ],
    linkedNeighborhoods: ['abacoa', 'jupiter-inlet-colony', 'jupiter-country-club', 'admirals-cove', 'loxahatchee-club', 'jonathans-landing', 'jupiter-yacht-club', 'trump-national-jupiter', 'bears-club', 'sonoma-isles', 'jupiter-island', 'river-road', 'mallory-creek', 'newhaven', 'antigua', 'windsor-park', 'valencia', 'martinique', 'canterbury-place', 'osceola-woods', 'dakota', 'tuscany', 'charleston-court'],
    priceRanges: [
      { type: 'Condos & Townhomes', range: '$450K – $900K', minPrice: 450000, maxPrice: 900000, propertyTypes: ['condo', 'townhouse'] },
      { type: 'Gated Communities', range: '$700K – $1.5M', minPrice: 700000, maxPrice: 1500000, propertyTypes: ['house'] },
      { type: '55+ Communities', range: '$400K – $700K', minPrice: 400000, maxPrice: 700000, amenities: ['sa_is_senior_community'] },
      { type: 'Golf & Country Club Homes', range: '$2M – $5M+', minPrice: 2000000, amenities: ['sa_rapb_membership_required'], propertyTypes: ['house'] },
      { type: 'Waterfront Estates', range: '$3M – $20M+', minPrice: 3000000, propertyTypes: ['house'], amenities: ['sa_has_waterfront'] },
    ],
    hasMembershipCommunities: true,
    highlights: [
      'Served by Palm Beach County schools — verify current assignment and boundaries for a specific address with the district',
      'Home to Admirals Cove, The Bear\'s Club, The Loxahatchee Club, and Jonathan\'s Landing — among Florida\'s most exclusive private clubs',
      'Harbourside Place and Riverwalk offer waterfront dining, shopping, and live music year-round',
      'Jupiter Beach and Carlin Park are dog-friendly and draw year-round outdoor lifestyle buyers',
      'Abacoa offers walkable town-center living — shops, restaurants, and Roger Dean Stadium steps away',
      'New construction between $700K–$1.5M is strong, with resort amenities and HOA perks common',
      '30 minutes to President Donald J. Trump International Airport, 25 minutes to downtown West Palm Beach',
      'Jupiter Medical Center is one of the top-rated hospitals in Palm Beach County',
      'Jupiter Fire Rescue, the town\'s new independent fire department, officially began serving the community on October 1, 2026',
    ],
    popularNeighborhoods: ['Rialto', 'Abacoa', 'Egret Landing', 'Jonathan\'s Landing', 'Admirals Cove', 'Jupiter Country Club', 'Sonoma Isles', 'Jupiter Inlet Colony', 'Jupiter Farms'],
    keyLinks: [
      { label: 'Guanabanas — Waterfront Restaurant & Bar', url: 'https://www.guanabanas.com', category: 'Dining' },
      { label: 'Square Grouper — World Famous Waterfront Tiki Bar', url: 'https://www.squaregrouper.net', category: 'Dining' },
      { label: 'Little Moir\'s Food Shack', url: 'https://www.littlemoirsfoodshack.com', category: 'Dining' },
      { label: 'Harbourside Place — Waterfront Dining, Shopping & Events', url: 'https://www.harboursideplace.com', category: 'Dining' },
      { label: 'Jonathan Dickinson State Park', url: 'https://www.floridastateparks.org/parks-and-trails/jonathan-dickinson-state-park', category: 'Parks & Nature' },
      { label: 'Loggerhead MarineLife Center — Sea Turtle Hospital', url: 'https://marinelife.org', category: 'Parks & Nature' },
      { label: 'Blowing Rocks Preserve', url: 'https://www.nature.org/en-us/get-involved/how-to-help/places-we-protect/blowing-rocks-preserve/', category: 'Parks & Nature' },
      { label: 'Abacoa Golf Club — Public Course', url: 'https://www.abacoagolfclub.com', category: 'Golf & Recreation' },
      { label: 'Jupiter Medical Center', url: 'https://www.jupitermed.com', category: 'Healthcare' },
      { label: 'Town of Jupiter — Official Site', url: 'https://www.jupiter.fl.us', category: 'City Resources' },
      { label: 'Jupiter Beach Park', url: 'https://discover.pbcgov.org/parks/pages/JupiterBeach.aspx', category: 'Parks & Nature' },
    ],
    photos: [
      '/images/jupiter/jupiter-003.jpg',
      '/images/jupiter/jupiter-005.jpg',
      '/images/jupiter/jupiter-008.jpg',
      '/images/jupiter/jupiter-009.jpg',
      '/images/jupiter/jupiter-010.jpg',
      '/images/jupiter/jupiter-021.jpg',
    ],
    savedSearches: [
      { label: 'Condos & Townhomes', sublabel: 'All price ranges', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Jupiter&s[locations][0][state]=FL&s[propertyTypes][0]=condo&s[propertyTypes][1]=townhouse&s[minPrice]=400000' },
      { label: 'Waterfront Condos', sublabel: 'Intracoastal & inlet views', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Jupiter&s[locations][0][state]=FL&s[propertyTypes][0]=condo&s[amenities][0]=sa_has_waterfront&s[minPrice]=400000' },
      { label: 'Single-Family Homes', sublabel: '$800K and up', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Jupiter&s[locations][0][state]=FL&s[propertyTypes][0]=house&s[minPrice]=800000' },
      { label: 'Waterfront Homes', sublabel: 'Intracoastal & canal-front', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Jupiter&s[locations][0][state]=FL&s[propertyTypes][0]=house&s[amenities][0]=sa_has_waterfront&s[minPrice]=400000' },
      { label: 'Country Club & Membership', sublabel: 'Golf & private club communities', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Jupiter&s[locations][0][state]=FL&s[amenities][0]=sa_rapb_membership_required&s[minPrice]=400000' },
      { label: 'Price Reductions', sublabel: 'Recently reduced listings', url: 'https://search.doyouneedahome.com/search?s[orderBy]=priceReductionDate%2Cdesc&s[page]=1&s[locations][0][city]=Jupiter&s[locations][0][state]=FL&s[minPrice]=400000' },
    ],
    lat: 26.9342, lng: -80.0942,
  },
  {
    slug: 'wellington',
    name: 'Wellington',
    type: 'City',
    region: 'Western Palm Beach County',
    description: 'A master-planned community known for its equestrian show grounds, gated and non-gated neighborhoods, and a wide range of housing.',
    overview:
      'Wellington is one of the most distinctive communities in all of South Florida — a master-planned village in western Palm Beach County internationally recognized as the equestrian capital of the world. From January through April, the Winter Equestrian Festival and the Global Dressage Festival transform Wellington into a global gathering point for riders, owners, and enthusiasts from more than 50 countries. On Sundays during polo season, the International Polo Club Palm Beach draws thousands to watch world-class matches with Veuve Clicquot in hand.\n\nBut Wellington is far more than a seasonal destination. It\'s a real, fully lived-in community — with extensive parks, a shopping corridor along State Road 7, strong year-round demand, and an extraordinary range of homes from attainable single-family neighborhoods to gated luxury estates and equestrian compounds. Outside capital is taking notice: in August 2026, Related Ross — downtown West Palm Beach\'s dominant developer — closed on Wellington\'s Village Landing (K-Park) site for $28.3 million, with plans for a mixed-use district including a hotel and retail. The village offers lot size, amenities, and green space without barrier-island prices. School assignment is address-specific and boundaries change — verify current assignment with the district.',
    lifestyle: 'Wellington is built around the winter equestrian circuit, which connects it to sister show venues in Europe and South America and produces seasonal rental demand unlike anywhere else in the country. Beyond the show grounds, the village offers larger lots, barn and paddock acreage, and gated master-planned neighborhoods. The social calendar runs hot from January through April and never fully stops. Polo Sundays at the International Polo Club, horses on every back road, golf carts at dinner, school athletics drawing the whole community out — Wellington has the kind of neighborhood culture that\'s rare in South Florida.',
    localLoves: [
      'Sunday polo at the International Polo Club Palm Beach — lawn access free, box seats sell fast',
      'Winter Equestrian Festival at Palm Beach International Equestrian Center — world\'s largest hunter/jumper show',
      'Global Dressage Festival — international dressage competition from January through April',
      'Mall at Wellington Green — anchor shopping for western Palm Beach County',
      'Wellington Environmental Preserve — 365-acre natural area with walking and biking trails',
      'Lake Wellington Waterfront Park — kayaking, fishing, playgrounds, and outdoor events',
      'Wellington Aquatics Complex — Olympic-style pool, swim lessons, community water programs',
      'Lion Country Safari — 20 minutes away, the only drive-through safari in Florida',
    ],
    subNeighborhoods: [
      { name: 'Equestrian Club Estates', description: 'The premier gated equestrian community — custom estate homes with private paddocks, direct access to the show circuit, and a lifestyle built entirely around the horse world.' },
      { name: 'Grand Prix Village', description: 'The top of the equestrian market — farms built for the sport beside the show grounds, with barns, arenas and direct trail access. These trade as much like commercial sporting property as residential real estate, and buyers are frequently international.' },
      { name: 'Saddle Trail Park', description: 'Closer-in and established, prized for the ability to hack to the show grounds rather than trailer. Older housing stock on larger lots, much of it rebuilt or heavily renovated.' },
      { name: 'Palm Beach Point', description: 'Sprawling equestrian and polo estates on generous acreage — home to some of the most significant equestrian compounds in South Florida.' },
      { name: 'Paddock Park I & II', description: 'Established equestrian acreage neighborhoods with barns, paddocks, and direct hack access — the workingman\'s equestrian community, practical and well-loved.' },
      { name: 'Olympia', description: 'One of Wellington\'s largest gated communities — resort-style amenities, a clubhouse, pools, and tennis in a well-established neighborhood with consistent demand.' },
      { name: 'Grand Isles', description: 'Gated lakefront community with custom homes on large lots — boat docks on Lake Wellington, waterfront views, and a quiet, established feel.' },
      { name: 'Versailles', description: 'A grand gated neighborhood known for its European-inspired architecture, mature landscaping, and larger estate-style lots in western Wellington.' },
      { name: 'Palm Beach Polo Golf & Country Club', description: 'The big established Wellington club name — private and gated, with golf and the equestrian lifestyle side by side, an 18-hole Pete Dye / P.B. Dye Cypress course, and housing that runs from condominiums and patio homes up to substantial estates.' },
      { name: 'The Wanderers Club', description: 'A private 18-hole golf club in the village with racquets, pool, dining and fitness, and a strong equestrian connection.' },
      { name: 'Binks Forest', description: 'A quiet, established golf community built around the Binks Forest Golf Course — single-family homes with course and preserve views at strong value price points. Wellington National Golf Club, a private club, is also here.' },
      { name: 'Greenview Shores', description: 'One of Wellington\'s original neighborhoods — established homes on larger lots with a canal and lake frontage option, strong community character, and excellent value.' },
    ],
    dining: [
      'Bravura Italian Restaurant — Wellington\'s go-to upscale Italian, consistently strong',
      'The Battered Fish — local pub favorite with seafood, fish and chips, and a loyal neighborhood crowd',
      'Tutto Fresco Trattoria — casual Italian with a warm neighborhood feel',
      'Pepperoni\'s Pizza — local institution, Wellington families have been ordering here for decades',
      'Ippudo — ramen chain that draws from across the county to Wellington Green',
      'Bahama Breeze — island-themed casual dining near Wellington Green',
      'Duffy\'s Sports Grill — neighborhood favorite for game nights and casual dining',
      'CASK Social Kitchen — elevated gastropub vibe, strong craft beer and cocktail list',
      '20 minutes to Palm Beach Gardens corridor — Capital Grille, Café Chardonnay, The Cooper, La Masseria',
    ],
    outdoorActivities: [
      'Wellington Environmental Preserve — 365 acres of natural Florida with walking trails, birding, and kayak launch',
      'Lake Wellington Waterfront Park — fishing pier, kayak and paddleboard launch, playgrounds, open lawn',
      'Wellington Aquatics Complex — Olympic-style pool, lessons, lap swim, water aerobics',
      'Equestrian trails — hack access throughout equestrian districts, PBIEC warm-up rings',
      'International Polo Club Palm Beach — open practice and match viewing throughout polo season',
      'Lion Country Safari — drive-through safari 20 minutes west on Southern Blvd',
      'Binks Forest Golf Club — semi-private course with affordable rates and preserve views',
      'Private club golf — Palm Beach Polo Golf & Country Club, The Wanderers Club and Wellington National, with Wycliffe Golf & Country Club just off the village\'s southern edge',
      'Scott\'s Place — fully accessible playground and splash pad, a community landmark',
    ],
    schoolOverview: 'Wellington is served by Palm Beach County public schools, with several campuses that have earned A grades under the Florida Department of Education\'s annual school grading system. The area also has established athletics and extracurricular programs and private school options nearby. Grades and attendance boundaries are updated annually.',
    schoolList: [
      {
        category: 'Public Elementary',
        schools: [
          { name: 'Binks Forest Elementary School', url: 'https://www.palmbeachschools.org/bfe' },
          { name: 'Elbridge Gale Elementary School', url: 'https://www.palmbeachschools.org/ege' },
          { name: 'Wellington Elementary School', url: 'https://www.palmbeachschools.org/wel' },
          { name: 'New Horizons Elementary School', url: 'https://www.palmbeachschools.org/nhe' },
        ],
      },
      {
        category: 'Public Middle & High',
        schools: [
          { name: 'Polo Park Middle School', url: 'https://www.palmbeachschools.org/ppm' },
          { name: 'Wellington Landings Middle School', url: 'https://www.palmbeachschools.org/wlm' },
          { name: 'Wellington Community High School — Wellington, IB program', url: 'https://www.palmbeachschools.org/whs' },
          { name: 'Palm Beach Central High School — Wellington, academy programs', url: 'https://www.palmbeachschools.org/pbc' },
        ],
      },
      {
        category: 'Private Schools',
        schools: [
          { name: 'Trinity Christian School — PK–12', url: 'https://www.trinitychristianwellington.org' },
          { name: 'Palm Beach Day Academy (West Palm Beach)', url: 'https://www.pbda.org' },
          { name: 'The Benjamin School (Palm Beach Gardens)', url: 'https://www.thebenjaminschool.org' },
        ],
      },
    ],
    hospitals: [
      { name: 'Wellington Regional Medical Center', url: 'https://www.wellingtonregional.com', note: 'Full-service hospital — located within Wellington on Forest Hill Blvd' },
      { name: 'Good Samaritan Medical Center', url: 'https://www.goodsamaritanmc.com', note: 'Level II trauma center — West Palm Beach, 20 minutes east' },
      { name: 'Palm Beach Gardens Medical Center', url: 'https://www.pbgmc.com', note: 'Full-service — 30 minutes north via Florida Turnpike' },
    ],
    commuteTimes: [
      { destination: 'West Palm Beach', time: '20 min' },
      { destination: 'DJT Airport', time: '25 min' },
      { destination: 'Florida Turnpike', time: '10 min' },
      { destination: 'Palm Beach Gardens', time: '30 min' },
      { destination: 'Boca Raton', time: '40 min' },
      { destination: 'Fort Lauderdale', time: '55 min' },
      { destination: 'Miami', time: '1 hr 30 min' },
    ],
    linkedNeighborhoods: ['wellington-estates', 'lake-club'],
    priceRanges: [
      { type: 'Single-Family Homes', range: '$450K – $900K', minPrice: 450000, maxPrice: 900000, propertyTypes: ['house'] },
      { type: 'Gated Community Homes', range: '$800K – $2.5M', minPrice: 800000, propertyTypes: ['house'] },
      { type: 'Golf Community Homes (Binks Forest, Wellington National)', range: '$900K – $3M', minPrice: 900000, propertyTypes: ['house'] },
      { type: 'Equestrian Estates & Compounds', range: '$1.5M – $10M+', minPrice: 1500000, propertyTypes: ['house'] },
      { type: 'Polo & Equestrian Acreage (Paddock Park, Palm Beach Point)', range: '$1M – $8M+', minPrice: 1000000 },
    ],
    highlights: [
      'Equestrian capital of the world — PBIEC hosts the Winter Equestrian Festival, the largest hunter/jumper show on the planet',
      'International Polo Club Palm Beach draws 200,000+ visitors per season — Sunday polo is a Wellington institution',
      'More than 100 miles of public and private bridle trails run throughout the village — open to walkers and, in most sections, cyclists, not just riders',
      'Four established private clubs — Palm Beach Polo, The Wanderers Club, Wellington National and Binks Forest — with Wycliffe just off the southern edge; The Wellington, a 400-acre private club community with a David McLay Kidd course, is scheduled to open in 2028',
      'Wellington Community High School and Palm Beach Central High School offer IB and academy programs — verify current assignment by address with the district',
      'Wellington Regional Medical Center is a full-service hospital located directly in the community',
      'Seasonal rental demand from the equestrian circuit is among the strongest in all of South Florida — investors take note',
      'More land and more home for the money than any coastal market in the county — a value play with lifestyle upside',
      'Lion Country Safari, Wellington Environmental Preserve, and Lake Wellington Waterfront Park are all nearby outdoor options',
    ],
    keyLinks: [
      { label: 'International Polo Club Palm Beach', url: 'https://www.internationalpoloclub.com', category: 'Equestrian & Polo' },
      { label: 'Palm Beach International Equestrian Center', url: 'https://www.pbiec.com', category: 'Equestrian & Polo' },
      { label: 'Global Dressage Festival', url: 'https://www.globaldressagefestival.com', category: 'Equestrian & Polo' },
      { label: 'Wellington Environmental Preserve', url: 'https://discover.pbcgov.org/parks/pages/WellingtonEnvironmental.aspx', category: 'Parks & Recreation' },
      { label: 'Lake Wellington Waterfront Park', url: 'https://www.wellingtonfl.gov/390/Lake-Wellington-Waterfront-Park', category: 'Parks & Recreation' },
      { label: 'Wellington Aquatics Complex', url: 'https://www.wellingtonfl.gov/537/Aquatics', category: 'Parks & Recreation' },
      { label: 'Lion Country Safari', url: 'https://www.lioncountrysafari.com', category: 'Parks & Recreation' },
      { label: 'Binks Forest Golf Club', url: 'https://www.binksgolf.com', category: 'Golf & Recreation' },
      { label: 'Mall at Wellington Green', url: 'https://www.wellingtongreen.com', category: 'Shopping & Dining' },
      { label: 'Bravura Italian Restaurant', url: 'https://www.bravurawellington.com', category: 'Dining' },
      { label: 'Wellington Regional Medical Center', url: 'https://www.wellingtonregional.com', category: 'Healthcare' },
      { label: 'Village of Wellington — Official Site', url: 'https://www.wellingtonfl.gov', category: 'City Resources' },
      { label: 'Wellington Community High School', url: 'https://www.palmbeachschools.org/whs', category: 'Education' },
    ],
    quickFacts: [
      { label: 'Market focus', value: 'Equestrian estates, polo acreage, golf communities, gated single-family neighborhoods' },
      { label: 'Key advantage', value: 'Equestrian capital of the world — unmatched seasonal demand and lifestyle infrastructure' },
      { label: 'Best for', value: 'Equestrian show grounds and facilities, barns and paddock acreage, gated master-planned neighborhoods, extensive parks and preserve land' },
      { label: 'Standout feature', value: 'PBIEC Winter Equestrian Festival + IPC polo — 4 months of world-class events in your backyard' },
      { label: 'Equestrian Preserve', value: 'Roughly 9,000 acres of protected low-density land with 100+ miles of public and private bridle trails woven through it' },
    ],
    hasMembershipCommunities: true,
    popularNeighborhoods: ['Equestrian Club Estates', 'Palm Beach Point', 'Palm Beach Polo', 'Olympia', 'Grand Isles', 'Versailles', 'Paddock Park', 'Binks Forest'],
    photos: [
      '/images/wellington/wellington-001.jpeg',
      '/images/wellington/wellington-002.jpeg',
      '/images/wellington/wellington-003.jpeg',
      '/images/wellington/wellington-004.jpeg',
      '/images/wellington/wellington-005.jpeg',
      '/images/wellington/wellington-006.jpeg',
    ],
    savedSearches: [
      { label: 'Single-Family Homes', sublabel: 'All price ranges', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Wellington&s[locations][0][state]=FL&s[propertyTypes][0]=house&s[minPrice]=400000' },
      { label: 'Townhomes & Villas', sublabel: 'Low-maintenance living', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Wellington&s[locations][0][state]=FL&s[propertyTypes][0]=townhouse&s[minPrice]=400000' },
      { label: 'Country Club & Equestrian', sublabel: 'Membership communities', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Wellington&s[locations][0][state]=FL&s[amenities][0]=sa_rapb_membership_required&s[minPrice]=400000' },
      { label: 'New Construction', sublabel: 'Builder-new homes', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Wellington&s[locations][0][state]=FL&s[amenities][0]=sa_new_construction&s[minPrice]=400000' },
      { label: 'Gated Communities', sublabel: 'Private & guard-gated', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Wellington&s[locations][0][state]=FL&s[amenities][0]=sa_gated_community&s[minPrice]=400000' },
      { label: 'Price Reductions', sublabel: 'Recently reduced listings', url: 'https://search.doyouneedahome.com/search?s[orderBy]=priceReductionDate%2Cdesc&s[page]=1&s[locations][0][city]=Wellington&s[locations][0][state]=FL&s[minPrice]=400000' },
    ],
    lat: 26.6595, lng: -80.2686,
  },
  {
    slug: 'boca-raton',
    name: 'Boca Raton',
    type: 'City',
    region: 'Southern Palm Beach County',
    description: 'A coastal city with beach parks, a downtown centred on Mizner Park, Florida Atlantic University, and housing ranging from condominiums to private club communities.',
    overview:
      'Boca Raton covers a wide range of housing: oceanfront and downtown condominiums, canal-front homes in private club communities such as Royal Palm Yacht & Country Club, residential club communities including Boca West and Broken Sound, and inland single-family neighbourhoods. Purchase prices and recurring costs vary widely across those types, so compare specific properties with their dues, club obligations, and assessments included rather than by area label.\n\nOne thing to establish early: \'East Boca\' and \'West Boca\' are informal terms, not municipal districts. City boundaries are irregular and a Boca Raton mailing address may sit in unincorporated Palm Beach County, which differs for taxes, services, and permitting — so confirm the jurisdiction for the exact address.\n\nMizner Park anchors downtown with dining, shops, the Boca Raton Museum of Art, and an amphitheatre. Spanish River, Red Reef, and South Beach are City beach parks; parking, permits, hours, and conditions change, so check the City before visiting. Florida Atlantic University and Lynn University both sit in the city, and Boca Raton Regional Hospital, part of Baptist Health, provides 24-hour emergency services.',
    lifestyle: 'Boca Raton has a high concentration of private clubs alongside oceanfront and Intracoastal condominiums, gated golf communities, and inland single-family neighbourhoods. A lot of organised social life runs through the private clubs — Boca West, Broken Sound, Woodfield, Addison Reserve — and membership terms differ between them, so confirm what a specific property requires. The city also has public options that need no membership: Mizner Park, the Boca Raton Museum of Art, Sugar Sand Park, the City beach parks, and university programming at FAU and Lynn. Dining is concentrated along Federal Highway, Palmetto Park Road, and downtown.',
    localLoves: [
      'Mizner Park — open-air dining, boutiques, Saturday farmers market, amphitheater events year-round',
      'Red Reef Park & Gumbo Limbo Nature Center — snorkeling reef, sea turtle rehabilitation, beachfront trails',
      'South Beach Park & Boca Inlet — South Florida\'s most underrated beach with a protected snorkeling cove',
      'Bark Beach at Spanish River Park — off-leash dog beach between lifeguard towers 18 and 20, now open seven days a week with a paid pass',
      'Boca Raton Museum of Art — permanent collection, rotating exhibitions, and an art school',
      'The Boca Raton Resort & Club — iconic pink resort on the Intracoastal, a cultural landmark and bucket-list dinner',
      'Caldwell Theatre Company — professional live theater in a beautifully renovated venue',
      'Sugar Sand Park — 132 acres with tennis, splash ground, carriage house arts programs, trails',
      'Saturday Green Market at Mizner Park — local produce, flowers, artisan goods, year-round',
    ],
    subNeighborhoods: [
      { name: 'Royal Palm Yacht & Country Club', description: 'A private club community with canal-front and Intracoastal homes, golf, and a marina. The club states membership is by invitation. Dockage, canal depth, and bridge clearance vary by address.' },
      { name: 'Boca West', description: 'A residential private club community. The club states that membership requires owning a home in the community, and describes four golf courses, six restaurants, tennis and pickleball, and a spa and fitness centre. Home styles run from villas to estate homes.' },
      { name: 'Broken Sound', description: 'A private club community in northern Boca. The club describes two 18-hole championship courses, tennis and pickleball, spa and fitness, and several dining venues. Housing includes estate homes and condominiums.' },
      { name: 'Woodfield Country Club', description: 'A gated golf community with a private course and single-family homes. Confirm membership structure, whether it is required, dues, and HOA obligations from the current club and association documents.' },
      { name: 'Addison Reserve', description: 'A gated country club community with Mediterranean-inspired architecture, golf, and club facilities. Membership requirements and dues are set by the club — request them in writing.' },
      { name: 'Boca del Mar', description: 'An established community with canals, golf, and a mix of single-family homes, villas, and condominiums. Association obligations vary by sub-association, so check the specific one.' },
      { name: 'Long Lake Estates', description: 'A non-gated enclave of custom estate homes on large lakefront lots.' },
      { name: 'Bocaire Country Club', description: 'A small private golf community. Membership terms, including any cap on the roster, come from the club directly — confirm them in writing before an offer.' },
    ],
    dining: [
      'Kapow! Noodle Bar — one of Boca\'s most popular restaurants, always buzzing',
      'Oceans 234 — waterfront seafood with direct Intracoastal views at Deerfield Beach border',
      'Trattoria Romana — Boca institution for upscale Italian, consistently strong',
      'Racks Downtown Eatery — reliable local favorite on Palmetto Park for casual fine dining',
      'The Patio — wine bar and small plates on Mizner Park\'s outdoor corridor',
      'Boca Raton Resort & Club dining — Donna, Florie\'s, and The Yacht Club for special occasions',
      'Henry\'s Restaurant — neighborhood bistro with a devoted local following',
      'Rebel House — craft cocktails and elevated comfort food on Federal Highway',
      '15 minutes north to Delray Beach — Atlantic Avenue\'s full dining and nightlife corridor',
    ],
    outdoorActivities: [
      'Red Reef Park — beachfront snorkeling reef, Gumbo Limbo Nature Center, sea turtle programs',
      'South Beach Park — wide beach, picnic pavilions, kayak launch, snorkeling cove at the inlet',
      'Spanish River Park — 95-acre beachside park with tunnels under A1A, observation tower, trails',
      'Sugar Sand Park — 132 acres with trails, splash ground, tennis, disc golf, and arts programming',
      'Palmetto Park Road Trail — popular cycling and running route along the C-15 Canal',
      'Green Cay Wetlands (Boynton Beach) — 100-acre freshwater marsh with elevated boardwalk',
      'Boca Raton Golf Club — public course with strong community access',
      'Intracoastal kayaking and paddleboarding from multiple launch points throughout the city',
    ],
    schoolOverview: 'Boca Raton has one of the largest concentrations of private school options in South Florida, along with public magnet programs. The private school corridor includes Saint Andrew\'s School and Saint John Paul II Academy, and public options include Olympic Heights Community High School. Buyers should verify current ratings and enrollment requirements directly with each school.',
    schoolList: [
      {
        category: 'Public Schools',
        schools: [
          { name: 'Addison Mizner Elementary School', url: 'https://www.palmbeachschools.org/ame' },
          { name: 'Calusa Elementary School', url: 'https://www.palmbeachschools.org/cal' },
          { name: 'Omni Middle School', url: 'https://www.palmbeachschools.org/oms' },
          { name: 'Spanish River Community High School', url: 'https://www.palmbeachschools.org/srs' },
          { name: 'Olympic Heights Community High School', url: 'https://www.palmbeachschools.org/ohs' },
          { name: 'West Boca Raton Community High School', url: 'https://www.palmbeachschools.org/wbr' },
        ],
      },
      {
        category: 'Private Schools',
        schools: [
          { name: 'Saint Andrew\'s School — PK–12, Boca Raton', url: 'https://www.saintandrews.net' },
          { name: 'Saint John Paul II Academy', url: 'https://www.sjp2a.org' },
          { name: 'Grandview Preparatory School', url: 'https://www.grandviewprep.net' },
          { name: 'Donna Klein Jewish Academy', url: 'https://www.dkja.org' },
          { name: 'Boca Raton Christian School', url: 'https://www.bocachristian.com' },
        ],
      },
      {
        category: 'Higher Education',
        schools: [
          { name: 'Florida Atlantic University — main campus', url: 'https://www.fau.edu' },
          { name: 'Lynn University', url: 'https://www.lynn.edu' },
        ],
      },
    ],
    hospitals: [
      { name: 'Boca Raton Regional Hospital (Baptist Health)', url: 'https://www.brrh.com', note: 'Full-service hospital — centrally located in Boca Raton' },
      { name: 'West Boca Medical Center', url: 'https://www.westbocamedctr.com', note: 'Full-service — western Boca, convenient for golf community residents' },
      { name: 'Delray Medical Center', url: 'https://www.delraymedicalctr.com', note: 'Level II trauma center — 15 minutes north in Delray Beach' },
    ],
    commuteTimes: [
      { destination: 'Delray Beach', time: '15 min' },
      { destination: 'Fort Lauderdale', time: '30 min' },
      { destination: 'Fort Lauderdale Airport (FLL)', time: '35 min' },
      { destination: 'West Palm Beach', time: '40 min' },
      { destination: 'DJT Airport', time: '40 min' },
      { destination: 'Miami', time: '50 min' },
      { destination: 'Tri-Rail (Boca Station)', time: '5 min' },
    ],
    linkedNeighborhoods: ['broken-sound', 'boca-west', 'royal-palm-yacht-cc', 'woodfield-country-club', 'lotus'],
    photos: [
      '/public/Boca Raton/boca-mizner-park.jpg',
      '/public/Boca Raton/boca-oceanfront.jpg',
      '/public/Boca Raton/boca-mizner-plaza.jpg',
      '/public/Boca Raton/boca-luxury-pool.jpg',
    ],
    photoCredits: [
      'Photo by Alexander Donev / Unsplash',
      'Photo by Nigel Sarrag / Unsplash',
      'Photo by Valeriia Neganova / Unsplash',
      'Photo by Brian Zajac / Unsplash',
    ],
    priceRanges: [
      { type: 'Condos & Townhomes', range: '$400K – $900K', minPrice: 400000, maxPrice: 900000, propertyTypes: ['condo', 'townhouse'] },
      { type: 'Single-Family Homes', range: '$700K – $2.5M', minPrice: 700000, propertyTypes: ['house'] },
      { type: 'Private Club & Golf Estates', range: '$1.5M – $8M+', minPrice: 1500000, amenities: ['sa_rapb_membership_required'], propertyTypes: ['house'] },
      { type: 'Oceanfront & Intracoastal Condos', range: '$1M – $6M+', minPrice: 1000000, propertyTypes: ['condo'], amenities: ['sa_has_waterfront'] },
      { type: 'Royal Palm Yacht & CC Estates', range: '$3M – $20M+', minPrice: 3000000, propertyTypes: ['house'] },
    ],
    highlights: [
      'Royal Palm Yacht & Country Club is a private club community with a marina; the club states membership is by invitation, and dockage varies by address',
      'Boca West is a residential private club community — the club states membership requires owning a home there, and describes four golf courses, six restaurants, and a spa and fitness centre',
      'Mizner Park is an open-air mixed-use centre downtown with dining, shops, the Boca Raton Museum of Art, and an amphitheatre',
      'Boca Raton Regional Hospital, part of Baptist Health, provides 24-hour emergency services and a broad range of specialties',
      'The Tri-Rail station at 680 Yamato Road provides regional commuter-rail access; check the live schedule and last-mile connections',
      'Florida Atlantic University and Lynn University both sit in the city and run year-round academic and cultural programming',
      'Spanish River, Red Reef and South Beach are City beach parks — parking, permits, hours and conditions change, so check the City before you go',
      'School assignment is address-specific: verify current assignment for an exact address with the School District of Palm Beach County',
    ],
    keyLinks: [
      { label: 'Mizner Park', url: 'https://www.miznerpark.com', category: 'Shopping & Dining' },
      { label: 'Boca Raton Museum of Art', url: 'https://www.bocamuseum.org', category: 'Arts & Culture' },
      { label: 'Caldwell Theatre Company', url: 'https://www.caldwelltheatre.com', category: 'Arts & Culture' },
      { label: 'Gumbo Limbo Nature Center', url: 'https://www.gumbolimbo.org', category: 'Parks & Nature' },
      { label: 'Red Reef Park', url: 'https://discover.pbcgov.org/parks/pages/RedReef.aspx', category: 'Parks & Nature' },
      { label: 'Spanish River Park', url: 'https://discover.pbcgov.org/parks/pages/SpanishRiver.aspx', category: 'Parks & Nature' },
      { label: 'Sugar Sand Park', url: 'https://discover.pbcgov.org/parks/pages/SugarSand.aspx', category: 'Parks & Nature' },
      { label: 'Boca Raton Resort & Club', url: 'https://www.bocaresort.com', category: 'Dining & Lifestyle' },
      { label: 'Saint Andrew\'s School', url: 'https://www.saintandrews.net', category: 'Education' },
      { label: 'Florida Atlantic University', url: 'https://www.fau.edu', category: 'Education' },
      { label: 'Boca Raton Regional Hospital', url: 'https://www.brrh.com', category: 'Healthcare' },
      { label: 'City of Boca Raton', url: 'https://www.myboca.us', category: 'City Resources' },
      { label: 'Kapow! Noodle Bar', url: 'https://www.kapownoodlebar.com', category: 'Dining' },
    ],
    quickFacts: [
      { label: 'Market focus', value: 'Private club estates, oceanfront condos, luxury golf communities, waterfront homes' },
      { label: 'Key advantage', value: 'Boca\'s brand carries — consistent buyer demand, strong resale, and no shortage of prestige addresses' },
      { label: 'Best for', value: 'Country-club and golf communities, private school corridor, oceanfront and Intracoastal condos, I-95 and Tri-Rail access to Fort Lauderdale and Miami' },
      { label: 'Standout feature', value: 'Deepest concentration of private country clubs in Palm Beach County — Boca West, Broken Sound, RPYCC, Woodfield, Addison Reserve' },
    ],
    hasMembershipCommunities: true,
    popularNeighborhoods: ['Royal Palm Yacht & CC', 'Boca West', 'Broken Sound', 'Woodfield Country Club', 'Addison Reserve', 'Boca del Mar', 'Long Lake Estates'],
    savedSearches: [
      { label: 'Condos & Townhomes', sublabel: 'All price ranges', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Boca%20Raton&s[locations][0][state]=FL&s[propertyTypes][0]=condo&s[propertyTypes][1]=townhouse&s[minPrice]=400000' },
      { label: 'Oceanfront Condos', sublabel: 'Direct ocean views', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Boca%20Raton&s[locations][0][state]=FL&s[propertyTypes][0]=condo&s[amenities][0]=sa_has_waterfront_ocean&s[minPrice]=400000' },
      { label: 'Oceanfront Homes', sublabel: 'Single-family on the ocean', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Boca%20Raton&s[locations][0][state]=FL&s[propertyTypes][0]=house&s[amenities][0]=sa_has_waterfront_ocean&s[minPrice]=400000' },
      { label: 'Country Club & Membership', sublabel: 'Golf & private club communities', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Boca%20Raton&s[locations][0][state]=FL&s[amenities][0]=sa_rapb_membership_required&s[minPrice]=400000' },
      { label: 'New Construction', sublabel: 'Builder-new homes', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Boca%20Raton&s[locations][0][state]=FL&s[amenities][0]=sa_new_construction&s[minPrice]=400000' },
      { label: 'Price Reductions', sublabel: 'Recently reduced listings', url: 'https://search.doyouneedahome.com/search?s[orderBy]=priceReductionDate%2Cdesc&s[page]=1&s[locations][0][city]=Boca%20Raton&s[locations][0][state]=FL&s[minPrice]=400000' },
    ],
    lat: 26.3683, lng: -80.1289,
  },
  {
    slug: 'delray-beach',
    name: 'Delray Beach',
    type: 'City',
    dateModified: '2026-09-28',
    whatsNew: [
      {
        date: '2026-05',
        headline: 'Delray Beach named Best Beach in Florida for the third year running',
        take: 'USA TODAY 10Best readers voted Delray\'s municipal beach the best in Florida for 2024, 2025 and 2026.',
        source: { name: 'USA TODAY 10Best, via Boca Raton Tribune', url: 'https://www.bocaratontribune.com/bocaratonnews/2026/05/delray-beach-named-best-beach-in-florida-by-usa-today-for-third-year-in-a-row/' },
      },
    ],
    region: 'Southern Palm Beach County',
    description: 'Named "Most Fun Small City in America" — a vibrant coastal town with two miles of white-sand beach, a celebrated Atlantic Avenue dining scene, and a real estate market that draws buyers from around the world.',
    overview:
      'Delray Beach punches well above its size. Two miles of white-sand beach, a nationally recognized downtown dining corridor, a thriving arts scene, and one of South Florida\'s most walkable city centers have earned Delray a reputation that draws full-time residents, snowbirds, and second-home buyers year after year. In 2026 the beach was voted Best Beach in Florida in USA TODAY\'s 10Best Readers\' Choice Awards — the third year in a row Delray has won it. That is a public reader vote rather than an editorial pick, and voters cited the coastline, the walkable downtown, and the community feel.\n\nAtlantic Avenue is the undisputed heart of the city — stretching from the Intracoastal to the beach and lined with acclaimed restaurants, rooftop bars, galleries, boutiques, and live music venues. The streets are busy at midnight on a Tuesday, and buzzing on weekends year-round. But Delray is not just a party town — east of I-95, established neighborhoods like The Estuary, Tropic Isle, and Gulf Stream offer waterfront living with genuine tranquility. Pineapple Grove adds an artsy north-of-downtown corridor that\'s still evolving. For buyers who want coastal lifestyle, cultural energy, and strong resale demand baked into the market, Delray Beach is difficult to beat anywhere in Palm Beach County.',
    lifestyle: 'Delray Beach combines a walkable Atlantic Avenue downtown, beach access, and pricing below Fort Lauderdale, and its mix of strong seasonal demand plus year-round tourism produces one of the more rental-friendly profiles in South Florida. Housing ranges from downtown condos and historic cottages to gated and age-restricted communities west of I-95. The city\'s social fabric is unusually rich for a place this size — the Delray Affair, Tennis Center, Garlic Fest, First Night, and a packed arts calendar keep residents genuinely engaged. It is one of the few places in South Florida where you can walk from dinner to the beach to a gallery opening in one evening.',
    localLoves: [
      'Atlantic Avenue — South Florida\'s most vibrant dining and nightlife corridor, walkable from the beach',
      'Delray Beach Municipal Beach — wide, well-maintained, and bookended by some of the best dining in the county',
      'Pineapple Grove Arts District — galleries, murals, farm-to-table dining, and creative energy north of Atlantic',
      'Old School Square Cultural Arts Center — year-round live music, Broadway shows, and community events',
      'Delray Beach Tennis Center — home of the Delray Beach Open ATP tennis tournament each February',
      'Cornell Museum of Art and History — inside Old School Square, a cultural anchor for the city',
      'First Night Delray Beach — one of South Florida\'s most beloved New Year\'s Eve celebrations',
      'The Delray Affair — one of the largest arts and craft festivals in the Southeast, held each spring',
    ],
    subNeighborhoods: [
      { name: 'Tropic Isle', description: 'A sought-after waterfront neighborhood east of Federal Highway with canal homes, private docks, and direct Intracoastal access — one of Delray\'s most desirable addresses for boaters.' },
      { name: 'The Estuary', description: 'An intimate gated community on the Intracoastal with waterfront estate homes, private marina access, and a quiet enclave feel minutes from Atlantic Avenue.' },
      { name: 'Pineapple Grove', description: 'Delray\'s arts-forward northern corridor — walkable to Atlantic Avenue, with galleries, independent restaurants, and an eclectic neighborhood character unlike anything else in southern Palm Beach County.' },
      { name: 'Gulf Stream', description: 'A small incorporated town on the ocean just north of Delray — private oceanfront estates on A1A with old-Florida character. Inventory is limited.' },
      { name: 'Lake Ida Neighborhood', description: 'An established non-gated neighborhood around Lake Ida with mid-century homes, strong character, and exceptional walkability to downtown Atlantic Avenue.' },
      { name: 'Country Club Acres', description: 'A beloved established community just west of downtown with mature trees, larger lots, and an architecture mix that rewards the buyer willing to do a renovation.' },
      { name: 'High Point', description: 'One of Delray\'s popular 55+ communities — well-maintained, amenity-rich, and positioned close to shopping, dining, and the beach at approachable price points.' },
    ],
    dining: [
      'Tramonti — beloved Italian on Atlantic Avenue, one of Delray\'s most enduring and celebrated restaurants',
      'Cibo Wine Bar — wine-forward Italian with a buzzy Atlantic Avenue atmosphere',
      'Max\'s Harvest — farm-to-table in Pineapple Grove, consistently one of the county\'s best',
      'Dada — eclectic American in a historic house with a legendary backyard bar, a true Delray institution',
      'Ellie\'s 50\'s Diner — casual comfort food, a community favorite for breakfast and lunch',
      'Caffe Luna Rosa — oceanfront Italian, great for sunsets and waterfront dining',
      'Rocco\'s Tacos — lively Mexican with a great tequila selection and a loyal local crowd',
      'The Office Delray — burgers and craft beer with a prime Atlantic Avenue corner spot',
      '15 minutes south to Boca Raton — Kapow!, Trattoria Romana, Mizner Park dining corridor',
    ],
    outdoorActivities: [
      'Delray Beach Municipal Beach — 2 miles of white sand with lifeguards, parking, and beachside dining',
      'Lake Ida Park — kayaking, picnicking, disc golf, and dog park on a large freshwater lake',
      'Wakodahatchee Wetlands — 3-mile elevated boardwalk through stunning freshwater marsh, world-class birding',
      'Green Cay Wetlands — 1.5-mile boardwalk through a 100-acre wetland with exceptional wildlife viewing',
      'Morikami Museum and Japanese Gardens — 200-acre Japanese garden and cultural center, unique in all of South Florida',
      'Atlantic Dunes Park — natural dune habitat, beach access, and shaded picnic areas',
      'Delray Beach Tennis Center — public courts and home of the ATP Delray Beach Open',
      'Intracoastal kayaking and paddleboarding — multiple launch points through the city',
    ],
    schoolOverview: 'Delray Beach is served by Palm Beach County public schools and has private school access, including several Boca Raton private schools within a short drive. Buyers who prioritize specific schools should confirm attendance boundaries, since Delray addresses fall across multiple Palm Beach County school zones.',
    schoolList: [
      {
        category: 'Public Schools',
        schools: [
          { name: 'Pine Grove Elementary School', url: 'https://www.palmbeachschools.org/pge' },
          { name: 'Orchard View Elementary School', url: 'https://www.palmbeachschools.org/ove' },
          { name: 'Carver Community Middle School', url: 'https://www.palmbeachschools.org/ccm' },
          { name: 'Atlantic Community High School', url: 'https://www.palmbeachschools.org/acs' },
          { name: 'Spanish River Community High School (Boca Raton)', url: 'https://www.palmbeachschools.org/srs' },
        ],
      },
      {
        category: 'Private & Charter Schools',
        schools: [
          { name: 'Donna Klein Jewish Academy (Boca Raton)', url: 'https://www.dkja.org' },
          { name: 'Saint Andrew\'s School (Boca Raton)', url: 'https://www.saintandrews.net' },
          { name: 'American Heritage School (Delray/Boca campus)', url: 'https://www.ahschool.com' },
          { name: 'Grandview Preparatory School (Boca)', url: 'https://www.grandviewprep.net' },
        ],
      },
    ],
    hospitals: [
      { name: 'Delray Medical Center', url: 'https://www.delraymedicalctr.com', note: 'Level II trauma center — centrally located in Delray Beach' },
      { name: 'Boca Raton Regional Hospital (Baptist Health)', url: 'https://www.brrh.com', note: 'Full-service — 15 minutes south in Boca Raton' },
      { name: 'Bethesda Hospital East (Boynton Beach)', url: 'https://www.bethesdahealthcare.com', note: 'Full-service — 10 minutes north' },
    ],
    commuteTimes: [
      { destination: 'Boca Raton', time: '15 min' },
      { destination: 'Boynton Beach', time: '10 min' },
      { destination: 'West Palm Beach', time: '30 min' },
      { destination: 'Fort Lauderdale', time: '40 min' },
      { destination: 'Fort Lauderdale Airport (FLL)', time: '45 min' },
      { destination: 'DJT Airport', time: '30 min' },
      { destination: 'Miami', time: '1 hr' },
    ],
    linkedNeighborhoods: ['ocean-side', 'delray-beach-harbor', 'seagate', 'shelborne', 'seven-bridges', 'delaire-country-club'],
    priceRanges: [
      { type: 'Condos & Townhomes', range: '$400K – $800K', minPrice: 400000, maxPrice: 800000, propertyTypes: ['condo', 'townhouse'] },
      { type: 'Single-Family Homes', range: '$600K – $1.8M', minPrice: 600000, propertyTypes: ['house'] },
      { type: 'Waterfront & Canal Homes', range: '$1.2M – $5M+', minPrice: 1200000, propertyTypes: ['house'], amenities: ['sa_has_waterfront'] },
      { type: 'Oceanfront & A1A Estates', range: '$2M – $12M+', minPrice: 2000000, propertyTypes: ['house'], amenities: ['sa_has_waterfront_ocean'] },
      { type: '55+ Communities', range: '$400K – $500K', minPrice: 400000, maxPrice: 500000, amenities: ['sa_is_senior_community'] },
    ],
    highlights: [
      'Atlantic Avenue is one of Florida\'s premier restaurant and entertainment corridors — walkable from the beach to the Intracoastal',
      'Delray Beach Municipal Beach is among the best-maintained public beaches in Palm Beach County — two miles of white sand',
      'Wakodahatchee Wetlands and Green Cay are two of the top birding destinations in all of South Florida — minutes from downtown',
      'Morikami Museum and Japanese Gardens is one of the most unique cultural destinations in the entire state',
      'Delray Beach Open ATP tennis tournament each February puts the city on the international sports calendar',
      'Pineapple Grove Arts District continues to evolve — strong arts community and food scene north of Atlantic Avenue',
      'Strong short-term rental demand year-round — snowbird season, spring break, tennis tournament, and beach tourism create a deep rental pool',
      'Brightline Boca station is 15 minutes south — Fort Lauderdale and Miami accessible without a car',
    ],
    keyLinks: [
      { label: 'Old School Square Cultural Arts Center', url: 'https://www.oldschoolsquare.org', category: 'Arts & Culture' },
      { label: 'Cornell Museum of Art and History', url: 'https://www.oldschoolsquare.org/cornell-museum', category: 'Arts & Culture' },
      { label: 'Morikami Museum and Japanese Gardens', url: 'https://www.morikami.org', category: 'Arts & Culture' },
      { label: 'Wakodahatchee Wetlands', url: 'https://discover.pbcgov.org/parks/pages/Wakodahatchee.aspx', category: 'Parks & Nature' },
      { label: 'Green Cay Wetlands', url: 'https://discover.pbcgov.org/parks/pages/GreenCay.aspx', category: 'Parks & Nature' },
      { label: 'Lake Ida Park', url: 'https://discover.pbcgov.org/parks/pages/LakeIda.aspx', category: 'Parks & Nature' },
      { label: 'Delray Beach Tennis Center', url: 'https://www.delraybeachtenniscenter.com', category: 'Sports & Recreation' },
      { label: 'Delray Beach Open (ATP Tennis)', url: 'https://www.yellowtennisball.com', category: 'Sports & Recreation' },
      { label: 'Tramonti Restaurant', url: 'https://www.tramontidelray.com', category: 'Dining' },
      { label: 'Max\'s Harvest', url: 'https://www.maxsharvest.com', category: 'Dining' },
      { label: 'Delray Medical Center', url: 'https://www.delraymedicalctr.com', category: 'Healthcare' },
      { label: 'City of Delray Beach', url: 'https://www.delraybeach.com', category: 'City Resources' },
    ],
    quickFacts: [
      { label: 'Market focus', value: 'Waterfront homes, beach cottages, downtown condos, 55+ communities' },
      { label: 'Key advantage', value: 'Atlantic Avenue lifestyle is genuinely unique — walkable, energetic, and steps from one of the county\'s best beaches' },
      { label: 'Best for', value: 'Walkable Atlantic Avenue downtown, beach access, rental-permissive condo buildings, gated and age-restricted communities west of I-95' },
      { label: 'Standout feature', value: 'Named "Most Fun Small City in America" — the only Palm Beach County market where nightlife and beach access are equally weighted buyer draws' },
    ],
    hasMembershipCommunities: false,
    popularNeighborhoods: ['Tropic Isle', 'Pineapple Grove', 'The Estuary', 'Gulf Stream', 'Lake Ida', 'Country Club Acres', 'High Point'],
    photos: [
      '/public/Delray Beach/delray-beach-dining-atlantic-ave.JPEG',
      '/public/Delray Beach/Delray-beach.JPEG',
      '/public/Delray Beach/delray-beach-pineapple-grove.JPEG',
      '/public/Delray Beach/delray-beach-modern-home.JPEG',
      '/public/Delray Beach/delray-beach-condo-1.JPEG',
      '/public/Delray Beach/delray-beach-dining-delray-marketplace.JPEG',
      '/public/Delray Beach/delray-beach-silverball-museum.JPEG',
    ],
    savedSearches: [
      { label: 'Condos & Townhomes', sublabel: 'All price ranges', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Delray%20Beach&s[locations][0][state]=FL&s[propertyTypes][0]=condo&s[propertyTypes][1]=townhouse&s[minPrice]=400000' },
      { label: 'Oceanfront Condos', sublabel: 'Direct ocean views', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Delray%20Beach&s[locations][0][state]=FL&s[propertyTypes][0]=condo&s[amenities][0]=sa_has_waterfront_ocean&s[minPrice]=400000' },
      { label: 'Oceanfront Homes', sublabel: 'Single-family on the ocean', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Delray%20Beach&s[locations][0][state]=FL&s[propertyTypes][0]=house&s[amenities][0]=sa_has_waterfront_ocean&s[minPrice]=400000' },
      { label: 'Country Club & Membership', sublabel: 'Golf & private club communities', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Delray%20Beach&s[locations][0][state]=FL&s[amenities][0]=sa_rapb_membership_required&s[minPrice]=400000' },
      { label: 'Waterfront Homes', sublabel: 'Intracoastal & canal-front', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Delray%20Beach&s[locations][0][state]=FL&s[propertyTypes][0]=house&s[amenities][0]=sa_has_waterfront&s[minPrice]=400000' },
      { label: 'Price Reductions', sublabel: 'Recently reduced listings', url: 'https://search.doyouneedahome.com/search?s[orderBy]=priceReductionDate%2Cdesc&s[page]=1&s[locations][0][city]=Delray%20Beach&s[locations][0][state]=FL&s[minPrice]=400000' },
    ],
    lat: 26.4615, lng: -80.0728,
  },
  {
    slug: 'boynton-beach',
    name: 'Boynton Beach',
    type: 'City',
    dateModified: '2026-09-28',
    whatsNew: [
      {
        date: '2025-09-30',
        headline: 'Boynton Beach CRA highlights its redevelopment work',
        take: 'The CRA\'s projects include The Pierce, Heart of Boynton, the Cottage District, small-business grants and the free Coastal Cruiser. Eastern Boynton is the biggest redevelopment story in south county right now. If you buy early, you are buying into where the neighborhood is headed, not just what is there today.',
        source: { name: 'Boynton Beach CRA', url: 'https://boyntonbeachcra.com/about-bbcra/annual-reports' },
      },
    ],
    region: 'Southern Palm Beach County',
    description: 'A fast-evolving coastal city with direct Atlantic inlet access, a redeveloping downtown, and a large number of 55+ communities.',
    overview:
      'Boynton Beach is one of the most underrated markets in Palm Beach County — and savvy buyers are noticing. Sandwiched between Delray Beach to the north and Boca Raton to the south, it offers Intracoastal and ocean access, a revitalized downtown corridor, and home prices that still trail its neighbors by a meaningful margin. That gap is closing.\n\nThe Town Square redevelopment project has transformed the city center — new City Hall, a boutique hotel, restaurants, and public gathering space have replaced what was a tired civic core. The marina district along the Intracoastal draws boaters and waterfront buyers. Quantum Lakes and Indian Spring anchor the 55+ and golf community segments. For buyers who want coastal Palm Beach County living without paying Boca or Delray prices, Boynton Beach keeps delivering. And for investors, the combination of year-round rental demand, proximity to Brightline (via Boca station), and continued redevelopment momentum makes it one of the stronger value plays in the southern county.',
    lifestyle: 'Boynton Beach offers age-restricted and gated communities with resort amenities at accessible price points, Intracoastal and inlet access without full waterfront premiums, and a value gap against Delray and Boca that has been narrowing. The dining scene spans an unusually wide range of cuisines for a city this size, including Caribbean and Latin American kitchens along the Federal Highway and Congress corridors. Green Cay Wetlands and Wakodahatchee are two of the best birding destinations in the state — both within Boynton Beach city limits. The lifestyle here is relaxed, outdoor-oriented, and increasingly well-served by retail and dining.',
    localLoves: [
      'Boynton Beach Inlet Park — fishing pier, boat ramp, and direct Atlantic Ocean access',
      'Wakodahatchee Wetlands — 3-mile elevated boardwalk through a stunning freshwater marsh, world-class birding',
      'Green Cay Wetlands — 100-acre freshwater marsh boardwalk, one of the best wildlife walks in Florida',
      'Town Square — revitalized downtown with new dining, the Schoolhouse Children\'s Museum, and community events',
      'Boynton Beach Marina — waterfront dining, boat rentals, and the gateway to the Intracoastal',
      'Benvenuto Restaurant — long-running waterfront fine dining on the Intracoastal',
      'Oceanfront Park Beach — uncrowded public beach with pavilion, playground, and snack bar',
      'Arthur R. Marshall Loxahatchee National Wildlife Refuge — 145,000 acres of Everglades headwaters at the city\'s western edge',
    ],
    subNeighborhoods: [
      { name: 'Ocean Ridge', description: 'A small incorporated town between Boynton and Boca — bayfront and oceanfront estates on A1A with large private lots, direct inlet access, and some of the highest price points in the southern county.' },
      { name: 'Quantum Lakes', description: 'A well-maintained gated community with single-family homes and townhomes on scenic lakefront lots — one of Boynton\'s most consistent and popular non-55+ communities.' },
      { name: 'Indian Spring Country Club', description: 'A large 55+ golf community with two championship courses, multiple home styles from villas to estate homes, and one of the most active social calendars of any community in the southern county.' },
      { name: 'Valencia Bay', description: 'A premier GL Homes 55+ active adult community with resort-level amenities, a full clubhouse, pools, pickleball, and beautifully designed newer homes on lakefront lots.' },
      { name: 'Leisureville', description: 'An affordable and established 55+ community that has been a Boynton Beach staple for decades — low HOA, active residents, and a friendly neighborhood feel close to shopping and the beach.' },
      { name: 'Boynton Beach Marina District', description: 'The emerging waterfront corridor along the Intracoastal — a mix of condo buildings, townhomes, and dining with direct marina access, with Town Square redevelopment ongoing nearby.' },
      { name: 'Hunters Run Country Club', description: 'A well-established 55+ golf community with 54 holes of golf across three courses, a full country club lifestyle, and a long-tenured membership base that values consistency and value.' },
    ],
    dining: [
      'Benvenuto — longtime waterfront fine dining on the Intracoastal, a Boynton institution',
      'Two Georges Waterfront Grille — casual waterfront dining with live music and boat docking',
      'Kathy\'s Gazebo Café — beloved local breakfast and lunch spot, a Boynton staple for decades',
      'Little Havana — Cuban food that draws from across the southern county',
      'Hurricane Alley Raw Bar & Restaurant — relaxed seafood and waterfront vibes near the marina',
      'Banana Boat — open-air waterfront bar and grill on the Intracoastal',
      'Olio — Italian small plates and wine, one of the better newer spots in the area',
      '15 minutes north to Atlantic Avenue Delray — full dining corridor accessible without highway driving',
    ],
    outdoorActivities: [
      'Wakodahatchee Wetlands — 3-mile elevated boardwalk, internationally recognized birding destination',
      'Green Cay Wetlands — 100-acre freshwater marsh boardwalk with herons, anhingas, and alligators',
      'Boynton Beach Inlet Park — fishing, boat launch, beachfront, and direct Atlantic access',
      'Oceanfront Park — public beach with full facilities, uncrowded and well-maintained',
      'Arthur R. Marshall Loxahatchee National Wildlife Refuge — kayaking, fishing, and wildlife at the Everglades headwaters',
      'Meadows Park — tennis and basketball courts, athletic fields, and a splash pad',
      'Intracoastal kayaking and paddleboarding — multiple launch points from the marina district',
      'Indian Spring and Hunters Run golf courses — semi-private access during off-season rounds',
    ],
    schoolOverview: 'Boynton Beach is served by Palm Beach County public schools across elementary, middle, and high school levels, with district magnet programs and private options in nearby Boca Raton and Delray Beach. Buyers should review current Florida Department of Education grades and confirm attendance boundaries for a specific address.',
    schoolList: [
      {
        category: 'Public Schools',
        schools: [
          { name: 'Crosspointe Elementary School', url: 'https://www.palmbeachschools.org/cpe' },
          { name: 'Citrus Cove Elementary School', url: 'https://www.palmbeachschools.org/cce' },
          { name: 'Congress Middle School', url: 'https://www.palmbeachschools.org/cms' },
          { name: 'Santaluces Community High School', url: 'https://www.palmbeachschools.org/scs' },
          { name: 'Boynton Beach Community High School', url: 'https://www.palmbeachschools.org/bbs' },
        ],
      },
      {
        category: 'Private & Charter Schools',
        schools: [
          { name: 'American Heritage School (Boca/Delray campus)', url: 'https://www.ahschool.com' },
          { name: 'Saint John Paul II Academy (Boca Raton)', url: 'https://www.sjp2a.org' },
          { name: 'The King\'s Academy (West Palm Beach)', url: 'https://www.tka.net' },
        ],
      },
    ],
    hospitals: [
      { name: 'Bethesda Hospital East', url: 'https://www.bethesdahealthcare.com', note: 'Full-service hospital — centrally located in Boynton Beach' },
      { name: 'Bethesda Hospital West', url: 'https://www.bethesdahealthcare.com', note: 'Full-service — western Boynton, convenient for inland communities' },
      { name: 'Delray Medical Center', url: 'https://www.delraymedicalctr.com', note: 'Level II trauma center — 10 minutes north in Delray Beach' },
    ],
    commuteTimes: [
      { destination: 'Delray Beach', time: '10 min' },
      { destination: 'Boca Raton', time: '15 min' },
      { destination: 'West Palm Beach', time: '35 min' },
      { destination: 'DJT Airport', time: '35 min' },
      { destination: 'Fort Lauderdale', time: '35 min' },
      { destination: 'Fort Lauderdale Airport (FLL)', time: '40 min' },
      { destination: 'Brightline (Boca Station)', time: '15 min' },
    ],
    linkedNeighborhoods: ['hammock-park', 'water-crest', 'boynton-beach-gardens'],
    priceRanges: [
      { type: 'Condos & Villas', range: '$400K – $550K', minPrice: 400000, maxPrice: 550000, propertyTypes: ['condo'] },
      { type: 'Single-Family Homes', range: '$400K – $900K', minPrice: 400000, propertyTypes: ['house'] },
      { type: '55+ Golf & Country Club Homes', range: '$400K – $900K', minPrice: 400000, amenities: ['sa_is_senior_community'] },
      { type: 'Waterfront & Canal Homes', range: '$800K – $3M+', minPrice: 800000, propertyTypes: ['house'], amenities: ['sa_has_waterfront'] },
      { type: 'Ocean Ridge Estates', range: '$1.5M – $8M+', minPrice: 1500000, propertyTypes: ['house'] },
    ],
    highlights: [
      'Wakodahatchee Wetlands and Green Cay are two of the top birding destinations in the entire state of Florida — both within city limits',
      'Town Square redevelopment has transformed the downtown core — new hotel, City Hall, restaurants, and public space',
      'Ocean Ridge delivers some of the most private oceanfront and bayfront estate addresses in southern Palm Beach County',
      'Indian Spring, Hunters Run, and Valencia Bay anchor an exceptionally deep 55+ market with multiple price points',
      'Boynton Beach Inlet provides direct Atlantic Ocean access — one of the best boating entry points on the South Florida coast',
      'Arthur R. Marshall Loxahatchee Wildlife Refuge borders the city\'s western edge — 145,000 acres of protected Everglades headwaters',
      'Strong value vs. Boca and Delray — comparable amenities and access at 15–25% lower price points on average',
      'Brightline Boca station is 15 minutes south — Fort Lauderdale and Miami accessible without driving',
    ],
    keyLinks: [
      { label: 'Wakodahatchee Wetlands', url: 'https://discover.pbcgov.org/parks/pages/Wakodahatchee.aspx', category: 'Parks & Nature' },
      { label: 'Green Cay Wetlands', url: 'https://discover.pbcgov.org/parks/pages/GreenCay.aspx', category: 'Parks & Nature' },
      { label: 'Boynton Beach Inlet Park', url: 'https://discover.pbcgov.org/parks/pages/BoyntonBeachInlet.aspx', category: 'Parks & Nature' },
      { label: 'Loxahatchee National Wildlife Refuge', url: 'https://www.fws.gov/refuge/arthur-r-marshall-loxahatchee', category: 'Parks & Nature' },
      { label: 'Oceanfront Park Beach', url: 'https://www.boynton-beach.org/recreation/parks/oceanfront-park', category: 'Parks & Nature' },
      { label: 'Boynton Beach Town Square', url: 'https://www.boynton-beach.org/town-square', category: 'Shopping & Dining' },
      { label: 'Benvenuto Waterfront Restaurant', url: 'https://www.benvenutowaterfront.com', category: 'Dining' },
      { label: 'Two Georges Waterfront Grille', url: 'https://www.twogeorges.net', category: 'Dining' },
      { label: 'Bethesda Hospital East', url: 'https://www.bethesdahealthcare.com', category: 'Healthcare' },
      { label: 'City of Boynton Beach', url: 'https://www.boynton-beach.org', category: 'City Resources' },
      { label: 'Schoolhouse Children\'s Museum', url: 'https://www.schoolhousemuseum.org', category: 'Arts & Culture' },
    ],
    quickFacts: [
      { label: 'Market focus', value: '55+ golf communities, waterfront condos, single-family value plays, marina district investment' },
      { label: 'Key advantage', value: 'Close to Boca Raton and Delray Beach amenities, with a redeveloping downtown of its own' },
      { label: 'Best for', value: 'Intracoastal and inlet boating access, gated and age-restricted communities, condos and single-family homes below coastal-premium pricing' },
      { label: 'Standout feature', value: 'Wakodahatchee Wetlands — one of the most extraordinary urban nature experiences in all of Florida, right in the city' },
    ],
    hasMembershipCommunities: true,
    popularNeighborhoods: ['Ocean Ridge', 'Quantum Lakes', 'Indian Spring', 'Valencia Bay', 'Hunters Run', 'Leisureville', 'Marina District'],
    photos: [
    ],
    savedSearches: [
      { label: 'Condos & Townhomes', sublabel: 'All price ranges', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Boynton%20Beach&s[locations][0][state]=FL&s[propertyTypes][0]=condo&s[propertyTypes][1]=townhouse&s[minPrice]=400000' },
      { label: 'Waterfront Condos', sublabel: 'Intracoastal & waterway views', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Boynton%20Beach&s[locations][0][state]=FL&s[propertyTypes][0]=condo&s[amenities][0]=sa_has_waterfront&s[minPrice]=400000' },
      { label: 'Country Club & Membership', sublabel: 'Golf & private club communities', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Boynton%20Beach&s[locations][0][state]=FL&s[amenities][0]=sa_rapb_membership_required&s[minPrice]=400000' },
      { label: 'Waterfront Homes', sublabel: 'Single-family on the water', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Boynton%20Beach&s[locations][0][state]=FL&s[propertyTypes][0]=house&s[amenities][0]=sa_has_waterfront&s[minPrice]=400000' },
      { label: 'New Construction', sublabel: 'Builder-new homes', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Boynton%20Beach&s[locations][0][state]=FL&s[amenities][0]=sa_new_construction&s[minPrice]=400000' },
      { label: 'Price Reductions', sublabel: 'Recently reduced listings', url: 'https://search.doyouneedahome.com/search?s[orderBy]=priceReductionDate%2Cdesc&s[page]=1&s[locations][0][city]=Boynton%20Beach&s[locations][0][state]=FL&s[minPrice]=400000' },
    ],
    lat: 26.5317, lng: -80.0905,
  },
  {
    slug: 'lake-worth-beach',
    name: 'Lake Worth Beach',
    type: 'City',
    dateModified: '2026-09-28',
    whatsNew: [
      {
        date: '2026-09-20',
        headline: 'Benny\'s on the Beach gets a 10-year lease extension on the pier',
        take: 'Commissioners voted unanimously on Sept. 15 to extend the lease to 2043 and defended the deal against criticism. The casino and pier complex stays anchored for years to come, which is good news if you are looking at the cottages east of Dixie.',
        source: { name: 'The Palm Beach Post' },
      },
      {
        date: '2026-09-23',
        headline: 'Tri-Rail fares rise 10% on Oct. 1',
        take: 'It is the first Tri-Rail fare increase since 2019. If you plan to commute by train, add it to your monthly budget.',
        source: { name: 'WFLX', url: 'https://www.wflx.com/2026/09/23/tri-rail-fares-set-increase-10-oct-1/' },
      },
      {
        date: '2026-09-16',
        headline: 'City releases its 2026–27 event calendar',
        take: 'Little Scream Truck-or-Treat is Oct. 30. The Tree Lighting is Nov. 30 and the Holiday Parade is Dec. 5. Beach bonfires run on the first and third Fridays from Nov. 6 to Feb. 19, the Street Painting Festival is Feb. 27–28, Sunset on the Avenue has select dates from January to August, and the 4th of July is at Bryant Park. This is what "walkable small-town downtown" actually looks like week to week.',
        source: { name: 'City of Lake Worth Beach', url: 'https://lakeworthbeachfl.gov/news/city-of-lake-worth-beach-announces-2026-2027-event-schedule/16-09-2026' },
      },
    ],
    region: 'Southern Palm Beach County',
    description: 'An artsy, walkable coastal city with a free public beach, a lively street festival culture, eclectic bungalows, and a creative energy unlike anywhere else in Palm Beach County.',
    metaTitle: 'Lake Worth Beach, FL Homes | 15 Minutes to West Palm Beach',
    metaDescription: 'An artsy, walkable Lake Worth Beach, FL, 15 minutes from West Palm Beach — free public beach, historic bungalows, and real estate value hard to find elsewhere.',
    overview:
      'Lake Worth Beach is the counter-culture cousin of the Palm Beach County real estate market — and buyers who find it tend to love it. This compact coastal city sits between West Palm Beach to the north and Boynton Beach to the south, with the Lake Worth Lagoon (Intracoastal) to the east and a genuine free public beach on the Atlantic barrier island. It is one of the few places in the county where character, walkability, and value still co-exist.\n\nThe downtown corridor along Lake Avenue and J Street is unlike anything else in the area — independent restaurants, art galleries, vintage shops, dive bars with live music, murals everywhere, and a street festival calendar that runs year-round. The housing stock leans historic: Mediterranean Revival cottages, CBS bungalows from the 1930s–1960s, Craftsman homes, and a growing wave of thoughtful renovations that are beginning to push values meaningfully upward. For buyers who value personality over polish — and are willing to be early in a market with real momentum — Lake Worth Beach is one of the most compelling value plays in Palm Beach County.',
    lifestyle: 'Lake Worth Beach draws a creative, independent crowd: artists, musicians, entrepreneurs, and buyers who are specifically seeking an alternative to the manicured communities that dominate the rest of the county. It also draws value-focused buyers priced out of West Palm Beach, Delray, or Boynton who want beach access and a walkable downtown at a material discount. The city\'s arts calendar is genuinely packed — the Lake Worth Street Painting Festival, monthly art walks, Friday Fest, live music every weekend. The beach is free, the pier is public, and the vibe is entirely its own. Neighboring Palm Beach Island is one bridge away. West Palm Beach is a 15-minute drive.',
    localLoves: [
      'Lake Worth Beach Municipal Beach — one of the only free public beaches in Palm Beach County, with a historic casino building, pier, and pool',
      'Lake Worth Street Painting Festival — one of the nation\'s top street art festivals, drawing artists from around the world each February',
      'Downtown Lake Avenue — independent restaurants, galleries, vintage shops, bars, and live music venues',
      'Lake Worth Lagoon — kayaking, paddleboarding, and one of the most biodiverse estuaries on the Florida coast',
      'Friday Fest — weekly outdoor music festival in downtown Lake Worth each Friday evening',
      'Palm Beach Island — one bridge away, Worth Avenue, The Breakers, and world-class dining',
      'Cottage District — blocks of intact historic bungalows with mature trees and real neighborhood charm',
      'Lake Worth Pier — free access for fishing, walking, and watching the sunrise',
    ],
    subNeighborhoods: [
      { name: 'Downtown / Cottage District', description: 'The walkable heart of Lake Worth Beach — eclectic bungalows, art studios, independent businesses, and direct access to Lake Avenue. The city\'s most distinctive residential character.' },
      { name: 'East Lake Worth (Barrier Island)', description: 'Across the bridge on the Atlantic barrier island — condos, cottages, and duplexes within walking distance of the beach. The best-value beachside real estate in southern Palm Beach County.' },
      { name: 'Tropical Ridge', description: 'An established residential neighborhood just west of downtown with mid-century homes, mature landscaping, and strong renovation potential at accessible prices.' },
      { name: 'North Lake Worth', description: 'A transitional area north of downtown with an improving trajectory — bungalows and cottages at some of the lowest entry points in the city, ideal for early buyers and investors.' },
    ],
    dining: [
      'Brogues Downunder — beloved downtown bar and restaurant with an authentic Australian vibe and local following',
      'Paradiso — consistently lauded for upscale Italian in a quirky, intimate downtown setting',
      'Havana Hideout — Cuban-inspired food truck turned local institution with an eclectic backyard atmosphere',
      'Kilwins Lake Worth — hand-crafted ice cream and chocolates, a longtime downtown anchor',
      'John G\'s Restaurant — casual beach breakfast spot at the casino building, a true local tradition',
      'Toojay\'s Gourmet Deli — beloved South Florida deli institution with a downtown Lake Worth location',
      'Palm Beach Island (1 bridge away) — Café Boulud, Buccan, Sant Ambroeus',
      'Benny\'s on the Beach — casual oceanfront dining at the Lake Worth Beach pier',
    ],
    outdoorActivities: [
      'Lake Worth Beach Municipal Beach — free public beach, pier, historic casino/pool, and pavilions',
      'Lake Worth Lagoon paddle trail — kayaking and paddleboarding through one of Florida\'s most ecologically rich estuaries',
      'Lake Worth Pier — free public fishing pier and sunset walks on the Atlantic',
      'John Prince Park — 726 acres of trails, fishing lakes, disc golf, tennis, and picnic areas 5 minutes west',
      'Palm Beach Island Bicycle Trail — 10-mile scenic island route accessible via the bridge',
      'Snook Islands Natural Area — a restored 28-acre tidal habitat within the lagoon, perfect for birding and kayaking',
      'Phipps Ocean Park (Palm Beach Island) — quiet Atlantic beach access one bridge away',
      'Fishing the Intracoastal — snook, redfish, and tarpon throughout the lagoon year-round',
    ],
    schoolOverview: 'Lake Worth Beach is served by Palm Beach County public schools, with options spanning the Lake Worth and Forest Hill high school zones. District magnet programs and private schools in Boca Raton, West Palm Beach, and Palm Beach are within roughly 20–30 minutes. Buyers should confirm attendance boundaries and current school grades for any specific address.',
    schoolList: [
      {
        category: 'Public Schools',
        schools: [
          { name: 'Highland Elementary School', url: 'https://www.palmbeachschools.org/hes' },
          { name: 'Lake Worth Community Middle School', url: 'https://www.palmbeachschools.org/lwm' },
          { name: 'Lake Worth High School', url: 'https://www.palmbeachschools.org/lwh' },
          { name: 'Forest Hill Community High School', url: 'https://www.palmbeachschools.org/fhh' },
        ],
      },
      {
        category: 'Private & Charter Schools',
        schools: [
          { name: 'Cardinal Newman High School (West Palm Beach)', url: 'https://www.cardinalnewman.com' },
          { name: 'The Conservatory School at North Palm Beach', url: 'https://www.palmbeachschools.org/csn' },
          { name: 'American Heritage School (Boca/Delray)', url: 'https://www.ahschool.com' },
        ],
      },
    ],
    hospitals: [
      { name: 'JFK Medical Center', url: 'https://www.jfkmc.com', note: 'Full-service hospital — 10 minutes west in Atlantis' },
      { name: 'St. Mary\'s Medical Center', url: 'https://www.stmarysmc.com', note: 'Level II trauma center — 15 minutes north in West Palm Beach' },
      { name: 'Bethesda Hospital East', url: 'https://www.bethesdahealthcare.com', note: 'Full-service — 15 minutes south in Boynton Beach' },
    ],
    commuteTimes: [
      { destination: 'Palm Beach Island', time: '5 min' },
      { destination: 'West Palm Beach', time: '15 min' },
      { destination: 'Boynton Beach', time: '15 min' },
      { destination: 'Boca Raton', time: '25 min' },
      { destination: 'DJT Airport', time: '20 min' },
      { destination: 'Fort Lauderdale', time: '40 min' },
    ],
    priceRanges: [
      { type: 'Historic Bungalows & Cottages', range: '$400K – $750K', minPrice: 400000, maxPrice: 750000, propertyTypes: ['house'] },
      { type: 'Barrier Island Condos', range: '$400K – $600K', minPrice: 400000, maxPrice: 600000, propertyTypes: ['condo'] },
      { type: 'Renovated Single-Family Homes', range: '$500K – $1.2M', minPrice: 500000, propertyTypes: ['house'] },
      { type: 'Luxury & Waterfront', range: '$800K – $3M+', minPrice: 800000 },
    ],
    highlights: [
      'One of the only free public beaches in Palm Beach County — with a historic casino building, pier, and public pool',
      'Downtown Lake Avenue is the most eclectic and arts-forward street in southern Palm Beach County — galleries, live music, independent dining',
      'Lake Worth Street Painting Festival draws artists from around the world each February — one of the nation\'s top street art events',
      'Lake Worth Lagoon is one of Florida\'s most biodiverse estuaries — paddling, birding, and snook fishing from city limits',
      'Palm Beach Island is one bridge away — Worth Avenue, The Breakers, and the full Palm Beach dining and social scene',
      'John Prince Park is a 726-acre recreational anchor within the city — trails, tennis, disc golf, and fishing lakes',
      'Historic housing stock is being renovated throughout the city',
      'JFK Medical Center in adjacent Atlantis provides full-service hospital access 10 minutes west',
    ],
    keyLinks: [
      { label: 'Lake Worth Beach Municipal Beach', url: 'https://www.lakeworth.org/beach', category: 'Parks & Recreation' },
      { label: 'Lake Worth Street Painting Festival', url: 'https://www.streetpaintingfestivallakeworth.org', category: 'Arts & Events' },
      { label: 'John Prince Park', url: 'https://discover.pbcgov.org/parks/pages/JohnPrince.aspx', category: 'Parks & Recreation' },
      { label: 'Lake Worth Lagoon Program', url: 'https://discover.pbcgov.org/erm/pages/lake-worth-lagoon.aspx', category: 'Parks & Nature' },
      { label: 'Snook Islands Natural Area', url: 'https://discover.pbcgov.org/parks/pages/SnookIslands.aspx', category: 'Parks & Nature' },
      { label: 'JFK Medical Center', url: 'https://www.jfkmc.com', category: 'Healthcare' },
      { label: 'City of Lake Worth Beach', url: 'https://www.lakeworth.org', category: 'City Resources' },
    ],
    quickFacts: [
      { label: 'Market focus', value: 'Historic bungalows, barrier island condos, arts district value plays, creative community' },
      { label: 'Key advantage', value: 'Free public beach, walkable eclectic downtown, and one bridge to Palm Beach Island — at the most accessible price point on the southern Palm Beach County coast' },
      { label: 'Best for', value: 'Historic 1920s architecture, walkable downtown arts and music district, beach access, lower price points than Delray or West Palm Beach' },
      { label: 'Standout feature', value: 'The most authentic arts-and-culture downtown in Palm Beach County — independent, eclectic, and impossible to replicate' },
    ],
    hasMembershipCommunities: false,
    popularNeighborhoods: ['Downtown / Cottage District', 'East Lake Worth (Barrier Island)', 'Tropical Ridge', 'North Lake Worth'],
    // Index 1 lands in the bento grid's tall left cell — keep a portrait frame there.
    photos: [
      '/images/lake-worth-beach/local-pier-morning-hero.jpg',
      '/images/lake-worth-beach/local-street-painting-lake-avenue.jpg',
      '/images/lake-worth-beach/local-casino-building-palms.jpg',
      '/images/lake-worth-beach/local-lifeguard-tides-board.jpg',
      '/images/lake-worth-beach/local-street-painting-carpenter-bee.jpg',
      '/images/lake-worth-beach/local-beach-looking-north.jpg',
    ],
    savedSearches: [
      { label: 'Condos', sublabel: 'All condo listings', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Lake%20Worth%20Beach&s[locations][0][state]=FL&s[propertyTypes][0]=condo&s[minPrice]=400000' },
      { label: 'Townhomes & Villas', sublabel: 'Low-maintenance living', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Lake%20Worth%20Beach&s[locations][0][state]=FL&s[propertyTypes][0]=townhouse&s[minPrice]=400000' },
      { label: 'Single-Family Homes', sublabel: 'All house listings', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Lake%20Worth%20Beach&s[locations][0][state]=FL&s[propertyTypes][0]=house&s[minPrice]=400000' },
      { label: 'Price Reductions', sublabel: 'Recently reduced listings', url: 'https://search.doyouneedahome.com/search?s[orderBy]=priceReductionDate%2Cdesc&s[page]=1&s[locations][0][city]=Lake%20Worth%20Beach&s[locations][0][state]=FL&s[minPrice]=400000' },
    ],
    lat: 26.6198, lng: -80.0578,
  },
  {
    slug: 'royal-palm-beach',
    name: 'Royal Palm Beach',
    type: 'City',
    region: 'Western Palm Beach County',
    description: "A more attainable Palm Beach County village for buyers who want a house, usable space and parks, in communities that range from established 1970s streets to a gated Lennar neighborhood.",
    metaTitle: "Royal Palm Beach, FL Homes and Communities | DO Homes Group",
    metaDescription: "Royal Palm Beach, FL real estate: The Willows, La Mancha, Counterpoint Estates, the Crestwood Boulevard communities, Madison Green, PortoSol, BellaSera and more.",
    overview:
      "Royal Palm Beach is a more attainable Palm Beach County choice for buyers who want a house, usable space, parks and established suburban life without coastal pricing. Its strength is value and range. The Village was incorporated in 1959, covers about 11 square miles, and runs 20 parks, and the Census Bureau puts its median owner-occupied home value for 2020 to 2024 at $437,700, against $599,400 in neighboring Wellington. That is a Village-wide median, and the housing inside it is not one thing.\n\nThe Village breaks down into three kinds of place. Established central communities, The Willows, La Mancha and Counterpoint Estates, grew up around Royal Palm Beach and Okeechobee Boulevards beginning in the 1970s. A corridor of distinct communities runs along Crestwood Boulevard on the west side, from the long-standing Crestwood neighborhood to Madison Green, Saratoga at Royal Palm and BellaSera, a gated Lennar community at the north end. And newer planned communities, PortoSol and Bella Terra among them, were built in the 2000s and 2010s. Crestwood Boulevard is a road, not a neighborhood, so each community along it is its own place.\n\nRoyal Palm Beach is inland and car-oriented, and it has no beach, no walkable downtown and no nightlife district. What it has is Commons Park, a 19-acre lake with about three miles of paved trail, a Saturday Green Market at Village Hall, the county's 772-acre Pines Natural Area just north, and Wellington next door.",
    placeNotes: [
      {
        heading: 'How Royal Palm Beach breaks down',
        body: "The Village is not one housing experience. Think of it as three groups: established central communities near Royal Palm Beach and Okeechobee Boulevards, a set of separate communities along Crestwood Boulevard, and newer planned communities built from the 2000s forward. The same Village holds 1970s street grids, early-2000s planned neighborhoods and a gated community that opened its first homes in December 2018.",
        links: [{ label: 'Best neighborhoods in Royal Palm Beach', href: '/blog/best-neighborhoods-in-royal-palm-beach-florida' }],
      },
      {
        heading: 'Established central communities',
        body: "The Willows, La Mancha and Counterpoint Estates sit in the middle of the Village, near Village Hall, Veterans Park and the Saturday Green Market. County parcel records show homes in The Willows from the early 1970s and in La Mancha and Counterpoint Estates from the mid-1970s through the early 1990s. Each has parks on its own streets.",
      },
      {
        heading: 'The Crestwood Boulevard corridor',
        body: "Crestwood Boulevard runs north from Southern Boulevard along the Village's west side. The communities along it are separate places: the established Crestwood neighborhood, Madison Green beside Madison Green Country Club, Saratoga at Royal Palm, and BellaSera at 980 Crestwood Boulevard North, which Lennar announced as a gated, master-planned community. BellaSera is Lennar's name for the plat the county records as Crestwood North.",
      },
      {
        heading: 'Planned communities',
        body: "PortoSol, near State Road 7 north of Okeechobee Boulevard, dates from roughly 2008 to 2015. Bella Terra and Anthony Groves, whose street is Victoria Grove Boulevard, are early-2000s communities in the southeast along Southern Boulevard. Lakeside Landing, north of Okeechobee Boulevard, is new construction.",
      },
    ],
    lifestyle: "Royal Palm Beach is a parks-and-driveways village: mornings on the Commons Park loop, Saturdays at the Green Market, pizza or a steak at a neighborhood restaurant, and a car for every errand. It offers space and range that coastal Palm Beach County rarely does, and it asks you to accept an inland, car-based routine in exchange.",
    localLoves: [
      "Commons Park & Sporting Center at 11600 Poinciana Boulevard: a 19-acre lake, about three miles of paved trail, a kayak launch, a splash fountain, two disc golf courses and a dog park",
      "The Saturday Green Market at Village Hall, in season, run by a private events company",
      "Veterans Park beside Village Hall, with a waterfall, an amphitheater and a cafe",
      "The county's 772-acre Royal Palm Beach Pines Natural Area, with four hiking trails, open sunrise to sunset",
      "Preservation Park, 82.7 acres, with pickleball courts and a skate arena",
      "Four Village dog parks: Commons Park, Homeplace Park, Pine Road Park and Todd A. Robiner Park"
    ],
    subNeighborhoods: [
      {
        "name": "The Willows",
        "description": "Central Village around Royal Palm Beach and Okeechobee Boulevards, with bird-named streets. County records show homes from the early 1970s."
      },
      {
        "name": "La Mancha",
        "description": "North of Okeechobee Boulevard, along La Mancha Avenue, with Spanish-named streets. Todd A. Robiner Park is on La Mancha Avenue."
      },
      {
        "name": "Counterpoint Estates",
        "description": "South-central Village between Southern and Okeechobee Boulevards, platted in fourteen sections from 1977 to 1993, with operetta-named streets."
      },
      {
        "name": "Crestwood (Units 1-4)",
        "description": "The long-standing neighborhood on the middle stretch of Crestwood Boulevard, with county records from the early 1980s into the 2000s."
      },
      {
        "name": "Madison Green",
        "description": "A planned community from the early 2000s around the Okeechobee, Crestwood and Saratoga Boulevard area. Madison Green Country Club is at 2001 Crestwood Boulevard North."
      },
      {
        "name": "Saratoga at Royal Palm",
        "description": "Around Saratoga Boulevard on the west side, platted in five sections, with homes from the late 1980s into the early 2000s."
      },
      {
        "name": "BellaSera",
        "description": "Lennar's gated, master-planned community at 980 Crestwood Boulevard North, recorded by the county as Crestwood North. The Village's planning records show 385 single-family homes on about 154 acres."
      },
      {
        "name": "PortoSol",
        "description": "About 500 single-family homes near State Road 7, north of Okeechobee Boulevard, built from roughly 2008 to 2015. Minto Communities is the developer."
      },
      {
        "name": "Anthony Groves (Victoria Grove)",
        "description": "Early-2000s homes along Southern Boulevard in the southeast Village. The recorded plat is Anthony Groves and the street is Victoria Grove Boulevard."
      },
      {
        "name": "Bella Terra",
        "description": "An early-2000s planned community in the southeast, around Venice Boulevard and Tuscany Drive."
      }
    ],
    dining: [
      "Brass Ring Pub, 10998 Okeechobee Boulevard: a pub and sports bar with darts, a pool table and a jukebox",
      "Domenic's & Vinnie's, 11452 Okeechobee Boulevard: Connecticut-style pizza and scratch-made Italian, with a full bar",
      "The Original Mario The Baker, 1007 N State Road 7: traditional Neapolitan dishes and pizza",
      "Asador Patagonia, 675 Royal Palm Beach Boulevard: an Argentinian steakhouse open since 2013, with charcoal cooking and a waterfront tiki bar",
      "Peppermint Thai & Sushi, 11328 Okeechobee Boulevard: a family-owned Thai and Japanese kitchen",
    ],
    outdoorActivities: [
      "Commons Park & Sporting Center: lake loop, kayak launch, splash fountain, disc golf and a dog park",
      "Royal Palm Beach Pines Natural Area (Palm Beach County): 772 acres of pine flatwoods with four hiking trails",
      "Preservation Park: pickleball, a skate arena and a soccer complex",
      "Homeplace Park: kayak launch, fishing dock and dog park",
      "Lindsay Ewing Park: the Village's cricket fields",
      "Madison Green Country Club: golf, open to the public per its own site",
      "Calypso Bay Waterpark, inside the county's Seminole Palms Park: a seasonal waterpark"
    ],
    popularNeighborhoods: ['The Willows', 'La Mancha', 'Counterpoint Estates', 'Madison Green', 'PortoSol', 'BellaSera'],
    keyLinks: [
      {
        "label": "Village of Royal Palm Beach",
        "url": "https://www.royalpalmbeachfl.gov",
        "category": "City Resources"
      },
      {
        "label": "Village calendar",
        "url": "https://www.royalpalmbeachfl.gov/calendar.aspx",
        "category": "City Resources"
      },
      {
        "label": "Village parks directory",
        "url": "https://www.royalpalmbeachfl.gov/434/3982/Park-Locations-Amenities",
        "category": "Parks & Recreation"
      },
      {
        "label": "Commons Park & Sporting Center",
        "url": "https://www.royalpalmbeachfl.gov/554/Commons-Park-Sporting-Center",
        "category": "Parks & Recreation"
      },
      {
        "label": "Royal Palm Beach Pines Natural Area",
        "url": "https://discover.pbc.gov/erm/NaturalAreas/Royal-Palm-Beach-Pines.aspx",
        "category": "Parks & Nature"
      },
      {
        "label": "Royal Palm Beach Green Market",
        "url": "https://www.rpbgreenmarket.com/",
        "category": "Markets & Events"
      },
      {
        "label": "Palm Beach County Property Appraiser",
        "url": "https://pbcpao.gov",
        "category": "Property Records"
      }
    ],
    quickFacts: [
      { label: 'Type', value: 'Village, incorporated 1959' },
      { label: 'Housing', value: 'Detached houses in established, corridor and planned communities, plus some attached housing' },
      { label: 'Parks', value: '20 Village parks, plus county natural areas nearby' },
      { label: 'Character', value: 'Inland, car-oriented, park-centered' },
    ],
    highlights: [
      "A more attainable Palm Beach County choice: the Census median owner-occupied home value for 2020 to 2024 is $437,700, against $599,400 in Wellington",
      "Three kinds of community: established central streets, the Crestwood Boulevard corridor, and newer planned communities",
      "Twenty Village parks, with a 19-acre lake loop at Commons Park",
      "A county pine preserve, a Saturday market and Wellington next door",
      "Not coastal, not walkable and not a nightlife district, by design"
    ],
    hasMembershipCommunities: false,
    photos: [
    ],
    savedSearches: [
      { label: 'Single-Family Homes', sublabel: 'All price ranges', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Royal%20Palm%20Beach&s[locations][0][state]=FL&s[propertyTypes][0]=house&s[minPrice]=400000' },
      { label: 'Condos & Townhomes', sublabel: 'Low-maintenance living', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Royal%20Palm%20Beach&s[locations][0][state]=FL&s[propertyTypes][0]=condo&s[propertyTypes][1]=townhouse&s[minPrice]=400000' },
      { label: 'Country Club & Membership', sublabel: 'Golf & private club communities', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Royal%20Palm%20Beach&s[locations][0][state]=FL&s[amenities][0]=sa_rapb_membership_required&s[minPrice]=400000' },
      { label: 'New Construction', sublabel: 'Builder-new homes', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Royal%20Palm%20Beach&s[locations][0][state]=FL&s[amenities][0]=sa_new_construction&s[minPrice]=400000' },
      { label: 'Gated Communities', sublabel: 'Private & guard-gated', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Royal%20Palm%20Beach&s[locations][0][state]=FL&s[amenities][0]=sa_gated_community&s[minPrice]=400000' },
      { label: 'Price Reductions', sublabel: 'Recently reduced listings', url: 'https://search.doyouneedahome.com/search?s[orderBy]=priceReductionDate%2Cdesc&s[page]=1&s[locations][0][city]=Royal%20Palm%20Beach&s[locations][0][state]=FL&s[minPrice]=400000' },
    ],
    lat: 26.7076, lng: -80.2262,
    dateModified: '2026-10-15',
  },
  {
    slug: 'palm-beach',
    name: 'Palm Beach',
    type: 'City',
    region: 'Barrier Island',
    description: 'One of the most sought-after addresses in the world — a barrier island of oceanfront estates, historic private clubs, Worth Avenue luxury, and a timeless way of life that exists nowhere else in Florida.',
    sisterSite: {
      eyebrow: 'Across the Bridge',
      heading: 'Luxury Condos on the West Side',
      intro: 'Across the Intracoastal, West Palm\'s new generation of luxury towers offers island views at mainland prices, five minutes from Worth Avenue.',
      links: [
        { label: 'West Palm Beach Luxury Condos', sublabel: 'The Bristol, South Flagler House & more', url: 'https://www.condowpb.com/west-palm-beach-luxury-condos' },
        { label: 'The Bristol', sublabel: 'The tower that started the new era', url: 'https://www.condowpb.com/buildings/the-bristol' },
      ],
    },
    overview:
      'Palm Beach is not a market — it is an institution. This 14-mile barrier island has been a landmark address for over a century. Oceanfront estates with direct Atlantic frontage. Ocean-to-lake properties that span the full width of the island. Historic Mediterranean Revival architecture designed by Addison Mizner. Worth Avenue — one of the world\'s great luxury shopping streets, in the same tier as Rodeo Drive and Fifth Avenue.\n\nThe private clubs — The Breakers, Bath & Tennis Club, Everglades Club, Sailfish Club, and Mar-a-Lago — define the social fabric here in a way that is entirely unique to Palm Beach. Membership in these institutions is its own currency. The real estate market operates on its own logic: inventory is scarce by design, off-market transactions are common, and prices reflect not just the property but the address. Inventory is limited and off-market transactions are common, so representation and access matter more here than in a typical search. That is where our team can help.',
    lifestyle: 'Palm Beach is a global luxury market, routinely compared against Greenwich, Beverly Hills, and Aspen by buyers shopping at the highest price tier. What distinguishes the island is its inventory: landmarked historic estates, oceanfront and lakefront parcels that cannot be replicated, and a level of privacy that comes from strict zoning and limited land. The pace here is deliberately unhurried. Worth Avenue on a Tuesday morning. Lunch at Café Boulud. A round at The Breakers. Sunday brunch at Taboo. The lifestyle is refined, private, and insulated from the noise of the mainland in a way that cannot be replicated. Even West Palm Beach — three minutes across the Intracoastal — feels like a different world.',
    localLoves: [
      'Worth Avenue — four blocks of Hermès, Gucci, Cartier, independent galleries, and acclaimed dining',
      'The Breakers — one of the great historic resort hotels in America, open to members and guests year-round',
      'Café Boulud Palm Beach — Daniel Boulud\'s flagship Florida restaurant inside The Brazilian Court hotel',
      'Palm Beach Bicycle Trail — a scenic 10-mile ride along the island\'s residential streets and oceanfront',
      'Society of the Four Arts — world-class exhibitions, lectures, concerts, and a botanical garden on the island',
      'Palm Beach Lake Trail — the Intracoastal waterfront walking and cycling path with views of West Palm Beach skyline',
      'Taboo Restaurant — a Palm Beach institution for lunch and people-watching, beloved by residents for decades',
      'Phipps Ocean Park — the island\'s quiet public beach, tucked away from the tourist footprint',
    ],
    subNeighborhoods: [
      { name: 'In-Town Palm Beach', description: 'The heart of the island — walking distance to Worth Avenue, The Breakers, and the private clubs. Condos, townhomes, and historic single-family homes in the most walkable section of the island.' },
      { name: 'Estate Section', description: 'Oceanfront and ocean-to-lake estates on the island\'s widest lots, Addison Mizner and John Volk historic architecture, and the highest concentration of landmark properties in the county.' },
      { name: 'North End', description: 'A quieter, more residential stretch of the island with larger lots, mature landscaping, and a privacy-first character favored by long-term island residents.' },
      { name: 'Midtown', description: 'Between Worth Avenue and the Estate Section — a mix of luxury condos, renovated single-family homes, and one of the most walkable stretches of the island.' },
      { name: 'Manalapan', description: 'Just south of Palm Beach — an ultra-exclusive incorporated town with some of the most significant oceanfront and lakefront estate properties on the entire barrier island. Limited inventory, extreme privacy.' },
      { name: 'El Brillo / El Vedado', description: 'Quiet mid-island streets with historic single-family homes, generous setbacks, and a residential character that longtime owners fiercely protect.' },
    ],
    dining: [
      'Café Boulud — Daniel Boulud\'s acclaimed restaurant inside The Brazilian Court, the finest dining on the island',
      'Flagler Steakhouse — The Breakers\' landmark steakhouse, exceptional for a special occasion',
      'Taboo — the quintessential Palm Beach lunch spot, a genuine island institution',
      'Renato\'s — romantic Italian in a courtyard off Worth Avenue, beloved by longtime residents',
      'Bice — Northern Italian on Worth Avenue, a perennial favorite with the club set',
      'Sant Ambroeus — New York transplant that found a natural home on the island, perfect for breakfast',
      'Honor Bar — casual luxury, great for a quick lunch or early dinner in a relaxed setting',
      'Buccan — creative American cuisine, one of the most consistently celebrated kitchens on the island',
    ],
    outdoorActivities: [
      'Palm Beach Bicycle Trail — 10 miles along the island\'s streets, a resident daily ritual',
      'Palm Beach Lake Trail — Intracoastal waterfront walk with panoramic views of West Palm skyline',
      'Phipps Ocean Park — quiet public beach access on the Atlantic, well-maintained and uncrowded',
      'The Breakers Beach Club — oceanfront access for members and hotel guests',
      'Bath & Tennis Club — private ocean and pool facilities for members',
      'Intracoastal sailing and boating — several marinas accessible just across the bridges in West Palm',
      'Palm Beach Par 3 Golf Course — public oceanfront course with some of the most scenic holes in Florida',
      'Bradley Park & Phipps Park — island green spaces for walking, tennis, and community events',
    ],
    schoolOverview: 'Palm Beach island has limited public school options given its small permanent population, and several private schools are minutes away across the bridges. Palm Beach Day Academy, on the island, serves PK–8. Cardinal Newman High School, Oxbridge Academy, and Dreyfoos School of the Arts are all accessible via the bridges. Buyers should contact each school directly regarding enrollment and tuition.',
    schoolList: [
      {
        category: 'On-Island Private',
        schools: [
          { name: 'Palm Beach Day Academy — PK–8, the island\'s premier private school', url: 'https://www.pbda.org' },
        ],
      },
      {
        category: 'Nearby Private Schools (West Palm Beach)',
        schools: [
          { name: 'Cardinal Newman High School', url: 'https://www.cardinalnewman.com' },
          { name: 'Oxbridge Academy', url: 'https://www.oxbridgeacademy.org' },
          { name: 'Dreyfoos School of the Arts (magnet)', url: 'https://www.dreyfoos.com' },
          { name: 'Rosarian Academy (PK–8)', url: 'https://www.rosarian.org' },
        ],
      },
    ],
    hospitals: [
      { name: 'Good Samaritan Medical Center', url: 'https://www.goodsamaritanmc.com', note: 'Level II trauma center — 5 minutes across the Middle Bridge in West Palm Beach' },
      { name: 'St. Mary\'s Medical Center', url: 'https://www.stmarysmc.com', note: 'Full-service — downtown West Palm Beach, 5–7 minutes via bridge' },
      { name: 'Cleveland Clinic — Palm Beach', url: 'https://my.clevelandclinic.org', note: 'Outpatient specialty care — West Palm Beach' },
    ],
    commuteTimes: [
      { destination: 'West Palm Beach', time: '3–5 min' },
      { destination: 'DJT Airport', time: '10–12 min' },
      { destination: 'Brightline Station (WPB)', time: '7–10 min' },
      { destination: 'Boca Raton', time: '40 min' },
      { destination: 'Fort Lauderdale Airport (FLL)', time: '55 min' },
      { destination: 'Miami', time: '1 hr 15 min' },
    ],
    linkedNeighborhoods: [],
    priceRanges: [
      { type: 'Condos & Co-ops', range: '$800K – $6M+', minPrice: 800000, propertyTypes: ['condo'] },
      { type: 'Single-Family Homes (In-Town)', range: '$3M – $15M+', minPrice: 3000000, propertyTypes: ['house'] },
      { type: 'Estate Section Homes', range: '$10M – $50M+', minPrice: 10000000, propertyTypes: ['house'] },
      { type: 'Ocean-to-Lake Estate Properties', range: '$20M – $100M+', minPrice: 20000000, propertyTypes: ['house'], amenities: ['sa_has_waterfront_ocean'] },
      { type: 'Manalapan Estates', range: '$8M – $60M+', minPrice: 8000000, propertyTypes: ['house'] },
    ],
    highlights: [
      'Worth Avenue is one of the world\'s great luxury shopping streets — in the same tier as Rodeo Drive and Fifth Avenue',
      'The Breakers, Bath & Tennis Club, Everglades Club, and Sailfish Club define a private social world found nowhere else in Florida',
      'Ocean-to-lake lot configurations on the Estate Section are unique in all of the United States — direct Atlantic frontage with Intracoastal access on the same parcel',
      'Addison Mizner\'s Mediterranean Revival architecture gives the island a historic character unlike any other Florida destination',
      'Palm Beach Day Academy serves the island\'s families PK–8 — one of the most respected private schools in South Florida',
      'The island\'s 14-mile length and strict zoning ensure density never increases — scarcity is permanent and structural',
      'Off-market transactions are common at the highest price points — relationships and local knowledge determine access',
      'DJT Airport is 10–12 minutes away — one of the easiest major-airport commutes of any ultra-luxury market in the country',
    ],
    keyLinks: [
      { label: 'Worth Avenue Association', url: 'https://www.worth-avenue.com', category: 'Shopping & Lifestyle' },
      { label: 'The Breakers Palm Beach', url: 'https://www.thebreakers.com', category: 'Lifestyle & Dining' },
      { label: 'Café Boulud Palm Beach', url: 'https://www.cafeboulud.com/palmbeach', category: 'Dining' },
      { label: 'Buccan Restaurant', url: 'https://www.buccanpalmbeach.com', category: 'Dining' },
      { label: 'Society of the Four Arts', url: 'https://www.fourarts.org', category: 'Arts & Culture' },
      { label: 'Flagler Museum (Whitehall)', url: 'https://www.flaglermuseum.us', category: 'Arts & Culture' },
      { label: 'Palm Beach Par 3 Golf Course', url: 'https://www.palmbeachpar3.com', category: 'Golf & Recreation' },
      { label: 'Palm Beach Bicycle Trail', url: 'https://www.townofpalmbeach.com', category: 'Parks & Recreation' },
      { label: 'Palm Beach Day Academy', url: 'https://www.pbda.org', category: 'Education' },
      { label: 'Good Samaritan Medical Center', url: 'https://www.goodsamaritanmc.com', category: 'Healthcare' },
      { label: 'Town of Palm Beach — Official Site', url: 'https://www.townofpalmbeach.com', category: 'City Resources' },
    ],
    quickFacts: [
      { label: 'Market focus', value: 'Ocean-to-lake estates, historic landmark homes, ultra-luxury condos, barrier island exclusivity' },
      { label: 'Key advantage', value: 'Permanent scarcity — the island cannot grow, density is fixed, and prestige compounds over time' },
      { label: 'Best for', value: 'Oceanfront and lakefront estates, landmarked historic architecture, Worth Avenue, private clubs, the highest price tier in Palm Beach County' },
      { label: 'Standout feature', value: 'The only market in Florida where the address itself is the asset — Worth Avenue, the private clubs, and the Estate Section are globally recognized' },
    ],
    hasMembershipCommunities: true,
    popularNeighborhoods: ['Estate Section', 'In-Town', 'North End', 'Midtown', 'Manalapan', 'El Brillo Way'],
    photos: [
      '/images/palm-beach/palm-beach-001.jpeg',
      '/images/palm-beach/lifestyle-008.jpeg',
      '/images/palm-beach/lifestyle-002.jpeg',
      '/images/palm-beach/lifestyle-006.jpeg',
      '/images/palm-beach/lifestyle-004.jpeg',
      '/images/palm-beach/worth-ave-clock-tower.jpg',
      '/images/west-palm-beach/flagler-museum-2022-001.jpg',
      '/images/palm-beach/lifestyle-001.jpeg',
      '/images/palm-beach/lifestyle-003.jpeg',
      '/images/palm-beach/lifestyle-005.jpeg',
      '/images/palm-beach/lifestyle-007.jpeg',
    ],
    savedSearches: [
      { label: 'Condos', sublabel: 'All condo listings', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Palm%20Beach&s[locations][0][state]=FL&s[propertyTypes][0]=condo&s[minPrice]=400000' },
      { label: 'Oceanfront Condos', sublabel: 'Direct ocean views', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Palm%20Beach&s[locations][0][state]=FL&s[propertyTypes][0]=condo&s[amenities][0]=sa_has_waterfront_ocean&s[minPrice]=400000' },
      { label: 'Oceanfront Homes', sublabel: 'Single-family on the ocean', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Palm%20Beach&s[locations][0][state]=FL&s[propertyTypes][0]=house&s[amenities][0]=sa_has_waterfront_ocean&s[minPrice]=400000' },
      { label: 'Country Club & Membership', sublabel: 'Private club communities', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Palm%20Beach&s[locations][0][state]=FL&s[amenities][0]=sa_rapb_membership_required&s[minPrice]=400000' },
      { label: 'Waterfront Homes', sublabel: 'Intracoastal & waterfront', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Palm%20Beach&s[locations][0][state]=FL&s[propertyTypes][0]=house&s[amenities][0]=sa_has_waterfront&s[minPrice]=400000' },
      { label: 'Price Reductions', sublabel: 'Recently reduced listings', url: 'https://search.doyouneedahome.com/search?s[orderBy]=priceReductionDate%2Cdesc&s[page]=1&s[locations][0][city]=Palm%20Beach&s[locations][0][state]=FL&s[minPrice]=400000' },
    ],
    lat: 26.7056, lng: -80.0364,
  },
  {
    slug: 'loxahatchee',
    name: 'Loxahatchee',
    type: 'City',
    region: 'Western Palm Beach County',
    description: 'Wide-open acreage, horse-friendly zoning, and a rural Florida lifestyle with no HOA — minutes from Wellington\'s equestrian world and the western county\'s expanding amenities.',
    metaTitle: 'Loxahatchee, FL Real Estate | Palm Beach County Acreage & Land',
    metaDescription: 'Loxahatchee is a rural, horse-friendly part of Palm Beach County, FL — wide-open acreage, no HOA, and land minutes from Wellington\'s equestrian world.',
    overview:
      'Loxahatchee is the rural counterpoint to the rest of Palm Beach County — a place where multi-acre parcels, horse barns, and unpaved driveways coexist with proximity to Wellington, Royal Palm Beach, and every county amenity. The community is unincorporated, mostly HOA-free, and zoned for residential agricultural use, meaning buyers can bring horses, keep goats, build a barn, or simply spread out on a few acres of high-and-dry Florida land without asking permission from a community association.\n\nThe Loxahatchee area has been steadily gaining value as Palm Beach County\'s western edge develops — new commercial corridors, improved road infrastructure, and the overflow of buyers from Wellington and Royal Palm Beach who want more land at a better price point. For buyers who specifically want space — a five-acre spread with a separate guest cottage, an equestrian property with a regulation dressage arena, or simply a half-acre to plant a garden and park three vehicles — Loxahatchee delivers what the rest of the county cannot. The Arthur R. Marshall Loxahatchee National Wildlife Refuge borders the community\'s eastern edge, giving residents 147,000 acres of protected Everglades headwaters as a backyard wilderness.',
    // The page's biggest search demand by a distance is people asking which
    // county Loxahatchee is in — roughly 320 impressions a month across
    // "what county is loxahatchee fl in", "loxahatchee fl county" and
    // "is loxahatchee in palm beach county", every one of them landing here at
    // position 8–10 with zero clicks. Answering it plainly and high on the page
    // is the whole point of this section.
    placeNotes: [
      {
        heading: 'Which county is Loxahatchee in?',
        body: 'Loxahatchee is in Palm Beach County, Florida. It sits in the county\'s western reaches, inland from West Palm Beach and directly north of Wellington, and everything here — property taxes, school assignments, permitting, and the Property Appraiser record on your parcel — runs through Palm Beach County. Despite the rural character and the distance from the coast, a Loxahatchee address is as much a Palm Beach County address as one in Boca Raton or Jupiter.',
      },
      {
        heading: 'Loxahatchee, Loxahatchee Groves, and The Acreage are three different things',
        body: '"Loxahatchee" is primarily a postal designation. The ZIP code 33470 is labelled Loxahatchee, and it blankets a large stretch of unincorporated western Palm Beach County — which is why so many homes carry a Loxahatchee mailing address without being in any place called Loxahatchee. The Acreage is the large unincorporated residential area that makes up most of that ZIP: 1.25-acre-and-up parcels, residential-agricultural zoning, and almost no HOAs. Loxahatchee Groves is different again — it is a genuinely incorporated town with its own council, its own rules, and its own boundaries, immediately south of The Acreage. All three sit inside Palm Beach County.',
      },
      {
        heading: 'Why the naming causes so much confusion',
        body: 'Three things collide. First, the postal address rarely matches the place: buyers tour a home in The Acreage, see "Loxahatchee, FL 33470" on the listing, and reasonably assume that is the town. Second, an unincorporated area has no welcome sign and no municipal boundary a map can show you, so the edges feel arbitrary. Third, the Loxahatchee name is attached to landmarks that are nowhere near here — the Loxahatchee River runs through Jupiter, twenty-five miles northeast, while the Arthur R. Marshall Loxahatchee National Wildlife Refuge sits along the eastern edge of this area. When you are comparing listings, the practical questions are which parcel you are buying, what its zoning allows, and whether it falls inside the Town of Loxahatchee Groves — not what the mailing address says.',
        links: [
          { label: 'Loxahatchee homes & acreage', href: '/communities/loxahatchee' },
          { label: 'Best neighborhoods in Loxahatchee', href: '/blog/best-neighborhoods-in-loxahatchee-florida' },
          { label: 'Westlake — the new city next door', href: '/communities/westlake' },
          { label: 'Royal Palm Beach', href: '/communities/royal-palm-beach' },
          { label: 'Wellington', href: '/communities/wellington' },
        ],
      },
    ],
    faqs: [
      {
        q: 'What county is Loxahatchee, FL in?',
        a: 'Loxahatchee is in Palm Beach County, Florida. It lies in the western part of the county, north of Wellington and west of Royal Palm Beach, roughly 30 to 35 minutes inland from West Palm Beach.',
      },
      {
        q: 'Is Loxahatchee in Palm Beach County?',
        a: 'Yes. Loxahatchee, The Acreage, and the Town of Loxahatchee Groves are all within Palm Beach County. None of them are in Martin County or Broward County, though the rural setting leads people to assume otherwise.',
      },
      {
        q: 'Is Loxahatchee a city?',
        a: 'Not in the usual sense. "Loxahatchee" is mainly a postal designation for ZIP code 33470, covering a large unincorporated area of western Palm Beach County. Loxahatchee Groves, just to the south, is a separately incorporated town. Most homes with a Loxahatchee mailing address are in unincorporated county territory rather than inside any municipality.',
      },
      {
        q: 'What is the difference between Loxahatchee and The Acreage?',
        a: 'The Acreage is the large unincorporated residential community that makes up most of the 33470 ZIP code — parcels generally starting at 1.25 acres, residential-agricultural zoning, and very few homeowner associations. "Loxahatchee" is the postal name applied to that ZIP, so a home in The Acreage almost always shows a Loxahatchee address. In everyday conversation locals use the two names interchangeably.',
      },
      {
        q: 'Why does my address say Loxahatchee when I do not live in Loxahatchee Groves?',
        a: 'Because postal boundaries and municipal boundaries are set by different bodies and do not line up. The Postal Service assigns 33470 the Loxahatchee name across a wide unincorporated area, while the Town of Loxahatchee Groves is a much smaller incorporated municipality within the same region. Your mailing address reflects the ZIP code, not the jurisdiction your property actually sits in.',
      },
      {
        q: 'Do homes in Loxahatchee have HOAs?',
        a: 'Most do not. The absence of a homeowners association across much of The Acreage is one of the main reasons buyers come here — it is what allows horses, barns, workshops, RV and boat parking, and additional structures on the same parcel. A handful of newer platted subdivisions in the area do have associations, so confirm on any specific property before you write an offer.',
      },
      {
        q: 'Can you keep horses in Loxahatchee?',
        a: 'On most parcels, yes. Residential-agricultural zoning throughout much of the area permits horses and other livestock, along with barns and outbuildings, subject to Palm Beach County rules on parcel size and setbacks. This is the practical reason Loxahatchee acreage trades at a fraction of comparable equestrian property in Wellington, fifteen minutes south.',
      },
    ],
    lifestyle: 'Loxahatchee is defined by land and zoning rather than amenities: parcels commonly start at 1.25 acres, agricultural and equestrian zoning permits barns, livestock, coops, and outbuildings, and most properties sit outside any HOA. It offers equestrian acreage at a fraction of Wellington pricing, room for gardens and workshops, and land in the path of western county growth. The lifestyle is decidedly low-key and self-directed — neighbors wave from trucks, local feed stores are still part of daily commerce, and the evening quiet is genuine. Wellington\'s polo season, Royal Palm Beach\'s parks, and Lion Country Safari are all within 15 minutes.',
    localLoves: [
      'Arthur R. Marshall Loxahatchee National Wildlife Refuge — 147,000 acres of Everglades headwaters with hiking, kayaking, and exceptional birding',
      'Wellington\'s International Polo Club — world-class polo season January–April, 15 minutes away',
      'Palm Beach International Equestrian Center — one of the top show jumping venues in North America, in neighboring Wellington',
      'Lion Country Safari — 10 minutes east, a drive-through safari park and South Florida institution',
      'Royal Palm Beach Commons Park — the county\'s best western-county public park, 10 minutes east',
      'Riverbend Park — kayak launch on the Loxahatchee River, 20 minutes north near Jupiter',
      'Southern States / Publix / major western county retail — 10–15 minutes east in Royal Palm Beach',
      'Genuine dark skies at night — one of the few communities in the county with true rural darkness',
    ],
    subNeighborhoods: [
      { name: 'The Acreage (Unincorporated)', description: 'The primary residential area — a patchwork of 1.25-acre to 5-acre parcels with residential-agricultural zoning. No HOA, horse-friendly, and the defining character of the Loxahatchee market.' },
      { name: 'Loxahatchee Groves', description: 'A small incorporated town just south — known for 1-acre lots, a more organized road grid, and a slightly more suburban character while retaining the no-HOA rural ethos.' },
      { name: 'Southern Reaches / Pahokee Road Corridor', description: 'Larger parcels and working agricultural tracts on the community\'s southern edge — the most rural and affordable segment, often appealing to buyers wanting 5+ acres or equestrian compound configurations.' },
    ],
    dining: [
      'Local dining options are limited within Loxahatchee — Royal Palm Beach (10 min) and Wellington (15 min) provide the full dining corridor',
      'Duffy\'s Sports Grill (Royal Palm Beach) — popular casual dining 10 minutes east',
      'Wellington Green mall — Capital Grille, Bonefish Grill, and 20+ options 15 min south',
      'Old Ranch Road local spots — small community restaurants and diners within the area',
      'Produce stands along Southern Boulevard — fresh local tomatoes, citrus, and seasonal vegetables year-round',
    ],
    outdoorActivities: [
      'Arthur R. Marshall Loxahatchee NWR — hiking, kayaking, bass fishing, and extraordinary birding on 147,000 acres',
      'Equestrian riding — private acreage trails throughout the community and connections to Sunshine State Trail',
      'Riverbend Park (Jupiter) — kayak the Loxahatchee River headwaters 20 min north',
      'Lion Country Safari — open-drive wildlife preserve, 10 minutes east',
      'Wellington Environmental Preserve — 679 acres of wetland trails 15 min south',
      'Bass fishing — canals and retention ponds throughout the Acreage are popular with largemouth bass anglers',
      'Star-gazing — one of the darkest residential skies in Palm Beach County',
      'Wellington International — world-class equestrian show jumping January–April, 15 min',
    ],
    schoolOverview: 'Loxahatchee students attend Palm Beach County schools in the Royal Palm Beach / Wellington pyramid. The county has added school capacity on the western side as the population has grown, and private options are available in Royal Palm Beach and Wellington. Because this area is still developing, buyers should confirm current attendance assignments with the district.',
    schoolList: [
      {
        category: 'Public Schools',
        schools: [
          { name: 'Acreage Pines Elementary School', url: 'https://www.palmbeachschools.org/ape' },
          { name: 'Western Pines Community Middle School', url: 'https://www.palmbeachschools.org/wpc' },
          { name: 'Seminole Ridge Community High School', url: 'https://www.palmbeachschools.org/src' },
          { name: 'Wellington High School (alternative assignment)', url: 'https://www.palmbeachschools.org/whs' },
        ],
      },
      {
        category: 'Private Schools (Nearby)',
        schools: [
          { name: 'The King\'s Academy (West Palm Beach)', url: 'https://www.tka.net' },
          { name: 'Wellington Christian School', url: 'https://www.wellingtonchristian.org' },
        ],
      },
    ],
    hospitals: [
      { name: 'Wellington Regional Medical Center', url: 'https://www.wellingtonregional.com', note: 'Full-service hospital — 20 minutes south in Wellington' },
      { name: 'JFK Medical Center', url: 'https://www.jfkmc.com', note: 'Full-service — 25 minutes east in Atlantis' },
      { name: 'Palm Beach Gardens Medical Center', url: 'https://www.pbgmc.com', note: 'Full-service — 30 minutes northeast' },
    ],
    commuteTimes: [
      { destination: 'Royal Palm Beach', time: '10 min' },
      { destination: 'Wellington', time: '15 min' },
      { destination: 'West Palm Beach', time: '35 min' },
      { destination: 'DJT Airport', time: '40 min' },
      { destination: 'Palm Beach Gardens', time: '35 min' },
      { destination: 'Fort Lauderdale', time: '60 min' },
    ],
    linkedNeighborhoods: [],
    priceRanges: [
      { type: 'Acreage Lots (1–2.5 acres)', range: '$400K – $800K', minPrice: 400000, maxPrice: 800000 },
      { type: 'Ranch-Style Homes on Acreage', range: '$550K – $1.2M', minPrice: 550000, maxPrice: 1200000, propertyTypes: ['house'] },
      { type: 'Equestrian Estates (3–10 acres)', range: '$900K – $3M+', minPrice: 900000, propertyTypes: ['house'] },
    ],
    highlights: [
      'No HOA in most of the Acreage — horses, barns, chickens, RVs, and additional structures allowed on your land without community approval',
      'Arthur R. Marshall Loxahatchee National Wildlife Refuge borders the eastern edge — 147,000 acres of Everglades headwaters as your backyard',
      'Wellington\'s equestrian world is 15 minutes away — International Polo Club and Palm Beach International Equestrian Center are world-class venues',
      'One of the last large rural communities in Palm Beach County at accessible price points — acreage here is genuinely scarce elsewhere in the county',
      'Western county growth trajectory is real — infrastructure investment and population growth are pushing values upward steadily',
      'Lion Country Safari — one of South Florida\'s most unique family attractions, 10 minutes east',
      'Dark skies, quiet roads, and a genuine rural character that the rest of Palm Beach County has long since lost',
      'Flexible zoning supports small agricultural operations, hobby farms, and multi-structure compounds on the same parcel',
    ],
    keyLinks: [
      { label: 'Arthur R. Marshall Loxahatchee NWR', url: 'https://www.fws.gov/refuge/arthur-r-marshall-loxahatchee', category: 'Parks & Nature' },
      { label: 'International Polo Club Palm Beach', url: 'https://www.internationalpoloclub.com', category: 'Sports & Entertainment' },
      { label: 'Palm Beach International Equestrian Center', url: 'https://www.pbiec.com', category: 'Sports & Entertainment' },
      { label: 'Lion Country Safari', url: 'https://www.lioncountrysafari.com', category: 'Attractions & Recreation' },
      { label: 'Wellington Environmental Preserve', url: 'https://discover.pbcgov.org/parks/pages/Wellington.aspx', category: 'Parks & Nature' },
      { label: 'Riverbend Park', url: 'https://discover.pbcgov.org/parks/pages/riverbend.aspx', category: 'Parks & Recreation' },
      { label: 'Wellington Regional Medical Center', url: 'https://www.wellingtonregional.com', category: 'Healthcare' },
      { label: 'Palm Beach County Property Appraiser', url: 'https://www.pbcgov.org/papa', category: 'City Resources' },
    ],
    quickFacts: [
      { label: 'Market focus', value: 'Residential-agricultural acreage, horse properties, hobby farms, no-HOA rural estates' },
      { label: 'Key advantage', value: 'The most land for the price in Palm Beach County — no HOA, horse-friendly zoning, and Wellington 15 minutes away' },
      { label: 'Best for', value: 'Acreage parcels from 1.25 acres, agricultural and equestrian zoning, non-HOA properties, outbuilding flexibility and lot privacy' },
      { label: 'Standout feature', value: 'Residential-agricultural zoning means you can have a horse barn, vegetable farm, RV, and guesthouse on the same parcel — impossible anywhere else in the county' },
    ],
    hasMembershipCommunities: false,
    popularNeighborhoods: ['The Acreage', 'Loxahatchee Groves', 'Southern Reaches'],
    photos: [],
    savedSearches: [
      { label: 'Single-Family Homes', sublabel: 'All price ranges', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Loxahatchee&s[locations][0][state]=FL&s[propertyTypes][0]=house&s[minPrice]=400000' },
      { label: 'Townhomes & Villas', sublabel: 'Low-maintenance living', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Loxahatchee&s[locations][0][state]=FL&s[propertyTypes][0]=townhouse&s[minPrice]=400000' },
      { label: 'New Construction', sublabel: 'Builder-new homes', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Loxahatchee&s[locations][0][state]=FL&s[amenities][0]=sa_new_construction&s[minPrice]=400000' },
      { label: 'Gated Communities', sublabel: 'Private & guard-gated', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Loxahatchee&s[locations][0][state]=FL&s[amenities][0]=sa_gated_community&s[minPrice]=400000' },
      { label: 'Price Reductions', sublabel: 'Recently reduced listings', url: 'https://search.doyouneedahome.com/search?s[orderBy]=priceReductionDate%2Cdesc&s[page]=1&s[locations][0][city]=Loxahatchee&s[locations][0][state]=FL&s[minPrice]=400000' },
    ],
    lat: 26.6779, lng: -80.2987,
  },
  {
    slug: 'juno-beach',
    name: 'Juno Beach',
    type: 'City',
    region: 'Northern Palm Beach County',
    description: 'A pristine, low-density barrier island town with some of the most beautiful uncrowded beaches in Florida — home to the world-renowned Loggerhead Marinelife Center and a coastal lifestyle that feels like it belongs to a different era.',
    metaTitle: 'Juno Beach, FL Real Estate | Oceanfront & Island Homes',
    metaDescription: 'Juno Beach, FL real estate — oceanfront condos and island homes near the Loggerhead Marinelife Center, in one of Florida\'s most pristine, low-density beach towns.',
    overview:
      'Juno Beach is one of the best-kept secrets in Palm Beach County. This small incorporated town sits on a barrier island between Jupiter to the north and Singer Island to the south — quiet, residential, and defined by the kind of natural beauty that most of coastal Florida lost decades ago. The beaches here are wide, clean, and uncrowded. The sea turtle nesting season from May through October is one of the most extraordinary natural events on the entire Florida coast. The Loggerhead Marinelife Center — one of the leading sea turtle rehabilitation hospitals in the world — calls Juno Beach home, and residents take genuine pride in that identity.\n\nThe real estate market reflects the town\'s character: low-density, limited inventory, and strong demand from buyers who specifically want to escape the density of Jupiter, Palm Beach Gardens, and Singer Island without sacrificing access to them. Condos with ocean views, single-family homes on quiet streets within walking distance of the water, and rare oceanfront estate properties make up the market. What Juno Beach offers that its neighbors cannot — complete quiet, extraordinary nature, and a community identity built around the beach and the sea turtles rather than nightlife or commerce. DiVosta released floorplans and pricing for The Dunes at Juno Beach in October 2026: three-story luxury townhomes with private elevators, with the Marlow from $1,549,990, the Saltwater from $1,675,990, and the Oakshore from $1,725,990.',
    lifestyle: 'Juno Beach is a small, low-density coastal town with uncrowded public beach access, oceanfront and Intracoastal condominiums, and no nightlife district. A large share of the housing stock is seasonal and second-home ownership. The social calendar here is organic — sunset walks, turtle walks in season, the Juno Beach Pier, morning coffee at a handful of local spots. It is a community that rewards the buyer who values quality over flash, and nature over nightlife. Everything else — Jupiter, Palm Beach Gardens, DJT Airport — is minutes away.',
    localLoves: [
      'Loggerhead Marinelife Center — world-class sea turtle hospital and research facility, open to the public year-round',
      'Sea turtle nesting season (May–October) — one of the most active loggerhead nesting beaches in the world',
      'Juno Beach Park — wide, quiet Atlantic beach with a pier, picnic pavilions, and some of the best sunrise views in the county',
      'Juno Beach Pier — fishing, watching the sunrise, and spotting dolphins from land',
      'Intracoastal kayaking and paddleboarding — easy launch access and calm water year-round',
      'Carlin Park (Jupiter) — 3 minutes north, full park facilities including beach, tennis, and picnic areas',
      'John D. MacArthur Beach State Park — 5 minutes south, pristine natural beach and snorkeling',
      'The quiet — Juno Beach is legitimately uncrowded on a Tuesday in February when Jupiter Beach is packed',
    ],
    subNeighborhoods: [
      { name: 'Juno Isles', description: 'An established neighborhood of single-family homes just west of A1A — generous lots, mature landscaping, and a short walk to the beach. One of the most popular addresses for buyers who want space and proximity to the water without oceanfront pricing.' },
      { name: 'Juno Landing', description: 'A quiet Intracoastal-adjacent neighborhood with canal access and a relaxed boating lifestyle. Popular with buyers who want water access on both sides of the island.' },
      { name: 'Ocean Trace', description: 'A small condo community directly on the ocean, with beachfront access in northern Palm Beach County.' },
      { name: 'Seminole Landing', description: 'An ultra-private estate enclave north of Juno Beach town center — large oceanfront and ocean-view lots with strict privacy and very limited turnover.' },
      { name: 'Juno Beach Oceanfront (A1A corridor)', description: 'The stretch of A1A through town with a mix of older oceanfront homes and small condo buildings — ground zero for buyers seeking direct Atlantic access at prices below Jupiter Island and Palm Beach.' },
    ],
    dining: [
      'Juno Beach Fish House — casual waterfront seafood, local favorite for fresh catches and relaxed atmosphere',
      'Lighthouse Grill at Carlin Park — beachside casual dining right on the sand at Jupiter\'s Carlin Park',
      'Guanabanas — iconic Jupiter waterfront dining 5 minutes north, worth the short drive for atmosphere alone',
      'Square Grouper (Jupiter) — world-famous waterfront tiki bar, 5 minutes north at the inlet',
      'The Riviera Beach and Singer Island corridor — a variety of casual waterfront options 10 minutes south',
      'Palm Beach Gardens dining corridor (PGA Blvd) — Capital Grille, Café Chardonnay, The Cooper — 15 minutes west',
      'Local coffee at Juno Beach Cafe — the morning ritual for half the town on any given day',
    ],
    outdoorActivities: [
      'Juno Beach Park — Atlantic beach access, fishing pier, pavilions, and lifeguards in season',
      'Loggerhead Marinelife Center — turtle walks in season (May–October), exhibits, and educational programs year-round',
      'John D. MacArthur Beach State Park — pristine natural beach, snorkeling on the reef, nature trails, and kayaking',
      'Carlin Park (Jupiter) — beach access, tennis, baseball, volleyball, and picnic facilities',
      'Intracoastal paddleboarding and kayaking — calm water, manatees in winter, dolphins year-round',
      'Juno Beach Pier fishing — one of the most productive fishing piers on the Palm Beach County coast',
      'Snorkeling at MacArthur Beach — natural reef close to shore, one of the best accessible snorkeling spots in the county',
      'Sunrise walks on the beach during turtle nesting season — a Juno Beach experience unlike anything else in Florida',
    ],
    schoolOverview: 'Juno Beach is served by Palm Beach County public schools within the Palm Beach Gardens school corridor. Jupiter High School and Palm Beach Gardens Community High School are the primary public options, and The Benjamin School is nearby for private education. Buyers should confirm attendance boundaries for a specific address with the district.',
    schoolList: [
      {
        category: 'Public Schools',
        schools: [
          { name: 'Lighthouse Elementary School', url: 'https://www.palmbeachschools.org/les' },
          { name: 'Independence Middle School', url: 'https://www.palmbeachschools.org/ims' },
          { name: 'William T. Dwyer High School — Palm Beach Gardens', url: 'https://www.palmbeachschools.org/wth' },
          { name: 'Jupiter High School — Jupiter, medical & engineering academies', url: 'https://www.palmbeachschools.org/jhs' },
        ],
      },
      {
        category: 'Private Schools',
        schools: [
          { name: 'The Benjamin School (Palm Beach Gardens)', url: 'https://www.thebenjaminschool.org' },
          { name: 'Jupiter Christian School', url: 'https://www.jupiterchristian.org' },
          { name: 'All Saints Catholic School (Jupiter)', url: 'https://allsaintsjupiter.org' },
        ],
      },
    ],
    hospitals: [
      { name: 'Jupiter Medical Center', url: 'https://www.jupitermed.com', note: 'Top-rated — 10 minutes north in Jupiter, ranked top 10% nationally' },
      { name: 'Palm Beach Gardens Medical Center', url: 'https://www.pbgmc.com', note: 'Full-service — 15 minutes west via PGA Blvd' },
    ],
    commuteTimes: [
      { destination: 'Jupiter', time: '8–10 min' },
      { destination: 'Palm Beach Gardens', time: '15 min' },
      { destination: 'DJT Airport', time: '20 min' },
      { destination: 'West Palm Beach', time: '25 min' },
      { destination: 'Boca Raton', time: '40 min' },
      { destination: 'Fort Lauderdale Airport (FLL)', time: '55 min' },
    ],
    priceRanges: [
      { type: 'Condos & Townhomes', range: '$450K – $1.1M', minPrice: 450000, maxPrice: 1100000, propertyTypes: ['condo', 'townhouse'] },
      { type: 'Single-Family Homes', range: '$800K – $2.5M', minPrice: 800000, propertyTypes: ['house'] },
      { type: 'Oceanfront Estates', range: '$2.5M – $10M+', minPrice: 2500000, propertyTypes: ['house'], amenities: ['sa_has_waterfront_ocean'] },
    ],
    highlights: [
      'Loggerhead Marinelife Center is one of the world\'s leading sea turtle hospitals — Juno Beach has one of the most active loggerhead nesting beaches on the planet',
      'Genuinely uncrowded beaches — low-density zoning and limited commercial development keep the town quiet in a way that simply cannot be replicated in larger markets',
      'John D. MacArthur Beach State Park delivers pristine natural beach and snorkeling minutes from residential Juno Beach',
      'Every major Palm Beach Gardens and Jupiter amenity is 10–15 minutes away — the quiet of Juno Beach does not mean giving up access',
      'DJT Airport is 20 minutes — one of the best airport commutes of any barrier island address in the county',
      'Jupiter Medical Center — one of the top-rated hospitals in Palm Beach County — is 10 minutes north',
      'Inventory is structurally limited — Juno Beach is built out and the town has resisted higher density, so listings are relatively few',
      'Sea turtle nesting season (May–October) is a genuine community event — residents take turtle walks, volunteer at Loggerhead, and celebrate the nesting season as a defining part of island identity',
    ],
    keyLinks: [
      { label: 'Loggerhead Marinelife Center', url: 'https://marinelife.org', category: 'Parks & Nature' },
      { label: 'Juno Beach Park', url: 'https://discover.pbcgov.org/parks/pages/JunoBeach.aspx', category: 'Parks & Nature' },
      { label: 'John D. MacArthur Beach State Park', url: 'https://www.floridastateparks.org/parks-and-trails/john-d-macarthur-beach-state-park', category: 'Parks & Nature' },
      { label: 'Carlin Park (Jupiter)', url: 'https://discover.pbcgov.org/parks/pages/Carlin.aspx', category: 'Parks & Nature' },
      { label: 'Guanabanas Restaurant', url: 'https://www.guanabanas.com', category: 'Dining' },
      { label: 'Square Grouper Tiki Bar', url: 'https://www.squaregrouper.net', category: 'Dining' },
      { label: 'Jupiter Medical Center', url: 'https://www.jupitermed.com', category: 'Healthcare' },
      { label: 'The Benjamin School', url: 'https://www.thebenjaminschool.org', category: 'Education' },
      { label: 'Town of Juno Beach — Official Site', url: 'https://www.jupiter.fl.us', category: 'City Resources' },
    ],
    quickFacts: [
      { label: 'Market focus', value: 'Oceanfront condos, single-family beach homes, rare estate properties — all low-density' },
      { label: 'Key advantage', value: 'The quietest, most natural barrier island in northern Palm Beach County — and it can never be overdeveloped' },
      { label: 'Best for', value: 'Uncrowded public beach access, oceanfront and Intracoastal condos, conservation land and the Juno Beach Pier, no nightlife district' },
      { label: 'Standout feature', value: 'Loggerhead Marinelife Center + active sea turtle nesting — the only place in Palm Beach County where the sea turtles are a genuine community identity' },
    ],
    hasMembershipCommunities: false,
    popularNeighborhoods: ['Juno Isles', 'Juno Landing', 'Ocean Trace', 'Seminole Landing', 'A1A Oceanfront Corridor'],
    linkedNeighborhoods: ['bay-colony', 'sea-oats'],
    photos: [
      '/images/juno-beach/juno-beach-005.jpg',
      '/images/juno-beach/juno-beach-021.jpg',
      '/images/juno-beach/juno-beach-002.jpg',
      '/images/juno-beach/juno-beach-009.jpg',
      '/images/juno-beach/juno-beach-036.jpg',
      '/images/juno-beach/juno-beach-070.jpg',
    ],
    savedSearches: [
      { label: 'Condos', sublabel: 'All condo listings', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Juno%20Beach&s[locations][0][state]=FL&s[propertyTypes][0]=condo&s[minPrice]=400000' },
      { label: 'Oceanfront Condos', sublabel: 'Direct ocean views', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Juno%20Beach&s[locations][0][state]=FL&s[propertyTypes][0]=condo&s[amenities][0]=sa_has_waterfront_ocean&s[minPrice]=400000' },
      { label: 'Waterfront Condos', sublabel: 'Intracoastal & waterway views', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Juno%20Beach&s[locations][0][state]=FL&s[propertyTypes][0]=condo&s[amenities][0]=sa_has_waterfront&s[minPrice]=400000' },
      { label: 'Oceanfront Homes', sublabel: 'Single-family on the ocean', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Juno%20Beach&s[locations][0][state]=FL&s[propertyTypes][0]=house&s[amenities][0]=sa_has_waterfront_ocean&s[minPrice]=400000' },
      { label: 'Waterfront Homes', sublabel: 'Single-family on the water', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Juno%20Beach&s[locations][0][state]=FL&s[propertyTypes][0]=house&s[amenities][0]=sa_has_waterfront&s[minPrice]=400000' },
      { label: 'Price Reductions', sublabel: 'Recently reduced listings', url: 'https://search.doyouneedahome.com/search?s[orderBy]=priceReductionDate%2Cdesc&s[page]=1&s[locations][0][city]=Juno%20Beach&s[locations][0][state]=FL&s[minPrice]=400000' },
    ],
    lat: 26.8787, lng: -80.0559,
  },
  {
    slug: 'north-palm-beach',
    name: 'North Palm Beach',
    type: 'City',
    region: 'Northern Palm Beach County',
    description: 'A charming waterfront village with a private marina, renovated country club, Intracoastal dining, and a low-density old-Florida character that buyers increasingly can\'t find anywhere else in Palm Beach County.',
    overview:
      'North Palm Beach is one of the most underappreciated villages in Palm Beach County. Tucked between Palm Beach Gardens to the north and Lake Park to the south, it sits directly on the Intracoastal Waterway with its own village marina, a Village-owned country club, and a waterfront setting that feels different from the planned communities dominating the rest of the county.\n\nThe village was incorporated in 1956 and built with a deliberate character — low-density, waterfront-focused, and community-oriented. Those values are written into the zoning and the culture. The North Palm Beach Country Club reopened after a full renovation with a new Jack Nicklaus–designed Signature golf course, new clubhouse, and resort-style pool — one of the best municipal club facilities in South Florida at resident rates. The village marina on the Intracoastal gives residents direct boating access to the Atlantic in minutes. Waterfront dining along Prosperity Farms Road and US-1 puts some of the county\'s best casual restaurants within walking distance. For buyers who want authenticity over amenity packages, and water access without paying Jupiter Island prices, North Palm Beach consistently delivers.',
    lifestyle: 'North Palm Beach is a village of established neighborhoods, where canal-front and Intracoastal frontage and dockage vary widely by property. The village owns and operates its own golf course and country club, and President Donald J. Trump International Airport (DJT) serves the area. The village character here is genuine — it has not been engineered by a developer. That\'s rare, and buyers who discover it tend to stay.',
    localLoves: [
      'North Palm Beach Country Club — Village-owned, with a Nicklaus Design course open to public play, a tennis center and a pool with membership categories',
      'Anchorage Park marina — walk-up kayak launch for anyone; the trailered boat ramp and boat storage are for residents with a permit',
      'Dining along US-1 and Northlake Boulevard — see our dining guide for named restaurants and access notes',
      'Anchorage Park — fishing piers, courts, dog parks and a kayak launch; the trailered boat ramp is resident-permit only',
      'Old Port Cove marina and waterfront — a quiet inlet with boat storage and one of the most scenic spots on the village waterfront',
      'John D. MacArthur Beach State Park — nearby state park with nature trails, a nature center and an entrance fee',
      'Juno Beach and Jupiter beaches — Atlantic beach access in neighboring municipalities',
      'Village Green Park — the heart of the village, community events, farmers market, and neighborhood life',
    ],
    subNeighborhoods: [
      { name: 'Old Port Cove', description: 'A distinctive Intracoastal community anchored by a full-service marina — waterfront condos, townhomes, and single-family homes with private dock access and a quiet boating community feel.' },
      { name: 'Prosperity Farms', description: 'The established residential backbone of the village — tree-lined streets, mid-century and ranch-style homes on generous lots, and a community character that has been quietly appreciated for decades.' },
      { name: 'Harbour Isles / Waterway', description: 'Canal-front homes with private docks directly off the Intracoastal — canal frontage with direct Intracoastal access — confirm dock rights, canal depth and bridge clearance for the specific address.' },
      { name: 'North Palm Beach Country Club Area', description: 'Single-family homes near the Village-owned country club with golf course, lake, and preserve views — homes near the club (confirm which lots adjoin the course, and that the address is inside the Village).' },
      { name: 'Village of North Palm Beach Condos', description: 'A mix of smaller condo buildings concentrated near the village center and Intracoastal — confirm any rental restrictions with the association.' },
    ],
    dining: [
      'Frigate\'s Waterfront Bar & Grill — casual waterfront dining at 400 US-1 (check current hours)',
      'Brass Ring Pub — long-running pub at 200 US-1 known for burgers and sports on TV',
      'Waterway Café — another strong Intracoastal option, boat-up dining with a great happy hour',
      'Brogue\'s Down Under — Irish pub and grill with live music and a loyal local following',
      'Palm Beach Gardens, north of the Village — the PGA Boulevard corridor is a larger dining district',
      'Jupiter — the Harbourside Place dining corridor and waterfront restaurants',
      'Farmers market at Village Green Park — local produce and artisan vendors on seasonal weekends',
    ],
    outdoorActivities: [
      'North Palm Beach Country Club — Village-owned, with public golf, a tennis center and a pool; memberships have resident and nonresident categories (we found no pickleball at the club)',
      'Anchorage Park — fishing piers, courts, playground and a kayak launch; open to the public, with a resident-permit boat ramp',
      'Anchorage Park marina — resident-restricted ramp and boat storage; commercial marinas offer slips',
      'John D. MacArthur Beach State Park — natural beach, kayaking and nature trails; an entrance fee applies',
      'Kayaking and paddleboarding on the Intracoastal — multiple launch points throughout the village',
      'Juno Beach Park and the Juno Beach Pier (under phased refurbishment in 2026) — Atlantic beach access in the Town of Juno Beach',
      'Carlin Park (Jupiter) — full park facilities with beach access',
      'Riverbend Park — near Jupiter Farms, extensive trails and kayak launches on the Loxahatchee',
    ],
    schoolOverview: 'North Palm Beach is served by Palm Beach County public schools within the Palm Beach Gardens and Jupiter school zones, and several private schools are within a short drive. Buyers should review current Florida Department of Education grades and confirm attendance boundaries with the district.',
    schoolList: [
      {
        category: 'Public Schools',
        schools: [
          { name: 'Allamanda Elementary School', url: 'https://www.palmbeachschools.org/ala' },
          { name: 'Howell L. Watkins Middle School', url: 'https://www.palmbeachschools.org/hwm' },
          { name: 'Palm Beach Gardens Community High School', url: 'https://www.palmbeachschools.org/pbg' },
          { name: 'William T. Dwyer High School — Palm Beach Gardens', url: 'https://www.palmbeachschools.org/wth' },
        ],
      },
      {
        category: 'Private Schools',
        schools: [
          { name: 'The Benjamin School (Palm Beach Gardens)', url: 'https://www.thebenjaminschool.org' },
          { name: 'St. Mark\'s Episcopal School (PK–8)', url: 'https://www.stmarksfl.net' },
          { name: 'Jupiter Christian School', url: 'https://www.jupiterchristian.org' },
        ],
      },
    ],
    hospitals: [
      { name: 'Palm Beach Gardens Medical Center', url: 'https://www.pbgmc.com', note: 'Full-service hospital in Palm Beach Gardens' },
      { name: 'Jupiter Medical Center', url: 'https://www.jupitermed.com', note: 'Hospital in Jupiter' },
      { name: 'St. Mary\'s Medical Center', url: 'https://www.stmarysmc.com', note: 'Full-service hospital in West Palm Beach' },
    ],
    commuteTimes: [
      { destination: 'Palm Beach Gardens', time: '10 min' },
      { destination: 'Jupiter', time: '15 min' },
      { destination: 'DJT Airport', time: '15 min' },
      { destination: 'West Palm Beach', time: '20 min' },
      { destination: 'Juno Beach', time: '10 min' },
      { destination: 'Brightline Station (WPB)', time: '20 min' },
      { destination: 'Fort Lauderdale', time: '50 min' },
    ],
    priceRanges: [
      { type: 'Condos & Townhomes', range: '$400K – $900K', minPrice: 400000, maxPrice: 900000, propertyTypes: ['condo', 'townhouse'] },
      { type: 'Single-Family Homes', range: '$700K – $2M', minPrice: 700000, propertyTypes: ['house'] },
      { type: 'Canal & Intracoastal Waterfront Homes', range: '$1.2M – $5M+', minPrice: 1200000, propertyTypes: ['house'], amenities: ['sa_has_waterfront'] },
      { type: 'Old Port Cove Marina Condos', range: '$400K – $1.1M', minPrice: 400000, maxPrice: 1100000, propertyTypes: ['condo'] },
    ],
    highlights: [
      'North Palm Beach Country Club is Village-owned, with a Nicklaus Design course open to public play',
      'Village marina on the Intracoastal gives residents direct Atlantic Ocean access — one of the most practical boating setups in the county',
      'Low-density, incorporated village with 13,000 residents — zoning protects the character and no developer can change it',
      'Surrounded by Palm Beach Gardens and Jupiter school zones — access to the county\'s strongest public school pipeline',
      'President Donald J. Trump International Airport (DJT) serves the area; test your own route',
      'Parks, a library and a Village-owned club give the Village its own local gathering places',
      'Atlantic beaches at MacArthur Beach State Park and Juno Beach are nearby, outside the Village',
      'Inventory in the village can be limited at any given time',
    ],
    keyLinks: [
      { label: 'North Palm Beach Country Club', url: 'https://www.village-npb.org/266/Country-Club', category: 'Golf & Recreation' },
      { label: 'Village of North Palm Beach Marina', url: 'https://www.village-npb.org/275/Marina', category: 'Golf & Recreation' },
      { label: 'Anchorage Park', url: 'https://www.village-npb.org/270/Anchorage-Park', category: 'Parks & Recreation' },
      { label: 'John D. MacArthur Beach State Park', url: 'https://www.floridastateparks.org/parks-and-trails/john-d-macarthur-beach-state-park', category: 'Parks & Nature' },
      { label: 'The Palm Beaches: North area food gems', url: 'https://www.thepalmbeaches.com/blog/north-area-food-gems-palm-beaches', category: 'Dining' },
      { label: 'Waterway Café', url: 'https://www.waterwaycafe.com', category: 'Dining' },
      { label: 'Palm Beach Gardens Medical Center', url: 'https://www.pbgmc.com', category: 'Healthcare' },
      { label: 'Jupiter Medical Center', url: 'https://www.jupitermed.com', category: 'Healthcare' },
      { label: 'The Benjamin School', url: 'https://www.thebenjaminschool.org', category: 'Education' },
      { label: 'Village of North Palm Beach — Official Site', url: 'https://www.village-npb.org', category: 'City Resources' },
    ],
    quickFacts: [
      { label: 'Market focus', value: 'Waterfront single-family homes, canal estates, Intracoastal condos, country club neighborhood' },
      { label: 'Key advantage', value: 'Incorporated village with permanent low-density zoning — the character cannot be developed away' },
      { label: 'Best for', value: 'Canal-front and Intracoastal dockage, village-owned golf course and country club, mid-century housing stock, many non-HOA neighborhoods' },
      { label: 'Standout feature', value: 'Public golf, a tennis center and a pool at the Village-owned North Palm Beach Country Club, with resident and nonresident membership categories' },
    ],
    hasMembershipCommunities: false,
    popularNeighborhoods: ['Old Port Cove', 'Prosperity Farms', 'Harbour Isles', 'Country Club Area', 'Village Center Condos'],
    photos: [
      '/images/north-palm-beach/north-palm-001.jpg',
      '/images/north-palm-beach/north-palm-002.jpg',
      '/images/north-palm-beach/north-palm-003.jpg',
      '/images/north-palm-beach/north-palm-004.jpg',
      '/images/north-palm-beach/north-palm-005.jpg',
      '/images/north-palm-beach/north-palm-006.jpg',
    ],
    savedSearches: [
      { label: 'Condos & Townhomes', sublabel: 'All price ranges', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=North%20Palm%20Beach&s[locations][0][state]=FL&s[propertyTypes][0]=condo&s[propertyTypes][1]=townhouse&s[minPrice]=400000' },
      { label: 'Waterfront Condos', sublabel: 'Intracoastal & waterway views', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=North%20Palm%20Beach&s[locations][0][state]=FL&s[propertyTypes][0]=condo&s[amenities][0]=sa_has_waterfront&s[minPrice]=400000' },
      { label: 'Country Club & Membership', sublabel: 'Golf & private club communities', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=North%20Palm%20Beach&s[locations][0][state]=FL&s[amenities][0]=sa_rapb_membership_required&s[minPrice]=400000' },
      { label: 'Waterfront Homes', sublabel: 'Single-family on the water', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=North%20Palm%20Beach&s[locations][0][state]=FL&s[propertyTypes][0]=house&s[amenities][0]=sa_has_waterfront&s[minPrice]=400000' },
      { label: 'New Construction', sublabel: 'Builder-new homes', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=North%20Palm%20Beach&s[locations][0][state]=FL&s[amenities][0]=sa_new_construction&s[minPrice]=400000' },
      { label: 'Price Reductions', sublabel: 'Recently reduced listings', url: 'https://search.doyouneedahome.com/search?s[orderBy]=priceReductionDate%2Cdesc&s[page]=1&s[locations][0][city]=North%20Palm%20Beach&s[locations][0][state]=FL&s[minPrice]=400000' },
    ],
    lat: 26.8193, lng: -80.0531,
  },
  {
    slug: 'tequesta',
    name: 'Tequesta',
    type: 'City',
    region: 'Northern Palm Beach County',
    description: 'A small coastal village where the Loxahatchee River meets the Intracoastal — peaceful waterfront living with Jupiter as your backyard and Martin County just across the bridge.',
    overview:
      'Tequesta is one of the most quietly coveted addresses in northern Palm Beach County. This small incorporated village sits at the very top of the county, where the Loxahatchee River flows through a canopy of oaks and palms before meeting the Indian River Lagoon. There are no high-rises, no nightlife corridors, no crowds — just a deeply residential character built on the water, the trees, and the kind of neighborhood calm that buyers drive thirty minutes to find and then never leave.\n\nThe real estate market here reflects exactly what the village is: scarce, steady, and sought after. Riverfront homes with private docks. Canal homes with direct Loxahatchee or Intracoastal access. Single-family streets where neighbors know each other. New construction is rare in Tequesta, which makes The Reserve at Tequesta — a new DiVosta community — notable: its model homes hold their grand opening on October 17, 2026. Tequesta Country Club gives residents a private golf and social option without leaving the village. Jupiter is three minutes south — Harborside Place, Maltz Theatre, downtown Jupiter dining, PGA Boulevard, and the beach at Carlin Park are all within easy reach. But from inside Tequesta, none of that bustle intrudes. It is a rare place: intimate, water-oriented, and genuinely peaceful — in the best possible corner of Palm Beach County.',
    lifestyle: 'Tequesta is a compact village of roughly two square miles with far less commercial density than Jupiter to the south. The draw is waterfront: Loxahatchee River and Intracoastal frontage with dockage, manatee and wildlife access from private docks, kayak and paddleboard launches, and beach access minutes away. Homes are zoned to Jupiter-area Palm Beach County schools. The lifestyle here runs on the water — morning paddleboard sessions on the river, evening walks on the Intracoastal, weekends on the boat. The social fabric is organic and local. Everything else — dining, shopping, medical, airport — is minutes away in Jupiter. But you come home to quiet.',
    localLoves: [
      'Loxahatchee River — kayaking, paddleboarding, and one of the best manatee habitats in South Florida',
      'Indian River Lagoon (Intracoastal) — waterfront walks, private docks, and exceptional birding',
      'Tequesta Country Club — private golf, pool, tennis, and dining within the village',
      'Harborside Place (Jupiter) — waterfront dining, live music, and the Jupiter Inlet just 3 minutes south',
      'Maltz Jupiter Theatre — one of South Florida\'s premier professional theatre companies',
      'Carlin Park (Jupiter) — beach, tennis, picnic pavilions, and the pier, 5 minutes away',
      'Jonathan Dickinson State Park — 11,500 acres of riverway and wilderness, 10 minutes north in Martin County',
      'Jupiter Inlet Colony — quiet oceanfront neighborhood and a natural beach just a few minutes away',
    ],
    subNeighborhoods: [
      { name: 'Riverside Drive Corridor', description: 'The most sought-after addresses in Tequesta — single-family homes directly on the Loxahatchee River with private docks, mature landscaping, and extraordinary privacy.' },
      { name: 'Tequesta Country Club Area', description: 'Established homes surrounding the private country club — golf course views, tree-canopied streets, and a genuine neighborhood feel within walking distance of the club.' },
      { name: 'Intracoastal Frontage', description: 'Waterfront homes on the Indian River Lagoon with Intracoastal access, boat lifts, and open water views across to Jupiter Island.' },
      { name: 'Country Club Drive / Village Interior', description: 'Quiet residential streets with mid-century and updated single-family homes — generally the lower end of the Tequesta price range, away from the waterfront.' },
    ],
    dining: [
      'Harborside Place (Jupiter) — waterfront dining with multiple restaurants steps from the marina, 3 min',
      'U-Tiki Beach — casual waterfront dining on the Loxahatchee River at Harborside',
      'Guanabanas — beloved Jupiter waterfront restaurant with gardens and live music',
      'Dive Bar Jupiter — local favorite for casual waterfront drinks and bites',
      'Sinclairs Ocean Grill — classic Jupiter waterfront dining with long-standing local following',
      'Little Moir\'s Food Shack — Jupiter institution for fresh seafood in a casual, no-frills setting',
      '1000 North — upscale New American dining at the Jupiter Beach Resort',
      'Castaways Waterfront Restaurant — toes-in-the-sand casual dining on the Intracoastal',
    ],
    outdoorActivities: [
      'Loxahatchee River kayaking and paddleboarding — launch from Riverbend Park or village ramps',
      'Jonathan Dickinson State Park — kayak eco-tours, camping, nature trails, 10 min north',
      'Carlin Park (Jupiter) — beach access, volleyball, tennis, and fishing pier, 5 min',
      'John D. MacArthur Beach State Park — pristine natural beach and snorkeling, 15 min south',
      'Manatee watching from village docks and river access points — peak season November–March',
      'Indian River Lagoon fishing — snook, redfish, trout, and tarpon year-round',
      'Tequesta Country Club — 18-hole private golf course within the village',
      'Jupiter Inlet Colony Beach — quiet natural beach access minutes from the village',
    ],
    schoolOverview: 'Tequesta students attend Jupiter-area schools in the Palm Beach County system, including Jupiter High School and Jupiter Middle School. Because Tequesta sits at the Palm Beach / Martin County line, attendance assignments vary by address and should be confirmed directly with the district.',
    schoolList: [
      {
        category: 'Public Schools (Jupiter Pyramid)',
        schools: [
          { name: 'Limestone Creek Elementary School', url: 'https://www.palmbeachschools.org/lce' },
          { name: 'Jupiter Middle School', url: 'https://www.palmbeachschools.org/jms' },
          { name: 'Jupiter High School', url: 'https://www.palmbeachschools.org/jhs' },
        ],
      },
      {
        category: 'Private Schools (Nearby)',
        schools: [
          { name: 'The Benjamin School (North Palm Beach)', url: 'https://www.thebenjaminschool.org' },
          { name: 'Jupiter Christian School', url: 'https://www.jupiterchristian.org' },
          { name: 'Inlet Grove Community High School', url: 'https://www.palmbeachschools.org/igc' },
        ],
      },
    ],
    hospitals: [
      { name: 'Jupiter Medical Center', url: 'https://www.jupitermed.com', note: 'Top-rated regional hospital — 5 minutes south in Jupiter' },
      { name: 'Cleveland Clinic Martin North (Stuart)', url: 'https://my.clevelandclinic.org', note: 'Full-service hospital — 20 min north in Martin County' },
      { name: 'Palm Beach Gardens Medical Center', url: 'https://www.pbgmc.com', note: 'Full-service — 20 min south' },
    ],
    commuteTimes: [
      { destination: 'Downtown Jupiter / Harborside Place', time: '3–5 min' },
      { destination: 'Jupiter Beach', time: '8 min' },
      { destination: 'Palm Beach Gardens', time: '20 min' },
      { destination: 'DJT Airport', time: '30 min' },
      { destination: 'Stuart (Martin County)', time: '20 min' },
      { destination: 'West Palm Beach', time: '35 min' },
    ],
    priceRanges: [
      { type: 'Single-Family Homes (Interior)', range: '$600K – $1.2M', minPrice: 600000, maxPrice: 1200000, propertyTypes: ['house'] },
      { type: 'Canal & Intracoastal Homes', range: '$1M – $3M+', minPrice: 1000000, propertyTypes: ['house'], amenities: ['sa_has_waterfront'] },
      { type: 'Riverfront Homes (Loxahatchee)', range: '$1.5M – $5M+', minPrice: 1500000, propertyTypes: ['house'], amenities: ['sa_has_waterfront'] },
    ],
    highlights: [
      'The Loxahatchee River runs directly through the village — private riverfront dock access and manatee sightings year-round',
      'No high-rises, no commercial strips, and no crowds — Tequesta has consciously preserved its low-density village character',
      'Tequesta students are served by Palm Beach County schools in the Jupiter area — verify assignment by address',
      'Jonathan Dickinson State Park is 10 minutes north — 11,500 acres of protected Florida wilderness with kayak eco-tours',
      'Harborside Place, downtown Jupiter dining, and the beach at Carlin Park are all 5 minutes away',
      'Martin County border location gives residents access to two county park systems without the density of either county seat',
      'Tequesta Country Club provides private golf, pool, and dining within village limits',
      'A small market within village limits, so the number of available listings is typically limited',
    ],
    keyLinks: [
      { label: 'Loxahatchee River District', url: 'https://www.loxahatcheeriver.org', category: 'Parks & Nature' },
      { label: 'Jonathan Dickinson State Park', url: 'https://www.floridastateparks.org/parks-and-trails/jonathan-dickinson-state-park', category: 'Parks & Nature' },
      { label: 'Carlin Park (Jupiter)', url: 'https://discover.pbcgov.org/parks/pages/carlin.aspx', category: 'Parks & Nature' },
      { label: 'Tequesta Country Club', url: 'https://www.tequestacountryclub.com', category: 'Golf & Recreation' },
      { label: 'Harborside Place', url: 'https://www.harborsideplace.com', category: 'Dining & Entertainment' },
      { label: 'Maltz Jupiter Theatre', url: 'https://www.jupitertheatre.org', category: 'Arts & Culture' },
      { label: 'Jupiter Medical Center', url: 'https://www.jupitermed.com', category: 'Healthcare' },
      { label: 'Jupiter High School', url: 'https://www.palmbeachschools.org/jhs', category: 'Education' },
      { label: 'Village of Tequesta — Official Site', url: 'https://www.tequesta.org', category: 'City Resources' },
    ],
    quickFacts: [
      { label: 'Market focus', value: 'Riverfront homes, Intracoastal waterfront, quiet single-family residential' },
      { label: 'Key advantage', value: 'The Loxahatchee River in your backyard, Jupiter schools, and no high-rises — ever' },
      { label: 'Best for', value: 'Loxahatchee River and Intracoastal dockage, golf-community homes, compact two-square-mile village, Jupiter school zone access' },
      { label: 'Standout feature', value: 'Manatee sightings from the dock — one of the most biodiverse freshwater/saltwater transition zones on the entire Florida coast' },
    ],
    hasMembershipCommunities: true,
    popularNeighborhoods: ['Riverside Drive', 'Country Club Drive', 'Intracoastal Frontage', 'Tequesta Country Club Area'],
    photos: [
    ],
    lat: 26.9706, lng: -80.0973,
  },
  {
    slug: 'port-st-lucie',
    name: 'Port St. Lucie',
    type: 'City',
    region: 'Treasure Coast',
    description: 'Florida\'s fastest-growing large city — a sprawling Treasure Coast community with golf, waterways, professional spring training, and rapidly expanding amenities at price points Palm Beach County can no longer offer.',
    overview:
      'Port St. Lucie has become one of the most closely watched real estate markets in South Florida — and for good reason. This city of 250,000+ residents sits in St. Lucie County, one hour north of West Palm Beach, and has spent the last decade attracting buyers who have been priced out of Palm Beach County while still wanting Florida sunshine, warm winters, and an active outdoor lifestyle.\n\nThe city is anchored by the North Fork of the St. Lucie River and Tradition — one of Florida\'s most successful New Urbanist master-planned communities, with its own vibrant downtown, hospital, and events calendar. Two MLB spring training facilities call Port St. Lucie home: Clover Park (New York Mets) and Roger Dean Chevrolet Stadium is nearby in Jupiter. PGA Golf Club, a world-class public facility with three championship courses, sits within city limits. The Savannas Preserve State Park and miles of navigable waterways give outdoor enthusiasts exceptional access.\n\nFor buyers comparing Palm Beach County and the Treasure Coast: Port St. Lucie generally offers more square footage per dollar and a different property-tax picture, in a city still in its growth phase. Compare specific properties and run the tax estimate for your own ownership scenario, since millage rates and exemptions differ by county and by buyer.',
    lifestyle: 'Port St. Lucie offers golf, new construction, and larger lots without South Florida price premiums — the core reason it is one of Florida\'s fastest-growing cities. Inventory is heavily weighted toward new and near-new single-family homes and master-planned communities such as Tradition and St. Lucie West, at price points well below Palm Beach and Martin County. The social calendar centers around spring training baseball, the Port St. Lucie Botanical Gardens, the Sunrise Theatre downtown, and a growing restaurant and retail scene in Tradition. It is not yet as polished as Palm Beach County — but the gap is narrowing by the year.',
    localLoves: [
      'Tradition Town Center — New Urbanist planned community with its own walkable downtown, restaurants, farmer\'s market, and events',
      'Clover Park — spring training home of the New York Mets, with affordable tickets and an intimate fan experience',
      'PGA Golf Club — three championship courses open to the public, rated among the top public golf facilities in Florida',
      'Savannas Preserve State Park — 6,000 acres of primitive Florida scrub, wetlands, and paddling trails through the heart of the city',
      'St. Lucie River North Fork — a navigable, scenic river with excellent fishing and paddling from city access points',
      'Port St. Lucie Botanical Gardens — 20-acre tropical garden, a quiet gem within the city',
      'Stuart Waterfront (20 min north) — one of Florida\'s most authentic downtowns with restaurants, art, and Manatee Pocket marina access',
      'Jensen Beach and Hutchinson Island beaches — 20 minutes east for Atlantic and Indian River Lagoon access',
    ],
    subNeighborhoods: [
      { name: 'Tradition', description: 'Port St. Lucie\'s largest New Urbanist master-planned community — with its own town center, hospital, and events calendar.' },
      { name: 'PGA Village', description: 'Golf-centric community surrounding the PGA Golf Club — gated neighborhoods with course views, active lifestyle amenities, and a strong demand base from golf enthusiasts nationwide.' },
      { name: 'East Port St. Lucie', description: 'Established residential neighborhoods east of US-1 with Intracoastal and river access — older housing stock and canal homes with waterfront access.' },
      { name: 'West Port St. Lucie / Torino', description: 'Growing western corridor with newer construction, larger lots, and a range of price points.' },
      { name: 'Riverland', description: 'Active adult community built around the concept of a "City of Wellbeing" — resort-style amenities, wellness programming, and a 55+ lifestyle that has drawn national attention.' },
    ],
    dining: [
      'Tradition Square events and dining — the walkable town center with multiple restaurants and weekly market activity',
      'Kilwins Tradition — hand-crafted ice cream and chocolates, a favorite in the town center',
      'Bonefish Grill (Tradition) — reliable upscale casual in the heart of the Tradition corridor',
      'Torino\'s at the Mets — casual dining at Clover Park during spring training',
      'Stuart (20 min north) — Sailor\'s Return, The Gafford, Osceola Street Café for destination dining',
      'The Dog Bar (Stuart) — beloved casual waterfront spot with local character',
      'Hutchinson Island dining corridors — beachside and lagoon-front options 20 minutes east',
    ],
    outdoorActivities: [
      'Savannas Preserve State Park — kayaking, paddling, and wildlife viewing on 6,000 acres of native Florida',
      'PGA Golf Club — three championship 18-hole courses, practice facilities, and clinics, open to the public',
      'St. Lucie River fishing — snook, redfish, and tarpon in one of the most productive estuaries on the east coast',
      'Clover Park — New York Mets spring training, public batting cages and facilities off-season',
      'Indian River Lagoon paddleboarding and kayaking — pristine estuary waters 20 min east',
      'Jensen Beach and Hutchinson Island — Atlantic beaches 20 minutes from city center',
      'Manatee Pocket (Port Salerno) — protected harbor and fishing destination 15 min north',
      'North Fork St. Lucie River paddle trail — scenic multi-day paddling route through preserved land',
    ],
    schoolOverview: 'Port St. Lucie is served by St. Lucie County Public Schools, a growing district that has added facilities as the city\'s population has expanded. Tradition and West Port St. Lucie contain several of the district\'s newest campuses, and the private school sector has expanded alongside the population. Buyers should verify current school grades and attendance boundaries with the district.',
    schoolList: [
      {
        category: 'Public Schools',
        schools: [
          { name: 'Tradition K-8 School', url: 'https://www.stlucie.k12.fl.us' },
          { name: 'Manatee K-8 Academy', url: 'https://www.stlucie.k12.fl.us' },
          { name: 'Treasure Coast High School', url: 'https://www.stlucie.k12.fl.us' },
          { name: 'Port St. Lucie High School', url: 'https://www.stlucie.k12.fl.us' },
          { name: 'Centennial High School', url: 'https://www.stlucie.k12.fl.us' },
        ],
      },
      {
        category: 'Private Schools',
        schools: [
          { name: 'Oxbridge Academy (West Palm Beach)', url: 'https://www.oxbridgeacademy.org' },
          { name: 'St. Anastasia Catholic School', url: 'https://www.saintanastasia.net' },
          { name: 'The Pine School (Hobe Sound)', url: 'https://www.thepineschool.org' },
        ],
      },
    ],
    hospitals: [
      { name: 'Cleveland Clinic Tradition Hospital', url: 'https://my.clevelandclinic.org', note: 'Full-service Cleveland Clinic facility — located within Tradition community' },
      { name: 'HCA Florida Lawnwood Hospital', url: 'https://www.hcafloridahealthcare.com', note: 'Level II trauma center — Fort Pierce, 20 min north' },
      { name: 'Jupiter Medical Center', url: 'https://www.jupitermed.com', note: 'Top-rated regional hospital — 40 min south in Jupiter' },
    ],
    commuteTimes: [
      { destination: 'Stuart', time: '20 min' },
      { destination: 'Jupiter', time: '40 min' },
      { destination: 'West Palm Beach', time: '60 min' },
      { destination: 'DJT Airport', time: '65 min' },
      { destination: 'Fort Pierce', time: '20 min' },
      { destination: 'Vero Beach', time: '40 min' },
    ],
    // Tradition, PGA Village and Riverland have no community pages yet, so the
    // slugs were silently dropped by getLinkedNeighborhoods and rendered nothing.
    // Re-add each slug as its page is built.
    linkedNeighborhoods: [],
    priceRanges: [
      { type: 'Single-Family Homes', range: '$400K – $600K', minPrice: 400000, maxPrice: 600000, propertyTypes: ['house'] },
      { type: 'Tradition / New Construction', range: '$450K – $900K', minPrice: 450000, maxPrice: 900000, propertyTypes: ['house'] },
      { type: '55+ Active Adult (Riverland)', range: '$400K – $750K', minPrice: 400000, maxPrice: 750000, amenities: ['sa_is_senior_community'] },
      { type: 'Waterfront & Canal Homes', range: '$500K – $2M+', minPrice: 500000, propertyTypes: ['house'], amenities: ['sa_has_waterfront'] },
      { type: 'Golf Community Homes (PGA Village)', range: '$400K – $1.2M', minPrice: 400000, propertyTypes: ['house'] },
    ],
    highlights: [
      'Tradition is one of Florida\'s most successful New Urbanist communities — a city within a city with its own downtown, hospital, and events calendar',
      'PGA Golf Club offers three championship public golf courses — among the best public golf facilities in the entire state of Florida',
      'Savannas Preserve State Park is 6,000 acres of pristine Florida habitat within city limits — kayaking, paddling, and extraordinary wildlife access',
      'Cleveland Clinic Tradition Hospital puts world-class healthcare within the planned community footprint',
      'Clover Park brings New York Mets spring training to Port St. Lucie every February — intimate venue with affordable tickets',
      'Price points are 20–40% below comparable Palm Beach County properties — the value gap is significant and draws serious relocation buyers',
      'Among the fastest-growing cities in Florida — infrastructure and amenities are expanding in step with population',
      'St. Lucie River and Indian River Lagoon access gives residents some of the best inshore fishing and paddling on the east coast',
    ],
    keyLinks: [
      { label: 'Tradition Town Center', url: 'https://www.traditionfl.com', category: 'Shopping & Dining' },
      { label: 'PGA Golf Club', url: 'https://www.pgagolfclub.com', category: 'Golf & Recreation' },
      { label: 'Clover Park — New York Mets', url: 'https://www.mlb.com/mets/spring-training', category: 'Sports & Entertainment' },
      { label: 'Savannas Preserve State Park', url: 'https://www.floridastateparks.org/parks-and-trails/savannas-preserve-state-park', category: 'Parks & Nature' },
      { label: 'Port St. Lucie Botanical Gardens', url: 'https://www.pslbg.org', category: 'Parks & Nature' },
      { label: 'Cleveland Clinic Tradition Hospital', url: 'https://my.clevelandclinic.org', category: 'Healthcare' },
      { label: 'St. Lucie County Schools', url: 'https://www.stlucie.k12.fl.us', category: 'Education' },
      { label: 'City of Port St. Lucie', url: 'https://www.cityofpsl.com', category: 'City Resources' },
    ],
    quickFacts: [
      { label: 'Market focus', value: 'New construction, golf communities, active adult, waterfront canal homes, Tradition' },
      { label: 'Key advantage', value: '20–40% below Palm Beach County pricing with a similar Florida lifestyle — and a growth trajectory that rewards early buyers' },
      { label: 'Best for', value: 'New construction and master-planned communities, golf courses, larger lots, price points below Palm Beach and Martin County' },
      { label: 'Standout feature', value: 'Three championship public golf courses at PGA Golf Club — the best-value public golf facility in South Florida' },
    ],
    hasMembershipCommunities: true,
    popularNeighborhoods: ['Tradition', 'PGA Village', 'Riverland', 'East Port St. Lucie', 'West Port / Torino'],
    photos: [
      '/images/port-st-lucie/local-pga-golf-club-allee.jpg',
      '/images/port-st-lucie/local-pga-village-clock-tower.jpg',
      '/images/port-st-lucie/local-clover-park-entrance.jpg',
      '/images/port-st-lucie/local-clover-park-plaza.jpg',
      '/images/port-st-lucie/local-pga-practice-range.jpg',
      '/images/port-st-lucie/local-clover-park-facade.jpg',
    ],
    lat: 27.2939, lng: -80.3503,
  },
  {
    slug: 'stuart',
    name: 'Stuart',
    type: 'City',
    region: 'Treasure Coast',
    description: 'The "Sailfish Capital of the World" — a charming Treasure Coast city with a nationally recognized historic downtown, world-class sportfishing, waterfront dining, and a real-town character that separates it from every other South Florida community.',
    overview:
      'Stuart is, by almost any measure, one of the most underrated small cities in Florida. It sits at the mouth of the St. Lucie River on the Treasure Coast — where the river meets the Indian River Lagoon and flows east to the Atlantic through the St. Lucie Inlet. The fishing is legendary: sailfish, snook, redfish, tarpon, and dolphin, within 20 minutes of the downtown marina. The downtown itself is an architectural gem — Osceola Street\'s preserved 1920s and 1930s storefronts house acclaimed restaurants, art galleries, live music venues, and a farmers market that draws from across Martin and St. Lucie counties.\n\nMartin County, where Stuart sits, is one of the few remaining counties in South Florida that has actively resisted the high-density development that transformed its neighbors. The result is a community that feels preserved — lower building heights, smaller crowds, quieter roads, and a real-town character that is genuinely rare south of Orlando. For buyers who want proximity to Palm Beach County\'s amenities but a lifestyle that feels nothing like suburban South Florida, Stuart is the answer. It is 45 minutes to Palm Beach Gardens, 30 minutes to Jupiter — close enough to access everything, far enough to feel entirely apart.',
    lifestyle: 'Stuart draws buyers who have made a specific quality-of-life choice: real character over manufactured luxury, fishing over nightlife, a known-your-neighbor downtown over a gated community. The draws are concrete: a preserved historic downtown that is genuinely walkable, dock-distance access to one of the most productive inshore and offshore fisheries on the east coast, waterfront and canal-front homes on the St. Lucie River and Indian River Lagoon, and the Martin County school district. Those attributes — a preserved downtown, extensive water access, and proximity to Palm Beach County — are a specific combination worth weighing against what else is on your list.',
    localLoves: [
      'Osceola Street Historic Downtown — one of Florida\'s most intact and beloved small-city downtowns, with acclaimed restaurants, galleries, live music, and zero chain stores',
      'Manatee Pocket (Port Salerno) — Stuart\'s secret harbor with charter fishing, waterfront dining, and the most authentic fishing village atmosphere on the Treasure Coast',
      'St. Lucie Inlet — direct Atlantic Ocean access in minutes, world-class offshore fishing for sailfish, mahi, and wahoo',
      'Indian River Lagoon — the most biodiverse estuary in North America, accessible by kayak and boat throughout the county',
      'Sailfish Flats — winter sailfish season (November–April) draws anglers from around the world, 20 minutes offshore',
      'Stuart Farmers Market (Flagler Place) — weekly Sunday morning market, one of the best in the region',
      'Lyric Theatre — historic 1926 theater in the heart of downtown, live performances year-round',
      'Bathtub Beach (Hutchinson Island) — a rare natural tidal pool beach accessible by bridge, beloved by locals and families',
    ],
    subNeighborhoods: [
      { name: 'Historic Downtown Stuart', description: 'The walkable heart of the city — preserved 1920s–1930s architecture, Osceola Street restaurants and galleries, the Lyric Theatre, and waterfront park access. The most distinctive urban character in Martin County.' },
      { name: 'Manatee Pocket / Port Salerno', description: 'Stuart\'s fishing harbor south of the downtown — waterfront restaurants, charter boat docks, and an authentic working-waterfront character. One of the most genuine fishing village atmospheres in all of South Florida.' },
      { name: 'Hutchinson Island (Stuart Section)', description: 'The Atlantic barrier island east of downtown — oceanfront and lagoon-side homes, Bathtub Beach, and a quiet residential character that contrasts with Fort Pierce to the north and Jensen Beach to the south.' },
      { name: 'North River Shores / River Forest', description: 'Established single-family neighborhoods along the St. Lucie River North Fork — waterfront homes, private docks, and a quiet residential character with exceptional river views.' },
      { name: 'Jensen Beach', description: 'The beach community 5 minutes north — a barrier island with oceanfront cottages, the Indian River Lagoon on the west side, and a casual beach-town feel distinct from downtown Stuart.' },
    ],
    dining: [
      'The Gafford — Stuart\'s most acclaimed restaurant, New American cuisine in a historic building with an exceptional local wine program',
      'Osceola Street Café — beloved local breakfast and lunch institution in the heart of downtown',
      'Pirate\'s Loft — waterfront dining in the historic downtown with panoramic river views',
      'Sailor\'s Return — casual waterfront dining on the St. Lucie River, popular with the boating crowd',
      'The Dog Bar — locals\' favorite casual spot with a great outdoor vibe',
      "Conchy Joe's Seafood — Old Florida atmosphere and fresh seafood on the Indian River in Jensen Beach",
      'Green Turtle Market and Bar — a barrier island institution on Hutchinson Island since 1947',
      'Mulligan\'s Beach House Bar & Grill — casual beach dining with stunning water views',
    ],
    outdoorActivities: [
      'Sailfish Flats — winter sailfish season November–April, world-class offshore fishing within 20 minutes of the downtown marina',
      'St. Lucie Inlet State Park — direct Atlantic access, snorkeling, and one of Florida\'s most pristine inlets',
      'Indian River Lagoon kayaking — the most biodiverse estuary in North America, paddleboard and kayak launches throughout the county',
      'Manatee Pocket — charter fishing, waterfront boating, and the full offshore sportfishing experience',
      'Bathtub Beach (Hutchinson Island) — a reef-protected tidal pool beach with calm, shallow water at low tide',
      'Jonathan Dickinson State Park — 11,500 acres of wilderness 20 min south in Hobe Sound',
      'Martin County Equestrian Trails — preserved green space and equestrian corridors throughout the county',
      'Peck Lake and Hobe Sound National Wildlife Refuge — 735 acres of pristine barrier island and Intracoastal habitat',
    ],
    schoolOverview: 'Stuart is served by Martin County Public Schools, a district that has historically received high marks in the Florida Department of Education\'s annual grading system and reports smaller average class sizes than several neighboring counties. Buyers should review current district grades and confirm attendance boundaries directly with Martin County Public Schools.',
    schoolList: [
      {
        category: 'Public Schools',
        schools: [
          { name: 'J.D. Parker School of Science, Math and Technology (K-8)', url: 'https://www.martinschools.org' },
          { name: 'Stuart Middle School', url: 'https://www.martinschools.org' },
          { name: 'Jensen Beach High School', url: 'https://www.martinschools.org' },
          { name: 'Martin County High School', url: 'https://www.martinschools.org' },
        ],
      },
      {
        category: 'Private Schools',
        schools: [
          { name: 'The Pine School (Hobe Sound)', url: 'https://www.thepineschool.org' },
          { name: 'South Fork High School (Tropical Farms)', url: 'https://www.martinschools.org' },
          { name: 'St. Joseph Catholic School', url: 'https://www.stjosephstuart.org' },
        ],
      },
    ],
    hospitals: [
      { name: 'Cleveland Clinic Martin North Hospital', url: 'https://my.clevelandclinic.org', note: 'Full-service Cleveland Clinic facility — Stuart' },
      { name: 'Cleveland Clinic Martin South Hospital', url: 'https://my.clevelandclinic.org', note: 'Full-service — Stuart, south campus' },
      { name: 'Jupiter Medical Center', url: 'https://www.jupitermed.com', note: 'Top-rated — 45 min south in Jupiter' },
    ],
    commuteTimes: [
      { destination: 'Port St. Lucie', time: '20 min' },
      { destination: 'Jupiter', time: '30 min' },
      { destination: 'Palm Beach Gardens', time: '45 min' },
      { destination: 'DJT Airport', time: '55 min' },
      { destination: 'West Palm Beach', time: '60 min' },
      { destination: 'Vero Beach', time: '30 min' },
    ],
    // Jensen Beach, Hutchinson Island and North River Shores have no community
    // pages yet, so the slugs were silently dropped by getLinkedNeighborhoods
    // and rendered nothing. Re-add each slug as its page is built.
    linkedNeighborhoods: [],
    priceRanges: [
      { type: 'Downtown & Historic Homes', range: '$400K – $900K', minPrice: 400000, maxPrice: 900000, propertyTypes: ['house'] },
      { type: 'Single-Family Suburban', range: '$400K – $750K', minPrice: 400000, maxPrice: 750000, propertyTypes: ['house'] },
      { type: 'Waterfront & River Homes', range: '$800K – $4M+', minPrice: 800000, propertyTypes: ['house'], amenities: ['sa_has_waterfront'] },
      { type: 'Hutchinson Island Oceanfront', range: '$600K – $5M+', minPrice: 600000, amenities: ['sa_has_waterfront_ocean'] },
    ],
    highlights: [
      'Osceola Street Historic Downtown is one of the most authentic and beloved small-city downtowns in all of Florida — preserved architecture, zero chain stores, acclaimed local dining',
      'The "Sailfish Capital of the World" — winter sailfish season November–April draws anglers from around the world, with the fishery 20 minutes from the downtown marina',
      'Served by the Martin County School District — verify current assignment for a specific address with the district',
      'Martin County\'s growth restrictions are legally protected and politically durable — the low-density, small-town character here is not going to change',
      'Cleveland Clinic operates two full-service hospitals in Stuart — among the best hospital access of any small city in Florida',
      'Bathtub Beach on Hutchinson Island is one of the most extraordinary natural beach experiences in Florida — a protected tidal pool accessible by bridge',
      'The Indian River Lagoon provides access to the most biodiverse estuary in North America — kayaking, paddleboarding, and fishing directly from the community',
      '45 minutes to Palm Beach Gardens, 30 minutes to Jupiter — close enough to access all Palm Beach County amenities, far enough to feel like a world apart',
    ],
    keyLinks: [
      { label: 'Historic Downtown Stuart', url: 'https://www.downtownstuart.com', category: 'Shopping & Dining' },
      { label: 'The Gafford Restaurant', url: 'https://www.thegafford.com', category: 'Dining' },
      { label: 'Lyric Theatre', url: 'https://www.lyrictheatre.com', category: 'Arts & Culture' },
      { label: 'St. Lucie Inlet State Park', url: 'https://www.floridastateparks.org/parks-and-trails/st-lucie-inlet-preserve-state-park', category: 'Parks & Nature' },
      { label: 'Bathtub Beach (Hutchinson Island)', url: 'https://www.martin.fl.us/bathtub-beach', category: 'Parks & Nature' },
      { label: 'Jonathan Dickinson State Park', url: 'https://www.floridastateparks.org/parks-and-trails/jonathan-dickinson-state-park', category: 'Parks & Nature' },
      { label: 'Cleveland Clinic Martin North', url: 'https://my.clevelandclinic.org', category: 'Healthcare' },
      { label: 'Martin County Schools', url: 'https://www.martinschools.org', category: 'Education' },
      { label: 'City of Stuart', url: 'https://www.ci.stuart.fl.us', category: 'City Resources' },
    ],
    quickFacts: [
      { label: 'Market focus', value: 'Historic downtown homes, waterfront estates, Hutchinson Island oceanfront, Manatee Pocket waterfront' },
      { label: 'Key advantage', value: 'A preserved historic downtown, world-class inshore and offshore fishing, the Martin County school district, and growth restrictions that protect the low-density character' },
      { label: 'Best for', value: 'Fishing and boating with river and inlet access, historic downtown housing, waterfront homes with dockage, Martin County school district' },
      { label: 'Standout feature', value: 'Osceola Street Historic Downtown — one of the most intact and beloved small-city downtowns in Florida, with restaurants, galleries, and live music that rival cities five times the size' },
    ],
    hasMembershipCommunities: false,
    popularNeighborhoods: ['Historic Downtown', 'Manatee Pocket', 'Hutchinson Island', 'Jensen Beach', 'North River Shores'],
    photos: [
    ],
    lat: 27.1975, lng: -80.2528,
  },
  {
    slug: 'westlake',
    name: 'Westlake',
    type: 'City',
    dateModified: '2026-09-28',
    whatsNew: [
      {
        date: '2026-08',
        headline: 'Westlake\'s new elementary school will have a golf-cart drop-off lane',
        take: 'Golf carts are street-legal on designated Westlake roads, and the new school at Persimmon Boulevard and Green Lane, set to open in August 2027, will have a dedicated golf-cart drop-off lane. You will not find that lifestyle in Loxahatchee or The Acreage.',
        source: { name: 'WPTV', url: 'https://www.wptv.com/news/local-news/our-community/wellington-royal-palm-beach-westlake/westlakes-golf-cart-culture-grows-as-city-expands-multimodal-transportation-options' },
        link: { label: 'Compare Loxahatchee', href: '/communities/loxahatchee' },
      },
    ],
    region: 'Western Palm Beach County',
    description: 'Florida\'s newest incorporated city — a Minto master-planned community in western Palm Beach County with new construction homes, resort-style amenities, and price points that no longer exist closer to the coast.',
    overview:
      'Westlake is one of the most closely watched new communities in Florida — incorporated as a city in 2016 and built from the ground up by Minto Communities on 3,800 acres in western Palm Beach County. It sits between Wellington and Loxahatchee, designed to eventually house 15,000+ homes across a range of product types, with a town center, retail, schools, parks, and every amenity being developed in phases.\n\nThe pitch is straightforward: new construction quality, resort-style community amenities, and Palm Beach County access at price points that the coastal and mid-county markets can no longer deliver. Westlake Adventure Park — a 20-acre recreational facility with a lazy river, splash pad, tennis courts, and event lawn — anchors the community\'s lifestyle offering. Tamarind Cove, the community\'s waterfront feature, adds a lake and boating element that most western county communities lack. Westlake has been delivering homes since 2018 and continues to build out in phases. Confirm the current HOA and CDD obligations for a specific address — early-phase and later-phase sections can differ.',
    lifestyle: 'Westlake is an all-new-construction market: modern floor plans and resort amenities at pricing below Palm Beach Gardens and Wellington, in an early-phase master-planned community. Build-out is still in progress, so the amenities, retail, and road network described in marketing may arrive on a different schedule than expected — check what is actually delivered today. The lifestyle is activity-oriented and community-focused — the Adventure Park, farmers market events, and planned town center are the social anchors. Wellington and Royal Palm Beach provide dining and shopping within 10–15 minutes. The commute to the coast is real, but for buyers prioritizing space, newness, and value, Westlake makes the trade explicitly and without apology.',
    localLoves: [
      'Westlake Adventure Park — 20-acre recreational complex with lazy river, splash pad, sports courts, and event lawn',
      'Tamarind Cove — community waterfront with kayaking, paddleboarding, and lakeside gathering areas',
      'Westlake Farmers Market — regular community market within the town center area',
      'Wellington International Polo Club — world-class polo season January–April, 15 minutes away',
      'Lion Country Safari — drive-through safari park and South Florida institution, 10 minutes west',
      'Royal Palm Beach Commons Park — county park with trails, sports fields, and splash pad, 10 min east',
      'Community events calendar — Westlake actively programs concerts, fitness events, and seasonal festivals',
      'New construction quality — every home in the community was built within the last 8 years',
    ],
    subNeighborhoods: [
      { name: 'Hammock Cove', description: 'Westlake\'s most established phase — single-family homes with mature landscaping for a new community, consistent streetscapes, and proximity to the Adventure Park.' },
      { name: 'Meadow Cove', description: 'Mid-phase single-family neighborhood with a range of floor plans and lot configurations, positioned adjacent to the community park.' },
      { name: 'Tamarind Cove', description: 'The community\'s waterfront-adjacent section — homes nearest the lake amenity and the planned town center footprint, commanding a premium within the Westlake market.' },
      { name: 'Future Phases (North / West)', description: 'Westlake\'s build-out continues to add new phases. What is built today and what is planned are different things — confirm which amenities and retail are actually open.' },
    ],
    dining: [
      'Westlake town center dining is still developing — the planned retail corridor is phasing in alongside residential build-out',
      'Royal Palm Beach Boulevard corridor (10 min east) — Duffy\'s, Flanigan\'s, TooJay\'s, and full chain dining',
      'Wellington Green mall (15 min south) — Capital Grille, Bonefish Grill, J. Alexander\'s, and 20+ options',
      'Lion Country Safari food courts and casual dining (10 min west)',
      'Publix and Walmart Supercenter within the Westlake commercial corridor for daily needs',
    ],
    outdoorActivities: [
      'Westlake Adventure Park — lazy river, water splash zone, tennis, pickleball, basketball, and event programming',
      'Tamarind Cove — kayaking, paddleboarding, and lakeside walking path',
      'Lion Country Safari — open-drive wildlife preserve and water park 10 min west',
      'Wellington Environmental Preserve — 679 acres of wetland trails 15 min south',
      'International Polo Club (Wellington) — open polo matches January–April, 15 min',
      'Loxahatchee National Wildlife Refuge — 147,000 acres of Everglades headwaters 15 min west',
      'Royal Palm Beach Commons Park — trails, disc golf, fishing lake, 10 min east',
    ],
    schoolOverview: 'Westlake students attend Palm Beach County public schools, including a dedicated K-8 campus (Westlake K-8 Community School) within the community. High school students attend Seminole Ridge Community High School, one of the county\'s newer western-side high schools. Because Westlake is still under active development, buyers should confirm current attendance assignments with the district.',
    schoolList: [
      {
        category: 'Public Schools',
        schools: [
          { name: 'Westlake K-8 Community School', url: 'https://www.palmbeachschools.org' },
          { name: 'Seminole Ridge Community High School', url: 'https://www.palmbeachschools.org/src' },
          { name: 'Wellington High School (alternative)', url: 'https://www.palmbeachschools.org/whs' },
        ],
      },
      {
        category: 'Private Schools (Nearby)',
        schools: [
          { name: 'Wellington Christian School', url: 'https://www.wellingtonchristian.org' },
          { name: 'The King\'s Academy (West Palm Beach)', url: 'https://www.tka.net' },
        ],
      },
    ],
    hospitals: [
      { name: 'Wellington Regional Medical Center', url: 'https://www.wellingtonregional.com', note: 'Full-service hospital — 15 minutes south in Wellington' },
      { name: 'JFK Medical Center', url: 'https://www.jfkmc.com', note: 'Full-service — 25 min east in Atlantis' },
    ],
    commuteTimes: [
      { destination: 'Wellington', time: '15 min' },
      { destination: 'Royal Palm Beach', time: '10 min' },
      { destination: 'West Palm Beach', time: '35 min' },
      { destination: 'DJT Airport', time: '40 min' },
      { destination: 'Boca Raton', time: '50 min' },
      { destination: 'Fort Lauderdale', time: '65 min' },
    ],
    linkedNeighborhoods: [],
    priceRanges: [
      { type: 'Single-Family Homes (Entry)', range: '$450K – $650K', minPrice: 450000, maxPrice: 650000, propertyTypes: ['house'] },
      { type: 'Single-Family Homes (Move-Up)', range: '$600K – $900K', minPrice: 600000, maxPrice: 900000, propertyTypes: ['house'] },
      { type: 'Estate / Larger Lots', range: '$850K – $1.3M', minPrice: 850000, propertyTypes: ['house'] },
    ],
    highlights: [
      'Florida\'s newest incorporated city — every home in Westlake was built after 2018, with modern construction standards throughout',
      'Westlake Adventure Park is a 20-acre resort-style recreational complex within the community — among the best community amenity packages in western Palm Beach County',
      'Dedicated K-8 school within the community footprint — Palm Beach County invested in on-site education as the city\'s population grew',
      'Minto Communities brings institutional master-planning expertise — phased build-out, consistent streetscapes, and long-term infrastructure investment',
      'Wellington International Polo Club is 15 minutes away — world-class equestrian sports accessible from a value-priced new construction neighborhood',
      'Price points are 20–35% below comparable new construction in Palm Beach Gardens or Wellington — the value gap is real and documented',
      'Loxahatchee National Wildlife Refuge and Lion Country Safari bracket the community on the west — extraordinary natural access from a suburban setting',
      'Amenities and infrastructure are being delivered in phases — confirm what is open before relying on it',
    ],
    keyLinks: [
      { label: 'Westlake Adventure Park', url: 'https://www.westlake.fl.gov/adventure-park', category: 'Parks & Recreation' },
      { label: 'International Polo Club Palm Beach', url: 'https://www.internationalpoloclub.com', category: 'Sports & Entertainment' },
      { label: 'Lion Country Safari', url: 'https://www.lioncountrysafari.com', category: 'Attractions & Recreation' },
      { label: 'Wellington Regional Medical Center', url: 'https://www.wellingtonregional.com', category: 'Healthcare' },
      { label: 'City of Westlake', url: 'https://www.westlake.fl.gov', category: 'City Resources' },
    ],
    quickFacts: [
      { label: 'Market focus', value: 'New construction single-family, master-planned community, resort-style amenities' },
      { label: 'Key advantage', value: 'Brand-new homes with resort amenities at 20–35% below comparable coastal and mid-county new construction pricing' },
      { label: 'Best for', value: 'All-new construction, resort amenities including the Adventure Park, modern floor plans, pricing below Wellington and Palm Beach Gardens' },
      { label: 'Standout feature', value: 'Westlake Adventure Park — a 20-acre resort-style recreational complex that most $1M+ communities in the county can\'t match' },
    ],
    hasMembershipCommunities: false,
    popularNeighborhoods: ['Hammock Cove', 'Meadow Cove', 'Tamarind Cove'],
    photos: [
      '/images/westlake/community-pool-lake-hero.webp',
      '/images/westlake/model-patio-fire-table-lake.webp',
      '/images/westlake/model-screened-pool-spa-lake.webp',
      '/images/westlake/model-kitchen-dark-cabinets.webp',
      '/images/westlake/model-pool-palms-lake.webp',
      '/images/westlake/model-primary-bedroom-lake-view.webp',
    ],
    photoCredits: ['Photo by John Oliver, 2018', 'Photo by John Oliver, 2018', 'Photo by John Oliver, 2018', 'Photo by John Oliver, 2018', 'Photo by John Oliver, 2018', 'Photo by John Oliver, 2018'],
    photoNote: 'Photos show furnished Minto model homes in Westlake, taken in 2018 while early phases were under construction. Furnishings and upgrades are staged; confirm current floor plans, options and pricing with the builder.',
    lat: 26.7042, lng: -80.3423,
  },
  {
    slug: 'singer-island',
    name: 'Singer Island',
    type: 'City',
    region: 'Palm Beach County Barrier Island',
    description: 'A pristine Atlantic barrier island with high-rise oceanfront condos, uncrowded beaches, world-famous Blue Heron Bridge diving, and a quiet residential character sitting directly north of Palm Beach Gardens.',
    overview:
      'Singer Island is the barrier island community that serious Palm Beach County buyers eventually discover — and rarely leave. Technically part of the City of Riviera Beach, this narrow strip of land between the Atlantic Ocean and the Lake Worth Lagoon (Intracoastal) has developed its own distinct identity: high-rise oceanfront condos with direct beach access, a quiet residential pace, and a natural environment that has been better preserved than most of the county\'s coastline.\n\nThe oceanfront here is lined with towers ranging from 1970s-era buildings to newer luxury high-rises — all with Atlantic views and direct beach access. The western (Intracoastal) side offers waterfront single-family homes and townhomes. Phil Foster Park and Blue Heron Bridge have made Singer Island internationally known among divers and snorkelers — the shallow reef under the bridge is rated one of the top shore diving sites in the world. John D. MacArthur Beach State Park, at the island\'s northern end, is one of Florida\'s finest undeveloped barrier island nature preserves, with pristine swimming, snorkeling, and kayaking.\n\nFor buyers seeking oceanfront living north of Palm Beach with a more residential pace — fewer tourists, lower density, and authentic beach community character — Singer Island is the answer. Palm Beach Gardens is minutes away across the bridges; DJT Airport is 20 minutes.',
    lifestyle: 'Singer Island is a barrier island where the ocean is a daily feature rather than a weekend destination. Inventory is predominantly oceanfront and Intracoastal condominium towers, and buildable land on a barrier island is structurally scarce. The Blue Heron Bridge — regularly ranked among the best shore dives in the world — MacArthur Beach State Park, and Peanut Island are all within minutes. The social life is community-centered — beach walks, sunset gatherings at the waterfront parks, the Blue Heron Bridge dive scene, and easy access to Palm Beach Gardens\' restaurants and shopping. It is a quieter version of the island lifestyle than Palm Beach itself, but the ocean is just as blue.',
    localLoves: [
      'Blue Heron Bridge at Phil Foster Park — rated one of the top shore dive sites in the world, directly accessible from the island',
      'John D. MacArthur Beach State Park — 760 acres of pristine barrier island at the northern tip, with snorkeling, kayaking, and one of the most beautiful undeveloped beaches in South Florida',
      'Singer Island City Beach (Riviera Beach Municipal Beach) — wide, well-maintained Atlantic beach with parking and facilities',
      'Intracoastal waterfront walks — the west side of the island offers calm lagoon views and spectacular sunsets',
      'Palm Beach Gardens dining (15 min via Blue Heron Bridge) — PGA Commons, Legacy Place, Midtown corridor',
      'Loggerhead Marinelife Center (Juno Beach) — 15 minutes north for sea turtle education and beach walks',
      'Peanut Island Park — snorkeling and boat-access camping just across the inlet',
      'Lake Worth Lagoon fishing — world-class inshore fishing for snook and redfish from the bridges and shoreline',
    ],
    subNeighborhoods: [
      { name: 'Oceanfront Tower Corridor', description: 'The Atlantic-facing stretch of Singer Island — high-rise condos from the 1970s through today, all with ocean views and direct beach access. The core of the Singer Island real estate market.' },
      { name: 'Intracoastal / West Side', description: 'Waterfront single-family homes and townhomes on the Lake Worth Lagoon side — private docks, calm water, and sunset views across to Palm Beach Gardens.' },
      { name: 'MacArthur Park Area (North End)', description: 'The quietest stretch of the island, adjacent to the state park — lower-density condos, strong natural surroundings, and a nature-forward residential character.' },
    ],
    // Checked 2026-09-26 on each venue's own site where it has one (Two Drunken
    // Goats has none; its address is from directory listings). Replaces a list
    // that was mostly off-island or closed: Spoto's (Palm Beach Gardens),
    // E.R. Bradley's (West Palm), Edd's Place, Inlet Bar and Grill.
    dining: [
      'Sailfish Restaurant & Tiki Bar at Sailfish Marina Resort (98 Lake Dr, Palm Beach Shores): waterfront seafood at the marina, with a Sunset Celebration along the seawall every Thursday',
      'Buccaneer Waterfront Bar & Grill (142 Lake Dr, Palm Beach Shores): the 1956 Buccaneer marina, reopened as a steak and seafood grill with a two-level deck on the water; dinner daily',
      'Johnny Longboats (2401 N Ocean Ave): seafood, sushi and Italian by the public beach, with breakfast on weekends',
      'Two Drunken Goats Beach Cantina (2509 N Ocean Ave): beach bar and cantina in the Ocean Mall at the public beach',
    ],
    outdoorActivities: [
      'Blue Heron Bridge shore diving — world-class macro marine life viewing under the bridge at Phil Foster Park, any skill level',
      'John D. MacArthur Beach State Park — swimming, snorkeling on the nature trail reef, kayaking through the mangrove estuary',
      'Phil Foster Park — snorkeling, kayaking, fishing, and the Blue Heron Bridge dive entry points',
      'Peanut Island Park — boat-access snorkeling and camping, a Palm Beach County favorite',
      'Lake Worth Lagoon fishing — snook, redfish, tarpon, and cobia from the bridges and shoreline year-round',
      'Atlantic beach — uncrowded, wide, and well-maintained along the full length of the island',
      'Intracoastal paddleboarding and kayaking — calm lagoon water with palm tree-lined shores',
      'Loggerhead Marinelife Center (Juno Beach) — sea turtle nest walks in season, 15 min north',
    ],
    schoolOverview: 'Singer Island students attend Riviera Beach and Palm Beach County schools, with additional public options in nearby Palm Beach Gardens and private alternatives within a short drive. The island\'s housing stock is predominantly oceanfront and Intracoastal condominiums, including a significant share of seasonal and second-home ownership. Buyers should confirm attendance boundaries and current school grades with the district.',
    schoolList: [
      {
        category: 'Public Schools',
        schools: [
          { name: 'Lincoln Elementary School', url: 'https://www.palmbeachschools.org' },
          { name: 'John F. Kennedy Middle School', url: 'https://www.palmbeachschools.org' },
          { name: 'William T. Dwyer High School (Palm Beach Gardens)', url: 'https://www.palmbeachschools.org/fs/pages/43942' },
        ],
      },
      {
        category: 'Private Schools (Nearby)',
        schools: [
          { name: 'The Benjamin School (Palm Beach Gardens)', url: 'https://www.thebenjaminschool.org' },
          { name: 'St. Mark\'s Episcopal School (PBG)', url: 'https://www.stmarksfl.net' },
        ],
      },
    ],
    hospitals: [
      { name: 'Palm Beach Gardens Medical Center', url: 'https://www.pbgmc.com', note: 'Full-service hospital — 15 minutes west via Blue Heron Bridge' },
      { name: 'St. Mary\'s Medical Center', url: 'https://www.stmarysmc.com', note: 'Level II trauma center — West Palm Beach, 20 min south' },
      { name: 'Jupiter Medical Center', url: 'https://www.jupitermed.com', note: 'Top-rated regional — 20 min north' },
    ],
    commuteTimes: [
      { destination: 'Palm Beach Gardens', time: '15 min' },
      { destination: 'DJT Airport', time: '20 min' },
      { destination: 'West Palm Beach', time: '20 min' },
      { destination: 'Juno Beach', time: '15 min' },
      { destination: 'Jupiter', time: '25 min' },
      { destination: 'Boca Raton', time: '40 min' },
    ],
    priceRanges: [
      { type: 'Oceanfront Condos (Older Tower)', range: '$400K – $900K', minPrice: 400000, maxPrice: 900000, propertyTypes: ['condo'], amenities: ['sa_has_waterfront_ocean'] },
      { type: 'Oceanfront Condos (Luxury Tower)', range: '$700K – $3M+', minPrice: 700000, propertyTypes: ['condo'], amenities: ['sa_has_waterfront_ocean'] },
      { type: 'Intracoastal Single-Family & Townhomes', range: '$700K – $2.5M+', minPrice: 700000, propertyTypes: ['house', 'townhouse'] },
    ],
    priceNote: {
      lead: 'Weighing a tower against a house? CondoWPB.com, our sister site, covers ',
      linkText: 'researching condo buildings and the buying process',
      tail: ' for Singer Island.',
      href: 'https://www.condowpb.com/singer-island-condos',
    },
    highlights: [
      'Blue Heron Bridge at Phil Foster Park — rated one of the top shore dive sites in the entire world, accessible by foot from the island',
      'John D. MacArthur Beach State Park is one of the finest undeveloped barrier island nature preserves in Florida — 760 acres of pristine beach, mangroves, and reef',
      'Oceanfront condos with direct Atlantic beach access at price points significantly below Palm Beach Island and Boca Raton oceanfront',
      'Low-density island character — the northern half of the island borders state park land, ensuring the view and pace never changes',
      'DJT Airport is 20 minutes away — one of the most accessible oceanfront addresses relative to the airport in Palm Beach County',
      'Palm Beach Gardens\' full dining and retail corridor is 15 minutes across the Blue Heron Bridge',
      'Peanut Island Park and the Intracoastal provide exceptional boating, snorkeling, and fishing without leaving the immediate area',
      'One of the few oceanfront barrier islands in Palm Beach County where buyers can still find value — relative to Boca or Palm Beach, the gap remains significant',
    ],
    keyLinks: [
      { label: 'Phil Foster Park / Blue Heron Bridge', url: 'https://discover.pbcgov.org/parks/pages/PhilFoster.aspx', category: 'Parks & Recreation' },
      { label: 'John D. MacArthur Beach State Park', url: 'https://www.floridastateparks.org/parks-and-trails/john-d-macarthur-beach-state-park', category: 'Parks & Nature' },
      { label: 'Peanut Island Park', url: 'https://discover.pbcgov.org/parks/pages/PeanutIsland.aspx', category: 'Parks & Recreation' },
      { label: 'Sailfish Marina Resort', url: 'https://www.sailfishmarina.com', category: 'Dining & Marina' },
      { label: 'Loggerhead Marinelife Center', url: 'https://www.marinelife.org', category: 'Parks & Nature' },
      { label: 'Palm Beach Gardens Medical Center', url: 'https://www.pbgmc.com', category: 'Healthcare' },
      { label: 'City of Riviera Beach', url: 'https://www.rivierabch.com', category: 'City Resources' },
    ],
    quickFacts: [
      { label: 'Market focus', value: 'Oceanfront condos, barrier island lifestyle, Intracoastal waterfront homes' },
      { label: 'Key advantage', value: 'Atlantic oceanfront living with direct beach access and well-known shore diving at Phil Foster Park' },
      { label: 'Best for', value: 'Oceanfront and Intracoastal condo towers, Blue Heron Bridge diving, Peanut Island access, high seasonal ownership share' },
      { label: 'Standout feature', value: 'Blue Heron Bridge — one of the most famous shore dive sites in the world, accessible by foot from island addresses' },
    ],
    hasMembershipCommunities: false,
    popularNeighborhoods: ['Oceanfront Tower Corridor', 'Intracoastal / West Side', 'MacArthur Park Area'],
    photos: [
      '/images/singer-island/singer-island-sunset-loungers.jpg',
      '/images/singer-island/singer-island-0001.jpeg',
      '/images/singer-island/singer-island-0002.jpeg',
      '/images/singer-island/singer-island-0003.jpeg',
      '/images/singer-island/singer-island-0004.jpeg',
      '/images/singer-island/singer-island-0005.jpeg',
      '/images/singer-island/waterfront-001.jpeg',
    ],
    savedSearches: [
      // Houses only: Singer Island condos belong to condowpb.com. The condo
      // buttons stay until its Singer Island section exists, then point there.
      { label: 'Single-Family Homes', sublabel: 'Palm Beach Isles, Yacht Harbor & Palm Beach Shores', url: singerIslandHomesUrl() },
      { label: 'Homes $3M+', sublabel: 'Single-family, $3M and up', url: singerIslandHomesUrl(3000000) },
      { label: 'Condos', sublabel: 'All condo listings', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Singer%20Island&s[locations][0][state]=FL&s[propertyTypes][0]=condo&s[minPrice]=400000' },
      { label: 'Oceanfront Condos', sublabel: 'Direct ocean views', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Singer%20Island&s[locations][0][state]=FL&s[propertyTypes][0]=condo&s[amenities][0]=sa_has_waterfront_ocean&s[minPrice]=400000' },
      { label: 'Waterfront Condos', sublabel: 'Intracoastal & inlet views', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Singer%20Island&s[locations][0][state]=FL&s[propertyTypes][0]=condo&s[amenities][0]=sa_has_waterfront&s[minPrice]=400000' },
      { label: 'Price Reductions', sublabel: 'Recently reduced listings', url: 'https://search.doyouneedahome.com/search?s[orderBy]=priceReductionDate%2Cdesc&s[page]=1&s[locations][0][city]=Singer%20Island&s[locations][0][state]=FL&s[minPrice]=400000' },
    ],
    lat: 26.7939, lng: -80.0427,
  },
  {
    slug: 'hobe-sound',
    name: 'Hobe Sound',
    type: 'City',
    region: 'Treasure Coast',
    description: 'A quiet, nature-rich Martin County community between Jupiter and Stuart — with Jonathan Dickinson State Park, Blowing Rocks Preserve, and a deliberately preserved, low-density character that old Florida buyers have treasured for decades.',
    overview:
      'Hobe Sound occupies a rare position on the Florida coast: a community that has intentionally stayed small. Sitting between Jupiter to the south and Stuart to the north, this unincorporated Martin County community is defined by what it is not — not dense, not commercial, not developed beyond what its residents want it to be. Martin County\'s growth management regulations, among the strictest in the state, have preserved the character here in a way that makes Hobe Sound feel like the Florida that existed before the interstates arrived.\n\nJonathan Dickinson State Park — 11,500 acres of river, scrub, and wetland — begins at the community\'s western edge. Hobe Sound National Wildlife Refuge protects nearly 1,000 acres of barrier island and Intracoastal habitat to the east. Blowing Rocks Preserve, one of The Nature Conservancy\'s most significant Florida properties, sits just south on Jupiter Island, preserving the largest Anastasia limestone outcropping on the Atlantic coast and creating a beach experience found nowhere else in the state. Between these protected areas, Hobe Sound is a community of estate homes on the mainland, beach cottages on the barrier island, equestrian properties in the rural interior, and a local downtown of independent shops and restaurants that has the character of a Florida town from another era.',
    lifestyle: 'What Hobe Sound offers is low density and protected land: Jonathan Dickinson State Park, the Hobe Sound National Wildlife Refuge, and Blowing Rocks Preserve wrap the community, and much of the surrounding acreage cannot be developed. Housing runs from modest mainland cottages and gated golf communities to oceanfront estates on Jupiter Island. Jupiter is 10 minutes south for every amenity. The peace here is not accidental — it is protected by statute and fiercely defended by the people who live here.',
    localLoves: [
      'Jonathan Dickinson State Park — 11,500 acres of Florida wilderness with kayak eco-tours, camping, fishing, and some of the most pristine river scenery in the state',
      'Blowing Rocks Preserve (Jupiter Island) — a Nature Conservancy preserve protecting the state\'s largest Anastasia limestone rock formation, extraordinary beach and snorkeling access',
      'Hobe Sound National Wildlife Refuge — 735 acres of protected barrier island and Intracoastal habitat with rare sea turtle nesting beaches',
      'Hobe Sound Beach — a quiet, natural barrier island beach with sea turtle nesting in season',
      'Bridge Road shops and restaurants — the community\'s small independent downtown strip with a genuine local character',
      'Florida East Coast Railway history — Hobe Sound\'s original character was shaped by Flagler\'s railroad era and the wealthy families who wintered here',
      'Peck Lake Park — a mile of boardwalk through pine flatwoods, baygall, oak hammock and mangrove to an observation deck on the Indian River Lagoon, free and open sunrise to sunset',
      'Dark skies and natural silence — one of the least light-polluted communities in South Florida',
      'Jupiter (10 min south) — full access to Jupiter\'s dining, marina, medical, and shopping without living there',
    ],
    subNeighborhoods: [
      { name: 'Hobe Sound Barrier Island (A1A)', description: 'The oceanfront and Intracoastal strip along the barrier island — beach cottages, older estates, and a quiet residential character bookended by the wildlife refuge and Blowing Rocks. Some of the most sought-after and least-available real estate on the Treasure Coast.' },
      { name: 'Gomez Grant / North Dixie Highway', description: 'The mainland residential core — established neighborhoods with mature trees, a mix of mid-century homes and newer construction, and the community\'s most accessible price points.' },
      { name: 'Lost Lake / Equestrian Interior', description: 'Rural and semi-rural properties in the community\'s western reaches — equestrian tracts, acreage properties, and the most privacy available in this part of Martin County.' },
    ],
    dining: [
      'Crazy Fish Bar & Grill — Hobe Sound\'s beloved casual waterfront institution on the Intracoastal',
      'Harry & the Natives — a community landmark for breakfast and lunch, pure Old Florida character',
      'Whalers — waterfront dining and bar with a relaxed local following',
      'Bridge Road Shoppes — small cluster of independent restaurants and cafés in the downtown strip',
      'Jupiter (10 min south) — Guanabanas, Harborside Place, Sinclairs, and the full Jupiter dining scene',
      'Stuart (20 min north) — The Gafford, Osceola Street Café, and Stuart\'s acclaimed downtown dining',
    ],
    outdoorActivities: [
      'Jonathan Dickinson State Park — kayak the Loxahatchee River, camp under the stars, spot manatees and river otters',
      'Hobe Sound National Wildlife Refuge — sea turtle nesting beach walks May–October, birding, natural beach access',
      'Blowing Rocks Preserve — tide pool exploring, snorkeling the rocky reef, and one of Florida\'s most extraordinary beach landscapes',
      'Hobe Sound Beach — quiet barrier island beach with sea turtle nesting and no commercial development',
      'Intracoastal fishing and paddling — snook, redfish, and tarpon in the Indian River Lagoon year-round',
      'Equestrian riding — interior acreage properties with access to Florida trail corridors',
      'Peck Lake Park — a free Martin County park off Gomez Avenue where a mile of boardwalk crosses four habitats to a covered deck on the Intracoastal',
      'Peck Lake — the sheltered stretch of Intracoastal off that shoreline, a well-known anchorage and estuary habitat reached by boat, excellent for birding',
    ],
    schoolOverview: 'Hobe Sound students attend Martin County Public Schools, a district that has historically received high marks in Florida\'s annual school grading system. Private school options include The Pine School in Hobe Sound and Jupiter Christian School roughly 10 minutes south. Buyers should verify current grades and attendance boundaries with the district.',
    schoolList: [
      {
        category: 'Public Schools',
        schools: [
          { name: 'Hobe Sound Elementary School', url: 'https://www.martinschools.org' },
          { name: 'Murray Middle School', url: 'https://www.martinschools.org' },
          { name: 'South Fork High School', url: 'https://www.martinschools.org' },
        ],
      },
      {
        category: 'Private Schools',
        schools: [
          { name: 'The Pine School (Hobe Sound)', url: 'https://www.thepineschool.org' },
          { name: 'Jupiter Christian School (10 min south)', url: 'https://www.jupiterchristian.org' },
        ],
      },
    ],
    hospitals: [
      { name: 'Jupiter Medical Center', url: 'https://www.jupitermed.com', note: 'Top-rated regional hospital — 15 minutes south in Jupiter' },
      { name: 'Cleveland Clinic Martin North (Stuart)', url: 'https://my.clevelandclinic.org', note: 'Full-service Cleveland Clinic — 25 min north' },
    ],
    commuteTimes: [
      { destination: 'Jupiter', time: '10 min' },
      { destination: 'Stuart', time: '25 min' },
      { destination: 'Palm Beach Gardens', time: '25 min' },
      { destination: 'DJT Airport', time: '35 min' },
      { destination: 'Port St. Lucie', time: '35 min' },
      { destination: 'West Palm Beach', time: '45 min' },
    ],
    linkedNeighborhoods: [],
    priceRanges: [
      { type: 'Mainland Single-Family', range: '$400K – $900K', minPrice: 400000, maxPrice: 900000, propertyTypes: ['house'] },
      { type: 'Barrier Island Cottages & Homes', range: '$700K – $3M+', minPrice: 700000, propertyTypes: ['house'] },
      { type: 'Acreage / Equestrian Properties', range: '$600K – $2.5M+', minPrice: 600000 },
    ],
    highlights: [
      'Jonathan Dickinson State Park — 11,500 acres of protected Florida wilderness begins at the community\'s edge, with kayaking, camping, and rare river ecology',
      'Martin County\'s strict growth management laws are legally protected — the low-density, small-town character here is structurally preserved, not just hoped for',
      'Blowing Rocks Preserve is one of The Nature Conservancy\'s flagship Florida properties — a beach and snorkeling experience that cannot be replicated anywhere else in South Florida',
      'Hobe Sound National Wildlife Refuge protects nearly 1,000 acres of barrier island habitat including some of the most active sea turtle nesting beaches on the Atlantic coast',
      'Martin County Schools have historically received high marks in Florida\'s annual district grading system — verify current grades and boundaries with the district',
      'Jupiter is 10 minutes south — every amenity, medical, and dining option accessible without sacrificing the Hobe Sound pace',
      'One of the darkest and quietest communities in South Florida — genuine natural silence within 45 minutes of West Palm Beach',
      'The Pine School offers a respected private K-12 option within the community itself',
    ],
    keyLinks: [
      { label: 'Jonathan Dickinson State Park', url: 'https://www.floridastateparks.org/parks-and-trails/jonathan-dickinson-state-park', category: 'Parks & Nature' },
      { label: 'Hobe Sound National Wildlife Refuge', url: 'https://www.fws.gov/refuge/hobe-sound', category: 'Parks & Nature' },
      { label: 'Blowing Rocks Preserve', url: 'https://www.nature.org/en-us/get-involved/how-to-help/places-we-protect/blowing-rocks-preserve', category: 'Parks & Nature' },
      { label: 'The Pine School', url: 'https://www.thepineschool.org', category: 'Education' },
      { label: 'Martin County Schools', url: 'https://www.martinschools.org', category: 'Education' },
      { label: 'Jupiter Medical Center', url: 'https://www.jupitermed.com', category: 'Healthcare' },
      { label: 'Martin County Government', url: 'https://www.martin.fl.us', category: 'City Resources' },
    ],
    quickFacts: [
      { label: 'Market focus', value: 'Barrier island cottages and estates, mainland single-family, equestrian acreage' },
      { label: 'Key advantage', value: 'The most preserved, nature-rich coastal community in South Florida — legally protected low-density character, extensive state park and refuge land, and the Martin County school district' },
      { label: 'Best for', value: 'State park, refuge and preserve land, Old Florida architecture, gated golf communities, Jupiter Island oceanfront estates, Martin County school district' },
      { label: 'Standout feature', value: 'Blowing Rocks Preserve and Jonathan Dickinson State Park — two of Florida\'s most extraordinary natural sites flank the community on both sides' },
    ],
    hasMembershipCommunities: false,
    popularNeighborhoods: ['Hobe Sound Barrier Island', 'Gomez Grant', 'Lost Lake / Equestrian Interior'],
    photos: [
      '/images/hobe-sound/local-bridge-road-tunnel.jpg',
      '/images/hobe-sound/local-hobe-sound-entry-sign.jpg',
      '/images/hobe-sound/local-beach-empty-sand.jpg',
      '/images/hobe-sound/local-blowing-rocks-beach.jpg',
      '/images/hobe-sound/local-county-line-sign.jpg',
      '/images/hobe-sound/local-peck-lake-observation-deck.jpg',
      '/images/hobe-sound/local-peck-lake-boardwalk-mangrove.jpg',
      '/images/hobe-sound/local-bridge-road-curve.jpg',
    ],
    lat: 27.0597, lng: -80.1367,
  },
  {
    slug: 'palm-city',
    name: 'Palm City',
    type: 'City',
    region: 'Treasure Coast',
    description: 'A water-oriented Martin County community along the South Fork of the St. Lucie River — known for the Martin County school district, gated waterfront communities with private dockage, and a setting that blends suburban ease with genuine Florida nature.',
    overview:
      'Palm City sits in one of Martin County\'s most desirable corridors — west of Stuart along I-95 and the South Fork of the St. Lucie River, with quick access north to Port St. Lucie and south toward Jupiter. While Stuart gets the attention for its historic downtown and fishing culture, Palm City has quietly become the county\'s preferred address for buyers who prioritize school access, lot size, and waterfront living over downtown walkability.\n\nThe community is defined by the South Fork — a navigable, scenic river that winds through the county\'s landscape and gives Palm City its most distinctive real estate: gated communities with boat docks, riverfront estates on private coves, and newer construction neighborhoods set back from the water at accessible prices. Harbour Ridge Yacht & Country Club, one of the Treasure Coast\'s most acclaimed private clubs, anchors the luxury market here. Crane Creek Country Club, Cobblestone Country Club, and a series of well-regarded gated communities round out the offering at multiple price points.\n\nThe Martin County school district is the other defining draw, having historically received high marks in Florida\'s annual grading system. Buyers choosing Palm City over Palm Beach Gardens typically cite school access, the lower density, and the ability to buy significantly more home for the same dollar. School grades and attendance boundaries are updated annually and should be verified directly with Martin County Public Schools.',
    lifestyle: 'Palm City draws a deliberate buyer — someone who has considered their options across the Treasure Coast and Palm Beach County and made a specific quality-of-life choice. The draws are the Martin County school district, South Fork riverfront and canal-front homes with dockage, gated golf and country-club communities, multi-acre equestrian parcels in Palm City Farms, and direct I-95 and Turnpike access without downtown Stuart traffic. Housing is more established and lower-density than neighboring Port St. Lucie. The social anchors are the private clubs, the river, and the community events calendar.',
    localLoves: [
      'South Fork of the St. Lucie River — navigable, scenic, and one of the best fishing and paddling waterways on the Treasure Coast',
      'Harbour Ridge Yacht & Country Club — one of Florida\'s most acclaimed private equity clubs, with two golf courses, a marina, tennis, and extensive amenity programming',
      'Leighton Park — community waterfront park with boat ramp, fishing pier, and picnic areas',
      'Oak Park and other nature reserves — Martin County maintains extensive greenway connections through Palm City',
      'Stuart waterfront (10 min east) — Osceola Street, Manatee Pocket, the full Stuart downtown dining and marina scene',
      'Great Wolf Lodge (nearby I-95 corridor) — an indoor water park resort drawing visitors from across South Florida',
      'Indian River Lagoon access — estuary paddling and fishing throughout the river system',
      'Walmart, Publix, Target, and full retail corridors along SW Martin Highway',
    ],
    subNeighborhoods: [
      { name: 'Harbour Ridge Yacht & Country Club', description: 'A private equity club on the St. Lucie River with two Arnold Palmer–designed golf courses, a full-service marina, tennis, croquet, and an active social calendar. Membership required, equity buy-in.' },
      { name: 'Cobblestone Country Club', description: 'An established gated golf community with mature landscaping, a well-maintained course, and consistent resale demand for country club amenities at approachable price points.' },
      { name: 'Crane Creek Country Club', description: 'One of Palm City\'s earlier and more established communities — golf, pool, and clubhouse in a quieter setting with a loyal long-term resident base.' },
      { name: 'Riverfront / Non-Gated Estates', description: 'Custom waterfront estates on the South Fork and its tributaries — private docks, deep-water access, and a more individual residential character than the managed communities.' },
      { name: 'Clubhouse Pointe / Newer Communities', description: 'Newer construction neighborhoods in Palm City\'s western reaches — larger lots and a range of price points.' },
    ],
    dining: [
      'Stuart Waterfront (10 min east) — The Gafford, Osceola Street Café, Sailor\'s Return, and Manatee Pocket dining',
      'Mulligan\'s Beach House Bar & Grill — popular waterfront casual dining accessible from Palm City',
      'Harbour Ridge dining (members) — full-service clubhouse dining for club members',
      'Sprouts, Publix, and local dining along SW Martin Highway — the community\'s everyday retail and casual dining corridor',
      'Port St. Lucie (20 min north) — Tradition Town Center dining corridor',
      'Twisted Grille Palm City — local casual dining with consistent following',
    ],
    outdoorActivities: [
      'South Fork St. Lucie River — boating, kayaking, paddleboarding, and exceptional inshore fishing from private docks',
      'Harbour Ridge marina — full-service yacht club with Intracoastal and offshore access for members',
      'Leighton Park — public boat ramp and river access, fishing, and waterfront walks',
      'Indian River Lagoon paddling — world-class estuary with multiple launch points through Martin County',
      'Martin County Equestrian Trails — preserved corridors and trail access in the community\'s rural areas',
      'Jonathan Dickinson State Park — 11,500 acres of wilderness 20 minutes south near Hobe Sound',
      'St. Lucie Inlet State Park — offshore Atlantic access 30 minutes east via the river',
      'Golf — multiple courses within the community and adjacent to it, from private to semi-private',
    ],
    schoolOverview: 'Palm City is served by Martin County Public Schools, a district that has historically received high marks in the Florida Department of Education\'s annual grading system and reports smaller average class sizes than several neighboring counties. Buyers should review current district grades and confirm attendance boundaries directly with Martin County Public Schools.',
    schoolList: [
      {
        category: 'Public Schools',
        schools: [
          { name: 'Palm City Elementary School', url: 'https://www.martinschools.org' },
          { name: 'Hidden Oaks Middle School', url: 'https://www.martinschools.org' },
          { name: 'Martin County High School', url: 'https://www.martinschools.org' },
          { name: 'South Fork High School', url: 'https://www.martinschools.org' },
        ],
      },
      {
        category: 'Private Schools',
        schools: [
          { name: 'The Pine School (Hobe Sound)', url: 'https://www.thepineschool.org' },
          { name: 'St. Joseph Catholic School (Stuart)', url: 'https://www.stjosephstuart.org' },
        ],
      },
    ],
    hospitals: [
      { name: 'Cleveland Clinic Martin North Hospital', url: 'https://my.clevelandclinic.org', note: 'Full-service — 15 minutes east in Stuart' },
      { name: 'Cleveland Clinic Martin South Hospital', url: 'https://my.clevelandclinic.org', note: 'Full-service — Stuart south campus, 15 min' },
      { name: 'Jupiter Medical Center', url: 'https://www.jupitermed.com', note: 'Top-rated — 35 min south' },
    ],
    commuteTimes: [
      { destination: 'Stuart', time: '10 min' },
      { destination: 'Port St. Lucie', time: '20 min' },
      { destination: 'Jupiter', time: '35 min' },
      { destination: 'Palm Beach Gardens', time: '45 min' },
      { destination: 'DJT Airport', time: '55 min' },
      { destination: 'Vero Beach', time: '40 min' },
    ],
    linkedNeighborhoods: [],
    priceRanges: [
      { type: 'Non-Gated Single-Family', range: '$400K – $800K', minPrice: 400000, maxPrice: 800000, propertyTypes: ['house'] },
      { type: 'Gated Golf Communities', range: '$500K – $1.5M', minPrice: 500000, amenities: ['sa_rapb_membership_required'], propertyTypes: ['house'] },
      { type: 'Waterfront & River Estates', range: '$900K – $4M+', minPrice: 900000, propertyTypes: ['house'], amenities: ['sa_has_waterfront'] },
      { type: 'Harbour Ridge (Equity Club)', range: '$600K – $3M+', minPrice: 600000, amenities: ['sa_rapb_membership_required'] },
    ],
    highlights: [
      'Served by the Martin County School District — verify current assignment for a specific address with the district',
      'Harbour Ridge Yacht & Country Club is one of the Treasure Coast\'s most acclaimed private equity clubs — two Arnold Palmer golf courses, a full marina, and an exceptional amenity program',
      'South Fork St. Lucie River access gives Palm City a boating lifestyle that most inland communities at this price point cannot offer',
      'Martin County\'s growth management regulations preserve the community\'s density and character — this is not a community that will densify over time',
      'Cleveland Clinic\'s two full-service hospitals in Stuart provide world-class healthcare 10–15 minutes from Palm City addresses',
      'I-95 access at Exit 101 makes Palm City one of the most commutable of the Treasure Coast communities — 45 minutes to Palm Beach Gardens, 50 minutes to DJT airport',
      'Price points are 25–40% below comparable waterfront and golf communities in Palm Beach Gardens or Jupiter',
      'The South Fork provides direct navigation to the St. Lucie Inlet and Atlantic Ocean for serious boaters',
    ],
    keyLinks: [
      { label: 'Harbour Ridge Yacht & Country Club', url: 'https://www.harbourridge.com', category: 'Golf & Recreation' },
      { label: 'Leighton Park', url: 'https://www.martin.fl.us', category: 'Parks & Recreation' },
      { label: 'Martin County Schools', url: 'https://www.martinschools.org', category: 'Education' },
      { label: 'Cleveland Clinic Martin North', url: 'https://my.clevelandclinic.org', category: 'Healthcare' },
      { label: 'Jonathan Dickinson State Park', url: 'https://www.floridastateparks.org/parks-and-trails/jonathan-dickinson-state-park', category: 'Parks & Nature' },
      { label: 'Martin County Government', url: 'https://www.martin.fl.us', category: 'City Resources' },
    ],
    quickFacts: [
      { label: 'Market focus', value: 'Gated golf and waterfront communities, river estate homes, and move-up single-family homes inside the Martin County school district' },
      { label: 'Key advantage', value: 'The Martin County school district, Cleveland Clinic hospitals, and waterfront golf living at 25–40% below Palm Beach Gardens pricing' },
      { label: 'Best for', value: 'Martin County school district, St. Lucie River access and dockage, gated golf and country-club communities, equestrian acreage in Palm City Farms' },
      { label: 'Standout feature', value: 'Harbour Ridge Yacht & Country Club — one of the Treasure Coast\'s most acclaimed private clubs, with a marina giving direct access to the Atlantic Ocean' },
    ],
    hasMembershipCommunities: true,
    popularNeighborhoods: ['Harbour Ridge', 'Cobblestone Country Club', 'Crane Creek CC', 'Riverfront Estates', 'Clubhouse Pointe'],
    photos: [
    ],
    lat: 27.1711, lng: -80.2803,
  },
  {
    slug: 'port-salerno',
    name: 'Port Salerno',
    type: 'City',
    region: 'Treasure Coast',
    description: 'Stuart\'s working waterfront village on the Manatee Pocket — charter fishing boats, waterfront restaurants, and Old Florida character on the Treasure Coast.',
    metaTitle: 'Port Salerno, FL Homes for Sale | DO Homes Group',
    metaDescription: 'Port Salerno, FL homes for sale on the Manatee Pocket — a waterfront fishing village with charter boats, waterfront dining, and affordable Intracoastal real estate.',
    overview:
      'Port Salerno is a community that rewards buyers who find it. Sitting on the Manatee Pocket — a protected harbor fed by the South Fork of the St. Lucie River — this unincorporated community south of Stuart is the Treasure Coast\'s most authentic fishing village. Charter boats line the docks. Waterfront restaurants have been feeding anglers and locals for decades. The pace is unhurried, the character is genuine, and the real estate offers Intracoastal waterfront access at prices that comparable properties in Jupiter or Juno Beach stopped offering years ago.\n\nPort Salerno is technically an unincorporated community within Martin County, but it has a clear identity and a distinct address. The Manatee Pocket is one of the best-protected natural harbors on the Treasure Coast — deep enough for sport fishing boats, calm enough for kayaks, and lined with a waterfront commercial strip that includes some of the region\'s most beloved seafood restaurants. Waterfront and canal homes here give buyers private dock access to the Pocket, the Indian River Lagoon, and the Atlantic Ocean through the St. Lucie Inlet with minimal offshore miles.\n\nPort Salerno keeps a clear identity of its own, though much of it shares the 34997 ZIP code with Stuart and it\'s unincorporated Martin County rather than a standalone municipality — a detail that trips up out-of-town buyers Googling whether Port Salerno is "a real city." What matters more than the technicality is the market itself: waterfront and canal-front inventory here has historically lagged well behind comparable Stuart, Jupiter, and Juno Beach pricing, giving buyers a longer runway before Port Salerno catches up to its neighbors.\n\nFor buyers who want the Treasure Coast waterfront lifestyle at the most accessible price point — with Stuart\'s acclaimed downtown 10 minutes north and Jupiter 30 minutes south — Port Salerno is one of the region\'s best-kept real estate opportunities.',
    // Port Salerno's head term is an entity/tourism SERP: knowledge panel, AI
    // Overview, PAA and carousels, with the blue links going to Wikipedia and the
    // county tourism board. Competing brokerages were being cited in the AI
    // Overview while this page offered nothing extractable. These notes and FAQs
    // answer the live PAA questions plainly, the way Loxahatchee's do.
    placeNotes: [
      {
        heading: "Where is Port Salerno, and what county is it in?",
        body: "Port Salerno is in Martin County, Florida, on the Treasure Coast. It sits on the Manatee Pocket, a protected natural harbor fed by the South Fork of the St. Lucie River, immediately south of Stuart and north of Hobe Sound. It is unincorporated — a Census-Designated Place rather than an incorporated town — so there is no city hall, no mayor and no municipal police department. Property taxes, permitting, land use decisions and law enforcement all run through Martin County and the Martin County Sheriff's Office. The 2020 census counted 10,401 residents.",
      },
      {
        heading: "Is Port Salerno part of Stuart?",
        body: "No — but the mail says otherwise, which is why the question comes up constantly. Port Salerno is unincorporated Martin County and sits outside the City of Stuart's limits, yet much of it shares the 34997 ZIP code with Stuart, so listings and mail routinely read Stuart, FL 34997 for a home that is squarely in Port Salerno. A mailing address does not establish city limits, millage, utilities or permitting authority. The distinction is worth money: an unincorporated parcel pays no City of Stuart millage, paying lighter county Municipal Service Taxing Units for fire, parks and stormwater instead — a thinner bundle of services for a lower total rate. Verify the line items for any specific parcel with the Martin County Property Appraiser.",
        links: [
          { label: "Port Salerno vs Stuart", href: "/blog/port-salerno-vs-stuart" },
          { label: "Waterfront buyer's guide", href: "/blog/waterfront-homes-port-salerno-buyers-guide" },
        ],
      },
      {
        heading: "What Port Salerno is known for",
        body: "A working waterfront rather than a resort one. The Manatee Pocket is a genuine commercial and charter fishing harbor — boats that go out to earn a living, not to decorate a marina — and the restaurants, boatyards and galleries along the water grew up serving that fleet. Sandsprit Park sits near the mouth of the Pocket with boat ramps and shoreline fishing. The St. Lucie Inlet puts the Atlantic within a short run of the docks, which is why so much of the region's sport fishing fleet is based here. The Old Florida character is both the draw and the constraint: the housing stock skews to older cottages and canal homes, and the waterfront commercial strip has stayed stubbornly independent.",
        links: [
          { label: "The Manatee Pocket guide", href: "/blog/manatee-pocket-guide" },
          { label: "History of Port Salerno", href: "/blog/history-of-port-salerno-florida" },
        ],
      },
    ],
    faqs: [
      {
        q: "What county is Port Salerno, FL in?",
        a: "Port Salerno is in Martin County, Florida, on the Treasure Coast, immediately south of Stuart. It is unincorporated, so Martin County handles property taxes, permitting, schools and law enforcement directly — there is no separate city government.",
      },
      {
        q: "Is Port Salerno part of Stuart, FL?",
        a: "No. Port Salerno is unincorporated Martin County and lies outside the City of Stuart's limits. The confusion comes from the mail: much of Port Salerno shares the 34997 ZIP code with Stuart, so listings often show a Stuart address on a Port Salerno home. The address does not determine city limits, millage, utilities or permitting authority.",
      },
      {
        q: "What is Port Salerno known for?",
        a: "Its working waterfront on the Manatee Pocket — a protected natural harbor that still hosts a commercial and charter fishing fleet, waterfront seafood restaurants, boatyards and an arts district. It is also known for fast offshore access through the St. Lucie Inlet, which is why much of the Treasure Coast sport fishing fleet is based here.",
      },
      {
        q: "What is Port Salerno close to?",
        a: "Stuart is about 10 minutes north and Jensen Beach about 15. Jupiter and Port St. Lucie are each roughly 30 minutes, Palm Beach Gardens about 45, and President Donald J. Trump International Airport about 55 minutes south. The Hutchinson Island beaches, including Bathtub Beach, are about 20 minutes northeast.",
      },
      {
        q: "When was Port Salerno founded?",
        a: "There is no clean answer. The community's own site and most regional sources give 1894, while other references place the settlement in the 1920s. The firmest documentary markers are the hand-dug opening of the St. Lucie Inlet in 1892 and a Salerno post office operating from 1909.",
      },
      {
        q: "Is Port Salerno a good place to live?",
        a: "It suits people who want the water to be the point — dock access, a short run to the inlet and an unpolished village character — and it remains one of the more affordable ways to own Intracoastal-access property in the region. The trade-offs are real: the housing stock is older, a good deal of it is on septic rather than sewer, and there is no walkable downtown of its own. Stuart, ten minutes north, supplies that.",
      },
    ],
    lifestyle: 'Port Salerno is built around a working commercial fishing harbor at the Manatee Pocket, with year-round dockage, quick inlet access, and canal-front homes at prices that no comparable waterfront to the south can match. The housing stock is largely older cottages, single-family homes, and condominiums, and the Old Florida architecture and harbor character are increasingly rare in the region. The social life centers on the water — fishing tournaments, the waterfront restaurant circuit, the charter boat community, and the organic neighborhood gatherings that develop in communities with genuine character.',
    localLoves: [
      'Manatee Pocket — one of the best-protected natural harbors on the east coast, lined with charter boats, waterfront restaurants, and a genuine fishing village atmosphere',
      'Waterfront dining circuit — a cluster of beloved seafood restaurants and waterfront bars that draw from across the Treasure Coast',
      'Charter fishing — some of the most experienced and longest-running charter captains in South Florida operate from the Pocket\'s docks',
      'St. Lucie Inlet access — offshore Atlantic in minutes, sailfish, mahi, wahoo, and kingfish within reach of the Pocket docks',
      'Indian River Lagoon — pristine estuary fishing and paddling from multiple Intracoastal launch points',
      'Stuart downtown (10 min north) — Osceola Street, The Gafford, Lyric Theatre, and the full Stuart experience',
      'Bathtub Beach (Hutchinson Island) — natural tidal pool beach 20 minutes northeast',
      'Authentic Florida character — no chain restaurants on the Pocket waterfront, just the real thing',
    ],
    subNeighborhoods: [
      { name: 'Manatee Pocket Waterfront', description: 'The heart of Port Salerno — homes and docks directly on the Pocket, the charter boat marina district, and the waterfront restaurant strip. The most sought-after and most authentic addresses in the community.' },
      { name: 'Salerno Road / US-1 Corridor', description: 'The community\'s mainland residential core — established homes, cottages, and modest single-family properties within 5 minutes of the Pocket waterfront.' },
      { name: 'Canal & Intracoastal Homes', description: 'Canal-front homes off the Manatee Pocket with private docks and navigable water access to the Lagoon and Inlet — the sweet spot of the Port Salerno market for value-focused boaters.' },
    ],
    dining: [
      'Shrimper\'s Waterfront Grill — longtime Manatee Pocket institution with fresh local seafood and waterfront views',
      "Conchy Joe's Seafood (Jensen Beach) — one of the most famous Old Florida waterfront seafood houses on the Treasure Coast, 15 min north",
      'Sailor\'s Return Waterfront Restaurant — a fixture on the Treasure Coast dining scene, fresh fish and local character',
      'Manatee Pocket Waterfront bars — a rotating cast of local waterfront spots serving the charter boat crowd and locals',
      'Stuart (10 min north) — The Gafford, Osceola Street Café, and the full Stuart dining scene',
      'The Dog Bar (Stuart) — the Treasure Coast\'s most beloved casual local bar, 10 min',
    ],
    outdoorActivities: [
      'Manatee Pocket — offshore charter fishing, Intracoastal kayaking, and waterfront exploring from the dock',
      'St. Lucie Inlet State Park — direct Atlantic access through the Inlet, snorkeling and pristine beach, 20 min by boat',
      'Indian River Lagoon — paddleboarding, kayaking, and exceptional inshore fishing from the Pocket and surrounding waterways',
      'Sailfish season — November–April offshore sailfish, mahi, and wahoo within 20 miles of the Inlet',
      'Bathtub Beach (Hutchinson Island) — natural tidal pool beach, 20 min northeast by car',
      'Jonathan Dickinson State Park — wilderness kayaking and nature access, 15 min south near Hobe Sound',
      'Bass fishing in the St. Lucie River tributaries — largemouth and peacock bass year-round',
      'Snorkeling — the Manatee Pocket and the Inlet provide shallow reef snorkeling accessible by kayak or small boat',
    ],
    schoolOverview: 'Port Salerno students attend Martin County Public Schools, a district that has historically received high marks in Florida\'s annual school grading system. Buyers comparing Martin and St. Lucie County addresses should review current district grades and confirm attendance boundaries with each district.',
    schoolList: [
      {
        category: 'Public Schools',
        schools: [
          { name: 'Port Salerno Elementary School', url: 'https://www.martinschools.org' },
          { name: 'Dr. David L. Anderson Middle School', url: 'https://www.martinschools.org' },
          { name: 'Martin County High School', url: 'https://www.martinschools.org' },
          { name: 'Jensen Beach High School', url: 'https://www.martinschools.org' },
        ],
      },
      {
        category: 'Private Schools (Nearby)',
        schools: [
          { name: 'The Pine School (Hobe Sound)', url: 'https://www.thepineschool.org' },
          { name: 'St. Joseph Catholic School (Stuart)', url: 'https://www.stjosephstuart.org' },
        ],
      },
    ],
    hospitals: [
      { name: 'Cleveland Clinic Martin North Hospital', url: 'https://my.clevelandclinic.org', note: 'Full-service — 15 minutes north in Stuart' },
      { name: 'Cleveland Clinic Martin South Hospital', url: 'https://my.clevelandclinic.org', note: 'Closer campus — Stuart south, 10 min north' },
      { name: 'Jupiter Medical Center', url: 'https://www.jupitermed.com', note: 'Top-rated — 30 min south' },
    ],
    commuteTimes: [
      { destination: 'Stuart', time: '10 min' },
      { destination: 'Jensen Beach', time: '15 min' },
      { destination: 'Jupiter', time: '30 min' },
      { destination: 'Port St. Lucie', time: '30 min' },
      { destination: 'Palm Beach Gardens', time: '45 min' },
      { destination: 'DJT Airport', time: '55 min' },
    ],
    linkedNeighborhoods: [],
    priceRanges: [
      { type: 'Inland Single-Family Homes', range: '$400K – $550K', minPrice: 400000, maxPrice: 550000, propertyTypes: ['house'] },
      { type: 'Canal Homes with Docks', range: '$500K – $1.5M', minPrice: 500000, propertyTypes: ['house'], amenities: ['sa_has_waterfront'] },
      { type: 'Manatee Pocket Waterfront', range: '$800K – $3M+', minPrice: 800000, amenities: ['sa_has_waterfront'] },
    ],
    highlights: [
      'Manatee Pocket is one of the best-protected natural harbors on the east coast — charter boats, waterfront restaurants, and direct Atlantic access through the St. Lucie Inlet',
      'Canal and waterfront homes here have Intracoastal access — confirm dock rights, depth and bridge clearance by address',
      "The waterfront restaurant row on the Manatee Pocket — Shrimper's and Sailor's Return among them — is a working-harbor dining scene rather than a themed one",
      'Port Salerno students are served by the Martin County School District — verify assignment by address',
      'Cleveland Clinic\'s Martin County hospitals are 10–15 minutes north in Stuart — world-class healthcare accessible from a value-priced waterfront community',
      'Stuart\'s acclaimed historic downtown is 10 minutes north — Osceola Street dining, galleries, the Lyric Theatre, and the full Stuart social scene',
      'The St. Lucie Inlet puts blue water and sailfish within 20 miles of the Pocket docks — one of the most accessible offshore fisheries on the Florida east coast',
      'Authentic Old Florida fishing village character that is genuinely disappearing everywhere else in South Florida',
    ],
    keyLinks: [
      { label: "Conchy Joe's Seafood (Jensen Beach)", url: 'https://www.conchyjoes.com', category: 'Dining' },
      { label: 'St. Lucie Inlet State Park', url: 'https://www.floridastateparks.org/parks-and-trails/st-lucie-inlet-preserve-state-park', category: 'Parks & Nature' },
      { label: 'Indian River Lagoon Program', url: 'https://www.ircf.org', category: 'Parks & Nature' },
      { label: 'Martin County Schools', url: 'https://www.martinschools.org', category: 'Education' },
      { label: 'Cleveland Clinic Martin South', url: 'https://my.clevelandclinic.org', category: 'Healthcare' },
      { label: 'Martin County Government', url: 'https://www.martin.fl.us', category: 'City Resources' },
    ],
    quickFacts: [
      { label: 'Market focus', value: 'Canal homes with docks, Manatee Pocket waterfront, authentic Old Florida waterfront village' },
      { label: 'Key advantage', value: 'The best-value Intracoastal waterfront on the Treasure Coast — Manatee Pocket dock access and Martin County schools at prices that disappeared from Palm Beach County years ago' },
      { label: 'Best for', value: 'Working-waterfront setting at Manatee Pocket, canal-front homes with dockage, Old Florida architecture, lower-priced Martin County waterfront' },
      { label: 'Standout feature', value: 'The Manatee Pocket — a natural harbor with charter boats, beloved waterfront seafood restaurants, and direct access to the Atlantic through one of Florida\'s most pristine inlets' },
    ],
    hasMembershipCommunities: false,
    popularNeighborhoods: ['Manatee Pocket Waterfront', 'Canal Homes', 'Salerno Road Corridor'],
    photos: [
      '/images/port-salerno/local-manatee-pocket-hero.jpg',
      '/images/port-salerno/local-pocket-river-view.jpg',
      '/images/port-salerno/local-manatees-inline.jpg',
    ],
    savedSearches: [
      { label: 'Inland Homes', sublabel: '$400K – $550K', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Port%20Salerno&s[locations][0][state]=FL&s[propertyTypes][0]=house&s[minPrice]=400000&s[maxPrice]=550000' },
      { label: 'Canal Homes with Docks', sublabel: 'Private dock access', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Port%20Salerno&s[locations][0][state]=FL&s[propertyTypes][0]=house&s[amenities][0]=sa_has_waterfront&s[minPrice]=500000' },
      { label: 'Manatee Pocket Waterfront', sublabel: 'Direct Pocket & Intracoastal access', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=Port%20Salerno&s[locations][0][state]=FL&s[amenities][0]=sa_has_waterfront&s[minPrice]=800000' },
    ],
    lat: 27.1494, lng: -80.1944,
  },

  // ── BARRIER ISLAND TOWNS ─────────────────────────────────────
  // Small incorporated towns, not neighborhoods of their mainland neighbours.
  // Ylopo indexes both as cities, so the listings widget only resolves them
  // when they carry type: 'City' — as a Neighborhood it asks for a community
  // record that does not exist over there and gets nothing back.
  {
    slug: 'ocean-ridge',
    name: 'Ocean Ridge',
    type: 'City',
    region: 'Barrier Island',
    description: 'A small, exclusive bayfront town with luxury estates and direct inlet access between Boca and Boynton.',
    overview:
      'Ocean Ridge offers quiet elegance and waterfront living between Palm Beach and Boynton Beach, with direct access to the Intracoastal and Atlantic inlet.',
    quickFacts: [
      { label: 'Homes', value: 'Bayfront estates and luxury homes' },
      { label: 'Amenities', value: 'Marina access, private beaches' },
    ],
  },
  {
    slug: 'manalapan',
    name: 'Manalapan',
    type: 'City',
    region: 'Barrier Island',
    description: 'A small incorporated beachfront town of oceanfront estates.',
    overview:
      'Manalapan delivers the highest level of privacy and luxury on the barrier island, with magnificent oceanfront and lakefront estates on expansive lots.',
    quickFacts: [
      { label: 'Homes', value: 'Oceanfront mega estates' },
      { label: 'Amenities', value: 'Private beaches, gated access' },
    ],
    photos: [
      '/public/Mega Mansion Manalapan walk through/IMG_5344.JPEG',
      '/public/Mega Mansion Manalapan walk through/IMG_5346.JPEG',
      '/public/Mega Mansion Manalapan walk through/IMG_5348.JPEG',
      '/public/Mega Mansion Manalapan walk through/IMG_5345.JPEG',
      '/public/Mega Mansion Manalapan walk through/IMG_5347.JPEG',
    ],
  },
]

export const neighborhoods: CommunityItem[] = [
  // ── JUPITER ──────────────────────────────────────────────────
  {
    slug: 'abacoa',
    name: 'Abacoa',
    type: 'Neighborhood',
    region: 'Jupiter',
    description: 'A walkable New Urbanism master-planned community in Jupiter with tree-lined streetscapes, golf, and walkable town centers.',
    overview:
      'Abacoa is one of Jupiter\'s most sought-after master-planned communities — known for its streetscapes, tree-lined sidewalks, golf, baseball, and walkable town centers. Built with New Urbanist design in mind, Abacoa blends residential living with walkable town centers, parks, and everyday convenience.\n\nUnlike many South Florida communities built around gates and isolated subdivisions, Abacoa was intentionally designed to feel like a real town — and it shows. Developed in the late 1990s and early 2000s as one of Palm Beach County\'s first large-scale New Urbanist communities, Abacoa has matured beautifully — with established landscaping, thriving commercial areas, and long-term homeowner pride. What was once "new" is now one of Jupiter\'s most proven and stable residential communities.',
    lifestyle: 'Abacoa feels active, social, and genuinely connected — without feeling crowded. The community is built around front-porch neighborhoods, community pools, a golf course, and a town center you can walk to from some villages. If walking to dinner matters, start with Antigua and Charleston Court; in Mallory Creek, compare the bike or driving route from the house you’re considering. Roger Dean Chevrolet Stadium brings concerts, spring training games, and community events right to the neighborhood. It\'s rare to find this level of built-in activity in a residential community.',
    localLoves: [
      'Walkable town centers with restaurants, cafés, and local shops',
      'Roger Dean Chevrolet Stadium — MLB spring training and year-round events',
      'Front-porch neighborhoods and genuine "neighbors know neighbors" culture',
      'Community pools and neighborhood parks throughout',
      'Miles of sidewalks, bike paths, and lakes',
      'Quick access to Jupiter Beach, I-95, and downtown Jupiter',
      'Abacoa Golf Club — public course, recently redesigned',
    ],
    subNeighborhoods: [
      { name: 'Mallory Creek', description: 'About 580 Key West–inspired DiVosta homes, townhomes and single-family, with a clubhouse and two heated pools.' },
      { name: 'Newhaven', description: 'Abacoa’s first neighborhood, begun in 1998: about 500 homes on tree-lined streets, with two clubhouses and pools.' },
      { name: 'Antigua', description: 'Live/work and residential townhomes by Main Street, with a clubhouse, resort-style pool and central green.' },
      { name: 'Windsor Park', description: 'Abacoa’s newest village: DiVosta-built single-family homes and townhomes from the mid-2010s.' },
      { name: 'Valencia', description: 'About 137 custom Mediterranean single-family homes, 3–6 bedrooms, many with pools.' },
      { name: 'Martinique', description: 'Caribbean-style townhomes and single-family homes with a clubhouse, pool and fitness center.' },
      { name: 'Canterbury Place', description: '144 single-family homes and 173 townhomes around a lake, in a Tuscan and French country style.' },
      { name: 'Charleston Court', description: 'Victorian-style three-bedroom townhomes overlooking Abacoa Golf Club.' },
      { name: 'Osceola Woods', description: 'About 146 three-story townhomes near Downtown Abacoa, backing onto a nature preserve.' },
      { name: 'Tuscany', description: 'A Mediterranean-style village of 446 single-family homes and townhomes with a clubhouse and heated pool.' },
      { name: 'Dakota Drive', description: 'A street through several villages, not a village itself. Some of its townhomes are filed under Canterbury Place.' },
    ],
    priceRanges: [
      { type: 'Condos & Townhomes', range: '$400K – $600K', minPrice: 400000, maxPrice: 600000, propertyTypes: ['condo', 'townhouse'] },
      { type: 'Single-Family Homes', range: '$600K – $1.2M+', minPrice: 600000, maxPrice: 1200000, propertyTypes: ['house'] },
      { type: 'Golf Course Properties', range: '$900K – $1.4M+', minPrice: 900000 },
    ],
    highlights: [
      'New Urbanist design — walkable streetscapes, front porches, and town centers built from the ground up',
      'Roger Dean Chevrolet Stadium brings MLB spring training and live events to the neighborhood',
      'Abacoa Golf Club offers a public, recently redesigned course steps from residential streets',
      'Homes historically hold value well due to location, school zoning, and community design',
      'Diverse home types from condos under $400K to golf-front estates over $1.4M',
      'Nearby public schools include Beacon Cove Intermediate, Dwight D. Eisenhower K-8 and William T. Dwyer High; assignment follows the address',
      '10 minutes to Jupiter Beach, 5 minutes to I-95, 25–30 minutes to Trump International Airport (DJT), depending on traffic',
    ],
    schoolOverview: 'Abacoa has both public and private school access. Assignments follow the address and boundaries change, so check each address against the Palm Beach County Schools attendance boundary maps (elementary, middle and high) rather than assuming a village or the whole community feeds one set of schools.',
    schoolList: [
      {
        category: 'Public Schools',
        schools: [
          { name: 'Beacon Cove Intermediate', url: 'https://www.palmbeachschools.org/fs/pages/15392' },
          { name: 'Dwight D. Eisenhower K-8', url: 'https://www.palmbeachschools.org/fs/pages/18689' },
          { name: 'William T. Dwyer High School', url: 'https://www.palmbeachschools.org/fs/pages/43942' },
        ],
      },
      {
        category: 'Nearby Private Schools',
        schools: [
          { name: 'Jupiter Christian School', url: 'https://www.jupiterchristian.org' },
          { name: 'St. Francis Catholic School', url: 'https://www.stfrancisfl.org' },
          { name: 'The Benjamin School', url: 'https://www.thebenjaminschool.org' },
        ],
      },
    ],
    commuteTimes: [
      { destination: 'Jupiter Beach', time: '10–12 min' },
      { destination: 'I-95', time: '5 min' },
      { destination: 'Florida Turnpike', time: '10 min' },
      { destination: 'Downtown Jupiter', time: '8–10 min' },
      { destination: 'The Gardens Mall', time: '15 min' },
      { destination: 'Trump International Airport (DJT)', time: '25–30 min' },
    ],
    outdoorActivities: [
      'Abacoa Golf Club (public, recently redesigned)',
      'Multiple neighborhood parks and playgrounds',
      'Miles of walking and biking paths',
      'Jupiter & Juno beaches — 10–12 minutes away',
      'Riverbend Park and Loxahatchee River access nearby',
    ],
    quickFacts: [
      { label: 'Home styles', value: 'Single-family homes, townhomes, condos — New Urbanist design' },
      { label: 'Community type', value: 'PUD (Planned Unit Development) within the Town of Jupiter' },
      { label: 'Best for', value: 'Walkable town center, golf course, community pools and parks, mix of townhomes and single-family homes' },
      { label: 'Key draw', value: 'True walkable town center with Roger Dean Stadium, shops, and restaurants' },
    ],
  },
  {
    // Rendered by components/JupiterInletColonyLanding, not the generic
    // template. Facts and sources live in lib/colonyGuide; the listing scope in
    // lib/colonyScope. The fields below feed the directory card, the Jupiter
    // page's neighborhood card and the metadata. It stays listed under Jupiter
    // for navigation only: it is its own municipality, and every line here
    // must say so.
    slug: 'jupiter-inlet-colony',
    name: 'Jupiter Inlet Colony',
    type: 'Neighborhood',
    typeLabel: 'Separate town',
    region: 'Jupiter Island, Palm Beach County',
    dateModified: '2026-11-23',
    metaTitle: 'Jupiter Inlet Colony Homes for Sale | DO Homes Group',
    metaDescription: 'Explore Jupiter Inlet Colony homes for sale, recent sales, and the differences between interior, oceanfront, and inlet or Intracoastal properties.',
    heroHeading: 'Jupiter Inlet Colony Homes for Sale',
    description: 'Its own town of about 236 single-family homes at the southern tip of Jupiter Island, incorporated in 1959, with the Atlantic, Jupiter Inlet and the Intracoastal Waterway on three sides.',
    overview:
      'Jupiter Inlet Colony is a separate municipality, not a Jupiter neighborhood. It was incorporated in 1959 and covers about 0.18 square miles at the southern tip of Jupiter Island, with about 236 single-family homes on eight streets. Interior, Atlantic oceanfront, and inlet or Intracoastal lots each raise different questions about beach access, flood exposure, permits and docks.',
    quickFacts: [
      { label: 'Municipality', value: 'Town of Jupiter Inlet Colony, Palm Beach County. Incorporated 1959. Not part of the Town of Jupiter.' },
      { label: 'Homes', value: 'About 236, all single-family, on eight streets (county parcel records, November 2026)' },
      { label: 'Location', value: 'Southern tip of Jupiter Island: Atlantic to the east, Jupiter Inlet to the south, Intracoastal Waterway to the west' },
      { label: 'Nearby landmark', value: 'Jupiter Inlet Lighthouse, across the Intracoastal Waterway in Jupiter' },
    ],
    lat: 26.9489, lng: -80.0751,
  },
  {
    slug: 'jupiter-country-club',
    name: 'Jupiter Country Club',
    type: 'Neighborhood',
    region: 'Jupiter',
    dateModified: '2026-12-04',
    metaTitle: 'Jupiter Country Club Homes for Sale & Real Estate Guide',
    metaDescription: 'Jupiter Country Club homes for sale, community map, carriage homes, golf course renovation, membership fees, HOA fees and recent sales.',
    description: 'A gated Jupiter community of single-family homes and condominiums with an 18-hole golf course at a private club operated by Invited.',
    overview:
      'Jupiter Country Club is a gated golf community in the Town of Jupiter. Palm Beach County parcel records read in December 2026 show 407 single-family and 149 condominium parcels in its subdivisions. The association website names the Jupiter Country Club homeowners association and separate condominium associations, so ask which ones cover the home you are considering. The club, operated by Invited, has an 18-hole, par-72 course that measures 7,257 yards from the back tees. The club says the course is being reimagined in a multi-year project led by Agustín Pizá and Aspen Golf Construction. A May 2026 announcement scheduled work on the second nine holes for 2027, so ask which holes are open before you plan around golf. Club membership is required with ownership, as confirmed by John Oliver of DO Homes Group on December 4, 2026. Club pages list Full Golf, Associate Golf and Social memberships. Before you buy, ask the club what the requirement means for the specific home and what happens to the membership on resale, and get the answers in writing.',
    quickFacts: [
      { label: 'Homes', value: 'Single-family homes and condominiums' },
      { label: 'Golf', value: '18 holes, par 72, being reimagined in a multi-year project led by Agustín Pizá' },
      { label: 'Club amenities', value: 'Six Har-Tru tennis courts, five pickleball courts, two heated pools, a 24-hour fitness center and dining' },
      { label: 'Membership', value: 'Required with ownership (confirmed by John Oliver, December 4, 2026). Club pages list Full Golf, Associate Golf and Social.' },
    ],
    highlights: [
      '18-hole, par-72 golf course, 7,257 yards from the back tees',
      'Multi-year course reimagining led by Agustín Pizá and Aspen Golf Construction',
      'Six Har-Tru tennis courts and five pickleball courts',
      'Two heated pools, a 24-hour fitness center and clubhouse dining',
      'Single-family homes and condominiums behind a gated entrance',
      'Club membership required with ownership',
    ],
  },
  {
    slug: 'sonoma-isles',
    name: 'Sonoma Isles',
    type: 'Neighborhood',
    region: 'Jupiter',
    searchCity: 'Jupiter',
    description: 'A 275-home gated DiVosta community off Indiantown Road — newer construction on lakefront lots, a 24-hour manned gate, and one of the strongest amenity packages in Jupiter.',
    overview: 'Sonoma Isles is the newest large-scale gated community in Jupiter, built by DiVosta beginning in 2016 on 275 single-family homesites just west of Florida\'s Turnpike off Indiantown Road. Most lots back to water — the community was laid out around a series of interconnected lakes rather than a golf course, which is why so many homes here have a genuine long water view rather than a preserve buffer or a neighbor\'s roofline.\n\nBecause it was built out in a single decade by one builder, Sonoma Isles reads as far more consistent than the older Jupiter communities. Floor plans run from roughly 2,488 to 5,149 square feet under air across eight designs, two to seven bedrooms, with three-car garages common on the larger plans. The trade-off for that newness is price: this is now a $1.6M-plus community, and it competes directly with Jupiter Country Club rather than with Abacoa.',
    lifestyle: 'Newer-construction, family-heavy, and amenity-driven. The clubhouse is the social center — a resort pool with dedicated lap lanes, heated spa, fire pit, fitness center, and a community lounge with a catering kitchen that residents actually book. Tennis, pickleball, and a playground round it out. The 24-hour manned gate matters to a lot of buyers here, particularly seasonal owners and relocating families who want the house watched while they\'re north. Location is the quiet advantage: the Turnpike entrance is under a mile away and I-95 is a straight shot east, so this is one of the easier Jupiter addresses to commute out of.',
    highlights: [
      '275 DiVosta-built homes on lakefront and water-view lots — most homes have a real water view',
      'Eight floor plans from ~2,488 to 5,149 sq ft under air, 2–7 bedrooms, three-car garages on larger plans',
      'Clubhouse with resort pool and lap lanes, heated spa, fire pit, fitness center, and catering-kitchen lounge',
      'Tennis, pickleball, playground, and a 24-hour manned gate',
      'Half a mile from Florida\'s Turnpike, minutes to I-95 — the easiest commute of Jupiter\'s gated communities',
      'Newer construction throughout — impact glass, current codes, and no 1990s renovation projects',
    ],
    priceRanges: [
      { type: 'Single-Family Homes', range: '$1.6M – $3M', minPrice: 1600000, propertyTypes: ['house'] },
    ],
    commuteTimes: [
      { destination: 'Florida\'s Turnpike entrance', time: '2 min' },
      { destination: 'I-95', time: '7 min' },
      { destination: 'Harbourside Place / Jupiter Riverwalk', time: '12–15 min' },
      { destination: 'Jupiter Beach & Carlin Park', time: '15–20 min' },
      { destination: 'Downtown at the Gardens / Legacy Place', time: '15–20 min' },
      { destination: 'DJT Airport', time: '30 min' },
    ],
    schoolList: [
      { category: 'Public Schools', schools: [
        { name: 'Jerry Thomas Elementary School' },
        { name: 'Independence Middle School' },
        { name: 'Jupiter Community High School' },
      ]},
      { category: 'Nearby Private Schools', schools: [
        { name: 'Jupiter Christian School', url: 'https://www.jupiterchristian.org' },
        { name: 'The Benjamin School', url: 'https://www.thebenjaminschool.org' },
      ]},
    ],
    quickFacts: [
      { label: 'Home style', value: 'Single-family, DiVosta-built 2016–2021 — most on lakefront or water-view lots' },
      { label: 'Size & bedrooms', value: '~2,488 – 5,149 sq ft under air; 2–7 bedrooms across eight floor plans' },
      { label: 'Price range', value: '$1.6M – $3M' },
      { label: 'HOA', value: 'Approx. $519/mo — includes lawn care, irrigation, and the manned gate' },
      { label: 'Amenities', value: 'Resort pool with lap lanes, spa, fire pit, fitness center, tennis, pickleball, playground' },
      { label: 'Best for', value: 'Buyers who want turnkey newer construction on water inside a 24-hour manned gate' },
    ],
    similarNeighborhoods: ['jupiter-country-club'],
    video: {
      id: 'UC102bsbYQM',
      title: 'Inside Sonoma Isles | Clubhouse, Pool & Fitness Center Tour in Jupiter, FL',
      durationSeconds: 70,
      uploadDate: '2025-12-18',
      description:
        'A walkthrough of the clubhouse, fitness center, and resort-style community pool inside Sonoma Isles — a DiVosta-built gated community in Jupiter, Florida.',
    },
    photos: [
      '/images/sonoma-isles/sonoma-isles-001.jpeg',
      '/images/sonoma-isles/sonoma-isles-002.jpeg',
      '/images/sonoma-isles/sonoma-isles-003.jpeg',
      '/images/sonoma-isles/sonoma-isles-004.jpeg',
      '/images/sonoma-isles/sonoma-isles-005.jpeg',
      '/images/sonoma-isles/sonoma-isles-006.jpeg',
    ],
  },
  {
    slug: 'jupiter-island',
    name: 'Jupiter Island',
    type: 'Neighborhood',
    region: 'Jupiter',
    // Tested as type: 'City' — Ylopo has a Jupiter Island city record but it
    // returns no listings AND no trends, so the page ends up worse off than it
    // is here, where it at least borrows Jupiter's trends and article cluster.
    // Leave it as a Jupiter neighborhood until Ylopo's island data improves.
    description: 'An ultra-exclusive barrier island community with oceanfront estates and exceptional privacy.',
    overview:
      'Jupiter Island is one of the most exclusive coastal addresses in Palm Beach County, ideal for luxury buyers seeking oceanfront living with the highest level of privacy.',
    quickFacts: [
      { label: 'Homes', value: 'Oceanfront estate homes' },
      { label: 'Amenities', value: 'Private beaches, luxury privacy' },
    ],
  },
  {
    slug: 'sea-oats',
    name: 'Sea Oats',
    type: 'Neighborhood',
    region: 'Juno Beach',
    description: 'A gated community with canal-front homes, private docks, and waterfront amenities.',
    overview:
      'Sea Oats offers gated waterfront living in Juno Beach with private docks and direct boat access to the Intracoastal.',
    quickFacts: [
      { label: 'Homes', value: 'Canal-front estates and homes' },
      { label: 'Amenities', value: 'Private docks, gated security' },
    ],
  },
  {
    slug: 'river-road',
    name: 'River Road',
    type: 'Neighborhood',
    region: 'Jupiter',
    description: 'A canal-side neighborhood with boat access and a relaxed, close-knit community appeal.',
    overview:
      'River Road is ideal for buyers wanting waterway living with a relaxed Jupiter lifestyle and direct access to the Loxahatchee River.',
    quickFacts: [
      { label: 'Homes', value: 'Canal waterfront homes' },
      { label: 'Amenities', value: 'Boat docks, low-traffic interior streets' },
    ],
  },

  // ── PALM BEACH GARDENS ───────────────────────────────────────
  {
    slug: 'pga-national',
    name: 'PGA National',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'A gated golf community of more than 40 neighborhoods around PGA National Resort and its five golf courses, between PGA Boulevard and Northlake Boulevard. Club membership is optional.',
    overview:
      'PGA National is a gated golf community in Palm Beach Gardens, built around a resort and its golf courses between PGA Boulevard and Northlake Boulevard. The master association describes it as 2,340 acres and almost 40 neighborhood associations, with homes from condominiums to custom houses on golf lots. Every owner belongs to the master association and a neighborhood association; club membership is separate and optional.',
    quickFacts: [
      { label: 'Homes', value: 'Condominiums, townhomes, patio homes and single-family homes in more than 40 neighborhoods' },
      { label: 'Club', value: 'Optional. The club lists Golf, Junior Executive, Sports and Resort Social memberships' },
      { label: 'Golf', value: 'Five courses on the resort\'s list, including The Champion, host of the Cognizant Classic in The Palm Beaches' },
    ],
    // Rendered by its own template (components/PgaNationalLanding). Copy, the
    // map and every figure live in lib/pgaNational and lib/pgaNationalMap.
    dateModified: '2026-12-05',
    metaTitle: 'PGA National Homes for Sale & Neighborhood Guide | Palm Beach Gardens',
    metaDescription:
      'PGA National in Palm Beach Gardens: a map of every neighborhood, live homes for sale, golf courses, club membership, gates and 24-month sales by neighborhood.',
    photos: [
      '/images/pga-national/pga-national-001.jpg',
      '/images/pga-national/pga-national-sign-wide.jpg',
      '/images/pga-national/pga-national-006.jpg',
      '/images/pga-national/pga-national-sign-closeup.jpg',
    ],
    lat: 26.8371, lng: -80.1582,
  },
  // PGA National neighborhood guides. Each is rendered by
  // components/PgaNeighborhoodLanding from lib/pgaNational; the entry here
  // registers the URL, the sitemap line and the directory card. Titles and
  // descriptions must match GUIDE_COPY (lib/pgaNational.test.ts checks).
  {
    slug: 'preston-estates-pga-national',
    name: 'Preston Estates',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'Gated custom homes on the largest lots in PGA National, at the southern end of the community behind a 24-hour gate.',
    overview: 'Gated custom homes on the largest lots in PGA National, at the southern end of the community behind a 24-hour gate.',
    quickFacts: [
      { label: 'Community', value: 'A neighborhood inside PGA National, Palm Beach Gardens' },
      { label: 'Club', value: 'PGA National club membership is optional' },
    ],
    dateModified: '2026-12-05',
    metaTitle: 'Preston Estates at PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription:
      'Preston at PGA National: live listings matched by address, lot and home sizes from county records, 24-month sales, the Preston gate and a neighborhood map.',
  },
  {
    slug: 'grand-cay-pga-national',
    name: 'Grand Cay',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'One street of 1990s estate homes inside the Eagleton gate at PGA National, on the lakes beside The Champion course.',
    overview: 'One street of 1990s estate homes inside the Eagleton gate at PGA National, on the lakes beside The Champion course.',
    quickFacts: [
      { label: 'Community', value: 'A neighborhood inside PGA National, Palm Beach Gardens' },
      { label: 'Club', value: 'PGA National club membership is optional' },
    ],
    dateModified: '2026-12-05',
    metaTitle: 'Grand Cay at PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription:
      'Grand Cay at PGA National: one gated street of estate homes by The Champion course. Live listings by address, county lot and home sizes and 24-month sales.',
  },
  {
    slug: 'marlwood-estates-pga-national',
    name: 'Marlwood Estates',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'The largest of PGA National’s original custom-home neighborhoods, in the northwest corner around The Match course.',
    overview: 'The largest of PGA National’s original custom-home neighborhoods, in the northwest corner around The Match course.',
    quickFacts: [
      { label: 'Community', value: 'A neighborhood inside PGA National, Palm Beach Gardens' },
      { label: 'Club', value: 'PGA National club membership is optional' },
    ],
    dateModified: '2026-12-05',
    metaTitle: 'Marlwood Estates at PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription:
      'Marlwood Estates at PGA National: live listings matched by address, county lot and home sizes, 24-month sales, The Match course and a neighborhood map.',
  },
  {
    slug: 'the-island-pga-national',
    name: 'The Island',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'Estate homes on three streets on the west side of PGA National, ringed by preserve behind their own manned gate.',
    overview: 'Estate homes on three streets on the west side of PGA National, ringed by preserve behind their own manned gate.',
    quickFacts: [
      { label: 'Community', value: 'A neighborhood inside PGA National, Palm Beach Gardens' },
      { label: 'Club', value: 'PGA National club membership is optional' },
    ],
    dateModified: '2026-12-05',
    metaTitle: 'The Island at PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription:
      'The Island at PGA National: a privately gated enclave surrounded by preserve. Live listings matched by address, county home and lot sizes and 24-month sales.',
  },
  {
    slug: 'thurston-estates-pga-national',
    name: 'Thurston Estates',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'One of the first neighborhoods built at PGA National, on the lakes and The Fazio course near the resort.',
    overview: 'One of the first neighborhoods built at PGA National, on the lakes and The Fazio course near the resort.',
    quickFacts: [
      { label: 'Community', value: 'A neighborhood inside PGA National, Palm Beach Gardens' },
      { label: 'Club', value: 'PGA National club membership is optional' },
    ],
    dateModified: '2026-12-05',
    metaTitle: 'Thurston Estates at PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription:
      'Thurston at PGA National: custom homes on The Fazio course near the resort. Live listings matched by address, county lot and home sizes and 24-month sales.',
  },
  {
    slug: 'burwick-pga-national',
    name: 'Burwick',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'Custom homes on quarter- to half-acre lots on the north side of PGA National.',
    overview: 'Custom homes on quarter- to half-acre lots on the north side of PGA National.',
    quickFacts: [
      { label: 'Community', value: 'A neighborhood inside PGA National, Palm Beach Gardens' },
      { label: 'Club', value: 'PGA National club membership is optional' },
    ],
    dateModified: '2026-12-05',
    metaTitle: 'Burwick at PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription:
      'Burwick at PGA National: custom homes on larger lots. Live listings matched by address, lot and home sizes from county records, 24-month sales and a map.',
  },
  {
    slug: 'glengary-pga-national',
    name: 'Glengary',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'An original custom-home neighborhood on the east side of PGA National, near Fairway Drive.',
    overview: 'An original custom-home neighborhood on the east side of PGA National, near Fairway Drive.',
    quickFacts: [
      { label: 'Community', value: 'A neighborhood inside PGA National, Palm Beach Gardens' },
      { label: 'Club', value: 'PGA National club membership is optional' },
    ],
    dateModified: '2026-12-05',
    metaTitle: 'Glengary at PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription:
      'Glengary at PGA National: original custom homes on the east side. Live listings matched by address, county lot and home sizes, 24-month sales and a map.',
  },
  {
    slug: 'eagleton-estates-pga-national',
    name: 'Eagleton Estates',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'Two streets of single-family homes built around 1990 inside the Eagleton gate at PGA National.',
    overview: 'Two streets of single-family homes built around 1990 inside the Eagleton gate at PGA National.',
    quickFacts: [
      { label: 'Community', value: 'A neighborhood inside PGA National, Palm Beach Gardens' },
      { label: 'Club', value: 'PGA National club membership is optional' },
    ],
    dateModified: '2026-12-05',
    metaTitle: 'Eagleton Estates at PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription:
      'Eagleton Estates at PGA National: 58 homes inside the Eagleton gate. Live listings matched by address, county home and lot sizes, 24-month sales and a map.',
  },
  {
    slug: 'eagleton-cove-pga-national',
    name: 'Eagleton Cove',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'Sixty-one homes on two streets inside the Eagleton gate at PGA National, about half of them on a lake.',
    overview: 'Sixty-one homes on two streets inside the Eagleton gate at PGA National, about half of them on a lake.',
    quickFacts: [
      { label: 'Community', value: 'A neighborhood inside PGA National, Palm Beach Gardens' },
      { label: 'Club', value: 'PGA National club membership is optional' },
    ],
    dateModified: '2026-12-05',
    metaTitle: 'Eagleton Cove at PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription:
      'Eagleton Cove at PGA National: 61 homes inside the Eagleton gate, half on the water. Live listings matched by address, county sizes and 24-month sales.',
  },
  {
    slug: 'general-pointe-pga-national',
    name: 'General Pointe',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'Eleven golf-course homes on one cul-de-sac inside the Eagleton gate at PGA National.',
    overview: 'Eleven golf-course homes on one cul-de-sac inside the Eagleton gate at PGA National.',
    quickFacts: [
      { label: 'Community', value: 'A neighborhood inside PGA National, Palm Beach Gardens' },
      { label: 'Club', value: 'PGA National club membership is optional' },
    ],
    dateModified: '2026-12-05',
    metaTitle: 'General Pointe at PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription:
      'General Pointe at PGA National: eleven golf-course homes on one street inside the Eagleton gate. Live listings by address, county sizes and recent sales.',
  },
  {
    slug: 'golf-villas-pga-national',
    name: 'Golf Villas',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'Early-1980s condominiums on the Brackenwood streets near the PGA National resort, with two community pools.',
    overview: 'Early-1980s condominiums on the Brackenwood streets near the PGA National resort, with two community pools.',
    quickFacts: [
      { label: 'Community', value: 'A neighborhood inside PGA National, Palm Beach Gardens' },
      { label: 'Club', value: 'PGA National club membership is optional' },
    ],
    dateModified: '2026-12-05',
    metaTitle: 'Golf Villas PGA National Condos for Sale | Palm Beach Gardens',
    metaDescription:
      'Golf Villas condos at PGA National: live listings matched by address, unit sizes and sales from county records, condo ownership questions and a map.',
  },
  {
    slug: 'glenwood-pga-national',
    name: 'Glenwood',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'Two-story townhomes from 1980 on sixteen numbered terraces at PGA National, each with a fenced patio.',
    overview: 'Two-story townhomes from 1980 on sixteen numbered terraces at PGA National, each with a fenced patio.',
    quickFacts: [
      { label: 'Community', value: 'A neighborhood inside PGA National, Palm Beach Gardens' },
      { label: 'Club', value: 'PGA National club membership is optional' },
    ],
    dateModified: '2026-12-05',
    metaTitle: 'Glenwood PGA National Townhomes for Sale | Palm Beach Gardens',
    metaDescription:
      'Glenwood townhomes at PGA National: live listings matched by address, county sizes and 24-month sales, patios, pool and courts, HOA questions and a map.',
  },
  {
    slug: 'barclay-club-pga-national',
    name: 'Barclay Club',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'Late-1980s single-family homes with garages and a community pool in the south-eastern part of PGA National.',
    overview: 'Late-1980s single-family homes with garages and a community pool in the south-eastern part of PGA National.',
    quickFacts: [
      { label: 'Community', value: 'A neighborhood inside PGA National, Palm Beach Gardens' },
      { label: 'Club', value: 'PGA National club membership is optional' },
    ],
    dateModified: '2026-12-05',
    metaTitle: 'Barclay Club PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription:
      'Barclay Club homes for sale at PGA National: live listings matched by address, lot and home sizes, 24-month sales, pool, HOA questions and a map.',
  },
  {
    slug: 'club-cottages-pga-national',
    name: 'Club Cottages',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'One-story cottages from 1981 on Club Drive near the PGA National resort, with their own heated pool.',
    overview: 'One-story cottages from 1981 on Club Drive near the PGA National resort, with their own heated pool.',
    quickFacts: [
      { label: 'Community', value: 'A neighborhood inside PGA National, Palm Beach Gardens' },
      { label: 'Club', value: 'PGA National club membership is optional' },
    ],
    dateModified: '2026-12-05',
    metaTitle: 'Club Cottages PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription:
      'Club Cottages at PGA National: live listings matched by address, county sizes and sales, the heated pool, seasonal ownership questions and a map.',
  },
  {
    slug: 'lexington-green-pga-national',
    name: 'Lexington Green',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'Condominiums with attached garages, private lakes and a community pool beside Masters Park at PGA National.',
    overview: 'Condominiums with attached garages, private lakes and a community pool beside Masters Park at PGA National.',
    quickFacts: [
      { label: 'Community', value: 'A neighborhood inside PGA National, Palm Beach Gardens' },
      { label: 'Club', value: 'PGA National club membership is optional' },
    ],
    dateModified: '2026-12-05',
    metaTitle: 'Lexington Green PGA National Condos for Sale | Palm Beach Gardens',
    metaDescription:
      'Lexington Green condos at PGA National: live listings matched by address, unit sizes and 24-month sales, garages, pool, condo questions and a map.',
  },
  {
    slug: 'eagleton-lakes-pga-national',
    name: 'Eagleton Lakes',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'Zero-lot-line homes inside the Eagleton gate at PGA National, many with private pools.',
    overview: 'Zero-lot-line homes inside the Eagleton gate at PGA National, many with private pools.',
    quickFacts: [
      { label: 'Community', value: 'A neighborhood inside PGA National, Palm Beach Gardens' },
      { label: 'Club', value: 'PGA National club membership is optional' },
    ],
    dateModified: '2026-12-05',
    metaTitle: 'Eagleton Lakes PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription:
      'Eagleton Lakes homes at PGA National: live listings matched by address, county sizes and sales, the 24-hour Eagleton gate, golf and lake lots, a map.',
  },
  {
    slug: 'villa-deste-pga-national',
    name: 'Villa D’Este',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'A Mediterranean-style village of 1990s single-family homes at PGA National, many on golf lots.',
    overview: 'A Mediterranean-style village of 1990s single-family homes at PGA National, many on golf lots.',
    quickFacts: [
      { label: 'Community', value: 'A neighborhood inside PGA National, Palm Beach Gardens' },
      { label: 'Club', value: 'PGA National club membership is optional' },
    ],
    dateModified: '2026-12-05',
    metaTitle: 'Villa D’Este PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription:
      'Villa D’Este homes at PGA National: live listings matched by address, county sizes and 24-month sales, Mediterranean design, golf lots and a map.',
  },
  {
    slug: 'bristol-club-pga-national',
    name: 'Bristol Club',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'Compact one and two-story homes with garages in the south of PGA National, within walking distance of its parks.',
    overview: 'Compact one and two-story homes with garages in the south of PGA National, within walking distance of its parks.',
    quickFacts: [
      { label: 'Community', value: 'A neighborhood inside PGA National, Palm Beach Gardens' },
      { label: 'Club', value: 'PGA National club membership is optional' },
    ],
    dateModified: '2026-12-05',
    metaTitle: 'Bristol Club PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription:
      'Bristol Club homes at PGA National: live listings matched by address, floor sizes and 24-month sales from county records, parks, HOA questions, a map.',
  },
  {
    slug: 'prestwick-chase-pga-national',
    name: 'Prestwick Chase',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'Patio homes and golf-side townhomes from the mid-1980s at PGA National, with a residents’ pool.',
    overview: 'Patio homes and golf-side townhomes from the mid-1980s at PGA National, with a residents’ pool.',
    quickFacts: [
      { label: 'Community', value: 'A neighborhood inside PGA National, Palm Beach Gardens' },
      { label: 'Club', value: 'PGA National club membership is optional' },
    ],
    dateModified: '2026-12-05',
    metaTitle: 'Prestwick Chase PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription:
      'Prestwick Chase at PGA National: patio homes and townhomes listed live, county sizes and sales, published pet, rental and parking rules, and a map.',
  },
  {
    slug: 'windermere-pga-national',
    name: 'Windermere',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'Mediterranean-style townhomes between the Fazio and Palmer courses at PGA National, with a community pool.',
    overview: 'Mediterranean-style townhomes between the Fazio and Palmer courses at PGA National, with a community pool.',
    quickFacts: [
      { label: 'Community', value: 'A neighborhood inside PGA National, Palm Beach Gardens' },
      { label: 'Club', value: 'PGA National club membership is optional' },
    ],
    dateModified: '2026-12-05',
    metaTitle: 'Windermere PGA National Townhomes for Sale | Palm Beach Gardens',
    metaDescription:
      'Windermere townhomes at PGA National: live listings matched by address, county sizes and 24-month sales, the community pool, HOA questions and a map.',
  },
  {
    slug: 'monterey-pointe-pga-national',
    name: 'Monterey Pointe',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'Mediterranean-style homes and attached villas from the 1990s, inside the 24-hour Eagleton gate.',
    overview: 'Mediterranean-style homes and attached villas from the 1990s, inside the 24-hour Eagleton gate.',
    quickFacts: [
      { label: 'Community', value: 'A neighborhood inside PGA National, Palm Beach Gardens' },
      { label: 'Club', value: 'PGA National club membership is optional' },
    ],
    dateModified: '2026-12-05',
    metaTitle: 'Monterey Pointe PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription:
      'Monterey Pointe at PGA National: homes and villas listed live, county sizes and 24-month sales, the Eagleton gate, pool, lease rules and a map.',
  },
  {
    slug: 'patio-homes-pga-national',
    name: 'Patio Homes',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'Attached courtyard homes from the early 1980s on one street, most of them touching the golf course.',
    overview: 'Attached courtyard homes from the early 1980s on one street, most of them touching the golf course.',
    quickFacts: [
      { label: 'Community', value: 'A neighborhood inside PGA National, Palm Beach Gardens' },
      { label: 'Club', value: 'PGA National club membership is optional' },
    ],
    dateModified: '2026-12-05',
    metaTitle: 'Patio Homes PGA National for Sale | Palm Beach Gardens',
    metaDescription:
      'Patio Homes at PGA National: courtyard homes on Old Meadow Way listed live, county sizes and 24-month sales, golf frontage, pool and a map.',
  },
  {
    slug: 'legends-pga-national',
    name: 'Legends',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'Three-bedroom condominium villas with garages from the late 1980s, on Legendary Circle near the resort.',
    overview: 'Three-bedroom condominium villas with garages from the late 1980s, on Legendary Circle near the resort.',
    quickFacts: [
      { label: 'Community', value: 'A neighborhood inside PGA National, Palm Beach Gardens' },
      { label: 'Club', value: 'PGA National club membership is optional' },
    ],
    dateModified: '2026-12-05',
    metaTitle: 'Legends PGA National Condos for Sale | Palm Beach Gardens',
    metaDescription:
      'Legends condos at PGA National: three-bedroom villas with garages listed live, county sizes and 24-month sales, pool, association questions, map.',
  },
  {
    slug: 'dunbar-woods-pga-national',
    name: 'Dunbar Woods',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'Mid-1980s condominiums on Duncan Circle beside preserve land, among the lowest recorded prices in these guides.',
    overview: 'Mid-1980s condominiums on Duncan Circle beside preserve land, among the lowest recorded prices in these guides.',
    quickFacts: [
      { label: 'Community', value: 'A neighborhood inside PGA National, Palm Beach Gardens' },
      { label: 'Club', value: 'PGA National club membership is optional' },
    ],
    dateModified: '2026-12-05',
    metaTitle: 'Dunbar Woods PGA National Condos for Sale | Palm Beach Gardens',
    metaDescription:
      'Dunbar Woods condos at PGA National: live listings matched by address, county unit sizes and 24-month sales, the four condo associations and a map.',
  },
  {
    slug: 'meadow-brook-pga-national',
    name: 'Meadow Brook',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'Two and three bedroom condos from 1988 on Cypress Point Drive, overlooking a lake in the south of the community.',
    overview: 'Two and three bedroom condos from 1988 on Cypress Point Drive, overlooking a lake in the south of the community.',
    quickFacts: [
      { label: 'Community', value: 'A neighborhood inside PGA National, Palm Beach Gardens' },
      { label: 'Club', value: 'PGA National club membership is optional' },
    ],
    dateModified: '2026-12-05',
    metaTitle: 'Meadow Brook PGA National Condos for Sale | Palm Beach Gardens',
    metaDescription:
      'Meadow Brook condos at PGA National: live listings matched by address, county unit sizes and 24-month sales, lake setting, pool, questions and a map.',
  },
  {
    slug: 'ironwood-pga-national',
    name: 'Ironwood',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'Early-1980s single-family homes on Ironwood Way, along the edge of the Fazio course, with a neighborhood pool.',
    overview: 'Early-1980s single-family homes on Ironwood Way, along the edge of the Fazio course, with a neighborhood pool.',
    quickFacts: [
      { label: 'Community', value: 'A neighborhood inside PGA National, Palm Beach Gardens' },
      { label: 'Club', value: 'PGA National club membership is optional' },
    ],
    dateModified: '2026-12-05',
    metaTitle: 'Ironwood PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription:
      'Ironwood homes at PGA National: live listings matched by address, county sizes and 24-month sales, Fazio course setting, pool, HOA rules and a map.',
  },
  {
    slug: 'augusta-pointe-pga-national',
    name: 'Augusta Pointe',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'Sixty single-family homes from the mid-1990s inside the Eagleton gate, split between golf and water.',
    overview: 'Sixty single-family homes from the mid-1990s inside the Eagleton gate, split between golf and water.',
    quickFacts: [
      { label: 'Community', value: 'A neighborhood inside PGA National, Palm Beach Gardens' },
      { label: 'Club', value: 'PGA National club membership is optional' },
    ],
    dateModified: '2026-12-05',
    metaTitle: 'Augusta Pointe PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription:
      'Augusta Pointe at PGA National: 60 homes in the Eagleton gate listed live, county home and lot sizes, 24-month sales, golf and lake lots, a map.',
  },
  {
    slug: 'canterbury-pga-national',
    name: 'Canterbury',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'About a hundred Mediterranean-style single-family homes around lakes in the south, with a private pool and clubhouse.',
    overview: 'About a hundred Mediterranean-style single-family homes around lakes in the south, with a private pool and clubhouse.',
    quickFacts: [
      { label: 'Community', value: 'A neighborhood inside PGA National, Palm Beach Gardens' },
      { label: 'Club', value: 'PGA National club membership is optional' },
    ],
    dateModified: '2026-12-05',
    metaTitle: 'Canterbury PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription:
      'Canterbury homes at PGA National: live listings matched by address, county home and lot sizes, 24-month sales, lake lots, pool, clubhouse and a map.',
  },
  {
    slug: 'heather-run-pga-national',
    name: 'Heather Run',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'Single-story villas with garages on the preserve side of PGA National, built mainly in the late 1980s.',
    overview: 'Single-story villas with garages on the preserve side of PGA National, built mainly in the late 1980s.',
    quickFacts: [
      { label: 'Community', value: 'A neighborhood inside PGA National, Palm Beach Gardens' },
      { label: 'Club', value: 'PGA National club membership is optional' },
    ],
    dateModified: '2026-12-05',
    metaTitle: 'Heather Run PGA National Villas for Sale | Palm Beach Gardens',
    metaDescription:
      'Heather Run villas at PGA National: live listings matched by address, county sizes and 24-month sales, single-story plans, preserve setting and map.',
  },
  {
    slug: 'townhomes-of-marlwood-pga-national',
    name: 'Townhomes of Marlwood',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'Townhomes with double garages on Edinburgh Drive, between Marlwood Estates, Burwick and Legends.',
    overview: 'Townhomes with double garages on Edinburgh Drive, between Marlwood Estates, Burwick and Legends.',
    quickFacts: [
      { label: 'Community', value: 'A neighborhood inside PGA National, Palm Beach Gardens' },
      { label: 'Club', value: 'PGA National club membership is optional' },
    ],
    dateModified: '2026-12-05',
    metaTitle: 'Townhomes of Marlwood for Sale | PGA National, Palm Beach Gardens',
    metaDescription:
      'Townhomes of Marlwood at PGA National: live listings matched by address, county sizes and 24-month sales, double garages, pool and spa, and a map.',
  },
  {
    slug: 'diamond-head-pga-national',
    name: 'Diamond Head',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'Mid-1990s single-family homes on one street inside the Eagleton gate, most of them touching golf.',
    overview: 'Mid-1990s single-family homes on one street inside the Eagleton gate, most of them touching golf.',
    quickFacts: [
      { label: 'Community', value: 'A neighborhood inside PGA National, Palm Beach Gardens' },
      { label: 'Club', value: 'PGA National club membership is optional' },
    ],
    dateModified: '2026-12-05',
    metaTitle: 'Diamond Head PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription:
      'Diamond Head at PGA National: live listings matched by address, county home and lot sizes, 24-month sales, golf and water lots, Eagleton gate, a map.',
  },
  {
    slug: 'the-masters-pga-national',
    name: 'The Masters',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'Early-1990s single-family homes on Masters Way, inside the Eagleton gate with golf on most lots.',
    overview: 'Early-1990s single-family homes on Masters Way, inside the Eagleton gate with golf on most lots.',
    quickFacts: [
      { label: 'Community', value: 'A neighborhood inside PGA National, Palm Beach Gardens' },
      { label: 'Club', value: 'PGA National club membership is optional' },
    ],
    dateModified: '2026-12-05',
    metaTitle: 'The Masters PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription:
      'The Masters at PGA National: live listings matched by address, county home and lot sizes, 24-month sales, golf lots, Eagleton gate and a map.',
  },
  {
    slug: 'pinehurst-pga-national',
    name: 'Pinehurst',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'Thirty single-family homes on Pinehurst Way inside the Eagleton gate, with water rather than golf along the lot lines.',
    overview: 'Thirty single-family homes on Pinehurst Way inside the Eagleton gate, with water rather than golf along the lot lines.',
    quickFacts: [
      { label: 'Community', value: 'A neighborhood inside PGA National, Palm Beach Gardens' },
      { label: 'Club', value: 'PGA National club membership is optional' },
    ],
    dateModified: '2026-12-05',
    metaTitle: 'Pinehurst PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription:
      'Pinehurst at PGA National: 30 homes in the Eagleton gate listed live by address, county home and lot sizes, 24-month sales, lake lots and a map.',
  },
  {
    slug: 'coventry-pga-national',
    name: 'Coventry',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'Fifty-eight single-family homes from the later 1980s on Coventry Place, about half of them touching golf.',
    overview: 'Fifty-eight single-family homes from the later 1980s on Coventry Place, about half of them touching golf.',
    quickFacts: [
      { label: 'Community', value: 'A neighborhood inside PGA National, Palm Beach Gardens' },
      { label: 'Club', value: 'PGA National club membership is optional' },
    ],
    dateModified: '2026-12-05',
    metaTitle: 'Coventry PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription:
      'Coventry at PGA National: live listings matched by address, county home and lot sizes, 24-month sales, golf lots, private pool and a map.',
  },
  {
    slug: 'preston-courts-pga-national',
    name: 'Preston Courts',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'Twenty-five Mediterranean zero-lot-line homes inside the Preston gate, with irrigation and landscaping through the association.',
    overview: 'Twenty-five Mediterranean zero-lot-line homes inside the Preston gate, with irrigation and landscaping through the association.',
    quickFacts: [
      { label: 'Community', value: 'A neighborhood inside PGA National, Palm Beach Gardens' },
      { label: 'Club', value: 'PGA National club membership is optional' },
    ],
    dateModified: '2026-12-05',
    metaTitle: 'Preston Courts PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription:
      'Preston Courts at PGA National: 25 courtyard homes in the Preston gate, listed live by address, county sizes and recorded sales, HOA scope, map.',
  },
  {
    slug: 'fairway-villas-pga-national',
    name: 'Fairway Villas',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'Forty-six villas with double garages and private courtyards on Green Point Circle, most touching golf.',
    overview: 'Forty-six villas with double garages and private courtyards on Green Point Circle, most touching golf.',
    quickFacts: [
      { label: 'Community', value: 'A neighborhood inside PGA National, Palm Beach Gardens' },
      { label: 'Club', value: 'PGA National club membership is optional' },
    ],
    dateModified: '2026-12-05',
    metaTitle: 'Fairway Villas PGA National for Sale | Palm Beach Gardens',
    metaDescription:
      'Fairway Villas at PGA National: live listings matched by address, county villa sizes and 24-month sales, golf and lake lots, pool and a map.',
  },
  {
    slug: 'villas-of-burwick-and-thurston-pga-national',
    name: 'Villas of Burwick & Thurston',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'Early-1980s townhomes with double garages beside the Burwick and Thurston estate streets.',
    overview: 'Early-1980s townhomes with double garages beside the Burwick and Thurston estate streets.',
    quickFacts: [
      { label: 'Community', value: 'A neighborhood inside PGA National, Palm Beach Gardens' },
      { label: 'Club', value: 'PGA National club membership is optional' },
    ],
    dateModified: '2026-12-05',
    metaTitle: 'Villas of Burwick & Thurston for Sale | PGA National',
    metaDescription:
      'Villas of Burwick and Thurston at PGA National: live listings by address, county sizes and 24-month sales, recorded upkeep, insurance and pet rules.',
  },
  {
    slug: 'villas-of-glengary-pga-national',
    name: 'Villas of Glengary',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'Forty-eight compact townhomes from the mid-1980s on the courts and lanes beside Glengary.',
    overview: 'Forty-eight compact townhomes from the mid-1980s on the courts and lanes beside Glengary.',
    quickFacts: [
      { label: 'Community', value: 'A neighborhood inside PGA National, Palm Beach Gardens' },
      { label: 'Club', value: 'PGA National club membership is optional' },
    ],
    dateModified: '2026-12-05',
    metaTitle: 'Villas of Glengary for Sale | PGA National, Palm Beach Gardens',
    metaDescription:
      'Villas of Glengary at PGA National: live listings matched by address, county townhome sizes and recorded sales, ownership questions and a map.',
  },
  {
    slug: 'resort-villas-pga-national',
    name: 'Resort Villas',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'Late-1990s townhomes around a fountain, a short walk from the resort and club, with golf and water on many lots.',
    overview: 'Late-1990s townhomes around a fountain, a short walk from the resort and club, with golf and water on many lots.',
    quickFacts: [
      { label: 'Community', value: 'A neighborhood inside PGA National, Palm Beach Gardens' },
      { label: 'Club', value: 'PGA National club membership is optional' },
    ],
    dateModified: '2026-12-05',
    metaTitle: 'Resort Villas PGA National for Sale | Palm Beach Gardens',
    metaDescription:
      'Resort Villas at PGA National: 45 townhomes by the resort listed live, county sizes and 24-month sales, pool, fountain, club access rules and map.',
  },
  {
    slug: 'ryder-cup-villas-pga-national',
    name: 'Ryder Cup Villas',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'Forty-two condo villas from 1987 on Ryder Cup Circle, at the edge of The Champion course.',
    overview: 'Forty-two condo villas from 1987 on Ryder Cup Circle, at the edge of The Champion course.',
    quickFacts: [
      { label: 'Community', value: 'A neighborhood inside PGA National, Palm Beach Gardens' },
      { label: 'Club', value: 'PGA National club membership is optional' },
    ],
    dateModified: '2026-12-05',
    metaTitle: 'Ryder Cup Villas Condos for Sale | PGA National',
    metaDescription:
      'Ryder Cup Villas at PGA National: condos by The Champion listed live, county unit sizes and 24-month sales, water and golf views, pool and map.',
  },
  {
    slug: 'cypress-point-pga-national',
    name: 'Cypress Point',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'One and two bedroom Key West style condos from 1982, the lowest recorded median among PGA National neighborhoods.',
    overview: 'One and two bedroom Key West style condos from 1982, the lowest recorded median among PGA National neighborhoods.',
    quickFacts: [
      { label: 'Community', value: 'A neighborhood inside PGA National, Palm Beach Gardens' },
      { label: 'Club', value: 'PGA National club membership is optional' },
    ],
    dateModified: '2026-12-05',
    metaTitle: 'Cypress Point PGA National Condos for Sale | Palm Beach Gardens',
    metaDescription:
      'Cypress Point condos at PGA National: one and two bedroom units listed live, county sizes and 24-month sales, lake views, pool, buyer checks, map.',
  },
  {
    slug: 'the-lakes-pga-national',
    name: 'The Lakes',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'Sixteen condominiums in two buildings inside Canterbury, sharing its pool and clubhouse by the water.',
    overview: 'Sixteen condominiums in two buildings inside Canterbury, sharing its pool and clubhouse by the water.',
    quickFacts: [
      { label: 'Community', value: 'A neighborhood inside PGA National, Palm Beach Gardens' },
      { label: 'Club', value: 'PGA National club membership is optional' },
    ],
    dateModified: '2026-12-05',
    metaTitle: 'The Lakes Condos at PGA National for Sale | Palm Beach Gardens',
    metaDescription:
      'The Lakes condos at PGA National: 16 units within Canterbury listed live, county sizes and recorded sales, shared pool and clubhouse, and a map.',
  },
  {
    slug: 'ballen-isles',
    name: 'BallenIsles',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'A gated country club community in Palm Beach Gardens with three golf courses, 33 neighborhoods and mandatory club membership.',
    overview:
      'BallenIsles is a gated country club community in Palm Beach Gardens with three 18-hole golf courses, a racquets and fitness complex, and 33 neighborhoods of patio, single-family, estate and coach homes. Club membership is mandatory for residents, so buyers choose a membership category along with the home.',
    quickFacts: [
      { label: 'Homes', value: 'Patio, single-family, estate and coach homes in 33 neighborhoods' },
      { label: 'Club', value: 'Mandatory equity membership; three golf courses, tennis, pickleball, fitness, dining' },
    ],
    // Rendered by its own template (components/BallenIslesLanding).
    dateModified: '2026-11-27',
    metaTitle: 'BallenIsles Homes for Sale, Palm Beach Gardens | Membership Guide',
    metaDescription:
      'BallenIsles homes for sale in Palm Beach Gardens: how the mandatory club membership works, the four categories, 33 neighborhoods compared and the full cost of owning.',
  },
  {
    slug: 'frenchmans-creek',
    name: 'Frenchman’s Creek',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'A gated golf and beach club community in Palm Beach Gardens with two golf courses, a new clubhouse, a private Beach Club in Juno Beach and mandatory equity membership.',
    overview:
      'Frenchman’s Creek Beach & Country Club is a gated community in Palm Beach Gardens with North and South golf courses, a main clubhouse completed in February 2026 and a separate private Beach Club on the ocean in Juno Beach. Homes include townhomes, villas, patio homes and custom estates, some on navigable water. Club membership is mandatory for residents.',
    quickFacts: [
      { label: 'Homes', value: 'Townhomes, villas, patio homes and custom estates' },
      { label: 'Club', value: 'Mandatory equity membership; two golf courses, new clubhouse, private Juno Beach Club' },
    ],
    // Rendered by its own template (components/FrenchmansCreekLanding).
    dateModified: '2026-12-04',
    metaTitle: 'Frenchman’s Creek Homes for Sale, Palm Beach Gardens | Club Guide',
    metaDescription:
      'Frenchman’s Creek homes for sale in Palm Beach Gardens: live listings and sales, the Juno Beach Club, two golf courses, a county-record map, docks and membership.',
  },
  {
    slug: 'eastpointe',
    name: 'Eastpointe Country Club',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'A gated country club community off Donald Ross Road with two private golf courses, The Pointe amenity clubhouse and a required social membership rather than a golf one.',
    overview:
      'Eastpointe Country Club is a gated community between Donald Ross Road and Hood Road with a Palm Beach Gardens address. It has two private 18-hole golf courses, a second clubhouse called The Pointe that opened in 2023, and about 950 residences: single-family homes, villas, condominiums and the new Reserve at Eastpointe by DiVosta. New owners are required to hold a Resident Social Membership; golf is optional.',
    quickFacts: [
      { label: 'Homes', value: 'Single-family homes, villas, condominiums and new DiVosta homes in the Reserve' },
      { label: 'Club', value: 'Resident Social Membership required of new owners; two golf courses, optional golf membership' },
    ],
    // Rendered by its own template (components/EastpointeLanding).
    dateModified: '2026-12-04',
    metaTitle: 'Eastpointe Country Club Homes for Sale, Palm Beach Gardens',
    metaDescription:
      'Eastpointe Country Club homes for sale: live listings and sales, a community map, both golf courses, The Pointe, membership and Reserve at Eastpointe.',
  },
  {
    slug: 'avenir',
    name: 'Avenir',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    // Rendered by its own template (components/AvenirLanding); facts are in lib/avenir and lib/avenirNeighborhoods.
    dateModified: '2026-12-10',
    metaTitle: 'Avenir Homes for Sale, Palm Beach Gardens | DO Homes Group',
    metaDescription:
      'Avenir in Palm Beach Gardens: every neighborhood mapped, builders, CDD and HOA costs, town center status, live homes for sale and new-construction guidance.',
    description: 'A master-planned community in Palm Beach Gardens with 18 separately named neighborhoods, from active adult and townhomes to estate homes and a private golf club.',
    overview:
      'Avenir is one of the largest and most significant luxury master-planned communities in Palm Beach Gardens. Spanning thousands of acres, Avenir was designed as a long-term lifestyle destination — combining estate-level homes, multiple residential villages, resort-style amenities, preserved natural space, and rapidly expanding retail and commercial development.\n\nThis is not a single neighborhood — it\'s an entire luxury growth corridor. Buyers entering now are still positioning ahead of full build-out, something that\'s no longer possible in most established Palm Beach Gardens communities. As retail fills in, infrastructure completes, and neighborhoods mature, Avenir is on track to become one of the county\'s most complete live-work-play destinations. DiVosta is opening two new communities within Avenir — Orchid Isles and Avondale — with broker previews beginning in late 2026.',
    lifestyle: 'Avenir was built for buyers who want modern construction without compromise. Higher ceilings, open layouts, energy-efficient design, and larger lots than anything available in older Palm Beach Gardens communities. A second resort-style clubhouse is now complete, adding to an amenity package that includes resort pools, fitness centers, tennis, pickleball, and miles of walking paths. Wide roads and golf-cart-friendly design throughout. Major retail and dining is actively developing along the corridor — the community is still evolving, and that\'s precisely the opportunity.',
    localLoves: [
      'Resort-style amenity centers with pools, fitness, tennis, and pickleball',
      'Miles of walking paths, lakes, and preserved natural green space',
      'Modern new construction — open layouts, high ceilings, energy efficiency',
      'Larger lots than older Palm Beach Gardens communities at comparable prices',
      'Regency at Avenir — premier gated 55+ active adult community by Toll Brothers',
      'Golf-cart-friendly design throughout the community',
      'Panther National — ultra-luxury golf experience within Avenir',
    ],
    subNeighborhoods: [
      { name: 'Apex at Avenir', description: 'Luxury single-family homes with elevated finishes and private community amenities. One of the flagship estate neighborhoods within Avenir.' },
      { name: 'L\'Ambiance at Avenir', description: 'Estate-style homes by Kolter Homes with upscale architecture and refined finishes on larger homesites.' },
      { name: 'Panther National', description: 'Ultra-luxury golf community with a championship course and resort-caliber lifestyle. One of the most exclusive new addresses in Palm Beach County.' },
      { name: 'Avondale at Avenir', description: 'DiVosta-built homes with modern open layouts — among the more attainable new-construction price points at Avenir.' },
      { name: 'Solana Bay at Avenir', description: 'Contemporary single-family homes by Akel Homes with scenic water and preserve views.' },
      { name: 'Coral Isles at Avenir', description: 'Lakefront and preserve-view residences with natural surroundings and resort community access.' },
      { name: 'La Terre at Avenir', description: 'Boutique luxury neighborhood with refined finishes and a low-density feel within the larger Avenir community.' },
      { name: 'Watermark at Avenir', description: 'Scenic homes with water and green space views throughout the neighborhood.' },
      { name: 'Windgate at Avenir', description: 'New construction with modern home designs, larger floor plans, and full resort amenity access.' },
      { name: 'Regency at Avenir', description: 'Gated 55+ luxury active adult community by Toll Brothers with a private clubhouse, resort pool, and full lifestyle programming.' },
    ],
    priceRanges: [
      { type: 'Single-Family Homes', range: '$700K – $1.3M', minPrice: 700000, maxPrice: 1300000, propertyTypes: ['house'] },
      { type: 'Estate & Luxury Homes', range: '$1.3M – $3M+', minPrice: 1300000, propertyTypes: ['house'] },
      { type: 'Panther National (Ultra-Luxury)', range: '$3M – $12M+', minPrice: 3000000, propertyTypes: ['house'] },
      { type: 'Regency at Avenir (55+)', range: '$700K – $1.2M', minPrice: 700000, maxPrice: 1200000, propertyTypes: ['house'], amenities: ['sa_is_senior_community'] },
    ],
    highlights: [
      'One of the largest master-planned communities in Palm Beach County — still in active growth phase',
      'Multiple builder villages offer a range of styles from family new construction to ultra-luxury estates',
      'Panther National delivers a championship golf lifestyle within the community',
      'Regency at Avenir is Toll Brothers\' premier 55+ active adult offering in the county',
      'Second resort-style clubhouse now complete — tennis, pickleball, pools, fitness',
      'Modern construction with higher ceilings, open layouts, and energy efficiency throughout',
      'Rapidly expanding retail, dining, and services along the Avenir corridor',
      'Build-out is ongoing — confirm which amenities, retail, and roads are open today rather than planned',
    ],
    quickFacts: [
      { label: 'Community type', value: 'PUD (Planned Unit Development) within Palm Beach Gardens' },
      { label: 'Best for', value: 'New luxury construction, an age-restricted 55+ section, resort amenities, extensive on-site preserve acreage' },
      { label: 'Builders', value: 'Kolter, DiVosta, Akel Homes, Toll Brothers, and others' },
      { label: 'Market outlook', value: 'Active growth phase — retail and infrastructure still expanding; pre-buildout opportunity' },
    ],
    outdoorActivities: [
      'Panther National Golf Club — ultra-luxury championship course within the community',
      'Two resort-style amenity centers with pools, fitness, tennis, and pickleball',
      'Miles of walking and biking paths winding through lakes and preserves',
      'Loxahatchee National Wildlife Refuge — 15 minutes west',
      'Jonathan Dickinson State Park — kayaking and river tours',
      'Jupiter and Juno beaches — 25–30 minutes east',
    ],
    dining: [
      'Avenir retail corridor actively developing — multiple restaurants and services opening',
      'PGA Boulevard dining corridor — 10 minutes east with dozens of options',
      'Alton Town Center and Gardens Mall — 15 minutes',
      'Downtown at the Gardens — dining, entertainment, and shopping nearby',
    ],
    hiddenGems: [
      'Regency at Avenir\'s private clubhouse is one of the most extensive 55+ amenity packages in the county, with its own pool, fitness center, and lifestyle programming separate from Avenir\'s general amenities',
      'Avenir is building out in phases, so the retail and amenities in the marketing may not all be open yet — confirm what is delivered today',
      'The preserve buffers along the western edge give many homes a natural backdrop you can\'t get in older Palm Beach Gardens communities',
    ],
    photos: [
      '/public/Palm Beach Gardens/IMG_0869.JPG',
      '/public/Palm Beach Gardens/IMG_7081.JPG',
      '/public/Palm Beach Gardens/IMG_7085.JPG',
      '/public/Palm Beach Gardens/IMG_7086.JPG',
      '/public/Palm Beach Gardens/IMG_9348.JPG',
      '/public/Palm Beach Gardens/211.JPG',
    ],
    // Avenir Clubhouse, 12255 Avenir Dr (county parcel record, checked 2026-12-10).
    lat: 26.8194, lng: -80.2288,
  },
  {
    slug: 'mirasol',
    name: 'Mirasol',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'A gated residential country-club community with two championship golf courses and 23 neighborhoods, where every home carries a membership category that shapes your club access, your carrying costs and your resale appeal.',
    overview:
      'Mirasol is a gated country-club community north of PGA Boulevard in Palm Beach Gardens, with about 1,170 homes and two 18-hole golf courses. Club membership comes with ownership, and the category attached to each home affects what the owner can use and what they pay.',
    quickFacts: [
      { label: 'Community type', value: 'Gated residential country club' },
      { label: 'Golf', value: 'Two 18-hole courses: Sunrise by Tom Fazio and Sunset by Arthur Hills' },
      { label: 'Membership', value: 'Comes with ownership. Each home carries a Golf, Sports or Social category' },
    ],
    // Rendered by its own template (components/MirasolLanding).
    dateModified: '2026-12-04',
    metaTitle: 'Mirasol Homes for Sale | Street Map & Membership Guide',
    metaDescription:
      'Mirasol homes for sale in Palm Beach Gardens: a street-by-street map and guide, active and sold listings, and how club membership attaches to each home.',
    photos: [
      '/images/mirasol/mirasol-sign-lake-fountain.jpg',
      '/images/mirasol/mirasol-fountain-roundabout.jpg',
      '/images/mirasol/mirasol-sign-lake-storm.jpg',
    ],
  },
  {
    slug: 'alton',
    name: 'Alton',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'A contemporary urban village with single-family homes, townhomes, and walkable neighborhood design.',
    overview:
      'Alton is a vibrant new urbanist community in Palm Beach Gardens, featuring modern architecture, walkable streets, and a community green at its heart. It\'s a great choice for buyers who want new construction with a walkable, connected lifestyle.',
    quickFacts: [
      { label: 'Homes', value: 'Single-family homes and townhomes' },
      { label: 'Amenities', value: 'Community center, pool, trails, walkable retail nearby' },
    ],
  },
  {
    slug: 'east-palm-bay',
    name: 'East Palm Bay',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    description: 'An established residential community with mature landscaping, quality schools, and easy access to PGA Boulevard.',
    overview:
      'East Palm Bay offers larger single-family floor plans, community parks, and a central Palm Beach Gardens location close to PGA Boulevard.',
    quickFacts: [
      { label: 'Homes', value: 'Family single-family homes' },
      { label: 'Amenities', value: 'Schools, parks, proximity to I-95' },
    ],
  },

  // ── WEST PALM BEACH ──────────────────────────────────────────
  {
    slug: 'ibis',
    name: 'The Club at Ibis',
    type: 'Neighborhood',
    region: 'West Palm Beach',
    dateModified: '2026-12-04',
    metaTitle: 'The Club at Ibis Homes for Sale | Golf, Membership & 33 Neighborhoods',
    metaDescription: 'Homes for sale in The Club at Ibis, West Palm Beach. All 33 neighborhoods mapped and compared, three Nicklaus-family golf courses, membership categories, the capital plan and ownership costs.',
    description: 'A gated, member-owned country club community in West Palm Beach (also known as Ibis Golf & Country Club) with three Nicklaus-family golf courses and 33 neighborhoods beside Grassy Waters Preserve.',
    overview:
      'The Club at Ibis is a gated country club community at the west end of Northlake Boulevard in the City of West Palm Beach. County parcel records read in December 2026 show about 1,860 homes in 33 neighborhoods: single-family homes, two townhouse neighborhoods and two condominiums. The club has three 18-hole courses by Jack Nicklaus, Jack Nicklaus II and Steve Nicklaus, and three membership categories. Membership is required with a home, so a buyer chooses a neighborhood, a membership category and a set of costs together.',
    quickFacts: [
      { label: 'Homes', value: 'Single-family homes, townhouses and condominiums in 33 neighborhoods' },
      { label: 'Golf', value: 'Three 18-hole courses: Legend, Heritage and Tradition' },
      { label: 'Membership', value: 'Premier Golf, Signature Golf or Tennis; required with a home' },
    ],
    photos: [
      '/images/ibis/ibis-photos-001.jpg',
      '/images/ibis/ibis-photos-002.jpg',
      '/images/ibis/ibis-photos-003.jpg',
      '/images/ibis/ibis-photos-004.jpg',
      '/images/ibis/ibis-photos-005.jpg',
      '/images/ibis/ibis-photos-006.jpg',
    ],
  },
  {
    slug: 'el-cid',
    name: 'El Cid',
    type: 'Neighborhood',
    region: 'West Palm Beach',
    description: 'A historic, walkable neighborhood with Spanish Mediterranean homes and scenic Intracoastal frontage.',
    overview:
      'El Cid is one of West Palm Beach\'s most charming and historic districts, prized for its Mediterranean-style architecture, pedestrian-friendly streets, and waterfront access.',
    sisterSite: {
      eyebrow: 'Condo Living',
      heading: 'Condos Near El Cid',
      intro: 'Prefer lock-and-leave living near the historic district? CondoWPB.com covers the condo and townhome options in and around El Cid — same palm-lined streets, none of the yard work.',
      links: [
        { label: 'El Cid Condo Guide', sublabel: 'Buildings & options near the historic district', url: 'https://www.condowpb.com/neighborhoods/el-cid' },
      ],
    },
    quickFacts: [
      { label: 'Homes', value: 'Historic Mediterranean cottages and luxury renovations' },
      { label: 'Amenities', value: 'Waterfront parks, marinas, walkable to restaurants' },
    ],
  },
  {
    slug: 'harbour-islands',
    name: 'Harbour Islands',
    type: 'Neighborhood',
    region: 'West Palm Beach',
    description: 'A gated waterfront community with private boat docks, luxury homes, and an island lifestyle just minutes from downtown.',
    overview:
      'Harbour Islands offers island-style living just minutes from downtown West Palm Beach, with private docks, waterfront access, and an intimate gated community atmosphere.',
    quickFacts: [
      { label: 'Homes', value: 'Waterfront estates and luxury condos' },
      { label: 'Amenities', value: 'Private boat docks, gated security' },
    ],
  },
  {
    slug: 'downtown-west-palm',
    name: 'Downtown West Palm Beach',
    type: 'Neighborhood',
    region: 'West Palm Beach',
    description: 'A vibrant urban district with condos, Clematis Street dining, cultural venues, and Intracoastal waterfront access.',
    overview:
      'Downtown West Palm Beach is ideal for buyers seeking active city living in a waterfront setting, with the Brightline station, Kravis Center, and Palm Beach Island ferry steps away.',
    sisterSite: {
      eyebrow: 'Condo Living',
      heading: 'Downtown Condo Towers',
      intro: 'Downtown is West Palm\'s condo heartland. Our sister site CondoWPB.com profiles every tower from Clematis to the waterfront — views, amenities, and what daily life looks like in each building.',
      links: [
        { label: 'Downtown West Palm Beach Condos', sublabel: 'Every tower in the core, compared', url: 'https://www.condowpb.com/downtown-west-palm-beach-condos' },
        { label: 'All Building Guides', sublabel: 'Floor plans, amenities & current listings', url: 'https://www.condowpb.com/buildings' },
      ],
    },
    quickFacts: [
      { label: 'Homes', value: 'High-rise condos and luxury apartments' },
      { label: 'Amenities', value: 'Dining, arts, Brightline rail, waterfront parks' },
    ],
  },
  {
    slug: 'palm-beach-lakes',
    name: 'Palm Beach Lakes',
    type: 'Neighborhood',
    region: 'West Palm Beach',
    description: 'A convenient residential community with easy access to shopping, the airport, and city amenities.',
    overview:
      'Palm Beach Lakes offers straightforward access to DJT Airport, I-95, and downtown West Palm Beach.',
    quickFacts: [
      { label: 'Homes', value: 'Single-family homes and townhomes' },
      { label: 'Amenities', value: 'Shopping, schools, dining, airport proximity' },
    ],
  },

  // ── DELRAY BEACH ─────────────────────────────────────────────
  // Seven Bridges is west Delray Beach, off Lyons Road — not Wellington. It sat
  // under the Wellington heading and was listed on the Wellington city page for
  // a while; both are corrected.
  {
    slug: 'seven-bridges',
    name: 'Seven Bridges',
    type: 'Neighborhood',
    region: 'Delray Beach',
    description: 'A modern gated community with lakefront homes and resort-style clubhouse amenities.',
    overview:
      'Seven Bridges is known for elegant estates and a resort-style clubhouse with pools, dining, a fitness center and tennis. There is no golf course.',
    quickFacts: [
      { label: 'Homes', value: 'Luxury estates and executive homes' },
      { label: 'Amenities', value: 'Clubhouse, resort pool, fitness center, tennis (no golf)' },
    ],
  },
  // ── WELLINGTON ───────────────────────────────────────────────
  // No 'wellington-country-club' entry: there is no such club. The record that
  // used to sit here claimed "eight golf courses" and contradicted the golf
  // section on the Wellington city page, which names the clubs that do exist —
  // Palm Beach Polo, The Wanderers Club, Wellington National and Wycliffe.
  // /communities/wellington-country-club now 301s to /communities/wellington.
  {
    slug: 'wellington-estates',
    name: 'Wellington Estates',
    type: 'Neighborhood',
    region: 'Wellington',
    description: 'A premier equestrian community with luxury residences, barn facilities, and horse-friendly acreage.',
    overview:
      'Wellington Estates offers upscale equestrian living with gated neighborhoods, world-class riding facilities nearby, and a community built around the horse lifestyle.',
    quickFacts: [
      { label: 'Homes', value: 'Equestrian estates and luxury homes' },
      { label: 'Amenities', value: 'Barn facilities, trails, gated security' },
    ],
  },
  {
    slug: 'lake-club',
    name: 'The Lake Club',
    type: 'Neighborhood',
    region: 'Wellington',
    description: 'A private gated community built around a scenic lake with custom homes and a tranquil lifestyle.',
    overview:
      'The Lake Club provides quiet gated living with custom homes surrounding a beautiful lake, perfect for buyers who value privacy and an intimate community feel.',
    quickFacts: [
      { label: 'Homes', value: 'Custom gated homes' },
      { label: 'Amenities', value: 'Lake views, private security' },
    ],
  },

  // ── BOCA RATON ───────────────────────────────────────────────
  {
    slug: 'broken-sound',
    name: 'Broken Sound',
    type: 'Neighborhood',
    region: 'Boca Raton',
    description: 'A private club community in Boca Raton with two 18-hole championship golf courses.',
    overview:
      'Broken Sound is a private club community in Boca Raton. The club describes two 18-hole championship courses — the Old Course and the Club Course — along with tennis and pickleball, a spa and salon, fitness and aquatics, and several dining venues. The club\'s site does not set out whether membership is mandatory for residents, so confirm that, and the current dues and capital contribution, directly with the club in writing.',
    quickFacts: [
      { label: 'Homes', value: 'Luxury estates, villas, and condos' },
      { label: 'Amenities', value: 'Two golf courses, tennis, fitness, dining' },
    ],
  },
  {
    slug: 'boca-west',
    name: 'Boca West',
    type: 'Neighborhood',
    region: 'Boca Raton',
    description: 'A residential private club community in Boca Raton where club membership requires owning a home in the community.',
    overview:
      'Boca West is a residential private club community in Boca Raton. The club states that membership requires ownership of a residence within the community, and describes four championship golf courses, six restaurants, 30 hydro tennis courts, pickleball, a spa and fitness centre, and an aquatic centre. Home styles range from condominiums to single-family homes. Membership category, dues, capital contribution, and transfer terms are set by the club and should be obtained in writing before an offer.',
    quickFacts: [
      { label: 'Homes', value: 'Estates, villas, coach homes' },
      { label: 'Amenities', value: 'Four golf courses, spa, dining, tennis' },
    ],
  },
  {
    slug: 'royal-palm-yacht-cc',
    name: 'Royal Palm Yacht & Country Club',
    type: 'Neighborhood',
    region: 'Boca Raton',
    description: 'A private club community in Boca Raton with a marina, golf, and waterfront and canal-front homes.',
    overview:
      'Royal Palm Yacht & Country Club is a private club community in Boca Raton. The club states that membership is by invitation and describes a 60-slip marina among its facilities, alongside golf and racquet sports. Water access is not community-wide: dockage, canal depth, and bridge clearance vary by address, so confirm them for the specific property. Membership terms, dues, and transfer requirements come from the club in writing.',
    quickFacts: [
      { label: 'Homes', value: 'Canal-front and Intracoastal estates' },
      { label: 'Amenities', value: 'Marina, yacht club, golf, tennis, dining' },
    ],
  },
  {
    slug: 'woodfield-country-club',
    name: 'Woodfield Country Club',
    type: 'Neighborhood',
    region: 'Boca Raton',
    description: 'A gated golf community in Boca Raton with a private course and a range of single-family homes.',
    overview:
      'Woodfield Country Club is a gated golf community in Boca Raton with a private course and a range of single-family homes. Membership structure, whether it is required for residents, dues, and HOA obligations vary and are not something to assume from the community name — request the current club and association documents in writing before making an offer.',
    quickFacts: [
      { label: 'Homes', value: 'Villas and estate homes' },
      { label: 'Amenities', value: 'Golf, pool, clubhouse, tennis' },
    ],
  },
  // Lotus is west Boca (unincorporated Palm Beach County, Boca Raton mailing
  // address) on Lyons Road north of Clint Moore Road. Lotus Palm and Lotus Edge
  // are separate GL Homes communities with their own clubhouses; this page is
  // the original Lotus only. Photos are John's own, in public/images/lotus/ —
  // deliberately separate from the 8804 Skyward listing folder, which goes
  // away when that listing sells. See that folder's SOURCES.md.
  {
    slug: 'lotus',
    name: 'Lotus',
    type: 'Neighborhood',
    region: 'Boca Raton',
    description: 'A guard-gated GL Homes community of modern single-family homes in west Boca Raton, built around a resort-style clubhouse with no golf course.',
    metaTitle: 'Lotus Boca Raton Homes for Sale | Guard-Gated GL Homes Community',
    metaDescription: 'Lotus in west Boca Raton: about 800 modern GL Homes single-family homes on Lyons Road, a 24-hour manned gate, a 26,000 sq ft clubhouse, indoor sports court, tennis and pickleball, and no golf.',
    overview:
      'Lotus is a guard-gated community of roughly 800 single-family homes on Lyons Road in west Boca Raton, north of Clint Moore Road. GL Homes built it in a clean, modern style rather than the Mediterranean look of the older communities around it. New-construction sales here have finished, and Lotus now has a very active resale market. With two more Lotus communities under construction nearby, buyers get a real choice: wait for a new build, or buy something lightly broken in and move in now.\n\nThe draw is the amenity package. A clubhouse of about 26,000 square feet holds a restaurant, fitness center, game room, children\'s playroom and an air-conditioned indoor sports court, with resort and lap pools outside plus lighted clay tennis and pickleball courts. A full-time social director runs the calendar. There is no golf course, and the community is not age-restricted.',
    placeNotes: [
      {
        heading: 'Lotus, Lotus Palm and Lotus Edge are three different communities',
        body: 'GL Homes has used the Lotus name for three separate gated communities in west Boca Raton. Lotus is the original and is built out. Lotus Palm and Lotus Edge are the newer two, both being built nearby now, and each has its own gate, its own clubhouse and its own homeowners association. Homes in one do not get access to the others\' amenities. The MLS files them separately too, so when you search or compare prices, check which one a listing is actually in.',
      },
      {
        heading: 'Why a search for "Lotus" misses homes in Lotus',
        body: 'Listing agents type the subdivision name by hand, and Lotus homes are filed under a dozen versions of it. Some say Lotus. Many carry the recorded plat name instead, "Bridges Mizner PUD Bridges South Plat" followed by a number, and some of those are cut off partway through. A search for "Lotus" alone can miss a real share of what is for sale here, and a comparable-sales pull that only uses one name will undercount the market. The listings on this page and our Lotus search include every variant we have found, but when you are pricing a home, have your agent pull comps by address and plat, not by the word Lotus.',
      },
      {
        heading: 'New build nearby, or lightly broken in here?',
        body: 'This is the real decision most Lotus buyers face. A new build in Lotus Palm or Lotus Edge lets you pick the lot, the floor plan and the finishes, and you get everything under a builder warranty. The trade is time: you wait for construction, and you still owe the extras a builder price rarely includes, such as landscaping upgrades, window treatments, a pool and often the lake-lot premium. A resale in Lotus is the opposite trade. The home is finished, the pool and landscaping are usually already in, the clubhouse is open with the social calendar running, and you can see the actual lot and neighbors before you buy. You give up choosing every finish, so get a full inspection and ask what is left on the builder warranty. Because the Lotus resale market moves quickly, the best homes tend not to sit, so it pays to have a buying plan and a pre-approval ready before you tour.',
      },
      {
        heading: 'A Boca Raton address, but not the City of Boca Raton',
        body: 'Like most of the communities west of the Turnpike, Lotus sits in unincorporated Palm Beach County and uses a Boca Raton mailing address. That affects property taxes, which government provides services and which permitting rules apply. Confirm the jurisdiction for any specific home through the Palm Beach County Property Appraiser rather than relying on the address.',
      },
    ],
    quickFacts: [
      { label: 'Homes', value: 'About 800 modern single-family homes by GL Homes' },
      { label: 'Market', value: 'Built out; very active resale market' },
      { label: 'Security', value: 'Guard-gated, manned 24 hours' },
      { label: 'Amenities', value: 'Clubhouse and restaurant, resort and lap pools, indoor sports court, fitness center, clay tennis, pickleball' },
      { label: 'Golf', value: 'None' },
      { label: 'Age restriction', value: 'None' },
    ],
    highlights: [
      'Guard-gated with a manned gate around the clock',
      'Very active resale market, with two newer Lotus communities being built nearby',
      'Clubhouse of about 26,000 sq ft with a restaurant, fitness center, game room and playroom',
      'Air-conditioned indoor sports court for basketball, pickleball and volleyball',
      'Resort pool with cabanas, a separate lap pool and a splash pad',
      'Lighted clay tennis courts and pickleball courts',
      'Full-time social director running a monthly events calendar',
      'Lawn maintenance for each home covered by the association',
      'A few minutes south of Delray Marketplace on Lyons Road',
    ],
    lifestyle:
      'Life in Lotus centers on the clubhouse. Because the association runs a full-time social director, there is a monthly calendar of fitness classes, coffee talks and food trucks without a volunteer board having to organize it. The air-conditioned indoor sports court keeps basketball and pickleball going through the summer heat and afternoon storms. Outside the gate, Delray Marketplace a few minutes north on Lyons Road covers groceries, dinner and movies, and the Turnpike and Glades Road reach the rest of Boca. Assessments cover more than a typical Boca Raton HOA fee does, including the gate, lawn care and the clubhouse, so compare the total monthly cost rather than the headline figure. Confirm current fees, any capital contribution due at closing and leasing rules with the association before you make an offer.',
    faqs: [
      { q: 'Does Lotus in Boca Raton have a golf course?', a: 'No. Lotus is built around a resort-style clubhouse, pools, an indoor sports court, tennis and pickleball rather than golf. There is no golf membership to buy into or pay dues on.' },
      { q: 'Is Lotus Boca Raton a 55+ community?', a: 'No. Lotus is not age-restricted, and the amenities include a children\'s playroom, a splash pad and a playground alongside the adult fitness and racquet facilities.' },
      { q: 'Is Lotus the same as Lotus Palm or Lotus Edge?', a: 'No. They are three separate GL Homes communities in west Boca Raton, each with its own gate, clubhouse and association. Amenities are not shared between them, and the MLS lists them separately. Lotus is built out and trades as resales; Lotus Palm and Lotus Edge are the two still being built nearby.' },
      { q: 'Should I buy a resale in Lotus or wait for a new build in Lotus Palm or Lotus Edge?', a: 'It comes down to time versus choice. A new build lets you choose the lot, plan and finishes, with a builder warranty, but you wait for construction and usually add landscaping, window treatments and a pool on top of the base price. A Lotus resale is move-in ready, often with the pool and landscaping done, and the clubhouse and social calendar are already running. Lotus has a very active resale market, so good homes move quickly. Line up your pre-approval first.' },
      { q: 'What does the Lotus HOA fee cover?', a: 'The assessment covers the manned gate, lawn maintenance for each home, common areas, the clubhouse and the social director\'s programming. Buyers also typically pay a capital contribution at closing. Amounts change, so confirm the current assessment, contribution and any pending special assessments with the association during your inspection period.' },
      { q: 'Where is Lotus in Boca Raton?', a: 'On Lyons Road in west Boca Raton, north of Clint Moore Road, with Delray Marketplace a few minutes north. It is west of the Turnpike, in unincorporated Palm Beach County with a Boca Raton mailing address.' },
      { q: 'What schools serve Lotus?', a: 'Lotus is served by the School District of Palm Beach County. Attendance boundaries change, so confirm the assigned schools for a specific address with the district before you buy.' },
    ],
    photos: [
      '/images/lotus/lotus-entrance-monument.jpg',
      '/images/lotus/lotus-resort-pool.jpg',
      '/images/lotus/lotus-clubhouse-exterior.jpg',
      '/images/lotus/lotus-indoor-sports-court.jpg',
      '/images/lotus/lotus-pool-deck.jpg',
      '/images/lotus/lotus-fitness-cardio.jpg',
    ],
    // The listings widget ORs in the MLS name variants from lib/ylopoAliases.
    // This URL carries the same list, as community + subdivision locations.
    // Verified 2026-09-23 on search.doyouneedahome.com: the same 11 actives.
    savedSearches: [
      { label: 'All Lotus Homes for Sale', sublabel: 'Every active listing inside the gate', url: 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][community]=Lotus&s[locations][0][city]=Boca%20Raton&s[locations][0][state]=FL&s[locations][1][subdivision]=Lotus&s[locations][1][city]=Boca%20Raton&s[locations][1][state]=FL&s[locations][2][community]=Lotus-Bridges%20Mizner%20Pud%20Bridges%20South&s[locations][2][city]=Boca%20Raton&s[locations][2][state]=FL&s[locations][3][subdivision]=Lotus-Bridges%20Mizner%20Pud%20Bridges%20South&s[locations][3][city]=Boca%20Raton&s[locations][3][state]=FL&s[locations][4][community]=Lotus-Bridges%20Mizner%20Pud%20Bridges%20South%20Plat%20On&s[locations][4][city]=Boca%20Raton&s[locations][4][state]=FL&s[locations][5][subdivision]=Lotus-Bridges%20Mizner%20Pud%20Bridges%20South%20Plat%20On&s[locations][5][city]=Boca%20Raton&s[locations][5][state]=FL&s[locations][6][community]=Bridges%20Mizner%20Pud%20Bridges%20South%20Plat%20On&s[locations][6][city]=Boca%20Raton&s[locations][6][state]=FL&s[locations][7][subdivision]=Bridges%20Mizner%20Pud%20Bridges%20South%20Plat%20On&s[locations][7][city]=Boca%20Raton&s[locations][7][state]=FL&s[locations][8][community]=Bridges%20Mizner%20Pud%20Bridges%20South%20Plat%20One&s[locations][8][city]=Boca%20Raton&s[locations][8][state]=FL&s[locations][9][subdivision]=Bridges%20Mizner%20Pud%20Bridges%20South%20Plat%20One&s[locations][9][city]=Boca%20Raton&s[locations][9][state]=FL&s[locations][10][community]=Bridges%20Mizner%20Pud%20Bridges%20South%20Plat%20Three&s[locations][10][city]=Boca%20Raton&s[locations][10][state]=FL&s[locations][11][subdivision]=Bridges%20Mizner%20Pud%20Bridges%20South%20Plat%20Three&s[locations][11][city]=Boca%20Raton&s[locations][11][state]=FL&s[locations][12][community]=Bridges%20Mizner%20Pud%20Bridges%20South%20Plat%20Five&s[locations][12][city]=Boca%20Raton&s[locations][12][state]=FL&s[locations][13][subdivision]=Bridges%20Mizner%20Pud%20Bridges%20South%20Plat%20Five&s[locations][13][city]=Boca%20Raton&s[locations][13][state]=FL&s[locations][14][community]=Bridges%20Mizner%20Pud%20Bridges%20South%20Plat%20Six&s[locations][14][city]=Boca%20Raton&s[locations][14][state]=FL&s[locations][15][subdivision]=Bridges%20Mizner%20Pud%20Bridges%20South%20Plat%20Six&s[locations][15][city]=Boca%20Raton&s[locations][15][state]=FL&s[locations][16][community]=Bridges%20Mizner%20Pud%20Bridges%20South%20Plat%20Seven&s[locations][16][city]=Boca%20Raton&s[locations][16][state]=FL&s[locations][17][subdivision]=Bridges%20Mizner%20Pud%20Bridges%20South%20Plat%20Seven&s[locations][17][city]=Boca%20Raton&s[locations][17][state]=FL&s[locations][18][community]=Bridges%20Mizner%20Pud%20Bridges%20S&s[locations][18][city]=Boca%20Raton&s[locations][18][state]=FL&s[locations][19][subdivision]=Bridges%20Mizner%20Pud%20Bridges%20S&s[locations][19][city]=Boca%20Raton&s[locations][19][state]=FL&s[locations][20][community]=Bridges%20Mizner%20Pud%20Bridge&s[locations][20][city]=Boca%20Raton&s[locations][20][state]=FL&s[locations][21][subdivision]=Bridges%20Mizner%20Pud%20Bridge&s[locations][21][city]=Boca%20Raton&s[locations][21][state]=FL' },
    ],
    lat: 26.425, lng: -80.185,
  },
  {
    slug: 'delaire-country-club',
    name: 'Delaire Country Club',
    type: 'Neighborhood',
    region: 'Delray Beach',
    description: 'A luxury private golf community with refined estate living and an intimate club atmosphere.',
    overview:
      'Delaire Country Club features lush grounds, elegant homes, and upscale club amenities in one of Boca Raton\'s most intimate private settings.',
    quickFacts: [
      { label: 'Homes', value: 'Resort-style luxury residences' },
      { label: 'Amenities', value: 'Golf, dining, social club, tennis' },
    ],
  },

  // ── DELRAY BEACH ─────────────────────────────────────────────
  {
    slug: 'ocean-side',
    name: 'Ocean Side',
    type: 'Neighborhood',
    region: 'Delray Beach',
    description: 'A beachfront neighborhood with direct Atlantic access, ocean views, and a laid-back coastal lifestyle.',
    overview:
      'Ocean Side is a top choice for buyers seeking direct beach access and ocean-facing living in Delray Beach, steps from the sand and surf.',
    quickFacts: [
      { label: 'Homes', value: 'Beach cottages and coastal homes' },
      { label: 'Amenities', value: 'Direct beach access, ocean views' },
    ],
  },
  {
    slug: 'delray-beach-harbor',
    name: 'Delray Beach Harbor',
    type: 'Neighborhood',
    region: 'Delray Beach',
    description: 'A waterfront community blending residential comfort with marina access and Intracoastal boating.',
    overview:
      'Delray Beach Harbor gives buyers access to boating, beaches, and downtown Delray\'s Atlantic Avenue within a calm residential waterfront setting.',
    quickFacts: [
      { label: 'Homes', value: 'Waterfront condos and single-family homes' },
      { label: 'Amenities', value: 'Marina access, Intracoastal views' },
    ],
  },
  {
    slug: 'seagate',
    name: 'Seagate',
    type: 'Neighborhood',
    region: 'Delray Beach',
    description: 'A private waterfront community with canal homes, private docks, and direct Intracoastal access.',
    overview:
      'Seagate is ideal for boaters seeking access to the Intracoastal and Atlantic Ocean from a private, established Delray Beach neighborhood.',
    quickFacts: [
      { label: 'Homes', value: 'Waterfront estate homes' },
      { label: 'Amenities', value: 'Private boat docks, canal access' },
    ],
  },
  {
    slug: 'shelborne',
    name: 'Shelborne',
    type: 'Neighborhood',
    region: 'Delray Beach',
    description: 'A beachside community with coastal homes and close proximity to the Atlantic.',
    overview:
      'Shelborne is a great fit for buyers seeking beach living with a close-knit neighborhood feel just steps from the ocean.',
    quickFacts: [
      { label: 'Homes', value: 'Beach cottages and coastal homes' },
      { label: 'Amenities', value: 'Beach access, ocean proximity' },
    ],
  },

  // ── BOYNTON BEACH ────────────────────────────────────────────
  {
    slug: 'hammock-park',
    name: 'Hammock Park',
    type: 'Neighborhood',
    region: 'Boynton Beach',
    description: 'A relaxed waterfront neighborhood with marina access and coastal charm.',
    overview:
      'Hammock Park appeals to buyers seeking boating access and a lower-key coastal community in Boynton Beach.',
    quickFacts: [
      { label: 'Homes', value: 'Canal homes and waterfront residences' },
      { label: 'Amenities', value: 'Marina access, parks' },
    ],
  },
  {
    slug: 'water-crest',
    name: 'Water Crest',
    type: 'Neighborhood',
    region: 'Boynton Beach',
    description: 'A luxury gated community with country club amenities and well-appointed estate homes.',
    overview:
      'Water Crest offers resort-style private community living with beautifully designed homes in a secure, amenity-rich setting.',
    quickFacts: [
      { label: 'Homes', value: 'Estate homes and villas' },
      { label: 'Amenities', value: 'Clubhouse, pool, fitness' },
    ],
  },
  {
    slug: 'boynton-beach-gardens',
    name: 'Boynton Beach Gardens',
    type: 'Neighborhood',
    region: 'Boynton Beach',
    description: 'An established residential neighborhood with low-traffic interior streets and convenient access to schools and shopping.',
    overview:
      'Boynton Beach Gardens offers established single-family homes on interior streets, close to local retail, dining, and I-95 access.',
    quickFacts: [
      { label: 'Homes', value: 'Single-family homes' },
      { label: 'Amenities', value: 'Schools, shops, parks' },
    ],
  },

  // ── JUPITER COUNTRY CLUBS ────────────────────────────────────
  {
    // Rendered by AdmiralsCoveLanding (components/AdmiralsCoveLanding.tsx); the
    // fields below feed the directory card, metadata and sitemap. Facts live in
    // lib/admiralsCove.ts. The name has no apostrophe.
    slug: 'admirals-cove',
    name: 'Admirals Cove',
    type: 'Neighborhood',
    region: 'Jupiter',
    ylopoLocation: 'Admirals Cove',
    dateModified: '2026-12-04',
    metaTitle: 'Admirals Cove Jupiter Homes for Sale | Membership, Golf & Marina',
    metaDescription:
      'Explore Admirals Cove in Jupiter, Florida. Discover waterfront estates, Golf Village homes, club membership requirements, marina access, ownership costs and current homes for sale with DO Homes Group.',
    description:
      'A gated club community in Jupiter with 864 residences (county parcel records) in two parts: the East Side on the Intracoastal, with canal-front houses and a private marina, and Golf Village across Alternate A1A. 45 holes of golf.',
    overview:
      'Admirals Cove is a gated country club community in the Town of Jupiter. The East Side runs from Alternate A1A to the Intracoastal Waterway, with canals behind most of its houses, the main clubhouse, a private marina and four condominium associations. Golf Village, west of Alternate A1A, is houses and townhomes around three nine-hole courses. The Club at Admirals Cove has 45 holes of golf and has been owned by its members since 1999. The club and the property owners associations are separate organizations.',
    quickFacts: [
      { label: 'Homes', value: 'Houses, townhomes and condominiums on the East Side and in Golf Village' },
      { label: 'Amenities', value: '45 holes of golf, private marina, two clubhouses, private hotel, wellness, racquets' },
    ],
    highlights: [
      'Two separate gated areas: the East Side on the Intracoastal Waterway and Golf Village west of Alternate A1A',
      'Most East Side house lots back onto the canal system, with two drawbridges between the community and Jupiter Inlet',
      '45 holes of golf: the 18-hole East Course and three nines in Golf Village',
      'A member-owned club, separate from the master association and the four condominium associations',
      'Membership terms and fees change each club year; confirm them in writing for the specific property',
    ],
  },
  {
    slug: 'loxahatchee-club',
    name: 'The Loxahatchee Club',
    type: 'Neighborhood',
    region: 'Jupiter',
    description: 'A gated golf community in Jupiter built around a Jack Nicklaus Signature course, with 285 homes on 340 acres and more than 71 acres of freshwater lakes.',
    metaTitle: 'The Loxahatchee Club Homes for Sale | Jupiter, FL',
    metaDescription: 'Club-only listings and recent sales at The Loxahatchee Club in Jupiter, with a street map, membership questions to ask, ownership costs and how to arrange a showing.',
    dateModified: '2026-12-04',
    overview:
      'The Loxahatchee Club is a gated golf community in Jupiter, entered from Toney Penna Drive. The club describes 285 homes on 340 acres around a Jack Nicklaus Signature golf course, with more than 71 acres of freshwater lakes and 40 acres of greenbelt.',
    quickFacts: [
      { label: 'Homes', value: 'Single-family homes, many on a lake or the golf course' },
      { label: 'Club', value: 'Jack Nicklaus Signature golf course, dining, Activities Center' },
    ],
    priceRanges: [],
    highlights: [
      'Jack Nicklaus Signature golf course at the center of the community',
      '285 homes on 340 acres, as the club describes it',
      'More than 71 acres of freshwater lakes and 40 acres of greenbelt',
      'Gated entrance on Toney Penna Drive in Jupiter',
    ],
  },
  {
    slug: 'jonathans-landing',
    name: "Jonathan's Landing",
    type: 'Neighborhood',
    region: 'Jupiter',
    ylopoLocation: 'Jonathans Landing', // the MLS drops the apostrophe
    dateModified: '2026-12-04',
    metaTitle: "Jonathan's Landing Jupiter: Homes, Golf & Boating Guide",
    metaDescription: "Jonathan's Landing homes for sale in Jupiter: all 27 villages, community map, optional golf membership, three courses, marina and docks, HOA and condo checks.",
    description: 'A gated Jupiter golf and boating community of 27 villages near the Intracoastal Waterway, with golf club and marina memberships that its property owners association calls optional.',
    overview:
      "Jonathan's Landing is a gated community of about 1,234 homes in 27 villages, according to its property owners association: 18 villages of single-family homes, four of townhomes and five of condominiums. It sits south of Indiantown Road, between Alternate A1A and the Intracoastal Waterway, and has a Jupiter mailing address, but the Town of Jupiter lists it as unincorporated Palm Beach County. The Jonathan's Landing Golf Club has three courses. The Village course, renovated by Beau Welling Design in 2024, is at the Village campus on Captain Kirle Drive. The other two are at the separate Old Trail campus on SE Clubhouse Drive: the Match course, renovated by Gil Hanse and Jim Wagner in 2021, and the Medal course by Tom Fazio, 2017. On the water, several villages have private docks, and others do not. The association's marina link goes to Loggerhead Marinas' Jupiter Marina on Casseekey Island Road, which lists 257 dry-stack slips for boat storage, a fuel dock and pump-out service. Check water depth, dock length, bridges on your route and slip availability for your own boat.",
    quickFacts: [
      { label: 'Homes', value: 'About 1,234 homes in 27 villages: single-family, townhome and condominium' },
      { label: 'Golf', value: 'Three courses: one at the Village campus and two at Old Trail' },
      { label: 'Club amenities', value: '10 Har-Tru tennis courts, six pickleball courts, a 13,000-square-foot wellness center with spa, and dining' },
      { label: 'Membership', value: 'The property owners association describes golf club and marina memberships as optional' },
      { label: 'Boating', value: 'Private docks in some villages; Loggerhead’s Jupiter Marina on Casseekey Island Road lists dry-stack storage' },
      { label: 'Jurisdiction', value: 'Unincorporated Palm Beach County, with a Jupiter mailing address' },
    ],
    highlights: [
      'Three golf courses across the Village and Old Trail campuses',
      'Private docks in villages including Barrow Island, Bay Head and The Harbour',
      'Association kayak racks, with limited space and registration required',
      '10 Har-Tru tennis courts, six pickleball courts and a wellness center at the club',
      'Single-family, townhome and condominium villages, each with its own association',
    ],
  },
  {
    slug: 'jupiter-yacht-club',
    name: 'Jupiter Yacht Club',
    type: 'Neighborhood',
    region: 'Jupiter',
    description: 'Five mid-rise condominium buildings and a separately owned marina of about 80 slips on the Intracoastal in Jupiter, with the public Riverwalk running along the water and Harbourside Place a short walk north.',
    metaTitle: 'Jupiter Yacht Club Condos & Boat Slips | Jupiter, FL',
    metaDescription: 'Jupiter Yacht Club: five Intracoastal condo buildings on US-1, a marina of about 80 slips bought separately, drawbridge-only access to the inlet, and Harbourside Place on foot. What to check before you buy.',
    heroHeading: 'Jupiter Yacht Club Condos & Boat Slips',
    overview:
      'Jupiter Yacht Club is a gated waterfront condominium community on the Intracoastal Waterway, on the east side of US-1 just south of the Indiantown Road bridge. It is five mid-rise buildings, the Pointe, the Admiral, the Mariner, the Commodore and the Anchorage, built between about 2002 and 2006 and standing six to seven stories. Residences are large for a condo: mostly two to four bedrooms, from roughly 2,000 to more than 3,500 square feet under air, many with wide Intracoastal views. The buildings are not interchangeable. The Pointe, the original building, has two-story penthouses on top and ground-floor residences with a private staircase from the patio down to the marina.\n\nTwo things set it apart from every other condo in Jupiter. The first is the marina: about 80 boat slips on the property, sold as their own condominium units, so a slip is a separate purchase from a residence. The second is location. The Town of Jupiter\'s public Riverwalk runs along the marina, and Harbourside Place, with its restaurants, hotel and amphitheater, is a short walk north under the bridge. Café des Artistes, a French bakery and bistro, and Dive Bar Restaurant sit right on the marina, and the ocean beaches are a few minutes away by car. Very few addresses in northern Palm Beach County let you keep a boat below your building and walk to dinner.',
    placeNotes: [
      {
        heading: 'The Pointe: penthouses upstairs, stairs to the marina downstairs',
        body: 'The Pointe, at 340 S US-1, is the original Jupiter Yacht Club building, finished around 2002, and it has two layouts you will not find in the other four. At the top are two-story penthouses. At the bottom, the ground-floor residences have a private staircase from the patio straight down to the marina, so if you also own or rent a slip nearby, your boat can be a few steps from your back door. That combination is rare in a Jupiter condo and it prices accordingly. Because slips are sold separately, a ground-floor unit does not come with the slip below it: ask which slips are closest, whether any are for sale or rent, and what they would cost before you pay for the stairs.',
      },
      {
        heading: 'A slip is a separate purchase from a condo',
        body: 'The Jupiter Yacht Club marina is its own condominium, and its slips are individually owned units. Published counts differ: Waterway Guide lists 79 slips, while the Town of Jupiter\'s Riverwalk page says 89, so ask the marina association for the current number. Buying a residence does not come with a slip, and owning a slip does not require owning a residence. Slips change hands on the MLS like any other property, and some owners rent theirs out. If a boat is the reason you are looking here, price the slip and the residence as two transactions, and check the slip\'s length, beam, depth and dock position against your boat before you commit to either. Waterway Guide lists the largest vessel at 65 feet and about 5 feet of depth at mean low water.',
        links: [{ label: 'Communities with kayak launches and slips', href: '/communities-with-kayak-launches' }],
      },
      {
        heading: 'Getting to the ocean: two drawbridges, no fixed bridge',
        body: 'By boat, the Jupiter Inlet is about two miles north. The route passes under two bridges, and both open: the Indiantown Road bascule bridge (about 35 feet of clearance closed, opening on the hour and half hour) and the rebuilt US-1 bridge, which FDOT reopened in 2025 with up to 42 feet of clearance and opens on demand. There is no fixed bridge between the marina and the inlet, which is why sportfishing boats and taller vessels can keep a slip here. Bridge schedules can change, so check the current rules before you plan around them.',
      },
      {
        heading: 'The kayak launch is the Town\'s, not the condo\'s',
        body: 'The public Riverwalk passes through the property along the marina, and the Town of Jupiter lists the Jupiter Yacht Club stretch as a Riverwalk point of interest with public parking and public day slips. That makes the waterfront feel like part of the community, but the path, the day docks and any paddle launching along it are public, open to everyone, and not an amenity of the condominium. Buyers sometimes hear otherwise, so it is worth knowing going in.',
        links: [{ label: 'The Jupiter Riverwalk guide', href: '/blog/jupiter-riverwalk-florida' }],
      },
      {
        heading: 'Several associations, not one',
        body: 'Each building sits under a condominium association (the Commodore and the Anchorage share one), a master property owners\' association covers the shared grounds, and the marina has its own condominium association. A buyer who owns a residence and a slip pays into more than one of them. Ask for every budget, the most recent milestone inspection and structural integrity reserve study that Florida law now requires for condo buildings of three stories or more, and any special assessments, adopted or under discussion, for each association you will belong to.',
      },
    ],
    quickFacts: [
      { label: 'Homes', value: 'Five condo buildings: the Pointe, Admiral, Mariner, Commodore and Anchorage' },
      { label: 'Built', value: 'About 2002 to 2006, six and seven stories' },
      { label: 'Residences', value: 'Mostly 2 to 4 bedrooms, roughly 2,000 to 3,500+ sq ft' },
      { label: 'Marina', value: 'About 80 individually owned slips, up to 65 ft' },
      { label: 'Ocean access', value: 'About 2 miles to the Jupiter Inlet through two drawbridges; no fixed bridge' },
      { label: 'Walk to', value: 'Harbourside Place, the Riverwalk, the Plaza Down Under, Café des Artistes and Dive Bar' },
      { label: 'Beach', value: 'A few minutes by car to the ocean beaches' },
      { label: 'Security', value: 'Gated' },
    ],
    priceRanges: [
      { type: 'Condo Residences', range: '$1.2M – $2.6M', propertyTypes: ['condo'] },
      { type: 'Boat Slips (marina condo)', range: '$250K – $325K asking' },
    ],
    highlights: [
      'Intracoastal frontage with a marina of about 80 slips on the property',
      'No fixed bridge between the marina and the Jupiter Inlet',
      'Large condo floor plans, mostly two to four bedrooms and 2,000+ sq ft',
      'The Pointe: two-story penthouses and ground-floor residences with private stairs down to the marina',
      'Parking under the buildings, pools, fitness rooms and social rooms',
      'The public Riverwalk runs along the marina, with Café des Artistes and Dive Bar Restaurant on the water',
      'A few minutes by car to the ocean beaches',
      'Harbourside Place restaurants, hotel and amphitheater a short walk north',
      'Burt Reynolds Park boat ramps and the Jupiter Inlet a short drive or ride north',
    ],
    lifestyle:
      'Daily life here runs along the water. The Riverwalk gives you a morning walk that starts at your building, coffee and a pastry at Café des Artistes are a short stroll along the marina, and dinner or an event at Harbourside Place is a walk under the Indiantown Road bridge rather than a drive. On Sundays the Green & Artisan Market sets up at the Plaza Down Under under the same bridge. The trade-off for that convenience is activity: the Riverwalk is public, Harbourside draws crowds on weekends and during events, and US-1 is a busy road. Before you buy, visit on a Friday night and a Sunday morning, not only a quiet weekday, and pick a building and a side of the building with that in mind.',
    localLoves: [
      'Walking to dinner or an event at Harbourside Place along the Riverwalk',
      'Breakfast at Café des Artistes and a drink at Dive Bar, both on the marina',
      'A few minutes to the beach',
      'Morning walks on the Riverwalk from the front door',
      'Sunday Green & Artisan Market under the Indiantown Road bridge',
      'Watching the December holiday boat parade from the water',
    ],
    dining: [
      'Harbourside Place — The Woods Jupiter, Ruth\'s Chris, Tommy Bahama Restaurant, Calaveras Cantina and more, a short walk north',
      'Café des Artistes — French bakery and bistro on the Jupiter Yacht Club marina, breakfast through dinner',
      'Dive Bar Restaurant — on the water at the Jupiter Yacht Club marina, on the Riverwalk',
    ],
    outdoorActivities: [
      'The Jupiter Riverwalk, running along the marina',
      'Boating to the Jupiter Inlet and offshore, about two miles north by water',
      'Burt Reynolds Park boat ramps and non-motorized launch beach',
    ],
    commuteTimes: [
      { destination: 'Harbourside Place', time: 'Walk, about 5–10 min' },
      { destination: 'Jupiter Inlet (by boat)', time: 'About 2 miles' },
      { destination: 'I-95 at Indiantown Road', time: '10–15 min' },
    ],
    faqs: [
      { q: 'Does buying a condo at Jupiter Yacht Club come with a boat slip?', a: 'No. The marina is a separate condominium and its slips, about 80 of them, are individually owned, so a slip is its own purchase. You also do not need to own a residence to own a slip. Slips come up for sale on the MLS, and some owners rent theirs.' },
      { q: 'Are there fixed bridges between Jupiter Yacht Club and the ocean?', a: 'No. The route to the Jupiter Inlet, about two miles north, passes under the Indiantown Road and US-1 bridges, and both are drawbridges. The Indiantown Road bridge opens on the hour and half hour; the rebuilt US-1 bridge opens on demand. Confirm current bridge schedules before relying on them.' },
      { q: 'How big a boat fits at Jupiter Yacht Club?', a: 'Waterway Guide lists the largest vessel at 65 feet, with about 5 feet of depth at mean low water. Slips vary in length and beam, so check the specific slip against your boat before you buy or rent it.' },
      { q: 'Is Jupiter Yacht Club a 55+ community?', a: 'None of the listings or public sources we reviewed describe it as age-restricted. Confirm with the association documents for the specific building before you buy.' },
      { q: 'Does Jupiter Yacht Club have a kayak launch?', a: 'Not as a condo amenity. The Town of Jupiter\'s public Riverwalk runs along the marina, with public day slips and public parking. It is open to everyone and is not a private feature of the community.' },
      { q: 'Which Jupiter Yacht Club building has penthouses and marina access from the unit?', a: 'The Pointe, the original building at 340 S US-1. It has two-story penthouses on top, and its ground-floor residences have a private staircase from the patio down to the marina. Slips are sold separately, so confirm which slip you could buy or rent near a given unit.' },
      { q: 'What restaurants are at Jupiter Yacht Club?', a: 'Two sit right on the marina along the Riverwalk: Café des Artistes, a French bakery and bistro, and Dive Bar Restaurant. Harbourside Place and its restaurants are a short walk north under the Indiantown Road bridge.' },
      { q: 'Can you walk to Harbourside Place from Jupiter Yacht Club?', a: 'Yes. Harbourside Place is just north of the Indiantown Road bridge, a short walk along the Riverwalk and under the bridge, past the Plaza Down Under.' },
      { q: 'What should I ask for before buying at Jupiter Yacht Club?', a: 'The budgets for every association you will belong to (your building\'s, the master association\'s and the marina\'s if you buy a slip), the building\'s milestone inspection and structural integrity reserve study, any current or proposed special assessments, pet and leasing rules, and the flood zone and insurance for the specific unit.' },
    ],
    keyLinks: [
      { label: 'Town of Jupiter — Riverwalk map and points of interest', url: 'https://www.jupiter.fl.us/234/Riverwalk-Map-Points-of-Interest', category: 'Riverwalk' },
      { label: 'Jupiter Yacht Club Marina', url: 'https://jycmarina.com/', category: 'Marina' },
      { label: 'Harbourside Place', url: 'https://harboursideplace.com/', category: 'Dining & Entertainment' },
    ],
    photos: [
      '/images/jupiter/IMG_6972.webp',
      '/images/jupiter/IMG_6963.webp',
      '/images/jupiter/IMG_6967.webp',
      '/images/jupiter/IMG_6962.webp',
      '/images/jupiter/IMG_6965.webp',
      '/images/jupiter/IMG_6970.webp',
    ],
    photoCredits: ['Photo by John Oliver', 'Photo by John Oliver', 'Photo by John Oliver', 'Photo by John Oliver', 'Photo by John Oliver', 'Photo by John Oliver'],
    lat: 26.931, lng: -80.073,
    dateModified: '2026-09-30',
  },
  {
    slug: 'trump-national-jupiter',
    name: 'Trump National Jupiter',
    type: 'Neighborhood',
    region: 'Jupiter',
    dateModified: '2026-12-04',
    description: 'Eagle Tree at Trump National Jupiter: 82 Ritz-Carlton-built homes in three collections beside a Jack Nicklaus Signature course, with optional club membership.',
    overview:
      'Eagle Tree is the 82-home residential community beside Trump National Golf Club Jupiter, on Donald Ross Road. The Ritz-Carlton Development Corporation built the homes from 2002 through 2006 as part of The Ritz-Carlton Golf Club & Spa; Ritz-Carlton no longer manages them. There are three collections: Villas on White Pelican Way, Residences on Red Hawk Drive and Estates on Bald Eagle Drive. The property owners’ association runs its own home-care team, and membership in the adjoining club is optional.',
    quickFacts: [
      { label: 'Homes', value: '82: Villas, Residences and Estates' },
      { label: 'Golf', value: 'Jack Nicklaus Signature course, 18 holes' },
      { label: 'Membership', value: 'Optional for homeowners' },
    ],
    priceRanges: [],
    highlights: [
      '82 homes in three collections',
      'Jack Nicklaus Signature 18-hole course',
      'Optional club membership',
      'Association residential coordinators and engineers',
      'About three miles from Juno Beach Park',
    ],
    metaTitle: 'Trump National Jupiter & Eagle Tree Homes for Sale',
    metaDescription: 'Eagle Tree at Trump National Jupiter: homes for sale, community map, Villas, Residences and Estates, optional membership, HOA questions and recent sales.',
  },
  {
    slug: 'bears-club',
    name: "The Bear's Club",
    type: 'Neighborhood',
    region: 'Jupiter',
    ylopoLocation: 'The Bears Club', // the MLS drops the apostrophe
    // The page has its own template (components/BearsClubLanding); facts and
    // sources are in lib/bearsClub. This entry feeds the directory, the city
    // page and the sitemap. Title and description match META in lib/bearsClub.
    metaTitle: "The Bear's Club Jupiter: Homes for Sale & Golf Guide",
    metaDescription:
      "The Bear's Club in Jupiter: homes for sale, county-record map, residence types, recent closed sales, golf, membership questions and ownership checks.",
    dateModified: '2026-12-04',
    description: 'A private, non-equity Jack Nicklaus golf community in Jupiter with custom estates, golf villas and club cottages.',
    overview:
      "Jack and Barbara Nicklaus founded The Bear's Club in 1999. It is a private golf community on the north side of Donald Ross Road in Jupiter, with an 18-hole Nicklaus championship course, a nine-hole par-3 course, custom estate houses, golf villas and cottage units. The club describes itself as non-equity. Buying a home and joining the club are separate matters, so confirm current membership terms with the club.",
    quickFacts: [
      { label: 'Homes', value: 'Custom estate houses, golf villas and club cottages' },
      { label: 'Golf', value: '18-hole Jack Nicklaus course and a nine-hole par-3 course' },
      { label: 'Club', value: 'Private and non-equity, per the club' },
    ],
    highlights: [
      'Founded in 1999 by Jack and Barbara Nicklaus',
      'Jack Nicklaus championship course and nine-hole par-3 course',
      'Custom estates, golf villas and club cottages in a small private community',
    ],
  },

  // ── JUNO BEACH / NORTH PALM ──────────────────────────────────
  {
    slug: 'panther-national',
    name: 'Panther National',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    // The MLS carries it as the Avenir pod it sits in, not the marketing name.
    // The page itself uses the wider alias list in lib/pantherNationalScope.
    ylopoLocation: 'Panther National At Avenir Pod',
    // The page has its own template (components/PantherNationalLanding); facts
    // and sources are in lib/pantherNational. This entry feeds the directory,
    // the city page and the sitemap.
    metaTitle: 'Panther National Homes & Homesites for Sale | DO Homes Group',
    metaDescription:
      'Panther National in Palm Beach Gardens: homes and homesites for sale, a county-record lot map, developer starting prices, club status and ownership costs.',
    dateModified: '2026-12-04',
    description: 'A private golf community inside Avenir with a Jack Nicklaus and Justin Thomas course, resale and developer homes, and custom homesites.',
    overview:
      'Panther National is a gated private golf community inside the Avenir development in Palm Beach Gardens. Buyers can choose a completed resale, a developer Estate Home or a custom homesite. The golf facilities are open; the main clubhouse is scheduled for December 2027.',
    quickFacts: [
      { label: 'Homes', value: 'Resales, developer Estate Homes and custom homesites' },
      { label: 'Golf', value: '18-hole championship course and nine-hole par-3 course' },
      { label: 'Membership', value: 'Required; subject to approval and fees' },
    ],
    highlights: [
      'Championship course co-designed by Jack Nicklaus and Justin Thomas',
      'Lake, Preserve and Golf Estates settings',
      'Club membership is required, and is subject to approval and fees',
    ],
    photos: [
      '/images/panther-national/pool-and-covered-patio.jpg',
      '/images/panther-national/living-room-sliding-doors.jpg',
      '/images/panther-national/dining-room.jpg',
      '/images/panther-national/kitchen-island.jpg',
      '/images/panther-national/pool-spa-and-loungers.jpg',
      '/images/panther-national/golf-course-bunker-and-lake.jpg',
    ],
    // Unretouched stills from John's own video. See public/images/panther-national/SOURCES.md.
    photoCredits: ['Photo by John Oliver'],
  },
  {
    slug: 'apex-avenir',
    name: 'Apex at Avenir',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    // Own template (components/AvenirNeighborhoodLanding); narrative in lib/avenirHoods,
    // facts in lib/avenirNeighborhoods, listing scope in lib/avenirHoodScopes. This entry
    // feeds the directory, the city page and the sitemap.
    metaTitle: 'Apex at Avenir Homes for Sale | Palm Beach Gardens',
    metaDescription:
      'Apex at Avenir in Palm Beach Gardens: GL Homes plans, 50 and 62 ft lots, CDD and HOA costs, clubhouse status, live MLS homes and recent sales.',
    dateModified: '2026-12-10',
    description: 'Single-family homes on 50 and 62 ft lots, with a neighborhood clubhouse. See the builder, costs and what is for sale.',
    overview:
      'Apex is Avenir’s largest platted neighborhood: 562 lots on 50 and 62 foot homesites, sold by GL Homes and resold by owners. Its CDD assessment is among the lowest in Avenir because it pays no community clubhouse charge.',
    quickFacts: [
      { label: 'Builder', value: 'GL Homes' },
      { label: 'Lots', value: '562 platted lots (county records, December 10, 2026)' },
      { label: 'Age', value: 'No age restriction found' },
    ],
  },
  {
    slug: 'coral-isles-avenir',
    name: 'Coral Isles at Avenir',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    // Own template (components/AvenirNeighborhoodLanding); narrative in lib/avenirHoods,
    // facts in lib/avenirNeighborhoods, listing scope in lib/avenirHoodScopes. This entry
    // feeds the directory, the city page and the sitemap.
    metaTitle: 'Coral Isles at Avenir Homes for Sale | Palm Beach Gardens',
    metaDescription:
      'Coral Isles at Avenir in Palm Beach Gardens: Kenco estate homes, lake lots, CDD and HOA costs, live MLS homes for sale and recent closings.',
    dateModified: '2026-12-10',
    description: 'Estate homes on larger, lake-oriented homesites. See the builder, costs and what is for sale.',
    overview:
      'Coral Isles is one of Avenir’s earlier estate neighborhoods: about 107 homes on larger, lake-oriented lots, built by Kenco Communities. Closings in the MLS over the past year ran from about $1.6 million to $3.7 million.',
    quickFacts: [
      { label: 'Builder', value: 'Kenco Communities' },
      { label: 'Lots', value: '108 platted lots (county records, December 10, 2026)' },
      { label: 'Age', value: 'No age restriction found' },
    ],
  },
  {
    slug: 'avondale-avenir',
    name: 'Avondale at Avenir',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    // Own template (components/AvenirNeighborhoodLanding); narrative in lib/avenirHoods,
    // facts in lib/avenirNeighborhoods, listing scope in lib/avenirHoodScopes. This entry
    // feeds the directory, the city page and the sitemap.
    metaTitle: 'Avondale at Avenir Homes for Sale | Palm Beach Gardens',
    metaDescription:
      'Avondale at Avenir in Palm Beach Gardens: DiVosta single-family homes, 390 lots, CDD and HOA costs, live MLS homes for sale and recent closings.',
    dateModified: '2026-12-10',
    description: 'Single-family homes, 390 lots. See the builder, costs and what is for sale.',
    overview:
      'Avondale is a 390-lot neighborhood of single-family homes by DiVosta Homes (Pulte), and it has the most closings of any non-age-restricted neighborhood in Avenir’s MLS data, which makes it the best resale comparison set against new construction.',
    quickFacts: [
      { label: 'Builder', value: 'DiVosta Homes' },
      { label: 'Lots', value: '390 platted lots (county records, December 10, 2026)' },
      { label: 'Age', value: 'No age restriction found' },
    ],
  },
  {
    slug: 'regency-avenir',
    name: 'Regency at Avenir at Avenir',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    // Own template (components/AvenirNeighborhoodLanding); narrative in lib/avenirHoods,
    // facts in lib/avenirNeighborhoods, listing scope in lib/avenirHoodScopes. This entry
    // feeds the directory, the city page and the sitemap.
    metaTitle: 'Regency at Avenir 55+ Homes for Sale | Palm Beach Gardens',
    metaDescription:
      'Regency at Avenir in Palm Beach Gardens: Toll Brothers 55+ homes, 469 lots, amenity center, CDD and HOA costs, live MLS homes and recent sales.',
    dateModified: '2026-12-10',
    description: 'Age-restricted (55+) single-family homes, 469 homes: Palms and Tradewinds collections. See the builder, costs and what is for sale.',
    overview:
      'Regency at Avenir is a guard-gated 55+ community of 469 single-family homes by Toll Brothers, with its own amenity center. It has the lowest CDD total in Avenir and the deepest resale market of any Avenir neighborhood.',
    quickFacts: [
      { label: 'Builder', value: 'Toll Brothers' },
      { label: 'Lots', value: '469 platted lots (county records, December 10, 2026)' },
      { label: 'Age', value: '55+' },
    ],
  },
  {
    slug: 'esprit-avenir',
    name: 'Esprit at Avenir',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    // Own template (components/AvenirNeighborhoodLanding); narrative in lib/avenirHoods,
    // facts in lib/avenirNeighborhoods, listing scope in lib/avenirHoodScopes. This entry
    // feeds the directory, the city page and the sitemap.
    metaTitle: 'Esprit at Avenir 55+ Homes for Sale | Palm Beach Gardens',
    metaDescription:
      'Esprit at Avenir in Palm Beach Gardens: Kolter Homes 55+ gated community, clubhouse under construction, CDD and HOA costs, live MLS homes for sale.',
    dateModified: '2026-12-10',
    description: 'Age-restricted single-family homes, 491 homesites. See the builder, costs and what is for sale.',
    overview:
      'Esprit is a gated 55+ community by Kolter Homes with 491 platted lots, most still being built. Its resident-exclusive clubhouse broke ground on March 13, 2026, so it is not open yet.',
    quickFacts: [
      { label: 'Builder', value: 'Kolter Homes' },
      { label: 'Lots', value: '491 platted lots (county records, December 10, 2026)' },
      { label: 'Age', value: '55+ (Kolter Homes, gated active adult community); age-restricted per the City' },
    ],
  },
  {
    slug: 'lambiance-avenir',
    name: 'L’Ambiance at Avenir',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    // Own template (components/AvenirNeighborhoodLanding); narrative in lib/avenirHoods,
    // facts in lib/avenirNeighborhoods, listing scope in lib/avenirHoodScopes. This entry
    // feeds the directory, the city page and the sitemap.
    metaTitle: 'L’Ambiance at Avenir Homes for Sale | Palm Beach Gardens',
    metaDescription:
      'L’Ambiance at Avenir in Palm Beach Gardens: Kolter Homes, 144 lots, low CDD, Great Egret Clubhouse access, live MLS homes for sale and recent closings.',
    dateModified: '2026-12-10',
    description: 'Single-family homes on 55 and 65 ft lots. See the builder, costs and what is for sale.',
    overview:
      'L’Ambiance is a gated Kolter Homes neighborhood of 144 lots on 55 and 65 foot homesites. Its CDD total is among the lowest in Avenir, and the MLS spells its name several ways, which is why a simple search misses homes.',
    quickFacts: [
      { label: 'Builder', value: 'Kolter Homes' },
      { label: 'Lots', value: '144 platted lots (county records, December 10, 2026)' },
      { label: 'Age', value: 'No age restriction found' },
    ],
  },
  {
    slug: 'solana-bay-avenir',
    name: 'Solana Bay at Avenir',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    // Own template (components/AvenirNeighborhoodLanding); narrative in lib/avenirHoods,
    // facts in lib/avenirNeighborhoods, listing scope in lib/avenirHoodScopes. This entry
    // feeds the directory, the city page and the sitemap.
    metaTitle: 'Solana Bay at Avenir Homes for Sale | Palm Beach Gardens',
    metaDescription:
      'Solana Bay at Avenir in Palm Beach Gardens: Akel Homes lakefront single-family homes, 118 lots, CDD and HOA costs, live MLS homes and recent closings.',
    dateModified: '2026-12-10',
    description: 'Lakefront single-family homes, 118 homesites. See the builder, costs and what is for sale.',
    overview:
      'Solana Bay is a small, lake-oriented neighborhood of 118 homes by Akel Homes. Most homes are built, so it trades mainly as resales; closings in the 12 months to December 10, 2026 ran from about $1.2 million to $2.0 million.',
    quickFacts: [
      { label: 'Builder', value: 'Akel Homes' },
      { label: 'Lots', value: '118 platted lots (county records, December 10, 2026)' },
      { label: 'Age', value: 'No age restriction found' },
    ],
  },
  {
    slug: 'orchid-isles-avenir',
    name: 'Orchid Isles at Avenir',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    // Own template (components/AvenirNeighborhoodLanding); narrative in lib/avenirHoods,
    // facts in lib/avenirNeighborhoods, listing scope in lib/avenirHoodScopes. This entry
    // feeds the directory, the city page and the sitemap.
    metaTitle: 'Orchid Isles at Avenir Estate Homes | Palm Beach Gardens',
    metaDescription:
      'Orchid Isles at Avenir in Palm Beach Gardens: 104 estate lots, DiVosta and GL Homes, builder status and what could not be verified, plus costs.',
    dateModified: '2026-12-10',
    description: 'Gated estate single-family homes by more than one builder, 104 lots on the county plat. See the builder, costs and what is for sale.',
    overview:
      'Orchid Isles is Avenir’s newest estate neighborhood: 104 platted lots, none with a home yet. More than one builder is selling here, so there is no single builder to name.',
    quickFacts: [
      { label: 'Builder', value: 'More than one builder; not resolved to a single name' },
      { label: 'Lots', value: '104 platted lots (county records, December 10, 2026)' },
      { label: 'Age', value: 'No age restriction found' },
    ],
  },
  {
    slug: 'old-palm',
    name: 'Old Palm',
    type: 'Neighborhood',
    region: 'Palm Beach Gardens',
    ylopoLocation: 'Old Palm',
    // The page has its own template (components/OldPalmLanding); facts and
    // sources are in lib/oldPalm, the listing scope in lib/oldPalmScope. This
    // entry feeds the directory, the city page and the sitemap.
    metaTitle: 'Old Palm Golf Club Homes for Sale & Community Guide',
    metaDescription:
      'Old Palm Golf Club in Palm Beach Gardens: homes for sale, a county-record community map, Raymond Floyd golf, the new short course, membership rules and costs.',
    dateModified: '2026-12-04',
    description: 'A private golf community in Palm Beach Gardens with a Raymond Floyd course, a new par-3 short course, a member-owned club and four estate collections.',
    overview:
      'Old Palm Golf Club is a private residential golf community north of PGA Boulevard and east of Florida’s Turnpike in Palm Beach Gardens. Golf, Isle, Grand and Custom Estates surround a Raymond Floyd course, with a rebuilt clubhouse, a lifestyle center and a new short course.',
    quickFacts: [
      { label: 'Homes', value: 'Golf, Isle, Grand and Custom Estates' },
      { label: 'Golf', value: 'Raymond Floyd 18 holes, bye hole and nine-hole par-3 course' },
      { label: 'Membership', value: 'Member-owned; requirements depend on the property' },
    ],
    highlights: [
      'Raymond Floyd golf course with a 19th bye hole',
      'New nine-hole short course and rebuilt practice grounds',
      'Renovated clubhouse and a separate lifestyle center',
    ],
    photos: [
      '/images/old-palm/old-palm-aerial-clubhouse.jpg',
      '/images/old-palm/old-palm-aerial-community.jpg',
      '/images/old-palm/old-palm-aerial-custom-estates.jpg',
      '/images/old-palm/old-palm-aerial-grand-estates.jpg',
    ],
    // County aerial imagery. See public/images/old-palm/SOURCES.md.
    photoCredits: ['Aerial imagery: Palm Beach County, 2026'],
  },
  {
    slug: 'prado',
    name: 'The Prado',
    type: 'Neighborhood',
    region: 'West Palm Beach',
    description: 'A beautifully appointed residential community featuring Mediterranean-inspired architecture, lush landscaping, and resort-style amenity living.',
    overview:
      'The Prado is a refined gated community offering elegantly designed single-family homes in a private, amenity-rich setting. Known for meticulous attention to architectural detail and lush tropical landscaping, The Prado delivers the feel of a private resort with the warmth of a true neighborhood — a rare combination in today\'s Palm Beach County market.',
    quickFacts: [
      { label: 'Homes', value: 'Single-family homes and estate residences' },
      { label: 'Amenities', value: 'Resort pool, clubhouse, fitness, walking paths' },
    ],
    priceRanges: [
      { type: 'Single-Family Homes', range: '$600K – $1.5M', propertyTypes: ['house'] },
      { type: 'Estate Residences', range: '$1.5M – $3M+', propertyTypes: ['house'] },
    ],
    highlights: [
      'Mediterranean-inspired architecture with premium exterior and interior finishes',
      'Resort-style amenity center with pool, fitness center, and social spaces',
      'Low-density neighborhood with generous lot sizes and manicured common areas',
      'Convenient access to local shopping, dining, and Palm Beach County schools',
      'Strong resale values in a sought-after Palm Beach County location',
    ],
    photos: [
      '/images/prado/prado-005.jpeg',
      '/images/prado/prado-006.jpeg',
      '/images/prado/prado-007.jpeg',
      '/images/prado/prado-008.jpeg',
    ],
  },
  {
    slug: 'bay-colony',
    name: 'Bay Colony',
    type: 'Neighborhood',
    region: 'Juno Beach',
    description: 'A gated Intracoastal enclave in Juno Beach with a private marina, lush tropical grounds, and low-rise waterfront residences minutes from the beach.',
    overview:
      'Bay Colony is one of Juno Beach\'s premier waterfront addresses — a gated community set directly on the Intracoastal Waterway with its own private marina. Low-rise residences overlook the water and the docks, surrounded by mature palms and meticulously kept grounds. For boaters, the appeal is obvious: a protected slip steps from your door and quick access to the Jupiter and Palm Beach inlets. For everyone else, it\'s the rare combination of true waterfront living, a quiet gated setting, and a location minutes from Juno Beach\'s uncrowded Atlantic beaches.',
    quickFacts: [
      { label: 'Homes', value: 'Low-rise Intracoastal residences in a gated waterfront setting' },
      { label: 'Amenities', value: 'Private marina with boat slips and lifts, pool, tennis, gated entry' },
    ],
    highlights: [
      'Direct Intracoastal Waterway frontage with a private residents\' marina',
      'Protected boat slips with lifts — quick runs to the Jupiter and Palm Beach inlets',
      'Gated community with lush tropical landscaping and manicured grounds',
      'Minutes to Juno Beach Park, the pier, and the Loggerhead Marinelife Center',
      'Walkable, low-density Juno Beach location with Jupiter and Palm Beach Gardens amenities 10–15 minutes away',
    ],
    photos: [
      '/images/bay-colony/bay-colony-001.jpeg',
      '/images/bay-colony/bay-colony-002.jpeg',
      '/images/bay-colony/bay-colony-003.jpeg',
      '/images/bay-colony/bay-colony-004.jpeg',
    ],
    searchCity: 'Juno Beach',
  },

  // ── Abacoa Villages ─────────────────────────────────────────────────────────
  {
    slug: 'mallory-creek',
    name: 'Mallory Creek',
    type: 'Neighborhood',
    region: 'Jupiter',
    searchCity: 'Jupiter',
    description: "A Key West–inspired DiVosta village of about 580 homes, townhomes and single-family, with a clubhouse and two heated pools.",
    overview: 'Mallory Creek is one of the most beloved communities within Abacoa, known for its traditional architecture, tree-lined streets, and strong sense of community. Homes feature wide porches, alley-loaded garages, and timeless Key West & Charleston-inspired design that feels warm, established, and inviting.\n\nIt\'s a neighborhood where people walk, ride bikes, know their neighbors, and actually use their front porches — something that\'s increasingly rare in South Florida. This is one of the most "community-first" neighborhoods in Abacoa, with a relaxed, residential feel that attracts long-term homeowners.',
    lifestyle: 'Quiet, friendly, and established — porch culture and evening walks are the norm. Mallory Creek is characterized by front-porch home designs, sidewalk-lined streets, and varied elevations rather than repeated floor plans. Turnover here is lower than in many Abacoa sections.',
    highlights: [
      'Key West & Charleston-inspired architecture — front porches, rear-entry garages, metal roofs',
      '3–5 bedroom floor plans, many with updated interiors and private pools',
      'Walking distance to Abacoa Town Center, Roger Dean Stadium, and FAU campus',
      'Zoned for Beacon Cove Intermediate, Eisenhower Middle, and William T. Dwyer High',
      'Homes in Mallory Creek rarely stay on the market long — limited, in-demand inventory',
    ],
    priceRanges: [
      { type: 'Single-Family Homes', range: 'High $700s – $1M+', minPrice: 750000, propertyTypes: ['house'] },
    ],
    commuteTimes: [
      { destination: 'Abacoa Town Center', time: 'Walking distance' },
      { destination: 'Jupiter Beach', time: '10–15 min' },
      { destination: 'I-95', time: '5 min' },
      { destination: 'Downtown At the Gardens / Alton', time: '15 min' },
      { destination: 'DJT Airport', time: '25–30 min' },
    ],
    schoolList: [
      { category: 'Public Schools', schools: [
        { name: 'Beacon Cove Intermediate' },
        { name: 'Dwight D. Eisenhower Middle School' },
        { name: 'William T. Dwyer High School' },
      ]},
      { category: 'Nearby Private Schools', schools: [
        { name: 'The Benjamin School', url: 'https://www.thebenjaminschool.org' },
        { name: 'Jupiter Christian School', url: 'https://www.jupiterchristian.org' },
      ]},
    ],
    quickFacts: [
      { label: 'Home style', value: 'Single-family — Key West & Charleston-inspired architecture' },
      { label: 'Bedrooms', value: '3–5 bedrooms typical; select homes with pools' },
      { label: 'Price range', value: 'High $700s into the $1M+ range' },
      { label: 'Best for', value: 'Front-porch home designs, sidewalk-lined streets, established landscaping, low turnover' },
    ],
    similarNeighborhoods: ['newhaven', 'windsor-park'],
  },
  {
    slug: 'newhaven',
    name: 'Newhaven',
    type: 'Neighborhood',
    region: 'Jupiter',
    searchCity: 'Jupiter',
    description: "Abacoa’s first neighborhood: about 500 homes begun in 1998, tree-lined streets, two clubhouses and two pools.",
    overview: 'Newhaven is one of Abacoa\'s most established and sought-after single-family home neighborhoods, known for wider streets, mature landscaping, and larger home layouts. Homes are primarily detached single-family residences with 3–5 bedroom floor plans, two-story designs, open living areas, and many with updated interiors. Select properties have private pools.\n\nThe community offers the largest floor plans and widest lots within Abacoa, with lower turnover than most sections and the full New Urbanist streetscape.',
    lifestyle: 'Established, with larger floor plans. Newhaven offers the character of Abacoa with more square footage — sidewalk-lined streets, proximity to Abacoa Community Park, and easy access to Town Center without being right on top of it.',
    highlights: [
      'Larger 3–5 bedroom floor plans — more space than most Abacoa neighborhoods',
      'Wider streets and mature landscaping create a well-established feel',
      'Highly sought-after school zoning — Beacon Cove, Eisenhower, Dwyer',
      'Close to Abacoa Community Park, FAU Jupiter campus, and Town Center',
      'Select homes with private pools; many with updated interiors',
    ],
    priceRanges: [
      { type: 'Single-Family Homes', range: '$650K – $1.1M+', minPrice: 650000, maxPrice: 1100000, propertyTypes: ['house'] },
    ],
    commuteTimes: [
      { destination: 'Abacoa Town Center', time: '5 min' },
      { destination: 'Jupiter Beach', time: '10–15 min' },
      { destination: 'I-95', time: '5 min' },
      { destination: 'Downtown at the Gardens / Alton', time: '15 min' },
      { destination: 'DJT Airport', time: '25–30 min' },
    ],
    schoolList: [
      { category: 'Public Schools', schools: [
        { name: 'Beacon Cove Intermediate' },
        { name: 'Dwight D. Eisenhower Middle School' },
        { name: 'William T. Dwyer High School' },
      ]},
    ],
    quickFacts: [
      { label: 'Home style', value: 'Detached single-family, two-story designs common' },
      { label: 'Bedrooms', value: '3–5 bedrooms; many with updated interiors and select pools' },
      { label: 'Price range', value: '$650K – $1.1M+' },
      { label: 'Best for', value: 'Larger 3–5 bedroom floor plans and wider lots within Abacoa' },
    ],
    similarNeighborhoods: ['mallory-creek', 'windsor-park'],
  },
  {
    slug: 'antigua',
    name: 'Antigua',
    type: 'Neighborhood',
    region: 'Jupiter',
    searchCity: 'Jupiter',
    description: "Antigua at Town Center: live/work and residential townhomes by Main Street, with a clubhouse, resort-style pool and central green.",
    overview: 'Antigua is a centrally located neighborhood within Abacoa offering a mix of townhomes and select live/work residences in a walkable, community-focused setting. Known for its proximity to Abacoa Town Center, flexible layouts, and urban-style design, Antigua appeals to buyers who value convenience, walkability, and low-maintenance living.\n\nTypical floor plans offer 2–3 bedrooms, open living and dining spaces, balconies or front porches on select units, private garages, and guest parking. Ground-floor layouts are ideal for home offices or small business use.',
    lifestyle: 'Social, convenient, and connected — Antigua sits within walking distance of Abacoa\'s dining, shops, and community events, with a high share of full-time occupancy. Community amenities include a pool, sidewalks, and HOA-managed exterior maintenance.',
    highlights: [
      'Steps to Abacoa Town Center dining, shopping, and live events',
      'Townhome and live/work floor plans — flexible for professionals and business owners',
      '2–3 bedroom layouts with balconies, private garages, and community pool',
      'Minutes to Roger Dean Stadium, FAU campus, and Abacoa Community Park',
      'HOA-managed exterior — true low-maintenance lifestyle',
    ],
    priceRanges: [
      { type: 'Townhomes & Live/Work', range: '$450K – $700K', minPrice: 450000, maxPrice: 700000, propertyTypes: ['townhouse'] },
    ],
    commuteTimes: [
      { destination: 'Abacoa Town Center', time: 'Walking distance' },
      { destination: 'Jupiter Beach', time: '10–15 min' },
      { destination: 'I-95', time: '5 min' },
      { destination: 'DJT Airport', time: '25–30 min' },
    ],
    schoolList: [
      { category: 'Public Schools', schools: [
        { name: 'Beacon Cove Intermediate' },
        { name: 'Dwight D. Eisenhower Middle School' },
        { name: 'William T. Dwyer High School' },
      ]},
    ],
    quickFacts: [
      { label: 'Home style', value: 'Townhomes and live/work residences' },
      { label: 'Bedrooms', value: '2–3 bedrooms; select ground-floor live/work units' },
      { label: 'Price range', value: '$450K – $700K' },
      { label: 'Best for', value: 'Walkable location, flex and home-office layouts, low-maintenance living' },
    ],
    similarNeighborhoods: ['valencia', 'osceola-woods', 'tuscany', 'dakota'],
  },
  {
    slug: 'windsor-park',
    name: 'Windsor Park',
    type: 'Neighborhood',
    region: 'Jupiter',
    searchCity: 'Jupiter',
    description: "Abacoa’s newest village: DiVosta-built single-family homes and townhomes, 3–6 bedrooms, with a clubhouse, pool and fire pit.",
    overview: 'Windsor Park is a residential neighborhood within Abacoa featuring single-family courtyard-style homes, tree-lined streets, and a strong sense of community. The neighborhood emphasizes rear-entry garages and front-facing porches, reflecting Abacoa\'s original New Urbanist town design. Homes were built in the early-to-mid 2000s with 3–4 bedroom floor plans, private courtyards or backyard spaces, and traditional Abacoa architectural style.\n\nThe vibe is relaxed and neighborly, with sidewalks, porches, and green spaces encouraging a connected community atmosphere.',
    lifestyle: 'An established neighborhood of single-family homes with private outdoor space. The neighborhood\'s mature trees and rear-entry garage design keep streetscapes clean and pedestrian-friendly.',
    highlights: [
      'Courtyard-style single-family homes — rear garages keep streets walkable and visually clean',
      '3–4 bedroom floor plans with private courtyards and traditional Abacoa architecture',
      'Minutes to Abacoa Town Center and Roger Dean Stadium',
      'Mature trees and HOA-managed common areas',
      'Easy access to I-95 and Jupiter Beach',
    ],
    priceRanges: [
      { type: 'Single-Family Homes', range: '$600K – $1M+', minPrice: 600000, maxPrice: 1000000, propertyTypes: ['house'] },
    ],
    commuteTimes: [
      { destination: 'Abacoa Town Center', time: '5 min' },
      { destination: 'Jupiter Beach', time: '10–15 min' },
      { destination: 'I-95', time: '5 min' },
      { destination: 'DJT Airport', time: '25–30 min' },
    ],
    schoolList: [
      { category: 'Public Schools', schools: [
        { name: 'Beacon Cove Intermediate' },
        { name: 'Dwight D. Eisenhower Middle School' },
        { name: 'William T. Dwyer High School' },
      ]},
    ],
    quickFacts: [
      { label: 'Home style', value: 'Courtyard-style single-family; rear-entry garages' },
      { label: 'Bedrooms', value: '3–4 bedrooms typical' },
      { label: 'Price range', value: '$600K – $1M+' },
      { label: 'Best for', value: 'Detached single-family homes with private yards' },
    ],
    similarNeighborhoods: ['mallory-creek', 'newhaven'],
  },
  {
    slug: 'valencia',
    name: 'Valencia',
    type: 'Neighborhood',
    region: 'Jupiter',
    searchCity: 'Jupiter',
    description: "Abacoa’s custom-home village: about 137 Mediterranean single-family estates, 3–6 bedrooms, many with private pools.",
    overview: 'Valencia is one of Abacoa\'s most centrally located neighborhoods, known for its condos and townhomes, Mediterranean-style architecture, and proximity to Abacoa Town Center. It offers a true "in-the-middle-of-it-all" lifestyle, appealing to residents who value walkability, convenience, and a low-maintenance way of living.\n\nFloor plans offer 1–3 bedrooms with open living areas, balconies or patios on select units, and assigned parking. Valencia is often considered one of the most accessible ways to live in Abacoa, making it attractive to first-time buyers, seasonal residents, and investors. Inventory tends to move quickly due to location and demand.',
    lifestyle: 'Social, convenient, and connected — with less emphasis on private yards and more focus on proximity and ease. Valencia offers low-maintenance, HOA-managed living steps from dining and community events, with easy I-95 access for commuters.',
    highlights: [
      'Steps or minutes to Abacoa Town Center restaurants, shops, and live entertainment',
      '1–3 bedroom layouts — condos and townhomes with balconies and assigned parking',
      'Generally the lower end of the Abacoa price range',
      'Popular with seasonal residents, investors, and first-time buyers',
      'HOA-managed — true lock-and-leave lifestyle',
    ],
    priceRanges: [
      { type: 'Condos & Townhomes', range: '$400K – $600K', minPrice: 400000, maxPrice: 600000, propertyTypes: ['condo', 'townhouse'] },
    ],
    commuteTimes: [
      { destination: 'Abacoa Town Center', time: 'Walking distance' },
      { destination: 'Jupiter Beach', time: '10–15 min' },
      { destination: 'I-95', time: '5 min' },
      { destination: 'DJT Airport', time: '25–30 min' },
    ],
    schoolList: [
      { category: 'Public Schools', schools: [
        { name: 'Beacon Cove Intermediate' },
        { name: 'Dwight D. Eisenhower Middle School' },
        { name: 'William T. Dwyer High School' },
      ]},
    ],
    quickFacts: [
      { label: 'Home style', value: 'Mediterranean-style condos and townhomes' },
      { label: 'Bedrooms', value: '1–3 bedrooms; balconies on select units' },
      { label: 'Price range', value: '$400K – $600K' },
      { label: 'Best for', value: 'Entry-level pricing, walkable location, rental-friendly HOA rules, lock-and-leave ownership' },
    ],
    similarNeighborhoods: ['martinique', 'canterbury-place', 'dakota', 'antigua'],
  },
  {
    slug: 'martinique',
    name: 'Martinique',
    type: 'Neighborhood',
    region: 'Jupiter',
    searchCity: 'Jupiter',
    description: "A Caribbean-style Abacoa village of townhomes and single-family homes, with a clubhouse, pool and fitness center.",
    overview: 'Martinique at Abacoa offers low-maintenance condominium living in one of Abacoa\'s most walkable and convenient locations. Most units were constructed in the early-to-mid 2000s as part of the original Abacoa development. Typical layouts include 1–2 bedroom configurations with open living areas and functional, easy-to-maintain designs. Many units feature private balconies, in-unit laundry, and assigned parking.\n\nCommunity amenities include a swimming pool, clubhouse, well-maintained common areas, and sidewalk-lined streets. Martinique is especially popular with buyers who prefer simplicity — a social, convenient lifestyle without the upkeep.',
    lifestyle: 'A true lock-and-leave lifestyle. Martinique draws seasonal residents, downsizers, professionals, and buyers who want walkable access to shopping, dining, and community events without the maintenance of a single-family home.',
    highlights: [
      '1–2 bedroom condos with private balconies, in-unit laundry, and assigned parking',
      'Community pool and clubhouse — resort-style amenities without the price tag',
      'Walkable access to Abacoa Town Center, Roger Dean Stadium, and community events',
      'HOA manages exterior, common areas, and landscaping',
      'Generally the lower end of the Abacoa price range',
    ],
    priceRanges: [
      { type: 'Condominiums', range: '$400K – $580K', minPrice: 400000, maxPrice: 580000, propertyTypes: ['condo'] },
    ],
    commuteTimes: [
      { destination: 'Abacoa Town Center', time: 'Walking distance' },
      { destination: 'Jupiter Beach', time: '10–15 min' },
      { destination: 'I-95', time: '5 min' },
      { destination: 'DJT Airport', time: '25–30 min' },
    ],
    schoolList: [
      { category: 'Public Schools', schools: [
        { name: 'Beacon Cove Intermediate' },
        { name: 'Dwight D. Eisenhower Middle School' },
        { name: 'William T. Dwyer High School' },
      ]},
    ],
    quickFacts: [
      { label: 'Home style', value: 'Condominiums; 1–2 bedroom layouts' },
      { label: 'Amenities', value: 'Pool, clubhouse, in-unit laundry, assigned parking' },
      { label: 'Price range', value: '$400K – $580K' },
      { label: 'Best for', value: 'Low-maintenance condos and townhomes, HOA-managed exteriors, lock-and-leave ownership' },
    ],
    similarNeighborhoods: ['valencia', 'canterbury-place', 'charleston-court', 'dakota'],
  },
  {
    slug: 'canterbury-place',
    name: 'Canterbury Place',
    type: 'Neighborhood',
    region: 'Jupiter',
    searchCity: 'Jupiter',
    description: "A lake-view village of 144 single-family homes and 173 townhomes in a Tuscan and French country style, with a pool and clubhouse.",
    overview: 'Canterbury Place is a well-established neighborhood within Abacoa offering a mix of condominiums and townhomes with an easy, lock-and-leave lifestyle. Known for its affordability, central location near Abacoa Golf Club, and community amenities, Canterbury Place appeals to buyers who want Abacoa living without the price point of larger single-family home neighborhoods.\n\nTypical 2–3 bedroom layouts offer open living spaces, balconies or patios on select units, and assigned parking. Canterbury Place typically represents one of the more accessible entry points into Abacoa — popular with first-time buyers, downsizers, and seasonal owners. Well-priced units tend to move quickly.',
    lifestyle: 'Calm and residential with a strong emphasis on convenience and ease. Canterbury Place is a practical, no-nonsense choice for full-time residents, seasonal owners, and value-focused buyers who still want the Abacoa address and school zoning.',
    highlights: [
      'Affordable condos and townhomes near Abacoa Golf Club',
      '2–3 bedroom layouts with community pool and HOA-managed upkeep',
      'Generally the lower end of the Abacoa price range',
      'Popular with first-time buyers, downsizers, and seasonal owners',
      'Close to Town Center, Roger Dean Stadium, and Abacoa Community Park',
    ],
    priceRanges: [
      { type: 'Condos & Townhomes', range: '$400K – $580K', minPrice: 400000, maxPrice: 580000, propertyTypes: ['condo', 'townhouse'] },
    ],
    commuteTimes: [
      { destination: 'Abacoa Town Center', time: '5 min' },
      { destination: 'Jupiter Beach', time: '10–15 min' },
      { destination: 'I-95', time: '5 min' },
      { destination: 'DJT Airport', time: '25–30 min' },
    ],
    schoolList: [
      { category: 'Public Schools', schools: [
        { name: 'Beacon Cove Intermediate' },
        { name: 'Dwight D. Eisenhower Middle School' },
        { name: 'William T. Dwyer High School' },
      ]},
    ],
    quickFacts: [
      { label: 'Home style', value: 'Condos and townhomes; 2–3 bedrooms' },
      { label: 'Amenities', value: 'Community pool, HOA exterior maintenance' },
      { label: 'Price range', value: '$380K – $580K' },
      { label: 'Best for', value: 'Lower-priced condos and townhomes, low-maintenance exteriors, lock-and-leave ownership' },
    ],
    similarNeighborhoods: ['martinique', 'charleston-court', 'valencia', 'dakota'],
  },
  {
    slug: 'osceola-woods',
    name: 'Osceola Woods',
    type: 'Neighborhood',
    region: 'Jupiter',
    searchCity: 'Jupiter',
    description: "About 146 three-story townhomes near Downtown Abacoa, with a community pool and a nature preserve behind them.",
    overview: 'Osceola Woods is a quiet residential neighborhood within Abacoa consisting of well-designed three-story townhomes, offering a more private and low-maintenance lifestyle compared to some of Abacoa\'s busier sections. With a smaller footprint and fewer residences, the community feels peaceful while still being centrally located in Jupiter.\n\nThree-story layouts feature attached garages, multiple living areas across levels, open living spaces on main floors, and private balconies or patios on select units. Floor plans generally offer generous square footage for townhome living, making them popular with full-time residents and seasonal buyers alike. One standout feature is its beautiful community pool. Inventory is limited due to the neighborhood\'s smaller size.',
    lifestyle: 'Tucked-away with less through-traffic and a quieter day-to-day atmosphere. Osceola Woods offers lower-maintenance homes with HOA-managed grounds and one of the higher full-time occupancy rates within Abacoa.',
    highlights: [
      'Three-story townhomes with attached garages — generous square footage for townhome living',
      'Beautiful community pool adds a resort-style element',
      'Quieter, park-adjacent setting with less through-traffic than other Abacoa sections',
      'Limited inventory — smaller neighborhood means tighter supply',
      'Easy access to Donald Ross Road, Military Trail, and Abacoa Town Center',
    ],
    priceRanges: [
      { type: 'Townhomes (3-story)', range: '$480K – $700K', minPrice: 480000, maxPrice: 700000, propertyTypes: ['townhouse'] },
    ],
    commuteTimes: [
      { destination: 'Abacoa Town Center', time: '5 min' },
      { destination: 'Jupiter Beach', time: '10–15 min' },
      { destination: 'I-95', time: '5 min' },
      { destination: 'DJT Airport', time: '25–30 min' },
    ],
    schoolList: [
      { category: 'Public Schools', schools: [
        { name: 'Beacon Cove Intermediate' },
        { name: 'Dwight D. Eisenhower Middle School' },
        { name: 'William T. Dwyer High School' },
      ]},
    ],
    quickFacts: [
      { label: 'Home style', value: 'Three-story townhomes with attached garages' },
      { label: 'Amenities', value: 'Community pool, green spaces, HOA upkeep' },
      { label: 'Price range', value: '$480K – $700K' },
      { label: 'Best for', value: 'Low-maintenance exteriors, HOA-managed grounds, single-level and compact floor plans' },
    ],
    similarNeighborhoods: ['tuscany', 'antigua', 'dakota'],
  },
  {
    slug: 'dakota',
    name: 'Dakota',
    type: 'Neighborhood',
    region: 'Jupiter',
    searchCity: 'Jupiter',
    // Do NOT "correct" this to Delray Beach. There are two Dakotas: the Abacoa one
    // here is a street guide (Dakota Drive) plus the Dakota at Abacoa rental
    // community; the other is newer single-family in Delray. Ylopo only carries the
    // Delray one, and this route deliberately shows no listings feed.
    description: "Dakota Drive runs through several Abacoa villages. Some of its townhomes are listed under Canterbury Place.",
    overview: 'Dakota Drive is a street that runs through several Abacoa villages, so a Dakota Drive address belongs to whichever village the MLS files it under, such as Canterbury Place or Somerset at Abacoa. Dakota at Abacoa is a separate rental community on South Bismark Lane.\n\nThis page is a street guide, not a for-sale neighborhood. It explains how to tell which village a Dakota Drive address is in and links to the villages themselves.',
    lifestyle: 'Life on Dakota Drive depends on the village: its association, amenities and rules differ from address to address.',
    highlights: [
      'Passes through several Abacoa villages',
      'Some townhomes in the 500s block are filed under Canterbury Place',
      'Dakota at Abacoa is a separate rental community',
    ],
    quickFacts: [
      { label: 'What it is', value: 'A street through several Abacoa villages' },
      { label: 'Dakota at Abacoa', value: 'A rental community on South Bismark Lane' },
      { label: 'Best for', value: 'Working out which village an address belongs to' },
    ],
    similarNeighborhoods: ['canterbury-place', 'charleston-court', 'tuscany', 'martinique'],
  },
  {
    slug: 'tuscany',
    name: 'Tuscany',
    type: 'Neighborhood',
    region: 'Jupiter',
    searchCity: 'Jupiter',
    description: "A Mediterranean-style DiVosta village of 446 single-family homes and townhomes, with a clubhouse, pool and playground.",
    overview: 'Tuscany is a Mediterranean-inspired neighborhood within Abacoa featuring a mix of townhomes and single-family homes built in the mid-2000s. The development emphasizes low-maintenance living in one of Abacoa\'s most peaceful neighborhoods. Floor plans offer 2–4 bedrooms with open living areas, natural light, front porches, shaded sidewalks, private garages, and low HOA fees with exterior maintenance included.\n\nCommunity amenities include a swimming pool, clubhouse, green spaces, and sidewalks. The neighborhood design is pet-friendly. Tuscany offers entry-level and mid-range pricing, 2–4 bedroom layouts, and low-maintenance HOA-managed living.',
    lifestyle: 'Peaceful and community-oriented — Tuscany attracts buyers who want Abacoa character without the higher price point of the larger single-family sections. The Mediterranean aesthetic and front porch culture keep the neighborhood social and connected.',
    highlights: [
      'Mix of townhomes and single-family homes — flexibility for different buyer needs',
      '2–4 bedroom layouts; front porches, shaded sidewalks, private garages',
      'Community pool and clubhouse; low HOA fees with exterior maintenance included',
      'Pet-friendly neighborhood design',
      'Close to Abacoa Town Center, FAU Jupiter campus, and Roger Dean Stadium',
    ],
    priceRanges: [
      { type: 'Townhomes & Single Family', range: '$450K – $750K', minPrice: 450000, maxPrice: 750000, propertyTypes: ['townhouse', 'house'] },
    ],
    commuteTimes: [
      { destination: 'Abacoa Town Center', time: '5 min' },
      { destination: 'Jupiter Beach', time: '10–15 min' },
      { destination: 'I-95', time: '5 min' },
      { destination: 'DJT Airport', time: '25–30 min' },
    ],
    schoolList: [
      { category: 'Public Schools', schools: [
        { name: 'Beacon Cove Intermediate' },
        { name: 'Dwight D. Eisenhower Middle School' },
        { name: 'William T. Dwyer High School' },
      ]},
    ],
    quickFacts: [
      { label: 'Home style', value: 'Mediterranean-inspired townhomes and single-family homes' },
      { label: 'Bedrooms', value: '2–4 bedrooms; low HOA fees' },
      { label: 'Price range', value: '$450K – $750K' },
      { label: 'Best for', value: 'Entry-level and mid-range pricing, 2–4 bedroom layouts, low-maintenance living, lock-and-leave ownership' },
    ],
    similarNeighborhoods: ['antigua', 'osceola-woods', 'dakota'],
  },
  {
    slug: 'charleston-court',
    name: 'Charleston Court',
    type: 'Neighborhood',
    region: 'Jupiter',
    searchCity: 'Jupiter',
    description: "Victorian-style three-bedroom townhomes overlooking Abacoa Golf Club, a short walk to Downtown Abacoa and Roger Dean Stadium.",
    overview: 'Charleston Court is a small, quiet townhome community within Abacoa, offering a tucked-away residential feel while still being centrally located. The neighborhood is often overlooked due to its size, which makes it especially appealing to buyers seeking Abacoa living without higher density, constant turnover, or inflated price points.\n\nTypical homes are two- and three-bedroom townhomes built in the early 2000s with attached garages, open living areas with flexible layouts, and practical designs suited for full-time residents or seasonal owners. Charleston Court is a low-maintenance, lock-and-leave neighborhood where function, location, and livability take priority.',
    lifestyle: 'Quiet and residential — Charleston Court draws townhome seekers who prefer a smaller, lower-traffic setting, full-time residents wanting a calmer corner of Abacoa, seasonal owners looking for easy upkeep, and buyers priced out of larger single-family sections.',
    highlights: [
      'Small enclave — less through-traffic, quieter day-to-day atmosphere',
      'Close proximity to Abacoa Golf Club',
      '2–3 bedroom townhomes with attached garages; lock-and-leave friendly',
      'Often overlooked — less competition for well-priced units',
      'Quick access to Downtown Abacoa, Roger Dean Stadium, and Jupiter beaches',
    ],
    priceRanges: [
      { type: 'Townhomes', range: '$400K – $580K', minPrice: 400000, maxPrice: 580000, propertyTypes: ['townhouse'] },
    ],
    commuteTimes: [
      { destination: 'Abacoa Golf Club', time: 'Walking distance' },
      { destination: 'Abacoa Town Center', time: '5 min' },
      { destination: 'Jupiter Beach', time: '10–15 min' },
      { destination: 'I-95', time: '5 min' },
      { destination: 'DJT Airport', time: '25–30 min' },
    ],
    schoolList: [
      { category: 'Public Schools', schools: [
        { name: 'Beacon Cove Intermediate' },
        { name: 'Dwight D. Eisenhower Middle School' },
        { name: 'William T. Dwyer High School' },
      ]},
    ],
    quickFacts: [
      { label: 'Home style', value: 'Townhomes; 2–3 bedrooms with attached garages' },
      { label: 'Setting', value: 'Small, quiet enclave — lower traffic than larger sections' },
      { label: 'Price range', value: '$400K – $580K' },
      { label: 'Best for', value: 'Golf-adjacent siting, interior low-traffic streets, low-maintenance and lock-and-leave ownership' },
    ],
    similarNeighborhoods: ['martinique', 'canterbury-place', 'dakota', 'valencia'],
  },
]

export const communities = [...cities, ...neighborhoods]

export function getCommunityBySlug(slug: string) {
  return communities.find((c) => c.slug === slug)
}

export function getCommunityPaths() {
  return communities.map((c) => ({ slug: c.slug }))
}

export function getLinkedNeighborhoods(city: CommunityItem): CommunityItem[] {
  if (!city.linkedNeighborhoods?.length) return []
  return city.linkedNeighborhoods
    .map((slug) => neighborhoods.find((n) => n.slug === slug))
    .filter(Boolean) as CommunityItem[]
}

export function getParentCity(neighborhoodSlug: string): CommunityItem | undefined {
  return cities.find((city) => city.linkedNeighborhoods?.includes(neighborhoodSlug))
}
