import { useEffect, useMemo, useState } from 'react'
import { CalendarDays, Clock, MapPin, MessageCircle, UserRound } from 'lucide-react'
import {
  ACADEMY_TRAINERS,
  DECEMBER_PROGRAM_COPY,
  DECEMBER_PROGRAM_OFFERINGS,
  SERVICE_PILLARS,
} from '../../data/academyData'
import { cn } from '../../lib/utils'
import { TrainerPhoto } from './TrainerPhoto'
import type { BilingualText, BookingPrefill, CourseTrackId, Locale, ProgramTimelineItem, TrainingOffering } from '../../types'

interface DecemberProgramSectionProps {
  locale: Locale
  onOpenBooking: (prefill?: BookingPrefill) => void
  initialFilter?: CourseTrackId | 'all'
}

type OfferingFilter = 'all' | 'hair' | 'skincare' | 'makeup' | 'festival'

const FILTERS: Array<{ id: OfferingFilter; label: BilingualText }> = [
  { id: 'all', label: DECEMBER_PROGRAM_COPY.allFilter },
  ...(['hair', 'skincare', 'makeup'] as const).map((trackId) => ({
    id: trackId,
    label: SERVICE_PILLARS.find((pillar) => pillar.id === trackId)!.title,
  })),
  { id: 'festival', label: DECEMBER_PROGRAM_COPY.festivalFilter },
]

const TIMELINE_TONES: Record<ProgramTimelineItem['kind'], string> = {
  training: 'border-[#E7D8EF] bg-white text-[#7B1E7A]',
  rest: 'border-[#E8E2EA] bg-[#F8F6F9] text-[#74667A]',
  masterclass: 'border-[#E8D8BE] bg-[#FFFCF7] text-[#85633B]',
  competition: 'border-[#D8C7E3] bg-[#F8F2FC] text-[#5D2670]',
}

function normalizeFilter(filter?: CourseTrackId | 'all'): OfferingFilter {
  if (filter === 'hair' || filter === 'skincare' || filter === 'makeup') return filter
  return 'all'
}

function getKindLabel(offering: TrainingOffering, locale: Locale) {
  if (offering.kind === 'course') return DECEMBER_PROGRAM_COPY.courseKind[locale]
  if (offering.kind === 'festival') return DECEMBER_PROGRAM_COPY.festivalKind[locale]
  return DECEMBER_PROGRAM_COPY.masterclassKind[locale]
}

function getTrackLabel(offering: TrainingOffering, locale: Locale) {
  if (!offering.trackId) return undefined
  return SERVICE_PILLARS.find((pillar) => pillar.id === offering.trackId)?.title[locale]
}

