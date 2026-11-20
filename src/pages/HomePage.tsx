import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  FileDown,
  Globe2,
  Handshake,
  MapPin,
  Sparkles,
  Users,
} from 'lucide-react'
import { BrandLogo } from '../components/ui/BrandLogo'
import {
  ABOUT_CONTENT,
  ACADEMY_COURSES,
  BRAND_CONTACT,
  OFFICIAL_PARTNERS,
  PORTFOLIO_PROJECTS,
  SERVICE_PILLARS,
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
    <div className="space-y-0">
      {/* SIGNATURE EDITORIAL HERO */}
      <section className="relative overflow-hidden bg-[#0D0315] text-white border-b border-[#2D0E3D]">
        <div className="pointer-events-none absolute -top-36 start-10 h-96 w-96 rounded-full bg-[#E216CF]/20 blur-[130px]" />
        <div className="pointer-events-none absolute bottom-0 end-0 h-96 w-96 rounded-full bg-[#7A0C6F]/35 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-8 py-12 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7 space-y-5 sm:space-y-6"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A574]/45 bg-[#C9A574]/10 px-3.5 sm:px-4 py-1.5 text-[11px] sm:text-xs font-semibold text-[#F4DFC0]">
                <Award className="h-4 w-4 shrink-0 text-[#C9A574]" />
                <span>
                  {locale === 'ar'
                    ? 'معتمدة من المؤسسة العامة للتدريب التقني والمهني (TVTC)'
                    : 'TVTC Accredited Beauty Training Platform & Academy'}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-bold leading-[1.2] tracking-tight">
                {locale === 'ar' ? (
                  <>
                    نصنع مساحة{' '}
                    <span className="text-transparent bg-clip-text bg-gradient-to-l from-[#E216CF] via-[#F09BF9] to-[#C9A574]">
                      للتعلّم والتميّز
                    </span>{' '}
                    في صناعة الجمال.
                  </>
                ) : (
                  <>
                    Creating a Space for{' '}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E216CF] via-[#F09BF9] to-[#C9A574]">
                      Learning & Excellence
                    </span>{' '}
                    in Beauty.
                  </>
                )}
              </h1>

              <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-[#D8C5E2]">
                {ABOUT_CONTENT.summary[locale]}
              </p>

              <div className="flex flex-col xs:flex-row sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1">
                <AppLink
                  to="/courses"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#7A0C6F] via-[#B712A8] to-[#E216CF] px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_30px_rgba(226,22,207,0.35)] hover:brightness-110 transition-all"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>{locale === 'ar' ? 'استكشف الدورات المعتمدة' : 'Explore Accredited Courses'}</span>
                  <ArrowDir className={cn('h-4 w-4 transition-transform', arrowHoverClass)} />
                </AppLink>

                <button
                  type="button"
                  onClick={() =>
                    onOpenBooking({
                      type: 'course',
                      service:
                        locale === 'ar'
                          ? 'التسجيل في دورات توب بيوتي المعتمدة'
                          : 'Enroll in Top Beauty Accredited Courses',
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/[0.06] px-6 py-3.5 text-sm font-bold text-white hover:border-[#E216CF] hover:bg-white/12 transition-all cursor-pointer"
                >
                  <span>{locale === 'ar' ? 'سجّل الآن' : 'Register Now'}</span>
                </button>

                <a
                  href={BRAND_CONTACT.companyProfilePdf}
                  download="top-beauty-company-profile.pdf"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#C9A574]/40 bg-[#C9A574]/10 px-5 py-3.5 text-xs sm:text-sm font-semibold text-[#F4DFC0] hover:bg-[#C9A574]/20 transition-colors"
                >
                  <FileDown className="h-4 w-4 text-[#C9A574]" />
                  <span>{locale === 'ar' ? 'الملف التعريفي PDF' : 'Company Profile PDF'}</span>
                </a>
              </div>

              {/* Key Business Pillars Metrics */}
              <div className="grid grid-cols-3 gap-2.5 sm:gap-4 border-t border-white/12 pt-6 sm:pt-7">
                <div>
                  <div className="font-mono-num text-xl sm:text-3xl font-bold text-white">TVTC</div>
                  <div className="mt-1 text-[11px] sm:text-xs text-[#BDA7C9]">
                    {locale === 'ar' ? 'اعتماد رسمي بالمملكة' : 'Official Saudi Accreditation'}
                  </div>
                </div>
                <div className="border-s border-white/12 ps-2.5 sm:ps-4">
                  <div className="font-mono-num text-xl sm:text-3xl font-bold text-[#E3A3EF]">04</div>
                  <div className="mt-1 text-[11px] sm:text-xs text-[#BDA7C9]">
                    {locale === 'ar' ? 'مسارات تخصصية' : 'Specialized Tracks'}
                  </div>
                </div>
                <div className="border-s border-white/12 ps-2.5 sm:ps-4">
                  <div className="font-mono-num text-xl sm:text-3xl font-bold text-[#C9A574]">GCC</div>
                  <div className="mt-1 text-[11px] sm:text-xs text-[#BDA7C9]">
                    {locale === 'ar' ? 'فعاليات الرياض ودبي' : 'Riyadh & Dubai Events'}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Hero Visual Showcase */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="lg:col-span-5 space-y-3.5 sm:space-y-4"
            >
              <div className="relative overflow-hidden rounded-3xl border border-[#E216CF]/30 bg-[#180726] shadow-2xl">
                <img
                  src="/images/academy-hero-stage.jpg"
                  alt="Top Beauty Stage & Conference"
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0315] via-[#0D0315]/25 to-transparent" />
                <div className="absolute inset-x-3.5 sm:inset-x-5 bottom-3.5 sm:bottom-5 flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#12051D]/90 px-3.5 sm:px-4 py-3 backdrop-blur-md">
                  <BrandLogo variant="dark" size="sm" />
                  <div className="text-end">
                    <div className="text-xs font-bold text-white">
                      {locale === 'ar' ? 'الرياض · دبي' : 'Riyadh · Dubai'}
                    </div>
                    <div className="text-[10px] font-medium text-[#C9A574]">
                      BEAUTY • EDUCATION • EXPERTISE
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <AppLink
                  to="/portfolio"
                  className="rounded-2xl border border-white/12 bg-white/[0.04] p-3.5 sm:p-4 hover:border-[#E216CF]/50 hover:bg-white/[0.07] transition-all"
                >
                  <Globe2 className="h-5 w-5 text-[#E216CF]" />
                  <div className="mt-2 text-xs font-bold text-white">
                    {locale === 'ar' ? 'خبراء دوليون وفعاليات نوعية' : 'Global Experts & Live Events'}
                  </div>
                  <div className="mt-1 text-[11px] text-[#B9A3C6]">
                    {locale === 'ar' ? 'شاهد مشاريعنا المختارة ←' : 'View selected milestones →'}
                  </div>
                </AppLink>

                <AppLink
                  to="/partners"
                  className="rounded-2xl border border-[#C9A574]/30 bg-[#C9A574]/10 p-3.5 sm:p-4 hover:border-[#C9A574]/60 transition-all"
                >
                  <Handshake className="h-5 w-5 text-[#C9A574]" />
                  <div className="mt-2 text-xs font-bold text-white">
                    {locale === 'ar' ? 'رعاية وتفعيل تجاري' : 'Sponsorship & Activation'}
                  </div>
                  <div className="mt-1 text-[11px] text-[#EAD5B7]">
                    {locale === 'ar' ? 'فرص الشراكة للعلامات ←' : 'Brand partnership options →'}
                  </div>
                </AppLink>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* VISION & 3 STRATEGIC GOALS (تمكين · خلق · دعم) */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#EAE0F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="font-mono-num text-xs font-bold uppercase tracking-wider text-[#C9A574]">
              {ABOUT_CONTENT.sectionTag[locale]}
            </div>
            <h2 className="mt-2 text-2xl sm:text-4xl font-bold text-[#120618]">
              {ABOUT_CONTENT.visionTitle[locale]}
            </h2>
            <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#E216CF]" />
            <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#574562]">
              {ABOUT_CONTENT.visionText[locale]}
            </p>
          </div>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {ABOUT_CONTENT.goals.map((goal) => (
              <div
                key={goal.id}
                className="relative overflow-hidden rounded-3xl border border-[#3C124C] bg-gradient-to-br from-[#160521] via-[#270936] to-[#3B0D4A] p-7 sm:p-8 text-center text-white shadow-lg"
              >
                <div className="text-2xl sm:text-3xl font-bold text-[#E216CF]">
                  {goal.verb[locale]}
                </div>
                <p className="mt-3.5 text-sm leading-relaxed text-[#EADDF0]">
                  {goal.desc[locale]}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <AppLink
              to="/about"
              className="group inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#7A0C6F] hover:text-[#E216CF] transition-colors"
            >
              <span>{locale === 'ar' ? 'تعرف أكثر على قصة ورؤية توب بيوتي' : 'Read our full story & vision'}</span>
              <ArrowDir className={cn('h-4 w-4 transition-transform', arrowHoverClass)} />
            </AppLink>
          </div>
        </div>
      </section>

      {/* OUR 4 CORE SERVICES / TRAINING PILLARS */}
      <section className="bg-[#FAF8FC] py-16 sm:py-20 border-b border-[#EAE0F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <div className="font-mono-num text-xs font-bold uppercase tracking-wider text-[#C9A574]">
                {locale === 'ar' ? 'خدماتنا | 02' : 'SERVICES | 02'}
              </div>
              <h2 className="mt-2 text-2xl sm:text-4xl font-bold text-[#120618]">
                {locale === 'ar' ? 'خدماتنا ومساراتنا التدريبية' : 'Our Training Services & Tracks'}
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#5E4B69]">
                {locale === 'ar'
                  ? 'دورات تعليمية ومهنية وتقنية متنوعة يقدمها خبراء دوليون في مختلف أنشطة التجميل.'
                  : 'Diverse educational, vocational, and technical courses delivered by international experts across beauty disciplines.'}
              </p>
            </div>
            <AppLink
              to="/courses"
              className="group inline-flex items-center gap-2 rounded-xl bg-[#120618] px-5 py-3 text-xs font-bold text-white hover:bg-[#7A0C6F] transition-colors self-start md:self-auto"
            >
              <span>{locale === 'ar' ? 'استعراض جميع الدورات' : 'View All Courses'}</span>
              <ArrowDir className={cn('h-4 w-4 transition-transform', arrowHoverClass)} />
            </AppLink>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {SERVICE_PILLARS.map((pillar) => (
              <AppLink
                key={pillar.id}
                to="/courses"
                query={{ track: pillar.id }}
                className="group flex flex-col sm:flex-row overflow-hidden rounded-3xl border border-[#E5D8EC] bg-white shadow-sm hover:shadow-xl hover:border-[#E216CF]/50 transition-all"
              >
                <div className="sm:w-48 aspect-[16/10] sm:aspect-auto overflow-hidden bg-[#1D0829] shrink-0">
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
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#D6B482] to-[#9E7A47] font-mono-num text-xs font-bold text-[#120618] shadow-sm">
                        {pillar.number}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#7A0C6F]">
                        <span>{locale === 'ar' ? 'تصفح دورات المسار' : 'Explore Track'}</span>
                        <ArrowDir className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    <h3 className="mt-3.5 text-lg sm:text-xl font-bold text-[#120618] group-hover:text-[#7A0C6F] transition-colors">
                      {pillar.title[locale]}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#5E4B69] leading-relaxed">
                      {pillar.longDesc[locale]}
                    </p>
                  </div>
                </div>
              </AppLink>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED COURSES QUICK ENROLLMENT */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#EAE0F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <div className="font-mono-num text-xs font-bold uppercase tracking-wider text-[#7A0C6F]">
                {locale === 'ar' ? 'التسجيل المفتوح' : 'OPEN ENROLLMENT'}
              </div>
              <h2 className="mt-2 text-2xl sm:text-4xl font-bold text-[#120618]">
                {locale === 'ar' ? 'أبرز الدورات والماستركلاس المعتمدة' : 'Featured Accredited Courses'}
              </h2>
            </div>
            <AppLink
              to="/courses"
              className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#7A0C6F] hover:text-[#E216CF]"
            >
              <span>{locale === 'ar' ? 'كل الدورات التدريبية' : 'All Training Programs'}</span>
              <ArrowDir className={cn('h-4 w-4 transition-transform', arrowHoverClass)} />
            </AppLink>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {ACADEMY_COURSES.slice(0, 3).map((course) => (
              <div
                key={course.id}
                className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E6D9EC] bg-[#FAF8FC] hover:shadow-xl transition-all"
              >
                <div>
                  <AppLink
                    to="/courses"
                    query={{ track: course.trackId }}
                    className="block relative aspect-[16/10] overflow-hidden bg-[#1A0724]"
                  >
                    <img
                      src={course.image}
                      alt={course.title[locale]}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3.5 start-3.5 rounded-full bg-[#100419]/90 border border-white/15 px-3 py-1 text-[11px] font-bold text-[#F3DEC0]">
                      {locale === 'ar' ? 'معتمد TVTC' : 'TVTC Accredited'}
                    </span>
                  </AppLink>
                  <div className="p-5 sm:p-6 space-y-3">
                    <div className="flex items-center justify-between text-xs text-[#7A0C6F] font-semibold">
                      <span>{course.duration[locale]}</span>
                      <span>{course.location[locale]}</span>
                    </div>
                    <AppLink
                      to="/courses"
                      query={{ track: course.trackId }}
                      className="block text-base sm:text-lg font-bold text-[#120618] leading-snug hover:text-[#7A0C6F] transition-colors"
                    >
                      {course.title[locale]}
                    </AppLink>
                    <p className="text-xs sm:text-sm text-[#5E4B69] leading-relaxed">
                      {course.subtitle[locale]}
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#EAE0F0] bg-white px-5 sm:px-6 py-4 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[10px] text-[#7D6B88]">
                      {locale === 'ar' ? 'رسوم البرنامج' : 'Tuition'}
                    </div>
                    <div className="font-mono-num text-base font-bold text-[#120618]">
                      {formatSAR(course.price, locale)}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenBooking({
                        type: 'course',
                        service: course.title[locale],
                        price: course.price,
                      })
                    }
                    className="rounded-xl bg-[#120618] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#7A0C6F] transition-colors cursor-pointer"
                  >
                    {locale === 'ar' ? 'سجّل في الدورة' : 'Enroll Now'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SELECTED REAL PROJECTS SHOWCASE */}
      <section className="bg-[#100419] text-white py-16 sm:py-20 border-b border-[#2D0E3D]">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <div className="font-mono-num text-xs font-bold uppercase tracking-wider text-[#C9A574]">
                {locale === 'ar' ? 'أعمالنا | 03' : 'OUR WORK | 03'}
              </div>
              <h2 className="mt-2 text-2xl sm:text-4xl font-bold text-white">
                {locale === 'ar' ? 'مشاريع مختارة ومحطات دولية' : 'Selected Projects & Milestones'}
              </h2>
              <p className="mt-2 text-sm text-[#CDB8DA]">
                {locale === 'ar'
                  ? 'محطات تدريبية وفعاليات جمعت خبرات دولية وممارسين في مجال الجمال.'
                  : 'Training milestones and signature events uniting international expertise and beauty practitioners.'}
              </p>
            </div>
            <AppLink
              to="/portfolio"
              className="group inline-flex items-center gap-2 rounded-xl border border-[#E216CF]/50 bg-[#7A0C6F]/40 px-5 py-3 text-xs font-bold text-white hover:bg-[#7A0C6F] transition-colors self-start md:self-auto"
            >
              <span>{locale === 'ar' ? 'استعراض سابقة الأعمال كاملة' : 'Explore Full Portfolio'}</span>
              <ArrowDir className={cn('h-4 w-4 transition-transform', arrowHoverClass)} />
            </AppLink>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PORTFOLIO_PROJECTS.map((project) => (
              <AppLink
                key={project.id}
                to="/portfolio"
                className="group overflow-hidden rounded-2xl border border-[#E216CF]/30 bg-[#190726] hover:border-[#E216CF] transition-all"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title[locale]}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 border-t border-white/10">
                  <div className="flex items-center gap-1.5 text-[11px] text-[#C9A574] mb-1">
                    <MapPin className="h-3 w-3 shrink-0" />
                    <span className="truncate">{project.city[locale]}</span>
                  </div>
                  <h3 className="text-sm font-bold text-white leading-snug">
                    {project.title[locale]}
                  </h3>
                </div>
              </AppLink>
            ))}
          </div>
        </div>
      </section>

      {/* OFFICIAL PARTNERS & SPONSORS STRIP */}
      <section className="bg-[#FAF8FC] py-16 sm:py-20 border-b border-[#EAE0F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <div className="font-mono-num text-xs font-bold uppercase tracking-wider text-[#7A0C6F]">
              {locale === 'ar' ? 'شركاؤنا ورعاتنا' : 'OUR PARTNERS & SPONSORS'}
            </div>
            <h2 className="mt-2 text-2xl sm:text-4xl font-bold text-[#120618]">
              {locale === 'ar'
                ? 'نعتز بشراكاتنا مع الجهات والعلامات الداعمة لمسيرة قطاع الجمال'
                : 'Proudly Partnered with Leading Brands Supporting the Beauty Sector'}
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {OFFICIAL_PARTNERS.map((partner) => (
              <AppLink
                key={partner.id}
                to="/partners"
                className="group flex flex-col items-center justify-center rounded-2xl sm:rounded-3xl border border-[#2F103E] bg-[#11051C] p-4 sm:p-8 shadow-md hover:border-[#E216CF] transition-all"
              >
                <div className="flex h-20 sm:h-24 w-full items-center justify-center">
                  <img
                    src={partner.logo}
                    alt={partner.nameEn}
                    loading="lazy"
                    decoding="async"
                    className="max-h-16 sm:max-h-20 max-w-full object-contain group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="mt-3 sm:mt-4 text-center text-[11px] sm:text-xs font-semibold text-[#D6C2E2]">
                  {locale === 'ar' ? partner.nameAr : partner.nameEn}
                </div>
              </AppLink>
            ))}
          </div>

          {/* Closing Partnership CTA */}
          <div className="mt-12 sm:mt-14 rounded-3xl bg-gradient-to-l from-[#14041E] via-[#590952] to-[#14041E] p-7 sm:p-12 text-white shadow-xl">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
              <div className="space-y-2 text-center lg:text-start max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-[#F3DEC0]">
                  <Users className="h-4 w-4 text-[#C9A574]" />
                  <span>{locale === 'ar' ? 'تفاصيل التنفيذ والشراكات' : 'Partnerships & Enrollment'}</span>
                </div>
                <h3 className="text-xl sm:text-3xl font-bold leading-snug">
                  {ABOUT_CONTENT.closingStatement[locale]}
                </h3>
                <div className="flex flex-wrap justify-center lg:justify-start items-center gap-4 pt-1 text-xs text-[#E4D3EC]">
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#E216CF]" />
                    {locale === 'ar' ? 'دورات تدريبية معتمدة' : 'Accredited Training'}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#E216CF]" />
                    {locale === 'ar' ? 'رعاية وتفعيل تجاري للفعاليات' : 'Event Brand Sponsorship'}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 shrink-0 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() =>
                    onOpenBooking({
                      type: 'partnership',
                      service:
                        locale === 'ar'
                          ? 'طلب شراكة ورعاية تجارية مع توب بيوتي'
                          : 'Commercial Partnership & Sponsorship Inquiry',
                    })
                  }
                  className="flex-1 sm:flex-initial rounded-xl bg-white px-6 py-3.5 text-xs sm:text-sm font-bold text-[#120618] hover:bg-[#FAF0FD] transition-colors shadow-md cursor-pointer"
                >
                  {locale === 'ar' ? 'اطلب شراكة أو رعاية' : 'Request Partnership'}
                </button>
                <AppLink
                  to="/contact"
                  className="flex-1 sm:flex-initial text-center rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-xs sm:text-sm font-bold text-white hover:bg-white/20 transition-colors"
                >
                  {locale === 'ar' ? 'تواصل معنا' : 'Contact Us'}
                </AppLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
