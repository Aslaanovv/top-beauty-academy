import { useEffect, useMemo, useState } from 'react'
import {
  Award,
  CheckCircle2,
  ExternalLink,
  FileBadge,
  Globe2,
  MapPin,
  Quote,
  Sparkles,
  ZoomIn,
} from 'lucide-react'
import { AcademyModalShell } from '../components/ui/AcademyModalShell'
import { TrainerPortrait } from '../components/ui/TrainerPortrait'
import { PageHero } from '../components/ui/PageHero'
import {
  ABOUT_CONTENT,
  ACADEMY_TRAINERS,
  PREVIOUS_GUEST_TRAINERS,
  SERVICE_PILLARS,
  TRAINERS_COPY,
} from '../data/academyData'
import { useRouter } from '../lib/router'
import { cn } from '../lib/utils'
import type {
  BookingPrefill,
  CourseTrackId,
  Locale,
  TrainerCertificate,
  TrainerItem,
} from '../types'

interface TrainersPageProps {
  locale: Locale
  onOpenBooking: (prefill?: BookingPrefill) => void
}

const TRAINER_COURSE_IDS: Record<CourseTrackId, string> = {
  makeup: 'pro-makeup-diploma',
  hair: 'hair-international-masterclass',
  skincare: 'skincare-non-surgical-masterclass',
  spa: 'spa-pedicure-manicure',
}

