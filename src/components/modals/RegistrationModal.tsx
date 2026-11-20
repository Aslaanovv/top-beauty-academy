import React, { useEffect, useState } from 'react'
import {
  Award,
  Building2,
  CheckCircle2,
  Mail,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
  User,
  Users,
} from 'lucide-react'
import { toast } from 'sonner'
import { ACADEMY_COURSES, BRAND_CONTACT, SERVICE_PILLARS } from '../../data/academyData'
import { cn, formatSAR } from '../../lib/utils'
import type { BookingPrefill, InquiryType, Locale } from '../../types'
import { AcademyModalShell } from '../ui/AcademyModalShell'

interface RegistrationModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  locale: Locale
  prefill?: BookingPrefill
}

const INQUIRY_TYPES: Array<{
  id: InquiryType
  label: { ar: string; en: string }
  icon: typeof Award
}> = [
  { id: 'course', label: { ar: 'تسجيل في دورة', en: 'Course Enrollment' }, icon: Award },
  { id: 'partnership', label: { ar: 'رعاية وشراكة تجارية', en: 'Brand Sponsorship' }, icon: Building2 },
  { id: 'corporate', label: { ar: 'تدريب صالونات وجهات', en: 'Salon Team Training' }, icon: Users },
  { id: 'affiliate', label: { ar: 'تسويق بالعمولة', en: 'Affiliate Program' }, icon: Sparkles },
]

