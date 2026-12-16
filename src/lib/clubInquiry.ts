// Inquiry types for club-community pages. The browser sends only the KEY; the
// server looks the labels up here, so untrusted input never becomes a CRM tag.
// Shared by the form (client), /api/contact-requests (server) and the tests.

export const CLUB_INQUIRY_TYPES = {
  'membership-fees': {
    /** Option text in the form, and the button label on CTAs that preselect it. */
    label: 'Request Current Membership Fees',
    /** Classification in the CRM, after the community name: "Admirals Cove — Membership Information". */
    crmLabel: 'Membership Information',
    /** A stable, community-independent tag an automation can key on. */
    tag: 'Membership Fee Request',
    placeholder: 'Which membership category are you considering, and which home or price range?',
  },
  'membership-check': {
    label: 'Check Membership for a Specific Home',
    crmLabel: 'Membership Check for a Home',
    tag: 'Membership Check Request',
    placeholder: 'The address or listing link, and the membership category you want (for example, Full Golf).',
  },
  'ownership-costs': {
    label: 'Request Current Ownership Costs',
    crmLabel: 'Ownership Costs',
    tag: 'Ownership Cost Request',
    placeholder: 'The home or home type you are weighing. We will gather club, association, tax and insurance figures for it.',
  },
  'boat-fit': {
    label: 'Find a Waterfront Home That Fits Your Boat',
    crmLabel: 'Boat Fit Search',
    tag: 'Boat Fit Search',
    placeholder: 'Your boat: length overall, beam, draft and height above the water. Lift or in the water?',
  },
  'private-showing': {
    label: 'Request a Private Showing',
    crmLabel: 'Private Showing',
    tag: 'Showing Request',
    placeholder: 'The address or listing link (or several), and the days that suit you.',
  },
  'listing-alerts': {
    label: 'Receive New Listings',
    crmLabel: 'Listing Alerts',
    tag: 'Listing Alert Request',
    placeholder: 'Home type, price range and anything the home must have.',
  },
  'street-sales': {
    label: 'What Have Homes on My Street Sold For?',
    crmLabel: 'Street Sales Request (Owner)',
    tag: 'Street Sales Request',
    placeholder: 'Anything we should know about your home: plan, lot setting, updates, and your timing.',
  },
  'club-options': {
    label: 'Discuss Your Country Club Options',
    crmLabel: 'Club Comparison',
    tag: 'Club Comparison Request',
    placeholder: 'What matters most: golf, the boat, the price, the membership terms?',
  },
  'current-inventory': {
    label: 'Request Current Homes & Homesites',
    crmLabel: 'Homes and Homesites',
    tag: 'Current Inventory Request',
    placeholder: 'Resale, developer Estate Home or custom homesite? Add a price range, timing, or a lot or street number.',
  },
  'membership-ownership': {
    label: 'Get Membership & Ownership Costs',
    crmLabel: 'Membership and Ownership Costs',
    tag: 'Membership Ownership Cost Request',
    placeholder: 'The address or lot you are weighing, and how you would use the club.',
  },
  'home-costs': {
    label: 'Check Costs for a Specific Home',
    crmLabel: 'Costs for a Specific Home',
    tag: 'Home Cost Check Request',
    placeholder: 'The address or listing link, and how you would use the club.',
  },
  'neighborhood-match': {
    label: 'Help Me Choose a Neighborhood',
    crmLabel: 'Neighborhood Match',
    tag: 'Neighborhood Match Request',
    placeholder: 'Home type, budget, lake or golf, how often you will play, and any neighborhoods you already like.',
  },
  'private-tour': {
    label: 'Arrange a Private Tour',
    crmLabel: 'Private Tour',
    tag: 'Showing Request',
    placeholder: 'What you want to see, and the days that suit you.',
  },
  'recent-sales': {
    label: 'Request Recent Community Sales',
    crmLabel: 'Recent Sales Request',
    tag: 'Recent Sales Request',
    placeholder: 'Home type, size or street you are comparing, and your timing.',
  },
  'private-consultation': {
    label: 'Request a Private Consultation',
    crmLabel: 'Private Consultation',
    tag: 'Private Consultation Request',
    placeholder: 'Buying, selling or comparing? Tell us what you are weighing and your timing.',
  },
  'closed-sales': {
    label: 'Request Recent Closed Sales',
    crmLabel: 'Closed Sales Request',
    tag: 'Closed Sales Request',
    placeholder: 'The residence type, street or price range you want sales for.',
  },
  'market-report': {
    label: 'Request a Market Report',
    crmLabel: 'Market Report',
    tag: 'Market Report Request',
    placeholder: 'The home type, street or price range you want recent sales and current competition for.',
  },
  'estate-valuation': {
    label: 'Request a Confidential Estate Valuation',
    crmLabel: 'Estate Valuation (Owner)',
    tag: 'Estate Valuation Request',
    placeholder: 'Anything we should know about your home: residence type, updates and timing.',
  },
  'collection-comparison': {
    label: 'Compare the Home Collections',
    crmLabel: 'Collection Comparison',
    tag: 'Collection Comparison Request',
    placeholder: 'How you will use the home, the size you need and your price range.',
  },
  'villas-interest': {
    label: 'Ask About the Villas',
    crmLabel: 'Villas Interest',
    tag: 'Collection Inquiry',
    placeholder: 'Timing, price range and anything a villa must have.',
  },
  'residences-interest': {
    label: 'Ask About the Residences',
    crmLabel: 'Residences Interest',
    tag: 'Collection Inquiry',
    placeholder: 'Timing, price range and anything a residence must have.',
  },
  'estates-interest': {
    label: 'Ask About the Estates',
    crmLabel: 'Estates Interest',
    tag: 'Collection Inquiry',
    placeholder: 'Timing, price range and anything an estate home must have.',
  },
  'buyer-guide': {
    label: 'Get the Buyer Guide',
    crmLabel: 'Buyer Guide',
    tag: 'Buyer Guide Request',
    placeholder: 'What you are looking for, your timing and anything the home must have.',
  },
  'village-comparison': {
    label: 'Request a Village Comparison',
    crmLabel: 'Village Comparison',
    tag: 'Village Comparison Request',
    placeholder: 'The villages you are weighing, your price range and how you would use the home.',
  },
  'boating-guide': {
    label: 'Request the Waterfront & Boating Guide',
    crmLabel: 'Waterfront and Boating Guide',
    tag: 'Boating Guide Request',
    placeholder: 'Your boat, if you have one, and what you want from the water.',
  },
  'condo-checklist': {
    label: 'Request the Condo Buyer Checklist',
    crmLabel: 'Condo Buyer Checklist',
    tag: 'Condo Checklist Request',
    placeholder: 'The building, village or unit you are looking at.',
  },
  'hoa-breakdown': {
    label: 'Get My Plain-English HOA Breakdown',
    crmLabel: 'HOA Breakdown',
    tag: 'HOA Breakdown Request',
    placeholder: 'The home you are weighing, or whether you own here or are thinking of buying, and your timing.',
  },
  'home-valuation': {
    label: 'Request a Home Valuation',
    crmLabel: 'Home Valuation (Owner)',
    tag: 'Home Valuation Request',
    placeholder: 'Your plan, setting, updates and timing.',
  },
} as const

export type ClubInquiryType = keyof typeof CLUB_INQUIRY_TYPES

export function isClubInquiryType(v: unknown): v is ClubInquiryType {
  return typeof v === 'string' && Object.prototype.hasOwnProperty.call(CLUB_INQUIRY_TYPES, v)
}

/** "Admirals Cove — Membership Information" */
export function inquiryClassification(pageName: string | undefined, type: ClubInquiryType): string {
  const label = CLUB_INQUIRY_TYPES[type].crmLabel
  return pageName ? `${pageName} — ${label}` : label
}
