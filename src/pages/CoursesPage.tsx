import { useEffect, useMemo, useState } from 'react'
import {
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  MapPin,
  Sparkles,
  Users,
} from 'lucide-react'
import { AcademyModalShell } from '../components/ui/AcademyModalShell'
import { PageHero } from '../components/ui/PageHero'
import { ACADEMY_COURSES, SERVICE_PILLARS } from '../data/academyData'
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
    ['makeup', 'hair', 'skincare', 'non-surgical'].includes(initialTrack)
      ? (initialTrack as CourseTrackId)
      : 'all'
  )
  const [selectedCourse, setSelectedCourse] = useState<CourseItem | null>(null)

  useEffect(() => {
    const qTrack = searchParams.get('track')
    if (qTrack && ['makeup', 'hair', 'skincare', 'non-surgical'].includes(qTrack)) {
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
    <div>
      <PageHero
        locale={locale}
        sectionCode={locale === 'ar' ? 'خدماتنا والدورات | 02' : 'SERVICES & COURSES | 02'}
        title={
          locale === 'ar'
            ? 'دورات تعليمية ومهنية وتقنية معتمدة في صناعة الجمال'
            : 'Accredited Educational, Vocational & Technical Beauty Courses'
        }
        subtitle={
          locale === 'ar'
            ? 'دورات تعليمية ومهنية وتقنية متنوعة يقدمها خبراء دوليون في مختلف أنشطة التجميل: التجميل والمكياج، تصفيف الشعر، العناية بالبشرة، والتجميل غير الجراحي.'
            : 'Diverse educational, vocational, and technical courses delivered by international experts across Makeup Artistry, Hair Styling, Skincare, and Non-Surgical Aesthetics.'
        }
        breadcrumbLabel={locale === 'ar' ? 'الدورات' : 'Courses'}
      />

      {/* 4 OFFICIAL SERVICE PILLARS OVERVIEW */}
      <section className="bg-white py-10 sm:py-14 border-b border-[#EAE0F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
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
                    'text-start rounded-2xl border p-4 sm:p-5 transition-all cursor-pointer',
                    isSelected
                      ? 'border-[#E216CF] bg-gradient-to-br from-[#190724] to-[#4A0D4E] text-white shadow-lg'
                      : 'border-[#E6DAE9] bg-[#FAF8FC] text-[#120618] hover:border-[#7A0C6F]/50 hover:bg-white'
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#D6B482] to-[#9E7A47] font-mono-num text-xs font-bold text-[#120618]">
                      {pillar.number}
                    </span>
                    <span
                      className={cn(
                        'text-[11px] font-semibold',
                        isSelected ? 'text-[#F3C8FF]' : 'text-[#7A0C6F]'
                      )}
                    >
                      {isSelected
                        ? locale === 'ar'
                          ? 'مفعّل ✓'
                          : 'Active ✓'
                        : locale === 'ar'
                          ? 'تصفية'
                          : 'Filter'}
                    </span>
                  </div>
                  <h2 className="mt-3 text-base font-bold">{pillar.title[locale]}</h2>
                  <p
                    className={cn(
                      'mt-1 text-xs leading-relaxed',
                      isSelected ? 'text-[#E3D1EC]' : 'text-[#62506D]'
                    )}
                  >
                    {pillar.shortDesc[locale]}
                  </p>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* FILTERABLE COURSES CATALOG */}
      <section className="bg-[#FAF8FC] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          {/* Swipeable Filter Pills on Mobile */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8 sm:mb-10">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1 sm:flex-wrap">
              <button
                type="button"
                onClick={() => setActiveTrack('all')}
                className={cn(
                  'shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer',
                  activeTrack === 'all'
                    ? 'bg-[#120618] text-white shadow-sm'
                    : 'bg-white border border-[#E2D4EA] text-[#4E3D58] hover:border-[#7A0C6F]'
                )}
              >
                {locale === 'ar' ? 'جميع المسارات' : 'All Tracks'} ({ACADEMY_COURSES.length})
              </button>
              {SERVICE_PILLARS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActiveTrack(p.id)}
                  className={cn(
                    'shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer',
                    activeTrack === p.id
                      ? 'bg-[#7A0C6F] text-white shadow-sm'
                      : 'bg-white border border-[#E2D4EA] text-[#4E3D58] hover:border-[#7A0C6F]'
                  )}
                >
                  {p.number} · {p.title[locale]}
                </button>
              ))}
            </div>

            <div className="text-xs font-medium text-[#6A5875]">
              {locale === 'ar'
                ? `عرض ${filteredCourses.length} برامج تدريبية معتمدة`
                : `Showing ${filteredCourses.length} accredited programs`}
            </div>
          </div>

          {/* Courses Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filteredCourses.map((course) => (
              <article
                key={course.id}
                className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E5D7EC] bg-white shadow-sm hover:shadow-xl transition-all"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#190624]">
                    <img
                      src={course.image}
                      alt={course.title[locale]}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#11041A]/90 border border-white/15 px-3 py-1 text-[11px] font-bold text-[#F3DEC0]">
                        <Award className="h-3 w-3 text-[#C9A574]" />
                        {locale === 'ar' ? 'معتمد TVTC' : 'TVTC Accredited'}
                      </span>
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#D6B482] to-[#9E7A47] font-mono-num text-[11px] font-bold text-[#120618]">
                        {course.badgeNumber}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 space-y-3">
                    <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-semibold text-[#7A0C6F]">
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

                    <h3 className="text-base sm:text-lg font-bold text-[#120618] leading-snug">
                      {course.title[locale]}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#5D4B68] leading-relaxed">
                      {course.subtitle[locale]}
                    </p>

                    <ul className="space-y-1.5 pt-1">
                      {course.modules.slice(0, 2).map((mod, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs text-[#4C3B56]"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#E216CF] mt-0.5" />
                          <span className="line-clamp-1">{mod[locale]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="border-t border-[#EEE3F3] bg-[#FAF8FC] px-5 sm:px-6 py-4 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="text-[10px] text-[#7D6B88]">
                        {locale === 'ar' ? 'رسوم الدورة التدريبية' : 'Course Fee'}
                      </div>
                      <div className="font-mono-num text-base sm:text-lg font-bold text-[#120618]">
                        {formatSAR(course.price, locale)}
                      </div>
                    </div>
                    <span className="rounded-lg bg-[#FAF0FD] border border-[#E3A3EF]/50 px-2.5 py-1 text-[10px] font-bold text-[#7A0C6F] text-end">
                      {course.mode[locale]}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setSelectedCourse(course)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#D8C5E2] bg-white py-2.5 text-xs font-bold text-[#3C2B47] hover:border-[#7A0C6F] hover:text-[#7A0C6F] transition-colors cursor-pointer"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>{locale === 'ar' ? 'محاور الدورة' : 'Syllabus'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenBooking({
                          type: 'course',
                          service: course.title[locale],
                          price: course.price,
                        })
                      }
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#170522] to-[#7A0C6F] py-2.5 text-xs font-bold text-white hover:brightness-110 transition-all cursor-pointer"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-[#E3A3EF]" />
                      <span>{locale === 'ar' ? 'سجّل الآن' : 'Enroll'}</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Salon / Group Training Banner */}
          <div className="mt-12 sm:mt-14 rounded-3xl border border-[#E3D3EB] bg-white p-6 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-sm">
            <div className="space-y-2 text-center lg:text-start max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#7A0C6F]">
                <Users className="h-4 w-4 text-[#E216CF]" />
                <span>
                  {locale === 'ar' ? 'برامج مخصصة للصالونات ومراكز التجميل' : 'Custom Salon & Group Training'}
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#120618]">
                {locale === 'ar'
                  ? 'هل ترغبين في تأهيل وتدريب فريق عمل صالونك أو مركزك؟'
                  : 'Want to Upskill Your Salon or Beauty Center Staff?'}
              </h3>
              <p className="text-xs sm:text-sm text-[#5E4B69]">
                {locale === 'ar'
                  ? 'نصمم حقائب تدريبية تطبيقية خاصة بفرق العمل مع إشراف خبراء دوليين وشهادات معتمدة.'
                  : 'We design tailored hands-on corporate beauty workshops led by master educators.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onOpenBooking({
                  type: 'corporate',
                  service:
                    locale === 'ar'
                      ? 'برنامج تدريب خاص لفرق الصالونات ومراكز التجميل'
                      : 'Custom Corporate Salon Staff Training',
                })
              }
              className="w-full sm:w-auto shrink-0 rounded-xl bg-[#120618] px-7 py-3.5 text-xs sm:text-sm font-bold text-white hover:bg-[#7A0C6F] transition-colors cursor-pointer"
            >
              {locale === 'ar' ? 'اطلب عرض تدريب للمجموعات' : 'Request Group Training Quote'}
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
          locale === 'ar'
            ? 'تفاصيل ومحاور البرنامج المعتمد'
            : 'Accredited Course Syllabus'
        }
        title={selectedCourse ? selectedCourse.title[locale] : ''}
        description={selectedCourse ? selectedCourse.subtitle[locale] : ''}
      >
        {selectedCourse && (
          <div className="space-y-5">
            <div className="overflow-hidden rounded-2xl border border-[#E6D9EC]">
              <img
                src={selectedCourse.image}
                alt={selectedCourse.title[locale]}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
              <div className="rounded-xl bg-[#FAF8FC] border border-[#EAE0F0] p-3">
                <div className="text-[10px] text-[#7D6B88]">
                  {locale === 'ar' ? 'المدة' : 'Duration'}
                </div>
                <div className="mt-0.5 text-xs font-bold text-[#120618]">
                  {selectedCourse.duration[locale]}
                </div>
              </div>
              <div className="rounded-xl bg-[#FAF8FC] border border-[#EAE0F0] p-3">
                <div className="text-[10px] text-[#7D6B88]">
                  {locale === 'ar' ? 'الساعات التدريبية' : 'Hours'}
                </div>
                <div className="mt-0.5 font-mono-num text-xs font-bold text-[#120618]">
                  {selectedCourse.hours} {locale === 'ar' ? 'ساعة' : 'Hrs'}
                </div>
              </div>
              <div className="rounded-xl bg-[#FAF8FC] border border-[#EAE0F0] p-3">
                <div className="text-[10px] text-[#7D6B88]">
                  {locale === 'ar' ? 'المستوى' : 'Level'}
                </div>
                <div className="mt-0.5 text-xs font-bold text-[#120618]">
                  {selectedCourse.level[locale]}
                </div>
              </div>
              <div className="rounded-xl bg-[#FAF2FD] border border-[#E3A3EF]/60 p-3">
                <div className="text-[10px] text-[#7A0C6F]">
                  {locale === 'ar' ? 'الرسوم' : 'Tuition'}
                </div>
                <div className="mt-0.5 font-mono-num text-xs font-bold text-[#7A0C6F]">
                  {formatSAR(selectedCourse.price, locale)}
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-bold text-[#120618] mb-2.5">
                {locale === 'ar' ? 'المحاور العلمية والتطبيقية:' : 'Key Practical Modules:'}
              </h4>
              <ul className="space-y-2">
                {selectedCourse.modules.map((mod, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 rounded-xl border border-[#EEE3F3] bg-[#FAF8FC] p-3 text-xs sm:text-sm text-[#4A3954]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E216CF] mt-0.5" />
                    <span>{mod[locale]}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#EAE0F0] bg-[#FAF8FC] p-4">
              <div className="text-xs font-bold text-[#120618]">
                {locale === 'ar' ? 'الفئة المستهدفة:' : 'Who Should Attend:'}
              </div>
              <p className="mt-1 text-xs sm:text-sm text-[#5E4B69]">
                {selectedCourse.whoIsItFor[locale]}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#EEE3F3] pt-4">
              <button
                type="button"
                onClick={() => setSelectedCourse(null)}
                className="rounded-xl border border-[#D8C5E2] px-5 py-2.5 text-xs font-bold text-[#4C3B56] hover:bg-[#FAF6FC] cursor-pointer"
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
                    price: c.price,
                  })
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7A0C6F] to-[#E216CF] px-6 py-2.5 text-xs sm:text-sm font-bold text-white shadow-md hover:brightness-110 cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                <span>{locale === 'ar' ? 'سجّل في هذه الدورة الآن' : 'Enroll in This Course'}</span>
              </button>
            </div>
          </div>
        )}
      </AcademyModalShell>
    </div>
  )
}
