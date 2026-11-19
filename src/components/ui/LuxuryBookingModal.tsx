import React, { useEffect, useState } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { AnimatePresence, motion } from 'framer-motion'
import { Calendar, CheckCircle2, Clock, MapPin, Phone, ShieldCheck, Sparkles, User, X } from 'lucide-react'
import { toast } from 'sonner'
import { SAUDI_BRANCHES } from '../../data/conceptsData'
import { cn, formatSAR } from '../../lib/utils'
import type { BookingPrefill, ConceptId, Locale } from '../../types'

interface LuxuryBookingModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  concept: ConceptId
  locale: Locale
  prefill?: BookingPrefill
}

const TIME_SLOTS = ['11:00 AM', '01:30 PM', '04:00 PM', '06:30 PM', '08:30 PM']
const TIME_SLOTS_AR = ['١١:٠٠ ص', '٠١:٣٠ م', '٠٤:٠٠ م', '٠٦:٣٠ م', '٠٨:٣٠ م']

const THEME_MAP: Record<
  ConceptId,
  {
    overlay: string
    panel: string
    title: string
    muted: string
    accentBg: string
    accentText: string
    pillActive: string
    pillIdle: string
    input: string
    cta: string
  }
> = {
  noir: {
    overlay: 'bg-[#07030A]/80 backdrop-blur-md',
    panel: 'bg-[#120816] border border-[#E3A3EF]/25 text-[#FAF5FC]',
    title: 'font-noir-serif text-[#FAF5FC]',
    muted: 'text-[#B9A4C2]',
    accentBg: 'bg-[#7A0C6F]/25 border border-[#E3A3EF]/25',
    accentText: 'text-[#E3A3EF]',
    pillActive: 'bg-gradient-to-r from-[#7A0C6F] to-[#C214B2] text-white border-[#E3A3EF]/40 font-semibold',
    pillIdle: 'bg-white/[0.03] text-[#CEBCD6] border-white/10 hover:border-[#E3A3EF]/45',
    input: 'bg-white/[0.04] border-white/12 text-[#FAF5FC] placeholder:text-[#8A7594] focus:border-[#E216CF]',
    cta: 'bg-gradient-to-r from-[#7A0C6F] via-[#B813A9] to-[#E216CF] text-white hover:brightness-110',
  },
  botanica: {
    overlay: 'bg-[#1E0820]/55 backdrop-blur-md',
    panel: 'bg-[#FCF8FE] border border-[#7A0C6F]/15 text-[#1B0E20]',
    title: 'font-botanica-display text-[#1B0E20]',
    muted: 'text-[#6D5A74]',
    accentBg: 'bg-[#F5E9FA] border border-[#E3A3EF]/60',
    accentText: 'text-[#7A0C6F]',
    pillActive: 'bg-[#7A0C6F] text-white border-[#7A0C6F] font-medium',
    pillIdle: 'bg-white text-[#54405B] border-[#E4D3EC] hover:border-[#7A0C6F]/50',
    input: 'bg-white border-[#E4D3EC] text-[#1B0E20] placeholder:text-[#9C89A3] focus:border-[#7A0C6F]',
    cta: 'bg-[#7A0C6F] text-white hover:bg-[#5E0856]',
  },
  clinical: {
    overlay: 'bg-[#09060C]/65 backdrop-blur-md',
    panel: 'bg-white border border-[#E9DEEE] text-[#0E0912]',
    title: 'font-clinical-sans font-bold text-[#0E0912]',
    muted: 'text-[#665A6D]',
    accentBg: 'bg-[#FAF2FD] border border-[#E3A3EF]/55',
    accentText: 'text-[#7A0C6F]',
    pillActive: 'bg-[#0E0912] text-white border-[#0E0912] font-medium',
    pillIdle: 'bg-[#FAF8FC] text-[#524659] border-[#E5DCEA] hover:border-[#E216CF]/60',
    input: 'bg-[#FAF8FC] border-[#E5DCEA] text-[#0E0912] placeholder:text-[#988BA0] focus:border-[#7A0C6F] focus:bg-white',
    cta: 'bg-[#0E0912] text-white hover:bg-[#7A0C6F]',
  },
}

