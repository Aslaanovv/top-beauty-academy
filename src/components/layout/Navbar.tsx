import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Award,
  ChevronLeft,
  ChevronRight,
  FileDown,
  Globe,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  Sparkles,
  X,
} from 'lucide-react'
import { BRAND_CONTACT, HOME_COPY, NAV_ITEMS } from '../../data/academyData'
import { AppLink, useRouter } from '../../lib/router'
import { cn } from '../../lib/utils'
import type { BookingPrefill, Locale } from '../../types'
import { BrandLogo } from '../ui/BrandLogo'

interface NavbarProps {
  locale: Locale
  onToggleLocale: () => void
  onOpenBooking: (prefill?: BookingPrefill) => void
}

export function Navbar({ locale, onToggleLocale, onOpenBooking }: NavbarProps) {
  const { path } = useRouter()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    setMobileMenuOpen(false)
  }, [path])

  useEffect(() => {
    if (!mobileMenuOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [mobileMenuOpen])

  const ChevronIcon = locale === 'ar' ? ChevronLeft : ChevronRight

  return (
    <>
      {/* SOFT PEARL TOP ACCREDITATION & CONTACT BAR */}
      <div className="border-b border-[#EDE4F1] bg-[#FAF6FB] text-[#5A4A63] text-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 sm:px-8 py-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <Award className="h-3.5 w-3.5 shrink-0 text-[#8B2386]" />
            <span className="font-semibold text-[#35203F] truncate sm:hidden">
              {locale === 'ar' ? 'معتمدة رسمياً · TVTC + ٤ شهادات دولية' : 'TVTC Accredited + 4 Global Certs'}
            </span>
            <span className="hidden sm:inline font-medium text-[#3B2546]">
              {locale === 'ar'
                ? 'أكاديمية معتمدة من المؤسسة العامة للتدريب التقني والمهني (TVTC) · +٧٩٢ خريجة معتمدة'
                : 'TVTC Accredited Beauty Academy in Riyadh · 792+ Certified Graduates'}
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-5 font-mono-num text-[11px] text-[#5A4A63] shrink-0">
            <a
              href={`tel:${BRAND_CONTACT.phoneRaw}`}
              dir="ltr"
              className="inline-flex items-center gap-1 font-medium hover:text-[#7B1E7A] transition-colors"
            >
              <Phone className="h-3 w-3 text-[#7B1E7A]" />
              <span>{BRAND_CONTACT.phoneDisplay}</span>
            </a>
            <span className="hidden md:inline text-[#D9CCE0]">|</span>
            <a
              href={`mailto:${BRAND_CONTACT.email}`}
              dir="ltr"
              className="hidden md:inline-flex items-center gap-1.5 hover:text-[#7B1E7A] transition-colors"
            >
              <Mail className="h-3 w-3 text-[#A68254]" />
              <span>{BRAND_CONTACT.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* LUMINOUS WHITE STICKY HEADER */}
      <header className="sticky top-0 z-50 border-b border-[#ECE3F0] bg-white/95 backdrop-blur-xl shadow-[0_4px_24px_rgba(34,18,41,0.04)]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 sm:gap-3 px-3.5 sm:px-8 py-2.5 sm:py-3">
          {/* Official Brand Logo (Light Variant for Crisp White Surface) */}
          <AppLink
            to="/"
            className="flex items-center gap-2.5 focus:outline-none shrink-0"
            aria-label="Top Beauty Home"
          >
            <BrandLogo
              variant="light"
              size="md"
              subtitle={
                locale === 'ar'
                  ? 'أكاديمية تدريبية معتمدة'
                  : 'BEAUTY • EDUCATION • EXPERTISE'
              }
            />
          </AppLink>

          {/* Desktop Navigation (large screens only — 10 items cannot fit below ~1536px) */}
          <nav
            aria-label={locale === 'ar' ? 'القائمة الرئيسية' : 'Main Navigation'}
            className="hidden 2xl:flex items-center gap-0.5 rounded-2xl border border-[#EDE4F1] bg-[#FCF9FD] p-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = path === item.path
              return (
                <AppLink
                  key={item.path}
                  to={item.path}
                  className={cn(
                    'relative rounded-xl px-2 py-2 text-[11px] font-bold transition-all whitespace-nowrap 2xl:px-3 2xl:text-xs',
                    isActive
                      ? 'bg-[#7B1E7A] text-white shadow-[0_4px_14px_rgba(123,30,122,0.22)]'
                      : 'text-[#4B3B54] hover:bg-[#F5ECF8] hover:text-[#7B1E7A]'
                  )}
                >
                  {item.label[locale]}
                </AppLink>
              )
            })}
          </nav>

          {/* Action Buttons + Mobile Menu Trigger */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onToggleLocale}
              className="inline-flex items-center gap-1 rounded-xl border border-[#E5D9EC] bg-[#FCF9FD] px-2.5 sm:px-3 py-2 sm:py-2.5 text-xs font-bold text-[#3B2546] hover:border-[#7B1E7A] hover:bg-[#F7EFFA] transition-colors cursor-pointer"
              aria-label={locale === 'ar' ? 'Switch to English' : 'التحويل للعربية'}
            >
              <Globe className="h-3.5 w-3.5 text-[#7B1E7A]" />
              <span>{locale === 'ar' ? 'EN' : 'عربي'}</span>
            </button>

            <button
              type="button"
              onClick={() =>
                onOpenBooking({
                  type: 'course',
                  service:
                    locale === 'ar'
                      ? 'باقة تميّز — 2,499 ريال (شاملة 4 شهادات دولية + شهادة TVTC)'
                      : 'Tamayuz Package — 2,499 SAR (4 International Certs + TVTC)',
                  price: 2499,
                })
              }
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#7B1E7A] px-3.5 sm:px-4 py-2 sm:py-2.5 text-xs font-bold text-white shadow-[0_6px_18px_rgba(123,30,122,0.22)] hover:bg-[#631662] transition-all cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#F6DDF8] hidden sm:inline" />
              <span>{HOME_COPY.secondaryBtn[locale]}</span>
            </button>

            {/* Mobile & Tablet Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-expanded={mobileMenuOpen}
              aria-label={locale === 'ar' ? 'فتح القائمة الرئيسية' : 'Open main menu'}
              className="2xl:hidden inline-flex items-center gap-1.5 rounded-xl border border-[#DFD1E7] bg-[#FAF6FB] px-2.5 sm:px-3.5 py-2 sm:py-2.5 text-xs font-bold text-[#221229] hover:border-[#7B1E7A] hover:bg-[#F5ECF8] transition-colors cursor-pointer"
            >
              <Menu className="h-5 w-5 text-[#7B1E7A]" />
              <span className="hidden sm:inline">{locale === 'ar' ? 'القائمة' : 'Menu'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* PURE WHITE MOBILE & TABLET NAVIGATION DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-[95] 2xl:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-[#221229]/35 backdrop-blur-sm"
            />

            <motion.aside
              dir={locale === 'ar' ? 'rtl' : 'ltr'}
              initial={{ x: locale === 'ar' ? '100%' : '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: locale === 'ar' ? '100%' : '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className={cn(
                'fixed top-0 flex h-[100dvh] w-[88vw] max-w-sm flex-col bg-white text-[#221229] shadow-2xl border-[#ECE3F0]',
                locale === 'ar' ? 'right-0 border-l' : 'left-0 border-r'
              )}
            >
              {/* Sticky Light Header */}
              <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#ECE3F0] bg-[#FCF9FD] px-4 py-3.5">
                <BrandLogo
                  variant="light"
                  size="sm"
                  subtitle={locale === 'ar' ? 'القائمة الرئيسية' : 'MAIN MENU'}
                />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label={locale === 'ar' ? 'إغلاق القائمة' : 'Close menu'}
                  className="inline-flex h-10 items-center justify-center gap-1 rounded-full border border-[#D8C7E2] bg-white px-3 text-[#221229] hover:border-[#7B1E7A] hover:bg-[#7B1E7A] hover:text-white transition-all cursor-pointer"
                >
                  <X className="h-4 w-4 stroke-[2.5]" />
                  <span className="text-xs font-bold">{locale === 'ar' ? 'إغلاق' : 'Close'}</span>
                </button>
              </div>

              {/* Scrollable Navigation Links */}
              <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-3.5 space-y-1.5">
                {NAV_ITEMS.map((item) => {
                  const isActive = path === item.path
                  return (
                    <AppLink
                      key={item.path}
                      to={item.path}
                      onAfterNavigate={() => setMobileMenuOpen(false)}
                      className={cn(
                        'flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 transition-all',
                        isActive
                          ? 'border-[#7B1E7A] bg-[#7B1E7A] text-white shadow-sm'
                          : 'border-[#F0E8F4] bg-[#FCF9FD] text-[#221229] hover:border-[#DFCEE8] hover:bg-[#F7EFFA]'
                      )}
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-bold">{item.label[locale]}</div>
                        <div
                          className={cn(
                            'mt-0.5 text-[11px] truncate',
                            isActive ? 'text-[#F5DFF7]' : 'text-[#7A6884]'
                          )}
                        >
                          {item.shortDesc[locale]}
                        </div>
                      </div>
                      <ChevronIcon
                        className={cn(
                          'h-4 w-4 shrink-0',
                          isActive ? 'text-white' : 'text-[#8B2386]'
                        )}
                      />
                    </AppLink>
                  )
                })}
              </div>

              {/* Sticky Drawer Actions */}
              <div className="shrink-0 border-t border-[#ECE3F0] bg-[#FCF9FD] p-4 pb-[max(1rem,env(safe-area-inset-bottom))] space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false)
                    window.setTimeout(() => {
                      onOpenBooking({
                        type: 'course',
                        service:
                          locale === 'ar'
                            ? 'باقة تميّز — 2,499 ريال'
                            : 'Tamayuz Package — 2,499 SAR',
                        price: 2499,
                      })
                    }, 60)
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#7B1E7A] py-3 text-sm font-bold text-white shadow-md hover:bg-[#631662] cursor-pointer"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>{HOME_COPY.primaryBtn[locale]}</span>
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={BRAND_CONTACT.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E2D4EA] bg-white py-2.5 text-xs font-bold text-[#3B2546] hover:border-[#7B1E7A] transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#7B1E7A]" />
                    <span>{locale === 'ar' ? 'واتساب' : 'WhatsApp'}</span>
                  </a>
                  <a
                    href={BRAND_CONTACT.companyProfilePdf}
                    download="top-beauty-company-profile.pdf"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E2D4EA] bg-white py-2.5 text-xs font-bold text-[#3B2546] hover:border-[#A68254] transition-colors"
                  >
                    <FileDown className="h-3.5 w-3.5 text-[#A68254]" />
                    <span>{locale === 'ar' ? 'الملف التعريفي' : 'Profile PDF'}</span>
                  </a>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