export function TrainersPage({ locale, onOpenBooking }: TrainersPageProps) {
  const { searchParams } = useRouter()
  const [filter, setFilter] = useState<'all' | CourseTrackId>('all')
  const [activeTrainer, setActiveTrainer] = useState<TrainerItem | null>(null)
  const [zoomedCert, setZoomedCert] = useState<TrainerCertificate | null>(null)

  const leadTrainer = ACADEMY_TRAINERS[0]

  // Automatically open trainer modal if deep-linked via ?trainer=mansoura-ben-soltana
  useEffect(() => {
    const qTrainer = searchParams.get('trainer')
    if (qTrainer) {
      const found = ACADEMY_TRAINERS.find((t) => t.id === qTrainer)
      if (found) setActiveTrainer(found)
    }
  }, [searchParams])

  const showLeadTrainer = filter === 'all' || filter === 'skincare'
  const filteredTrainers = useMemo(
    () =>
      ACADEMY_TRAINERS.filter(
        (trainer) =>
          !trainer.featuredLead && (filter === 'all' || trainer.trackId === filter)
      ),
    [filter]
  )

  return (
    <div className="bg-white text-[#221229]">
      <PageHero
        locale={locale}
        sectionCode={TRAINERS_COPY.eyebrow[locale]}
        splitHeadline={TRAINERS_COPY.headline}
        subtitle={ABOUT_CONTENT.expertsStatement[locale]}
        breadcrumbLabel={locale === 'ar' ? 'المدربون والخبراء' : 'Trainers & Experts'}
      />

      {/* FEATURED LEAD INTERNATIONAL EXPERT: MANSOURA BEN SOLTANA */}
      {showLeadTrainer && (
        <section className="bg-white py-14 sm:py-18 border-b border-[#EFE8F3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="rounded-3xl border border-[#E4D4EC] bg-gradient-to-b from-[#FCF8FD] to-white p-6 sm:p-10 shadow-[0_18px_50px_rgba(34,18,41,0.06)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-center">
              {/* Portrait + Official Social Channels */}
              <div className="lg:col-span-4 space-y-4">
                <div
                  onClick={() => setActiveTrainer(leadTrainer)}
                  className="mx-auto max-w-[300px] overflow-hidden rounded-3xl border border-[#E6DAE9] bg-white p-2.5 shadow-sm cursor-pointer group"
                >
                  <TrainerPortrait
                    trainer={leadTrainer}
                    locale={locale}
                    className="aspect-[4/4.9] w-full rounded-2xl object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  />
                </div>

                {leadTrainer.socials && (
                  <div className="mx-auto max-w-[300px] flex flex-wrap items-center justify-center gap-2">
                    {leadTrainer.socials.tiktok && (
                      <a
                        href={leadTrainer.socials.tiktok}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#E4D6EC] bg-white px-3 py-2 text-xs font-bold text-[#3B2546] hover:border-[#7B1E7A] hover:text-[#7B1E7A] transition-colors"
                      >
                        <span>TikTok</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                    {leadTrainer.socials.instagram && (
                      <a
                        href={leadTrainer.socials.instagram}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#E4D6EC] bg-white px-3 py-2 text-xs font-bold text-[#3B2546] hover:border-[#7B1E7A] hover:text-[#7B1E7A] transition-colors"
                      >
                        <span>Instagram</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                    {leadTrainer.socials.facebook && (
                      <a
                        href={leadTrainer.socials.facebook}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#E4D6EC] bg-white px-3 py-2 text-xs font-bold text-[#3B2546] hover:border-[#7B1E7A] hover:text-[#7B1E7A] transition-colors"
                      >
                        <span>Facebook</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                )}
              </div>

              {/* Copywriter Bio & Quote */}
              <div className="lg:col-span-8 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#7B1E7A] px-3.5 py-1 text-xs font-bold text-white">
                    {leadTrainer.specialtiesLine[locale]}
                  </span>
                  <span className="rounded-full border border-[#E8DCBA] bg-[#FDF9F2] px-3.5 py-1 text-xs font-bold text-[#9A784C]">
                    {leadTrainer.experience[locale]}
                  </span>
                </div>

                <div>
                  <h2 className="text-2xl sm:text-4xl font-bold text-[#221229]">
                    {leadTrainer.name[locale]}
                  </h2>
                  <p className="mt-1 text-sm sm:text-base font-bold text-[#7B1E7A]">
                    {leadTrainer.role[locale]}
                  </p>
                </div>

                {leadTrainer.personalQuote && (
                  <blockquote
                    className={cn(
                      'rounded-2xl border-s-4 border-[#8B2386] bg-white p-4 sm:p-5 text-xs sm:text-sm leading-relaxed text-[#3B2546] shadow-2xs',
                      locale === 'en' && 'italic'
                    )}
                  >
                    <Quote className="h-4 w-4 text-[#8B2386] mb-1.5 opacity-60" />
                    {leadTrainer.personalQuote[locale]}
                  </blockquote>
                )}

                <p className="text-sm sm:text-base leading-[1.85] text-[#5A4A63]">
                  {leadTrainer.teaserBio[locale]}
                </p>

                {leadTrainer.credentialsSummary && (
                  <div className="rounded-2xl border border-[#ECE2F1] bg-[#FCF9FD] p-4 text-xs sm:text-sm font-semibold text-[#4A3656]">
                    ✦ {leadTrainer.credentialsSummary[locale]}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveTrainer(leadTrainer)}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#7B1E7A] px-6 py-3.5 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-[#631662] transition-all cursor-pointer"
                  >
                    <FileBadge className="h-4 w-4 text-[#F6DDF8]" />
                    <span>
                      {locale === 'ar'
                        ? `اكتشفي القصة الكاملة والشهادات الموثقة (${leadTrainer.certificates?.length || 0})`
                        : `Explore Full Biography & Verified Certificates (${leadTrainer.certificates?.length || 0})`}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenBooking({
                        type: 'course',
                        service:
                          locale === 'ar'
                            ? 'التسجيل في مسار العناية بالبشرة والتجميل غير الجراحي مع أ. منصورة بن سلطانة'
                            : 'Enroll in Skincare & Non-Surgical Track with Mansoura Ben Soltana',
                        specialist: leadTrainer.name[locale],
                        programId: 'skincare-non-surgical-masterclass',
                        courseId: 'skincare-non-surgical-masterclass',
                      })
                    }
                    className="inline-flex items-center gap-2 rounded-xl border border-[#DFCEE8] bg-white px-6 py-3.5 text-xs sm:text-sm font-bold text-[#3B2546] hover:border-[#7B1E7A] transition-colors cursor-pointer"
                  >
                    <Sparkles className="h-4 w-4 text-[#7B1E7A]" />
                    <span>{locale === 'ar' ? 'احجزي مقعدك معها' : 'Book Your Seat'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        </section>
      )}

      {/* ALL CURRENT PROGRAM TRAINERS */}
      <section className="bg-[#FAF7FC] py-14 sm:py-18 border-b border-[#EFE8F3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <h2 className="text-xl sm:text-3xl font-bold text-[#221229]">
                {locale === 'ar' ? 'نخبة المدربات والمدربين في البرنامج' : 'Current Program Trainers & Mentors'}
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[#6B5A75]">
                {locale === 'ar'
                  ? 'الأسماء والتخصصات وفق ملف المحتوى المحدّث؛ ستُضاف الصور الرسمية لكل مدرب عند استلامها.'
                  : 'Names and specialties follow the updated content; official portraits will be added when supplied.'}
              </p>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1 sm:flex-wrap">
              <button
                type="button"
                onClick={() => setFilter('all')}
                className={cn(
                  'shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer',
                  filter === 'all'
                    ? 'bg-[#7B1E7A] text-white'
                    : 'bg-white border border-[#E4D6EC] text-[#4E3D58] hover:border-[#7B1E7A]'
                )}
              >
                {locale === 'ar' ? 'جميع التخصصات' : 'All'}
              </button>
              {SERVICE_PILLARS.map((pillar) => (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setFilter(pillar.id)}
                  className={cn(
                    'shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer',
                    filter === pillar.id
                      ? 'bg-[#7B1E7A] text-white'
                      : 'bg-white border border-[#E4D6EC] text-[#4E3D58] hover:border-[#7B1E7A]'
                  )}
                >
                  {pillar.title[locale]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTrainers.length > 0 ? (
              filteredTrainers.map((trainer) => (
              <article
                key={trainer.id}
                className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#EAE0EF] bg-white shadow-2xs hover:shadow-lg transition-all"
              >
                <div>
                  <div
                    onClick={() => setActiveTrainer(trainer)}
                    className="relative aspect-[4/3.5] overflow-hidden bg-[#F5EEF8] cursor-pointer group"
                  >
                    <TrainerPortrait
                      trainer={trainer}
                      locale={locale}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3.5 start-3.5 rounded-full bg-white/95 border border-[#E6DAE9] px-3 py-1 text-[11px] font-bold text-[#7B1E7A] shadow-2xs">
                      {trainer.specialtiesLine[locale]}
                    </span>
                  </div>

                  <div className="p-5 sm:p-6 space-y-3">
                    <div>
                      <h3 className="text-lg font-bold text-[#221229]">
                        {trainer.name[locale]}
                      </h3>
                      <p className="mt-0.5 text-xs font-bold text-[#7B1E7A]">
                        {trainer.role[locale]}
                      </p>
                    </div>

                    {trainer.personalQuote && (
                      <blockquote
                        className={cn(
                          'rounded-2xl bg-[#FCF9FD] border border-[#EFE6F4] p-3.5 text-xs leading-relaxed text-[#463352]',
                          locale === 'en' && 'italic'
                        )}
                      >
                        {trainer.personalQuote[locale]}
                      </blockquote>
                    )}

                    <p className="text-xs text-[#5E4E68] leading-relaxed">
                      {trainer.teaserBio[locale]}
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#F0E7F4] bg-[#FCF9FD] px-5 sm:px-6 py-4 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setActiveTrainer(trainer)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#DFCEE8] bg-white py-2.5 text-xs font-bold text-[#3B2546] hover:border-[#7B1E7A] hover:text-[#7B1E7A] cursor-pointer"
                  >
                    <FileBadge className="h-3.5 w-3.5" />
                    <span>
                      {trainer.certificates?.length
                        ? locale === 'ar'
                          ? `الشهادات (${trainer.certificates.length})`
                          : `Certs (${trainer.certificates.length})`
                        : locale === 'ar'
                          ? 'السيرة الكاملة'
                          : 'Full Bio'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenBooking({
                        type: 'course',
                        service:
                          locale === 'ar'
                            ? `التسجيل في ورش ${trainer.name.ar}`
                            : `Workshop Inquiry with ${trainer.name.en}`,
                        specialist: trainer.name[locale],
                        programId: TRAINER_COURSE_IDS[trainer.trackId],
                        courseId: TRAINER_COURSE_IDS[trainer.trackId],
                      })
                    }
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#7B1E7A] py-2.5 text-xs font-bold text-white hover:bg-[#631662] cursor-pointer"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-[#F6DDF8]" />
                    <span>{locale === 'ar' ? 'احجزي مقعدك' : 'Book Seat'}</span>
                  </button>
                </div>
              </article>
              ))
            ) : (
              <div className="col-span-full rounded-3xl border border-dashed border-[#DCCBE3] bg-white p-8 text-center">
                <p className="text-sm font-bold text-[#3B2546]">
                  {filter === 'skincare'
                    ? locale === 'ar'
                      ? 'الخبيرة منصورة بن سلطانة موضّحة في القسم المميز أعلى الصفحة.'
                      : 'Mansoura Ben Soltana is featured above for this path.'
                    : locale === 'ar'
                      ? 'سيُعلن عن فريق تدريب هذا المسار قريباً.'
                      : 'The instructor line-up for this path will be announced soon.'}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* PREVIOUS INTERNATIONAL GUEST MASTERS (محتو اضافي.pdf PAGE 3) */}
      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#9A784C] mb-1.5">
              <Globe2 className="h-4 w-4" />
              <span>
                {locale === 'ar' ? 'سجل الاستضافات العالمية' : 'Global Masterclass Alumni Educators'}
              </span>
            </div>
            <h2 className="text-xl sm:text-3xl font-bold text-[#221229]">
              {locale === 'ar' ? 'من أبرز المدربين الدوليين في محطاتنا السابقة' : 'Distinguished Previous International Guest Trainers'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PREVIOUS_GUEST_TRAINERS.map((guest, idx) => (
              <div
                key={guest.id}
                className="rounded-3xl border border-[#EAE0EF] bg-[#FCF9FD] p-5 space-y-2"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#F5ECF9] font-mono-num text-xs font-bold text-[#7B1E7A]">
                  0{idx + 1}
                </span>
                <h3 className="text-base font-bold text-[#221229]">{guest.name[locale]}</h3>
                <p className="text-xs text-[#5E4E68] leading-relaxed">{guest.specialty[locale]}</p>
                <div className="text-[11px] font-semibold text-[#9A784C]">{guest.country[locale]}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FULL TRAINER BIOGRAPHY & VERIFIED CERTIFICATES MODAL */}
      <AcademyModalShell
        open={Boolean(activeTrainer)}
        onOpenChange={(open) => {
          if (!open) setActiveTrainer(null)
        }}
        locale={locale}
        maxWidthClass="max-w-3xl"
        badge={activeTrainer ? activeTrainer.specialtiesLine[locale] : ''}
        title={activeTrainer ? activeTrainer.name[locale] : ''}
        description={activeTrainer ? activeTrainer.role[locale] : ''}
      >
        {activeTrainer && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
              <div className="sm:col-span-4 space-y-3">
                <div className="overflow-hidden rounded-2xl border border-[#EAE0EF] bg-[#FAF6FC]">
                  <TrainerPortrait
                    trainer={activeTrainer}
                    locale={locale}
                    className="aspect-[4/4.6] w-full object-cover"
                  />
                </div>
                {activeTrainer.socials && (
                  <div className="flex flex-wrap items-center justify-center gap-1.5">
                    {activeTrainer.socials.tiktok && (
                      <a
                        href={activeTrainer.socials.tiktok}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-lg border border-[#E4D6EC] bg-[#FCF9FD] px-2.5 py-1.5 text-[11px] font-bold text-[#7B1E7A] hover:bg-[#FAF0FD]"
                      >
                        TikTok ↗
                      </a>
                    )}
                    {activeTrainer.socials.instagram && (
                      <a
                        href={activeTrainer.socials.instagram}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-lg border border-[#E4D6EC] bg-[#FCF9FD] px-2.5 py-1.5 text-[11px] font-bold text-[#7B1E7A] hover:bg-[#FAF0FD]"
                      >
                        Instagram ↗
                      </a>
                    )}
                    {activeTrainer.socials.facebook && (
                      <a
                        href={activeTrainer.socials.facebook}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-lg border border-[#E4D6EC] bg-[#FCF9FD] px-2.5 py-1.5 text-[11px] font-bold text-[#7B1E7A] hover:bg-[#FAF0FD]"
                      >
                        Facebook ↗
                      </a>
                    )}
                  </div>
                )}
              </div>

              <div className="sm:col-span-8 space-y-3.5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#7B1E7A]">
                  <span className="inline-flex items-center gap-1">
                    <Award className="h-3.5 w-3.5 text-[#9A784C]" />
                    {activeTrainer.experience[locale]}
                  </span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1 text-[#6B5A75] font-medium">
                    <MapPin className="h-3.5 w-3.5 text-[#7B1E7A]" />
                    {activeTrainer.origin[locale]}
                  </span>
                </div>

                <p className="text-sm leading-[1.85] text-[#453450]">
                  {activeTrainer.bio[locale]}
                </p>

                {activeTrainer.personalQuote && (
                  <blockquote className="rounded-2xl border-s-4 border-[#8B2386] bg-[#FCF9FD] p-3.5 text-xs sm:text-sm italic text-[#3B2546]">
                    {activeTrainer.personalQuote[locale]}
                  </blockquote>
                )}
              </div>
            </div>

            {/* Key Credentials & Milestones */}
            <div className="rounded-2xl border border-[#EAE0EF] bg-[#FCF9FD] p-4 sm:p-5 space-y-2.5">
              <h4 className="text-sm font-bold text-[#221229] flex items-center gap-2">
                <Award className="h-4 w-4 text-[#9A784C]" />
                <span>
                  {locale === 'ar'
                    ? 'أبرز المحطات والاعتمادات الدولية:'
                    : 'Key Credentials & International Milestones:'}
                </span>
              </h4>
              <ul className="space-y-2">
                {activeTrainer.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#4A3954]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#7B1E7A] mt-0.5" />
                    <span>{item[locale]}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Core Training & Clinical Specialties (for Mansoura!) */}
            {activeTrainer.clinicalSpecialties && activeTrainer.clinicalSpecialties.length > 0 && (
              <div className="rounded-2xl border border-[#EAE0EF] bg-white p-4 sm:p-5 space-y-2.5">
                <h4 className="text-sm font-bold text-[#221229]">
                  {locale === 'ar'
                    ? 'مجالات التدريب والخبرة الدقيقة:'
                    : 'Core Training & Clinical Specialties:'}
                </h4>
                <ul className="space-y-2">
                  {activeTrainer.clinicalSpecialties.map((spec, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#4A3954]">
                      <Sparkles className="h-4 w-4 shrink-0 text-[#8B2386] mt-0.5" />
                      <span>{spec[locale]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Verified Scanned Certificates Gallery with Click-to-Zoom */}
            {activeTrainer.certificates && activeTrainer.certificates.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-[#221229] flex items-center gap-2">
                    <FileBadge className="h-4 w-4 text-[#7B1E7A]" />
                    <span>
                      {locale === 'ar'
                        ? `الشهادات والاعتمادات الموثقة (${activeTrainer.certificates.length}) — اضغطي للتكبير:`
                        : `Verified Certificates & Official Documents (${activeTrainer.certificates.length}) — Click to Zoom:`}
                    </span>
                  </h4>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {activeTrainer.certificates.map((cert, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setZoomedCert(cert)}
                      className="group text-start overflow-hidden rounded-2xl border border-[#E6DAE9] bg-[#FCF9FD] p-2.5 hover:border-[#7B1E7A] hover:bg-white transition-all cursor-pointer"
                    >
                      {cert.image && (
                        <div className="relative aspect-[4/3.2] overflow-hidden rounded-xl bg-white border border-[#F0E7F4]">
                          <img
                            src={cert.image}
                            alt={cert.title[locale]}
                            loading="lazy"
                            className="h-full w-full object-contain p-1 group-hover:scale-105 transition-transform"
                          />
                          <span className="absolute bottom-2 end-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[#7B1E7A] shadow-xs">
                            <ZoomIn className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      )}
                      <div className="mt-2 text-[11px] font-bold text-[#221229] line-clamp-2 leading-relaxed">
                        {cert.title[locale]}
                      </div>
                      {cert.issuer && (
                        <div className="mt-0.5 text-[10px] text-[#7B1E7A] truncate">
                          {cert.issuer[locale]}
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#EFE6F4] pt-4">
              <button
                type="button"
                onClick={() => setActiveTrainer(null)}
                className="rounded-xl border border-[#DFCEE8] px-5 py-2.5 text-xs font-bold text-[#4C3B56] hover:bg-[#FAF6FC] cursor-pointer"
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
                        ? `حجز مقعد في ورش ${t.name.ar}`
                        : `Workshop Inquiry with ${t.name.en}`,
                    specialist: t.name[locale],
                    programId: TRAINER_COURSE_IDS[t.trackId],
                    courseId: TRAINER_COURSE_IDS[t.trackId],
                  })
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-[#7B1E7A] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#631662] cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                <span>{locale === 'ar' ? 'احجزي مقعدك في دورات المدربة' : 'Reserve Workshop Seat'}</span>
              </button>
            </div>
          </div>
        )}
      </AcademyModalShell>

      {/* CERTIFICATE HIGH-RES ZOOM MODAL */}
      <AcademyModalShell
        open={Boolean(zoomedCert)}
        onOpenChange={(open) => {
          if (!open) setZoomedCert(null)
        }}
        locale={locale}
        maxWidthClass="max-w-3xl"
        badge={zoomedCert?.year || (locale === 'ar' ? 'وثيقة معتمدة' : 'Verified Document')}
        title={zoomedCert ? zoomedCert.title[locale] : ''}
        description={zoomedCert?.issuer ? zoomedCert.issuer[locale] : undefined}
      >
        {zoomedCert && zoomedCert.image && (
          <div className="space-y-4">
            <div className="overflow-hidden rounded-2xl border border-[#E6DAE9] bg-[#FCF9FD] p-2">
              <img
                src={zoomedCert.image}
                alt={zoomedCert.title[locale]}
                className="max-h-[72dvh] w-full object-contain mx-auto rounded-xl"
              />
            </div>
          </div>
        )}
      </AcademyModalShell>
    </div>
  )
}
