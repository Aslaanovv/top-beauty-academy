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
import {
  ACADEMY_COURSES,
  BRAND_CONTACT,
  SUBSCRIPTION_PACKAGES,
} from '../../data/academyData'
import {
  buildWhatsAppLeadHref,
  logLeadToSheet,
  openWhatsAppLead,
} from '../../lib/leadSubmit'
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
  { id: 'course', label: { ar: 'باقات الدورات والبطولة', en: 'Courses & Packages' }, icon: Award },
  { id: 'corporate', label: { ar: 'دورات خاصة للصالونات', en: 'Private Salon Courses' }, icon: Users },
  { id: 'affiliate', label: { ar: 'شريكات النجاح (٢٠٪)', en: 'Success Partner (20%)' }, icon: Sparkles },
  { id: 'partnership', label: { ar: 'رعاية وشراكة تجارية', en: 'Brand Sponsorship' }, icon: Building2 },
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

  const defaultPackageLabel =
    locale === 'ar'
      ? `${SUBSCRIPTION_PACKAGES[0].name.ar} — ${formatSAR(SUBSCRIPTION_PACKAGES[0].priceAfter, 'ar')}`
      : `${SUBSCRIPTION_PACKAGES[0].name.en} — ${formatSAR(SUBSCRIPTION_PACKAGES[0].priceAfter, 'en')}`

  useEffect(() => {
    if (open) {
      setSubmitted(false)
      setInquiryType(prefill?.type || 'course')
      setSelectedProgram(prefill?.service || defaultPackageLabel)
    }
  }, [open, prefill, defaultPackageLabel])

  const buildLeadPayload = () => ({
    source: 'registration-modal' as const,
    inquiryType:
      INQUIRY_TYPES.find((t) => t.id === inquiryType)?.label[locale] || inquiryType,
    program: selectedProgram,
    name,
    phone,
    email: email || undefined,
    city: city || undefined,
    organization: organization || undefined,
    notes: notes || undefined,
  })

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
    const payload = buildLeadPayload()
    // Synchronous user-gesture window: open WhatsApp first, then log the lead.
    openWhatsAppLead(payload, locale, BRAND_CONTACT.whatsappUrl)
    logLeadToSheet(payload)
    setSubmitted(true)
    toast.success(
      locale === 'ar'
        ? 'تم استلام طلبك بنجاح! سيتواصل معك فريق توب بيوتي قريباً'
        : 'Request received! The Top Beauty team will contact you shortly'
    )
  }

  const whatsappDirectHref = buildWhatsAppLeadHref(
    buildLeadPayload(),
    locale,
    BRAND_CONTACT.whatsappUrl
  )

  const inputBaseClass =
    'w-full rounded-xl border border-[#E2D5EA] bg-[#FCF9FD] py-3 text-base sm:text-sm text-[#221229] placeholder:text-[#9888A1] outline-none focus:border-[#7B1E7A] focus:bg-white transition-colors'

  return (
    <AcademyModalShell
      open={open}
      onOpenChange={onOpenChange}
      locale={locale}
      badge={
        locale === 'ar'
          ? 'Top Beauty · استشارة وتسجيل معتمد'
          : 'Top Beauty · Consultation & Enrollment'
      }
      title={
        submitted
          ? locale === 'ar'
            ? 'تم تأكيد استلام طلبك بنجاح'
            : 'Your Request Has Been Received'
          : inquiryType === 'affiliate'
            ? locale === 'ar'
              ? 'الانضمام لبرنامج شريكات النجاح'
              : 'Become a Top Beauty Success Partner'
            : inquiryType === 'corporate'
              ? locale === 'ar'
                ? 'طلب دورة خاصة لدى مقر الصالون'
                : 'Private On-Site Salon Course Inquiry'
              : inquiryType === 'partnership'
                ? locale === 'ar'
                  ? 'طلب شراكة ورعاية تجارية'
                  : 'Brand Partnership & Sponsorship'
                : locale === 'ar'
                  ? 'ابدئي رحلتك واحجزي استشارتك'
                  : 'Start Your Journey & Book a Consultation'
      }
      description={
        submitted
          ? undefined
          : locale === 'ar'
            ? 'أدخلي بياناتك وسيتواصل معك فريق القبول في توب بيوتي لتنسيق الباقة والموعد المناسب لكِ.'
            : 'Share your details and our admissions mentors will guide you through packages and dates.'
      }
    >
      {!submitted ? (
        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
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
                      'flex flex-col items-center justify-center gap-1.5 rounded-2xl border p-2.5 sm:p-3 text-center text-[11px] sm:text-xs font-bold transition-all cursor-pointer',
                      active
                        ? 'border-[#7B1E7A] bg-[#7B1E7A] text-white shadow-sm'
                        : 'border-[#EAE0EF] bg-[#FCF9FD] text-[#4E3D58] hover:border-[#7B1E7A]/50 hover:bg-white'
                    )}
                  >
                    <Icon className={cn('h-4 w-4', active ? 'text-[#F5DDF7]' : 'text-[#7B1E7A]')} />
                    <span>{item.label[locale]}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {inquiryType === 'course' && (
            <div>
              <label className="mb-2 block text-xs font-bold text-[#4A3954]">
                {locale === 'ar' ? 'الباقة أو البرنامج المطلوب' : 'Selected Package or Track'}
              </label>
              <select
                value={selectedProgram}
                onChange={(e) => setSelectedProgram(e.target.value)}
                className={cn(inputBaseClass, 'px-4 font-medium')}
              >
                {prefill?.service && (
                  <option value={prefill.service}>{prefill.service}</option>
                )}
                <optgroup label={locale === 'ar' ? 'باقات الاشتراك المعتمدة (تشمل 5 نقاط توب نقاطي)' : 'Accredited Subscription Packages'}>
                  {SUBSCRIPTION_PACKAGES.map((pkg) => {
                    const label = `${pkg.name[locale]} — ${formatSAR(pkg.priceAfter, locale)}`
                    return (
                      <option key={pkg.id} value={label}>
                        {pkg.name[locale]} ({formatSAR(pkg.priceAfter, locale)}{' '}
                        {locale === 'ar' ? `بدلاً من ${pkg.priceBefore}` : `was ${pkg.priceBefore}`})
                      </option>
                    )
                  })}
                </optgroup>
                <optgroup label={locale === 'ar' ? 'بطولة توب بيوتي ٢٠٢٦' : 'Top Beauty Championship 2026'}>
                  <option
                    value={
                      locale === 'ar'
                        ? 'الاشتراك في بطولة توب بيوتي ٢٠٢٦ (للمشتركات المؤهلات خصم ٣٥٪)'
                        : 'Top Beauty Championship 2026 (Qualified Trainees 35% Off)'
                    }
                  >
                    {locale === 'ar'
                      ? 'بطولة توب بيوتي ٢٠٢٦ — للمؤهلات (خصم ٣٥٪ · 3,250 ر.س)'
                      : 'Championship 2026 — Qualified Trainees (35% Off · 3,250 SAR)'}
                  </option>
                  <option
                    value={
                      locale === 'ar'
                        ? 'الاشتراك في بطولة توب بيوتي ٢٠٢٦ — لغير المشتركات (7,500 ر.س)'
                        : 'Top Beauty Championship 2026 — External Entry (7,500 SAR)'
                    }
                  >
                    {locale === 'ar'
                      ? 'بطولة توب بيوتي ٢٠٢٦ — لغير المشتركات بالدورات (7,500 ر.س)'
                      : 'Championship 2026 — Non-Subscribers Entry (7,500 SAR)'}
                  </option>
                </optgroup>
                <optgroup label={locale === 'ar' ? 'الدورات التخصصية وبرنامج ٢٠٢٧' : 'Courses & 2027 Diplomas'}>
                  {ACADEMY_COURSES.map((c) => (
                    <option key={c.id} value={c.title[locale]}>
                      {c.title[locale]} ({formatSAR(c.price, locale)})
                    </option>
                  ))}
                  <option
                    value={
                      locale === 'ar'
                        ? 'استفسار عن دبلومات برنامج ٢٠٢٧ (٣ / ٦ / ١٢ شهراً)'
                        : '2027 Diploma Tracks Inquiry (3 / 6 / 12 Months)'
                    }
                  >
                    {locale === 'ar'
                      ? 'دبلومات برنامج ٢٠٢٧ (٣ شهور / ٦ شهور / ١٢ شهراً)'
                      : '2027 Accredited Diplomas (3 / 6 / 12 Months)'}
                  </option>
                </optgroup>
              </select>

              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E7DAEC] bg-[#FAF4FC] px-3.5 py-2.5 text-[11px] text-[#5B4566]">
                <span className="font-semibold">
                  {locale === 'ar'
                    ? '✦ يشمل ٤ شهادات دولية + شهادة TVTC + ٥٠٠ ر.س رصيد ترحيبي في «توب نقاطي»'
                    : '✦ Includes 4 International Certs + TVTC + 500 SAR Top Niqati welcome credit'}
                </span>
              </div>
            </div>
          )}

          {(inquiryType === 'partnership' || inquiryType === 'corporate') && (
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#4A3954]">
                {locale === 'ar' ? 'اسم الصالون / المشغل / العلامة التجارية' : 'Salon / Brand Name'}
              </label>
              <input
                type="text"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder={
                  locale === 'ar'
                    ? 'مثال: صالون أو مركز تجميل بالرياض'
                    : 'e.g. Salon Group or Beauty Brand'
                }
                className={cn(inputBaseClass, 'px-4')}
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
                  placeholder={locale === 'ar' ? 'اكتبي اسمك الكامل' : 'Your full name'}
                  className={cn(
                    inputBaseClass,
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
                    inputBaseClass,
                    'font-mono-num',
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
                    inputBaseClass,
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
                placeholder={locale === 'ar' ? 'الرياض / جدة / الدمام ...' : 'Riyadh / Jeddah / Dubai...'}
                className={cn(inputBaseClass, 'px-4')}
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
                  ? 'أي استفسار حول الباقات، مواعيد الدورات، أو الدورات الخاصة للصالونات...'
                  : 'Any questions regarding packages, schedules, or private salon training...'
              }
              className={cn(inputBaseClass, 'px-4 py-2.5 resize-none')}
            />
          </div>

          {/* Footer Actions */}
          <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-2.5 border-t border-[#EEE4F3] pt-4">
            <a
              href={whatsappDirectHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#DFCEE8] bg-[#FCF9FD] px-4 py-3 text-xs font-bold text-[#4B2054] hover:border-[#7B1E7A] hover:bg-white transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-[#7B1E7A]" />
              <span>{locale === 'ar' ? 'متابعة مباشرة عبر واتساب' : 'Continue via WhatsApp'}</span>
            </a>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                className="rounded-xl border border-[#E2D5EA] px-4 py-3 text-xs font-bold text-[#5D4C68] hover:bg-[#FAF6FC] transition-colors cursor-pointer"
              >
                {locale === 'ar' ? 'إلغاء' : 'Cancel'}
              </button>
              <button
                type="submit"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-xl bg-[#7B1E7A] px-6 py-3 text-sm font-bold text-white shadow-md hover:bg-[#631662] transition-all cursor-pointer"
              >
                <Send className="h-4 w-4" />
                <span>{locale === 'ar' ? 'تأكيد وإرسال الطلب' : 'Submit Request'}</span>
              </button>
            </div>
          </div>
        </form>
      ) : (
        <div className="py-6 text-center space-y-5">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#E4D3EC] bg-[#FAF4FC] text-[#7B1E7A]">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-[#221229]">
              {locale === 'ar' ? `نورتينا يا ${name}` : `Thank you, ${name}`}
            </h3>
            <p className="mx-auto max-w-md text-sm leading-relaxed text-[#5F4E69]">
              {locale === 'ar'
                ? `تم تسجيل طلبك بخصوص «${selectedProgram}» بنجاح. سيتواصل معك فريق توب بيوتي على الرقم ${phone} قريباً.`
                : `Your request regarding "${selectedProgram}" has been registered. Our team will reach out to ${phone} shortly.`}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href={whatsappDirectHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#7B1E7A] px-6 py-3 text-xs font-bold text-white shadow-sm hover:bg-[#631662] transition-all"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{locale === 'ar' ? 'إرسال نسخة عبر واتساب' : 'Send via WhatsApp'}</span>
            </a>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="rounded-xl border border-[#DFD1E7] bg-white px-7 py-3 text-xs font-bold text-[#221229] hover:bg-[#FAF6FC] transition-colors cursor-pointer"
            >
              {locale === 'ar' ? 'إغلاق والعودة' : 'Close'}
            </button>
          </div>
        </div>
      )}
    </AcademyModalShell>
  )
}
