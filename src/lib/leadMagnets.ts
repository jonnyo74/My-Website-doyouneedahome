// ─────────────────────────────────────────────────────────────────────────────
// CENTRAL LEAD-MAGNET REGISTRY
//
// Every downloadable offer on the site is one entry in `leadMagnets` below.
// CTAs, the modal, the landing-page template, the sitemap, the download API and
// the FUB payload all read from here — adding an offer means adding a record,
// not writing a component.
//
// Two kinds of magnet, distinguished by `kind`:
//   'market-report' — dated, replaced on a schedule, carries MLS statistics.
//                     `edition` / `dataMonth` matter and appear in the copy.
//   'guide'         — evergreen. `edition` is a year label, `dataMonth` unused.
//
// `published: false` takes a magnet completely out of circulation: it is never
// routed onto a page, never appears in the sitemap, and its landing page 404s
// in production (it still renders in `next dev` so the flow can be tested).
// That is how a magnet whose content is not yet verified gets built without
// shipping placeholder numbers. The switch itself is MAGNET_PUBLISHED in
// leadMagnetKeys.ts, along with each key and landing-page path. That file is the
// part the browser loads; this one stays on the server (see LeadMagnetProvider).
//
// Monthly market-report update checklist lives in MARKET-REPORTS.md.
// ─────────────────────────────────────────────────────────────────────────────

import relocationGuide from '@/content/relocation-guide.json'
import condoDueDiligence from '@/content/condo-due-diligence.json'

import {
  MAGNET_LANDING_PAGES,
  MAGNET_PUBLISHED,
  keysForSelection,
  type LeadMagnetKey,
  type LeadMagnetSelection,
} from './leadMagnetKeys'

// Re-exported so server code keeps importing everything from one place.
export { isLeadMagnetKey, isLeadMagnetSelection } from './leadMagnetKeys'
export type { LeadMagnetKey, LeadMagnetSelection, MultiMagnetSelection } from './leadMagnetKeys'

export interface ReportStat {
  value: string
  label: string
  sub?: string
}

export interface ReportFaq {
  q: string
  a: string
}

export interface LeadMagnetSection {
  heading: string
  intro?: string
  items: Array<{ title: string; body: string }>
}

export interface LeadMagnet {
  /** Stable key. Used in /api/reports/[reportType], analytics, and storage. */
  key: LeadMagnetKey
  /** Unique per edition — the lead-magnet id recorded in FUB notes + analytics. */
  id: string
  kind: 'market-report' | 'guide'
  title: string
  shortTitle: string
  /** Property-type / topic label shown on cards. */
  category: string
  /** Publication label: 'July 2026' for reports, '2026 Edition' for guides. */
  edition: string
  /** Market reports only — the month the underlying MLS data covers. */
  dataMonth?: string
  /** Source line printed under any statistics, e.g. 'BeachesMLS, June 2026'. */
  dataAttribution?: string
  /** PDF filename inside private/reports/ (never publicly served). */
  fileName: string
  coverImage: string
  coverImageLarge: string
  coverAlt: string
  /** Exact tag applied to the lead in Follow Up Boss. */
  crmTag: string
  landingPage: string
  /** Small uppercase label above a CTA headline. */
  ctaEyebrow: string
  ctaHeadline: string
  ctaDescription: string
  /** Primary button label used by every CTA and the modal's submit button. */
  ctaButtonLabel: string
  benefits: string[]
  keyStats: ReportStat[]
  /** Landing-page hero subheadline. */
  subheadline: string
  metaTitle: string
  metaDescription: string
  /** One-paragraph crawlable summary on the landing page. */
  summary: string
  /** Heading above `summary` — 'What the June 2026 Numbers Say' etc. */
  summaryHeading: string
  takeaways: string[]
  /** Two audience columns on the landing page (buyer/seller, or equivalent). */
  audienceColumns: [
    { heading: string; points: string[] },
    { heading: string; points: string[] },
  ]
  /** Extra crawlable body sections rendered between the takeaways and the FAQ. */
  sections?: LeadMagnetSection[]
  faqs: ReportFaq[]
  internalLinks: Array<{ label: string; href: string }>
  /** Shown at the foot of the landing page and under any statistics. */
  disclaimer?: string
  /**
   * The logical next thing to offer someone who already downloaded this magnet.
   * Replaces the repeat offer in CTAs and the mobile sticky bar.
   */
  nextStep: { headline: string; description: string; label: string; href: string }
  /**
   * Magnets for the landing page's "also free" rail. Omitted = the first other
   * published magnets in registry order.
   */
  related?: LeadMagnetKey[]
  /** false = not routed, not in the sitemap, landing page 404s in production. */
  published: boolean
}

/** Year label carried by the evergreen guides. */
export const GUIDE_EDITION = '2026 Edition'
/**
 * Publication month of the three county market reports (Palm Beach, Martin,
 * St. Lucie). The edition month and the data month are the same month.
 */
export const COUNTY_REPORT_EDITION = 'October 2026'
/** The month the county report statistics actually cover. */
export const COUNTY_REPORT_DATA_MONTH = 'October 2026'
/** Source line printed in all three county report PDFs. */
export const COUNTY_REPORT_SOURCE =
  'BeachesMLS (Broward, Palm Beaches & St. Lucie Realtors®), October 2026'

// Counts printed on the guide landing pages and covers are derived from the
// content files so they can never drift out of sync with what is actually in
// the PDF.
const RELOCATION_AREA_COUNT = relocationGuide.areas.length
const RELOCATION_CATEGORY_COUNT = relocationGuide.categories.length
const CONDO_SECTION_COUNT = condoDueDiligence.sections.length
const CONDO_RED_FLAG_COUNT = condoDueDiligence.redFlags.length
const CONDO_DOCUMENT_COUNT =
  condoDueDiligence.sections.find((s) => s.heading.startsWith('Documents to Review'))?.items
    .length ?? 0
const CONDO_QUESTION_COUNT =
  condoDueDiligence.sections.find((s) => s.heading.startsWith('Questions to Ask'))?.items.length ??
  0

