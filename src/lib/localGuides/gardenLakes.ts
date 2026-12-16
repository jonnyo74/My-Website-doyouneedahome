// Garden Lakes, Palm Beach Gardens, FL 33418. Team voice; John Oliver has lived here
// since April 2009. Copy follows docs/editorial-standards.md.
//
// Sources, open questions for John and everything left off the page on purpose:
// docs/garden-lakes-research.md. No dues or fee dollar amounts, ever.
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
  residentAuthor: true,
  citySlug: 'palm-beach-gardens',
  cityName: 'Palm Beach Gardens',
  locality: 'Palm Beach Gardens',
  postalCode: '33418',
  eyebrow: 'Palm Beach Gardens townhomes · John has lived here since 2009',
  h1: 'Garden Lakes Townhomes for Sale in Palm Beach Gardens',
  intro:
    'Garden Lakes is a neighborhood of 584 townhomes with lakes, a private courtyard at every home, and groceries about half a mile away. We know it well: John has called it home since April 2009. Here is what living here is like, what to ask before you buy, and what is for sale now.',
  meta: {
    title: 'Garden Lakes Townhomes for Sale, Palm Beach Gardens',
    description:
      'Explore Garden Lakes in Palm Beach Gardens: 584 townhomes with private courtyards, lakes and courts, plus homes for sale and local insight from a resident Realtor.',
  },
  dateModified: '2026-12-16',
  reviewedLabel: 'December 2026',
  hero: {
    src: '/images/garden-lakes/garden-lakes-rainbow-fountain.jpg',
    width: 2000,
    height: 1500,
    alt: 'A rainbow over a lake with a fountain in Garden Lakes, with trees and townhomes along the far bank',
    caption: 'A rainbow over one of the lakes in Garden Lakes.',
    credit: 'Photo by John Oliver',
    position: 'center 55%',
  },
  quickFacts: [
    { label: 'Homes', value: '584 townhomes, built in 1978' },
    { label: 'Floor plan', value: '1,596 square feet, two stories, 2½ baths' },
    { label: 'Outdoor space', value: 'A private courtyard with every home' },
    { label: 'Location', value: 'Near PGA Boulevard and Military Trail' },
  ],
  heroInquiry: { type: 'hoa-breakdown', label: 'Get our plain-English HOA breakdown' },
  inquiryTypes: ['hoa-breakdown'],
  listings: {
    scope: GARDEN_LAKES_SCOPE,
    noun: 'townhomes',
    areaNote:
      'These are listings the MLS files under Garden Lakes in Palm Beach Gardens. A new listing can take a little while to reach this feed.',
    intro: 'Townhomes for sale in Garden Lakes right now. There may be only a few at a time, so ask us to email you when the next one comes up.',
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
    'County records show 20 sales from December 2025 through summer 2026, from $349,000 to $450,000, with a middle price of $412,000. With one shared design, the differences usually come down to condition, updates and where the home sits.',
  sections: [
    {
      id: 'living',
      nav: 'Living here',
      eyebrow: 'The community',
      title: 'What it is like to live in Garden Lakes',
      photos: [
        {
          src: '/images/garden-lakes/garden-lakes-footbridge-sunset.jpg',
          width: 1600,
          height: 1200,
          alt: 'The wooden footbridge in Garden Lakes crossing a lake at sunset, under oak branches',
          caption: 'The footbridge at sunset.',
          credit: 'Photo by John Oliver',
        },
        {
          src: '/images/garden-lakes/garden-lakes-sunset-reflection.jpg',
          width: 1600,
          height: 1200,
          alt: 'A pink and orange sunset reflected in a still lake in Garden Lakes, with townhomes beyond',
          caption: 'Evening on the water.',
          credit: 'Photo by John Oliver',
        },
        {
          src: '/images/garden-lakes/garden-lakes-long-lake-fountain.jpg',
          width: 1600,
          height: 1200,
          alt: 'A tall fountain in a long lake at dusk, seen from a lawn',
          caption: 'A lake fountain at dusk.',
          credit: 'Photo by John Oliver',
        },
      ],
      paragraphs: [
        'Picture low townhome buildings set around parking courts, with lakes in between and a loop road that ties it all together. Each building holds four homes, so you have neighbors close by and a front door of your own.',
        'The courtyard is what many buyers remember. Every home has a private, fenced outdoor space for a morning coffee, a few potted plants or a place for the dog to stretch out. Many homes have a balcony too.',
        'Outside your door there is room to move. Walk past the lakes and their fountains, cross the footbridge, play pickleball or tennis, shoot baskets, or take the kids to the playground, which got new equipment in 2025.',
      ],
      points: [
        { title: 'Lakes', text: 'Several lakes with aerator fountains, and a footbridge.' },
        { title: 'Courts', text: 'Lighted tennis and pickleball courts, a basketball court and a handball and racquetball court.' },
        { title: 'Play and fitness', text: 'A playground with new equipment in 2025, plus outdoor fitness equipment.' },
        { title: 'No community pool', text: 'If a pool is on your must-have list, this is worth knowing before you fall for a floor plan.' },
      ],
    },
    {
      id: 'john',
      nav: 'A local perspective',
      eyebrow: 'From a neighbor',
      title: 'A Local Perspective on Garden Lakes',
      paragraphs: [
        'John Oliver moved to Palm Beach County in June 2007 and has lived in Garden Lakes since April 2009. He owns a townhome here, so the association, the rules and the approval process are things he deals with as an owner, and not only as an agent.',
        'That helps when you have the questions a listing does not answer: how the parking works, what the association looks after and what falls to you. Ask him. Christine Dekant, who has worked with buyers and sellers in Palm Beach County since 2012, works alongside him, so you have both of us on your search or your sale.',
      ],
    },
    {
      id: 'homes',
      nav: 'The homes',
      eyebrow: 'The townhomes',
      title: 'The homes: space, courtyards and condition',
      photos: [
        {
          src: '/images/garden-lakes/garden-lakes-townhome-on-lake.jpg',
          width: 1536,
          height: 1152,
          alt: 'A Garden Lakes townhome building across a lake: brown mansard roof, two upstairs balconies and a fenced courtyard',
          caption: 'Townhomes on the water, with the mansard roof, balconies and fenced courtyards.',
          credit: 'Photo by John Oliver',
        },
      ],
      paragraphs: [
        'These are roomy two-story townhomes. County records put every one at 1,596 square feet of living area with two full baths and a half bath, and all but one have two bedrooms. That shared design makes shopping simple: you are comparing condition, updates and setting more than floor plans. You may see a listing advertise a third bedroom. If so, ask how the extra room was created and whether the work was permitted and approved.',
        'These are fee-simple homes, which means you own the home and the ground under it. The association looks after the shared property. Each home has two assigned parking spaces.',
        'Because the homes date to 1978, two that look alike from the street can be very different inside. One may have a newer kitchen, baths and impact windows. Another may be close to original and priced with that in mind. When you tour, look at the age of the air conditioner, the electrical panel, the plumbing, and the windows and sliding doors.',
      ],
      points: [
        { title: 'Updated homes', text: 'Ask what was replaced, when, and whether the work was permitted and approved by the association.' },
        { title: 'Original homes', text: 'A lower price can leave room to make it yours. Get quotes for the big items before you commit.' },
        { title: 'Position in the building', text: 'End or middle, lake or parking court: it changes the light, the view and the price.' },
      ],
    },
    {
      id: 'location',
      nav: 'Location',
      eyebrow: 'Around you',
      title: 'Everyday life from Garden Lakes',
      photos: [
        {
          src: '/images/garden-lakes/garden-lakes-aerial.jpg',
          width: 2000,
          height: 1140,
          alt: 'Aerial photograph of Garden Lakes: four-unit townhome buildings around parking courts, a loop road, several lakes, courts near the center and a divided highway along the east side',
          caption: 'Garden Lakes from above.',
          credit: 'Aerial: Palm Beach County, 2026',
        },
      ],
      paragraphs: [
        'Errands are easy from here. The community sits just north of PGA Boulevard near Military Trail, with Garden Square Shops and its Publix on the corner and a CVS nearby.',
        'For an evening out or a longer shopping trip, The Gardens Mall and Legacy Place are about two miles east. The Gardens North County District Park is under two miles away, and the drive to the ocean at Juno Beach is about six miles.',
        'One thing to check for yourself: Interstate 95 runs along the east side of the neighborhood. It is handy for getting around, and if road noise matters to you, visit the home at rush hour and again in the evening.',
      ],
      table: {
        label: 'Drive times from Garden Lakes',
        head: ['Where you are going', 'About how far', 'About how long'],
        rows: [
          ['Publix', '0.5 mile', '3 minutes'],
          ['The Gardens Mall', '2 miles', '7 minutes'],
          ['North County District Park', '2 miles', '7 minutes'],
          ['Juno Beach', '6 miles', '13 minutes'],
          ['Palm Beach International Airport', '13 miles', '20 minutes'],
          ['Downtown West Palm Beach', '13 miles', '20 minutes'],
        ],
        note: 'Map estimates without traffic. Season and rush hour add time.',
      },
      links: [
        { label: 'What it is like living in Palm Beach Gardens', href: '/blog/what-its-really-like-living-in-palm-beach-gardens-florida' },
      ],
    },
    {
      id: 'history',
      nav: 'History',
      eyebrow: 'How it started',
      title: 'Built in 1978, when Palm Beach Gardens was young',
      paragraphs: [
        'All 584 townhomes carry the same year in the county records: 1978. Palm Beach Gardens had been a city for less than twenty years, having incorporated in 1959.',
        'The homes were not planned alone. The county still lists the plat as Garden Lakes and Garden Square Shops: the neighborhood and the shopping center on its corner, at Military Trail, drawn up together. The county dates the shops to 1979, a year after the homes.',
        'That old plan still shapes daily life. The Publix at Garden Square is about half a mile from the middle of the neighborhood, close enough for the quick trip you forgot to make on the way home.',
        'The governing documents have been rewritten over the years, so buyers should read the current set and not the originals.',
      ],
    },
    {
      id: 'ownership',
      nav: 'Before you buy',
      eyebrow: 'What to know',
      title: 'What the association does, and what is yours',
      paragraphs: [
        'When you compare Garden Lakes with other townhome communities, look closely at what the association payment includes. Here the association carries property insurance on parts of each building, including the roof. That changes what you need to buy yourself.',
        'The payment also goes to landscaping, irrigation, lake care, pest control, upkeep of the shared areas and savings for future repairs. It can be paid quarterly or monthly. Ask us, or the association, for the current amount.',
      ],
      table: {
        label: 'Who insures what in Garden Lakes',
        head: ['Item', 'Who insures it'],
        rows: [
          ['Roof and mansard (the sloped upper wall)', 'Association'],
          ['Structural walls and ceilings, unfinished', 'Association'],
          ['Balcony', 'Association'],
          ['Interior finishes and your belongings', 'You'],
          ['Doors, windows and sliding doors', 'You'],
          ['Fences', 'You'],
          ['Wiring and plumbing', 'You'],
        ],
        note: 'Have your insurance agent review the current declaration and master policy before you buy. Those documents draw the line for any particular home.',
      },
      points: [
        { title: 'You will need approval', text: 'Every purchase goes through an association application, which may include background and credit checks, and a welcome meeting. The association also has the right to step in and buy on the same terms.' },
        { title: 'Start early', text: 'Send in the application as soon as your contract is signed, and ask how long approval is taking so your closing date is realistic.' },
        { title: 'Pets', text: 'Up to two dogs, or two cats, or four birds, leashed outside.' },
        { title: 'Vehicles', text: 'Pickup trucks are welcome. Commercial vehicles may stay only while working, and cars parked on lawns or sidewalks are towed.' },
        { title: 'Changes outside', text: 'Fences, shutters and landscaping changes need association approval first.' },
        { title: 'Ask about special assessments', text: 'Ask whether any are approved or being discussed, and read the latest budget and meeting minutes.' },
      ],
      panels: [
        {
          title: 'Renting out a Garden Lakes home',
          points: [
            { title: 'Waiting period', text: 'Own the home for at least 6 months before leasing it.' },
            { title: 'Lease length', text: 'At least 6 months. No subleasing.' },
            { title: 'Occupants', text: 'No more than 4 unrelated adults.' },
            { title: 'Approval', text: 'Tenants need board approval and a background check. There is an application fee and a deposit; ask for the current amounts.' },
          ],
        },
        {
          title: 'Documents to ask for',
          paragraphs: [
            'The current amended and restated declaration, the rules, the latest budget and reserve study, recent meeting minutes and the insurance summary. The community was first declared in Palm Beach County Official Records Book 2847, and the buildings share a Declaration of Party Facilities for the walls and parts that neighbors have in common.',
            'The association has an on-site management office at 11511 Garden Lakes Circle. The speed limit is 25 mph on Garden Lakes Circle and 5 mph in the lanes.',
          ],
        },
      ],
      inquiry: { type: 'hoa-breakdown', label: 'Get our plain-English Garden Lakes HOA breakdown' },
    },
  ],
  sell: {
    title: 'Selling your Garden Lakes townhome? Start with a neighbor.',
    paragraphs: [
      'John owns here, and Christine brings her own years of Palm Beach County experience. We will tell you what your home is likely worth today, what is worth fixing first and how we would market it.',
    ],
    points: [
      { title: 'Honest pricing', text: 'Recent Garden Lakes sales, adjusted for condition, updates and where your home sits.' },
      { title: 'Show off the courtyard', text: 'Buyers choose these homes for the outdoor space, so we help yours look ready to enjoy.' },
      { title: 'Answers ready', text: 'Buyers ask about insurance and the association. We gather the documents before they ask.' },
      { title: 'Timing', text: 'Your buyer needs association approval, so we plan the closing date around it from day one.' },
    ],
  },
  related: [
    { label: 'Palm Beach Gardens homes and condos', href: '/communities/palm-beach-gardens' },
    { label: 'Sandalwood Estates', href: '/communities/sandalwood-estates', note: 'Another Palm Beach Gardens townhome community, about a mile and a half south' },
    { label: 'PGA National', href: '/communities/pga-national', note: 'Golf community with condos and townhomes' },
  ],
  reading: [
    { label: 'Best neighborhoods in Palm Beach Gardens', href: '/blog/best-neighborhoods-in-palm-beach-gardens-florida' },
    { label: 'Cost of living in Palm Beach Gardens', href: '/blog/cost-of-living-in-palm-beach-gardens-florida' },
    { label: 'Pros and cons of living in Palm Beach Gardens', href: '/blog/pros-and-cons-of-living-in-palm-beach-gardens-florida' },
  ],
  faqs: [
    { q: 'How big are Garden Lakes townhomes?', a: 'County records put all 584 at 1,596 square feet of living area, on two stories, with two full baths and a half bath. All but one are recorded with two bedrooms. Some listings advertise three, so ask how the extra room was created and whether it was permitted. Each home also has a private courtyard.' },
    {
      q: 'What does the Garden Lakes association payment cover?',
      a: 'Property insurance on parts of each building (roof, mansard, unfinished structural walls and ceilings, and balcony), landscaping, irrigation, lake care, pest control, shared-area upkeep and reserves. You insure your interior, belongings, doors, windows, sliders, fences, wiring and plumbing. Ask for the current amount before you buy.',
    },
    {
      q: 'Can I rent out my Garden Lakes townhome?',
      a: 'Yes, with rules. You must own it for 6 months first, leases run at least 6 months, no more than 4 unrelated adults may live there, subleasing is not allowed and tenants need board approval.',
    },
    { q: 'What are the pet rules in Garden Lakes?', a: 'Up to two dogs, or two cats, or four birds per home, leashed outside.' },
    { q: 'Does Garden Lakes have a pool?', a: 'No. Residents have the lakes and footbridge, tennis and pickleball, basketball, a handball and racquetball court, a playground and outdoor fitness equipment.' },
    {
      q: 'Do I need association approval to buy here?',
      a: 'Yes. Every buyer applies to the association, which may run background and credit checks, and attends a welcome meeting. Ask how long approval is currently taking and plan your closing around it.',
    },
  ],
  sources: [
    { label: 'Palm Beach County Property Appraiser (year built, home size, sales)', url: 'https://pbcpao.gov/' },
    { label: 'Palm Beach County Clerk official records (declaration)', url: 'https://erec.mypalmbeachclerk.com/' },
    { label: 'City of Palm Beach Gardens', url: 'https://www.pbgfl.gov/' },
  ],
  disclaimer:
    'Association details come from the Garden Lakes Homeowners Association, Inc. documents and can change, so review the current set for any home you are considering. Home facts come from Palm Beach County records and listings come from the MLS. John Oliver is a Realtor and an owner in Garden Lakes. This page is general information, not legal, tax or insurance advice.',
}
