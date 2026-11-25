import { useEffect, useMemo, useState } from 'react'
import {
  Award,
  BookOpen,
  CalendarRange,
  CheckCircle2,
  Clock,
  Gift,
  MapPin,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react'
import { AcademyModalShell } from '../components/ui/AcademyModalShell'
import { CourseRegistrationAction } from '../components/ui/CourseRegistrationAction'
import { DecemberProgramSection } from '../components/ui/DecemberProgramSection'
import { EditorialHeading } from '../components/ui/EditorialHeading'
import { PageHero } from '../components/ui/PageHero'
import {
  ACADEMY_COURSES,
  ACADEMY_TRAINERS,
  CHAMPIONSHIP_2026,
  COURSES_COPY,
  PRIVATE_SALON_COURSES,
  PROGRAM_2027_ROADMAP,
  SERVICE_PILLARS,
  SUBSCRIPTION_PACKAGES,
} from '../data/academyData'
import { useRouter } from '../lib/router'
import { cn, formatSAR } from '../lib/utils'
import type { BookingPrefill, CourseItem, CourseTrackId, Locale } from '../types'

interface CoursesPageProps {
  locale: Locale
  onOpenBooking: (prefill?: BookingPrefill) => void
}

export function CoursesPage({ locale, onOpenBooking }: CoursesPageProps) {
  const { searchParams } = useRouter()
  const initialTrack = (searchParams.get('track') as CourseTrackId | null) || 'all'
  const [activeTrack, setActiveTrack] = useState<'all' | CourseTrackId>(
    ['makeup', 'hair', 'skincare', 'spa'].includes(initialTrack)
      ? (initialTrack as CourseTrackId)
      : 'all'
  )
  const [selectedCourse, setSelectedCourse] = useState<CourseItem | null>(null)

  useEffect(() => {
    const qTrack = searchParams.get('track')
    if (qTrack && ['makeup', 'hair', 'skincare', 'spa'].includes(qTrack)) {
      setActiveTrack(qTrack as CourseTrackId)
    } else {
      setActiveTrack('all')
    }
  }, [searchParams])

  const filteredCourses = useMemo(() => {
    if (activeTrack === 'all') return ACADEMY_COURSES
    return ACADEMY_COURSES.filter((c) => c.trackId === activeTrack)
  }, [activeTrack])

  return (
    <div className="bg-white text-[#221229]">
      <PageHero
        locale={locale}
        sectionCode={COURSES_COPY.eyebrow[locale]}
        splitHeadline={COURSES_COPY.headline}
        subtitle={
          locale === 'ar'
            ? 'أربعة مسارات تدريبية تشمل المكياج، وتصفيف الشعر، والعناية بالبشرة والتجميل غير الجراحي، والسبا والباديكير والمانيكير.'
            : 'Four learning paths: makeup, hair styling, skincare and non-surgical aesthetics, and spa, pedicure, and manicure.'
        }
        breadcrumbLabel={locale === 'ar' ? 'الدورات والباقات' : 'Courses & Packages'}
      />

      <DecemberProgramSection
        locale={locale}
        onOpenBooking={onOpenBooking}
        initialFilter={activeTrack}
      />

      {/* 2. LEARNING PATHS + FILTERABLE COURSES CATALOG */}
      <section className="bg-white py-14 sm:py-18 border-b border-[#EFE8F3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 mb-10">
            {SERVICE_PILLARS.map((pillar) => {
              const isSelected = activeTrack === pillar.id
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() =>
                    setActiveTrack((prev) => (prev === pillar.id ? 'all' : pillar.id))
                  }
                  className={cn(
                    'text-start rounded-2xl border p-5 transition-all cursor-pointer',
                    isSelected
                      ? 'border-[#7B1E7A] bg-white shadow-[0_10px_30px_rgba(123,30,122,0.1)]'
                      : 'border-[#EAE0EF] bg-white/80 hover:bg-white hover:border-[#CFB4DC]'
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        'inline-flex h-8 w-8 items-center justify-center rounded-lg font-mono-num text-xs font-bold',
                        isSelected ? 'bg-[#7B1E7A] text-white' : 'bg-[#F6EEF9] text-[#7B1E7A]'
                      )}
                    >
                      {pillar.number}
                    </span>
                    <span className="text-[11px] font-bold text-[#7B1E7A]">
                      {isSelected
                        ? locale === 'ar'
                          ? 'مفعّل ✓'
                          : 'Active ✓'
                        : locale === 'ar'
                          ? 'تصفية المسار'
                          : 'Filter'}
                    </span>
                  </div>
                  <h3 className="mt-3 text-base font-bold text-[#221229]">{pillar.title[locale]}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5E4E68]">
                    {pillar.shortDesc[locale]}
                  </p>
                </button>
              )
            })}
          </div>

          <p className="mb-6 rounded-xl border border-[#E8DDED] bg-white px-4 py-3 text-xs leading-relaxed text-[#6B5A75]">
            {locale === 'ar'
              ? 'مسارات الفهرس العام أدناه منفصلة عن عروض برنامج ديسمبر المؤرخة؛ الأسعار المعروضة في الفهرس لا تمثل رسوم تلك العروض.'
              : 'The general course paths below are separate from the dated December offerings; catalog prices do not apply to those events.'}
          </p>

          {/* Swipeable Filter Pills */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1 sm:flex-wrap">
              <button
                type="button"
                onClick={() => setActiveTrack('all')}
                className={cn(
                  'shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer',
                  activeTrack === 'all'
                    ? 'bg-[#7B1E7A] text-white shadow-2xs'
                    : 'bg-white border border-[#E4D6EC] text-[#4E3D58] hover:border-[#7B1E7A]'
                )}
              >
                {locale === 'ar' ? 'جميع المسارات' : 'All Paths'} ({ACADEMY_COURSES.length})
              </button>
              {SERVICE_PILLARS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActiveTrack(p.id)}
                  className={cn(
                    'shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer',
                    activeTrack === p.id
                      ? 'bg-[#7B1E7A] text-white shadow-2xs'
                      : 'bg-white border border-[#E4D6EC] text-[#4E3D58] hover:border-[#7B1E7A]'
                  )}
                >
                  {p.number} · {p.title[locale]}
                </button>
              ))}
            </div>
          </div>

          {/* Courses Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredCourses.map((course) => (
              <article
                key={course.id}
                className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#EAE0EF] bg-white shadow-2xs hover:shadow-lg transition-all"
              >
                <div>
                  <div className="relative aspect-[16/9.5] overflow-hidden bg-[#F5EEF8]">
                    <img
                      src={course.image}
                      alt={course.title[locale]}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between gap-2">
                      {course.accredited && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-white/95 border border-[#E6DAE9] px-3 py-1 text-[11px] font-bold text-[#7B1E7A] shadow-xs">
                          <Award className="h-3 w-3 text-[#9A784C]" />
                          {locale === 'ar' ? 'شهادة TVTC' : 'TVTC Certificate'}
                        </span>
                      )}
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-white/95 font-mono-num text-[11px] font-bold text-[#221229]">
                        {course.badgeNumber}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 space-y-3">
                    <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold text-[#7B1E7A]">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {course.duration[locale]}
                      </span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {course.location[locale]}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-[#221229] leading-relaxed">
                      {course.title[locale]}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#5A4A63] leading-relaxed">
                      {course.subtitle[locale]}
                    </p>

                    <CourseRegistrationAction
                      course={course}
                      locale={locale}
                      onOpenBooking={onOpenBooking}
                      className="mt-4"
                    />

                    <ul className="space-y-1.5 pt-1">
                      {course.modules.map((mod, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-[#4C3B56]">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#7B1E7A] mt-0.5" />
                          <span>{mod[locale]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="border-t border-[#F0E7F4] bg-[#FCF9FD] px-5 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="min-h-10 flex flex-col justify-center">
                    {course.price != null ? (
                      <>
                        {course.originalPrice != null && (
                          <div className="font-mono-num text-[11px] text-[#8D7B97] line-through">
                            {formatSAR(course.originalPrice, locale)}
                          </div>
                        )}
                        <div className="font-mono-num text-lg font-bold text-[#7B1E7A]">
                          {formatSAR(course.price, locale)}
                        </div>
                      </>
                    ) : (
                      <span className="text-xs font-semibold text-[#786784]">
                        {locale === 'ar' ? 'تفاصيل التسجيل قريباً' : 'Enrollment details coming soon'}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedCourse(course)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#DFCEE8] bg-white px-4 py-2.5 text-xs font-bold text-[#3B2546] hover:border-[#7B1E7A] cursor-pointer"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>{locale === 'ar' ? 'تفاصيل البرنامج' : 'Program details'}</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SUBSCRIPTION PACKAGES & TOP NIQATI LOYALTY (محتو اضافي.pdf PAGE 1 & 2) */}
      <section className="bg-[#FAF7FC] py-14 sm:py-18 border-b border-[#EFE8F3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="max-w-3xl mb-9 sm:mb-11">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8B2386] mb-3">
              <Gift className="h-4 w-4" />
              <span>
                {locale === 'ar' ? 'باقات الاشتراك الحصرية وبرنامج توب نقاطي' : 'Subscription Packages & Top Niqati'}
              </span>
            </div>
            <EditorialHeading
              locale={locale}
              as="h2"
              before={locale === 'ar' ? 'اختاري الباقة المناسبة لكِ واستمتعي ' : 'Choose your package & unlock '}
              accent={locale === 'ar' ? 'برصيد ترحيبي ٥٠٠ ريال' : '500 SAR welcome credit'}
              className="text-2xl sm:text-[34px]"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {SUBSCRIPTION_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={cn(
                  'flex flex-col justify-between rounded-3xl border p-6 sm:p-8 transition-all',
                  pkg.featured
                    ? 'border-[#C9A3D6] bg-gradient-to-b from-[#FCF8FD] to-white shadow-[0_16px_45px_rgba(123,30,122,0.08)]'
                    : 'border-[#EAE0EF] bg-[#FCF9FD]'
                )}
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={cn(
                        'rounded-full px-3.5 py-1 text-xs font-bold',
                        pkg.featured ? 'bg-[#7B1E7A] text-white' : 'bg-white border border-[#E4D5EA] text-[#7B1E7A]'
                      )}
                    >
                      {pkg.badge[locale]}
                    </span>
                    <span className="text-xs font-bold text-[#9A784C]">
                      {locale === 'ar' ? '+٥ نقاط ترحيبية (توب نقاطي)' : '+5 Top Niqati Points'}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#EDE3F2] pb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-[#221229]">{pkg.name[locale]}</h3>
                      <p className="mt-1 text-xs sm:text-sm text-[#5A4A63] max-w-md">
                        {pkg.summary[locale]}
                      </p>
                    </div>
                    <div className="text-end">
                      <div className="font-mono-num text-xs text-[#8D7B97] line-through">
                        {formatSAR(pkg.priceBefore, locale)}
                      </div>
                      <div className="font-mono-num text-3xl font-bold text-[#7B1E7A]">
                        {formatSAR(pkg.priceAfter, locale)}
                      </div>
                    </div>
                  </div>

                  <ul className="space-y-2.5 pt-1">
                    {pkg.perks.map((perk, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#35213E]">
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
                    'mt-7 w-full rounded-xl py-3.5 text-sm font-bold transition-all cursor-pointer',
                    pkg.featured
                      ? 'bg-[#7B1E7A] text-white hover:bg-[#631662] shadow-sm'
                      : 'border border-[#D6C2E0] bg-white text-[#3B2546] hover:border-[#7B1E7A] hover:bg-[#7B1E7A] hover:text-white'
                  )}
                >
                  {locale === 'ar' ? `استفسري عن مقعدك في ${pkg.name.ar}` : `Ask about your seat in ${pkg.name.en}`}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. TOP BEAUTY CHAMPIONSHIP 2026 FULL DETAILS (محتو اضافي.pdf PAGE 1 & 2) */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#EFE8F3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 space-y-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#9A784C] mb-2">
              <Trophy className="h-4 w-4" />
              <span>{CHAMPIONSHIP_2026.eyebrow[locale]}</span>
            </div>
            <EditorialHeading
              locale={locale}
              as="h2"
              before={CHAMPIONSHIP_2026.title.before[locale]}
              accent={CHAMPIONSHIP_2026.title.accent[locale]}
              after={CHAMPIONSHIP_2026.title.after?.[locale]}
              className="text-2xl sm:text-4xl"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Fees & Discounts Breakdown */}
            <div className="lg:col-span-5 rounded-3xl border border-[#EAE0EF] bg-[#FCF9FD] p-6 sm:p-7 space-y-4">
              <h3 className="text-lg font-bold text-[#221229]">
                {locale === 'ar'
                  ? 'ضوابط وخصومات رسوم الاشتراك في البطولة'
                  : 'Championship Entry & Subscriber Discounts'}
              </h3>
              <div className="space-y-3">
                {CHAMPIONSHIP_2026.rulesSummary.map((r, i) => (
                  <div
                    key={i}
                    className="rounded-2xl border border-[#ECE2F1] bg-white p-4 flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="text-xs sm:text-sm font-bold text-[#221229]">
                        {r.label[locale]}
                      </div>
                      <div className="mt-0.5 text-[11px] text-[#6E5C78]">{r.note[locale]}</div>
                    </div>
                    <div className="font-mono-num text-sm sm:text-base font-bold text-[#7B1E7A] shrink-0">
                      {r.value[locale]}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Championship Prizes */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CHAMPIONSHIP_2026.prizes.map((prize) => (
                <div
                  key={prize.rank}
                  className="flex flex-col justify-between rounded-3xl border border-[#EAE1D3] bg-[#FDFBF7] p-6 space-y-3"
                >
                  <div className="space-y-2">
                    <span className="inline-flex h-8 px-2.5 items-center justify-center rounded-lg bg-[#F5ECDE] font-mono-num text-xs font-bold text-[#8E6C40]">
                      #{prize.rank}
                    </span>
                    <h4 className="text-lg font-bold text-[#221229]">{prize.title[locale]}</h4>
                    <div className="text-sm font-bold text-[#7B1E7A]">{prize.reward[locale]}</div>
                    <p className="text-xs leading-relaxed text-[#5E4E68]">{prize.extra[locale]}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. 2027 PROGRAM ROADMAP + PRIVATE SALON COURSES (محتو اضافي.pdf PAGE 3 & 4) */}
      <section className="bg-[#FAF7FC] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 space-y-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#8B2386] mb-2">
              <CalendarRange className="h-4 w-4" />
              <span>{PROGRAM_2027_ROADMAP.eyebrow[locale]}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#221229]">
              {PROGRAM_2027_ROADMAP.title[locale]}
            </h2>
            <p className="mt-2 text-sm text-[#5A4A63] max-w-3xl">
              {PROGRAM_2027_ROADMAP.accreditationNote[locale]}
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {PROGRAM_2027_ROADMAP.tracks.map((trk, idx) => (
                <div
                  key={idx}
                  className="rounded-3xl border border-[#EAE0EF] bg-white p-6 space-y-2 shadow-2xs"
                >
                  <span className="inline-block rounded-full bg-[#FAF2FC] px-3 py-1 text-xs font-bold text-[#7B1E7A]">
                    {trk.duration[locale]}
                  </span>
                  <h3 className="text-base font-bold text-[#221229] pt-1">{trk.title[locale]}</h3>
                  <p className="text-xs text-[#5E4E68] leading-relaxed">{trk.detail[locale]}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Private Salon & B2B On-Site Courses */}
          <div className="rounded-3xl border border-[#E4D5EC] bg-white p-6 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xs">
            <div className="space-y-2 text-center lg:text-start max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#7B1E7A]">
                <Users className="h-4 w-4" />
                <span>{locale === 'ar' ? 'دورات خاصة لكبار الصالونات والمشاغل' : 'Private Salon Team Programs'}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#221229]">
                {PRIVATE_SALON_COURSES.title[locale]}
              </h3>
              <p className="text-xs sm:text-sm text-[#5A4A63] leading-relaxed">
                {PRIVATE_SALON_COURSES.description[locale]}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onOpenBooking({
                  type: 'corporate',
                  service: PRIVATE_SALON_COURSES.title[locale],
                })
              }
              className="w-full sm:w-auto shrink-0 rounded-xl bg-[#7B1E7A] px-7 py-3.5 text-xs sm:text-sm font-bold text-white hover:bg-[#631662] transition-colors cursor-pointer"
            >
              {locale === 'ar' ? 'نسّقي دورة خاصة لصالونك' : 'Request Private Salon Training'}
            </button>
          </div>
        </div>
      </section>

      {/* COURSE SYLLABUS MODAL */}
      <AcademyModalShell
        open={Boolean(selectedCourse)}
        onOpenChange={(open) => {
          if (!open) setSelectedCourse(null)
        }}
        locale={locale}
        badge={
          selectedCourse?.accredited
            ? locale === 'ar'
              ? 'تفاصيل ومحاور الدورة المعتمدة'
              : 'Accredited Course Syllabus'
            : locale === 'ar'
              ? 'تفاصيل ومحاور الدورة'
              : 'Course Syllabus'
        }
        title={selectedCourse ? selectedCourse.title[locale] : ''}
        description={selectedCourse ? selectedCourse.subtitle[locale] : ''}
      >
        {selectedCourse && (
          <div className="space-y-5">
            <div className="overflow-hidden rounded-2xl border border-[#EAE0EF]">
              <img
                src={selectedCourse.image}
                alt={selectedCourse.title[locale]}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>

            <div
              className={cn(
                'grid grid-cols-1 sm:grid-cols-2 gap-2.5',
                selectedCourse.price != null ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
              )}
            >
              <div className="rounded-xl bg-[#FCF9FD] border border-[#EAE0EF] p-3">
                <div className="text-[10px] text-[#7D6B88]">{locale === 'ar' ? 'النمط' : 'Mode'}</div>
                <div className="mt-0.5 text-xs font-bold text-[#221229]">{selectedCourse.mode[locale]}</div>
              </div>
              <div className="rounded-xl bg-[#FCF9FD] border border-[#EAE0EF] p-3">
                <div className="text-[10px] text-[#7D6B88]">{locale === 'ar' ? 'المدة' : 'Duration'}</div>
                <div className="mt-0.5 text-xs font-bold text-[#221229]">{selectedCourse.duration[locale]}</div>
              </div>
              <div className="rounded-xl bg-[#FCF9FD] border border-[#EAE0EF] p-3">
                <div className="text-[10px] text-[#7D6B88]">{locale === 'ar' ? 'المدن' : 'Cities'}</div>
                <div className="mt-0.5 text-xs font-bold text-[#221229]">{selectedCourse.location[locale]}</div>
              </div>
              {selectedCourse.price != null && (
                <div className="rounded-xl bg-[#FAF2FC] border border-[#E4D2EC] p-3">
                  <div className="text-[10px] text-[#7B1E7A]">{locale === 'ar' ? 'السعر الحالي' : 'Current Price'}</div>
                  <div className="mt-0.5 font-mono-num text-xs font-bold text-[#7B1E7A]">
                    {formatSAR(selectedCourse.price, locale)}
                  </div>
                </div>
              )}
            </div>
            {selectedCourse.schedule && (
              <p className="rounded-xl border border-[#EAE0EF] bg-[#FCF9FD] px-4 py-3 text-xs text-[#5E4E68]">
                {selectedCourse.schedule[locale]}
              </p>
            )}

            {ACADEMY_TRAINERS.filter((trainer) => trainer.trackId === selectedCourse.trackId).length > 0 && (
              <div className="rounded-2xl border border-[#EAE0EF] bg-[#FCF9FD] p-4">
                <h4 className="text-sm font-bold text-[#221229]">
                  {locale === 'ar' ? 'مدربو هذا المسار:' : 'Trainers for this track:'}
                </h4>
                <div className="mt-2.5 space-y-2">
                  {ACADEMY_TRAINERS.filter((trainer) => trainer.trackId === selectedCourse.trackId).map(
                    (trainer) => (
                      <div key={trainer.id} className="flex items-center justify-between gap-3 text-xs">
                        <div>
                          <span className="font-bold text-[#3B2546]">{trainer.name[locale]}</span>
                          <span className="text-[#74627D]"> — {trainer.specialtiesLine[locale]}</span>
                        </div>
                        <span className="shrink-0 rounded-full border border-[#E4D5EA] bg-white px-2.5 py-0.5 text-[10px] font-semibold text-[#7B1E7A]">
                          {trainer.experience[locale]}
                        </span>
                      </div>
                    )
                  )}
                </div>
              </div>
            )}

            <div>
              <h4 className="text-sm font-bold text-[#221229] mb-2.5">
                {locale === 'ar' ? 'المحاور والمزايا:' : 'Key Modules & Benefits:'}
              </h4>
              <ul className="space-y-2">
                {selectedCourse.modules.map((mod, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 rounded-xl border border-[#EFE6F4] bg-[#FCF9FD] p-3 text-xs sm:text-sm text-[#4A3954]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#7B1E7A] mt-0.5" />
                    <span>{mod[locale]}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#EFE6F4] pt-4">
              <button
                type="button"
                onClick={() => setSelectedCourse(null)}
                className="rounded-xl border border-[#DFCEE8] px-5 py-2.5 text-xs font-bold text-[#4C3B56] hover:bg-[#FAF6FC] cursor-pointer"
              >
                {locale === 'ar' ? 'إغلاق' : 'Close'}
              </button>
              <button
                type="button"
                onClick={() => {
                  const c = selectedCourse
                  setSelectedCourse(null)
                  onOpenBooking({
                    type: 'course',
                    service: c.title[locale],
                    programId: c.id,
                    courseId: c.id,
                    price: c.price,
                  })
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-[#7B1E7A] px-6 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#631662] cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                <span>{locale === 'ar' ? 'استفسري عن التسجيل' : 'Ask About Enrollment'}</span>
              </button>
            </div>
          </div>
        )}
      </AcademyModalShell>
    </div>
  )
}