export function DecemberProgramSection({
  locale,
  onOpenBooking,
  initialFilter = 'all',
}: DecemberProgramSectionProps) {
  const [activeFilter, setActiveFilter] = useState<OfferingFilter>(() => normalizeFilter(initialFilter))

  useEffect(() => {
    setActiveFilter(normalizeFilter(initialFilter))
  }, [initialFilter])

  const offerings = useMemo(() => {
    if (activeFilter === 'all') return DECEMBER_PROGRAM_OFFERINGS
    if (activeFilter === 'festival') {
      return DECEMBER_PROGRAM_OFFERINGS.filter((offering) => offering.kind === 'festival')
    }
    return DECEMBER_PROGRAM_OFFERINGS.filter((offering) => offering.trackId === activeFilter)
  }, [activeFilter])

  const openOfferingInquiry = (offering: TrainingOffering) => {
    onOpenBooking({
      type: 'course',
      service: offering.title[locale],
      track: offering.trackId,
      offeringId: offering.id,
      trainerId: offering.trainerId,
      cityId: 'riyadh',
    })
  }

  return (
    <section id="december-program" className="border-b border-[#EFE8F3] bg-[#FAF7FC] py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="mb-8 max-w-4xl">
          <div className="mb-3 text-xs font-bold text-[#8B2386]">
            {DECEMBER_PROGRAM_COPY.eyebrow[locale]}
          </div>
          <h2 className="text-2xl font-bold leading-tight text-[#221229] sm:text-[34px]">
            {DECEMBER_PROGRAM_COPY.title[locale]}
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#5A4A63]">
            {DECEMBER_PROGRAM_COPY.description[locale]}
          </p>
          <p className="mt-4 rounded-xl border border-[#E8DDED] bg-white/80 px-4 py-3 text-xs leading-relaxed text-[#6B5A75]">
            {DECEMBER_PROGRAM_COPY.confirmationNote[locale]}
          </p>
        </div>

        <div className="mb-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
          {DECEMBER_PROGRAM_COPY.timeline.map((item) => (
            <div
              key={item.date.en}
              className={cn(
                'rounded-xl border px-3 py-3 text-center shadow-2xs',
                TIMELINE_TONES[item.kind]
              )}
            >
              <div className="font-mono-num text-xs font-bold">{item.date[locale]}</div>
              <div className="mt-1 text-[11px] font-semibold leading-relaxed">{item.label[locale]}</div>
            </div>
          ))}
        </div>

        <div className="mb-6">
          <p className="mb-2.5 text-xs font-bold text-[#594565]">
            {DECEMBER_PROGRAM_COPY.filterLabel[locale]}
          </p>
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar sm:flex-wrap">
            {FILTERS.map((filter) => {
              const active = activeFilter === filter.id
              const count = filter.id === 'all'
                ? DECEMBER_PROGRAM_OFFERINGS.length
                : filter.id === 'festival'
                  ? DECEMBER_PROGRAM_OFFERINGS.filter((offering) => offering.kind === 'festival').length
                  : DECEMBER_PROGRAM_OFFERINGS.filter((offering) => offering.trackId === filter.id).length

              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveFilter(filter.id)}
                  className={cn(
                    'shrink-0 rounded-full border px-4 py-2 text-xs font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7B1E7A]',
                    active
                      ? 'border-[#7B1E7A] bg-[#7B1E7A] text-white shadow-2xs'
                      : 'border-[#E4D6EC] bg-white text-[#4E3D58] hover:border-[#7B1E7A] hover:text-[#7B1E7A]'
                  )}
                >
                  {filter.label[locale]} <span className="ms-1 font-mono-num">({count})</span>
                </button>
              )
            })}
          </div>
        </div>

        {offerings.length ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {offerings.map((offering) => {
              const trainer = ACADEMY_TRAINERS.find((item) => item.id === offering.trainerId)
              const trackLabel = getTrackLabel(offering, locale)
              const instructorLabel = trainer?.name[locale] || offering.presenterLabel?.[locale]

              return (
                <article
                  key={offering.id}
                  className="flex h-full flex-col rounded-3xl border border-[#EAE0EF] bg-white p-5 shadow-2xs transition-shadow hover:shadow-lg sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#F7EFFA] px-3 py-1 text-[10px] font-bold text-[#7B1E7A]">
                      {getKindLabel(offering, locale)}
                    </span>
                    {trackLabel && (
                      <span className="text-[10px] font-bold text-[#806F89]">{trackLabel}</span>
                    )}
                  </div>

                  <h3 className="mt-4 text-lg font-bold leading-relaxed text-[#221229]">
                    {offering.title[locale]}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5E4E68]">
                    {offering.description[locale]}
                  </p>

                  <dl className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
                    <div className="rounded-xl bg-[#FCF9FD] p-3">
                      <dt className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold text-[#81718A]">
                        <CalendarDays className="h-3.5 w-3.5 text-[#9A784C]" />
                        {DECEMBER_PROGRAM_COPY.dateLabel[locale]}
                      </dt>
                      <dd className="font-bold text-[#35213E]">{offering.date[locale]}</dd>
                    </div>
                    <div className="rounded-xl bg-[#FCF9FD] p-3">
                      <dt className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold text-[#81718A]">
                        <Clock className="h-3.5 w-3.5 text-[#9A784C]" />
                        {DECEMBER_PROGRAM_COPY.timeLabel[locale]}
                      </dt>
                      <dd dir="auto" className="text-start font-bold text-[#35213E]">{offering.time[locale]}</dd>
                    </div>
                    <div className="rounded-xl bg-[#FCF9FD] p-3">
                      <dt className="mb-1 text-[10px] font-semibold text-[#81718A]">
                        {DECEMBER_PROGRAM_COPY.durationLabel[locale]}
                      </dt>
                      <dd className="font-bold text-[#35213E]">{offering.duration[locale]}</dd>
                    </div>
                    <div className="rounded-xl bg-[#FCF9FD] p-3">
                      <dt className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold text-[#81718A]">
                        <MapPin className="h-3.5 w-3.5 text-[#9A784C]" />
                        {DECEMBER_PROGRAM_COPY.locationLabel[locale]}
                      </dt>
                      <dd className="font-bold text-[#35213E]">{offering.location[locale]}</dd>
                    </div>
                  </dl>

                  <div className="mt-4 flex-1 overflow-hidden rounded-2xl border border-[#EAE0EF] bg-[#FCF9FD]">
                    {trainer ? (
                      <>
                        <TrainerPhoto
                          trainer={trainer}
                          locale={locale}
                          className="aspect-[4/5] w-full object-cover"
                        />
                        <div className="p-4">
                          <div className="text-[10px] font-semibold text-[#806F89]">
                            {DECEMBER_PROGRAM_COPY.trainerLabel[locale]}
                          </div>
                          <h4 className="mt-0.5 text-sm font-bold text-[#30213A]">
                            {instructorLabel}
                          </h4>
                          <p className="mt-1 text-[11px] leading-relaxed text-[#6A5873]">
                            {trainer.role[locale]}
                          </p>
                          <p className="mt-1 text-[11px] font-semibold text-[#8A6841]">
                            {trainer.experience[locale]}
                          </p>
                        </div>
                      </>
                    ) : (
                      <div className="flex items-start gap-3 p-4">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#7B1E7A] shadow-2xs">
                          <UserRound className="h-5 w-5" />
                        </span>
                        <div className="min-w-0">
                          <div className="text-[10px] font-semibold text-[#806F89]">
                            {DECEMBER_PROGRAM_COPY.presenterLabel[locale]}
                          </div>
                          <h4 className="mt-0.5 text-sm font-bold text-[#30213A]">
                            {instructorLabel}
                          </h4>
                        </div>
                      </div>
                    )}
                    {trainer && (
                      <div className="border-t border-[#EAE0EF] px-4 py-3">
                        <p className="text-[10px] font-semibold text-[#806F89]">
                          {DECEMBER_PROGRAM_COPY.trainerDetailsLabel[locale]}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#5E4E68]">
                          {trainer.teaserBio[locale]}
                        </p>
                        {trainer.credentialsSummary && (
                          <p className="mt-2 border-t border-[#EAE0EF] pt-2 text-[10px] leading-relaxed text-[#73627C]">
                            {trainer.credentialsSummary[locale]}
                          </p>
                        )}
                      </div>
                    )}
                    {trainer?.workSamples && trainer.workSamples.length > 0 && (
                      <div className="border-t border-[#EAE0EF] px-4 py-3">
                        <p className="text-[10px] font-semibold text-[#806F89]">
                          {locale === 'ar' ? 'أعمال المدربة' : 'Trainer’s work'}
                        </p>
                        <div className="mt-2 grid grid-cols-3 gap-1.5">
                          {trainer.workSamples.map((sample) => (
                            <img
                              key={sample}
                              src={sample}
                              alt={locale === 'ar' ? 'نموذج عمل من أعمال المدربة' : 'Trainer work sample'}
                              loading="lazy"
                              decoding="async"
                              className="aspect-square w-full rounded-lg border border-[#EFE6F4] object-cover"
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-[#796887]">
                      {DECEMBER_PROGRAM_COPY.pricePending[locale]}
                    </span>
                    <button
                      type="button"
                      onClick={() => openOfferingInquiry(offering)}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#7B1E7A] px-4 py-3 text-xs font-bold text-white transition-colors hover:bg-[#631662] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7B1E7A]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>{DECEMBER_PROGRAM_COPY.bookingLabel[locale]}</span>
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <p className="rounded-2xl border border-[#EAE0EF] bg-white p-5 text-sm text-[#5E4E68]">
            {DECEMBER_PROGRAM_COPY.noMatchingOfferings[locale]}
          </p>
        )}
      </div>
    </section>
  )
}
