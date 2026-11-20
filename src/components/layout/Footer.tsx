import { useEffect, useState } from 'react'
import {
  ArrowUp,
  Award,
  FileDown,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from 'lucide-react'
import { BRAND_CONTACT, NAV_ITEMS, SERVICE_PILLARS } from '../../data/academyData'
import { AppLink } from '../../lib/router'
import type { BookingPrefill, Locale } from '../../types'
import { BrandLogo } from '../ui/BrandLogo'

interface FooterProps {
  locale: Locale
  onOpenBooking: (prefill?: BookingPrefill) => void
}

export function Footer({ locale, onOpenBooking }: FooterProps) {
  const [showBackTop, setShowBackTop] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setShowBackTop(window.scrollY > 450)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <footer className="relative bg-[#0B0312] text-[#DBCBE4] border-t border-[#2B1038]">
      {/* Subtle Top Magenta/Gold Accent Line */}
      <div className="h-1 w-full bg-gradient-to-r from-[#7A0C6F] via-[#E216CF] to-[#C9A574]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-14 sm:pt-16 pb-24 sm:pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 border-b border-white/10 pb-12">
          {/* Column 1: Brand Identity */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo variant="dark" size="lg" />
            <div className="font-mono-num text-[11px] font-semibold tracking-[0.2em] text-[#C9A574]">
              {BRAND_CONTACT.tagline}
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-[#B59FC2] max-w-sm">
              {locale === 'ar'
                ? 'منصة وأكاديمية تدريبية معتمدة من المؤسسة العامة للتدريب التقني والمهني متخصصة في صناعة الجمال، تجمع بين التدريب الاحترافي والخبرات الدولية والفعاليات النوعية.'
                : 'A TVTC-accredited training platform and academy specializing in the beauty industry—uniting professional training, international expertise, and signature events.'}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={BRAND_CONTACT.companyProfilePdf}
                download="top-beauty-company-profile.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-[#C9A574]/40 bg-[#C9A574]/10 px-4 py-2.5 text-xs font-bold text-[#F3DEC0] hover:bg-[#C9A574]/20 transition-colors"
              >
                <FileDown className="h-4 w-4 text-[#C9A574]" />
                <span>{locale === 'ar' ? 'تحميل الملف التعريفي PDF' : 'Download Company Profile'}</span>
              </a>
            </div>
          </div>

          {/* Column 2: Site Pages */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              {locale === 'ar' ? 'صفحات الموقع' : 'Navigation'}
            </h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs">
              {NAV_ITEMS.map((item) => (
                <AppLink
                  key={item.path}
                  to={item.path}
                  className="text-[#B59FC2] hover:text-[#E216CF] transition-colors py-0.5"
                >
                  {item.label[locale]}
                </AppLink>
              ))}
            </div>
          </div>

          {/* Column 3: Training Tracks */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              {locale === 'ar' ? 'مسارات التدريب' : 'Training Tracks'}
            </h3>
            <ul className="space-y-2.5 text-xs">
              {SERVICE_PILLARS.map((pillar) => (
                <li key={pillar.id}>
                  <AppLink
                    to="/courses"
                    query={{ track: pillar.id }}
                    className="text-[#B59FC2] hover:text-[#E216CF] transition-colors inline-block py-0.5"
                  >
                    {pillar.title[locale]}
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Official Contact Details */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              {locale === 'ar' ? 'الهاتف والتواصل المباشر' : 'Official Contact'}
            </h3>

            <div className="space-y-2.5 text-xs">
              <a
                href={`tel:${BRAND_CONTACT.phoneRaw}`}
                className="flex items-center gap-2.5 text-[#E8DAF0] hover:text-[#E216CF] transition-colors"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/8 text-[#E216CF]">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-[10px] text-[#9E88AB]">
                    {locale === 'ar' ? 'الهاتف / واتساب' : 'Phone / WhatsApp'}
                  </div>
                  <div dir="ltr" className="font-mono-num font-bold">
                    {BRAND_CONTACT.phoneDisplay}
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${BRAND_CONTACT.email}`}
                className="flex items-center gap-2.5 text-[#E8DAF0] hover:text-[#E216CF] transition-colors"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/8 text-[#C9A574]">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-[10px] text-[#9E88AB]">
                    {locale === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                  </div>
                  <div dir="ltr" className="font-mono-num font-semibold break-all">
                    {BRAND_CONTACT.email}
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-2.5 text-[#E8DAF0]">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/8 text-[#E3A3EF]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-[10px] text-[#9E88AB]">
                    {locale === 'ar' ? 'المقر الرئيسي والفعاليات' : 'HQ & Events'}
                  </div>
                  <div className="font-medium">
                    {locale === 'ar' ? 'الرياض · دبي · الخليج العربي' : 'Riyadh · Dubai · GCC'}
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onOpenBooking({
                  type: 'partnership',
                  service:
                    locale === 'ar'
                      ? 'طلب شراكة أو تسجيل في دورات توب بيوتي'
                      : 'Partnership or Course Enrollment Inquiry',
                })
              }
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7A0C6F] to-[#CE14BD] px-4 py-2.5 text-xs font-bold text-white hover:brightness-110 transition-all cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{locale === 'ar' ? 'تعاون معنا / سجّل الآن' : 'Partner or Enroll Now'}</span>
            </button>
          </div>
        </div>

        {/* Bottom Copyright & Accreditation Bar */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-start text-[11px] text-[#957FA3]">
          <div>
            {locale === 'ar'
              ? '© ٢٠٢٦ توب بيوتي | توب إيفنت · جميع الحقوق محفوظة · شكراً لثقتكم'
              : '© 2026 Top Beauty | Top Events · All Rights Reserved'}
          </div>
          <div className="inline-flex items-center gap-1.5 text-[#C9A574]">
            <Award className="h-3.5 w-3.5 shrink-0" />
            <span>
              {locale === 'ar'
                ? 'معتمدة من المؤسسة العامة للتدريب التقني والمهني'
                : 'TVTC Accredited Beauty Training Academy'}
            </span>
          </div>
        </div>
      </div>

      {/* Floating Scroll-to-Top Button (Opposite side of WhatsApp) */}
      {showBackTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={locale === 'ar' ? 'العودة لأعلى الصفحة' : 'Back to top'}
          className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] start-4 sm:start-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E216CF]/40 bg-[#14051F]/90 text-white shadow-lg backdrop-blur-md hover:bg-[#7A0C6F] transition-all cursor-pointer"
        >
          <ArrowUp className="h-4 w-4 text-[#E3A3EF]" />
        </button>
      )}

      {/* Floating Official WhatsApp Button */}
      <a
        href={BRAND_CONTACT.whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={locale === 'ar' ? 'تواصل عبر واتساب' : 'Chat on WhatsApp'}
        className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] end-4 sm:end-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-xs font-bold text-white shadow-[0_10px_28px_rgba(37,211,102,0.4)] hover:scale-105 transition-transform"
      >
        <MessageCircle className="h-4 w-4 fill-current" />
        <span className="hidden sm:inline">
          {locale === 'ar' ? 'واتساب مباشر' : 'WhatsApp Us'}
        </span>
      </a>
    </footer>
  )
}
