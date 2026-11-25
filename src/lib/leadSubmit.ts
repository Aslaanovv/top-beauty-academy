/**
 * Lead logging: every form submit is appended as a row in the client's Google
 * Sheet via an Apps Script webhook, so nothing a visitor types is ever lost.
 * The forms themselves hand off to a user-reviewed WhatsApp draft (see the
 * RegistrationModal / ContactPage flows) — this module never blocks or alerts.
 *
 * Setup: paste the Apps Script Web App URL below (Google Sheet → Extensions →
 * Apps Script → doPost → Deploy as Web App, access "Anyone").
 * Until a URL is set, logging is silently skipped.
 */
const SHEET_WEBHOOK_URL = ''

export type LeadSource = 'registration-modal' | 'contact-page'

export interface LeadPayload {
  source: LeadSource
  /** Localized inquiry-type label, e.g. "دورات خاصة للصالونات" */
  inquiryType: string
  /** Selected package / program / subject line */
  program?: string
  /** Preferred trainer, when the visitor picked one on a course card */
  specialist?: string
  /** Anonymous intent rows (e.g. ticket-checkout clicks) may omit these */
  name?: string
  phone?: string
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
