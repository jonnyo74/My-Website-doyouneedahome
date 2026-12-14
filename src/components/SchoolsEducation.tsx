import ExtLink from '@/components/ExtLink'
import SchoolsClickTracker from '@/components/SchoolsClickTracker'
import Link from 'next/link'
import { DISTRICTS, greatSchoolsUrl, privateDirectoryHref, schoolsPlace, type SchoolsPlace } from '@/lib/schools'

/**
 * The one Schools & Education section for every community page.
 *
 * Two ordinary outbound links, one link to this site's private school directory
 * (opened at the area the page is in), and a disclaimer. It names no school,
 * assigns no school to a property, and says nothing about quality, so there is
 * nothing to keep current and nothing to steer a reader by. Do not add school names, grades,
 * ratings, rankings or "zoned to" language here or anywhere else on a community
 * page: docs/schools-education.md says why.
 *
 * Idempotent by construction: the section has a fixed id, and
 * scripts/check-schools-section.mjs fails the build if any page renders it
 * other than exactly once.
 */
export const SCHOOLS_SECTION_ID = 'schools-education'

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

function GradCapIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 9.5 12 5l10 4.5L12 14 2 9.5Z" />
      <path d="M6 11.6v4.4c0 1.2 2.7 2.6 6 2.6s6-1.4 6-2.6v-4.4" />
      <path d="M22 9.5V15" />
    </svg>
  )
}

function MapPinIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  )
}

function SchoolBuildingIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21h18" />
      <path d="M5 21V10l7-4 7 4v11" />
      <path d="M12 3v3" />
      <path d="M12 3h3v1.6h-3" />
      <path d="M10 21v-4h4v4" />
      <path d="M8.5 12.5h1M14.5 12.5h1" />
    </svg>
  )
}

const cardCls = 'flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-card sm:p-6'
const iconCls = 'flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-amber-50 text-report-gold-text'
const linkCls =
  'mt-4 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-gold-600 underline-offset-4 hover:text-gold-700 hover:underline focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-600'

function Body({ place, slug }: { place: SchoolsPlace; slug: string }) {
  const district = DISTRICTS[place.district]
  const also = place.alsoCheck ? DISTRICTS[place.alsoCheck] : undefined
  const gsLabel = place.greatSchools ? `Explore ${place.label} schools on GreatSchools.org` : 'Explore Florida schools on GreatSchools.org'

  return (
    <>
      <h2 id={`${SCHOOLS_SECTION_ID}-heading`} className="font-serif text-2xl font-semibold leading-tight text-slate-900 sm:text-3xl">
        Schools &amp; Education
      </h2>
      <p className="mt-3 max-w-3xl leading-7 text-slate-600">
        Research nearby public, private and charter schools, educational programs and school information using the independent resources below.
      </p>

      {/* Container query, not viewport: the inline variant sits in a narrower column.
          Stacked under 32rem, two plus one full-width card to 42rem, three across above. */}
      <div className="@container mt-6">
      <div className="grid gap-4 @lg:grid-cols-2 @2xl:grid-cols-3">
        <div className={cardCls}>
          <div className="flex flex-1 items-start gap-4">
            <span className={iconCls}><GradCapIcon /></span>
            <div>
              <h3 className="font-serif text-lg font-semibold text-slate-900">GreatSchools.org</h3>
              <p className="mt-1.5 text-sm leading-6 text-slate-600">
                Independent school research, parent reviews and educational information for the surrounding area.
              </p>
            </div>
          </div>
          <ExtLink href={greatSchoolsUrl(place)} {...ext} className={linkCls} data-schools-link="greatschools" data-schools-slug={slug}>
            {gsLabel}
            <span aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </ExtLink>
        </div>

        <div className={cardCls}>
          <div className="flex flex-1 items-start gap-4">
            <span className={iconCls}><MapPinIcon /></span>
            <div>
              <h3 className="font-serif text-lg font-semibold text-slate-900">Official School District Locator</h3>
              <p className="mt-1.5 text-sm leading-6 text-slate-600">
                Official, address-specific verification of public school attendance boundaries, directly from the school district.
              </p>
            </div>
          </div>
          <ExtLink href={district.locatorUrl} {...ext} className={linkCls} data-schools-link="district-locator" data-schools-slug={slug}>
            Check an address with the {district.name}
            <span aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </ExtLink>
          {also && (
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Near the county line? The district follows where the property sits, not its mailing address.{' '}
              <ExtLink href={also.locatorUrl} {...ext} data-schools-link="district-locator-adjacent" data-schools-slug={slug} className="font-semibold text-gold-600 underline underline-offset-4 hover:text-gold-700">
                {also.name} locator<span className="sr-only"> (opens in a new tab)</span>
              </ExtLink>
            </p>
          )}
        </div>

        {/* Two columns in a mid-width column put this card full width underneath. */}
        <div className={`${cardCls} @lg:col-span-2 @2xl:col-span-1`}>
          <div className="flex flex-1 items-start gap-4">
            <span className={iconCls}><SchoolBuildingIcon /></span>
            <div>
              <h3 className="font-serif text-lg font-semibold text-slate-900">Private School Directory</h3>
              <p className="mt-1.5 text-sm leading-6 text-slate-600">
                Explore private and independent educational institutions, including grade levels, educational programs and direct links to
                official school websites.
              </p>
            </div>
          </div>
          <Link href={privateDirectoryHref(place)} className={linkCls} data-schools-link="private-directory" data-schools-slug={slug}>
            Explore Private Schools
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
      </div>

      <p className="mt-5 max-w-3xl text-xs leading-5 text-slate-600">
        Disclaimer: School attendance boundaries and enrollment eligibility are subject to change. Buyers should independently verify school
        assignments by property address with the applicable school district. Private school admission is decided by each school, not by
        property address; verify admissions, tuition and programs directly with each school.
      </p>
      <SchoolsClickTracker />
    </>
  )
}

/**
 * @param slug          the community slug of the page
 * @param parentCitySlug the city page the community is linked from, when it has one
 * @param variant       'section' is full width for bespoke landings; 'inline' sits inside a container the page already has
 */
export default function SchoolsEducation({
  slug,
  parentCitySlug,
  variant = 'section',
}: {
  slug: string
  parentCitySlug?: string
  variant?: 'section' | 'inline'
}) {
  const place = schoolsPlace(slug, parentCitySlug)
  // An unmapped slug must fail loudly in tests and the build check, not publish
  // a wrong district. At run time render nothing rather than guess.
  if (!place) return null

  if (variant === 'inline') {
    return (
      <section id={SCHOOLS_SECTION_ID} aria-labelledby={`${SCHOOLS_SECTION_ID}-heading`} className="scroll-mt-24">
        <Body place={place} slug={slug} />
      </section>
    )
  }
  return (
    <section id={SCHOOLS_SECTION_ID} aria-labelledby={`${SCHOOLS_SECTION_ID}-heading`} className="scroll-mt-24 px-6 py-12 sm:px-8 sm:py-14">
      <div className="mx-auto max-w-7xl">
        <Body place={place} slug={slug} />
      </div>
    </section>
  )
}
