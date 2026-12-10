import type { HoodPage } from './types.ts'
import { sharedAmenityItems } from '../avenirAmenities.ts'

// Orchid Isles at Avenir (Pod 18). Pre-launch. The builder split is NOT confirmed:
// this page states what each source says and what still needs a direct answer.

export const ORCHID_ISLES: HoodPage = {
  key: 'orchid-isles',
  slug: 'orchid-isles-avenir',
  name: 'Orchid Isles',
  fullName: 'Orchid Isles at Avenir',
  metaTitle: 'Orchid Isles at Avenir: What Is Confirmed | DO Homes Group',
  metaDescription:
    'Orchid Isles at Avenir in Palm Beach Gardens: what is confirmed about its two announced builders, lots, prices and costs, and what to ask before you register.',
  lede:
    'A new gated estate neighborhood of about 104 homesites that has not opened for sale. Two builders have announced homes here, and several important facts are still unconfirmed.',
  quickFacts: [
    { label: 'Location and plat', value: 'Pod 18, plat book 136, pages 184 to 191. Same parcel as District parcel A-18', confidence: 'Verified' },
    { label: 'Lots', value: '104 units in the District budget. The City’s 2023 site plan approved 101 homes', confidence: 'Verified' },
    { label: 'Builders announced', value: 'GL Homes (42 homes, builder release, Nov 2, 2026) and DiVosta (its own page)', confidence: 'Verified' },
    { label: 'How lots split', value: '42 plus 62 equals 104, which suggests two sections. No builder or City document says which lots are whose', confidence: 'Open' },
    { label: 'Lot width', value: '80 feet, per both builders’ announcements', confidence: 'Reported' },
    { label: 'GL Homes', value: '4,400 to over 7,000 A/C sq ft, homes from $2.5 million, VIP list open and “coming soon” on GL Homes’ page, December 10, 2026', confidence: 'Verified' },
    { label: 'DiVosta', value: 'Starting at $1,874,990 on one listing site. Homes of 3,200 sq ft and up, in an April 2026 release', confidence: 'Reported' },
    { label: 'Gated', value: '{{bldg:orchid-isles}}', confidence: 'Open' },
    { label: 'Yearly CDD', value: '{{cdd:orchid-isles:0}} gross, {{fy}} (parcel A-18)', confidence: 'Verified' },
    { label: 'HOA', value: 'Not published by either builder', confidence: 'Open' },
    { label: 'Sales status', value: 'As of December 10, 2026, not selling homes yet. VIP lists and previews only', confidence: 'Open' },
    { label: 'Resale', value: 'As of December 10, 2026, none: no MLS listing or sale found. The recently sold list on this page updates itself', confidence: 'Verified' },
  ],
  about: [
    'Orchid Isles is the Avenir neighborhood where the facts are least settled, and that is why we have a page for it. Buyers are being invited to join lists and look at prices, and the questions that decide the purchase have not been answered publicly yet.',
    'What is certain: it is Pod 18 in the Avenir plan, platted as one neighborhood, with a single District parcel and about 104 homesites. What the sources show about who builds here is more interesting. GL Homes announced on November 2, 2026 a collection of 42 estate residences with an open VIP list. DiVosta has its own Orchid Isles page and, in April 2026, described 62 homesites. Forty-two and sixty-two make 104, so the likely picture is two builders sharing one neighborhood. We say likely because no document we could read assigns lots to either one.',
    'The two announcements describe different homes. GL Homes talks about 4,400 to more than 7,000 square feet starting at $2.5 million. DiVosta talks about 3,200 square feet and up, with starting prices reported in the low $2 millions in April and at $1,874,990 on a listing site on December 10. Both describe 80-foot lots. That is a large spread inside one neighborhood, so ask which section a given homesite is in before you compare anything.',
    'We will not tell you what we cannot show. There is no HOA figure, no confirmed gate arrangement, no plat-by-builder lot map, and no builder registration terms. The list near the bottom of this page is what we would ask each builder before you commit time or a deposit. Registering with your own agent first matters here more than anywhere, because the usual rules have not been published.',
  ],
  versus: [
    {
      heading: 'Orchid Isles or Coral Isles',
      body: 'Coral Isles is built, with a builder closing out the final lots and resale sales on record. Orchid Isles has no sales yet. If you want to see actual completed homes and what they sold for at this price level, Coral Isles is where that evidence is.',
    },
    {
      heading: 'Orchid Isles or Apex',
      body: 'Apex has GL Homes plans with posted prices, built homes and resale. Orchid Isles is a GL Homes announcement with a VIP list. If you like the builder and want to see their work, Apex is where to see their work.',
    },
    {
      heading: 'Orchid Isles or Panther National',
      body: 'Both are estate-level. Panther comes with a golf club you must join. Orchid Isles has no club attached to the purchase that we could confirm.',
    },
  ],
  homes: {
    intro:
      'Nothing on this list is a final price or a final plan. It is what each builder has said publicly. Neither has published a full plan list with prices that we could read.',
    collections: [
      { name: 'GL Homes collection', detail: 'Described as 42 contemporary estate residences on 80 ft homesites, about 4,400 to over 7,000 A/C sq ft, from $2.5 million. Plan names not published. 12-ft ceilings, butler pantries and custom closets are mentioned.', status: 'Unconfirmed', confidence: 'Verified', url: 'https://avenirpbg.com/builders/gl-homes-orchid-isles/' },
      { name: 'DiVosta collection', detail: 'Described as 62 estate homesites on 80 ft lots, four plans, 3 to 5 bedrooms, 3-car garages, from 3,200 sq ft. Only Barbados is named (3,786 sq ft, 4 bed, 4.5 bath on a listing site)', status: 'Unconfirmed', confidence: 'Reported', url: 'https://www.divosta.com/orchidisles' },
    ],
    styles: 'Not published for either collection. Ask for elevations by homesite.',
    lots: 'Both builders say 80-foot lots. The DiVosta release says most lots have preserve or lake views. Which lots are premium is not published.',
    features: 'GL Homes mentions 12-foot ceilings, custom closets and butler pantries. DiVosta’s feature list is not in anything we could read.',
    officialLinks: [
      { label: 'DiVosta: Orchid Isles', url: 'https://www.divosta.com/orchidisles' },
      { label: 'Avenir: GL Homes at Orchid Isles', url: 'https://avenirpbg.com/builders/gl-homes-orchid-isles/' },
      { label: 'GL Homes release, Nov 2, 2026', url: 'https://www.prweb.com/releases/gl-homes-introduces-orchid-isles-its-newest-luxury-community-at-avenir-in-palm-beach-gardens-302924583.html' },
    ],
  },
  amenities: {
    intro:
      'We could not find an amenity that belongs to Orchid Isles. The GL Homes release says buyers will have access to the Great Egret Clubhouse, and DiVosta says residents use Avenir’s community-wide clubhouse. The Great Egret Clubhouse is open; terms and fees were not published.',
    items: [
      { name: 'Gated entry', text: 'DiVosta calls it an exclusive gated enclave. GL Homes does not say, and whether one gate serves both sections is unknown.', scope: 'Neighborhood only', status: 'Confirm' },
      ...sharedAmenityItems('orchid-isles'),
      { name: 'Avenir community amenities', text: 'DiVosta says residents use Avenir’s community-wide clubhouse. The District budget for this parcel does not show a clubhouse operations line, which is not consistent with that and needs explanation.', scope: 'Avenir community-wide', status: 'Confirm' },
      { name: 'Golf', text: 'Panther National and Sand Hill Crane are inside Avenir. Panther needs its own membership.', scope: 'Optional or paid' },
    ],
  },
  costs: {
    intro:
      'One figure is known: the yearly district charge. The HOA is not published. Property tax and insurance will depend on the home you buy and its price.',
    rows: [
      { label: 'HOA dues', amount: 'Not published', period: 'per month', note: 'Ask each builder whether there is one association or two and what it covers.', confidence: 'Open' },
      { label: 'Community Development District (CDD), gross', amount: '{{cdd:orchid-isles:0}}', period: 'per year', note: '{{fy}}, parcel A-18. The budget spells the name “Orcihid Isles.” No clubhouse operations line is printed for this parcel. On the November tax bill.', confidence: 'Verified' },
      { label: 'Property tax', amount: 'About 1.79% of assessed value', period: 'per year', note: 'Millage 17.8608 for 2025 on the value after purchase, before exemptions. District charges are separate.', confidence: 'Verified' },
      { label: 'Homeowners insurance', amount: 'Varies', period: 'varies', note: 'Cannot be quoted until a home exists. Ask what the builder’s plans assume.', confidence: 'Open' },
      { label: 'Builder premiums and upgrades', amount: 'Not published', period: 'one time', note: 'Ask for a written total that includes lot, options and design selections.', confidence: 'Open' },
    ],
    extra: [
      { heading: 'A caution on the CDD number', body: 'A District budget can change between years. This is the projected gross figure for {{fy}}, before any early-payment discount.' },
    ],
  },
  newConstruction: {
    intro:
      'This is the one Avenir neighborhood where you can still shape what you ask before anyone has sold you anything. Use that.',
    points: [
      { heading: 'Contact us before the first visit', body: 'GL Homes’ own broker page says the client and the agent register together on the first visit. DiVosta’s terms for outside agents were not published in anything we read. Avenir’s page also carries a general line that no broker is authorized to make representations about the project. Registration, timing and who gets credit for a buyer all need to be settled before you walk in.' },
      { heading: 'Do not rely on a price list', body: 'Prices on this page are announcements and listing-site figures. A VIP list is not a contract, and a starting price does not include the homesite.' },
      { heading: 'Ask which section you are buying in', body: 'The two builders describe different homes and prices. A homesite’s builder decides the plan list, the price and the schedule.' },
      { heading: 'Ask for the gate and the HOA in writing', body: 'Neither is published. If the sections have separate associations, the cost and the rules can differ.' },
      { heading: 'Timeline', body: 'No sales-start dates are confirmed. GL Homes opened a VIP list on November 2, 2026. DiVosta said in April that homes would go on sale in June 2026. Ask for the actual sequence of lot release, contract and construction.' },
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
      'The MLS has no listings for Orchid Isles. We tested every spelling we could find, and none returned a home. We will not show an unrelated Avenir feed here.',
  },
  similar: [
    { key: 'coral-isles', why: 'The nearest finished estate neighborhood, with sales on record.' },
    { key: 'apex', why: 'GL Homes’ built neighborhood in Avenir.' },
    { key: 'panther-national', why: 'The golf-membership estate community.' },
    { key: 'solana-bay', why: 'Gated and water-oriented, at a lower price.' },
  ],
  crossLinks: [
    { href: '/communities/palm-beach-gardens', label: 'Palm Beach Gardens', text: 'The city around Avenir.' },
    { href: '/communities/old-palm', label: 'Old Palm', text: 'A gated golf community at a comparable price level.' },
    { href: '/communities/pga-national', label: 'PGA National', text: 'Established golf communities for comparison.' },
  ],
  faqs: [
    { q: 'Who is building Orchid Isles?', a: 'Two builders have announced homes: GL Homes, with a November 2, 2026 release for 42 homes, and DiVosta, which has its own Orchid Isles page. We could not find a document that divides the lots between them, so treat the split as likely, not confirmed.' },
    { q: 'Is Orchid Isles for sale?', a: 'Not as completed homes, as of December 10, 2026. GL Homes has a VIP list open and DiVosta has a community page. We found no MLS listing and no sale on that date; the lists on this page update themselves.' },
    { q: 'How much will homes cost?', a: 'GL Homes says homes start at $2.5 million. DiVosta’s April release said the low $2 millions, and a listing site showed $1,874,990 on December 10, 2026. These are starting prices that depend on the homesite.' },
    { q: 'How many homes are there?', a: 'The District budget counts 104 units. The City’s 2023 site plan approved 101. We use 104 and say so.' },
    { q: 'Is it gated?', a: 'DiVosta calls it a gated enclave. GL Homes does not say. Ask whether there is one gate for the whole pod.' },
    { q: 'What is the HOA?', a: 'Not published. Ask each builder.' },
    { q: 'What is the CDD?', a: '{{cdd:orchid-isles:0}} a year gross for {{fy}} on parcel A-18.' },
    { q: 'Why does this page say so little?', a: 'Because the public record says little. A page that guessed at a builder split or an HOA would be less useful than one that tells you what to ask.' },
  ],
  sources: [
    { label: 'GL Homes release, Nov 2, 2026', url: 'https://www.prweb.com/releases/gl-homes-introduces-orchid-isles-its-newest-luxury-community-at-avenir-in-palm-beach-gardens-302924583.html', used: '42 homes, 80 ft lots, 4,400 to over 7,000 sq ft, from $2.5 million, VIP list' },
    { label: 'Avenir: GL Homes at Orchid Isles', url: 'https://avenirpbg.com/builders/gl-homes-orchid-isles/', used: '“Coming soon,” size range, general broker disclaimer' },
    { label: 'DiVosta: Orchid Isles', url: 'https://www.divosta.com/orchidisles', used: 'DiVosta page exists. Body text was not readable in our fetch' },
    { label: 'DiVosta release, April 2026 (reprint)', url: 'https://gotowncrier.com/2026/04/divosta-homes-announces-new-orchid-isles-at-avenir-residential-community/', used: '62 homesites, 80 ft lots, plan sizes. Secondary reprint of a builder release' },
    { label: 'Avenir CDD {{fy}} budget', url: '{{cddurl}}', used: 'Parcel A-18, 104 units, {{cdd:orchid-isles:0}}' },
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
