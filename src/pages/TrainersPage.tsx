import { useMemo, useState } from 'react'
import { Award, CheckCircle2, FileBadge, Globe2, MapPin, Sparkles } from 'lucide-react'
import { AcademyModalShell } from '../components/ui/AcademyModalShell'
import { PageHero } from '../components/ui/PageHero'
import { ABOUT_CONTENT, ACADEMY_TRAINERS, SERVICE_PILLARS } from '../data/academyData'
import { cn } from '../lib/utils'
import type { BookingPrefill, CourseTrackId, Locale, TrainerItem } from '../types'

interface TrainersPageProps {
  locale: Locale
  onOpenBooking: (prefill?: BookingPrefill) => void
}

export function TrainersPage({ locale, onOpenBooking }: TrainersPageProps) {
  const [filter, setFilter] = useState<'all' | CourseTrackId>('all')
  const [activeTrainer, setActiveTrainer] = useState<TrainerItem | null>(null)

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

      <section className="bg-[#FAF8FC] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          {/* Swipeable Specialty Filter on Mobile */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1 sm:flex-wrap mb-8 sm:mb-10">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={cn(
                'shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer',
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
                  'shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer',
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filteredTrainers.map((trainer) => (
              <article
                key={trainer.id}
                className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E5D7EC] bg-white shadow-sm hover:shadow-xl transition-all"
              >
                <div>
                  <div
                    onClick={() => setActiveTrainer(trainer)}
                    className="relative aspect-[4/3.4] overflow-hidden bg-[#190624] cursor-pointer group"
                  >
                    <img
                      src={trainer.image}
                      alt={trainer.name[locale]}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3.5 start-3.5 rounded-full bg-[#11041A]/90 border border-white/15 px-3 py-1 text-[11px] font-bold text-[#F3C8FF]">
                      {trainer.trackLabel[locale]}
                    </span>
                  </div>

                  <div className="p-5 sm:p-6 space-y-3">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-[#7A0C6F] font-semibold">
                      <span className="inline-flex items-center gap-1 min-w-0 truncate">
                        <MapPin className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">{trainer.origin[locale]}</span>
                      </span>
                      <span className="shrink-0">{trainer.experience[locale]}</span>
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

                <div className="border-t border-[#EEE3F3] bg-[#FAF8FC] px-5 sm:px-6 py-4 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setActiveTrainer(trainer)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#D8C5E2] bg-white py-2.5 text-xs font-bold text-[#3C2B47] hover:border-[#7A0C6F] hover:text-[#7A0C6F] transition-colors cursor-pointer"
                  >
                    <FileBadge className="h-3.5 w-3.5" />
                    <span>{locale === 'ar' ? 'البروفايل والشهادات' : 'Profile & Certs'}</span>
                  </button>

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
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#120618] py-2.5 text-xs font-bold text-white hover:bg-[#7A0C6F] transition-colors cursor-pointer"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-[#E3A3EF]" />
                    <span>{locale === 'ar' ? 'احجز مقعدك' : 'Book Seat'}</span>
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* International Guest Trainer Invitation */}
          <div className="mt-12 sm:mt-16 rounded-3xl bg-[#11041B] border border-[#3A114A] p-7 sm:p-12 text-white flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center lg:text-start max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#C9A574]">
                <Globe2 className="h-4 w-4" />
                <span>
                  {locale === 'ar' ? 'استقطاب الخبراء الدوليين والمدربين' : 'Global Beauty Educators Network'}
                </span>
              </div>
              <h3 className="text-xl sm:text-3xl font-bold">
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
              className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7A0C6F] to-[#E216CF] px-7 py-3.5 text-xs sm:text-sm font-bold text-white shadow-lg hover:brightness-110 cursor-pointer"
            >
              <Award className="h-4 w-4" />
              <span>{locale === 'ar' ? 'قدّم طلب تعاون كمدرب' : 'Apply as Guest Educator'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* TRAINER / DOCTOR PROFILE & CERTIFICATES MODAL */}
      <AcademyModalShell
        open={Boolean(activeTrainer)}
        onOpenChange={(open) => {
          if (!open) setActiveTrainer(null)
        }}
        locale={locale}
        badge={activeTrainer ? activeTrainer.trackLabel[locale] : ''}
        title={activeTrainer ? activeTrainer.name[locale] : ''}
        description={activeTrainer ? activeTrainer.role[locale] : ''}
      >
        {activeTrainer && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
              <div className="sm:col-span-5 overflow-hidden rounded-2xl border border-[#E5D7EC] bg-[#190624]">
                <img
                  src={activeTrainer.image}
                  alt={activeTrainer.name[locale]}
                  className="aspect-[4/4] w-full object-cover object-top"
                />
              </div>
              <div className="sm:col-span-7 space-y-3">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF0FD] border border-[#E3A3EF]/60 px-3 py-1 text-xs font-bold text-[#7A0C6F]">
                  <Award className="h-3.5 w-3.5 text-[#E216CF]" />
                  <span>{activeTrainer.experience[locale]}</span>
                </div>
                <p className="text-sm leading-relaxed text-[#4A3954]">
                  {activeTrainer.bio[locale]}
                </p>
                <div className="text-xs font-medium text-[#6C5A77] flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#7A0C6F]" />
                  <span>{activeTrainer.origin[locale]}</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#EAE0F0] bg-[#FAF8FC] p-4 sm:p-5 space-y-2.5">
              <h4 className="text-xs sm:text-sm font-bold text-[#120618] flex items-center gap-2">
                <FileBadge className="h-4 w-4 text-[#C9A574]" />
                <span>
                  {locale === 'ar'
                    ? 'الخبرات المهنية والاعتمادات التدريبية:'
                    : 'Credentials & Training Highlights:'}
                </span>
              </h4>
              <ul className="space-y-2">
                {activeTrainer.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#4A3954]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E216CF] mt-0.5" />
                    <span>{item[locale]}</span>
                  </li>
                ))}
              </ul>
            </div>

            {activeTrainer.certificates && activeTrainer.certificates.length > 0 && (
              <div className="space-y-3">
                <h4 className="text-xs sm:text-sm font-bold text-[#120618]">
                  {locale === 'ar' ? 'الشهادات والوثائق المعتمدة:' : 'Verified Certificates:'}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeTrainer.certificates.map((cert, idx) => (
                    <div
                      key={idx}
                      className="overflow-hidden rounded-2xl border border-[#E5D7EC] bg-white p-3 space-y-2"
                    >
                      {cert.image && (
                        <img
                          src={cert.image}
                          alt={cert.title[locale]}
                          loading="lazy"
                          className="aspect-[4/3] w-full rounded-xl object-contain bg-[#FAF8FC]"
                        />
                      )}
                      <div className="text-xs font-bold text-[#120618]">{cert.title[locale]}</div>
                      {cert.issuer && (
                        <div className="text-[11px] text-[#7A0C6F]">{cert.issuer[locale]}</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#EEE3F3] pt-4">
              <button
                type="button"
                onClick={() => setActiveTrainer(null)}
                className="rounded-xl border border-[#D8C5E2] px-5 py-2.5 text-xs font-bold text-[#4C3B56] hover:bg-[#FAF6FC] cursor-pointer"
              >
                {locale === 'ar' ? 'إغلاق' : 'Close'}
              </button>
              <button
                type="button"
                onClick={() => {
                  const t = activeTrainer
                  setActiveTrainer(null)
                  onOpenBooking({
                    type: 'course',
                    service:
                      locale === 'ar'
                        ? `حجز مقعد في ورش ${t.name.ar} (${t.trackLabel.ar})`
                        : `Workshop Inquiry with ${t.name.en} (${t.trackLabel.en})`,
                    specialist: t.name[locale],
                  })
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7A0C6F] to-[#E216CF] px-6 py-2.5 text-xs font-bold text-white cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                <span>{locale === 'ar' ? 'احجز مقعدك في ورش المدرب' : 'Reserve Workshop Seat'}</span>
              </button>
            </div>
          </div>
        )}
      </AcademyModalShell>
    </div>
  )
}
