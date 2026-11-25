import { useEffect, useState, type FormEvent } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Building2,
  CalendarDays,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Ticket,
  User,
  Users,
} from 'lucide-react'
import { toast } from 'sonner'
import {
  ACADEMY_COURSES,
  BRAND_CONTACT,
  getTicketCheckoutUrl,
  PROGRAM_2027_ROADMAP,
  SUBSCRIPTION_PACKAGES,
  TRAINING_CITIES,
} from '../../data/academyData'
import { logLeadToSheet } from '../../lib/leadSubmit'
import { cn, formatSAR } from '../../lib/utils'
import type { BookingPrefill, InquiryType, Locale, TrainingCityId } from '../../types'
import { AcademyModalShell } from '../ui/AcademyModalShell'

interface RegistrationModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  locale: Locale
  prefill?: BookingPrefill
}

interface BookingOption {
  id: string
  label: { ar: string; en: string }
  group: 'courses' | 'packages' | 'other'
  price?: number
}

const BOOKING_OPTIONS: BookingOption[] = [
  ...ACADEMY_COURSES.map((course) => ({
    id: course.id,
    label: course.title,
    group: 'courses' as const,
    price: course.price,
  })),
  ...SUBSCRIPTION_PACKAGES.map((pkg) => ({
    id: `package-${pkg.id}`,
    label: pkg.name,
    group: 'packages' as const,
    price: pkg.priceAfter,
  })),
  {
    id: 'championship-qualified',
    label: {
      ar: 'بطولة توب بيوتي ٢٠٢٦ — للمشتركات المؤهلات',
      en: 'Top Beauty Championship 2026 — Qualified Trainees',
    },
    group: 'other',
  },
  {
    id: 'championship-non-qualified',
    label: {
      ar: 'بطولة توب بيوتي ٢٠٢٦ — للمشتركات غير المؤهلات',
      en: 'Top Beauty Championship 2026 — Non-Qualifying Trainees',
    },
    group: 'other',
  },
  {
    id: 'championship-external',
    label: {
      ar: 'بطولة توب بيوتي ٢٠٢٦ — تسجيل خارجي',
      en: 'Top Beauty Championship 2026 — External Entry',
    },
    group: 'other',
  },
  {
    id: 'diploma-2027',
    label: PROGRAM_2027_ROADMAP.title,
    group: 'other',
  },
]

const INQUIRY_TYPES: Array<{
  id: Exclude<InquiryType, 'general' | 'course'>
  label: { ar: string; en: string }
  icon: typeof Award
}> = [
  { id: 'corporate', label: { ar: 'دورات خاصة للصالونات', en: 'Private Salon Courses' }, icon: Users },
  { id: 'affiliate', label: { ar: 'شريكات النجاح', en: 'Success Partners' }, icon: Sparkles },
  { id: 'partnership', label: { ar: 'رعاية وشراكة تجارية', en: 'Brand Sponsorship' }, icon: Building2 },
]

function getInitialProgramId(prefill?: BookingPrefill) {
  const preferredId = [prefill?.programId, prefill?.courseId].find(
    (id) => id && BOOKING_OPTIONS.some((option) => option.id === id)
  )
  if (preferredId) return preferredId

  const service = prefill?.service?.trim()
  if (service) {
    const matchingOption = BOOKING_OPTIONS.find(
      (option) =>
        service === option.label.ar ||
        service === option.label.en ||
        service.startsWith(`${option.label.ar} —`) ||
        service.startsWith(`${option.label.en} —`)
    )
    if (matchingOption) return matchingOption.id
  }

  return ''
}

