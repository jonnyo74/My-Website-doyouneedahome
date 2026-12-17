import type { HoodPage } from './types.ts'
import { sharedAmenityItems } from '../avenirAmenities.ts'

// Orchid Isles at Avenir (Pod 18). Pre-launch. The builder split is NOT confirmed:
// this page states what each source says and what still needs a direct answer.

export const ORCHID_ISLES: HoodPage = {
  key: 'orchid-isles',
  slug: 'orchid-isles-avenir',
  name: 'Orchid Isles',
  fullName: 'Orchid Isles at Avenir',
  metaTitle: 'Orchid Isles at Avenir: Planned Homes | DO Homes Group',
  metaDescription:
    'Orchid Isles at Avenir in Palm Beach Gardens: a planned estate neighborhood. Lots, announced pricing, yearly costs and what to ask before you register.',
  lede:
    'A planned estate neighborhood of about 104 homesites in Avenir, still in its early stages. Two builders have announced homes here, and several key details are still to come.',
  quickFacts: [
    { label: 'Lots', value: 'About 104 homesites. The City’s 2023 site plan approved 101 homes', confidence: 'Verified' },
    { label: 'Builders announced', value: 'GL Homes (42 homes) and DiVosta, each with its own announcement', confidence: 'Verified' },
    { label: 'How lots split', value: 'GL Homes announced 42 homes and DiVosta 62 homesites. Ask which builder has which homesite', confidence: 'Open' },
    { label: 'Lot width', value: '80 feet, per both builders’ announcements', confidence: 'Reported' },
    { label: 'GL Homes', value: '4,400 to over 7,000 A/C sq ft, with homes announced from $2.5 million. An interest list is open', confidence: 'Verified' },
    { label: 'DiVosta', value: 'Homes of 3,200 sq ft and up, with starting prices published from $1,874,990', confidence: 'Reported' },
    { label: 'Gated', value: '{{bldg:orchid-isles}}', confidence: 'Open' },
    { label: 'District (CDD) charge', value: 'Billed by the District on the property tax bill ({{fy}} budget). Ask for the amount on the specific lot', confidence: 'Verified' },
    { label: 'HOA', value: 'Not yet published. Ask each builder', confidence: 'Open' },
    { label: 'Sales status', value: 'Planned and early stage. Builder sales status changes, so ask us for the current position', confidence: 'Open' },
    { label: 'Resale', value: 'None yet. Resale appears only after homes are built and sold. The recently sold list on this page updates itself', confidence: 'Verified' },
  ],
  about: [
    'Orchid Isles is the Avenir neighborhood with the most still to be settled, which is why it has its own page. Buyers are being invited to join interest lists and look at pricing, and several of the questions that decide a purchase have not been answered publicly yet.',
    'What is settled: the City has approved a site plan for this neighborhood, with about 104 homesites. Two builders have announced homes here. GL Homes announced a collection of 42 estate residences with an open interest list, and DiVosta has its own Orchid Isles page describing 62 homesites. Together that adds up to 104, so it looks like two builders sharing one neighborhood. Ask which builder has a homesite before you count on it.',
    'The two announcements describe different homes. GL Homes talks about 4,400 to more than 7,000 square feet starting at $2.5 million. DiVosta talks about 3,200 square feet and up, with published starting prices from $1,874,990 and in the low $2 millions. Both describe 80-foot lots. That is a large spread inside one neighborhood, so ask which section a given homesite is in before you compare anything.',
    'Several things are not yet available: an HOA figure, a confirmed gate arrangement, a lot map by builder, and builder rules for buyers’ agents. Ask each builder about these before you put down a deposit. It helps to have your own agent with you from the first visit, and we are glad to do that for you.',
  ],
  versus: [
    {
      heading: 'Orchid Isles or Coral Isles',
      body: 'Coral Isles is largely built, with resale sales on record. Orchid Isles is still planned, so there are no finished homes or sales yet. If you want to walk through finished homes and see what they sold for at this price level, look at Coral Isles.',
    },
    {
      heading: 'Orchid Isles or Apex',
      body: 'Apex has GL Homes plans with posted prices, built homes and resale. Orchid Isles is a GL Homes announcement with an interest list. If you like the builder, Apex is where to see their work in person.',
    },
    {
      heading: 'Orchid Isles or Panther National',
      body: 'Both are estate-level. Panther comes with a golf club you must join. No club membership has been announced as part of an Orchid Isles purchase.',
    },
  ],
  homes: {
    intro:
      'Nothing on this list is a final price or a final plan. It is what each builder has announced so far, and neither has released a full plan list with prices yet.',
    collections: [
      { name: 'GL Homes collection', detail: 'Described as 42 contemporary estate residences on 80 ft homesites, about 4,400 to over 7,000 A/C sq ft, from $2.5 million. Plan names not yet published. 12-ft ceilings, butler pantries and custom closets are mentioned.', status: 'Ask the builder', confidence: 'Verified', url: 'https://avenirpbg.com/builders/gl-homes-orchid-isles/' },
      { name: 'DiVosta collection', detail: 'Described as 62 estate homesites on 80 ft lots, four plans, 3 to 5 bedrooms, 3-car garages, from 3,200 sq ft. Only Barbados is named so far (3,786 sq ft, 4 bed, 4.5 bath, per a listing site)', status: 'Ask the builder', confidence: 'Reported', url: 'https://www.divosta.com/orchidisles' },
    ],
    styles: 'Not yet published for either collection. Ask for elevations by homesite.',
    lots: 'Both builders say 80-foot lots. DiVosta says most lots have preserve or lake views. Which lots carry a premium has not been published.',
    features: 'GL Homes mentions 12-foot ceilings, custom closets and butler pantries. Ask DiVosta for its feature list.',
    officialLinks: [
      { label: 'DiVosta: Orchid Isles', url: 'https://www.divosta.com/orchidisles' },
      { label: 'Avenir: GL Homes at Orchid Isles', url: 'https://avenirpbg.com/builders/gl-homes-orchid-isles/' },
      { label: 'GL Homes release, Nov 2, 2026', url: 'https://www.prweb.com/releases/gl-homes-introduces-orchid-isles-its-newest-luxury-community-at-avenir-in-palm-beach-gardens-302924583.html' },
    ],
  },
  amenities: {
    intro:
      'No amenity has been announced that belongs to Orchid Isles alone. GL Homes says buyers will have access to the Great Egret Clubhouse, and DiVosta says residents use Avenir’s community-wide clubhouse. The Great Egret Clubhouse is open. Ask the builders about terms and fees.',
    items: [
      { name: 'Gated entry', text: 'DiVosta calls it an exclusive gated enclave. GL Homes does not say, and it is not yet clear whether one gate serves both sections.', scope: 'Neighborhood only', status: 'Confirm' },
      ...sharedAmenityItems('orchid-isles'),
      { name: 'Avenir community amenities', text: 'DiVosta says residents use Avenir’s community-wide clubhouse. The yearly District charge here does not appear to include clubhouse operations, so confirm what access you would have and what it costs.', scope: 'Avenir community-wide', status: 'Confirm' },
      { name: 'Golf', text: 'Panther National and Sand Hill Crane are inside Avenir. Panther needs its own membership.', scope: 'Optional or paid' },
    ],
  },
  costs: {
    intro:
      'The yearly District charge is the one firm cost today. The HOA has not been announced, and property tax and insurance will depend on the home you buy and its price.',
    rows: [
      { label: 'HOA dues', amount: 'Set in the association budget', period: 'per month', note: 'Ask for the current budget, what the dues cover and whether a special assessment is pending.', confidence: 'Open' },
      { label: 'Community Development District (CDD)', amount: 'See the tax bill', period: 'per year', note: 'On the November tax bill ({{fy}} budget). Includes debt that pays down over time.', confidence: 'Verified' },
      { label: 'Property tax', amount: 'About 1.79% of assessed value', period: 'per year', note: 'Millage 17.8608 for 2025 on the value after purchase, before exemptions. District charges are separate.', confidence: 'Verified' },
      { label: 'Homeowners insurance', amount: 'Varies', period: 'varies', note: 'Cannot be quoted until a home exists. Ask what the builder’s plans assume.', confidence: 'Open' },
      { label: 'Builder premiums and upgrades', amount: 'Not yet published', period: 'one time', note: 'Ask for a written total that includes lot, options and design selections.', confidence: 'Open' },
    ],
    extra: [
      { heading: 'A caution on the CDD number', body: 'The District charge can change from year to year. The {{fy}} figure is the amount before any early-payment discount.' },
    ],
  },
  newConstruction: {
    intro:
      'Orchid Isles is early enough that you can ask your questions before you commit to anything. Take advantage of that.',
    points: [
      { heading: 'Contact us before the first visit', body: 'GL Homes asks buyers and their agent to register together on the first visit. Ask DiVosta about its rules too. It is easiest to settle registration before you walk in.' },
      { heading: 'Do not rely on a price list', body: 'Prices on this page are builder announcements and published starting figures. An interest list is not a contract, and a starting price does not include the homesite.' },
      { heading: 'Ask which section you are buying in', body: 'The two builders describe different homes and prices. Whichever builder has your homesite decides the plans, price and schedule.' },
      { heading: 'Ask for the gate and the HOA in writing', body: 'Neither has been announced. If the two sections have separate associations, the costs and rules can differ.' },
      { heading: 'Timeline', body: 'Ask when sales start. GL Homes has an interest list open and DiVosta has announced homes. Ask for the actual sequence of lot release, contract and construction.' },
    ],
  },
  seller: {
    intro:
      'There are no homes to sell here yet. If you own in a neighboring Avenir neighborhood and are thinking about Orchid Isles, this is how it affects your sale.',
    points: [
      { heading: 'New estate supply at the top of the market', body: 'Lots at this tier, when they open, compete for the same buyers as Coral Isles and Apex’s largest plans. Timing a listing around that matters.' },
      { heading: 'Buyer questions', body: 'Expect buyers to ask you how your home compares with what Orchid Isles builders will offer. We prepare that comparison before you list.' },
      { heading: 'Valuation', body: 'We update comparable sales as soon as the first closings exist. Until then, we compare against Coral Isles and Apex’s large plans.' },
    ],
  },
  listings: {
    scope: null,
    bands: [],
    note:
      'No Orchid Isles homes are listed for sale yet. Ask us to watch for new homes, or browse the full Avenir search.',
  },
  similar: [
    { key: 'coral-isles', why: 'The nearest established estate neighborhood, with sales to study.' },
    { key: 'apex', why: 'GL Homes’ neighborhood in Avenir, with built homes to tour.' },
    { key: 'panther-national', why: 'The golf-membership estate community.' },
    { key: 'solana-bay', why: 'Gated and water-oriented, at a lower price.' },
  ],
  crossLinks: [
    { href: '/communities/palm-beach-gardens', label: 'Palm Beach Gardens', text: 'The city around Avenir.' },
    { href: '/communities/old-palm', label: 'Old Palm', text: 'A gated golf community at a comparable price level.' },
    { href: '/communities/pga-national', label: 'PGA National', text: 'Established golf communities for comparison.' },
  ],
  faqs: [
    { q: 'Who is building Orchid Isles?', a: 'Two builders have announced homes: GL Homes, with 42 homes, and DiVosta, which has its own Orchid Isles page. The homesites likely divide between them, so ask which builder has the one you like.' },
    { q: 'Is Orchid Isles for sale?', a: 'Not as completed homes. It is a planned neighborhood, GL Homes has an interest list open and DiVosta has a community page. Builder sales status changes, so ask us for the current position.' },
    { q: 'How much will homes cost?', a: 'GL Homes says homes start at $2.5 million. DiVosta has published starting prices from $1,874,990 and in the low $2 millions. These are starting prices that depend on the homesite.' },
    { q: 'How many homes are there?', a: 'About 104. The City’s 2023 site plan approved 101 homes, so ask for the current count.' },
    { q: 'Is it gated?', a: 'DiVosta calls it a gated enclave. GL Homes does not say. Ask whether there is one gate for the whole pod.' },
    { q: 'What is the HOA?', a: 'It has not been announced. Ask each builder.' },
    { q: 'What is the CDD?', a: 'It is the yearly District charge on your property tax bill, and it includes debt that pays down over time. For the amount on a specific home, ask us or check the tax bill.' },
    { q: 'Why are some details missing?', a: 'The builders have not announced them yet. We would rather tell you what to ask than guess.' },
  ],
  sources: [
    { label: 'GL Homes release, Nov 2, 2026', url: 'https://www.prweb.com/releases/gl-homes-introduces-orchid-isles-its-newest-luxury-community-at-avenir-in-palm-beach-gardens-302924583.html', used: '42 homes, 80 ft lots, 4,400 to over 7,000 sq ft, from $2.5 million, VIP list' },
    { label: 'Avenir: GL Homes at Orchid Isles', url: 'https://avenirpbg.com/builders/gl-homes-orchid-isles/', used: '“Coming soon,” size range, general broker disclaimer' },
    { label: 'DiVosta: Orchid Isles', url: 'https://www.divosta.com/orchidisles', used: 'DiVosta’s Orchid Isles community page' },
    { label: 'DiVosta release, April 2026 (reprint)', url: 'https://gotowncrier.com/2026/04/divosta-homes-announces-new-orchid-isles-at-avenir-residential-community/', used: '62 homesites, 80 ft lots, plan sizes. Reprint of a builder release' },
    { label: 'Avenir CDD {{fy}} budget', url: '{{cddurl}}', used: 'Orchid Isles homesite count and District charge' },
    { label: 'City of Palm Beach Gardens: Projects', url: 'https://www.pbgfl.gov/650/Projects-Under-Construction', used: 'Pod 18 site plan, 101 homes, Resolution 49, 2023; Kenco amendment, Resolution 10, 2025' },
  ],
  notVerified: [
    'Which lots belong to which builder, and whether the two sections share a gate and an association.',
    'The HOA amount, what it covers, and any master HOA or club cost.',
    'Plan names and prices for GL Homes. DiVosta’s full plan list.',
    'Sales-start dates and the process for registering with each builder, including broker terms.',
    'Whether the home count is 101, 102 or 104 at plat.',
    'A press report that a third builder bought lots in Orchid Isles is not consistent with the lot count, so we do not publish it.',
    'Why the District budget shows no clubhouse operations line for this parcel while builders mention clubhouse access.',
  ],
  reviewed: 'December 10, 2026',
  reviewedIso: '2026-12-10',
}