export const leadMagnets: Record<LeadMagnetKey, LeadMagnet> = {
  // ───────────────────────────────────────────────────────────────────────────
  // Built by scripts/pbc-county-report/ from data/pbc-market-2026-10.json, which
  // the landing-page tables also read. Replaces the two July-data Palm Beach
  // County reports (single-family and condo-townhome) — both property types are
  // in this one PDF. Past activity only: no predictions, no valuation claims.
  'palm-beach-county-market-report': {
    key: 'palm-beach-county-market-report',
    id: 'palm-beach-county-market-report-2026-10',
    kind: 'market-report',
    title: 'Palm Beach County Market Report',
    shortTitle: 'Palm Beach County Market Report',
    category: 'Palm Beach County',
    edition: COUNTY_REPORT_EDITION,
    dataMonth: COUNTY_REPORT_DATA_MONTH,
    dataAttribution: `${COUNTY_REPORT_DATA_MONTH} Palm Beach County market data (BeachesMLS)`,
    fileName: 'palm-beach-county-market-report-october-2026.pdf',
    coverImage: '/images/reports/palm-beach-county-cover.webp',
    coverImageLarge: '/images/reports/palm-beach-county-cover-lg.webp',
    coverAlt:
      'Cover of the Palm Beach County Market Report, October 2026, prepared by Christine Dekant and John Oliver of DO Homes Group',
    crmTag: 'Lead Magnet - Palm Beach County Market Report',
    landingPage: MAGNET_LANDING_PAGES['palm-beach-county-market-report'],
    ctaEyebrow: `Free — ${COUNTY_REPORT_DATA_MONTH} Palm Beach County Numbers`,
    ctaHeadline: 'What Palm Beach County Homes Actually Sold For',
    ctaDescription:
      `In ${COUNTY_REPORT_DATA_MONTH}, the typical house sold for $682,500 and went under contract in 37 days, at 94.2% of asking. Condos are a different market: 7.1 months of supply and 53 days. See both, and what each means for your offer or your asking price.`,
    ctaButtonLabel: 'Send Me the Numbers',
    benefits: [
      `What houses and condos actually sold for in ${COUNTY_REPORT_DATA_MONTH}, and how fast`,
      'How much sellers came down from asking — your room to negotiate',
      'How much is for sale now versus a year ago, so you can see who has the upper hand',
    ],
    keyStats: [
      { value: '$682,500', label: 'Single-Family Median', sub: '+6.1% year over year' },
      { value: '3.9', label: 'Single-Family Months of Supply', sub: 'down from 5.1' },
      { value: '$300,000', label: 'Condo/Townhome Median', sub: '−4.8% year over year' },
      { value: '7.1', label: 'Condo/Townhome Months of Supply', sub: 'down from 9.1' },
    ],
    subheadline:
      'Prices, inventory, pace and negotiating conditions across Palm Beach County, with single-family homes and condos/townhomes measured separately.',
    metaTitle: `Palm Beach County Real Estate Market Report | ${COUNTY_REPORT_EDITION}`,
    metaDescription:
      'Palm Beach County October 2026: single-family median $682,500 at 3.9 months of supply; condos/townhomes $300,000 at 7.1 months. Free PDF with year-over-year tables.',
    summaryHeading: `What the ${COUNTY_REPORT_DATA_MONTH} Numbers Say`,
    summary:
      'Single-family homes and condos/townhomes behaved like two different markets in Palm Beach County in October 2026. Single-family supply tightened from 5.1 to 3.9 months as active inventory fell 16.8% to 4,801, and median days to contract dropped from 51 to 37, even though closed sales fell 13.8% to 1,080. The median sale price was $682,500, against $643,000 a year earlier, and the typical sale closed at 94.2% of original list price. That reads as seller-leaning. Condos and townhomes still leave more room to negotiate at 7.1 months of supply, with a median of 53 days to contract and sales closing at 93.0% of original list price, but inventory fell 14.0% and supply is down from 9.1 months, so that room is narrower than it was a year ago. The condo/townhome median was $300,000, against $315,000 a year earlier; a county median moves with which buildings and price points traded that month, so it is not a measure of what any one unit is worth.',
    takeaways: [
      'Single-family: 1,080 closed sales (−13.8%), median $682,500 (+6.1%), 3.9 months of supply, down from 5.1.',
      'Single-family median days to contract fell from 51 to 37, and sales closed at 94.2% of original list price, up from 93.5%.',
      'Condo/townhome: 772 closed sales (+0.5%), median $300,000 (−4.8%), 7.1 months of supply, down from 9.1.',
      'Condo/townhome sales closed at 93.0% of original list price, up from 91.4%, with a median of 53 days to contract, down from 72.',
      'Active inventory fell 16.8% for single-family homes and 14.0% for condos and townhomes.',
      '45.9% of single-family and 59.7% of condo/townhome closings were paid in cash, calculated from the reported counts.',
    ],
    audienceColumns: [
      {
        heading: 'If You Are Buying',
        points: [
          'See how 3.9 months of single-family supply and a 37-day median contract time shape how ready you need to be.',
          'Understand the negotiating room 7.1 months of condo/townhome supply still gives buyers, and why it is narrower than a year ago.',
          'Base offers on what homes actually closed at relative to original list price, not on asking prices.',
        ],
      },
      {
        heading: 'If You Are Selling',
        points: [
          'Benchmark against Palm Beach County closings for your property type.',
          'See why the first list price matters when the typical sale closes below original list price in both segments.',
          'Know what serious condo buyers ask for first, and have it ready on day one.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What data is in the Palm Beach County Market Report?',
        a: 'October 2026 county-level figures for Palm Beach County single-family homes and condos/townhomes: closed sales, paid-in-cash sales, median sale price, percent of original list price received, median days to contract, active inventory and months of supply, each compared with October 2025, plus guidance for buyers and sellers. Source: BeachesMLS (Broward, Palm Beaches & St. Lucie Realtors®).',
      },
      {
        q: 'Does it include figures for my city or neighborhood?',
        a: 'No. Every figure is a Palm Beach County total. County numbers blend dozens of very different communities, and your street, building or neighborhood can be moving differently. For a specific area, we pull the recent closed sales and active competition there with you.',
      },
      {
        q: 'Does it cover condos as well as houses?',
        a: 'Yes. Single-family homes and condos/townhomes are reported separately, because in October 2026 they were behaving like two different markets: 3.9 months of supply for single-family homes against 7.1 for condos and townhomes.',
      },
      {
        q: 'Is the report really free?',
        a: 'Yes. Enter your name and email and the PDF downloads immediately — no payment, no obligation, and your information is never shared or sold.',
      },
      {
        q: 'Who prepares the report?',
        a: 'Christine Dekant and John Oliver, REALTORS® with DO Homes Group at Premier Brokers International, serving buyers and sellers across Palm Beach County and the Treasure Coast.',
      },
    ],
    internalLinks: [
      { label: 'Buying in Palm Beach County', href: '/buy' },
      { label: 'Selling Your Home', href: '/sell' },
      { label: 'All Communities', href: '/communities' },
      { label: 'Jupiter Real Estate', href: '/communities/jupiter' },
      { label: 'Palm Beach Gardens Real Estate', href: '/communities/palm-beach-gardens' },
      { label: 'West Palm Beach Real Estate', href: '/communities/west-palm-beach' },
      { label: 'Boca Raton Real Estate', href: '/communities/boca-raton' },
      { label: 'Condo Buyer’s Due-Diligence Checklist', href: '/florida-condo-buyers-due-diligence-checklist' },
      { label: 'Relocation Guides & Blog', href: '/blog' },
    ],
    disclaimer:
      'This report describes past market activity in Palm Beach County for the months shown. It is not an appraisal, a prediction of future prices, or financial, legal or investment advice. County-level medians do not reflect the value of any specific property. Cash-share percentages were calculated by DO Homes Group from the reported closed-sales and paid-in-cash counts. Information is believed reliable but not guaranteed. If your property is currently listed with a real estate broker, this is not intended as a solicitation of that listing.',
    nextStep: {
      headline: 'You already have the Palm Beach County report',
      description:
        'County numbers blend very different communities. Tell us the area or building you care about and we will pull the recent closed sales and active competition there.',
      label: 'Request Neighborhood Numbers',
      href: '/contact?from=palm-beach-county-market-report#contact-form',
    },
    related: ['relocation-decision-guide', 'condo-due-diligence'],
    published: MAGNET_PUBLISHED['palm-beach-county-market-report'],
  },

  // ───────────────────────────────────────────────────────────────────────────
  'relocation-decision-guide': {
    key: 'relocation-decision-guide',
    id: 'pbc-treasure-coast-relocation-guide-2026',
    kind: 'guide',
    title: 'Palm Beach County vs. the Treasure Coast: 2026 Relocation Decision Guide',
    shortTitle: 'Relocation Decision Guide',
    category: 'Relocation',
    edition: GUIDE_EDITION,
    fileName: 'palm-beach-county-treasure-coast-relocation-decision-guide-2026.pdf',
    coverImage: '/images/reports/relocation-guide-cover.webp',
    coverImageLarge: '/images/reports/relocation-guide-cover-lg.webp',
    coverAlt:
      'Cover of the Palm Beach County vs. the Treasure Coast 2026 Relocation Decision Guide, prepared by Christine Dekant and John Oliver of DO Homes Group',
    crmTag: 'Lead Magnet - Relocation Decision Guide',
    landingPage: MAGNET_LANDING_PAGES['relocation-decision-guide'],
    ctaEyebrow: 'Free Relocation Decision Guide',
    ctaHeadline: 'Palm Beach County or the Treasure Coast?',
    ctaDescription: `A side-by-side comparison of ${RELOCATION_AREA_COUNT} areas we actually work in — from Boca Raton to Port St. Lucie — across ${RELOCATION_CATEGORY_COUNT} things that decide where you should live.`,
    ctaButtonLabel: 'Find the Area That Fits Your Life',
    benefits: [
      `All ${RELOCATION_AREA_COUNT} areas compared on price range, water access, golf, 55+, new construction, HOAs, healthcare and airport access`,
      'The honest trade-off for each area — what you give up, not just what you get',
      'Shortcuts from your one non-negotiable to a shortlist of two or three areas',
    ],
    keyStats: [
      { value: String(RELOCATION_AREA_COUNT), label: 'Areas Compared' },
      { value: String(RELOCATION_CATEGORY_COUNT), label: 'Decision Categories' },
      { value: '3', label: 'Counties Covered', sub: 'Palm Beach, Martin, St. Lucie' },
      { value: '$0', label: 'Cost, and No Obligation' },
    ],
    subheadline:
      'Jupiter or Stuart. Palm Beach Gardens or Palm City. Delray Beach or Port St. Lucie. This guide puts the areas we work in side by side so you can see what each one actually trades away.',
    metaTitle:
      'Palm Beach County vs. Treasure Coast: 2026 Relocation Decision Guide | Free PDF',
    metaDescription: `Free 2026 relocation guide comparing ${RELOCATION_AREA_COUNT} Palm Beach County and Treasure Coast areas — Jupiter, Palm Beach Gardens, Stuart, Hobe Sound, Palm City, Port St. Lucie and more — on price, water access, golf, 55+, HOAs, healthcare and commute. Instant download.`,
    summaryHeading: 'The Decision Most People Are Actually Making',
    summary:
      'Almost everyone who calls us about relocating is choosing between two versions of the same life: the coastal, more expensive, better-connected version in northern Palm Beach County, and the quieter, roomier, further-out version on the Treasure Coast. The trade is consistent. Moving north buys you more house, more land and more waterfront per dollar, plus the Martin County school district and Cleveland Clinic hospitals. It costs you proximity — DJT Airport goes from fifteen or thirty minutes away to an hour. This guide lays out every area we work in against the same set of questions so you can see where your own priorities land, instead of guessing from a map.',
    takeaways: [
      `${RELOCATION_AREA_COUNT} areas across Palm Beach, Martin and St. Lucie counties, compared on the same ${RELOCATION_CATEGORY_COUNT} questions.`,
      'Price ranges by property type for every area — condos, single-family, gated, waterfront, golf and 55+.',
      'Which areas actually have dockage, which have private clubs, and which have neither.',
      'Where you can still buy without an HOA, and where you cannot.',
      'Hospital and airport access for each area, because those two things quietly decide a lot of moves.',
      'The specific trade-off each area asks you to accept — written the way we would tell a client.',
    ],
    audienceColumns: [
      {
        heading: 'If You Are Moving From Out of State',
        points: [
          'See the whole service area at once instead of piecing it together from fourteen separate city pages.',
          'Understand what "an hour from West Palm Beach" means in practice before you rule an area in or out.',
          'Learn which trade-offs are permanent (geography, zoning, county lines) and which are just this year.',
        ],
      },
      {
        heading: 'If You Already Live Here',
        points: [
          'Compare what your budget buys one county north — the gap is larger than most people expect.',
          'See where the school district, the dock, or the club you want actually exists.',
          'Find the two or three areas worth a Saturday, so you are not spending six weekends narrowing it down.',
        ],
      },
    ],
    sections: relocationGuide.shortlists,
    faqs: [
      {
        q: 'Which areas does the relocation guide cover?',
        a: 'Fourteen: Jupiter, Palm Beach Gardens, West Palm Beach, Boca Raton, Delray Beach, Wellington, North Palm Beach, Juno Beach and Tequesta in Palm Beach County; Stuart, Hobe Sound, Palm City and Port Salerno in Martin County; and Port St. Lucie in St. Lucie County. These are the markets we work in — it is not a generic Florida guide.',
      },
      {
        q: 'What is actually compared?',
        a: 'Home price ranges by property type, coastal versus inland setting, boating and waterfront access, golf and private-club living, 55+ options, new construction, HOA versus non-HOA living, healthcare access, airport and transportation access, general pace and community character, which buyer each area fits best, and the trade-off each one asks you to accept.',
      },
      {
        q: 'Where do the numbers come from?',
        a: 'The price ranges are the same asking-price ranges published on our community pages for each area, and the hospital and drive-time details come from the same pages. They are ranges for orientation, not MLS medians — for current sale statistics, see our county market reports.',
      },
      {
        q: 'Is the guide really free?',
        a: 'Yes. Enter your name and email and the PDF downloads immediately — no payment, no obligation, and your information is never shared or sold.',
      },
      {
        q: 'Is Palm Beach County or the Treasure Coast better?',
        a: 'Neither, and any guide that answers that question for you is selling something. Palm Beach County wins on proximity, transit and amenity density. The Treasure Coast wins on price per square foot, land, and pace, and Martin County has its own well-regarded school district. The guide is built to help you work out which side of that trade you are on.',
      },
    ],
    internalLinks: [
      { label: 'All Communities', href: '/communities' },
      { label: 'Jupiter Real Estate', href: '/communities/jupiter' },
      { label: 'Palm Beach Gardens Real Estate', href: '/communities/palm-beach-gardens' },
      { label: 'Stuart Real Estate', href: '/communities/stuart' },
      { label: 'Hobe Sound Real Estate', href: '/communities/hobe-sound' },
      { label: 'Palm City Real Estate', href: '/communities/palm-city' },
      { label: 'Port St. Lucie Real Estate', href: '/communities/port-st-lucie' },
      { label: 'Buying a Home', href: '/buy' },
      { label: 'Relocation Guides & Blog', href: '/blog' },
    ],
    disclaimer:
      'Price ranges in this guide are the asking-price ranges published on our community pages, provided for orientation only. They are not appraisals, not MLS medians, and not a prediction of what any specific home will sell for. School district boundaries, HOA rules, club membership requirements and insurance costs vary by property and change over time — verify anything that will affect your decision for the specific address you are considering.',
    nextStep: {
      headline: 'You already have the relocation guide',
      description:
        'The fastest next step is a conversation. Tell us the two or three areas you narrowed it down to and we will tell you what the guide could not.',
      label: 'Schedule a Relocation Consultation',
      href: '/contact?from=relocation-decision-guide#contact-form',
    },
    published: MAGNET_PUBLISHED['relocation-decision-guide'],
  },

  // ───────────────────────────────────────────────────────────────────────────
  'condo-due-diligence': {
    key: 'condo-due-diligence',
    id: 'florida-condo-due-diligence-checklist-2026',
    kind: 'guide',
    title: 'Florida Condo Buyer’s Due-Diligence and Red-Flag Checklist',
    shortTitle: 'Condo Due-Diligence Checklist',
    category: 'Condo Buyers',
    edition: GUIDE_EDITION,
    fileName: 'florida-condo-buyers-due-diligence-checklist-2026.pdf',
    coverImage: '/images/reports/condo-due-diligence-cover.webp',
    coverImageLarge: '/images/reports/condo-due-diligence-cover-lg.webp',
    coverAlt:
      'Cover of the Florida Condo Buyer’s Due-Diligence and Red-Flag Checklist, 2026 Edition, prepared by Christine Dekant and John Oliver of DO Homes Group',
    crmTag: 'Lead Magnet - Florida Condo Due Diligence',
    landingPage: MAGNET_LANDING_PAGES['condo-due-diligence'],
    ctaEyebrow: 'Free Condo Buyer’s Checklist',
    ctaHeadline: 'Check the Building Before You Buy the Unit',
    ctaDescription: `${CONDO_SECTION_COUNT} sections of documents to request and questions to ask — reserves, assessments, milestone inspections, insurance, financing, rental rules — plus ${CONDO_RED_FLAG_COUNT} red flags worth walking away from.`,
    ctaButtonLabel: 'Check the Building Before You Buy the Unit',
    benefits: [
      'Every association document to request, and what you are actually looking for in each one',
      `${CONDO_QUESTION_COUNT} questions to ask before you make an offer — not after`,
      `${CONDO_RED_FLAG_COUNT} red flags that should slow a purchase down`,
    ],
    keyStats: [
      { value: String(CONDO_SECTION_COUNT), label: 'Checklist Sections' },
      { value: String(CONDO_DOCUMENT_COUNT), label: 'Documents to Request' },
      { value: String(CONDO_QUESTION_COUNT), label: 'Questions Before You Offer' },
      { value: String(CONDO_RED_FLAG_COUNT), label: 'Red Flags to Watch' },
    ],
    subheadline:
      'In Florida, the association is half the purchase. This is the checklist we walk our own condo buyers through — the documents to request, what to look for in each, and the questions to ask while you can still walk away.',
    metaTitle: 'Florida Condo Buyer’s Due-Diligence & Red-Flag Checklist | Free PDF',
    metaDescription:
      'Free Florida condo due-diligence checklist: association financials, reserves, milestone inspections, special assessments, insurance, financing eligibility, litigation, rental and pet rules, transfer fees, and the questions to ask before you make an offer.',
    summaryHeading: 'Why the Building Matters More Than the Unit',
    summary:
      'Two identical units on the same street can be very different purchases. One sits in a building with funded reserves, a completed structural inspection and stable dues. The other sits in a building carrying a loan, an inspection it has not scheduled, and a board discussing an assessment in minutes nobody sent you. The unit tour tells you nothing about which is which — the association’s paperwork does. This checklist is the sequence we use with our own condo buyers: what to request, what to look for in it, what to ask before making an offer, and what should make you slow down.',
    takeaways: [
      'The association’s financial statements, reserve schedule and meeting minutes tell you more about your future cost than the unit does.',
      'Reserves that are waived or minimally funded do not remove a cost — they move it into your future as an assessment.',
      'Tell your lender the building name before you write the offer. In a condo purchase the building has to qualify too.',
      'Ask about assessments twice: one already levied, and one being discussed but not yet voted.',
      'Rental and pet rules, buyer approval, and one-time transfer costs are the most common post-closing surprises, and all are verifiable in advance.',
      'Every item here is a question for the association’s own documents and your own professionals — not a substitute for them.',
    ],
    audienceColumns: [
      {
        heading: 'If You Are Buying',
        points: [
          'Work through the list in order and you will know more about the building than most owners in it.',
          'Ask the financing question first — it is the most common avoidable reason a condo deal falls apart.',
          'Use the review period deliberately: request everything in writing and date-stamp what you received.',
        ],
      },
      {
        heading: 'If You Are Selling a Condo',
        points: [
          'Every item a buyer will ask for is an item you can have ready before you list.',
          'Buildings with clean, complete, quickly produced paperwork are trading differently from buildings without it.',
          'Knowing your association’s weak spot in advance lets you price and position for it instead of discovering it in escrow.',
        ],
      },
    ],
    sections: condoDueDiligence.sections.slice(0, 4),
    faqs: [
      {
        q: 'What does the condo due-diligence checklist cover?',
        a: 'Association financial documents, budgets and reserves, structural and milestone inspection documentation, special assessments, association insurance, your own unit-owner insurance considerations, financing and building eligibility, pending litigation, rental restrictions, pet restrictions, application and approval requirements, capital contributions and transfer fees, maintenance responsibilities, the questions to ask before making an offer, and the documents to review during your contractual review period.',
      },
      {
        q: 'Is this legal advice?',
        a: 'No. It is general information for buyers — a list of documents to request and questions to ask. It is not legal, financial, tax, insurance, engineering or inspection advice, and it does not replace a Florida real estate attorney, your lender, a licensed insurance agent, or a licensed inspector. Requirements differ by building, age, county and municipality, and they change.',
      },
      {
        q: 'When should I use it?',
        a: 'Start before you make an offer — the financing question and the dues, assessment and rule questions can all be asked while you are still shopping. Then use the document list during your contractual review period, and give your attorney time to actually read what arrives.',
      },
      {
        q: 'Does it apply outside Palm Beach County?',
        a: 'The document and question list applies to Florida condominium purchases generally. Specific inspection, disclosure and approval requirements vary by building and by local jurisdiction, so confirm what applies to your building with the association and your attorney.',
      },
      {
        q: 'Is the checklist really free?',
        a: 'Yes. Enter your name and email and the PDF downloads immediately — no payment, no obligation, and your information is never shared or sold.',
      },
    ],
    internalLinks: [
      { label: 'Buying a Home', href: '/buy' },
      { label: 'Palm Beach County Market Report', href: '/palm-beach-county-market-report' },
      { label: 'West Palm Beach Real Estate', href: '/communities/west-palm-beach' },
      { label: 'Singer Island Real Estate', href: '/communities/singer-island' },
      { label: 'Juno Beach Real Estate', href: '/communities/juno-beach' },
      { label: 'Boca Raton Real Estate', href: '/communities/boca-raton' },
      { label: 'Delray Beach Real Estate', href: '/communities/delray-beach' },
      { label: 'All Communities', href: '/communities' },
      { label: 'Relocation Guides & Blog', href: '/blog' },
    ],
    disclaimer: condoDueDiligence.disclaimer,
    nextStep: {
      headline: 'You already have the due-diligence checklist',
      description:
        'Send us the building you are considering. We will tell you what we know about it, and what we would ask the association first.',
      label: 'Ask a Condo-Building Question',
      href: '/contact?from=condo-due-diligence#contact-form',
    },
    published: MAGNET_PUBLISHED['condo-due-diligence'],
  },

  // ───────────────────────────────────────────────────────────────────────────
  // The Martin and St. Lucie county reports. Every figure below comes from the
  // October 2026 data files the PDFs are built from — scripts/pbc-county-report/
  // data/{martin,st-lucie}-market-2026-10.json — and the landing-page tables
  // read those same files. Past activity only: no predictions, no valuation
  // claims. Both condo medians rest on small samples (89 and 81 closings) and
  // must never be presented as a change in condo values.
  'martin-county-market-report': {
    key: 'martin-county-market-report',
    id: 'martin-county-market-report-2026-10',
    kind: 'market-report',
    title: 'Martin County Market Report',
    shortTitle: 'Martin County Market Report',
    category: 'Martin County',
    edition: COUNTY_REPORT_EDITION,
    dataMonth: COUNTY_REPORT_DATA_MONTH,
    dataAttribution: `${COUNTY_REPORT_DATA_MONTH} Martin County market data (BeachesMLS)`,
    fileName: 'martin-county-market-report-october-2026.pdf',
    coverImage: '/images/reports/martin-county-cover.webp',
    coverImageLarge: '/images/reports/martin-county-cover-lg.webp',
    coverAlt:
      'Cover of the Martin County Market Report, October 2026, prepared by Christine Dekant and John Oliver of DO Homes Group',
    crmTag: 'Lead Magnet - Martin County Market Report',
    landingPage: MAGNET_LANDING_PAGES['martin-county-market-report'],
    ctaEyebrow: `Free — ${COUNTY_REPORT_DATA_MONTH} Martin County Numbers`,
    ctaHeadline: 'Martin County Has Less for Sale Than a Year Ago',
    ctaDescription:
      `In ${COUNTY_REPORT_DATA_MONTH}, the typical house sold for $628,000 and went under contract in 50 days, and single-family supply fell from 5.0 to 3.9 months. Condo and townhome listings dropped by nearly a quarter. Every number is Martin County \u2014 Stuart, Palm City, Hobe Sound and Port Salerno \u2014 not Palm Beach County.`,
    ctaButtonLabel: 'Send Me the Numbers',
    benefits: [
      `What houses and condos actually sold for in ${COUNTY_REPORT_DATA_MONTH}, and how fast`,
      'How much sellers came down from asking — your room to negotiate',
      'Martin County only, never blended with Palm Beach County',
    ],
    keyStats: [
      { value: '$628,000', label: 'Single-Family Median', sub: '+4.7% year over year' },
      { value: '3.9', label: 'Single-Family Months of Supply', sub: 'down from 5.0' },
      { value: '50', label: 'Single-Family Days to Contract', sub: 'down from 56' },
      { value: '5.4', label: 'Condo/Townhome Months of Supply', sub: 'down from 8.3' },
    ],
    subheadline:
      'Stuart, Palm City, Hobe Sound, Port Salerno and the rest of Martin County, measured on their own county’s numbers rather than Palm Beach County’s.',
    metaTitle: `Martin County Real Estate Market Report | ${COUNTY_REPORT_EDITION}`,
    metaDescription:
      'Martin County October 2026: single-family median $628,000 at 3.9 months of supply; condos/townhomes at 5.4 months. Year-over-year tables in a free PDF.',
    summaryHeading: `What the ${COUNTY_REPORT_DATA_MONTH} Numbers Say`,
    summary:
      'Martin County recorded fewer active listings in October 2026 than a year earlier, for both property types. Single-family closed sales fell 17.7% to 144 while active inventory fell 11.9% to 728, taking months of supply from 5.0 to 3.9. Median days to contract dropped from 56 to 50, the typical sale closed at 94.6% of original list price, and the median sale price was $628,000, compared with $600,000 in October 2025. That combination reads as seller-leaning. Condos and townhomes are close to balanced: supply fell from 8.3 to 5.4 months, the largest move in either property type, on 23.9% fewer listings, and sales closed at 93.4% of original list price, up from 91.0%. Closings rose 2.3% to 89 and median days to contract fell from 70 to 45. The condo/townhome median rose 4.4% to $235,000, but it rests on only 89 closings, so it reflects the mix of units that happened to sell rather than a change in what any particular condo is worth.',
    takeaways: [
      'Single-family: 144 closed sales (−17.7%), median $628,000 (+4.7%), 3.9 months of supply, down from 5.0.',
      'Single-family median days to contract fell from 56 to 50, and sales closed at 94.6% of original list price, up from 93.3%.',
      'Condo/townhome: 89 closed sales (+2.3%), 5.4 months of supply, down from 8.3, at 93.4% of original list price, with median days to contract down from 70 to 45.',
      'The +4.4% condo/townhome median rests on only 89 closings. It is not a blanket conclusion about condo values.',
      'Active inventory fell 11.9% for single-family homes and 23.9% for condos and townhomes.',
      '50.0% of single-family and 60.7% of condo/townhome closings were paid in cash, calculated from the reported counts.',
    ],
    audienceColumns: [
      {
        heading: 'If You Are Buying',
        points: [
          'See how 3.9 months of single-family supply and a 50-day median contract time shape how ready you need to be.',
          'Anchor offers to what homes actually closed at, relative to original list price, by property type.',
          'Know which condo and townhome figures rest on small samples before you read too much into them.',
        ],
      },
      {
        heading: 'If You Are Selling',
        points: [
          'Benchmark against Martin County closings, not Palm Beach County’s or the Treasure Coast as a whole.',
          'See what share of original list price sellers received, and how long homes took to go under contract.',
          'Understand why a county condo median is no substitute for comparable sales in your own building or community.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What data is in the Martin County Market Report?',
        a: 'October 2026 county-level figures for Martin County single-family homes and condos/townhomes: closed sales, paid-in-cash sales, median sale price, percent of original list price received, median days to contract, active inventory and months of supply, each compared with October 2025. Source: BeachesMLS (Broward, Palm Beaches & St. Lucie Realtors®).',
      },
      {
        q: 'Does it include figures for Stuart, Palm City, Hobe Sound or Port Salerno?',
        a: 'No. Every figure is a Martin County total. County numbers blend distinct local markets, and conditions in any one town or neighborhood can differ from the county median. For a specific area, we review recent sales and active competition there with you.',
      },
      {
        q: 'Did Martin County condo values go up 4.4%?',
        a: 'Not in any general sense. The condo/townhome median sale price was $235,000 in October 2026, compared with $225,000 a year earlier, but that median is based on only 89 closings. A sample that small moves with the mix of units that happened to sell, so it says nothing reliable about what any particular condo or townhome is worth.',
      },
      {
        q: 'Is the report really free?',
        a: 'Yes. Enter your name and email and the PDF downloads immediately — no payment, no obligation, and your information is never shared or sold.',
      },
      {
        q: 'Who prepares the report?',
        a: 'Christine Dekant and John Oliver, REALTORS® with DO Homes Group at Premier Brokers International, serving buyers and sellers across Palm Beach County and the Treasure Coast.',
      },
    ],
    internalLinks: [
      { label: 'Stuart Real Estate', href: '/communities/stuart' },
      { label: 'Palm City Real Estate', href: '/communities/palm-city' },
      { label: 'Hobe Sound Real Estate', href: '/communities/hobe-sound' },
      { label: 'Port Salerno Real Estate', href: '/communities/port-salerno' },
      { label: 'Relocation Decision Guide', href: '/palm-beach-county-treasure-coast-relocation-guide' },
      { label: 'Buying a Home', href: '/buy' },
      { label: 'Selling Your Home', href: '/sell' },
      { label: 'Relocation Guides & Blog', href: '/blog' },
    ],
    disclaimer:
      'This report summarizes past market activity in Martin County for the months shown. It is not an appraisal, a prediction of future prices, or investment advice, and county medians do not reflect the value of any specific property. Cash shares were calculated by DO Homes Group from the reported counts. Information is believed reliable but not guaranteed. Not intended to solicit properties currently listed with another broker.',
    nextStep: {
      headline: 'You already have the Martin County report',
      description:
        'County medians are a starting point. Tell us the neighborhood and property type and we will look at recent sales and active competition there with you.',
      label: 'Start a Strategy Conversation',
      href: '/contact?from=martin-county-market-report#contact-form',
    },
    related: ['relocation-decision-guide', 'condo-due-diligence'],
    published: MAGNET_PUBLISHED['martin-county-market-report'],
  },

  // ───────────────────────────────────────────────────────────────────────────
  'st-lucie-county-market-report': {
    key: 'st-lucie-county-market-report',
    id: 'st-lucie-county-market-report-2026-10',
    kind: 'market-report',
    title: 'St. Lucie County Market Report',
    shortTitle: 'St. Lucie County Market Report',
    category: 'St. Lucie County',
    edition: COUNTY_REPORT_EDITION,
    dataMonth: COUNTY_REPORT_DATA_MONTH,
    dataAttribution: `${COUNTY_REPORT_DATA_MONTH} St. Lucie County market data (BeachesMLS)`,
    fileName: 'st-lucie-county-market-report-october-2026.pdf',
    coverImage: '/images/reports/st-lucie-county-cover.webp',
    coverImageLarge: '/images/reports/st-lucie-county-cover-lg.webp',
    coverAlt:
      'Cover of the St. Lucie County Market Report, October 2026, prepared by Christine Dekant and John Oliver of DO Homes Group',
    crmTag: 'Lead Magnet - St. Lucie County Market Report',
    landingPage: MAGNET_LANDING_PAGES['st-lucie-county-market-report'],
    ctaEyebrow: `Free — ${COUNTY_REPORT_DATA_MONTH} St. Lucie County Numbers`,
    ctaHeadline: 'Houses Are Near Balanced. Condo Buyers Still Have Choice.',
    ctaDescription:
      `In ${COUNTY_REPORT_DATA_MONTH}, houses sold at 95.9% of asking in 49 days, so there was less room than most buyers expect. Condos had 7.9 months of supply against 5.4 for houses, which is a different negotiation entirely. Both sets of numbers, in one free PDF.`,
    ctaButtonLabel: 'Send Me the Numbers',
    benefits: [
      `What houses and condos actually sold for in ${COUNTY_REPORT_DATA_MONTH}, and how fast`,
      'How much sellers came down from asking — your room to negotiate',
      'St. Lucie County only, never blended with Palm Beach County',
    ],
    keyStats: [
      { value: '$399,950', label: 'Single-Family Median', sub: '+2.6% year over year' },
      { value: '5.4', label: 'Single-Family Months of Supply', sub: 'same as a year ago' },
      { value: '95.9%', label: 'Single-Family List Price Received', sub: 'up from 95.0%' },
      { value: '7.9', label: 'Condo/Townhome Months of Supply', sub: 'down from 9.1' },
    ],
    subheadline:
      'Port St. Lucie and the rest of St. Lucie County, measured on their own county’s numbers rather than Palm Beach County’s.',
    metaTitle: `St. Lucie County Real Estate Market Report | ${COUNTY_REPORT_EDITION}`,
    metaDescription:
      'St. Lucie County October 2026: single-family median $399,950 at 5.4 months of supply; condos/townhomes at 7.9 months. Year-over-year tables in a free PDF.',
    summaryHeading: `What the ${COUNTY_REPORT_DATA_MONTH} Numbers Say`,
    summary:
      'St. Lucie County’s two property types sent different signals in October 2026. Single-family homes were close to balanced: supply held at 5.4 months, the same as a year earlier, the typical sale closed at 95.9% of original list price, up from 95.0%, and median days to contract edged up from 47 to 49. The median sale price was $399,950, against $390,000 a year earlier, while closed sales fell 19.5% to 389 and active listings were essentially level at 2,430. Condos and townhomes remained buyer-leaning. Active inventory fell 7.3% to 647 and supply dropped from 9.1 months, yet 7.9 months still leaves buyers with options. Median days to contract fell from 113 to 56 and sales closed at 94.7% of original list price, up from 89.0%, but on 81 closings in a county without much condo stock that is one month’s reading, not a trend. The condo/townhome median was $320,000, against $316,450 a year earlier; at that volume, which buildings happened to trade moves it more than any change in what units are worth.',
    takeaways: [
      'Single-family: 389 closed sales (−19.5%), median $399,950 (+2.6%), 5.4 months of supply, unchanged from a year ago.',
      'Single-family sales closed at 95.9% of original list price, with median days to contract up from 47 to 49.',
      'Condo/townhome: 81 closed sales (−1.2%), 7.9 months of supply, down from 9.1, with median days to contract down from 113 to 56.',
      'The condo/townhome median rests on only 81 closings. It is not a measure of what condos are worth.',
      'Active inventory rose 0.4% to 2,430 single-family homes and fell 7.3% to 647 condos and townhomes.',
      '31.4% of single-family and 49.4% of condo/townhome closings were paid in cash, calculated from the reported counts.',
    ],
    audienceColumns: [
      {
        heading: 'If You Are Buying',
        points: [
          'See why single-family sales closing at 95.9% of original list price can mean less room than you expect.',
          'Understand the leverage 7.9 months of condo/townhome supply gives buyers, and why sales closing at 94.7% of list price limit it.',
          'Judge a condo on its own building’s sales and finances, not a county median built on 81 closings.',
        ],
      },
      {
        heading: 'If You Are Selling',
        points: [
          'Benchmark against St. Lucie County closings, not Palm Beach County’s or the Treasure Coast as a whole.',
          'See how days to contract differ between single-family homes and condos/townhomes.',
          'Understand why precise first pricing matters more when buyers have options.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What data is in the St. Lucie County Market Report?',
        a: 'October 2026 county-level figures for St. Lucie County single-family homes and condos/townhomes: closed sales, paid-in-cash sales, median sale price, percent of original list price received, median days to contract, active inventory and months of supply, each compared with October 2025. Source: BeachesMLS (Broward, Palm Beaches & St. Lucie Realtors®).',
      },
      {
        q: 'Does it include figures for Port St. Lucie?',
        a: 'No. Every figure is a St. Lucie County total. County numbers blend varied local markets, and conditions in any one city or neighborhood can differ from the county median. For a specific area, we review recent sales and active competition there with you.',
      },
      {
        q: 'What does the St. Lucie County condo median tell me?',
        a: 'Less than it seems. The condo/townhome median sale price was $320,000 in October 2026, compared with $316,450 a year earlier, but it is based on only 81 closings in a county without much condo stock. Read it alongside 7.9 months of supply, 647 active listings and 94.7% of original list price received, and judge any unit on its own building’s recent sales.',
      },
      {
        q: 'Is the report really free?',
        a: 'Yes. Enter your name and email and the PDF downloads immediately — no payment, no obligation, and your information is never shared or sold.',
      },
      {
        q: 'Who prepares the report?',
        a: 'Christine Dekant and John Oliver, REALTORS® with DO Homes Group at Premier Brokers International, serving buyers and sellers across Palm Beach County and the Treasure Coast.',
      },
    ],
    internalLinks: [
      { label: 'Port St. Lucie Real Estate', href: '/communities/port-st-lucie' },
      { label: 'Relocation Decision Guide', href: '/palm-beach-county-treasure-coast-relocation-guide' },
      { label: 'Condo Buyer’s Due-Diligence Checklist', href: '/florida-condo-buyers-due-diligence-checklist' },
      { label: 'Buying a Home', href: '/buy' },
      { label: 'Selling Your Home', href: '/sell' },
      { label: 'Relocation Guides & Blog', href: '/blog' },
    ],
    disclaimer:
      'These statistics describe past sales activity in St. Lucie County for the months shown. They are not an appraisal, a prediction of future prices, or investment advice, and county medians do not reflect the value of any specific property. Cash shares were calculated by DO Homes Group from the reported counts. Information is believed reliable but not guaranteed. Not intended to solicit properties currently listed with another broker.',
    nextStep: {
      headline: 'You already have the St. Lucie County report',
      description:
        'County figures only go so far. Tell us the neighborhood or building and we will map out a plan around recent sales there and your timing.',
      label: 'Request a Neighborhood Game Plan',
      href: '/contact?from=st-lucie-county-market-report#contact-form',
    },
    related: ['relocation-decision-guide', 'condo-due-diligence'],
    published: MAGNET_PUBLISHED['st-lucie-county-market-report'],
  },
  // A single-community guide. Its landing page adds the residence types and
  // membership questions from lib/bearsClub (kept out of this file so they are
  // not bundled into every page). It is never routed sitewide.
  'bears-club-buyer-guide': {
    key: 'bears-club-buyer-guide',
    id: 'bears-club-buyer-membership-guide-2026',
    kind: 'guide',
    title: 'The Bear’s Club Buyer & Membership Guide',
    shortTitle: 'Bear’s Club Buyer Guide',
    category: 'Private Golf Communities',
    edition: GUIDE_EDITION,
    fileName: 'bears-club-buyer-membership-guide-2026.pdf',
    coverImage: '/images/reports/bears-club-guide-cover.webp',
    coverImageLarge: '/images/reports/bears-club-guide-cover-lg.webp',
    coverAlt: 'Cover of The Bear’s Club Buyer & Membership Guide, 2026 Edition, from DO Homes Group',
    crmTag: 'Lead Magnet - Bears Club Buyer Guide',
    landingPage: MAGNET_LANDING_PAGES['bears-club-buyer-guide'],
    ctaEyebrow: 'Free Buyer Guide',
    ctaHeadline: 'The Bear’s Club Buyer & Membership Guide',
    ctaDescription:
      'Residence types, ownership considerations, the membership questions to put to the club, dated market context and the competing communities.',
    ctaButtonLabel: 'Get the Guide',
    benefits: [
      'The residence types and how to tell them apart',
      'The membership questions to settle before your deadlines',
      'Closed-sale context with the period and sample size stated',
    ],
    keyStats: [],
    subheadline:
      'A quiet, factual starting point for buyers: what you can own, what the club decides separately, and what to verify before you sign. Independent of the club.',
    metaTitle: 'The Bear’s Club Buyer & Membership Guide | Free PDF',
    metaDescription:
      'Free guide for The Bear’s Club in Jupiter: residence types, ownership checks, membership questions, closed-sale context and competing golf communities.',
    summaryHeading: 'Two Decisions, Not One',
    summary:
      'Membership is required for homeowners at The Bear’s Club, but buying a home and joining the club are separate matters. The home comes with a deed, documents and carrying costs you can examine. Membership belongs to a private, non-equity club whose terms are its own. This guide keeps the two apart and lists what to ask about each.',
    takeaways: [
      'Residence types differ in ownership form: houses, golf villa condominiums, cottage condominiums and new condominium residences.',
      'Do not assume a home carries club admission. Ask the club, in writing.',
      'Closed sales are shown with their period and count. Estates and villas are never blended.',
      'A due-diligence list covering documents, design review, insurance, flood zone, systems and taxes.',
      'Eight nearby golf communities, and who each tends to suit.',
    ],
    audienceColumns: [
      {
        heading: 'If You Are Buying',
        points: [
          'Decide which residence type fits before you compare prices.',
          'Start the membership questions early, so the answers arrive before your deadlines.',
          'Ask for the documents for the exact address, not a general figure.',
        ],
      },
      {
        heading: 'If You Own There',
        points: [
          'See how closed sales divide between estates, golf villas and cottage units.',
          'Have association documents, permits and system records ready before you list.',
          'Ask us for a confidential valuation of your own property.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is this guide published by The Bear’s Club?',
        a: 'No. It is written by DO Homes Group, an independent real estate team. We do not represent the club and cannot grant or influence membership.',
      },
      {
        q: 'Does it list membership fees?',
        a: 'No. The club does not publish them on the pages we read, and we do not repeat secondhand figures. The guide lists the questions to ask club management.',
      },
      {
        q: 'How current is it?',
        a: 'Facts and sale figures were checked December 4, 2026. Listings, rules and prices change, so confirm anything that matters.',
      },
      {
        q: 'What happens after I download it?',
        a: 'The PDF downloads right away. One of us may follow up about your request. Phone calls and texts depend on the consent you give on the form.',
      },
    ],
    internalLinks: [
      { label: 'The Bear’s Club Homes & Guide', href: '/communities/bears-club' },
      { label: 'Admirals Cove', href: '/communities/admirals-cove' },
      { label: 'The Loxahatchee Club', href: '/communities/loxahatchee-club' },
      { label: 'Panther National', href: '/communities/panther-national' },
      { label: 'Jupiter Real Estate', href: '/communities/jupiter' },
    ],
    disclaimer:
      'For information only; not legal, tax, insurance or financial advice. DO Homes Group at Premier Brokers International is not affiliated with The Bear’s Club or its associations. Equal Housing Opportunity.',
    nextStep: {
      headline: 'You already have the guide',
      description: 'Ask us about a residence, current membership questions or a confidential valuation.',
      label: 'Request a Private Consultation',
      href: '/communities/bears-club#club-inquiry',
    },
    related: ['relocation-decision-guide'],
    published: MAGNET_PUBLISHED['bears-club-buyer-guide'],
  },
  // A single-community guide. Never routed sitewide.
  'trump-national-jupiter-guide': {
    key: 'trump-national-jupiter-guide',
    id: 'trump-national-jupiter-eagle-tree-buyer-guide-2026',
    kind: 'guide',
    title: 'The Complete Trump National Jupiter & Eagle Tree Buyer and Ownership Guide',
    shortTitle: 'Trump National Jupiter Guide',
    category: 'Private Golf Communities',
    edition: GUIDE_EDITION,
    fileName: 'trump-national-jupiter-eagle-tree-buyer-guide-2026.pdf',
    coverImage: '/images/reports/trump-national-guide-cover.webp',
    coverImageLarge: '/images/reports/trump-national-guide-cover-lg.webp',
    coverAlt: 'Cover of the Trump National Jupiter and Eagle Tree Buyer and Ownership Guide, 2026 Edition, from DO Homes Group',
    crmTag: 'Lead Magnet - Trump National Jupiter Guide',
    landingPage: MAGNET_LANDING_PAGES['trump-national-jupiter-guide'],
    ctaEyebrow: 'Free Buyer Guide',
    ctaHeadline: 'Trump National Jupiter & Eagle Tree Buyer and Ownership Guide',
    ctaDescription:
      'The community map, three home collections, membership questions, home care, golf, ownership costs, recent closed sales and competing communities.',
    ctaButtonLabel: 'Get the Guide',
    benefits: [
      'The map and the three home collections',
      'Optional membership and the questions to confirm',
      'Recent closed sales with their period and count',
    ],
    keyStats: [],
    subheadline:
      'A factual starting point for buyers and owners: what the association does, what the club decides separately, and what to verify before you sign. Independent of both.',
    metaTitle: 'Trump National Jupiter & Eagle Tree Buyer Guide | Free PDF',
    metaDescription:
      'Free guide to Eagle Tree at Trump National Jupiter: map, Villas, Residences and Estates, optional membership, home care, ownership costs and recent sales.',
    summaryHeading: 'One Place, Two Organizations',
    summary:
      'Eagle Tree is the 82-home residential community with its own property owners association. Trump National Golf Club Jupiter is the adjoining club, and joining it is optional. This guide keeps the two apart and lists what to ask each.',
    takeaways: [
      'The Villas, Residences and Estates differ in size, lot and street.',
      'Owning a home does not include club use; membership is separate and optional.',
      'Association services are described from its 2019 package and need current confirmation.',
      'Closed sales are shown with their period and count; the sample is small.',
      'No membership fee or association fee figures are printed. Ask for current schedules.',
    ],
    audienceColumns: [
      {
        heading: 'If You Are Buying',
        points: [
          'Choose the collection before you compare prices.',
          'Ask for the current association fee schedule and, if you want the club, membership terms.',
          'Check roof, openings, pool and design-review history for the exact home.',
        ],
      },
      {
        heading: 'If You Own There',
        points: [
          'See how recent closed sales divide between the collections.',
          'Gather permits, system records and association documents before listing.',
          'Ask us for a confidential valuation of your home.',
        ],
      },
    ],
    faqs: [
      { q: 'Is this guide published by the club or the association?', a: 'No. It is written by DO Homes Group, an independent real estate team that represents neither.' },
      { q: 'Does it list membership or association fees?', a: 'No. We do not print figures that may be out of date. We will help you request the current schedules.' },
      { q: 'How current is it?', a: 'Facts and sales were checked December 4, 2026. Rules, listings and prices change, so confirm anything that matters.' },
      { q: 'What happens after I download it?', a: 'The PDF downloads right away. One of us may follow up about your request. Phone calls and texts depend on the consent you give on the form.' },
    ],
    internalLinks: [
      { label: 'Trump National Jupiter & Eagle Tree Homes', href: '/communities/trump-national-jupiter' },
      { label: 'The Bear\u2019s Club', href: '/communities/bears-club' },
      { label: 'Admirals Cove', href: '/communities/admirals-cove' },
      { label: 'Frenchman\u2019s Creek', href: '/communities/frenchmans-creek' },
      { label: 'Jupiter Real Estate', href: '/communities/jupiter' },
    ],
    disclaimer:
      'For information only; not legal, tax, insurance or financial advice. DO Homes Group at Premier Brokers International is not affiliated with Trump National Golf Club Jupiter, any Trump or Ritz-Carlton company, or the Eagle Tree associations. Equal Housing Opportunity.',
    nextStep: {
      headline: 'You already have the guide',
      description: 'Ask us about a home, current membership questions or a confidential valuation.',
      label: 'Request a Private Consultation',
      href: '/communities/trump-national-jupiter#club-inquiry',
    },
    related: ['relocation-decision-guide', 'condo-due-diligence'],
    published: MAGNET_PUBLISHED['trump-national-jupiter-guide'],
  },
  // Community buyer guide. The PDF is typeset from lib/oldPalm, the same record
  // the community page renders. Kept last so it does not enter other magnets'
  // "also free" rails.
  'old-palm-guide': {
    key: 'old-palm-guide',
    id: 'old-palm-golf-club-buyer-membership-guide-2026',
    kind: 'guide',
    title: 'The Complete Old Palm Golf Club Buyer & Membership Guide',
    shortTitle: 'Old Palm Buyer Guide',
    category: 'Golf Club Communities',
    edition: GUIDE_EDITION,
    fileName: 'old-palm-golf-club-buyer-membership-guide-2026.pdf',
    coverImage: '/images/reports/old-palm-guide-cover.webp',
    coverImageLarge: '/images/reports/old-palm-guide-cover-lg.webp',
    coverAlt: 'Cover of The Complete Old Palm Golf Club Buyer and Membership Guide by DO Homes Group',
    crmTag: 'Lead Magnet - Old Palm Buyer Guide',
    landingPage: MAGNET_LANDING_PAGES['old-palm-guide'],
    ctaEyebrow: 'Free Old Palm Guide',
    ctaHeadline: 'Understand Old Palm Before You Tour It',
    ctaDescription:
      'The residential collections compared, a community map, golf and the new short course, the club rebuild, membership rules, ownership costs and the competing clubs.',
    ctaButtonLabel: 'Get the Old Palm Guide',
    benefits: [
      'Golf, Isle, Grand and Custom Estates side by side, with county lot counts and sizes',
      'How membership has worked, and the questions that decide what a property requires',
      'The charges to budget and the documents to request before you make an offer',
    ],
    keyStats: [
      { value: '4', label: 'Estate Collections' },
      { value: '314', label: 'County-Platted Homesites' },
      { value: '10', label: 'Clubs Compared' },
    ],
    subheadline:
      'An independent buyer’s guide to Old Palm Golf Club in Palm Beach Gardens, built from club, county and project-firm records.',
    metaTitle: 'Old Palm Golf Club Buyer & Membership Guide | Free PDF',
    metaDescription:
      'Free Old Palm Golf Club guide: neighborhoods compared, community map, golf and the new short course, renovations, membership rules, ownership costs and rival clubs.',
    summaryHeading: 'What the Guide Covers',
    summary:
      'Old Palm is a member-owned golf club community where what you must join depends on the property’s history, and where homes range from quarter-acre lots to estates on an acre or more. This guide sets out the collections, the golf and practice facilities, the recent rebuilding of the club, how membership has worked under the 2010 documents, what to budget and what to verify. It contains no initiation or dues figures: ask us for the current schedule.',
    takeaways: [
      'Membership requirements vary by a property’s chain of title; confirm them for the specific address.',
      'The county plats hold 314 residential lots; the figure 330 that circulates is a membership cap.',
      'A new nine-hole short course and rebuilt range were celebrated in late 2026.',
      'Club, association, district and tax charges come from different documents.',
      'Published sizes for the lifestyle center disagree, and so do several other figures online.',
    ],
    audienceColumns: [
      { heading: 'If You Are Buying', points: ['Settle the membership question before the contract deadlines run.', 'Compare collections by lot, frontage and the age of major systems.', 'Add every ownership charge for the address, not the community.'] },
      { heading: 'If You Own at Old Palm', points: ['Know what happens to your membership when you sell, and by when your buyer must act.', 'Gather permits, roof, glass and generator records before listing.', 'Ask us for recent closed sales in your collection.'] },
    ],
    faqs: [
      { q: 'Does the guide list initiation fees and dues?', a: 'No. Figures that circulate online are undated or disagree. Ask us and we will request the current schedule for the property you are considering.' },
      { q: 'Is it an official club publication?', a: 'No. DO Homes Group is independent of Old Palm Golf Club and its associations.' },
      { q: 'How current is it?', a: 'Facts were checked on December 4, 2026. Membership rules summarized come from the December 2010 offering plan and bylaws, which may have been amended.' },
    ],
    internalLinks: [
      { label: 'Old Palm Homes and Community Guide', href: '/communities/old-palm' },
      { label: 'Palm Beach Gardens Real Estate', href: '/communities/palm-beach-gardens' },
      { label: 'Panther National', href: '/communities/panther-national' },
      { label: 'The Bear’s Club', href: '/communities/bears-club' },
    ],
    disclaimer:
      'This guide is informational and is not legal, tax, insurance or financial advice. Club rules, fees, amenities and availability change. DO Homes Group is not affiliated with Old Palm Golf Club. Equal Housing Opportunity.',
    nextStep: {
      headline: 'You already have the Old Palm guide',
      description: 'Tell us the property or collection you are weighing and we will request the current membership and ownership information.',
      label: 'Ask About a Property',
      href: '/communities/old-palm#club-inquiry',
    },
    related: ['palm-beach-county-market-report', 'relocation-decision-guide'],
    published: MAGNET_PUBLISHED['old-palm-guide'],
  },
}

export const allLeadMagnets: LeadMagnet[] = Object.values(leadMagnets)

/** Every magnet that may be routed onto a page, linked, or listed in the sitemap. */
export const publishedLeadMagnets: LeadMagnet[] = allLeadMagnets.filter((m) => m.published)

export function getLeadMagnet(key: LeadMagnetKey): LeadMagnet {
  return leadMagnets[key]
}

/** Resolve a selection to the magnets it offers — one, or a pair for the picker. */
export function magnetsForSelection(selection: LeadMagnetSelection): LeadMagnet[] {
  return keysForSelection(selection).map((k) => leadMagnets[k])
}

/**
 * Landing-page-only fields. The browser never needs them: the pop-up, sticky
 * bar and CTAs show a magnet's card, not its landing page.
 */
const LANDING_ONLY = [
  'subheadline',
  'metaTitle',
  'metaDescription',
  'summary',
  'summaryHeading',
  'takeaways',
  'audienceColumns',
  'sections',
  'faqs',
  'internalLinks',
  'related',
] as const

/** What the browser gets for each magnet, via LeadMagnetProvider. */
export type ClientLeadMagnet = Omit<LeadMagnet, (typeof LANDING_ONLY)[number]>

export function toClientMagnet(m: LeadMagnet): ClientLeadMagnet {
  const copy: Record<string, unknown> = { ...m }
  for (const field of LANDING_ONLY) delete copy[field]
  return copy as ClientLeadMagnet
}

/** Every magnet, slimmed for the browser. Built once per request in the root layout. */
export function clientLeadMagnets(): Record<LeadMagnetKey, ClientLeadMagnet> {
  return Object.fromEntries(allLeadMagnets.map((m) => [m.key, toClientMagnet(m)])) as Record<
    LeadMagnetKey,
    ClientLeadMagnet
  >
}

/** API path that streams the PDF (tokenized — issued by /api/leads on success). */
export function magnetDownloadApiPath(key: LeadMagnetKey): string {
  return `/api/reports/${key}`
}

/** Up to `limit` other published magnets, for the "also available" rail. */
export function relatedMagnets(key: LeadMagnetKey, limit = 2): LeadMagnet[] {
  const preferred = leadMagnets[key].related
  if (preferred) {
    return preferred
      .map((k) => leadMagnets[k])
      .filter((m) => m.published && m.key !== key)
      .slice(0, limit)
  }
  return publishedLeadMagnets.filter((m) => m.key !== key).slice(0, limit)
}
