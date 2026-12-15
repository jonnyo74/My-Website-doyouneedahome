import { NextRequest, NextResponse } from 'next/server'
import { leadRejectionResponse } from '@/lib/leads/respond'
import { validateLead } from '@/lib/leads/validate'
import {
  buildContactNote,
  buildContactTags,
  isValidEmail,
  isValidInquiryType,
  isValidMessage,
  isValidName,
  isValidPageName,
  isValidPlacement,
  isValidPropertyAddress,
  isValidOptionalPhone,
  showingListingFor,
  splitName,
  type ContactRequestSubmission,
} from '@/lib/contactRequestHelpers'
import { enrichFubEvent } from '@/lib/leads/enrich'
import { SITE_URL } from '@/lib/site'

export async function POST(req: NextRequest) {
  let body: ContactRequestSubmission
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }

  const { name, email, phone, honeypot } = body

  // Honeypot hit → fake success, nothing sent to FUB; fake email/phone → 400.
  const rejection = leadRejectionResponse(
    await validateLead({ form: 'contact-form', email, phone, honeypot }),
  )
  if (rejection) return rejection

  if (!isValidName(name) || !isValidEmail(email)) {
    return NextResponse.json({ error: 'Invalid submission' }, { status: 400 })
  }
  if (!isValidOptionalPhone(phone) || !isValidMessage(body.message) || !isValidPropertyAddress(body.propertyAddress)) {
    return NextResponse.json({ error: 'Invalid submission' }, { status: 400 })
  }
  if (!isValidPlacement(body.ctaPlacement) || !isValidPageName(body.pageName) || !isValidInquiryType(body.inquiryType)) {
    return NextResponse.json({ error: 'Invalid submission' }, { status: 400 })
  }

  const { firstName, lastName } = splitName(name!)
  // A "Schedule a showing" link from one of our listing pages: send it as a
  // Property Inquiry with the home attached, not a generic message.
  const listing = showingListingFor(body)

  const fubBody = enrichFubEvent(
    {
      source: 'doyouneedahome.com',
      system: 'doyouneedahome.com',
      type: listing ? 'Property Inquiry' : 'General Inquiry',
      person: {
        firstName,
        lastName,
        emails: [{ value: email!.trim() }],
        phones: phone?.trim() ? [{ value: phone.trim(), type: 'mobile' }] : [],
        tags: buildContactTags(body),
        // A listing can name the one agent its leads belong to.
        ...(listing?.fubAssignedTo ? { assignedTo: listing.fubAssignedTo } : {}),
      },
      ...(listing
        ? {
            property: {
              street: listing.address,
              city: listing.city,
              state: listing.state,
              code: listing.zip,
              ...(listing.mlsNumber ? { mlsNumber: listing.mlsNumber } : {}),
              ...(listing.price ? { price: listing.price } : {}),
              type: listing.propertyType,
              url: `${SITE_URL}/listings/${listing.slug}`,
            },
          }
        : {}),
      // Consent time is stamped here, not taken from the client — a
      // self-reported timestamp is worthless as an audit record.
      message: buildContactNote({ ...body, consentCapturedAt: new Date().toISOString() }),
    },
    body,
    {
      intent: listing ? 'Buyer' : undefined,
      community: body.ctaPlacement === 'community-inline' ? body.pageName : undefined,
    },
  )

  const apiKey = process.env.FUB_API_KEY
  if (!apiKey) {
    // Local development without the key: log the lead so the flow is testable
    // end-to-end. Production must be configured — failing silently there would
    // drop real leads.
    if (process.env.NODE_ENV === 'production') {
      console.error('FUB_API_KEY is not set — contact request dropped')
      return NextResponse.json({ error: 'Server misconfiguration' }, { status: 500 })
    }
    console.warn('[dev] FUB_API_KEY not set — skipping CRM submission. Contact request:', JSON.stringify(fubBody, null, 2))
    return NextResponse.json({ ok: true })
  }

  let res: Response
  try {
    res = await fetch('https://api.followupboss.com/v1/events', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Basic ${Buffer.from(`${apiKey}:`).toString('base64')}`,
      },
      body: JSON.stringify(fubBody),
      signal: AbortSignal.timeout(10_000),
    })
  } catch (err) {
    console.error('FUB request failed:', err)
    return NextResponse.json({ error: 'Lead submission failed' }, { status: 500 })
  }

  if (!res.ok) {
    console.error('FUB error:', await res.text())
    return NextResponse.json({ error: 'Lead submission failed' }, { status: 500 })
  }

  return NextResponse.json({ ok: true })
}
