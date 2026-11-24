import React, { useEffect, useState } from 'react'
import {
  CheckCircle2,
  Copy,
  FileDown,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react'
import { toast } from 'sonner'
import { PageHero } from '../components/ui/PageHero'
import {
  ABOUT_CONTENT,
  ACADEMY_COURSES,
  BRAND_CONTACT,
  SUBSCRIPTION_PACKAGES,
} from '../data/academyData'
import { logLeadToSheet } from '../lib/leadSubmit'
import { cn, formatSAR } from '../lib/utils'
import type { InquiryType, Locale } from '../types'
import { InstagramIcon, TikTokIcon } from '../components/ui/SocialIcons'

interface ContactPageProps {
  locale: Locale
}

export function ContactPage({ locale }: ContactPageProps) {
  const [inquiryType, setInquiryType] = useState<InquiryType>('course')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState(() => ACADEMY_COURSES[0]?.title[locale] || '')
  const [message, setMessage] = useState('')
  const [showingDraft, setShowingDraft] = useState(false)

  const inquiryLabels: Record<InquiryType, { ar: string; en: string }> = {
    course: { ar: 'المسارات والدورات', en: 'courses and learning paths' },
    corporate: { ar: 'الدورات الخاصة للصالونات', en: 'private salon courses' },
    affiliate: { ar: 'برنامج شريكات النجاح', en: 'the Success Partners program' },
    partnership: { ar: 'الرعاية والشراكة التجارية', en: 'brand sponsorship and partnerships' },
    general: { ar: 'استفسار عام', en: 'a general inquiry' },
  }
  const contactWhatsappMessage =
    locale === 'ar'
      ? `مرحباً أكاديمية توب بيوتي، لدي استفسار عن ${inquiryLabels[inquiryType].ar}.\nالاسم: ${name}\nرقم التواصل: ${phone}\n${email ? `البريد الإلكتروني: ${email}\n` : ''}الموضوع: ${subject}\nالتفاصيل: ${message || 'لا توجد تفاصيل إضافية'}`
      : `Hello Top Beauty Academy, I have a question about ${inquiryLabels[inquiryType].en}.\nName: ${name}\nPhone: ${phone}\n${email ? `Email: ${email}\n` : ''}Subject: ${subject}\nDetails: ${message || 'No additional details'}`
  const contactWhatsappUrl = `${BRAND_CONTACT.whatsappUrl}?text=${encodeURIComponent(contactWhatsappMessage)}`

  useEffect(() => {
    if (inquiryType === 'course') {
      setSubject(ACADEMY_COURSES[0]?.title[locale] || '')
    } else {
      setSubject('')
    }
  }, [inquiryType, locale])

  const copyText = (text: string, label: string) => {
    navigator.clipboard?.writeText(text)
    toast.success(
      locale === 'ar' ? `تم نسخ ${label}: ${text}` : `Copied ${label}: ${text}`
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !phone.trim()) {
      toast.error(
        locale === 'ar'
          ? 'يرجى إدخال الاسم ورقم الجوال / الواتساب'
          : 'Please enter your name and mobile / WhatsApp number'
      )
      return
    }
    logLeadToSheet({
      source: 'contact-page',
      inquiryType: inquiryLabels[inquiryType][locale],
      program: inquiryType === 'course' ? subject : undefined,
      name,
      phone,
      email: email || undefined,
      organization: inquiryType === 'course' ? undefined : subject || undefined,
      notes: message || undefined,
    })
    setShowingDraft(true)
  }

  const fieldClass =
    'w-full rounded-xl border border-[#E2D5EA] bg-[#FCF9FD] px-4 py-3 text-base sm:text-sm text-[#221229] outline-none focus:border-[#7B1E7A] focus:bg-white transition-colors'

  return (
    <div className="bg-white text-[#221229]">
      <PageHero
        locale={locale}
        sectionCode={locale === 'ar' ? 'احجزي استشارتك · تواصلي معنا' : 'BOOK A CONSULTATION & CONTACT'}
        splitHeadline={{
          before: { ar: 'نسعد بمرافقتكِ في ', en: 'Delighted to walk beside you on ' },
          accent: { ar: 'أول خطوة نحو الاحتراف', en: 'your very first step to mastery' },
          after: { ar: '', en: '.' },
        }}
        subtitle={ABOUT_CONTENT.closingStatement[locale]}
        breadcrumbLabel={locale === 'ar' ? 'تواصل معنا' : 'Contact'}
      />

      <section className="bg-[#FAF7FC] py-12 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 items-start">
            {/* Official Contact Cards on Light Pearl Surface */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-3xl border border-[#EAE0EF] bg-white p-6 sm:p-7 space-y-5 shadow-2xs">
                <div>
                  <div className="font-mono-num text-xs font-bold tracking-widest text-[#9A784C]">
                    {BRAND_CONTACT.tagline}
                  </div>
                  <h2 className="mt-1.5 text-xl sm:text-2xl font-bold text-[#221229]">
                    {locale === 'ar' ? 'قنوات التواصل الرسمية' : 'Official Contact Channels'}
                  </h2>
                </div>

                {/* Phone / WhatsApp */}
                <div className="rounded-2xl border border-[#EFE6F4] bg-[#FCF9FD] p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#7B1E7A]">
                      {locale === 'ar' ? 'الهاتف / واتساب' : 'Phone / WhatsApp'}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        copyText(
                          BRAND_CONTACT.phoneRaw,
                          locale === 'ar' ? 'رقم الهاتف' : 'Phone'
                        )
                      }
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#84738E] hover:text-[#7B1E7A] cursor-pointer"
                    >
                      <Copy className="h-3 w-3" />
                      <span>{locale === 'ar' ? 'نسخ' : 'Copy'}</span>
                    </button>
                  </div>
                  <div dir="ltr" className="font-mono-num text-lg font-bold text-[#221229]">
                    {BRAND_CONTACT.phoneDisplay}
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#756681]">
                    <span>{locale === 'ar' ? 'للاتصال من خارج المملكة' : 'Outside Saudi Arabia'}</span>
                    <span dir="ltr" className="font-mono-num font-semibold text-[#493856]">
                      {BRAND_CONTACT.phoneInternationalDisplay}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={`tel:${BRAND_CONTACT.phoneRaw}`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#DFCEE8] bg-white py-2.5 text-xs font-bold text-[#3B2546] hover:border-[#7B1E7A] transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#7B1E7A]" />
                      <span>{locale === 'ar' ? 'اتصال مباشر' : 'Call Now'}</span>
                    </a>
                    <a
                      href={BRAND_CONTACT.whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#7B1E7A] py-2.5 text-xs font-bold text-white hover:bg-[#631662] transition-all"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>{locale === 'ar' ? 'واتساب مباشر' : 'WhatsApp'}</span>
                    </a>
                  </div>
                </div>

                {/* Official social channels */}
                <div className="rounded-2xl border border-[#EFE6F4] bg-[#FCF9FD] p-4 space-y-3">
                  <h3 className="text-xs font-bold text-[#7B1E7A]">
                    {locale === 'ar' ? 'حساباتنا الرسمية' : 'Official Social Channels'}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <a
                      href={BRAND_CONTACT.socialLinks.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#DFCEE8] bg-white px-3 py-2.5 text-xs font-bold text-[#3B2546] hover:border-[#7B1E7A] hover:text-[#7B1E7A]"
                    >
                      <InstagramIcon className="h-4 w-4" />
                      <span>Instagram · @topbeauty.aca</span>
                    </a>
                    <a
                      href={BRAND_CONTACT.socialLinks.tiktok}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#DFCEE8] bg-white px-3 py-2.5 text-xs font-bold text-[#3B2546] hover:border-[#7B1E7A] hover:text-[#7B1E7A]"
                    >
                      <TikTokIcon className="h-4 w-4" />
                      <span>TikTok · @topbeauty.aca</span>
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="rounded-2xl border border-[#EFE6F4] bg-[#FCF9FD] p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#7B1E7A]">
                      {locale === 'ar' ? 'البريد الإلكتروني الرسمي' : 'Official Email'}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        copyText(
                          BRAND_CONTACT.email,
                          locale === 'ar' ? 'البريد الإلكتروني' : 'Email'
                        )
                      }
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#84738E] hover:text-[#7B1E7A] cursor-pointer"
                    >
                      <Copy className="h-3 w-3" />
                      <span>{locale === 'ar' ? 'نسخ' : 'Copy'}</span>
                    </button>
                  </div>
                  <a
                    href={`mailto:${BRAND_CONTACT.email}`}
                    dir="ltr"
                    className="inline-flex items-center gap-2 font-mono-num text-sm sm:text-base font-bold text-[#221229] hover:text-[#7B1E7A] transition-colors break-all"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#9A784C]" />
                    <span>{BRAND_CONTACT.email}</span>
                  </a>
                </div>

                {/* Headquarters */}
                <div className="rounded-2xl border border-[#EFE6F4] bg-[#FCF9FD] p-4 flex items-start gap-3">
                  <MapPin className="h-5 w-5 shrink-0 text-[#7B1E7A] mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-[#7B1E7A]">
                      {locale === 'ar' ? 'المقر الرئيسي' : 'Headquarters'}
                    </div>
                    <div className="mt-1 text-sm font-bold text-[#221229]">
                      {BRAND_CONTACT.headquarters[locale]}
                    </div>
                    <div className="mt-0.5 text-xs text-[#6B5A75]">
                      {locale === 'ar'
                        ? 'دورات معتمدة في قلب الرياض ومحطات دولية في دبي والخليج'
                        : 'Accredited Riyadh studio & international events across Dubai & GCC'}
                    </div>
                  </div>
                </div>

                <a
                  href={BRAND_CONTACT.companyProfilePdf}
                  download="top-beauty-company-profile.pdf"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#DFCEE8] bg-[#FCF9FD] py-3.5 text-xs font-bold text-[#3B2546] hover:border-[#7B1E7A] transition-colors"
                >
                  <FileDown className="h-4 w-4 text-[#8B2386]" />
                  <span>
                    {locale === 'ar'
                      ? 'تحميل الملف التعريفي الرسمي (PDF)'
                      : 'Download Company Profile (PDF)'}
                  </span>
                </a>
              </div>
            </div>

            {/* Interactive Contact & Consultation Form */}
            <div className="lg:col-span-7 rounded-3xl border border-[#EAE0EF] bg-white p-6 sm:p-10 shadow-2xs">
              {!showingDraft ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#221229]">
                      {locale === 'ar' ? 'احجزي استشارتك أو أرسلي استفسارك' : 'Send Us a Message'}
                    </h2>
                    <p className="mt-1 text-xs sm:text-sm text-[#63516E]">
                      {locale === 'ar'
                        ? 'أكملي البيانات وسيُجهّز الموقع رسالة واتساب لتراجعيها وترسليها بنفسك.'
                        : 'Complete the details to prepare a WhatsApp message. You will review and send it yourself.'}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
                    {(
                      [
                        { id: 'course', ar: 'المسارات والدورات', en: 'Courses & Paths' },
                        { id: 'corporate', ar: 'دورات خاصة للصالونات', en: 'Private Salon Courses' },
                        { id: 'affiliate', ar: 'شريكات النجاح', en: 'Success Partners' },
                        { id: 'partnership', ar: 'رعاية تجارية', en: 'Brand Sponsorship' },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setInquiryType(tab.id)}
                        className={cn(
                          'rounded-xl px-3 sm:px-4 py-2.5 text-xs font-bold transition-all cursor-pointer',
                          inquiryType === tab.id
                            ? 'bg-[#7B1E7A] text-white shadow-2xs'
                            : 'border border-[#E6DAE9] bg-[#FCF9FD] text-[#4E3D58] hover:border-[#7B1E7A]'
                        )}
                      >
                        {tab[locale]}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="mb-1.5 block text-xs font-bold text-[#4A3954]">
                        {locale === 'ar' ? 'الاسم الكامل *' : 'Full Name *'}
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={locale === 'ar' ? 'الاسم الكامل' : 'Your full name'}
                        className={fieldClass}
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-bold text-[#4A3954]">
                        {locale === 'ar' ? 'رقم الجوال / واتساب *' : 'Mobile / WhatsApp *'}
                      </label>
                      <input
                        type="tel"
                        required
                        dir="ltr"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+966 5X XXX XXXX"
                        className={cn(
                          fieldClass,
                          'font-mono-num',
                          locale === 'ar' ? 'text-right' : 'text-left'
                        )}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="mb-1.5 block text-xs font-bold text-[#4A3954]">
                        {locale === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}
                      </label>
                      <input
                        type="email"
                        dir="ltr"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className={cn(
                          fieldClass,
                          locale === 'ar' ? 'text-right' : 'text-left'
                        )}
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-bold text-[#4A3954]">
                        {inquiryType === 'course'
                          ? locale === 'ar'
                            ? 'الباقة أو المسار'
                            : 'Package or Path'
                          : locale === 'ar'
                            ? 'اسم الصالون / العلامة'
                            : 'Salon / Brand Name'}
                      </label>
                      {inquiryType === 'course' ? (
                        <select
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          className={fieldClass}
                        >
                          <optgroup label={locale === 'ar' ? 'المسارات التدريبية' : 'Training Paths'}>
                            {ACADEMY_COURSES.map((course) => (
                              <option key={course.id} value={course.title[locale]}>
                                {course.title[locale]}
                              </option>
                            ))}
                          </optgroup>
                          <optgroup label={locale === 'ar' ? 'باقات الاشتراك' : 'Subscription Packages'}>
                            {SUBSCRIPTION_PACKAGES.map((pkg) => (
                              <option key={pkg.id} value={pkg.name[locale]}>
                                {pkg.name[locale]} ({formatSAR(pkg.priceAfter, locale)})
                              </option>
                            ))}
                          </optgroup>
                          <option value={locale === 'ar' ? 'بطولة توب بيوتي ٢٠٢٦' : 'Top Beauty Championship 2026'}>
                            {locale === 'ar' ? 'بطولة توب بيوتي ٢٠٢٦' : 'Top Beauty Championship 2026'}
                          </option>
                          <option value={locale === 'ar' ? 'دبلومات برنامج ٢٠٢٧' : '2027 Diploma Tracks'}>
                            {locale === 'ar' ? 'دبلومات برنامج ٢٠٢٧' : '2027 Diploma Tracks'}
                          </option>
                        </select>
                      ) : (
                        <input
                          type="text"
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          placeholder={
                            locale === 'ar'
                              ? 'اسم الصالون أو العلامة التجارية'
                              : 'Salon or Brand Name'
                          }
                          className={fieldClass}
                        />
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#4A3954]">
                      {locale === 'ar' ? 'تفاصيل الرسالة' : 'Message Details'}
                    </label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        locale === 'ar'
                          ? 'اكتبي استفسارك حول المسارات أو المواعيد أو الشراكة...'
                          : 'Share your questions or partnership proposal...'
                      }
                      className={cn(fieldClass, 'resize-none')}
                    />
                  </div>

                  <p className="text-[11px] leading-relaxed text-[#796887]">
                    {locale === 'ar'
                      ? 'يُسجَّل طلبك لدى أكاديمية توب بيوتي لمتابعته، وتُجهَّز رسالة واتساب لتراجعيها وترسليها بنفسك.'
                      : 'Your request is logged with Top Beauty Academy so the team can follow up, and a WhatsApp draft is prepared for you to review and send yourself.'}
                  </p>
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#7B1E7A] px-8 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-[#631662] transition-all"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{locale === 'ar' ? 'مراجعة وتجهيز رسالة واتساب' : 'Prepare WhatsApp Message'}</span>
                  </button>
                </form>
              ) : (
                <div className="py-10 text-center space-y-4">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FAF2FC] text-[#7B1E7A]">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#221229]">
                    {locale === 'ar' ? `رسالتك جاهزة يا ${name}` : `Your inquiry is ready, ${name}`}
                  </h3>
                  <p className="mx-auto max-w-md text-sm leading-relaxed text-[#5A4A63]">
                    {locale === 'ar'
                      ? 'سجّلنا طلبك لدى فريق توب بيوتي، ورسالة واتساب جاهزة لن تُرسل إلا بعد مراجعتك. افتحي واتساب وراجعي التفاصيل ثم اضغطي إرسال.'
                      : 'Your request is logged with the Top Beauty team, and the WhatsApp draft is ready — it is sent only after you review it. Open WhatsApp, check the details, and press Send.'}
                  </p>
                  <a
                    href={contactWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#7B1E7A] px-7 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#631662] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{locale === 'ar' ? 'فتح واتساب وإرسال الاستفسار' : 'Open WhatsApp to Send'}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setShowingDraft(false)}
                    className="rounded-xl bg-[#7B1E7A] px-6 py-3 text-xs font-bold text-white hover:bg-[#631662] cursor-pointer"
                  >
                    {locale === 'ar' ? 'تعديل التفاصيل' : 'Edit Details'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
