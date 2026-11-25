import { Sparkles, UserRound } from 'lucide-react'
import { cn } from '../../lib/utils'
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
  const isPricedCourse = course.price != null

  const openCourseRegistration = () => {
    onOpenBooking({
      type: 'course',
      service: course.title[locale],
      programId: course.id,
      courseId: course.id,
      price: course.price,
      cityId: 'riyadh',
    })
  }

  return (
    <div className={cn('rounded-2xl border border-[#EAE0EF] bg-[#FCF9FD] p-3.5 sm:p-4', className)}>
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
