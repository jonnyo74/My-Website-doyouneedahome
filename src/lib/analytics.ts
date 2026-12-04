// Thin wrapper around the GA4 gtag() global already loaded in src/app/layout.tsx.
// Never pass name/email/phone or any other PII as an event param here.

type GtagParams = Record<string, string | number | boolean | undefined>

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

export function trackEvent(event: string, params?: GtagParams): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return
  window.gtag('event', event, params)
}

/**
 * One call for a successful lead on any form: GA4 `generate_lead` (the key
 * event) plus Meta `Lead` when the pixel is loaded. No PII in params.
 */
export function trackLeadConversion(params: GtagParams & { form_type: string }): void {
  trackEvent('generate_lead', params)
  if (typeof window === 'undefined') return
  const fbq = (window as unknown as { fbq?: (...args: unknown[]) => void }).fbq
  if (typeof fbq === 'function') fbq('track', 'Lead', { content_name: params.form_type })
}
