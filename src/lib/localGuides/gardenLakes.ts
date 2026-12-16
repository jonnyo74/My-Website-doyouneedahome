// Garden Lakes, Palm Beach Gardens, FL 33418. Written in John Oliver's voice: he owns
// and lives in Garden Lakes. Every fact below comes from the Garden Lakes Homeowners
// Association, Inc. documents John holds (declaration, rules, the 2025 reserve study's
// component list, the 2025-26 budget and the proposed 2026-27 budget), plus the MLS feed.
//
// Anything not in those documents is a visible "[TODO: ...]" marker for John's review
// (year built, sales figures, drive times, approval timeline, school assignments). They are
// listed in docs/garden-lakes-research.md and must be resolved before this page merges.
//
// Kept OFF the public page on purpose, because they power the gated HOA breakdown: reserve
// funding percentage, special-assessment recommendations, reserve balances, delinquency or
// collections figures, board names, conflict-of-interest forms, audit letters and anything
// from the owner tracker.
//
// MLS scope (probed 2026-12-15): "Garden Lakes" resolves as both a community and a
// subdivision in Palm Beach Gardens. Active and sold rows were all ZIP 33418 on numbered
// "Lane" streets, so both names are kept.

import type { AbacoaScope, ScopeLocation } from '../abacoaScopes.ts'
import { guideSearchUrl } from './search.ts'
import type { LocalGuide } from './types.ts'

export const GARDEN_LAKES_LOCATIONS: ScopeLocation[] = [
  { community: 'Garden Lakes', city: 'Palm Beach Gardens', state: 'FL' },
  { subdivision: 'Garden Lakes', city: 'Palm Beach Gardens', state: 'FL' },
]

export const GARDEN_LAKES_SCOPE: AbacoaScope = {
  slug: 'garden-lakes',
  name: 'Garden Lakes',
  kind: 'hub',
  status: 'verified',
  cities: ['PALM BEACH GARDENS'],
  area: 'Palm Beach Gardens',
  locations: GARDEN_LAKES_LOCATIONS,
  evidence: [
    '2026-12-15: community and subdivision "Garden Lakes" together returned 4 active and 31 sold rows, every one ZIP 33418 on a numbered Lane street. No boundary line is applied; the MLS names do the scoping.',
  ],
}