export function RegistrationModal({
  open,
  onOpenChange,
  locale,
  prefill,
}: RegistrationModalProps) {
  const [inquiryType, setInquiryType] = useState<InquiryType>('course')
  const [programId, setProgramId] = useState('')
  const [cityId, setCityId] = useState<TrainingCityId | ''>('')
  const [step, setStep] = useState<'select' | 'review' | 'inquiry-ready'>('select')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [organization, setOrganization] = useState('')
  const [notes, setNotes] = useState('')
  const [specialist, setSpecialist] = useState('')

  useEffect(() => {
    if (!open) return
    setStep('select')
    setInquiryType(prefill?.type && prefill.type !== 'general' ? prefill.type : 'course')
    setProgramId(getInitialProgramId(prefill))
    setCityId(prefill?.cityId || '')
    setName('')
    setPhone('')
    setEmail('')
    setOrganization('')
    setNotes('')
    setSpecialist(prefill?.specialist?.trim() || '')
  }, [open, prefill])

  const selectedProgram = BOOKING_OPTIONS.find((option) => option.id === programId)
  const selectedCourse = ACADEMY_COURSES.find((course) => course.id === programId)
  const selectedCity = TRAINING_CITIES.find((city) => city.id === cityId)
  const ticketUrl = selectedCity ? getTicketCheckoutUrl(programId, selectedCity.id) : ''
  const isUnpricedCourse = Boolean(selectedCourse && selectedCourse.price == null)
  const specialistLine = specialist
    ? locale === 'ar'
      ? `\nأفضّل التدريب مع: ${specialist}`
      : `\nPreferred trainer: ${specialist}`
    : ''

  const discountWhatsappUrl = selectedCity
    ? `${BRAND_CONTACT.whatsappUrl}?text=${encodeURIComponent(
        isUnpricedCourse
          ? locale === 'ar'
            ? `مرحباً، أود الاستفسار عن جدول وتفاصيل التسجيل في ${selectedProgram?.label.ar || ''} في مدينة ${selectedCity.label.ar}.${specialistLine}`
            : `Hello, I would like to ask about the schedule and enrollment details for ${selectedProgram?.label.en || ''} in ${selectedCity.label.en}.${specialistLine}`
          : locale === 'ar'
            ? `مرحباً، أود طلب كود الخصم لحجز ${selectedProgram?.label.ar || ''} في مدينة ${selectedCity.label.ar}.${specialistLine}`
            : `Hello, I would like to request the discount code for ${selectedProgram?.label.en || ''} in ${selectedCity.label.en}.${specialistLine}`
      )}`
    : BRAND_CONTACT.whatsappUrl

  const inquiryWhatsappUrl = (() => {
    const typeLabel = INQUIRY_TYPES.find((type) => type.id === inquiryType)?.label[locale]
    const message =
      locale === 'ar'
        ? `مرحباً أكاديمية توب بيوتي، أود الاستفسار عن ${typeLabel}.\nالاسم: ${name}\nرقم التواصل: ${phone}\n${organization ? `الجهة: ${organization}\n` : ''}${email ? `البريد الإلكتروني: ${email}\n` : ''}${notes ? `التفاصيل: ${notes}` : ''}`
        : `Hello Top Beauty Academy, I would like to ask about ${typeLabel}.\nName: ${name}\nPhone: ${phone}\n${organization ? `Organization: ${organization}\n` : ''}${email ? `Email: ${email}\n` : ''}${notes ? `Details: ${notes}` : ''}`
    return `${BRAND_CONTACT.whatsappUrl}?text=${encodeURIComponent(message)}`
  })()

  const inputClass =
    'w-full rounded-xl border border-[#E2D5EA] bg-[#FCF9FD] px-4 py-3 text-base sm:text-sm text-[#221229] outline-none transition-colors focus:border-[#7B1E7A] focus:bg-white'

  const handleCourseContinue = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!selectedProgram || !selectedCity) {
      toast.error(
        locale === 'ar'
          ? 'اختاري الدورة والمدينة للمتابعة.'
          : 'Choose a course and city to continue.'
      )
      return
    }
    setStep('review')
  }

  const handleInquirySubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!name.trim() || !phone.trim()) {
      toast.error(
        locale === 'ar'
          ? 'أدخلي الاسم ورقم الجوال للمتابعة.'
          : 'Please enter your name and mobile number to continue.'
      )
      return
    }
    logLeadToSheet({
      source: 'registration-modal',
      inquiryType:
        INQUIRY_TYPES.find((t) => t.id === inquiryType)?.label[locale] || inquiryType,
      name,
      phone,
      email: email || undefined,
      organization: organization || undefined,
      notes: notes || undefined,
    })
    setStep('inquiry-ready')
  }

  const handleTypeChange = (type: InquiryType) => {
    setInquiryType(type)
    setStep('select')
  }

  const modalTitle =
    step === 'review'
      ? locale === 'ar'
        ? 'راجعي تفاصيل التسجيل'
        : 'Review Registration Details'
      : step === 'inquiry-ready'
        ? locale === 'ar'
          ? 'استفسارك جاهز للإرسال'
          : 'Your Inquiry Is Ready'
        : inquiryType === 'affiliate'
          ? locale === 'ar'
            ? 'الانضمام لبرنامج شريكات النجاح'
            : 'Become a Success Partner'
          : inquiryType === 'corporate'
            ? locale === 'ar'
              ? 'طلب دورة خاصة للصالون'
              : 'Private Salon Course Inquiry'
            : inquiryType === 'partnership'
              ? locale === 'ar'
                ? 'طلب شراكة ورعاية تجارية'
                : 'Brand Partnership & Sponsorship'
              : locale === 'ar'
                ? 'اختاري دورتك ومدينتك'
                : 'Choose a Course and City'

  const modalDescription =
    step === 'review'
      ? isUnpricedCourse
        ? locale === 'ar'
          ? 'لا يوجد سعر أو جدول منشور لهذا المسار حالياً. افتحي رسالة واتساب الجاهزة للاستفسار عن التفاصيل المتاحة.'
          : 'This course has no published price or schedule yet. Open the prepared WhatsApp message to ask about available details.'
        : ticketUrl
          ? locale === 'ar'
            ? 'تأكدي من الدورة والمدينة، ثم تابعي إلى منصة التذاكر الخارجية لإتمام التسجيل والدفع.'
            : 'Confirm the course and city, then continue to the external ticket platform to complete registration and payment.'
          : locale === 'ar'
            ? 'تأكدي من الدورة والمدينة، ثم افتحي رسالة واتساب الجاهزة لطلب كود الخصم أو تفاصيل التسجيل. لا يتم الحجز أو الدفع تلقائياً.'
            : 'Confirm the course and city, then open the prepared WhatsApp message for discount or enrollment details. Booking and payment are not completed automatically.'
      : step === 'inquiry-ready'
        ? locale === 'ar'
          ? 'سجّلنا طلبك لدى فريق توب بيوتي للمتابعة، وجهّزنا رسالة واتساب لتراجعيها وترسليها بنفسك.'
          : 'Your request has been logged for the Top Beauty team, and a WhatsApp draft is ready for you to review and send yourself.'
        : inquiryType === 'course'
          ? locale === 'ar'
            ? 'اختاري أحد المسارات الأربعة وحددي مدينة الرياض، ثم راجعي التفاصيل لمعرفة خطوات التسجيل المتاحة.'
            : 'Choose one of the four learning paths and select Riyadh, then review the available registration steps.'
          : locale === 'ar'
            ? 'أكملي بيانات الاستفسار، ثم راجعي الرسالة الجاهزة لإرسالها إلى فريق توب بيوتي على واتساب.'
            : 'Share your inquiry details, then open a prepared WhatsApp message to send to the Top Beauty team.'

  return (
    <AcademyModalShell
      open={open}
      onOpenChange={onOpenChange}
      locale={locale}
      badge={
        locale === 'ar'
          ? 'Top Beauty · تسجيل وتذاكر'
          : 'Top Beauty · Registration & Tickets'
      }
      title={modalTitle}
      description={modalDescription}
      maxWidthClass="max-w-2xl"
    >
      {step === 'review' && selectedProgram && selectedCity ? (
        <div className="space-y-5">
          <div className="rounded-2xl border border-[#E8DDED] bg-[#FCF9FD] p-4 sm:p-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#7B1E7A]">
                  <Award className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-[11px] font-semibold text-[#806F89]">
                    {locale === 'ar' ? 'الدورة / البرنامج' : 'Course / Program'}
                  </div>
                  <div className="mt-0.5 text-sm font-bold text-[#221229]">
                    {selectedProgram.label[locale]}
                  </div>
                  {selectedProgram.price != null && (
                    <div className="mt-1 font-mono-num text-xs font-semibold text-[#7B1E7A]">
                      {locale === 'ar' ? 'السعر الحالي على الموقع: ' : 'Current website price: '}
                      {formatSAR(selectedProgram.price, locale)}
                    </div>
                  )}
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#7B1E7A]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-[11px] font-semibold text-[#806F89]">
                    {locale === 'ar' ? 'مدينة التدريب' : 'Training City'}
                  </div>
                  <div className="mt-0.5 text-sm font-bold text-[#221229]">
                    {selectedCity.label[locale]}
                  </div>
                </div>
              </div>
              {specialist && (
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#7B1E7A]">
                    <User className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-[11px] font-semibold text-[#806F89]">
                      {locale === 'ar' ? 'المدرب/المدربة المفضّلة' : 'Preferred trainer'}
                    </div>
                    <div className="mt-0.5 text-sm font-bold text-[#221229]">{specialist}</div>
                  </div>
                </div>
              )}
            </div>

            {(selectedCourse?.schedule || selectedCourse?.duration) && (
              <div className="mt-4 flex items-start gap-2 border-t border-[#E8DDED] pt-3 text-xs text-[#5E4E68]">
                <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-[#9A784C]" />
                <span>
                  {selectedCourse.schedule
                    ? selectedCourse.schedule[locale]
                    : selectedCourse.duration[locale]}
                </span>
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-[#E8D6BD] bg-[#FFFBF5] p-4 sm:p-5">
            <div className="flex items-start gap-3">
              <Ticket className="mt-0.5 h-5 w-5 shrink-0 text-[#9A784C]" />
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-[#493A2B]">
                  {isUnpricedCourse
                    ? locale === 'ar' ? 'اسألي عن تفاصيل التسجيل' : 'Ask About Enrollment'
                    : locale === 'ar' ? 'قبل إتمام الدفع' : 'Before You Pay'}
                </h3>
                <p className="text-xs leading-relaxed text-[#665645]">
                  {isUnpricedCourse
                    ? locale === 'ar'
                      ? 'لا يوجد سعر أو جدول منشور لهذا المسار حالياً. أرسلي استفساراً عبر واتساب لمعرفة التفاصيل عند توفرها.'
                      : 'This course has no published price or schedule yet. Send an inquiry on WhatsApp for details when they are available.'
                    : locale === 'ar'
                      ? 'اطلبي كود الخصم على واتساب أولاً. السعر المعروض هو السعر الحالي على الموقع؛ وتُستكمل تفاصيل التذكرة والمبلغ النهائي عند تفعيل رابط التسجيل الرسمي.'
                      : 'Request your discount code on WhatsApp first. The displayed amount is the current website price; final ticket details and any discounted amount are confirmed once the official registration link is available.'}
                </p>
              </div>
            </div>
          </div>

          {!ticketUrl && (
            <div
              role="status"
              className="rounded-xl border border-[#E7DAEC] bg-[#FAF6FC] px-4 py-3 text-xs leading-relaxed text-[#5E4E68]"
            >
              {isUnpricedCourse
                ? locale === 'ar'
                  ? 'لم يُضف سعر أو رابط تسجيل لهذا المسار بعد؛ استخدمي زر الاستفسار لطلب آخر التفاصيل المتاحة.'
                  : 'No price or registration link has been added for this course yet. Use the inquiry button for the latest details.'
                : locale === 'ar'
                  ? `رابط التذاكر الرسمي لـ${selectedCity.label.ar} لم يُضف بعد. سيُربط عند استلام الرابط المعتمد.`
                  : `The official ticket link for ${selectedCity.label.en} has not been added yet. It will be connected once supplied.`}
            </div>
          )}

          <div className="flex flex-col-reverse gap-2.5 border-t border-[#EEE4F3] pt-4 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() => setStep('select')}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#DFCEE8] bg-white px-5 py-3 text-xs font-bold text-[#4C3B56] transition-colors hover:bg-[#FAF6FC]"
            >
              {locale === 'ar' ? <ArrowRight className="h-4 w-4" /> : <ArrowLeft className="h-4 w-4" />}
              <span>{locale === 'ar' ? 'تعديل الاختيار' : 'Edit Selection'}</span>
            </button>

            <div className="flex flex-col gap-2 sm:flex-row">
              <a
                href={discountWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D6E9DE] bg-[#F7FCF9] px-5 py-3 text-xs font-bold text-[#286546] transition-colors hover:bg-[#EAF7EF]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>
                  {isUnpricedCourse
                    ? locale === 'ar' ? 'اسألي عن تفاصيل الدورة على واتساب' : 'Ask About Course Details on WhatsApp'
                    : locale === 'ar' ? 'اطلبي كود الخصم على واتساب' : 'Request Discount Code on WhatsApp'}
                </span>
              </a>
              {ticketUrl ? (
                <a
                  href={ticketUrl}
                  onClick={() =>
                    logLeadToSheet({
                      source: 'registration-modal',
                      inquiryType:
                        locale === 'ar' ? 'حجز دورة — تحويل للتذاكر' : 'Course booking — ticket checkout',
                      program: selectedProgram.label[locale],
                      city: selectedCity.label[locale],
                      specialist: specialist || undefined,
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#7B1E7A] px-5 py-3 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#631662]"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>{locale === 'ar' ? 'تأكيد والمتابعة للتذاكر' : 'Confirm & Continue to Tickets'}</span>
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-[#C9B9CC] px-5 py-3 text-xs font-bold text-white"
                  title={locale === 'ar' ? 'سيُفعّل عند إضافة رابط التذاكر' : 'Enabled when the ticket URL is added'}
                >
                  <Ticket className="h-4 w-4" />
                  <span>{locale === 'ar' ? 'رابط التذاكر قريباً' : 'Ticket Link Coming Soon'}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      ) : step === 'inquiry-ready' ? (
        <div className="space-y-5 py-2 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#E4D3EC] bg-[#FAF4FC] text-[#7B1E7A]">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-[#221229]">
              {locale === 'ar' ? `استفسارك جاهز يا ${name}` : `Your inquiry is ready, ${name}`}
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#5F4E69]">
              {locale === 'ar'
                ? 'الرسالة جاهزة، لكن لم تُرسل بعد. اضغطي الزر لفتح واتساب ثم أرسليها بنفسك.'
                : 'Your message is prepared but not sent yet. Open WhatsApp and press send to share it with the team.'}
            </p>
          </div>
          <div className="flex flex-col-reverse justify-center gap-2 sm:flex-row">
            <button
              type="button"
              onClick={() => setStep('select')}
              className="rounded-xl border border-[#DFCEE8] bg-white px-5 py-3 text-xs font-bold text-[#4C3B56] hover:bg-[#FAF6FC]"
            >
              {locale === 'ar' ? 'العودة للتعديل' : 'Edit Details'}
            </button>
            <a
              href={inquiryWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#7B1E7A] px-6 py-3 text-xs font-bold text-white hover:bg-[#631662]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{locale === 'ar' ? 'فتح واتساب وإرسال الاستفسار' : 'Open WhatsApp to Send'}</span>
            </a>
          </div>
        </div>
      ) : inquiryType === 'course' ? (
        <form onSubmit={handleCourseContinue} className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleTypeChange('course')}
              className="inline-flex items-center gap-2 rounded-full bg-[#7B1E7A] px-4 py-2 text-xs font-bold text-white"
            >
              <Award className="h-3.5 w-3.5" />
              <span>{locale === 'ar' ? 'الدورات والباقات' : 'Courses & Packages'}</span>
            </button>
            {INQUIRY_TYPES.map((type) => {
              const Icon = type.icon
              return (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => handleTypeChange(type.id)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#E8DDED] bg-white px-4 py-2 text-xs font-bold text-[#5C4A66] transition-colors hover:border-[#7B1E7A] hover:text-[#7B1E7A]"
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{type.label[locale]}</span>
                </button>
              )
            })}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="booking-program" className="mb-1.5 block text-xs font-bold text-[#4A3954]">
                {locale === 'ar' ? 'الدورة أو البرنامج' : 'Course or Program'}
              </label>
              <select
                id="booking-program"
                required
                value={programId}
                onChange={(event) => setProgramId(event.target.value)}
                className={cn(inputClass, 'font-semibold')}
              >
                <option value="" disabled>
                  {locale === 'ar' ? 'اختاري الدورة أو البرنامج' : 'Select a course or program'}
                </option>
                <optgroup label={locale === 'ar' ? 'الدورات التدريبية الأربعة' : 'The Four Learning Paths'}>
                  {BOOKING_OPTIONS.filter((option) => option.group === 'courses').map((option) => (
                    <option key={option.id} value={option.id}>{option.label[locale]}{option.price != null ? ` · ${formatSAR(option.price, locale)}` : ''}</option>
                  ))}
                </optgroup>
                <optgroup label={locale === 'ar' ? 'باقات الاشتراك' : 'Subscription Packages'}>
                  {BOOKING_OPTIONS.filter((option) => option.group === 'packages').map((option) => (
                    <option key={option.id} value={option.id}>{option.label[locale]}{option.price != null ? ` · ${formatSAR(option.price, locale)}` : ''}</option>
                  ))}
                </optgroup>
                <optgroup label={locale === 'ar' ? 'برامج أخرى' : 'Other Programs'}>
                  {BOOKING_OPTIONS.filter((option) => option.group === 'other').map((option) => (
                    <option key={option.id} value={option.id}>{option.label[locale]}{option.price != null ? ` · ${formatSAR(option.price, locale)}` : ''}</option>
                  ))}
                </optgroup>
              </select>
            </div>

            <div>
              <label htmlFor="booking-city" className="mb-1.5 block text-xs font-bold text-[#4A3954]">
                {locale === 'ar' ? 'مدينة التدريب' : 'Training City'}
              </label>
              <select
                id="booking-city"
                required
                value={cityId}
                onChange={(event) => setCityId(event.target.value as TrainingCityId | '')}
                className={cn(inputClass, 'font-semibold')}
              >
                <option value="" disabled>
                  {locale === 'ar' ? 'اختاري المدينة' : 'Select a city'}
                </option>
                {TRAINING_CITIES.map((city) => (
                  <option key={city.id} value={city.id}>{city.label[locale]}</option>
                ))}
              </select>
            </div>
          </div>

          {selectedCourse?.schedule && (
            <div className="flex items-start gap-2 rounded-xl border border-[#EAE0EF] bg-[#FCF9FD] px-4 py-3 text-xs leading-relaxed text-[#5E4E68]">
              <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-[#9A784C]" />
              <span>{selectedCourse.schedule[locale]}</span>
            </div>
          )}

          <div className="rounded-xl border border-[#E7DAEC] bg-[#FAF6FC] px-4 py-3 text-xs leading-relaxed text-[#5E4E68]">
            <div className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#7B1E7A]" />
              <span>
                {locale === 'ar'
                  ? 'المدينة المتاحة حالياً: الرياض فقط. رابط التذاكر غير مضاف بعد؛ تُستكمل تفاصيل التسجيل والدفع عند تأكيده.'
                  : 'The current cohort is in Riyadh only. The ticket link has not been added; registration and payment details will be completed once confirmed.'}
              </span>
            </div>
          </div>

          <div className="flex flex-col-reverse gap-2.5 border-t border-[#EEE4F3] pt-4 sm:flex-row sm:items-center sm:justify-end">
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="rounded-xl border border-[#E2D5EA] px-5 py-3 text-xs font-bold text-[#5D4C68] hover:bg-[#FAF6FC]"
            >
              {locale === 'ar' ? 'إغلاق' : 'Close'}
            </button>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#7B1E7A] px-6 py-3 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#631662]"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>{locale === 'ar' ? 'مراجعة تفاصيل الحجز' : 'Review Booking Details'}</span>
            </button>
          </div>
        </form>
      ) : (
        <form onSubmit={handleInquirySubmit} className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleTypeChange('course')}
              className="inline-flex items-center gap-2 rounded-full border border-[#E8DDED] bg-white px-4 py-2 text-xs font-bold text-[#5C4A66] transition-colors hover:border-[#7B1E7A] hover:text-[#7B1E7A]"
            >
              <Award className="h-3.5 w-3.5" />
              <span>{locale === 'ar' ? 'الدورات والباقات' : 'Courses & Packages'}</span>
            </button>
            {INQUIRY_TYPES.map((type) => {
              const Icon = type.icon
              const active = inquiryType === type.id
              return (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => handleTypeChange(type.id)}
                  className={cn(
                    'inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-colors',
                    active
                      ? 'bg-[#7B1E7A] text-white'
                      : 'border border-[#E8DDED] bg-white text-[#5C4A66] hover:border-[#7B1E7A] hover:text-[#7B1E7A]'
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{type.label[locale]}</span>
                </button>
              )
            })}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="block text-xs font-bold text-[#4A3954]">
              <span className="mb-1.5 block">{locale === 'ar' ? 'الاسم الكامل *' : 'Full Name *'}</span>
              <span className="relative block">
                <User className={cn('pointer-events-none absolute top-3.5 h-4 w-4 text-[#8D7A97]', locale === 'ar' ? 'right-3.5' : 'left-3.5')} />
                <input
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder={locale === 'ar' ? 'اكتبي اسمك' : 'Your full name'}
                  className={cn(inputClass, locale === 'ar' ? 'pr-10' : 'pl-10')}
                />
              </span>
            </label>
            <label className="block text-xs font-bold text-[#4A3954]">
              <span className="mb-1.5 block">{locale === 'ar' ? 'رقم الجوال / واتساب *' : 'Mobile / WhatsApp *'}</span>
              <span className="relative block">
                <Phone className={cn('pointer-events-none absolute top-3.5 h-4 w-4 text-[#8D7A97]', locale === 'ar' ? 'right-3.5' : 'left-3.5')} />
                <input
                  autoComplete="tel"
                  type="tel"
                  dir="ltr"
                  required
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="+966 5X XXX XXXX"
                  className={cn(inputClass, 'font-mono-num', locale === 'ar' ? 'pr-10 text-right' : 'pl-10')}
                />
              </span>
            </label>
            <label className="block text-xs font-bold text-[#4A3954]">
              <span className="mb-1.5 block">{locale === 'ar' ? 'البريد الإلكتروني (اختياري)' : 'Email (Optional)'}</span>
              <span className="relative block">
                <Mail className={cn('pointer-events-none absolute top-3.5 h-4 w-4 text-[#8D7A97]', locale === 'ar' ? 'right-3.5' : 'left-3.5')} />
                <input
                  autoComplete="email"
                  type="email"
                  dir="ltr"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="name@example.com"
                  className={cn(inputClass, locale === 'ar' ? 'pr-10 text-right' : 'pl-10')}
                />
              </span>
            </label>
            {(inquiryType === 'corporate' || inquiryType === 'partnership') && (
              <label className="block text-xs font-bold text-[#4A3954]">
                <span className="mb-1.5 block">{locale === 'ar' ? 'اسم الصالون / العلامة التجارية' : 'Salon / Brand Name'}</span>
                <input
                  value={organization}
                  onChange={(event) => setOrganization(event.target.value)}
                  placeholder={locale === 'ar' ? 'اسم الجهة' : 'Organization name'}
                  className={inputClass}
                />
              </label>
            )}
          </div>

          <label className="block text-xs font-bold text-[#4A3954]">
            <span className="mb-1.5 block">{locale === 'ar' ? 'تفاصيل الاستفسار' : 'Inquiry Details'}</span>
            <textarea
              rows={3}
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder={locale === 'ar' ? 'اكتبي تفاصيل طلبك...' : 'Tell us a little about your request...'}
              className={cn(inputClass, 'resize-y')}
            />
          </label>

          <p className="text-[11px] leading-relaxed text-[#796887]">
            {locale === 'ar'
              ? 'يُسجَّل طلبك لدى أكاديمية توب بيوتي لمتابعته، وتُجهَّز رسالة واتساب لتراجعيها وترسليها بنفسك.'
              : 'Your request is logged with Top Beauty Academy so the team can follow up, and a WhatsApp draft is prepared for you to review and send yourself.'}
          </p>

          <div className="flex flex-col-reverse gap-2.5 border-t border-[#EEE4F3] pt-4 sm:flex-row sm:items-center sm:justify-end">
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="rounded-xl border border-[#E2D5EA] px-5 py-3 text-xs font-bold text-[#5D4C68] hover:bg-[#FAF6FC]"
            >
              {locale === 'ar' ? 'إغلاق' : 'Close'}
            </button>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#7B1E7A] px-6 py-3 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#631662]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{locale === 'ar' ? 'مراجعة وإعداد رسالة واتساب' : 'Prepare WhatsApp Inquiry'}</span>
            </button>
          </div>
        </form>
      )}
    </AcademyModalShell>
  )
}