export function LuxuryBookingModal({
  open,
  onOpenChange,
  concept,
  locale,
  prefill,
}: LuxuryBookingModalProps) {
  const theme = THEME_MAP[concept]
  const [branch, setBranch] = useState(SAUDI_BRANCHES[0].id)
  const [selectedDay, setSelectedDay] = useState(0)
  const [selectedSlot, setSelectedSlot] = useState(2)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (open) {
      setSubmitted(false)
    }
  }, [open])

  const days =
    locale === 'ar'
      ? [
          { label: 'اليوم', date: '١٧ نوفمبر' },
          { label: 'غداً', date: '١٨ نوفمبر' },
          { label: 'الخميس', date: '١٩ نوفمبر' },
          { label: 'الجمعة', date: '٢٠ نوفمبر' },
        ]
      : [
          { label: 'Today', date: 'Nov 17' },
          { label: 'Tomorrow', date: 'Nov 18' },
          { label: 'Thu', date: 'Nov 19' },
          { label: 'Fri', date: 'Nov 20' },
        ]

  const slots = locale === 'ar' ? TIME_SLOTS_AR : TIME_SLOTS
  const activeService =
    prefill?.service ||
    (locale === 'ar' ? 'استشارة شاملة وجلسة توقيع Top Beauty' : 'Top Beauty Signature Consultation & Ritual')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !phone.trim()) {
      toast.error(
        locale === 'ar'
          ? 'يرجى إدخال الاسم ورقم الجوال لتأكيد الموعد'
          : 'Please enter your name and mobile number to confirm'
      )
      return
    }
    setSubmitted(true)
    toast.success(
      locale === 'ar'
        ? 'تم تسجيل طلب الحجز بنجاح — سيتواصل معك كونسيرج Top Beauty عبر واتساب خلال دقائق'
        : 'Reservation received — Top Beauty concierge will confirm via WhatsApp within minutes'
    )
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className={cn('fixed inset-0 z-[100]', theme.overlay)}
              />
            </Dialog.Overlay>
            <Dialog.Content asChild>
              <div className="fixed inset-0 z-[101] flex items-center justify-center p-4 overflow-y-auto">
                <motion.div
                  dir={locale === 'ar' ? 'rtl' : 'ltr'}
                  initial={{ opacity: 0, y: 24, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 16, scale: 0.97 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className={cn(
                    'relative w-full max-w-xl rounded-3xl p-6 sm:p-8 shadow-2xl',
                    theme.panel
                  )}
                >
                  <Dialog.Close asChild>
                    <button
                      aria-label="Close"
                      className={cn(
                        'absolute top-5 flex h-9 w-9 items-center justify-center rounded-full border transition-colors cursor-pointer',
                        locale === 'ar' ? 'left-5' : 'right-5',
                        theme.pillIdle
                      )}
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </Dialog.Close>

                  {!submitted ? (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div>
                        <div className={cn('inline-flex items-center gap-1.5 text-xs font-medium mb-2', theme.accentText)}>
                          <Sparkles className="h-3.5 w-3.5" />
                          <span>
                            {locale === 'ar' ? 'كونسيرج الحجز الفوري · Top Beauty' : 'Instant VIP Concierge · Top Beauty'}
                          </span>
                        </div>
                        <Dialog.Title className={cn('text-2xl sm:text-3xl', theme.title)}>
                          {locale === 'ar' ? 'احجز موعدك الخاص' : 'Reserve Your Private Session'}
                        </Dialog.Title>
                        <Dialog.Description className={cn('mt-1 text-sm', theme.muted)}>
                          {locale === 'ar'
                            ? 'تأكيد فوري عبر الواتساب مع إمكانية التقسيط على ٤ دفعات عبر تمارا وتابي.'
                            : 'Instant WhatsApp confirmation with 0% 4-month installments via Tamara & Tabby.'}
                        </Dialog.Description>
                      </div>

                      {/* Selected Service Banner */}
                      <div className={cn('flex items-center justify-between gap-3 rounded-2xl p-4', theme.accentBg)}>
                        <div>
                          <div className={cn('text-[11px] uppercase tracking-wider opacity-80', theme.accentText)}>
                            {locale === 'ar' ? 'الخدمة المختارة' : 'Selected Experience'}
                          </div>
                          <div className="mt-0.5 text-sm sm:text-base font-semibold">{activeService}</div>
                          {prefill?.specialist && (
                            <div className={cn('text-xs mt-0.5', theme.muted)}>{prefill.specialist}</div>
                          )}
                        </div>
                        {prefill?.price && (
                          <div className="text-end shrink-0">
                            <div className={cn('text-base font-bold font-mono-num', theme.accentText)}>
                              {formatSAR(prefill.price, locale)}
                            </div>
                            <div className={cn('text-[11px]', theme.muted)}>
                              {locale === 'ar'
                                ? `٤ × ${Math.round(prefill.price / 4)} ر.س تمارا`
                                : `4 × SAR ${Math.round(prefill.price / 4)} Tamara`}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Branch Selection */}
                      <div>
                        <label className={cn('mb-2 flex items-center gap-1.5 text-xs font-medium', theme.muted)}>
                          <MapPin className="h-3.5 w-3.5" />
                          {locale === 'ar' ? 'اختر الفرع' : 'Select Branch'}
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                          {SAUDI_BRANCHES.map((b) => (
                            <button
                              key={b.id}
                              type="button"
                              onClick={() => setBranch(b.id)}
                              className={cn(
                                'rounded-xl border px-3 py-2.5 text-start text-xs transition-all cursor-pointer',
                                branch === b.id ? theme.pillActive : theme.pillIdle
                              )}
                            >
                              <div className="font-semibold truncate">{b.name[locale]}</div>
                              <div className="mt-0.5 opacity-75 text-[10px]">{b.hours[locale]}</div>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Date & Time */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className={cn('mb-2 flex items-center gap-1.5 text-xs font-medium', theme.muted)}>
                            <Calendar className="h-3.5 w-3.5" />
                            {locale === 'ar' ? 'اليوم المفضل' : 'Preferred Day'}
                          </label>
                          <div className="grid grid-cols-2 gap-2">
                            {days.map((d, idx) => (
                              <button
                                key={d.date}
                                type="button"
                                onClick={() => setSelectedDay(idx)}
                                className={cn(
                                  'rounded-xl border px-3 py-2 text-center text-xs transition-all cursor-pointer',
                                  selectedDay === idx ? theme.pillActive : theme.pillIdle
                                )}
                              >
                                <div className="font-semibold">{d.label}</div>
                                <div className="text-[10px] opacity-80">{d.date}</div>
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className={cn('mb-2 flex items-center gap-1.5 text-xs font-medium', theme.muted)}>
                            <Clock className="h-3.5 w-3.5" />
                            {locale === 'ar' ? 'الوقت المتاح' : 'Available Time'}
                          </label>
                          <div className="flex flex-wrap gap-2">
                            {slots.map((slot, idx) => (
                              <button
                                key={slot}
                                type="button"
                                onClick={() => setSelectedSlot(idx)}
                                className={cn(
                                  'rounded-xl border px-3 py-2 text-xs transition-all cursor-pointer',
                                  selectedSlot === idx ? theme.pillActive : theme.pillIdle
                                )}
                              >
                                {slot}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Contact details */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="relative">
                          <User className={cn('pointer-events-none absolute top-3.5 h-4 w-4 opacity-50', locale === 'ar' ? 'right-3.5' : 'left-3.5')} />
                          <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder={locale === 'ar' ? 'الاسم الكامل' : 'Full Name'}
                            className={cn(
                              'w-full rounded-xl border py-3 text-sm outline-none transition-colors',
                              locale === 'ar' ? 'pr-10 pl-3.5' : 'pl-10 pr-3.5',
                              theme.input
                            )}
                          />
                        </div>
                        <div className="relative">
                          <Phone className={cn('pointer-events-none absolute top-3.5 h-4 w-4 opacity-50', locale === 'ar' ? 'right-3.5' : 'left-3.5')} />
                          <input
                            type="tel"
                            dir="ltr"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+966 5X XXX XXXX"
                            className={cn(
                              'w-full rounded-xl border py-3 text-sm outline-none transition-colors font-mono-num',
                              locale === 'ar' ? 'pr-10 pl-3.5 text-right' : 'pl-10 pr-3.5',
                              theme.input
                            )}
                          />
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                        <div className={cn('flex items-center gap-1.5 text-xs', theme.muted)}>
                          <ShieldCheck className="h-4 w-4 shrink-0" />
                          <span>
                            {locale === 'ar' ? 'لا يُخصم أي مبلغ الآن · إلغاء مجاني' : 'No upfront charge · Free reschedule'}
                          </span>
                        </div>
                        <button
                          type="submit"
                          className={cn(
                            'rounded-full px-7 py-3 text-sm font-semibold transition-all shadow-lg cursor-pointer',
                            theme.cta
                          )}
                        >
                          {locale === 'ar' ? 'تأكيد الموعد الآن' : 'Confirm Reservation'}
                        </button>
                      </div>
                    </form>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="py-6 text-center space-y-4"
                    >
                      <div className={cn('mx-auto flex h-16 w-16 items-center justify-center rounded-full', theme.accentBg)}>
                        <CheckCircle2 className={cn('h-8 w-8', theme.accentText)} />
                      </div>
                      <h3 className={cn('text-2xl', theme.title)}>
                        {locale === 'ar' ? `أهلاً بك، ${name}` : `We look forward to welcoming you, ${name}`}
                      </h3>
                      <p className={cn('mx-auto max-w-md text-sm leading-relaxed', theme.muted)}>
                        {locale === 'ar'
                          ? `تم حجز موعدك المبدئي لـ "${activeService}" يوم ${days[selectedDay].date} الساعة ${slots[selectedSlot]}. سيصلك تأكيد الموقع والـ Valet على رقم ${phone}.`
                          : `Your reservation for "${activeService}" is queued for ${days[selectedDay].date} at ${slots[selectedSlot]}. Valet & location pin are on the way to ${phone}.`}
                      </p>
                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() => onOpenChange(false)}
                          className={cn('rounded-full px-8 py-3 text-sm font-semibold cursor-pointer', theme.cta)}
                        >
                          {locale === 'ar' ? 'العودة للصفحة الرئيسية' : 'Back to Website'}
                        </button>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  )
}
