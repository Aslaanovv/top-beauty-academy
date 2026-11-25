import { useState } from 'react'
import { Sparkles, UserRound } from 'lucide-react'
import { cn } from '../../lib/utils'
import { ACADEMY_TRAINERS } from '../../data/academyData'
import { TrainerPhoto } from './TrainerPhoto'
import type { BookingPrefill, CourseItem, Locale } from '../../types'

interface CourseRegistrationActionProps {
  course: CourseItem
  locale: Locale
  onOpenBooking: (prefill?: BookingPrefill) => void
  className?: string
}

export function CourseRegistrationAction({
  course,
  locale,
  onOpenBooking,
  className,
}: CourseRegistrationActionProps) {
  const [selectedTrainerId, setSelectedTrainerId] = useState<string | null>(null)
  const courseTrainers = ACADEMY_TRAINERS.filter((trainer) => trainer.trackId === course.trackId)
  const selectedTrainer = courseTrainers.find((trainer) => trainer.id === selectedTrainerId) || null

  const openCourseRegistration = () => {
    onOpenBooking({
      type: 'course',
      service: course.title[locale],
      specialist: selectedTrainer?.name[locale],
      programId: course.id,
      courseId: course.id,
      price: course.price,
      cityId: 'riyadh',
    })
  }

  return (
    <div className={cn('rounded-2xl border border-[#EAE0EF] bg-[#FCF9FD] p-3.5 sm:p-4', className)}>
      {courseTrainers.length > 0 ? (
        <>
          <div className="flex items-start gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-[#7B1E7A]">
              <UserRound className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-bold text-[#3B2546]">
                {locale === 'ar' ? 'اختاري مدربك أو مدربتك' : 'Choose your trainer'}
              </p>
              <p className="mt-0.5 text-[10px] leading-relaxed text-[#74627D]">
                {locale === 'ar'
                  ? 'الفريق المتاح لهذا المسار — اختاري منهم أو تابعي بدون تحديد.'
                  : 'The trainers available for this track — pick one or continue without selecting.'}
              </p>
            </div>
          </div>

          <div
            className={cn(
              'mt-2.5 grid gap-2',
              courseTrainers.length > 1 ? 'grid-cols-2' : 'grid-cols-1'
            )}
          >
            {courseTrainers.map((trainer) => {
              const isSelected = trainer.id === selectedTrainerId
              return (
                <button
                  key={trainer.id}
                  type="button"
                  onClick={() => setSelectedTrainerId(isSelected ? null : trainer.id)}
                  aria-pressed={isSelected}
                  className={cn(
                    'group overflow-hidden rounded-2xl border bg-white text-start transition-all cursor-pointer',
                    isSelected
                      ? 'border-[#7B1E7A] ring-2 ring-[#7B1E7A] shadow-[0_8px_24px_rgba(123,30,122,0.15)]'
                      : 'border-[#E2D3E9] hover:border-[#7B1E7A]'
                  )}
                >
                  <TrainerPhoto
                    trainer={trainer}
                    locale={locale}
                    className={cn(
                      'w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]',
                      courseTrainers.length > 1 ? 'aspect-[4/5]' : 'aspect-[16/10]'
                    )}
                  />
                  <div className="p-2.5">
                    <p className="text-[11px] font-bold text-[#3B2546]">{trainer.name[locale]}</p>
                    <p className="mt-0.5 line-clamp-1 text-[10px] font-semibold text-[#8A6841]">
                      {trainer.experience[locale]}
                    </p>
                  </div>
                </button>
              )
            })}
          </div>
        </>
      ) : (
        <div className="flex items-start gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-[#7B1E7A]">
            <UserRound className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-bold text-[#3B2546]">
              {locale === 'ar' ? 'مسار الفهرس العام' : 'General course catalog'}
            </p>
            <p className="mt-0.5 text-[10px] leading-relaxed text-[#74627D]">
              {locale === 'ar'
                ? 'هذا المسار ليس عرضاً مؤرخاً في برنامج ديسمبر. راجعي جدول ديسمبر أعلاه لاختيار المدرب أو المدربة المؤكدة لكل عرض.'
                : 'This general path is not a dated December offering. See the December schedule above for confirmed trainer choices.'}
            </p>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={openCourseRegistration}
        className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#7B1E7A] px-3 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#631662] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7B1E7A]"
      >
        <Sparkles className="h-3.5 w-3.5 text-[#F6DDF8]" />
        <span>{locale === 'ar' ? 'استفسري عن التسجيل' : 'Ask about enrollment'}</span>
      </button>
    </div>
  )
}
