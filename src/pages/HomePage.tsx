import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Gift,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react'
import { BrandLogo } from '../components/ui/BrandLogo'
import { CountUp } from '../components/ui/CountUp'
import { CourseRegistrationAction } from '../components/ui/CourseRegistrationAction'
import { EditorialHeading } from '../components/ui/EditorialHeading'
import { DecemberProgramSection } from '../components/ui/DecemberProgramSection'
import { Reveal } from '../components/ui/Reveal'
import {
  ABOUT_CONTENT,
  ACADEMY_COURSES,
  BLOG_COPY,
  BLOG_POSTS,
  BRAND_CONTACT,
  CHAMPIONSHIP_2026,
  CONSULTATION_PREFILL,
  COURSES_COPY,
  HOME_COPY,
  OFFICIAL_PARTNERS,
  SERVICE_PILLARS,
  SUBSCRIPTION_PACKAGES,
  SUCCESS_PARTNERS_COPY,
} from '../data/academyData'
import { AppLink } from '../lib/router'
import { cn, formatSAR } from '../lib/utils'
import type { BookingPrefill, Locale } from '../types'

interface HomePageProps {
  locale: Locale
  onOpenBooking: (prefill?: BookingPrefill) => void
}

export function HomePage({ locale, onOpenBooking }: HomePageProps) {
  const ArrowDir = locale === 'ar' ? ArrowLeft : ArrowRight
  const arrowHoverClass =
    locale === 'ar' ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'

  return (
    <div className="bg-white text-[#221229]">
      {/* 1. LUMINOUS EDITORIAL WHITE HERO (EXACT COPYWRITER SECTION 1) */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FCF9FD] via-white to-[#FAF6FC] border-b border-[#ECE3F0]">
        <div className="pointer-events-none absolute -top-28 start-10 h-96 w-96 rounded-full bg-[#8B2386]/[0.05] blur-[120px]" />
        <div className="pointer-events-none absolute bottom-0 end-0 h-96 w-96 rounded-full bg-[#D4B487]/[0.08] blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-8 pt-8 sm:pt-12 lg:pt-14 pb-14 sm:pb-22 lg:pb-26">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7 space-y-6 sm:space-y-8"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E5D8EC] bg-white px-4 py-1.5 text-xs font-bold text-[#7B1E7A] shadow-2xs">
                <Award className="h-4 w-4 shrink-0 text-[#9A784C]" />
                <span>
                  {locale === 'ar'
                    ? 'معتمدة من المؤسسة العامة للتدريب التقني والمهني (TVTC) · الرياض'
                    : 'TVTC Accredited Beauty Academy · Riyadh'}
                </span>
              </div>

              <EditorialHeading
                locale={locale}
                as="h1"
                before={HOME_COPY.headline.before[locale]}
                accent={HOME_COPY.headline.accent[locale]}
                after={HOME_COPY.headline.after?.[locale]}
                className="text-[28px] sm:text-[40px] lg:text-[44px]"
              />

              <p className="max-w-2xl text-sm sm:text-base leading-[1.95] text-[#5A4A63]">
                {HOME_COPY.description[locale]}
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5 pt-1">
                <AppLink
                  to="/courses"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#7B1E7A] px-7 py-4 text-sm font-bold text-white shadow-[0_10px_28px_rgba(123,30,122,0.2)] hover:bg-[#631662] transition-all"
                >
                  <Sparkles className="h-4 w-4 text-[#F6DDF8]" />
                  <span>{HOME_COPY.primaryBtn[locale]}</span>
                  <ArrowDir className={cn('h-4 w-4 transition-transform', arrowHoverClass)} />
                </AppLink>

                <button
                  type="button"
                  onClick={() =>
                    onOpenBooking({
                      type: 'course',
                      service: CONSULTATION_PREFILL[locale],
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#DFCEE8] bg-white px-7 py-4 text-sm font-bold text-[#3B2546] hover:border-[#7B1E7A] hover:bg-[#FAF4FC] transition-all cursor-pointer"
                >
                  <span>{HOME_COPY.secondaryBtn[locale]}</span>
                </button>
              </div>

              {/* Authentic Academy Metrics (from محتو اضافي.pdf) */}
              <div className="grid grid-cols-3 gap-4 sm:gap-6 border-t border-[#EAE0EF] pt-7 sm:pt-8">
                <div>
                  <div className="text-xl sm:text-3xl font-bold text-[#7B1E7A]">
                    <CountUp value={BRAND_CONTACT.certifiedGraduatesCount} suffix="+" />
                  </div>
                  <div className="mt-1.5 text-xs leading-relaxed text-[#6B5A75]">
                    {locale === 'ar' ? 'متدربة حاصلة على شهاداتنا' : 'Certified Graduates'}
                  </div>
                </div>
                <div className="border-s border-[#EAE0EF] ps-4 sm:ps-6">
                  <div className="text-xl sm:text-3xl font-bold text-[#221229]">
                    <CountUp value={4} />
                    <span> + TVTC</span>
                  </div>
                  <div className="mt-1.5 text-xs leading-relaxed text-[#6B5A75]">
                    {locale === 'ar' ? '٤ شهادات دولية + اعتماد TVTC' : '4 Global Certs + TVTC'}
                  </div>
                </div>
                <div className="border-s border-[#EAE0EF] ps-4 sm:ps-6">
                  <div className="text-xl sm:text-3xl font-bold text-[#9A784C]">
                    <CountUp value={500} />
                    <span> {locale === 'ar' ? 'ر.س' : 'SAR'}</span>
                  </div>
                  <div className="mt-1.5 text-xs leading-relaxed text-[#6B5A75]">
                    {locale === 'ar' ? '٥ نقاط ترحيبية في «توب نقاطي»' : '5 Top Niqati Welcome Points'}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Light Framed Editorial Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="lg:col-span-5 space-y-3.5"
            >
              <div className="relative overflow-hidden rounded-3xl border border-[#E6DAE9] bg-white p-2.5 shadow-[0_18px_50px_rgba(34,18,41,0.07)]">
                <div className="overflow-hidden rounded-2xl bg-[#F6F0F8]">
                  <img
                    src="/images/academy-international-experts.jpeg"
                    alt={locale === 'ar'
                      ? 'مجموعة من الخبراء والخبيرات والمدربين والمدربات الدوليين في أكاديمية توب بيوتي'
                      : 'A group of international beauty experts at Top Beauty Academy'}
                    fetchPriority="high"
                    decoding="async"
                    className="aspect-[3/2] w-full object-contain"
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between gap-3 rounded-2xl bg-[#FCF9FD] border border-[#F0E7F4] px-4 py-3">
                  <BrandLogo variant="light" size="sm" />
                  <div className="text-end">
                    <div className="text-xs font-bold text-[#221229]">
                      {locale === 'ar' ? 'الرياض · خبراء وخبيرات من شرق آسيا وأوروبا' : 'Riyadh · Experts from East Asia & Europe'}
                    </div>
                    <div className="text-[10px] font-semibold text-[#9A784C]">
                      BEAUTY • EDUCATION • EXPERTISE
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <AppLink
                  to="/courses"
                  className="rounded-2xl border border-[#E8DEEE] bg-white p-4 hover:border-[#7B1E7A]/50 hover:shadow-sm transition-all"
                >
                  <Gift className="h-5 w-5 text-[#8B2386]" />
                  <div className="mt-2 text-xs font-bold text-[#221229]">
                    {locale === 'ar' ? 'باقات تبدأ من ١,٩٩٩ ر.س' : 'Packages from 1,999 SAR'}
                  </div>
                  <div className="mt-0.5 text-[11px] text-[#6E5C78]">
                    {locale === 'ar' ? 'مع ٥ نقاط ترحيبية ←' : 'With 5 welcome points →'}
                  </div>
                </AppLink>

                <AppLink
                  to="/courses"
                  className="rounded-2xl border border-[#E8DFD2] bg-[#FCF9F4] p-4 hover:border-[#A68254]/60 hover:shadow-sm transition-all"
                >
                  <Trophy className="h-5 w-5 text-[#9A784C]" />
                  <div className="mt-2 text-xs font-bold text-[#221229]">
                    {locale === 'ar' ? 'بطولة توب بيوتي ٢٠٢٦' : '2026 Championship'}
                  </div>
                  <div className="mt-0.5 text-[11px] text-[#7A6852]">
                    {locale === 'ar' ? 'المركز الأول سيارة + رحلة ←' : 'Car + Europe/Asia trip →'}
                  </div>
                </AppLink>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT US SECTION (EXACT COPYWRITER SECTION 2) */}
      <section className="bg-white py-16 sm:py-22 border-b border-[#EFE8F3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
            <Reveal className="lg:col-span-6 space-y-5">
              <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-bold text-[#8B2386]">
                <BrandLogo variant="light" size="sm" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#8B2386]" />
                <span>{ABOUT_CONTENT.sectionTag[locale]}</span>
              </div>

              <EditorialHeading
                locale={locale}
                as="h2"
                before={ABOUT_CONTENT.headline.before[locale]}
                accent={ABOUT_CONTENT.headline.accent[locale]}
                after={ABOUT_CONTENT.headline.after?.[locale]}
                className="text-2xl sm:text-4xl"
              />

              <p className="text-sm sm:text-base leading-[1.85] text-[#5A4A63]">
                {ABOUT_CONTENT.summary[locale]}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  {
                    ar: 'معتمدة من TVTC',
                    en: 'TVTC Accredited',
                  },
                  {
                    ar: 'في قلب الرياض',
                    en: 'In the heart of Riyadh',
                  },
                  {
                    ar: '+792 خريجة معتمدة',
                    en: '792+ certified graduates',
                  },
                ].map((chip) => (
                  <span
                    key={chip.en}
                    className="rounded-full border border-[#E5D8EC] bg-[#FCF9FD] px-3.5 py-1.5 text-[11px] font-bold text-[#7B1E7A]"
                  >
                    {chip[locale]}
                  </span>
                ))}
              </div>

              <div className="pt-1">
                <AppLink
                  to="/about"
                  className="group inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#7B1E7A] hover:text-[#5B145A] transition-colors"
                >
                  <span>{locale === 'ar' ? 'اكتشفي المزيد عن قصتنا ورؤيتنا' : 'Read more about our story'}</span>
                  <ArrowDir className={cn('h-4 w-4 transition-transform', arrowHoverClass)} />
                </AppLink>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6 space-y-3.5">
              <div className="relative overflow-hidden rounded-3xl border border-[#E6DAE9] bg-white p-2.5 shadow-[0_18px_50px_rgba(34,18,41,0.07)]">
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src="/images/academy-hero-stage.jpg"
                    alt={locale === 'ar'
                      ? 'أكاديمية توب بيوتي — منصة تدريب توب بيوتي في الرياض'
                      : 'Top Beauty Academy — the Top Beauty training stage in Riyadh'}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/9] w-full object-cover"
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between gap-3 rounded-2xl bg-[#FCF9FD] border border-[#F0E7F4] px-4 py-3">
                  <div className="text-xs font-bold text-[#221229]">
                    {locale === 'ar' ? 'أكاديمية توب بيوتي — الرياض' : 'Top Beauty Academy — Riyadh'}
                  </div>
                  <div className="text-[10px] font-semibold text-[#9A784C]">
                    {locale === 'ar' ? 'أُتقني فن الجمال بروح المحترفات' : 'Master beauty with a professional spirit'}
                  </div>
                </div>
              </div>

              {ABOUT_CONTENT.points.map((pt, idx) => (
                <div
                  key={idx}
                  className={cn(
                    'flex items-start gap-3.5 rounded-2xl border p-5 shadow-2xs',
                    idx === 0
                      ? 'border-[#D9BEDF] bg-gradient-to-b from-[#FCF5FD] to-white'
                      : 'border-[#ECE2F0] bg-[#FCF9FD]'
                  )}
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F6ECF9] font-mono-num text-xs font-bold text-[#7B1E7A]">
                    0{idx + 1}
                  </span>
                  <p className="text-sm sm:text-base font-medium leading-relaxed text-[#35213E] pt-1">
                    {pt[locale]}
                  </p>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. YOUR LEARNING PATHS — 5 CARDS (EXACT COPYWRITER SECTION 3) */}
      <section className="bg-[#FAF7FC] py-16 sm:py-22 border-b border-[#EFE8F3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10 sm:mb-12">
            <div className="max-w-3xl">
              <div className="text-xs font-bold text-[#8B2386] mb-3">
                {COURSES_COPY.eyebrow[locale]}
              </div>
              <EditorialHeading
                locale={locale}
                as="h2"
                before={COURSES_COPY.headline.before[locale]}
                accent={COURSES_COPY.headline.accent[locale]}
                after={COURSES_COPY.headline.after?.[locale]}
                className="text-2xl sm:text-[34px]"
              />
            </div>
            <AppLink
              to="/courses"
              className="group inline-flex items-center gap-2 rounded-xl border border-[#DFCEE8] bg-white px-5 py-3 text-xs font-bold text-[#3B2546] hover:border-[#7B1E7A] hover:text-[#7B1E7A] transition-colors self-start md:self-auto"
            >
              <span>{locale === 'ar' ? 'استعراض كافة الباقات والدورات' : 'Explore All Courses & Packages'}</span>
              <ArrowDir className={cn('h-4 w-4 transition-transform', arrowHoverClass)} />
            </AppLink>
          </div>

          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {SERVICE_PILLARS.map((pillar) => (
              <AppLink
                key={pillar.id}
                to="/courses"
                query={{ track: pillar.id }}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#EAE0EF] bg-white shadow-2xs hover:shadow-[0_16px_40px_rgba(34,18,41,0.07)] hover:border-[#D4B8DF] transition-all"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#F5EFF8]">
                  <img
                    src={pillar.image}
                    alt={pillar.title[locale]}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#F7EFFA] font-mono-num text-xs font-bold text-[#7B1E7A]">
                        {pillar.number}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#7B1E7A]">
                        <span>{locale === 'ar' ? 'اكتشفي المسار' : 'Explore'}</span>
                        <ArrowDir className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    <h3 className="mt-3 text-lg sm:text-xl font-bold text-[#221229] group-hover:text-[#7B1E7A] transition-colors">
                      {pillar.title[locale]}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#5E4E68] leading-relaxed">
                      {pillar.shortDesc[locale]}
                    </p>
                  </div>
                </div>
              </AppLink>
            ))}

            {/* 5th Copywriter Card: تعلّمي من الخبراء / Learn from the Experts */}
            <AppLink
              to="/trainers"
              className="group flex flex-col justify-between rounded-3xl border border-[#E5D4EC] bg-gradient-to-b from-white to-[#FAF3FC] p-6 sm:p-7 shadow-2xs hover:shadow-md hover:border-[#8B2386]/50 transition-all md:col-span-2 lg:col-span-2"
            >
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center h-full">
                <div className="sm:col-span-7 space-y-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E4D2EC] bg-white px-3 py-1 text-[11px] font-bold text-[#7B1E7A]">
                    <Users className="h-3.5 w-3.5" />
                    <span>05 · {COURSES_COPY.fifthCardLearnFromExperts.title[locale]}</span>
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#221229] group-hover:text-[#7B1E7A] transition-colors">
                    {COURSES_COPY.fifthCardLearnFromExperts.title[locale]}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#5A4A63]">
                    {COURSES_COPY.fifthCardLearnFromExperts.desc[locale]}
                  </p>
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7B1E7A] pt-1">
                    <span>{locale === 'ar' ? 'التعرّف على المدربين والمدربات والخبراء والخبيرات الدوليين' : 'Meet your trainers & global experts'}</span>
                    <ArrowDir className={cn('h-4 w-4 transition-transform', arrowHoverClass)} />
                  </div>
                </div>
                <div className="sm:col-span-5 overflow-hidden rounded-2xl border border-[#EAE0EF]">
                  <img
                    src="/images/event-dubai.jpg"
                    alt={COURSES_COPY.fifthCardLearnFromExperts.title[locale]}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/11] w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </AppLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. DATED DECEMBER PROGRAM & TRAINER SELECTION */}
      <div className="bg-[#FAF7FC] border-b border-[#EFE8F3]">
        <DecemberProgramSection locale={locale} onOpenBooking={onOpenBooking} />
      </div>

      {/* 5. CURRENT COURSES & REGISTRATION */}
      <section className="bg-white py-16 sm:py-22 border-b border-[#EFE8F3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10 sm:mb-12">
            <div className="max-w-3xl">
              <div className="text-xs font-bold text-[#8B2386] mb-3">
                {locale === 'ar' ? 'الدورات التدريبية الحالية' : 'Current Courses'}
              </div>
              <EditorialHeading
                locale={locale}
                as="h2"
                before={locale === 'ar' ? 'اختاري دورتك في ' : 'Explore our '}
                accent={locale === 'ar' ? 'مجالات الجمال،' : 'beauty courses,'}
                className="text-2xl sm:text-[34px]"
              />
            </div>
            <AppLink
              to="/trainers"
              className="group inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#7B1E7A] hover:text-[#5B145A]"
            >
              <span>{locale === 'ar' ? 'استعراض فريق المدربين والمدربات والخبراء والخبيرات' : 'Meet All Trainers & Experts'}</span>
              <ArrowDir className={cn('h-4 w-4 transition-transform', arrowHoverClass)} />
            </AppLink>
          </div>

          <Reveal>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {ACADEMY_COURSES.map((course) => (
              <article
                key={course.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-[#EAE0EF] bg-white shadow-2xs transition-all hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#F5EEF8]">
                  <img
                    src={course.image}
                    alt={course.title[locale]}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute top-3 start-3 inline-flex h-8 min-w-8 items-center justify-center rounded-lg bg-white/95 px-2 font-mono-num text-xs font-bold text-[#221229] shadow-sm">
                    {course.badgeNumber}
                  </span>
                </div>

                <div className="flex flex-1 flex-col gap-3 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-bold text-[#7B1E7A]">
                    <span>{SERVICE_PILLARS.find((pillar) => pillar.id === course.trackId)?.title[locale]}</span>
                    <span className="font-mono-num">{course.duration[locale]}</span>
                    <span>{course.location[locale]}</span>
                    {course.price != null && (
                      <span className="font-mono-num">{formatSAR(course.price, locale)}</span>
                    )}
                  </div>
                  <h3 className="text-base font-bold leading-relaxed text-[#221229]">
                    {course.title[locale]}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#5E4E68]">
                    {course.subtitle[locale]}
                  </p>
                  <CourseRegistrationAction
                    course={course}
                    locale={locale}
                    onOpenBooking={onOpenBooking}
                    className="mt-auto"
                  />
                </div>
              </article>
            ))}
          </div>
          </Reveal>
        </div>
      </section>

      {/* 6. SUBSCRIPTION PACKAGES + TOP NIQATI + CHAMPIONSHIP 2026 (محتو اضافي.pdf) */}
      <section className="bg-[#FAF7FC] py-16 sm:py-22 border-b border-[#EFE8F3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E6DAE9] bg-[#FCF9FD] px-3.5 py-1 text-xs font-bold text-[#7B1E7A] mb-3">
              <Gift className="h-3.5 w-3.5 text-[#8B2386]" />
              <span>
                {locale === 'ar'
                  ? 'باقات الاشتراك الحصرية · برنامج توب نقاطي · بطولة ٢٠٢٦'
                  : 'Subscription Packages · Top Niqati · 2026 Championship'}
              </span>
            </div>
            <EditorialHeading
              locale={locale}
              as="h2"
              before={locale === 'ar' ? 'باقات مرنة تجمع ' : 'Flexible packages uniting '}
              accent={locale === 'ar' ? 'الاعتماد الدولي والمزايا الترحيبية' : 'global accreditation & welcome rewards'}
              className="text-2xl sm:text-4xl"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Two Subscription Packages */}
            {SUBSCRIPTION_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={cn(
                  'lg:col-span-4 flex flex-col justify-between rounded-3xl border p-6 sm:p-7 transition-all',
                  pkg.featured
                    ? 'border-[#C9A3D6] bg-gradient-to-b from-[#FCF8FD] to-white shadow-[0_16px_45px_rgba(123,30,122,0.08)]'
                    : 'border-[#EAE0EF] bg-white shadow-2xs'
                )}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        'rounded-full px-3 py-1 text-[11px] font-bold',
                        pkg.featured
                          ? 'bg-[#7B1E7A] text-white'
                          : 'bg-[#F6EFF9] text-[#7B1E7A]'
                      )}
                    >
                      {pkg.badge[locale]}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-[#221229]">
                    {pkg.name[locale]}
                  </h3>

                  {/* Before & After Discount Price */}
                  <div className="rounded-2xl border border-[#EDE3F2] bg-[#FCF9FD] p-4">
                    <div className="flex items-center gap-2 text-xs text-[#8A7894]">
                      <span>{locale === 'ar' ? 'السعر قبل الخصم:' : 'Before discount:'}</span>
                      <span className="font-mono-num line-through">
                        {formatSAR(pkg.priceBefore, locale)}
                      </span>
                    </div>
                    <div className="mt-1 flex items-baseline gap-2">
                      <span className="font-mono-num text-2xl sm:text-3xl font-bold text-[#7B1E7A]">
                        {formatSAR(pkg.priceAfter, locale)}
                      </span>
                      <span className="text-xs font-semibold text-[#5E4E68]">
                        {locale === 'ar' ? 'بعد الخصم' : 'after discount'}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-[#5A4A63] leading-relaxed">
                    {pkg.summary[locale]}
                  </p>

                  <ul className="space-y-2.5 pt-1">
                    {pkg.perks.map((perk, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-[#3B2546]">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#7B1E7A] mt-0.5" />
                        <span>{perk[locale]}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onOpenBooking({
                      type: 'course',
                      service: `${pkg.name[locale]} — ${formatSAR(pkg.priceAfter, locale)}`,
                      programId: `package-${pkg.id}`,
                      price: pkg.priceAfter,
                    })
                  }
                  className={cn(
                    'mt-6 w-full rounded-xl py-3.5 text-xs sm:text-sm font-bold transition-all cursor-pointer',
                    pkg.featured
                      ? 'bg-[#7B1E7A] text-white hover:bg-[#631662] shadow-sm'
                      : 'border border-[#D7C4E1] bg-[#FAF6FC] text-[#3B2546] hover:border-[#7B1E7A] hover:bg-[#7B1E7A] hover:text-white'
                  )}
                >
                  {locale === 'ar' ? `استفسري عن ${pkg.name.ar}` : `Ask about ${pkg.name.en}`}
                </button>
              </div>
            ))}

            {/* Top Beauty Championship 2026 Highlights Card */}
            <div className="lg:col-span-4 flex flex-col justify-between rounded-3xl border border-[#E8DDCC] bg-gradient-to-b from-[#FDFBF7] to-white p-6 sm:p-7 shadow-2xs">
              <div className="space-y-4">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5D5BC] bg-white px-3 py-1 text-[11px] font-bold text-[#9A784C]">
                  <Trophy className="h-3.5 w-3.5" />
                  <span>{locale === 'ar' ? 'بطولة توب بيوتي ٢٠٢٦' : '2026 Championship'}</span>
                </span>

                <h3 className="text-xl sm:text-2xl font-bold text-[#221229]">
                  {locale === 'ar'
                    ? 'فرصة التأهل وجوائز استثنائية للفائزات'
                    : 'Qualification & Grand Championship Prizes'}
                </h3>

                <div className="space-y-2.5 text-xs sm:text-sm text-[#4A3A53]">
                  {CHAMPIONSHIP_2026.prizes.map((p) => (
                    <div
                      key={p.rank}
                      className="rounded-2xl border border-[#EFE6D8] bg-white p-3"
                    >
                      <div className="flex items-center justify-between gap-2 font-bold text-[#221229]">
                        <span>{p.title[locale]}</span>
                        <span className="text-xs text-[#9A784C]">{p.reward[locale]}</span>
                      </div>
                      <p className="mt-1 text-[11px] text-[#6B5A75] leading-relaxed">
                        {p.extra[locale]}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl bg-[#FAF4FC] border border-[#EADCF0] p-3 text-[11px] text-[#5B4566] leading-relaxed">
                  {locale === 'ar'
                    ? `✦ خصم ${CHAMPIONSHIP_2026.qualifiedDiscountPercent}٪ للمؤهلات من رسوم البطولة (${formatSAR(CHAMPIONSHIP_2026.baseSubscriberFee, 'ar')} قبل الخصم)، وخصم ${CHAMPIONSHIP_2026.nonQualifiedDiscountPercent}٪ لغير المؤهلات من المشتركات، ومتاح لغير المشتركات بالدورات برسوم ${formatSAR(CHAMPIONSHIP_2026.externalNonSubscriberFee, 'ar')}.`
                    : `✦ ${CHAMPIONSHIP_2026.qualifiedDiscountPercent}% off championship fee (${formatSAR(CHAMPIONSHIP_2026.baseSubscriberFee, 'en')} base) for qualifiers, ${CHAMPIONSHIP_2026.nonQualifiedDiscountPercent}% off for non-qualifying trainees, and ${formatSAR(CHAMPIONSHIP_2026.externalNonSubscriberFee, 'en')} entry for external competitors.`}
                </div>
              </div>

              <AppLink
                to="/courses"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#D8C5A8] bg-white py-3.5 text-xs sm:text-sm font-bold text-[#6E522E] hover:bg-[#FAF4EA] transition-colors"
              >
                <span>{locale === 'ar' ? 'تفاصيل البطولة وبرنامج ٢٠٢٧ كاملة' : 'Full Championship & 2027 Details'}</span>
                <ArrowDir className="h-4 w-4" />
              </AppLink>
            </div>
          </div>
        </div>
      </section>

      {/* 7. BLOG PREVIEW (COPYWRITER SECTION 5) + SUCCESS PARTNERS (SECTION 6) */}
      <section className="bg-white py-16 sm:py-22 border-b border-[#EFE8F3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 space-y-16">
          {/* Blog Preview */}
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
              <div className="max-w-3xl">
                <div className="text-xs font-bold text-[#8B2386] mb-3">
                  {BLOG_COPY.eyebrow[locale]}
                </div>
                <EditorialHeading
                  locale={locale}
                  as="h2"
                  before={BLOG_COPY.headline.before[locale]}
                  accent={BLOG_COPY.headline.accent[locale]}
                  after={BLOG_COPY.headline.after?.[locale]}
                  className="text-2xl sm:text-[34px]"
                />
              </div>
              <AppLink
                to="/blog"
                className="group inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#7B1E7A] hover:text-[#5B145A]"
              >
                <span>{BLOG_COPY.viewAllLabel[locale]}</span>
                <ArrowDir className={cn('h-4 w-4 transition-transform', arrowHoverClass)} />
              </AppLink>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
              {BLOG_POSTS.slice(0, 3).map((post) => (
                <AppLink
                  key={post.id}
                  to="/blog"
                  className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#EAE0EF] bg-[#FCF9FD] hover:bg-white hover:shadow-md transition-all"
                >
                  <div>
                    <div className="aspect-[16/10] overflow-hidden bg-[#F5EEF8]">
                      <img
                        src={post.image}
                        alt={post.title[locale]}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5 space-y-2.5">
                      <span className="inline-block text-[11px] font-bold text-[#7B1E7A]">
                        {post.categoryLabel[locale]}
                      </span>
                      <h3 className="text-base font-bold text-[#221229] leading-relaxed group-hover:text-[#7B1E7A] transition-colors">
                        {post.title[locale]}
                      </h3>
                      <p className="text-xs text-[#5E4E68] leading-relaxed line-clamp-2">
                        {post.excerpt[locale]}
                      </p>
                    </div>
                  </div>
                  <div className="px-5 pb-5 pt-2 flex items-center justify-between text-xs font-bold text-[#7B1E7A]">
                    <span className="text-[11px] font-normal text-[#84738E]">
                      {post.author[locale]}
                    </span>
                    <ArrowDir className="h-3.5 w-3.5" />
                  </div>
                </AppLink>
              ))}
            </div>
          </div>

          {/* Success Partners Banner (شريكات النجاح — Copywriter Section 6) */}
          <div className="rounded-3xl border border-[#E5D5EC] bg-gradient-to-l from-[#FAF3FC] via-white to-[#FCF9F5] p-7 sm:p-11 shadow-xs">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="text-xs font-bold text-[#8B2386]">
                  {SUCCESS_PARTNERS_COPY.eyebrow[locale]}
                </div>
                <EditorialHeading
                  locale={locale}
                  as="h2"
                  before={SUCCESS_PARTNERS_COPY.headline.before[locale]}
                  accent={SUCCESS_PARTNERS_COPY.headline.accent[locale]}
                  after={SUCCESS_PARTNERS_COPY.headline.after?.[locale]}
                  className="text-2xl sm:text-[34px]"
                />
                <p className="text-sm sm:text-base leading-relaxed text-[#5A4A63]">
                  {SUCCESS_PARTNERS_COPY.description[locale]}
                </p>
                <div className="rounded-2xl border border-[#E8DCEF] bg-white px-4 py-3 text-xs font-semibold text-[#4B3556]">
                  {SUCCESS_PARTNERS_COPY.cardSummary[locale]}
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
                <AppLink
                  to="/affiliate"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#7B1E7A] px-6 py-4 text-sm font-bold text-white shadow-sm hover:bg-[#631662] transition-all"
                >
                  <Sparkles className="h-4 w-4 text-[#F5DDF7]" />
                  <span>{SUCCESS_PARTNERS_COPY.ctaButton[locale]}</span>
                </AppLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. OFFICIAL SPONSORS ON CRISP WHITE CARDS (ZERO INVISIBLE LOGOS!) */}
      <section className="bg-[#FAF7FC] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-9 sm:mb-11">
            <div className="text-xs font-bold text-[#8B2386] mb-2">
              {locale === 'ar' ? 'شركاؤنا ورعاتنا' : 'Official Partners & Sponsors'}
            </div>
            <h2 className="text-xl sm:text-3xl font-bold text-[#221229]">
              {locale === 'ar'
                ? 'نعتز بشراكاتنا مع الجهات والعلامات الداعمة لمسيرة الجمال'
                : 'Proudly Partnered with Leading Beauty Brands'}
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {OFFICIAL_PARTNERS.map((partner) => (
              <AppLink
                key={partner.id}
                to="/partners"
                className="group flex flex-col items-center justify-center rounded-2xl sm:rounded-3xl border border-[#EAE0EF] bg-white p-5 sm:p-7 shadow-2xs hover:border-[#C9A3D6] hover:shadow-md transition-all"
              >
                <div className="flex h-16 sm:h-20 w-full items-center justify-center">
                  <img
                    src={partner.logoLight}
                    alt={partner.nameEn}
                    loading="lazy"
                    decoding="async"
                    className="max-h-14 sm:max-h-16 max-w-[165px] object-contain group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="mt-3 text-center text-xs font-bold text-[#4B3B54]">
                  {locale === 'ar' ? partner.nameAr : partner.nameEn}
                </div>
              </AppLink>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
