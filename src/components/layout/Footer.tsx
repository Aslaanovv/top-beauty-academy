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
import { BRAND_CONTACT, HOME_COPY, NAV_ITEMS, SERVICE_PILLARS } from '../../data/academyData'
import { AppLink } from '../../lib/router'
import type { BookingPrefill, Locale } from '../../types'
import { BrandLogo } from '../ui/BrandLogo'
import { InstagramIcon, TikTokIcon } from '../ui/SocialIcons'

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
    <footer className="relative bg-[#FAF7FC] text-[#5A4A63] border-t border-[#EAE0EF]">
      {/* Delicate Harmonious Top Accent Line */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#EDE1F2] via-[#8B2386]/50 to-[#D8C3A5]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-14 sm:pt-16 pb-24 sm:pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 border-b border-[#E8DEEE] pb-12">
          {/* Column 1: Brand Identity */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo variant="light" size="lg" />
            <div className="font-mono-num text-[11px] font-semibold tracking-[0.18em] text-[#9A784C]">
              {BRAND_CONTACT.tagline}
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-[#5E4E68] max-w-sm">
              {locale === 'ar'
                ? 'أكاديمية معتمدة من المؤسسة العامة للتدريب التقني والمهني في قلب الرياض، تجمع تحت سقف واحد التدريب العملي المتقن، وخبرات المدربين والمدربات الدوليين، والمحافل المهنية في عوالم الجمال.'
                : 'A TVTC-accredited beauty academy in the heart of Riyadh—bringing together hands-on mastery, international trainers and experts, and signature beauty gatherings.'}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={BRAND_CONTACT.companyProfilePdf}
                download="top-beauty-company-profile.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-[#DFD1E7] bg-white px-4 py-2.5 text-xs font-bold text-[#3B2546] hover:border-[#7B1E7A] hover:text-[#7B1E7A] transition-colors shadow-xs"
              >
                <FileDown className="h-4 w-4 text-[#8B2386]" />
                <span>{locale === 'ar' ? 'تحميل الملف التعريفي PDF' : 'Download Company Profile'}</span>
              </a>
            </div>
          </div>

          {/* Column 2: Site Pages */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="border-b border-[#E5DCEB] pb-2.5 text-sm font-bold text-[#221229] sm:text-base">
              {locale === 'ar' ? 'صفحات الأكاديمية' : 'Navigation'}
            </h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs sm:text-sm">
              {NAV_ITEMS.map((item) => (
                <AppLink
                  key={item.path}
                  to={item.path}
                  className="text-[#5E4E68] hover:text-[#7B1E7A] font-medium transition-colors py-0.5"
                >
                  {item.label[locale]}
                </AppLink>
              ))}
            </div>
          </div>

          {/* Column 3: Learning Paths */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="border-b border-[#E5DCEB] pb-2.5 text-sm font-bold text-[#221229] sm:text-base">
              {locale === 'ar' ? 'مساراتك التدريبية' : 'Learning Paths'}
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {SERVICE_PILLARS.map((pillar) => (
                <li key={pillar.id}>
                  <AppLink
                    to="/courses"
                    query={{ track: pillar.id }}
                    className="text-[#5E4E68] hover:text-[#7B1E7A] font-medium transition-colors inline-block py-0.5"
                  >
                    {pillar.title[locale]}
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Official Contact Details */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="border-b border-[#E5DCEB] pb-2.5 text-sm font-bold text-[#221229] sm:text-base">
              {locale === 'ar' ? 'التواصل المباشر' : 'Official Contact'}
            </h3>

            <div className="space-y-2.5 text-xs">
              <a
                href={`tel:${BRAND_CONTACT.phoneRaw}`}
                className="flex items-center gap-2.5 text-[#3B2546] hover:text-[#7B1E7A] transition-colors"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#E6DAE9] bg-white text-[#7B1E7A]">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-[11px] text-[#84738E]">
                    {locale === 'ar' ? 'الهاتف / واتساب' : 'Phone / WhatsApp'}
                  </div>
                  <div dir="ltr" className="font-mono-num font-bold">
                    {BRAND_CONTACT.phoneDisplay}
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${BRAND_CONTACT.email}`}
                className="flex items-center gap-2.5 text-[#3B2546] hover:text-[#7B1E7A] transition-colors"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#E6DAE9] bg-white text-[#9A784C]">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-[11px] text-[#84738E]">
                    {locale === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                  </div>
                  <div dir="ltr" className="font-mono-num font-semibold break-all">
                    {BRAND_CONTACT.email}
                  </div>
                </div>
              </a>

              <div className="flex flex-wrap gap-2">
                <a
                  href={BRAND_CONTACT.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#E6DAE9] bg-white px-3 py-2 text-[#3B2546] hover:border-[#7B1E7A] hover:text-[#7B1E7A] transition-colors"
                >
                  <InstagramIcon className="h-4 w-4" />
                  <span>Instagram · @topbeauty.aca</span>
                </a>
                <a
                  href={BRAND_CONTACT.socialLinks.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#E6DAE9] bg-white px-3 py-2 text-[#3B2546] hover:border-[#7B1E7A] hover:text-[#7B1E7A] transition-colors"
                >
                  <TikTokIcon className="h-4 w-4" />
                  <span>TikTok · @topbeauty.aca</span>
                </a>
              </div>

              <div className="flex items-center gap-2.5 text-[#3B2546]">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#E6DAE9] bg-white text-[#8B2386]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-[11px] text-[#84738E]">
                    {locale === 'ar' ? 'المقر والمحطات الدولية' : 'HQ & Presence'}
                  </div>
                  <div className="font-semibold">
                    {locale === 'ar' ? 'الرياض · دبي · الخليج العربي' : 'Riyadh · Dubai · GCC'}
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onOpenBooking({
                  type: 'course',
                  service:
                    locale === 'ar'
                      ? 'حجز استشارة أكاديمية لاختيار المسار والباقة'
                      : 'Book Academic Consultation',
                })
              }
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#7B1E7A] px-4 py-3 text-xs font-bold text-white hover:bg-[#631662] transition-all shadow-sm cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{HOME_COPY.secondaryBtn[locale]}</span>
            </button>
          </div>
        </div>

        {/* Bottom Copyright & Accreditation Bar */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-start text-xs text-[#7A6884]">
          <div>
            {locale === 'ar'
              ? '© ٢٠٢٦ توب بيوتي | توب إيفنت · جميع الحقوق محفوظة'
              : '© 2026 Top Beauty | Top Events · All Rights Reserved'}
          </div>
          <div className="inline-flex items-center gap-1.5 font-semibold text-[#7B1E7A]">
            <Award className="h-3.5 w-3.5 shrink-0 text-[#9A784C]" />
            <span>
              {locale === 'ar'
                ? 'معتمدة من المؤسسة العامة للتدريب التقني والمهني (TVTC)'
                : 'TVTC Accredited Beauty Training Academy'}
            </span>
          </div>
        </div>
      </div>

      {/* Cohesive Floating Scroll-to-Top Button */}
      {showBackTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={locale === 'ar' ? 'العودة لأعلى الصفحة' : 'Back to top'}
          className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] start-4 sm:start-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DFD1E7] bg-white/95 text-[#7B1E7A] shadow-[0_8px_24px_rgba(34,18,41,0.1)] backdrop-blur-md hover:bg-[#7B1E7A] hover:text-white transition-all cursor-pointer"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}

      {/* Harmonious Floating WhatsApp Consultation Pill (Zero Color Clash!) */}
      <a
        href={BRAND_CONTACT.whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={locale === 'ar' ? 'تواصلي معنا عبر واتساب' : 'Chat on WhatsApp'}
        className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] end-4 sm:end-5 z-40 inline-flex items-center gap-2 rounded-full border border-[#DFCEE8] bg-white/95 px-4 py-3 text-xs font-bold text-[#221229] shadow-[0_10px_28px_rgba(123,30,122,0.14)] backdrop-blur-md hover:border-[#7B1E7A] hover:bg-[#7B1E7A] hover:text-white transition-all group"
      >
        <span className="h-2 w-2 rounded-full bg-[#2E9E6B]" />
        <MessageCircle className="h-4 w-4 text-[#7B1E7A] group-hover:text-white transition-colors" />
        <span className="hidden sm:inline">
          {locale === 'ar' ? 'تواصلي عبر واتساب' : 'WhatsApp Consultation'}
        </span>
      </a>
    </footer>
  )
}
