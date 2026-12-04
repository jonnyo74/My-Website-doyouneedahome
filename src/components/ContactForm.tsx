'use client'

import { useEffect, useRef, useState } from 'react'
import FormConsent from '@/components/FormConsent'
import { trackEvent, trackLeadConversion } from '@/lib/analytics'
import { CURRENT_CONSENT_VERSION } from '@/lib/consent'
import { getUtmAndReferrer } from '@/lib/utm'
import type { ClubInquiryType } from '@/lib/clubInquiry'
import { hasPhrase, togglePhrase } from '@/lib/messagePhrases'

interface FormValues {
  name: string
  email: string
  phone: string
  message: string
  honeypot: string
}

const EMPTY: FormValues = { name: '', email: '', phone: '', message: '', honeypot: '' }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type Status = 'idle' | 'sending' | 'success' | 'error'

function validate(values: FormValues): Partial<Record<keyof FormValues, string>> {
  const errors: Partial<Record<keyof FormValues, string>> = {}
  if (!values.name.trim()) errors.name = 'Please enter your name.'
  if (!values.email.trim()) errors.email = 'Please enter your email address.'
  else if (!EMAIL_RE.test(values.email.trim())) errors.email = 'Please enter a valid email address.'
  if (values.phone.trim() && values.phone.replace(/\D/g, '').length < 10) {
    errors.phone = 'Please enter a 10-digit phone number, or leave it blank.'
  }
  return errors
}

const inputCls =
  'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-500 transition focus:border-report-gold-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-report-gold-dark'
const labelCls = 'mb-1.5 block text-xs font-medium text-slate-600'

export interface ContactFormProps {
  /** Where the form lives — recorded in the CRM note and the analytics events. */
  ctaPlacement?: 'contact-page' | 'community-inline'
  /** Page the visitor is asking about (a community name); recorded in the CRM. */
  pageName?: string
  /** Prefix that keeps element ids unique when the form is on a page that has another one. */
  idPrefix?: string
  messagePlaceholder?: string
  /** Replaces the "How can we help?" label on the message box. */
  messageLabel?: string
  /** One-tap phrases that add themselves to the message box; the text stays editable. */
  messageSuggestions?: string[]
  /** Pre-fills the message box, e.g. with the exact area a listing alert is for. */
  initialMessage?: string
  /** Sent as the first line of the message, e.g. choices made in controls above the form. */
  messagePrefix?: string
  /** Replaces the "Send Message" button label. */
  submitLabel?: string
  /** What the visitor is asking for, on a club-community page. Sent as a key; the server maps it to CRM tags. */
  inquiryType?: ClubInquiryType
  /** Optional village, home type, golf and boating answers, as keys from lib/clubInterests. */
  interests?: Record<string, string>
  /** A street or property address, held by the parent so a page link can fill it in. */
  addressField?: { value: string; onChange: (value: string) => void; required?: boolean }
  className?: string
}

/**
 * Short "send us a message" form. Name and email are the only required fields —
 * the same soft ask as the lead-magnet form. Used on /contact and, with
 * `ctaPlacement="community-inline"`, near the top of every community page.
 * Posts to /api/contact-requests, which sends it to Follow Up Boss.
 */