export const GARDEN_LAKES: LocalGuide = {
  slug: 'garden-lakes',
  name: 'Garden Lakes',
  citySlug: 'palm-beach-gardens',
  cityName: 'Palm Beach Gardens',
  locality: 'Palm Beach Gardens',
  postalCode: '33418',
  eyebrow: 'Palm Beach Gardens townhomes · Written by a resident Realtor',
  h1: 'Garden Lakes Townhomes for Sale in Palm Beach Gardens',
  intro:
    'Affordable fee-simple townhome living in Palm Beach Gardens, written by a Realtor who lives here. I own a townhome in Garden Lakes, one of 584 in the community, so what follows is the HOA, the rules and the costs the way an owner sees them, not a brochure.',
  meta: {
    title: 'Garden Lakes Palm Beach Gardens Townhomes | HOA Fees & Rules',
    description:
      'Garden Lakes townhomes for sale in Palm Beach Gardens 33418: 584 fee-simple homes, HOA fees, what the master insurance covers, buying approval and leasing rules.',
  },
  dateModified: '2026-12-15',
  reviewedLabel: 'December 2026',
  hero: {
    src: '/images/garden-lakes/garden-lakes-aerial.jpg',
    width: 2000,
    height: 1140,
    alt: 'Aerial photograph of Garden Lakes in Palm Beach Gardens: four-unit townhome buildings around parking courts, a loop road, several lakes, and blue tennis and pickleball courts near the center, with a divided highway along the east side',
    caption: 'Garden Lakes from above: the lakes, the courts near the center and the loop road around the community.',
    credit: 'Aerial: Palm Beach County, 2026',
    position: 'center 50%',
  },
  quickFacts: [
    { label: 'Homes', value: '584 fee-simple townhomes' },
    { label: 'Type', value: 'Four-unit buildings, a private courtyard with each home' },
    { label: 'HOA fee', value: '$654.45 a quarter, about $218 a month (2025–26)' },
    { label: 'Pets', value: 'Up to 2 dogs, or 2 cats, or 4 birds' },
    { label: 'Minimum lease', value: '6 months, after owning 6 months' },
    { label: 'ZIP', value: '33418, Palm Beach Gardens' },
  ],
  heroInquiry: { type: 'hoa-breakdown', label: 'Get my plain-English HOA breakdown' },
  inquiryTypes: ['hoa-breakdown'],
  listings: {
    scope: GARDEN_LAKES_SCOPE,
    noun: 'townhomes',
    areaNote:
      'These are listings the MLS files under Garden Lakes in Palm Beach Gardens. A new listing can take a little while to reach this feed.',
    intro: 'Townhomes currently listed in Garden Lakes. With 584 homes there may be only a few for sale at a time, or none.',
  },
  searches: [
    { label: 'All Garden Lakes townhomes for sale', href: guideSearchUrl('Palm Beach Gardens', GARDEN_LAKES_LOCATIONS) },
  ],
  sold: {
    id: 'garden-lakes',
    name: 'Garden Lakes',
    locations: GARDEN_LAKES_LOCATIONS,
    propertyTypes: [],
    fullSearchUrl: guideSearchUrl('Palm Beach Gardens', GARDEN_LAKES_LOCATIONS, { sold: true }),
  },
  soldNoun: 'townhomes',
  soldNote:
    'Compare condition, updates and which unit in the four-unit building a home is. [TODO: add a short sales summary (count, price range, median days on market) from the MLS once pulled.]',
  sections: [
    {
      id: 'living',
      nav: 'Living here',
      eyebrow: 'The community',
      title: 'Living in Garden Lakes',
      paragraphs: [
        'Garden Lakes is 584 fee-simple townhomes in Palm Beach Gardens, 33418. You own the home and the lot under it, and the Garden Lakes Homeowners Association, Inc. looks after the shared property. The buildings are quad-style: each one holds four townhouse units, kept separate by a Declaration of Party Facilities.',
        'Every home has a private courtyard, and many have balconies. Each unit gets two assigned parking spaces. The association has an on-site management office at 11511 Garden Lakes Circle.',
        'The speed limit on Garden Lakes Circle is 25 mph, enforced by the Palm Beach Gardens Police, and it is 5 mph in the lanes.',
        'The community was first declared under Official Records Book 2847 in Palm Beach County. The declaration has since been merged, amended and restated, so the current governing documents are the ones to read, not the original. [TODO: year built. Verify on the Palm Beach County Property Appraiser before stating it.] [TODO: confirm municipality on the Property Appraiser record (municipality code 52 is the City of Palm Beach Gardens).]',
      ],
      points: [
        { title: 'Lakes', text: 'Lakes with aerator fountains, and a footbridge.' },
        { title: 'Courts', text: 'Tennis and pickleball courts with court lighting, a basketball court and a handball and racquetball court.' },
        { title: 'Playground', text: 'A playground with new equipment installed in 2025, plus outdoor fitness equipment.' },
        { title: 'Mail', text: 'Centralized mailbox kiosks.' },
        { title: 'Pets', text: 'Up to 2 dogs, or 2 cats, or 4 birds per home, leashed outside.' },
        { title: 'Vehicles', text: 'Pickup trucks are allowed. Commercial vehicles are allowed only while working. No parking on lawns or sidewalks, and those cars get towed.' },
        { title: 'Exterior changes', text: 'Fences, shutters and landscaping changes need approval from the association’s architectural review committee (ARC) first.' },
        { title: 'No pool', text: 'Garden Lakes does not have a community pool. If a pool matters to you, this is not the community for it.' },
      ],
      photos: [
        {
          src: '',
          width: 1600,
          height: 1200,
          alt: 'TODO: John to supply. The lakes, aerator fountains and footbridge.',
          caption: 'Placeholder: lakes and footbridge.',
          credit: 'John Oliver (to be supplied)',
          placeholder: true,
        },
        {
          src: '',
          width: 1600,
          height: 1200,
          alt: 'TODO: John to supply. A private courtyard or balcony on a Garden Lakes townhome.',
          caption: 'Placeholder: courtyard or balcony.',
          credit: 'John Oliver (to be supplied)',
          placeholder: true,
        },
        {
          src: '',
          width: 1600,
          height: 1200,
          alt: 'TODO: John to supply. The tennis and pickleball courts or the new playground.',
          caption: 'Placeholder: courts or playground.',
          credit: 'John Oliver (to be supplied)',
          placeholder: true,
        },
      ],
    },
    {
      id: 'hoa-fee',
      nav: 'HOA fee',
      eyebrow: 'The real number',
      title: 'What the Garden Lakes HOA fee covers',
      paragraphs: [
        'The fee is $654.45 per quarter for 2025–26, which works out to about $218 a month. The 2026–27 budget carries $664.45 per quarter, about $221 a month. [TODO: confirm the 2026–27 budget was adopted at that figure, and which fee year is current.] Fees are billed quarterly (January, April, July and October), or you can pay monthly.',
        'Here is the part I think matters most. The master property insurance on each building sits inside that fee. The association insures the roof, the mansard, the structural (unfinished) walls and ceilings, and the balcony. Roof and structure are the big-ticket pieces of a home, and in Garden Lakes they are on the association’s policy, not yours.',
        'You still insure what is inside and what you control: the interior, your contents, the doors, windows and sliders, fences, and the wiring and plumbing. That is a walls-in policy. Before you buy, ask your insurance agent to quote it against the declaration, because that is the document that draws the line.',
        'Beyond insurance, the fee also pays for landscaping, irrigation, lake maintenance, pest control, common-area upkeep and reserves.',
      ],
      table: {
        label: 'Who insures what in Garden Lakes',
        head: ['Item', 'Who insures it'],
        rows: [
          ['Roof and mansard', 'Association, on the master policy'],
          ['Structural (unfinished) walls and ceilings', 'Association, on the master policy'],
          ['Balcony', 'Association, on the master policy'],
          ['Interior and your contents', 'You'],
          ['Doors, windows and sliders', 'You'],
          ['Fences', 'You'],
          ['Wiring and plumbing', 'You'],
        ],
        note: 'From the association’s governing documents. Confirm the exact line for any unit in the current declaration and with your insurance agent.',
      },
      inquiry: { type: 'hoa-breakdown', label: 'Get my plain-English Garden Lakes HOA breakdown' },
      note: 'The breakdown walks through the reserve study, the budget and the insurance split in plain English, so you know what you are signing up for.',
    },
    {
      id: 'buying',
      nav: 'Buying',
      eyebrow: 'Before you offer',
      title: 'Buying in Garden Lakes: the approval step',
      paragraphs: [
        'Every purchase in Garden Lakes needs the association’s application and approval. A Certificate of Approval has to be attached to the deed. The board may run background and credit checks, and it holds a right of first refusal. Buyers also attend a welcome meeting.',
        'Build that into your contract timeline and your financing plan. A buyer who applies late, or whose application is incomplete, is the buyer who ends up asking for an extension. [TODO: typical approval timeline, in business days.] [TODO: application fee and the documents the application asks for.] [TODO: when the welcome meeting happens relative to closing.]',
      ],
      points: [
        { title: 'Apply early', text: 'Start the association application as soon as your contract is signed, so approval does not become the thing that holds up your closing.' },
        { title: 'Expect screening', text: 'The board may run background and credit checks. Know what they will see before they see it.' },
        { title: 'Right of first refusal', text: 'The association holds one on every purchase. Ask me how that plays out in a real contract.' },
        { title: 'Read the documents', text: 'The current declaration, the rules and the latest budget. The original declaration was merged, amended and restated, so make sure you have the restated one.' },
      ],
    },
    {
      id: 'leasing',
      nav: 'Investors and leasing',
      eyebrow: 'Rules, stated straight',
      title: 'Investors and leasing in Garden Lakes',
      paragraphs: [
        'Garden Lakes allows leasing, with firm rules. If you are buying to rent, run your numbers against these before anything else.',
      ],
      table: {
        label: 'Garden Lakes leasing rules',
        head: ['Rule', 'What it says'],
        rows: [
          ['Before you can lease', 'You must own the home at least 6 months'],
          ['Minimum lease term', '6 months'],
          ['Occupancy', 'Maximum 4 unrelated adults'],
          ['Subleasing', 'Not allowed'],
          ['Tenant approval', 'Board approval, with background checks'],
          ['Fees', '$100 application fee and a $250 tenant deposit'],
        ],
        note: 'From the association’s governing documents. Rules and fees change; get the current documents before you buy.',
      },
    },
    {
      id: 'location',
      nav: 'Location',
      eyebrow: 'The area',
      title: 'Where Garden Lakes sits',
      paragraphs: [
        'Garden Lakes is in Palm Beach Gardens, ZIP 33418. [TODO: add drive times and nearby details only from data you have measured or pulled. Do not fill these in from memory.]',
      ],
      table: {
        label: 'Drive times from Garden Lakes',
        head: ['Destination', 'Drive time'],
        rows: [
          ['The Gardens Mall', '[TODO]'],
          ['Interstate 95', '[TODO]'],
          ['PGA Boulevard', '[TODO]'],
          ['The beaches', '[TODO]'],
        ],
      },
      links: [
        { label: 'City of Palm Beach Gardens', href: 'https://www.pbgfl.gov/' },
        { label: 'What it is like living in Palm Beach Gardens', href: '/blog/what-its-really-like-living-in-palm-beach-gardens-florida' },
      ],
    },
  ],
  sell: {
    title: 'Thinking of selling in Garden Lakes? I’m your neighbor.',
    paragraphs: [
      'I own here, so I know how a Garden Lakes sale really runs: the association approval a buyer has to clear, the right of first refusal, and the insurance questions buyers ask about the master policy. I will tell you what your home is worth and how I would sell it.',
    ],
    points: [
      { title: 'Association documents', text: 'The current declaration, rules, budget and the fee schedule, ready for the buyer and the approval application.' },
      { title: 'The insurance story', text: 'Buyers care that the roof and structure are on the association’s master policy. I explain it plainly so it works for you.' },
      { title: 'Approval timing', text: 'A buyer’s association approval is part of every sale, so we plan the timeline around it from day one.' },
      { title: 'Comparable sales', text: 'Recent Garden Lakes sales, adjusted for condition, updates and the unit’s position in its building.' },
    ],
  },
  related: [
    { label: 'Palm Beach Gardens homes and condos', href: '/communities/palm-beach-gardens' },
    { label: 'Sandalwood Estates', href: '/communities/sandalwood-estates', note: 'Another Palm Beach Gardens townhome community' },
    { label: 'PGA National', href: '/communities/pga-national', note: 'Golf community with condos and townhomes in Palm Beach Gardens' },
  ],
  reading: [
    { label: 'Best neighborhoods in Palm Beach Gardens', href: '/blog/best-neighborhoods-in-palm-beach-gardens-florida' },
    { label: 'Cost of living in Palm Beach Gardens', href: '/blog/cost-of-living-in-palm-beach-gardens-florida' },
    { label: 'Pros and cons of living in Palm Beach Gardens', href: '/blog/pros-and-cons-of-living-in-palm-beach-gardens-florida' },
  ],
  faqs: [
    {
      q: 'How much is the Garden Lakes HOA fee?',
      a: 'The fee is $654.45 per quarter for 2025–26, about $218 a month. The 2026–27 budget carries $664.45 per quarter, about $221 a month. Fees are billed quarterly in January, April, July and October, or can be paid monthly. [TODO: confirm the 2026–27 budget was adopted.]',
    },
    {
      q: 'What does the Garden Lakes HOA fee cover?',
      a: 'It covers the master property insurance on each building (roof, mansard, structural unfinished walls and ceilings, and balcony), plus landscaping, irrigation, lake maintenance, pest control, common-area upkeep and reserves. Owners insure their own interior, contents, doors, windows, sliders, fences, wiring and plumbing.',
    },
    {
      q: 'Can I rent out my Garden Lakes townhome?',
      a: 'Yes, with rules. You must own the home for 6 months before leasing. The minimum lease is 6 months, a maximum of 4 unrelated adults may live there, and subleasing is not allowed. Tenants need board approval and a background check, with a $100 application fee and a $250 tenant deposit.',
    },
    {
      q: 'What are the pet rules in Garden Lakes?',
      a: 'Up to 2 dogs, or 2 cats, or 4 birds per home, and pets must be leashed outside.',
    },
    {
      q: 'Can I park a pickup truck in Garden Lakes?',
      a: 'Yes, pickup trucks are allowed. Commercial vehicles are allowed only while working, and there is no parking on lawns or sidewalks; vehicles parked there are towed. Each unit has two assigned parking spaces.',
    },
    {
      q: 'Does Garden Lakes have a pool?',
      a: 'No. Garden Lakes does not have a community pool. The shared amenities are the lakes with aerator fountains and a footbridge, tennis and pickleball courts, a basketball court, a handball and racquetball court, a playground and outdoor fitness equipment.',
    },
    {
      q: 'How long does buying approval take in Garden Lakes?',
      a: 'Every purchase needs the association’s application and approval, and a Certificate of Approval is attached to the deed. The board may run background and credit checks and holds a right of first refusal, and buyers attend a welcome meeting. [TODO: typical approval timeline.]',
    },
    {
      q: 'Who manages the Garden Lakes HOA?',
      a: 'Garden Lakes Homeowners Association, Inc. runs the community from an on-site management office at 11511 Garden Lakes Circle. [TODO: add the management company name, phone and hours if you want them on the page.]',
    },
  ],
  sources: [
    { label: 'Palm Beach County Property Appraiser', url: 'https://pbcpao.gov/' },
    { label: 'Palm Beach County Clerk official records (declaration, Official Records Book 2847)', url: 'https://erec.mypalmbeachclerk.com/' },
    { label: 'City of Palm Beach Gardens', url: 'https://www.pbgfl.gov/' },
  ],
  disclaimer:
    'Fees, rules and approval requirements are from the Garden Lakes Homeowners Association, Inc. governing documents and budgets and are set by the association; they change, so review the current documents for any home you are considering. Listings and sales come from the MLS feed. I am a Realtor and an owner in Garden Lakes, and this page is general information, not legal, tax or insurance advice.',
}
