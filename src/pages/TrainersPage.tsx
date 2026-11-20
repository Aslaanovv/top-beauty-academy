import { useMemo, useState } from 'react'
import { Award, CheckCircle2, Globe2, MapPin, Sparkles } from 'lucide-react'
import { PageHero } from '../components/ui/PageHero'
import { ABOUT_CONTENT, ACADEMY_TRAINERS, SERVICE_PILLARS } from '../data/academyData'
import { cn } from '../lib/utils'
import type { BookingPrefill, CourseTrackId, Locale } from '../types'

interface TrainersPageProps {
  locale: Locale
  onOpenBooking: (prefill?: BookingPrefill) => void
}

export function TrainersPage({ locale, onOpenBooking }: TrainersPageProps) {
  const [filter, setFilter] = useState<'all' | CourseTrackId>('all')

  const filteredTrainers = useMemo(() => {
    if (filter === 'all') return ACADEMY_TRAINERS
    return ACADEMY_TRAINERS.filter((t) => t.trackId === filter)
  }, [filter])

  return (
    <div>
      <PageHero
        locale={locale}
        sectionCode={locale === 'ar' ? 'نخبة الخبراء والمدربين' : 'GLOBAL FACULTY & EXPERTS'}
        title={
          locale === 'ar'
            ? 'نخبة من كبار خبراء التجميل والمدربين حول العالم'
            : 'Elite International Beauty Experts & Certified Educators'
        }
        subtitle={ABOUT_CONTENT.expertsStatement[locale]}
        breadcrumbLabel={locale === 'ar' ? 'المدربين' : 'Trainers'}
      />

      <section className="bg-[#FAF8FC] py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {/* Specialty Filter */}
          <div className="flex flex-wrap items-center gap-2 mb-10">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={cn(
                'rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer',
                filter === 'all'
                  ? 'bg-[#120618] text-white'
                  : 'bg-white border border-[#E2D4EA] text-[#4E3D58] hover:border-[#7A0C6F]'
              )}
            >
              {locale === 'ar' ? 'جميع التخصصات' : 'All Specialties'}
            </button>
            {SERVICE_PILLARS.map((pillar) => (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setFilter(pillar.id)}
                className={cn(
                  'rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer',
                  filter === pillar.id
                    ? 'bg-[#7A0C6F] text-white'
                    : 'bg-white border border-[#E2D4EA] text-[#4E3D58] hover:border-[#7A0C6F]'
                )}
              >
                {pillar.title[locale]}
              </button>
            ))}
          </div>

          {/* Trainers Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTrainers.map((trainer) => (
              <article
                key={trainer.id}
                className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E5D7EC] bg-white shadow-sm hover:shadow-xl transition-all"
              >
                <div>
                  <div className="relative aspect-[4/3.4] overflow-hidden bg-[#190624]">
                    <img
                      src={trainer.image}
                      alt={trainer.name[locale]}
                      className="h-full w-full object-cover object-top"
                    />
                    <span className="absolute top-3.5 start-3.5 rounded-full bg-[#11041A]/90 border border-white/15 px-3 py-1 text-[11px] font-bold text-[#F3C8FF]">
                      {trainer.trackLabel[locale]}
                    </span>
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between text-[11px] text-[#7A0C6F] font-semibold">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {trainer.origin[locale]}
                      </span>
                      <span>{trainer.experience[locale]}</span>
                    </div>

                    <div>
                      <h2 className="text-lg font-bold text-[#120618]">
                        {trainer.name[locale]}
                      </h2>
                      <p className="mt-0.5 text-xs font-semibold text-[#7A0C6F]">
                        {trainer.role[locale]}
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm text-[#5E4B69] leading-relaxed">
                      {trainer.bio[locale]}
                    </p>

                    <ul className="space-y-1.5 pt-1">
                      {trainer.highlights.map((h, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-xs text-[#4C3B56]"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#C9A574] mt-0.5" />
                          <span>{h[locale]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="border-t border-[#EEE3F3] bg-[#FAF8FC] px-6 py-4">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenBooking({
                        type: 'course',
                        service:
                          locale === 'ar'
                            ? `حجز مقعد في ورش ${trainer.name.ar} (${trainer.trackLabel.ar})`
                            : `Workshop Inquiry with ${trainer.name.en} (${trainer.trackLabel.en})`,
                        specialist: trainer.name[locale],
                      })
                    }
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#120618] py-2.5 text-xs font-bold text-white hover:bg-[#7A0C6F] transition-colors cursor-pointer"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-[#E3A3EF]" />
                    <span>
                      {locale === 'ar'
                        ? 'احجز مقعدك في ورش المدرب'
                        : 'Reserve Seat in Trainer Workshop'}
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* International Guest Trainer Invitation */}
          <div className="mt-16 rounded-3xl bg-[#11041B] border border-[#3A114A] p-8 sm:p-12 text-white flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center lg:text-start max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#C9A574]">
                <Globe2 className="h-4 w-4" />
                <span>
                  {locale === 'ar' ? 'استقطاب الخبراء الدوليين والمدربين' : 'Global Beauty Educators Network'}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold">
                {locale === 'ar'
                  ? 'هل أنت خبير تجميل دولي أو مدرب معتمد ترغب بالتعاون مع توب بيوتي؟'
                  : 'Are You an International Beauty Master or Certified Educator?'}
              </h3>
              <p className="text-xs sm:text-sm text-[#D5C1E0]">
                {locale === 'ar'
                  ? 'نرحب باستقطاب كبار خبراء التجميل حول العالم لتقديم ماستركلاس وورش عمل نوعية في الرياض والخليج.'
                  : 'We collaborate with world-class educators to host signature masterclasses across Saudi Arabia and the GCC.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onOpenBooking({
                  type: 'partnership',
                  service:
                    locale === 'ar'
                      ? 'طلب انضمام كخبير / مدرب زائر في توب بيوتي'
                      : 'Guest Educator / Master Trainer Collaboration',
                })
              }
              className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7A0C6F] to-[#E216CF] px-7 py-3.5 text-xs sm:text-sm font-bold text-white shadow-lg hover:brightness-110 cursor-pointer"
            >
              <Award className="h-4 w-4" />
              <span>{locale === 'ar' ? 'قدّم طلب تعاون كمدرب' : 'Apply as Guest Educator'}</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
