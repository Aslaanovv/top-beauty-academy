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
import { BRAND_CONTACT, NAV_ITEMS } from '../../data/academyData'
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

  // Close mobile menu automatically whenever route changes
  useEffect(() => {
    setMobileMenuOpen(false)
  }, [path])

  // Prevent background page scroll while mobile drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])

  const ChevronIcon = locale === 'ar' ? ChevronLeft : ChevronRight

  return (
    <>
      {/* OFFICIAL TOP CONTACT & TVTC ACCREDITATION BAR */}
      <div className="border-b border-white/10 bg-[#08020D] text-[#DBC9E4] text-[11px]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 sm:px-8 py-2">
          <div className="flex items-center gap-2">
            <Award className="h-3.5 w-3.5 shrink-0 text-[#C9A574]" />
            <span className="font-medium text-[#F2E7F7]">
              {locale === 'ar'
                ? 'أكاديمية ومنصة تدريبية معتمدة من المؤسسة العامة للتدريب التقني والمهني (TVTC)'
                : 'Accredited by the Technical & Vocational Training Corporation (TVTC)'}
            </span>
          </div>

          <div className="hidden md:flex items-center gap-5 font-mono-num text-[11px] text-[#C8B2D4]">
            <a
              href={`tel:${BRAND_CONTACT.phoneRaw}`}
              dir="ltr"
              className="inline-flex items-center gap-1.5 hover:text-[#E216CF] transition-colors"
            >
              <Phone className="h-3 w-3 text-[#E216CF]" />
              <span>{BRAND_CONTACT.phoneDisplay}</span>
            </a>
            <span className="opacity-30">|</span>
            <a
              href={`mailto:${BRAND_CONTACT.email}`}
              dir="ltr"
              className="inline-flex items-center gap-1.5 hover:text-[#E216CF] transition-colors"
            >
              <Mail className="h-3 w-3 text-[#C9A574]" />
              <span>{BRAND_CONTACT.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* STICKY MAIN NAVIGATION BAR — DEEP OBSIDIAN-PLUM SHOWCASING THE NEW TOP BEAUTY LOGO */}
      <header className="sticky top-0 z-50 border-b border-white/12 bg-[#0E0416]/95 backdrop-blur-xl shadow-[0_8px_32px_rgba(8,2,13,0.32)]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-8 py-3">
          {/* Brand Logo */}
          <AppLink
            to="/"
            className="flex items-center gap-3 focus:outline-none group"
            aria-label="Top Beauty Home"
          >
            <BrandLogo
              variant="dark"
              size="md"
              subtitle={
                locale === 'ar'
                  ? 'أكاديمية تدريبية معتمدة'
                  : 'BEAUTY • EDUCATION • EXPERTISE'
              }
            />
          </AppLink>

          {/* Desktop Navigation — Every Item Navigates to Its Own Dedicated Page */}
          <nav
            aria-label={locale === 'ar' ? 'القائمة الرئيسية' : 'Main Navigation'}
            className="hidden xl:flex items-center gap-1 rounded-2xl border border-white/10 bg-white/[0.04] p-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = path === item.path
              return (
                <AppLink
                  key={item.path}
                  to={item.path}
                  className={cn(
                    'relative rounded-xl px-3 py-2 text-xs font-semibold transition-all whitespace-nowrap',
                    isActive
                      ? 'bg-gradient-to-r from-[#7A0C6F] to-[#CE14BD] text-white shadow-[0_2px_14px_rgba(226,22,207,0.38)]'
                      : 'text-[#DECFE6] hover:bg-white/[0.08] hover:text-white'
                  )}
                >
                  {item.label[locale]}
                </AppLink>
              )
            })}
          </nav>

          {/* Right / End Action Buttons + Mobile Hamburger Button */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={onToggleLocale}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] px-3 py-2.5 text-xs font-bold text-[#F5ECF9] hover:border-[#E216CF] hover:bg-white/12 transition-colors cursor-pointer"
              aria-label={locale === 'ar' ? 'Switch to English' : 'التحويل للعربية'}
            >
              <Globe className="h-3.5 w-3.5 text-[#E3A3EF]" />
              <span>{locale === 'ar' ? 'EN' : 'عربي'}</span>
            </button>

            <button
              type="button"
              onClick={() =>
                onOpenBooking({
                  type: 'course',
                  service:
                    locale === 'ar'
                      ? 'التسجيل في إحدى دورات توب بيوتي المعتمدة'
                      : 'Enroll in an Accredited Top Beauty Course',
                })
              }
              className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7A0C6F] via-[#B411A5] to-[#E216CF] px-4 py-2.5 text-xs font-bold text-white shadow-[0_4px_20px_rgba(226,22,207,0.35)] hover:brightness-110 transition-all cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#FBE8FF]" />
              <span>{locale === 'ar' ? 'سجّل الآن' : 'Enroll Now'}</span>
            </button>

            {/* Mobile & Tablet Menu Button — Visible Below xl */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-expanded={mobileMenuOpen}
              aria-label={locale === 'ar' ? 'فتح القائمة الرئيسية' : 'Open main menu'}
              className="xl:hidden inline-flex items-center gap-2 rounded-xl border border-[#E216CF]/45 bg-white/[0.09] px-3.5 py-2.5 text-xs font-bold text-white hover:bg-[#7A0C6F] transition-colors cursor-pointer"
            >
              <Menu className="h-5 w-5 text-[#E3A3EF]" />
              <span>{locale === 'ar' ? 'القائمة' : 'Menu'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* FULL RESPONSIVE MOBILE & TABLET NAVIGATION DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-[95] xl:hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-[#06010A]/80 backdrop-blur-md"
            />

            {/* Slide-Over Panel */}
            <motion.aside
              dir={locale === 'ar' ? 'rtl' : 'ltr'}
              initial={{ x: locale === 'ar' ? '100%' : '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: locale === 'ar' ? '100%' : '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className={cn(
                'fixed top-0 bottom-0 flex w-[88vw] max-w-sm flex-col bg-[#0E0416] text-white shadow-2xl border-white/12',
                locale === 'ar' ? 'right-0 border-l' : 'left-0 border-r'
              )}
            >
              {/* Mobile Drawer Sticky Header with New Logo & Clear X Button */}
              <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/12 bg-[#140620] px-5 py-4">
                <BrandLogo
                  variant="dark"
                  size="sm"
                  subtitle={locale === 'ar' ? 'القائمة الرئيسية' : 'MAIN MENU'}
                />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label={locale === 'ar' ? 'إغلاق القائمة' : 'Close menu'}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-white/25 bg-white/10 text-white hover:border-[#E216CF] hover:bg-[#E216CF] transition-all cursor-pointer"
                >
                  <X className="h-5 w-5 stroke-[2.5]" />
                </button>
              </div>

              {/* Scrollable Navigation Links */}
              <div className="flex-1 overflow-y-auto px-4 py-4 space-y-1.5">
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
                          ? 'border-[#E216CF]/60 bg-gradient-to-r from-[#7A0C6F]/80 to-[#C812B7]/70 text-white shadow-md'
                          : 'border-white/8 bg-white/[0.03] text-[#E6D8EE] hover:border-white/20 hover:bg-white/[0.07]'
                      )}
                    >
                      <div>
                        <div className="text-sm font-bold">{item.label[locale]}</div>
                        <div
                          className={cn(
                            'mt-0.5 text-[11px]',
                            isActive ? 'text-[#F9E3FF]' : 'text-[#A893B5]'
                          )}
                        >
                          {item.shortDesc[locale]}
                        </div>
                      </div>
                      <ChevronIcon
                        className={cn(
                          'h-4 w-4 shrink-0',
                          isActive ? 'text-white' : 'text-[#C9A574]'
                        )}
                      />
                    </AppLink>
                  )
                })}
              </div>

              {/* Mobile Drawer Quick Actions Footer */}
              <div className="shrink-0 border-t border-white/12 bg-[#140620] p-4 space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false)
                    onOpenBooking({
                      type: 'course',
                      service:
                        locale === 'ar'
                          ? 'التسجيل في إحدى دورات توب بيوتي المعتمدة'
                          : 'Enroll in an Accredited Top Beauty Course',
                    })
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7A0C6F] via-[#B411A5] to-[#E216CF] py-3 text-sm font-bold text-white shadow-lg cursor-pointer"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>{locale === 'ar' ? 'سجّل في دورة الآن' : 'Enroll in a Course'}</span>
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={BRAND_CONTACT.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] py-2.5 text-xs font-semibold text-[#F1E5F7] hover:border-[#25D366] transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" />
                    <span>{locale === 'ar' ? 'واتساب' : 'WhatsApp'}</span>
                  </a>
                  <a
                    href={BRAND_CONTACT.companyProfilePdf}
                    download="top-beauty-company-profile.pdf"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] py-2.5 text-xs font-semibold text-[#F1E5F7] hover:border-[#C9A574] transition-colors"
                  >
                    <FileDown className="h-3.5 w-3.5 text-[#C9A574]" />
                    <span>{locale === 'ar' ? 'الملف التعريفي' : 'Profile PDF'}</span>
                  </a>
                </div>

                <div dir="ltr" className="pt-1 text-center font-mono-num text-[11px] text-[#B9A3C5]">
                  {BRAND_CONTACT.phoneDisplay} · {BRAND_CONTACT.email}
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
