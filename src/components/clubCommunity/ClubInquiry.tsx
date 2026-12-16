'use client'

import { useEffect, useState } from 'react'
import ContactForm from '@/components/ContactForm'
import { CLUB_INQUIRY_TYPES, isClubInquiryType, type ClubInquiryType } from '@/lib/clubInquiry'
import { CLUB_INTERESTS } from '@/lib/clubInterests'

// Street sales is an owner's question, and the per-home cost check and the
// topics below belong to pages built around them; a page has to ask for any of
// these by name.
const BY_NAME_ONLY: ClubInquiryType[] = [
  'street-sales',
  'home-costs',
  'private-consultation',
  'closed-sales',
  'estate-valuation',
  'collection-comparison',
  'villas-interest',
  'residences-interest',
  'estates-interest',
  'buyer-guide',
  'village-comparison',
  'boating-guide',
  'condo-checklist',
  'hoa-breakdown',
  'home-valuation',
  'market-report',
  'recent-sales',
]
const DEFAULT_TYPES = (Object.keys(CLUB_INQUIRY_TYPES) as ClubInquiryType[]).filter((t) => !BY_NAME_ONLY.includes(t))
const NO_TYPES: ClubInquiryType[] = []

/**
 * The one inquiry form on a club-community page. A topic menu sits above the
 * site's standard contact form; any InquiryLink on the page preselects it. The
 * topic goes to Follow Up Boss as an inquiry type (see lib/clubInquiry), along
 * with the community name, the page URL and the usual tracking parameters.
 */
export default function ClubInquiry({
  community,
  defaultType = 'membership-fees',
  /** Topics offered, in menu order. Leave out any that do not apply to the community. */
  types = DEFAULT_TYPES,
  /** Replaces a topic's menu and button label, e.g. to name the community. */
  labels = {},
  /** Topics that ask for a street or property address. An InquiryLink with an address fills it in. */
  addressTypes = NO_TYPES,
  requiredAddressTypes = NO_TYPES,
  /** How the message box asks about a photo, after an InquiryLink with `askAboutPhotos`. */
  photoAsk,
  /** One-tap phrases offered with every topic, such as the community's residential collections. */
  choices,
  messagePrefix,
  interests: pickedInterests,
}: {
  community: string
  defaultType?: ClubInquiryType
  types?: ClubInquiryType[]
  labels?: Partial<Record<ClubInquiryType, string>>
  addressTypes?: ClubInquiryType[]
  /** Address topics that cannot be sent without one. Street sales always needs it. */
  requiredAddressTypes?: ClubInquiryType[]
  photoAsk?: { label: string; placeholder: string; suggestions: string[] }
  choices?: { label: string; suggestions: string[] }
  /** Passed to the form: a first line for the message, such as the clubs being compared. */
  messagePrefix?: string
  /**
   * Interest keys chosen in controls above this form, such as the estates hub's
   * community and lifestyle checkboxes. Used only on pages with no CLUB_INTERESTS
   * entry; the server whitelists them (lib/estates/leadTags).
   */
  interests?: Record<string, string>
}) {
  const [type, setType] = useState<ClubInquiryType>(defaultType)
  const [address, setAddress] = useState('')
  // The topic the photo question belongs to, once a reader has asked from the photos.
  const [photoType, setPhotoType] = useState<ClubInquiryType | null>(null)
  // Village, home type, golf and boating interest, on pages that ask for them.
  const interestFields = CLUB_INTERESTS[community]
  const [interests, setInterests] = useState<Record<string, string>>({})

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('[data-inquiry]')
      const wanted = link?.getAttribute('data-inquiry')
      if (isClubInquiryType(wanted) && types.includes(wanted)) {
        setType(wanted)
        setPhotoType(link?.hasAttribute('data-ask-photos') ? wanted : null)
        const about = link?.getAttribute('data-address')
        if (about) setAddress(about)
        const village = link?.getAttribute('data-village')
        if (village) setInterests((prev) => ({ ...prev, village }))
      }
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [types])

  const ask = photoType === type ? photoAsk : undefined

  const label = (t: ClubInquiryType) => labels[t] ?? CLUB_INQUIRY_TYPES[t].label

  return (
    <div>
      <label htmlFor="club-inquiry-topic" className="mb-1.5 block text-xs font-medium text-slate-600">
        What would you like?
      </label>
      <select
        id="club-inquiry-topic"
        value={type}
        onChange={(e) => isClubInquiryType(e.target.value) && setType(e.target.value)}
        className="mb-4 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-report-gold-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-report-gold-dark"
      >
        {types.map((t) => (
          <option key={t} value={t}>
            {label(t)}
          </option>
        ))}
      </select>
      {interestFields && (
        <div className="mb-4 grid gap-3 sm:grid-cols-2">
          {interestFields.map((f) => (
            <label key={f.key} className="block text-xs font-medium text-slate-600">
              {f.label} <span className="font-normal">(optional)</span>
              <select
                value={interests[f.key] ?? ''}
                onChange={(e) => setInterests((prev) => ({ ...prev, [f.key]: e.target.value }))}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-report-gold-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-report-gold-dark"
              >
                <option value="">No preference</option>
                {Object.entries(f.options).map(([value, text]) => (
                  <option key={value} value={value}>{text}</option>
                ))}
              </select>
            </label>
          ))}
        </div>
      )}
      <ContactForm
        interests={interestFields ? interests : pickedInterests}
        ctaPlacement="community-inline"
        pageName={community}
        idPrefix="club-inquiry"
        inquiryType={type}
        addressField={
          addressTypes.includes(type) ? { value: address, onChange: setAddress, required: type === 'street-sales' || type === 'estate-valuation' || requiredAddressTypes.includes(type) } : undefined
        }
        submitLabel={label(type)}
        messageLabel={ask?.label ?? choices?.label}
        messageSuggestions={ask?.suggestions ?? choices?.suggestions}
        messagePlaceholder={ask?.placeholder ?? CLUB_INQUIRY_TYPES[type].placeholder}
        messagePrefix={messagePrefix}
      />
    </div>
  )
}