export default function ContactForm({
  ctaPlacement = 'contact-page',
  pageName,
  idPrefix = 'contact',
  messagePlaceholder = 'The area or building you are looking at, your timing, or a question.',
  initialMessage,
  messageLabel = 'How can we help?',
  messageSuggestions,
  messagePrefix,
  submitLabel = 'Send Message',
  inquiryType,
  addressField,
  interests,
  className = '',
}: ContactFormProps) {
  const [values, setValues] = useState<FormValues>({ ...EMPTY, message: initialMessage ?? '' })
  const [phoneConsent, setPhoneConsent] = useState(false)
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({})
  const [addressMissing, setAddressMissing] = useState(false)
  const [status, setStatus] = useState<Status>('idle')
  const startedRef = useRef(false)
  const submittingRef = useRef(false)

  // Listing pages link here with ?listing=<address>&action=schedule-showing.
  // Pre-fill the message so the visitor sees we know which home they mean;
  // the server matches the address to the listing and attaches it in FUB.
  useEffect(() => {
    if (ctaPlacement !== 'contact-page') return
    const params = new URLSearchParams(window.location.search)
    const listing = params.get('listing')?.trim()
    if (!listing || params.get('action') !== 'schedule-showing') return
    setValues((prev) =>
      prev.message ? prev : { ...prev, message: `I'd like to schedule a private showing of ${listing}.` },
    )
  }, [ctaPlacement])

  const analyticsParams = {
    form_type: 'contact',
    cta_location: ctaPlacement,
    page_name: pageName,
    ...(inquiryType && { inquiry_type: inquiryType }),
  }
  const id = (field: string) => `${idPrefix}-${field}`

  const update = (field: keyof FormValues, value: string) =>
    setValues((prev) => ({ ...prev, [field]: value }))

  const handleFocus = () => {
    if (startedRef.current) return
    startedRef.current = true
    trackEvent('contact_form_start', analyticsParams)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    const needsAddress = !!addressField?.required && !addressField.value.trim()
    setAddressMissing(needsAddress)
    const firstError = Object.keys(nextErrors)[0] ?? (needsAddress ? 'address' : undefined)
    if (firstError) {
      document.getElementById(id(firstError))?.focus()
      return
    }
    if (submittingRef.current) return
    submittingRef.current = true
    setStatus('sending')
    trackEvent('contact_form_submit', analyticsParams)

    try {
      const { utmSource, utmMedium, utmCampaign, utmContent, utmTerm, referrer, attribution } = getUtmAndReferrer()
      const res = await fetch('/api/contact-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          message: [messagePrefix, values.message.trim()].filter(Boolean).join('\n'),
          honeypot: values.honeypot,
          ctaPlacement,
          pageName,
          inquiryType,
          interests,
          propertyAddress: addressField?.value.trim() || undefined,
          sourcePageUrl: window.location.href,
          ...(ctaPlacement === 'contact-page' && {
            listingAddress: new URLSearchParams(window.location.search).get('listing') ?? undefined,
            requestAction: new URLSearchParams(window.location.search).get('action') ?? undefined,
          }),
          submittedAt: new Date().toISOString(),
          utmSource,
          utmMedium,
          utmCampaign,
          utmContent,
          utmTerm,
          referrer,
          attribution,
          consentVersion: CURRENT_CONSENT_VERSION,
          // undefined when no number was given — nothing to consent to.
          phoneConsent: values.phone.trim() ? phoneConsent : undefined,
        }),
      })
      if (res.status === 400) {
        const bad = (await res.clone().json().catch(() => null)) as { error?: string; field?: string } | null
        const badField = bad?.field
        const badMessage = bad?.error
        if ((badField === 'email' || badField === 'phone') && badMessage) {
          setErrors((prev) => ({ ...prev, [badField]: badMessage }))
          setStatus('idle')
          document.getElementById(id(badField))?.focus()
          return
        }
      }
      if (!res.ok) throw new Error(`Contact request failed (${res.status})`)
      const data = (await res.json()) as { ok?: boolean }
      if (!data.ok) throw new Error('Contact request rejected')
      setStatus('success')
      trackEvent('contact_form_success', analyticsParams)
      trackLeadConversion({ ...analyticsParams, phone_provided: !!values.phone.trim() })
    } catch (err) {
      console.error('Contact request error:', err)
      setStatus('error')
      trackEvent('contact_form_error', analyticsParams)
    } finally {
      submittingRef.current = false
    }
  }

  if (status === 'success') {
    return (
      <div role="status" aria-live="polite" className={`py-4 text-center ${className}`}>
        <h3 className="font-serif text-xl font-semibold text-slate-900">
          Thanks, {values.name.trim().split(/\s+/)[0]}. We have your message.
        </h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Christine or John will reply, usually the same day. If it is urgent, call (561) 783-7733.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={`space-y-4 ${className}`}>
      {/* Honeypot — hidden from sighted users, left open for bots */}
      <div
        aria-hidden="true"
        style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}
      >
        <label htmlFor={id('company')}>Company</label>
        <input
          id={id('company')}
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.honeypot}
          onChange={(e) => update('honeypot', e.target.value)}
        />
      </div>

      <div>
        <label htmlFor={id('name')} className={labelCls}>
          Name *
        </label>
        <input
          id={id('name')}
          name="name"
          type="text"
          required
          autoComplete="name"
          value={values.name}
          onFocus={handleFocus}
          onChange={(e) => update('name', e.target.value)}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? id('name-error') : undefined}
          className={inputCls}
        />
        {errors.name && (
          <p id={id('name-error')} role="alert" className="mt-1 text-xs text-red-600">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor={id('email')} className={labelCls}>
          Email Address *
        </label>
        <input
          id={id('email')}
          name="email"
          type="email"
          required
          autoComplete="email"
          value={values.email}
          onFocus={handleFocus}
          onChange={(e) => update('email', e.target.value)}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? id('email-error') : undefined}
          className={inputCls}
          placeholder="you@example.com"
        />
        {errors.email && (
          <p id={id('email-error')} role="alert" className="mt-1 text-xs text-red-600">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor={id('phone')} className={labelCls}>
          Phone Number <span className="text-slate-500">(Optional)</span>
        </label>
        <input
          id={id('phone')}
          name="phone"
          type="tel"
          autoComplete="tel"
          value={values.phone}
          onFocus={handleFocus}
          onChange={(e) => update('phone', e.target.value)}
          aria-invalid={!!errors.phone}
          aria-describedby={errors.phone ? id('phone-error') : undefined}
          className={inputCls}
          placeholder="(561) 555-0100"
        />
        {errors.phone && (
          <p id={id('phone-error')} role="alert" className="mt-1 text-xs text-red-600">
            {errors.phone}
          </p>
        )}
      </div>

      {addressField && (
        <div>
          <label htmlFor={id('address')} className={labelCls}>
            Street or property address {addressField.required ? '*' : <span className="text-slate-500">(Optional)</span>}
          </label>
          <input
            id={id('address')}
            name="propertyAddress"
            type="text"
            required={addressField.required}
            maxLength={200}
            autoComplete="street-address"
            value={addressField.value}
            onFocus={handleFocus}
            onChange={(e) => addressField.onChange(e.target.value)}
            aria-invalid={addressMissing && !addressField.value.trim()}
            aria-describedby={addressMissing && !addressField.value.trim() ? id('address-error') : undefined}
            className={inputCls}
            placeholder="Street name, or the full address"
          />
          {addressMissing && !addressField.value.trim() && (
            <p id={id('address-error')} role="alert" className="mt-1 text-xs text-red-600">
              Please enter the street or property address.
            </p>
          )}
        </div>
      )}

      <div>
        <label htmlFor={id('message')} className={labelCls}>
          {messageLabel} <span className="text-slate-500">(Optional)</span>
        </label>
        {messageSuggestions && (
          <div role="group" aria-label="Add to your answer" className="mb-2 flex flex-wrap gap-2">
            {messageSuggestions.map((s) => {
              const added = hasPhrase(values.message, s)
              return (
                <button
                  key={s}
                  type="button"
                  aria-pressed={added}
                  onClick={() => {
                    handleFocus()
                    update('message', togglePhrase(values.message, s))
                  }}
                  className={`min-h-10 rounded-full border px-3.5 text-xs font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-report-gold-dark ${
                    added ? 'border-navy-950 bg-navy-950 text-white' : 'border-slate-300 bg-white text-slate-800'
                  }`}
                >
                  {s}
                </button>
              )
            })}
          </div>
        )}
        <textarea
          id={id('message')}
          name="message"
          rows={3}
          maxLength={2000 - (messagePrefix ? messagePrefix.length + 1 : 0)}
          value={values.message}
          onFocus={handleFocus}
          onChange={(e) => update('message', e.target.value)}
          className={inputCls}
          placeholder={messagePlaceholder}
        />
      </div>

      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full rounded-full bg-report-gold px-6 py-3.5 text-sm font-semibold text-navy-950 transition hover:bg-report-gold-dark disabled:opacity-60"
      >
        {status === 'sending' ? 'Sending…' : submitLabel}
      </button>

      {status === 'error' && (
        <p role="alert" aria-live="assertive" className="text-center text-xs text-red-600">
          Something went wrong. Please try again, or email us at info@doyouneedahome.com.
        </p>
      )}

      <FormConsent
        phoneEntered={!!values.phone.trim()}
        phoneConsent={phoneConsent}
        onPhoneConsentChange={setPhoneConsent}
      />
    </form>
  )
}
