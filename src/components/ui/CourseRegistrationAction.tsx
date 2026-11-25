import { useState } from 'react'
import { Sparkles, UserRound } from 'lucide-react'
import { cn } from '../../lib/utils'
import { ACADEMY_TRAINERS } from '../../data/academyData'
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
  const isPricedCourse = course.price != null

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

          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {courseTrainers.map((trainer) => {
              const isSelected = trainer.id === selectedTrainerId
              return (
                <button
                  key={trainer.id}
                  type="button"
                  onClick={() => setSelectedTrainerId(isSelected ? null : trainer.id)}
                  aria-pressed={isSelected}
                  title={trainer.specialtiesLine[locale]}
                  className={cn(
                    'cursor-pointer rounded-full border px-3 py-1.5 text-[10px] font-bold transition-colors',
                    isSelected
                      ? 'border-[#7B1E7A] bg-[#7B1E7A] text-white'
                      : 'border-[#E2D3E9] bg-white text-[#5E4E68] hover:border-[#7B1E7A] hover:text-[#7B1E7A]'
                  )}
                >
                  {trainer.name[locale]}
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
              {locale === 'ar' ? 'تفاصيل المدرب أو المدربة' : 'Course instructor'}
            </p>
            <p className="mt-0.5 text-[10px] leading-relaxed text-[#74627D]">
              {locale === 'ar'
                ? 'سيُضاف اسم المدرب أو المدربة بعد تأكيد توزيع الدورات.'
                : 'The instructor will be listed once course assignments are confirmed.'}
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
        <span>
          {locale === 'ar'
            ? isPricedCourse ? 'ابدئي التسجيل' : 'استفسري عن التسجيل'
            : isPricedCourse ? 'Start Registration' : 'Ask about enrollment'}
        </span>
      </button>
    </div>
  )
}
