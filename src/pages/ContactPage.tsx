import React, { useState } from 'react'
import {
  CheckCircle2,
  Copy,
  FileDown,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react'
import { toast } from 'sonner'
import { PageHero } from '../components/ui/PageHero'
import { ABOUT_CONTENT, ACADEMY_COURSES, BRAND_CONTACT } from '../data/academyData'
import { cn } from '../lib/utils'
import type { InquiryType, Locale } from '../types'

interface ContactPageProps {
  locale: Locale
}

export function ContactPage({ locale }: ContactPageProps) {
  const [inquiryType, setInquiryType] = useState<InquiryType>('course')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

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
    setSent(true)
    toast.success(
      locale === 'ar'
        ? 'تم إرسال رسالتك بنجاح! سيتواصل معك فريق توب بيوتي قريباً'
        : 'Message sent! The Top Beauty team will reach out shortly'
    )
  }

  return (
    <div>
      <PageHero
        locale={locale}
        sectionCode={locale === 'ar' ? 'تفاصيل التنفيذ | 04' : 'CONTACT & PARTNERSHIPS | 04'}
        title={ABOUT_CONTENT.closingStatement[locale]}
        subtitle={
          locale === 'ar'
            ? 'تواصل معنا مباشرة للتسجيل في الدورات التدريبية المعتمدة، أو تنسيق الرعايات والشراكات التجارية، أو برامج تأهيل الصالونات.'
            : 'Reach out directly for TVTC-accredited course enrollment, commercial event sponsorships, or custom salon team training.'
        }
        breadcrumbLabel={locale === 'ar' ? 'تواصل معنا' : 'Contact'}
      />

      <section className="bg-[#FAF8FC] py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Official Contact Cards — Exact Info from Company Profile */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-3xl border border-[#3B114B] bg-[#12041C] p-7 text-white space-y-6 shadow-xl">
                <div>
                  <div className="font-mono-num text-xs font-bold tracking-widest text-[#C9A574]">
                    {BRAND_CONTACT.tagline}
                  </div>
                  <h2 className="mt-2 text-2xl font-bold">
                    {locale === 'ar' ? 'قنوات التواصل الرسمية' : 'Official Contact Channels'}
                  </h2>
                </div>

                {/* Phone / WhatsApp */}
                <div className="rounded-2xl border border-white/12 bg-white/[0.05] p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#E3A3EF]">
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
                      className="inline-flex items-center gap-1 text-[11px] text-[#C9A574] hover:text-white cursor-pointer"
                    >
                      <Copy className="h-3 w-3" />
                      <span>{locale === 'ar' ? 'نسخ' : 'Copy'}</span>
                    </button>
                  </div>
                  <div dir="ltr" className="font-mono-num text-lg font-bold text-white">
                    {BRAND_CONTACT.phoneDisplay}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={`tel:${BRAND_CONTACT.phoneRaw}`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white/10 py-2 text-xs font-bold text-white hover:bg-white/20 transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#E3A3EF]" />
                      <span>{locale === 'ar' ? 'اتصال مباشر' : 'Call Now'}</span>
                    </a>
                    <a
                      href={BRAND_CONTACT.whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#25D366] py-2 text-xs font-bold text-white hover:brightness-105 transition-all"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>{locale === 'ar' ? 'محادثة واتساب' : 'WhatsApp'}</span>
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="rounded-2xl border border-white/12 bg-white/[0.05] p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#E3A3EF]">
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
                      className="inline-flex items-center gap-1 text-[11px] text-[#C9A574] hover:text-white cursor-pointer"
                    >
                      <Copy className="h-3 w-3" />
                      <span>{locale === 'ar' ? 'نسخ' : 'Copy'}</span>
                    </button>
                  </div>
                  <a
                    href={`mailto:${BRAND_CONTACT.email}`}
                    dir="ltr"
                    className="inline-flex items-center gap-2 font-mono-num text-base font-bold text-white hover:text-[#E216CF] transition-colors"
                  >
                    <Mail className="h-4 w-4 text-[#C9A574]" />
                    <span>{BRAND_CONTACT.email}</span>
                  </a>
                </div>

                {/* Headquarters */}
                <div className="rounded-2xl border border-white/12 bg-white/[0.05] p-4 flex items-start gap-3">
                  <MapPin className="h-5 w-5 shrink-0 text-[#E216CF] mt-0.5" />
                  <div>
                    <div className="text-xs font-semibold text-[#E3A3EF]">
                      {locale === 'ar' ? 'المقر ونطاق الفعاليات' : 'HQ & Regional Presence'}
                    </div>
                    <div className="mt-1 text-sm font-bold text-white">
                      {BRAND_CONTACT.headquarters[locale]}
                    </div>
                    <div className="mt-0.5 text-xs text-[#C7B1D4]">
                      {locale === 'ar'
                        ? 'دورات وفعاليات نوعية في الرياض ودبي والخليج العربي'
                        : 'Courses & signature conferences across Riyadh, Dubai & GCC'}
                    </div>
                  </div>
                </div>

                {/* Company Profile Download */}
                <a
                  href={BRAND_CONTACT.companyProfilePdf}
                  download="top-beauty-company-profile.pdf"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#C9A574]/50 bg-[#C9A574]/15 py-3.5 text-xs font-bold text-[#F5DFBF] hover:bg-[#C9A574]/25 transition-colors"
                >
                  <FileDown className="h-4 w-4 text-[#C9A574]" />
                  <span>
                    {locale === 'ar'
                      ? 'تحميل الملف التعريفي الرسمي (PDF)'
                      : 'Download Company Profile (PDF)'}
                  </span>
                </a>
              </div>
            </div>

            {/* Interactive Contact & Partnership Form */}
            <div className="lg:col-span-7 rounded-3xl border border-[#E5D7EC] bg-white p-7 sm:p-10 shadow-sm">
              {!sent ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h2 className="text-2xl font-bold text-[#120618]">
                      {locale === 'ar' ? 'أرسل طلبك أو استفسارك' : 'Send Us a Message'}
                    </h2>
                    <p className="mt-1 text-xs sm:text-sm text-[#63516E]">
                      {locale === 'ar'
                        ? 'اختر نوع التواصل وأكمل البيانات ليتولى الفريق المختص خدمتك بأسرع وقت.'
                        : 'Select your inquiry type below and our team will respond promptly.'}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        { id: 'course', ar: 'التسجيل في دورة', en: 'Course Enrollment' },
                        { id: 'partnership', ar: 'رعاية وشراكة تجارية', en: 'Brand Sponsorship' },
                        { id: 'corporate', ar: 'تدريب صالونات', en: 'Salon Training' },
                        { id: 'general', ar: 'استفسار عام', en: 'General Inquiry' },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setInquiryType(tab.id)}
                        className={cn(
                          'rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer',
                          inquiryType === tab.id
                            ? 'bg-[#7A0C6F] text-white shadow-sm'
                            : 'border border-[#E2D4EA] bg-[#FAF8FC] text-[#4E3D58] hover:border-[#7A0C6F]'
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
                        placeholder={locale === 'ar' ? 'الاسم الثلاثي أو اسم الجهة' : 'Your full name'}
                        className="w-full rounded-xl border border-[#DFD1E6] bg-[#FAF8FC] px-4 py-3 text-sm text-[#120618] outline-none focus:border-[#7A0C6F] focus:bg-white"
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
                          'w-full rounded-xl border border-[#DFD1E6] bg-[#FAF8FC] px-4 py-3 text-sm font-mono-num text-[#120618] outline-none focus:border-[#7A0C6F] focus:bg-white',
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
                        placeholder="name@company.com"
                        className={cn(
                          'w-full rounded-xl border border-[#DFD1E6] bg-[#FAF8FC] px-4 py-3 text-sm text-[#120618] outline-none focus:border-[#7A0C6F] focus:bg-white',
                          locale === 'ar' ? 'text-right' : 'text-left'
                        )}
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-bold text-[#4A3954]">
                        {inquiryType === 'course'
                          ? locale === 'ar'
                            ? 'الدورة المهتم بها'
                            : 'Course of Interest'
                          : locale === 'ar'
                            ? 'اسم العلامة / الموضوع'
                            : 'Brand Name / Subject'}
                      </label>
                      {inquiryType === 'course' ? (
                        <select
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          className="w-full rounded-xl border border-[#DFD1E6] bg-[#FAF8FC] px-4 py-3 text-sm text-[#120618] outline-none focus:border-[#7A0C6F] focus:bg-white"
                        >
                          {ACADEMY_COURSES.map((c) => (
                            <option key={c.id} value={c.title[locale]}>
                              {c.title[locale]}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          type="text"
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          placeholder={
                            locale === 'ar'
                              ? 'اسم العلامة التجارية أو الصالون'
                              : 'Company or Salon Name'
                          }
                          className="w-full rounded-xl border border-[#DFD1E6] bg-[#FAF8FC] px-4 py-3 text-sm text-[#120618] outline-none focus:border-[#7A0C6F] focus:bg-white"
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
                          ? 'اكتب استفسارك أو تفاصيل الشراكة المقترحة...'
                          : 'Share your questions or partnership proposal...'
                      }
                      className="w-full rounded-xl border border-[#DFD1E6] bg-[#FAF8FC] px-4 py-3 text-sm text-[#120618] outline-none focus:border-[#7A0C6F] focus:bg-white resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#160520] via-[#7A0C6F] to-[#E216CF] px-8 py-3.5 text-sm font-bold text-white shadow-lg hover:brightness-110 transition-all cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    <span>{locale === 'ar' ? 'إرسال الرسالة الآن' : 'Send Message'}</span>
                  </button>
                </form>
              ) : (
                <div className="py-10 text-center space-y-4">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FAF0FD] text-[#E216CF]">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#120618]">
                    {locale === 'ar' ? `شكراً لتواصلك، ${name}` : `Thank you, ${name}`}
                  </h3>
                  <p className="mx-auto max-w-md text-sm text-[#5E4B69]">
                    {locale === 'ar'
                      ? `تم استلام رسالتك بنجاح وسيتواصل معك فريق توب بيوتي على الرقم ${phone}. شكراً لثقتكم!`
                      : `Your message has been received. Our team will reach out to ${phone} shortly.`}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false)
                      setMessage('')
                    }}
                    className="rounded-xl bg-[#120618] px-6 py-3 text-xs font-bold text-white hover:bg-[#7A0C6F] cursor-pointer"
                  >
                    {locale === 'ar' ? 'إرسال رسالة أخرى' : 'Send Another Message'}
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
