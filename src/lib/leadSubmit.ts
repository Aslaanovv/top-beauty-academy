import type { Locale } from '../types'

/**
 * Lead pipeline: every form submit is (1) logged as a row in the client's
 * Google Sheet via an Apps Script webhook and (2) opened in WhatsApp with the
 * full details prefilled, so no lead is ever lost.
 *
 * Setup: paste the Apps Script Web App URL below (see Google Sheet setup).
 * Until a URL is set, Sheet logging is silently skipped and only WhatsApp opens.
 */
const SHEET_WEBHOOK_URL = ''

export type LeadSource = 'registration-modal' | 'contact-page'

export interface LeadPayload {
  source: LeadSource
  /** Localized inquiry-type label, e.g. "باقات الدورات والبطولة" */
  inquiryType: string
  /** Selected package / program / subject line */
  program?: string
  name: string
  phone: string
  email?: string
  city?: string
  /** Salon / brand / organization name (corporate & partnership inquiries) */
  organization?: string
  notes?: string
}

/**
 * Fire-and-forget POST to the Apps Script webhook. `no-cors` + text/plain
 * avoids CORS preflight; Apps Script parses the raw JSON body. Failures are
 * swallowed — the visitor experience must never depend on the sheet.
 */
export function logLeadToSheet(payload: LeadPayload): void {
  if (!SHEET_WEBHOOK_URL) return
  try {
    void fetch(SHEET_WEBHOOK_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
    }).catch(() => {})
  } catch {
    /* fire-and-forget */
  }
}

/** WhatsApp deep link carrying every filled field of the lead. */
export function buildWhatsAppLeadHref(
  payload: LeadPayload,
  locale: Locale,
  whatsappUrl: string
): string {
  const ar = locale === 'ar'
  const pick = (v?: string) => (v && v.trim() ? v.trim() : '—')
  const msg = ar
    ? [
        'مرحباً أكاديمية توب بيوتي،',
        'طلب جديد من الموقع الإلكتروني:',
        `الاسم: ${pick(payload.name)}`,
        `الجوال / واتساب: ${pick(payload.phone)}`,
        `نوع الطلب: ${pick(payload.inquiryType)}`,
        `الباقة / البرنامج: ${pick(payload.program || undefined)}`,
        payload.organization ? `الجهة / الصالون: ${payload.organization}` : '',
        payload.city ? `المدينة: ${payload.city}` : '',
        payload.email ? `البريد الإلكتروني: ${payload.email}` : '',
        payload.notes ? `ملاحظات: ${payload.notes}` : '',
      ]
        .filter(Boolean)
        .join('\n')
    : [
        'Hello Top Beauty Academy,',
        'New request from the website:',
        `Name: ${pick(payload.name)}`,
        `Mobile / WhatsApp: ${pick(payload.phone)}`,
        `Inquiry: ${pick(payload.inquiryType)}`,
        `Package / Program: ${pick(payload.program || undefined)}`,
        payload.organization ? `Organization: ${payload.organization}` : '',
        payload.city ? `City: ${payload.city}` : '',
        payload.email ? `Email: ${payload.email}` : '',
        payload.notes ? `Notes: ${payload.notes}` : '',
      ]
        .filter(Boolean)
        .join('\n')
  return `${whatsappUrl}?text=${encodeURIComponent(msg)}`
}

/**
 * Opens WhatsApp with the prefilled lead. Must be called synchronously inside
 * the submit handler (user-gesture window) so browsers don't block the popup.
 */
export function openWhatsAppLead(
  payload: LeadPayload,
  locale: Locale,
  whatsappUrl: string
): void {
  const href = buildWhatsAppLeadHref(payload, locale, whatsappUrl)
  window.open(href, '_blank', 'noopener')
}