export function RegistrationModal({
  open,
  onOpenChange,
  locale,
  prefill,
}: RegistrationModalProps) {
  const [inquiryType, setInquiryType] = useState<InquiryType>('course')
  const [selectedProgram, setSelectedProgram] = useState<string>('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [organization, setOrganization] = useState('')
  const [city, setCity] = useState('')
  const [notes, setNotes] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (open) {
      setSubmitted(false)
      setInquiryType(prefill?.type || 'course')
      setSelectedProgram(
        prefill?.service ||
          ACADEMY_COURSES[0].title[locale]
      )
    }
  }, [open, prefill, locale])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !phone.trim()) {
      toast.error(
        locale === 'ar'
          ? 'يرجى إدخال الاسم الكامل ورقم الجوال / الواتساب للمتابعة'
          : 'Please enter your full name and mobile / WhatsApp number'
      )
      return
    }
    setSubmitted(true)
    toast.success(
      locale === 'ar'
        ? 'تم استلام طلبك بنجاح! سيتواصل معك فريق توب بيوتي قريباً'
        : 'Request received! The Top Beauty team will contact you shortly'
    )
  }

  const whatsappDirectHref = (() => {
    const msg =
      locale === 'ar'
        ? `مرحباً أكاديمية توب بيوتي،\nالاسم: ${name || '—'}\nنوع الطلب: ${
            INQUIRY_TYPES.find((t) => t.id === inquiryType)?.label.ar || ''
          }\nالبرنامج/التفاصيل: ${selectedProgram}\nأرغب في استكمال التفاصيل معكم.`
        : `Hello Top Beauty Academy,\nName: ${name || '—'}\nInquiry: ${
            INQUIRY_TYPES.find((t) => t.id === inquiryType)?.label.en || ''
          }\nProgram/Details: ${selectedProgram}`
    return `${BRAND_CONTACT.whatsappUrl}?text=${encodeURIComponent(msg)}`
  })()

  return (
    <AcademyModalShell
      open={open}
      onOpenChange={onOpenChange}
      locale={locale}
      badge={
        locale === 'ar'
          ? 'توب بيوتي · أكاديمية معتمدة (TVTC)'
          : 'Top Beauty · TVTC Accredited Academy'
      }
      title={
        submitted
          ? locale === 'ar'
            ? 'تم تأكيد استلام طلبك بنجاح'
            : 'Your Request Has Been Received'
          : inquiryType === 'partnership'
            ? locale === 'ar'
              ? 'طلب شراكة ورعاية تجارية'
              : 'Partnership & Sponsorship Request'
            : inquiryType === 'affiliate'
              ? locale === 'ar'
                ? 'الانضمام لبرنامج التسويق بالعمولة'
                : 'Join the Affiliate Program'
              : locale === 'ar'
                ? 'التسجيل والاستفسار الأكاديمي'
                : 'Course Registration & Academic Inquiry'
      }
      description={
        submitted
          ? undefined
          : locale === 'ar'
            ? 'أدخل بياناتك وسيتواصل معك فريق القبول والشراكات في توب بيوتي عبر الجوال أو الواتساب.'
            : 'Fill in your details and our admissions & partnerships desk will reach out via phone or WhatsApp.'
      }
    >
      {!submitted ? (
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Inquiry Type Selector */}
          <div>
            <label className="mb-2 block text-xs font-bold text-[#4A3954]">
              {locale === 'ar' ? 'نوع الطلب' : 'Inquiry Type'}
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {INQUIRY_TYPES.map((item) => {
                const Icon = item.icon
                const active = inquiryType === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setInquiryType(item.id)}
                    className={cn(
                      'flex flex-col items-center justify-center gap-1.5 rounded-2xl border p-3 text-center text-xs font-semibold transition-all cursor-pointer',
                      active
                        ? 'border-[#7A0C6F] bg-gradient-to-br from-[#190724] to-[#7A0C6F] text-white shadow-md'
                        : 'border-[#E6DAE9] bg-[#FAF8FC] text-[#4E3D58] hover:border-[#E216CF]/60 hover:bg-white'
                    )}
                  >
                    <Icon className={cn('h-4 w-4', active ? 'text-[#E3A3EF]' : 'text-[#7A0C6F]')} />
                    <span>{item.label[locale]}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Prefilled / Selected Program or Track */}
          {inquiryType === 'course' && (
            <div>
              <label className="mb-2 block text-xs font-bold text-[#4A3954]">
                {locale === 'ar' ? 'الدورة أو المسار التدريبي المطلوب' : 'Desired Course or Training Track'}
              </label>
              <select
                value={selectedProgram}
                onChange={(e) => setSelectedProgram(e.target.value)}
                className="w-full rounded-xl border border-[#DFD1E6] bg-[#FAF8FC] px-4 py-3 text-sm font-medium text-[#120618] outline-none focus:border-[#7A0C6F] focus:bg-white"
              >
                {prefill?.service &&
                  !ACADEMY_COURSES.some((c) => c.title[locale] === prefill.service) && (
                    <option value={prefill.service}>{prefill.service}</option>
                  )}
                <optgroup label={locale === 'ar' ? 'الدورات والماستركلاس المعتمدة' : 'Accredited Courses & Masterclasses'}>
                  {ACADEMY_COURSES.map((c) => (
                    <option key={c.id} value={c.title[locale]}>
                      {c.title[locale]} ({formatSAR(c.price, locale)})
                    </option>
                  ))}
                </optgroup>
                <optgroup label={locale === 'ar' ? 'المسارات العامة' : 'General Tracks'}>
                  {SERVICE_PILLARS.map((p) => (
                    <option key={p.id} value={p.title[locale]}>
                      {p.number} — {p.title[locale]}
                    </option>
                  ))}
                </optgroup>
              </select>

              {prefill?.price ? (
                <div className="mt-2.5 flex items-center justify-between rounded-xl border border-[#E3A3EF]/50 bg-[#FAF2FD] px-4 py-2.5 text-xs">
                  <span className="font-medium text-[#5A4664]">
                    {locale === 'ar' ? 'رسوم البرنامج التدريبي:' : 'Program Tuition:'}
                  </span>
                  <span className="font-mono-num font-bold text-[#7A0C6F]">
                    {formatSAR(prefill.price, locale)}
                  </span>
                </div>
              ) : null}
            </div>
          )}

          {(inquiryType === 'partnership' || inquiryType === 'corporate') && (
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#4A3954]">
                {locale === 'ar' ? 'اسم العلامة التجارية / الصالون / الجهة' : 'Brand / Salon / Organization Name'}
              </label>
              <input
                type="text"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder={
                  locale === 'ar'
                    ? 'مثال: دار التجميل / علامة مستحضرات العناية'
                    : 'e.g. Beauty Brand or Salon Group'
                }
                className="w-full rounded-xl border border-[#DFD1E6] bg-[#FAF8FC] px-4 py-3 text-sm text-[#120618] placeholder:text-[#9888A1] outline-none focus:border-[#7A0C6F] focus:bg-white"
              />
            </div>
          )}

          {/* Contact Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#4A3954]">
                {locale === 'ar' ? 'الاسم الكامل *' : 'Full Name *'}
              </label>
              <div className="relative">
                <User
                  className={cn(
                    'pointer-events-none absolute top-3.5 h-4 w-4 text-[#8D7A97]',
                    locale === 'ar' ? 'right-3.5' : 'left-3.5'
                  )}
                />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={locale === 'ar' ? 'أدخل اسمك الكامل' : 'Your full name'}
                  className={cn(
                    'w-full rounded-xl border border-[#DFD1E6] bg-[#FAF8FC] py-3 text-sm text-[#120618] placeholder:text-[#9888A1] outline-none focus:border-[#7A0C6F] focus:bg-white',
                    locale === 'ar' ? 'pr-10 pl-3.5' : 'pl-10 pr-3.5'
                  )}
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#4A3954]">
                {locale === 'ar' ? 'رقم الجوال / واتساب *' : 'Mobile / WhatsApp *'}
              </label>
              <div className="relative">
                <Phone
                  className={cn(
                    'pointer-events-none absolute top-3.5 h-4 w-4 text-[#8D7A97]',
                    locale === 'ar' ? 'right-3.5' : 'left-3.5'
                  )}
                />
                <input
                  type="tel"
                  required
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+966 5X XXX XXXX"
                  className={cn(
                    'w-full rounded-xl border border-[#DFD1E6] bg-[#FAF8FC] py-3 text-sm font-mono-num text-[#120618] placeholder:text-[#9888A1] outline-none focus:border-[#7A0C6F] focus:bg-white',
                    locale === 'ar' ? 'pr-10 pl-3.5 text-right' : 'pl-10 pr-3.5'
                  )}
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#4A3954]">
                {locale === 'ar' ? 'البريد الإلكتروني (اختياري)' : 'Email Address (Optional)'}
              </label>
              <div className="relative">
                <Mail
                  className={cn(
                    'pointer-events-none absolute top-3.5 h-4 w-4 text-[#8D7A97]',
                    locale === 'ar' ? 'right-3.5' : 'left-3.5'
                  )}
                />
                <input
                  type="email"
                  dir="ltr"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className={cn(
                    'w-full rounded-xl border border-[#DFD1E6] bg-[#FAF8FC] py-3 text-sm text-[#120618] placeholder:text-[#9888A1] outline-none focus:border-[#7A0C6F] focus:bg-white',
                    locale === 'ar' ? 'pr-10 pl-3.5 text-right' : 'pl-10 pr-3.5'
                  )}
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#4A3954]">
                {locale === 'ar' ? 'المدينة' : 'City'}
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder={locale === 'ar' ? 'الرياض / جدة / دبي ...' : 'Riyadh / Jeddah / Dubai...'}
                className="w-full rounded-xl border border-[#DFD1E6] bg-[#FAF8FC] px-4 py-3 text-sm text-[#120618] placeholder:text-[#9888A1] outline-none focus:border-[#7A0C6F] focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#4A3954]">
              {locale === 'ar' ? 'ملاحظات أو استفسارات إضافية' : 'Additional Notes or Questions'}
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={
                locale === 'ar'
                  ? 'اكتب أي استفسار حول المواعيد، الشهادات المعتمدة، أو تفاصيل الرعاية...'
                  : 'Share any questions regarding schedule, certification, or sponsorship...'
              }
              className="w-full rounded-xl border border-[#DFD1E6] bg-[#FAF8FC] px-4 py-2.5 text-sm text-[#120618] placeholder:text-[#9888A1] outline-none focus:border-[#7A0C6F] focus:bg-white resize-none"
            />
          </div>

          {/* Footer Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-t border-[#EEE4F3] pt-4">
            <a
              href={whatsappDirectHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D8C5E2] bg-[#FAF7FC] px-4 py-3 text-xs font-bold text-[#4B1658] hover:border-[#7A0C6F] hover:bg-white transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-[#E216CF]" />
              <span>{locale === 'ar' ? 'تواصل فوري عبر واتساب' : 'Direct WhatsApp Chat'}</span>
            </a>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                className="rounded-xl border border-[#DFD1E6] px-4 py-3 text-xs font-bold text-[#5D4C68] hover:bg-[#FAF6FC] transition-colors cursor-pointer"
              >
                {locale === 'ar' ? 'إلغاء' : 'Cancel'}
              </button>
              <button
                type="submit"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#160520] via-[#7A0C6F] to-[#C812B7] px-6 py-3 text-sm font-bold text-white shadow-lg hover:brightness-110 transition-all cursor-pointer"
              >
                <Send className="h-4 w-4" />
                <span>{locale === 'ar' ? 'إرسال الطلب الآن' : 'Submit Request'}</span>
              </button>
            </div>
          </div>
        </form>
      ) : (
        <div className="py-6 text-center space-y-5">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#E3A3EF] bg-[#FAF2FD] text-[#7A0C6F]">
            <CheckCircle2 className="h-8 w-8 text-[#E216CF]" />
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-[#120618]">
              {locale === 'ar' ? `شكراً لثقتك، ${name}` : `Thank you, ${name}`}
            </h3>
            <p className="mx-auto max-w-md text-sm leading-relaxed text-[#5F4E69]">
              {locale === 'ar'
                ? `تم تسجيل طلبك بخصوص "${selectedProgram}" بنجاح. سيتواصل معك فريق توب بيوتي على الرقم ${phone} لاستكمال كافة التفاصيل.`
                : `Your request regarding "${selectedProgram}" has been registered. Our team will reach out to ${phone} shortly.`}
            </p>
          </div>

          <div className="mx-auto max-w-md rounded-2xl border border-[#ECE1F2] bg-[#FAF8FC] p-4 text-xs text-[#5A4865] space-y-1">
            <div className="font-bold text-[#120618]">
              {locale === 'ar' ? 'قنوات التواصل الرسمية المباشرة:' : 'Direct Official Channels:'}
            </div>
            <div dir="ltr" className="font-mono-num font-semibold text-[#7A0C6F]">
              {BRAND_CONTACT.phoneDisplay} · {BRAND_CONTACT.email}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href={whatsappDirectHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 text-xs font-bold text-white shadow-md hover:brightness-105 transition-all"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{locale === 'ar' ? 'إرسال نسخة عبر واتساب الآن' : 'Send via WhatsApp Now'}</span>
            </a>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="rounded-xl bg-[#120618] px-7 py-3 text-xs font-bold text-white hover:bg-[#7A0C6F] transition-colors cursor-pointer"
            >
              {locale === 'ar' ? 'إغلاق والعودة للموقع' : 'Close & Return'}
            </button>
          </div>
        </div>
      )}
    </AcademyModalShell>
  )
}
