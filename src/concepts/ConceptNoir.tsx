import { useRef, useState } from 'react'
import * as Tabs from '@radix-ui/react-tabs'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Crown,
  MapPin,
  Phone,
  Sparkles,
  Star,
} from 'lucide-react'
import { BeforeAfterSlider } from '../components/ui/BeforeAfterSlider'
import { BrandLogo } from '../components/ui/BrandLogo'
import { SpotlightCard } from '../components/ui/SpotlightCard'
import {
  NOIR_CATEGORIES,
  NOIR_MEMBERSHIPS,
  NOIR_RITUALS,
  SAUDI_BRANCHES,
} from '../data/conceptsData'
import { cn, formatSAR } from '../lib/utils'
import type { BookingPrefill, Locale } from '../types'

interface ConceptProps {
  locale: Locale
  onOpenBooking: (prefill?: BookingPrefill) => void
}

export function ConceptNoir({ locale, onOpenBooking }: ConceptProps) {
  const [activeTab, setActiveTab] = useState<string>('facial')
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const heroImgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25])

  const ArrowDir = locale === 'ar' ? ArrowLeft : ArrowRight

  const marqueeItems =
    locale === 'ar'
      ? [
          'الرياض · حي حطين',
          'إكسير الأوركيد الملكي والكافيار',
          'أجنحة كبار الشخصيات الخاصة',
          'جدة · الواجهة البحرية',
          'سبا فروة الرأس الياباني',
          'تقسيط تمارا وتابي بدون فوائد',
        ]
      : [
          'RIYADH · HITTIN FLAGSHIP',
          'ROYAL ORCHID & CAVIAR ELIXIR',
          'PRIVATE VIP SUITES',
          'JEDDAH · WATERFRONT',
          'JAPANESE HEAD SPA',
          '0% TAMARA & TABBY AVAILABLE',
        ]

  return (
    <div
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-[#09050B] text-[#FAF5FC] selection:bg-[#E216CF]/30"
    >
      {/* Top Luxury Navigation with Real Top Beauty Brand Logo */}
      <header className="sticky top-0 z-50 border-b border-[#E3A3EF]/15 bg-[#09050B]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 py-3.5">
          <a href="#noir-top" className="focus:outline-none">
            <BrandLogo
              variant="dark"
              size="md"
              subtitle={locale === 'ar' ? 'دار الجمال الفاخر · الرياض' : 'MAISON DE BEAUTÉ · RIYADH'}
            />
          </a>

          <nav className="hidden lg:flex items-center gap-9 text-xs tracking-wide text-[#C9B5D2]">
            <a href="#noir-rituals" className="hover:text-[#F0C6F9] transition-colors">
              {locale === 'ar' ? 'قائمة الطقوس' : 'Signature Rituals'}
            </a>
            <a href="#noir-luminosity" className="hover:text-[#F0C6F9] transition-colors">
              {locale === 'ar' ? 'نتائج الإشراقة' : 'Luminosity'}
            </a>
            <a href="#noir-suites" className="hover:text-[#F0C6F9] transition-colors">
              {locale === 'ar' ? 'الأجنحة الخاصة' : 'Private Suites'}
            </a>
            <a href="#noir-memberships" className="hover:text-[#F0C6F9] transition-colors">
              {locale === 'ar' ? 'العضوية الملكية' : 'The Private Circle'}
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 rounded-full border border-[#E3A3EF]/15 bg-white/[0.03] px-3.5 py-1.5 text-[11px] text-[#CEBBD6]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E216CF] animate-pulse" />
              <span>{locale === 'ar' ? 'حطين · مفتوح حتى ١١ م' : 'Hittin · Open until 11 PM'}</span>
            </div>
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7A0C6F] via-[#B413A6] to-[#E216CF] px-5 py-2.5 text-xs font-semibold text-white shadow-[0_10px_32px_rgba(226,22,207,0.3)] transition-all hover:brightness-110 cursor-pointer"
            >
              <span>{locale === 'ar' ? 'احجز جناحك' : 'Reserve Suite'}</span>
              <ArrowDir className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
            </button>
          </div>
        </div>
      </header>

      {/* CINEMATIC VELVET OBSIDIAN & ROYAL PLUM HERO */}
      <section
        id="noir-top"
        ref={heroRef}
        className="relative flex min-h-[88vh] items-center overflow-hidden"
      >
        <motion.div
          style={{ y: heroImgY, opacity: heroOpacity }}
          className="absolute inset-0 z-0"
        >
          <img
            src="/images/noir-brand-hero.jpg"
            alt="Top Beauty Velvet Noir Sanctuary"
            className="h-full w-full object-cover object-center scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09050B] via-[#09050B]/55 to-[#09050B]/30" />
          <div
            className={cn(
              'absolute inset-0',
              locale === 'ar'
                ? 'bg-gradient-to-l from-[#09050B]/95 via-[#0F0614]/65 to-transparent'
                : 'bg-gradient-to-r from-[#09050B]/95 via-[#0F0614]/65 to-transparent'
            )}
          />
          {/* Subtle brand plum-lilac atmospheric bloom */}
          <div className="pointer-events-none absolute -top-24 start-1/4 h-96 w-96 rounded-full bg-[#7A0C6F]/25 blur-[130px]" />
        </motion.div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 py-20 lg:py-28">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#E3A3EF]/35 bg-[#16081C]/80 px-4 py-1.5 text-xs text-[#F2D1FA] backdrop-blur-md"
            >
              <Crown className="h-3.5 w-3.5 text-[#E216CF]" />
              <span>
                {locale === 'ar'
                  ? 'أيقونة الجمال الفاخر في الرياض · جدة · الخبر'
                  : 'Haute Beauty & Private Wellness · Riyadh · Jeddah · Khobar'}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="mt-6 font-noir-serif text-4xl sm:text-6xl lg:text-7xl font-medium leading-[1.12] tracking-tight text-[#FCF8FE]"
            >
              {locale === 'ar' ? (
                <>
                  فنّ الجمال الملكي
                  <span className="block text-transparent bg-clip-text bg-gradient-to-l from-[#E3A3EF] via-[#F2C9FA] to-[#E216CF] mt-1">
                    بخصوصية مطلقة.
                  </span>
                </>
              ) : (
                <>
                  The Art of Couture
                  <span className="block italic text-transparent bg-clip-text bg-gradient-to-r from-[#E3A3EF] via-[#F5D6FC] to-[#E216CF]">
                    Beauty & Ritual.
                  </span>
                </>
              )}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16 }}
              className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#CEBBD6]"
            >
              {locale === 'ar'
                ? 'في Top Beauty نصمم لكِ تجربة عناية حسّية فائقة تجمع بين أسرار السبا الباريسي، أحدث بروتوكولات الإشراقة السويسرية، ودفء الضيافة السعودية داخل أجنحة خاصة بالكامل.'
                : 'Where Parisian haute skincare meets Swiss cellular mastery and warm Saudi hospitality—delivered inside whisper-quiet private architectural suites.'}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={() =>
                  onOpenBooking({
                    service:
                      locale === 'ar'
                        ? 'إكسير الأوركيد الملكي والكافيار الخلوي'
                        : 'Royal Orchid & Cellular Caviar Elixir',
                    price: 1850,
                  })
                }
                className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#7A0C6F] via-[#B413A6] to-[#E216CF] px-7 py-4 text-sm font-semibold text-white shadow-[0_14px_45px_rgba(226,22,207,0.36)] transition-all hover:scale-[1.02] cursor-pointer"
              >
                <span>{locale === 'ar' ? 'احجز تجربتك الملكية' : 'Book Private Experience'}</span>
                <ArrowDir className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </button>

              <a
                href="#noir-rituals"
                className="inline-flex items-center gap-2 rounded-full border border-[#E3A3EF]/35 bg-white/[0.04] px-7 py-4 text-sm font-medium text-[#FAF5FC] backdrop-blur-md transition-all hover:border-[#E3A3EF] hover:bg-[#7A0C6F]/25"
              >
                <span>{locale === 'ar' ? 'استكشف قائمة الطقوس' : 'Explore Ritual Menu'}</span>
              </a>
            </motion.div>

            {/* Editorial Metrics */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="mt-14 grid grid-cols-3 gap-6 border-t border-white/12 pt-8 max-w-lg"
            >
              <div>
                <div className="font-noir-serif text-3xl sm:text-4xl text-[#E3A3EF]">14</div>
                <div className="mt-1 text-xs text-[#A894B3]">
                  {locale === 'ar' ? 'جناح VIP مستقل' : 'Private VIP Suites'}
                </div>
              </div>
              <div className="border-s border-white/12 ps-6">
                <div className="font-noir-serif text-3xl sm:text-4xl text-[#E3A3EF]">4.98</div>
                <div className="mt-1 flex items-center gap-1 text-xs text-[#A894B3]">
                  <Star className="h-3 w-3 fill-[#E216CF] text-[#E216CF]" />
                  <span>{locale === 'ar' ? 'تقييم النخبة' : 'Client Rating'}</span>
                </div>
              </div>
              <div className="border-s border-white/12 ps-6">
                <div className="font-noir-serif text-3xl sm:text-4xl text-[#E3A3EF]">24/7</div>
                <div className="mt-1 text-xs text-[#A894B3]">
                  {locale === 'ar' ? 'كونسيرج شخصي' : 'Private Concierge'}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* LUXURY MARQUEE */}
      <div className="overflow-hidden border-y border-[#E3A3EF]/20 bg-gradient-to-r from-[#130718] via-[#1C0923] to-[#130718] py-4">
        <div
          className={cn(
            'flex w-max gap-12 text-xs tracking-[0.22em] text-[#E3A3EF] uppercase',
            locale === 'ar' ? 'animate-marquee-rtl' : 'animate-marquee-ltr'
          )}
        >
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <div key={i} className="flex items-center gap-12 whitespace-nowrap">
              <span>{item}</span>
              <Sparkles className="h-3 w-3 text-[#E216CF]" />
            </div>
          ))}
        </div>
      </div>

      {/* SIGNATURE RITUALS ATELIER (RADIX TABS + FRAMER LAYOUTID) */}
      <section id="noir-rituals" className="mx-auto max-w-7xl px-5 sm:px-8 py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-xs font-medium tracking-[0.22em] text-[#E3A3EF] uppercase">
              {locale === 'ar' ? 'أتيليه العناية الفاخرة' : 'THE COUTURE ATELIER'}
            </div>
            <h2 className="mt-3 font-noir-serif text-3xl sm:text-5xl text-[#FCF8FE]">
              {locale === 'ar' ? 'طقوس Top Beauty التوقيعية' : 'Signature House Rituals'}
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#B4A0BE] leading-relaxed">
            {locale === 'ar'
              ? 'كل جلسة تبدأ بتحليل حسي لاحتياجات بشرتك، ضيافة القهوة المختصة أو الشاي الأبيض، وتخصيص كامل للتركيبات.'
              : 'Every ritual begins with a bespoke consultation, artisanal tea hospitality, and hand-blended Swiss botanical actives.'}
          </p>
        </div>

        <Tabs.Root dir={locale === 'ar' ? 'rtl' : 'ltr'} value={activeTab} onValueChange={setActiveTab}>
          <Tabs.List className="flex flex-wrap gap-2 border-b border-white/10 pb-4 mb-8">
            {NOIR_CATEGORIES.map((cat) => {
              const isSelected = activeTab === cat.id
              return (
                <Tabs.Trigger
                  key={cat.id}
                  value={cat.id}
                  className={cn(
                    'relative rounded-full px-5 py-2.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer outline-none',
                    isSelected ? 'text-white' : 'text-[#B4A0BE] hover:text-white'
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="noirTabHighlight"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#7A0C6F] to-[#C814B8] shadow-[0_6px_24px_rgba(226,22,207,0.3)]"
                    />
                  )}
                  <span className="relative z-10">{cat.label[locale]}</span>
                </Tabs.Trigger>
              )
            })}
          </Tabs.List>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="divide-y divide-white/10 border-t border-b border-white/10"
            >
              {(NOIR_RITUALS[activeTab] || []).map((ritual) => (
                <div
                  key={ritual.id}
                  className="group flex flex-col md:flex-row md:items-center justify-between gap-6 py-7 transition-colors hover:bg-[#7A0C6F]/[0.08] px-3 sm:px-5 rounded-xl"
                >
                  <div className="max-w-2xl">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-noir-serif text-2xl sm:text-3xl text-[#FCF8FE] group-hover:text-[#F0C6F9] transition-colors">
                        {ritual.name[locale]}
                      </h3>
                      {ritual.highlight && (
                        <span className="rounded-full border border-[#E3A3EF]/40 bg-[#7A0C6F]/35 px-3 py-0.5 text-[11px] font-medium text-[#F4D0FC]">
                          {ritual.highlight[locale]}
                        </span>
                      )}
                    </div>
                    <p className="mt-2.5 text-sm text-[#B4A0BE] leading-relaxed">
                      {ritual.subtitle[locale]}
                    </p>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-6 shrink-0">
                    <div className="text-start md:text-end">
                      <div className="font-mono-num text-xl font-semibold text-[#E3A3EF]">
                        {formatSAR(ritual.price, locale)}
                      </div>
                      <div className="mt-1 flex items-center gap-1.5 text-xs text-[#9C88A7]">
                        <Clock className="h-3.5 w-3.5" />
                        <span>{ritual.duration[locale]}</span>
                        <span>·</span>
                        <span>
                          {locale === 'ar'
                            ? `٤ × ${Math.round(ritual.price / 4)} تمارا`
                            : `4×${Math.round(ritual.price / 4)} Tamara`}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onOpenBooking({
                          service: ritual.name[locale],
                          price: ritual.price,
                        })
                      }
                      className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E3A3EF]/35 bg-[#7A0C6F]/25 text-[#F0C6F9] transition-all group-hover:bg-gradient-to-r group-hover:from-[#7A0C6F] group-hover:to-[#E216CF] group-hover:text-white group-hover:border-transparent cursor-pointer"
                      aria-label={locale === 'ar' ? 'احجز الآن' : 'Reserve ritual'}
                    >
                      <ArrowUpRight className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </Tabs.Root>
      </section>

      {/* INTERACTIVE LUMINOSITY EXPERIENCE (BEFORE/AFTER DRAG SLIDER) */}
      <section
        id="noir-luminosity"
        className="border-y border-[#E3A3EF]/12 bg-gradient-to-b from-[#120717] to-[#09050B] py-24"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12 items-center gap-12 px-5 sm:px-8">
          <div className="lg:col-span-5 space-y-6">
            <div className="text-xs font-medium tracking-[0.22em] text-[#E3A3EF] uppercase">
              {locale === 'ar' ? 'نتائج فورية ملموسة' : 'VISIBLE RADIANCE'}
            </div>
            <h2 className="font-noir-serif text-3xl sm:text-5xl leading-[1.15] text-[#FCF8FE]">
              {locale === 'ar'
                ? 'إشراقة زجاجية من الجلسة الأولى'
                : 'Glass-Skin Luminosity After One Session'}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#B4A0BE]">
              {locale === 'ar'
                ? 'اسحبي المؤشر التفاعلي لاستكشاف الفرق في امتلاء البشرة وتوحيد التوهج بعد جلسة إكسير الأوركيد والكافيار — بدون احمرار أو فترة نقاهة، لتكوني جاهزة لمناسباتك في نفس المساء.'
                : 'Drag the optical reveal slider to explore the immediate hydration, tone clarity, and luminous bounce achieved after a single Royal Orchid Elixir—zero downtime, event-ready the same evening.'}
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="rounded-2xl border border-[#E3A3EF]/15 bg-[#7A0C6F]/10 p-5">
                <div className="font-noir-serif text-3xl text-[#E3A3EF]">+94%</div>
                <div className="mt-1 text-xs text-[#B4A0BE]">
                  {locale === 'ar' ? 'زيادة فورية في ترطيب البشرة' : 'Instant hydration uplift'}
                </div>
              </div>
              <div className="rounded-2xl border border-[#E3A3EF]/15 bg-[#7A0C6F]/10 p-5">
                <div className="font-noir-serif text-3xl text-[#E3A3EF]">0 min</div>
                <div className="mt-1 text-xs text-[#B4A0BE]">
                  {locale === 'ar' ? 'فترة نقاهة · جاهزة للمناسبات' : 'Downtime · Event-ready'}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onOpenBooking({
                  service:
                    locale === 'ar'
                      ? 'طقس لوميير لإشراقة العروس والمناسبات'
                      : 'Lumière Bridal Radiance Ritual',
                  price: 1450,
                })
              }
              className="inline-flex items-center gap-2 text-sm font-medium text-[#E3A3EF] hover:text-[#E216CF] underline-offset-8 hover:underline transition-colors cursor-pointer"
            >
              <span>
                {locale === 'ar' ? 'احجزي جلسة تحضير قبل المناسبات' : 'Reserve Pre-Event Glow Session'}
              </span>
              <ArrowDir className="h-4 w-4" />
            </button>
          </div>

          <div className="lg:col-span-7">
            <BeforeAfterSlider imageSrc="/images/noir-brand-portrait.jpg" locale={locale} />
          </div>
        </div>
      </section>

      {/* PRIVATE ARCHITECTURAL SUITES */}
      <section id="noir-suites" className="mx-auto max-w-7xl px-5 sm:px-8 py-24">
        <div className="relative overflow-hidden rounded-[2rem] border border-[#E3A3EF]/25 bg-[#120717]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="relative min-h-[360px] lg:col-span-7">
              <img
                src="/images/noir-brand-suite.jpg"
                alt="Top Beauty Private VIP Suite Riyadh"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#120717] via-transparent to-transparent lg:bg-none" />
              <div className="absolute top-5 start-5 rounded-full border border-[#E3A3EF]/30 bg-[#0D0511]/70 px-4 py-1.5 text-xs text-[#F5D6FC] backdrop-blur-md">
                {locale === 'ar' ? 'أجنحة Top Beauty الخاصة · الرياض' : 'Top Beauty Private Suite · Riyadh'}
              </div>
            </div>

            <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-5 space-y-6">
              <div className="text-xs tracking-[0.22em] text-[#E3A3EF] uppercase">
                {locale === 'ar' ? 'الخصوصية كأعلى درجات الرفاهية' : 'DISCRETION AS LUXURY'}
              </div>
              <h2 className="font-noir-serif text-3xl sm:text-4xl text-[#FCF8FE] leading-tight">
                {locale === 'ar'
                  ? 'أجنحة مستقلة بالكامل بمدخل خاص وخدمة Valet'
                  : 'Whisper-Quiet Private Suites with Direct Valet Arrival'}
              </h2>
              <p className="text-sm text-[#B4A0BE] leading-relaxed">
                {locale === 'ar'
                  ? 'صُممت أجنحتنا بعزل صوتي كامل، مشربيات داكنة معاصرة، ولمسات مخملية برقوقية مع حمام بخار خاص داخل كل جناح لرحلة عناية في هدوء تام.'
                  : 'Acoustically isolated suites featuring obsidian architectural screens, royal plum velvet accents, and en-suite steam rooms for complete serenity.'}
              </p>

              <ul className="space-y-3 pt-1 text-sm text-[#E4D5EC]">
                {[
                  {
                    ar: 'دخول مباشر من مصعد كبار الشخصيات',
                    en: 'Direct private VIP elevator access',
                  },
                  {
                    ar: 'قائمة ضيافة فاخرة وشاي أبيض ومشروبات كولاجين',
                    en: 'Curated hospitality & collagen elixirs',
                  },
                  {
                    ar: 'إمكانية حجز الجناح الثنائي للصديقات أو العروس',
                    en: 'Dual suite booking for bridal parties',
                  },
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#7A0C6F]/50 text-[#E3A3EF]">
                      <Check className="h-3 w-3" />
                    </span>
                    <span>{item[locale]}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() =>
                    onOpenBooking({
                      service:
                        locale === 'ar'
                          ? 'تجربة الجناح الملكي — نصف يوم'
                          : 'The Royal Private Suite — Half Day',
                      price: 3400,
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-full border border-[#E3A3EF]/50 bg-[#7A0C6F]/30 px-6 py-3 text-xs font-semibold text-[#F4D0FC] hover:bg-gradient-to-r hover:from-[#7A0C6F] hover:to-[#E216CF] hover:text-white hover:border-transparent transition-all cursor-pointer"
                >
                  <span>{locale === 'ar' ? 'طلب حجز الجناح الملكي' : 'Request Royal Suite'}</span>
                  <ArrowDir className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VIP MEMBERSHIPS — SPOTLIGHT CARDS */}
      <section id="noir-memberships" className="mx-auto max-w-7xl px-5 sm:px-8 pb-24">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="text-xs tracking-[0.22em] text-[#E3A3EF] uppercase">
            {locale === 'ar' ? 'نادي النخبة' : 'THE PRIVATE CIRCLE'}
          </div>
          <h2 className="mt-3 font-noir-serif text-3xl sm:text-5xl text-[#FCF8FE]">
            {locale === 'ar' ? 'عضويات Top Beauty الحصرية' : 'Bespoke House Memberships'}
          </h2>
          <p className="mt-3 text-sm text-[#B4A0BE]">
            {locale === 'ar'
              ? 'مزايا استثنائية محدودة العدد سنوياً لضمان أعلى مستوى من الخصوصية والاهتمام الفردي.'
              : 'Strictly limited annual invitations ensuring unhurried hospitality and priority suite availability.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {NOIR_MEMBERSHIPS.map((m) => (
            <SpotlightCard
              key={m.id}
              spotlightColor={
                m.featured ? 'rgba(226, 22, 207, 0.22)' : 'rgba(227, 163, 239, 0.14)'
              }
              className={cn(
                'rounded-3xl border p-8 transition-all',
                m.featured
                  ? 'border-[#E3A3EF]/55 bg-gradient-to-b from-[#230B2B] to-[#110616] shadow-[0_24px_75px_rgba(122,12,111,0.28)]'
                  : 'border-white/10 bg-[#110616]'
              )}
            >
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs tracking-[0.18em] text-[#E3A3EF] uppercase">
                      {m.cadence[locale]}
                    </span>
                    {m.featured && (
                      <span className="rounded-full bg-gradient-to-r from-[#7A0C6F] to-[#E216CF] px-3 py-0.5 text-[11px] font-semibold text-white">
                        {locale === 'ar' ? 'اختيار النخبة' : 'Most Coveted'}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-noir-serif text-3xl text-[#FCF8FE]">
                    {m.tier[locale]}
                  </h3>

                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="font-mono-num text-3xl font-semibold text-[#F0C6F9]">
                      {formatSAR(m.price, locale)}
                    </span>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-[#B4A0BE]">
                    {m.desc[locale]}
                  </p>

                  <ul className="mt-7 space-y-3 border-t border-white/10 pt-6">
                    {m.perks.map((perk, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-[#E4D5EC]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E216CF]" />
                        <span>{perk[locale]}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onOpenBooking({
                      service: `${locale === 'ar' ? 'طلب انضمام — ' : 'Membership Inquiry — '}${m.tier[locale]}`,
                      price: m.price,
                    })
                  }
                  className={cn(
                    'mt-8 w-full rounded-full py-3.5 text-xs font-semibold transition-all cursor-pointer',
                    m.featured
                      ? 'bg-gradient-to-r from-[#7A0C6F] via-[#B413A6] to-[#E216CF] text-white hover:brightness-110'
                      : 'border border-white/15 bg-white/[0.04] text-[#FAF5FC] hover:border-[#E3A3EF]/60 hover:text-[#F0C6F9]'
                  )}
                >
                  {locale === 'ar' ? 'تقديم طلب العضوية' : 'Request Membership'}
                </button>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>

      {/* EDITORIAL FOOTER */}
      <footer className="border-t border-[#E3A3EF]/15 bg-[#060308] pt-16 pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
            <div className="md:col-span-1 space-y-4">
              <BrandLogo variant="dark" size="lg" />
              <p className="text-xs leading-relaxed text-[#9C88A7]">
                {locale === 'ar'
                  ? 'دار الجمال والعناية الفاخرة في المملكة العربية السعودية. فخامة هادئة، نتائج ملموسة، وخصوصية لا تُضاهى.'
                  : 'Saudi Arabia’s premier haute beauty house. Quiet luxury, measurable radiance, absolute discretion.'}
              </p>
            </div>
            {SAUDI_BRANCHES.map((b) => (
              <div key={b.id} className="space-y-2 text-xs">
                <div className="flex items-center gap-1.5 font-semibold text-[#E3A3EF]">
                  <MapPin className="h-3.5 w-3.5 text-[#E216CF]" />
                  <span>{b.name[locale]}</span>
                </div>
                <div className="text-[#9C88A7]">{b.hours[locale]}</div>
                <div className="flex items-center gap-1.5 font-mono-num text-[#CEBBD6]" dir="ltr">
                  <Phone className="h-3 w-3" />
                  <span>{b.phone}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#7D6A88]">
            <span>
              {locale === 'ar'
                ? '© ٢٠٢٦ Top Beauty المملكة العربية السعودية · جميع الحقوق محفوظة'
                : '© 2026 Top Beauty Saudi Arabia · All Rights Reserved'}
            </span>
            <span>{locale === 'ar' ? 'جميع الأسعار شاملة ضريبة القيمة المضافة ١٥٪' : 'All prices include 15% KSA VAT'}</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
