import { useState } from 'react'
import {
  Calculator,
  CheckCircle2,
  LayoutDashboard,
  Share2,
  Sparkles,
  TrendingUp,
} from 'lucide-react'
import { PageHero } from '../components/ui/PageHero'
import { SUCCESS_PARTNERS_COPY } from '../data/academyData'
import { formatSAR } from '../lib/utils'
import type { BookingPrefill, Locale } from '../types'

interface AffiliatePageProps {
  locale: Locale
  onOpenBooking: (prefill?: BookingPrefill) => void
}

export function AffiliatePage({ locale, onOpenBooking }: AffiliatePageProps) {
  const [referralsPerMonth, setReferralsPerMonth] = useState(8)
  const [avgCourseValue, setAvgCourseValue] = useState(2499)
  const commissionRate = 0.2 // Up to 20% per Copywriter Section 6

  const estimatedMonthly = Math.round(referralsPerMonth * avgCourseValue * commissionRate)

  return (
    <div className="bg-white text-[#221229]">
      <PageHero
        locale={locale}
        sectionCode={SUCCESS_PARTNERS_COPY.eyebrow[locale]}
        splitHeadline={SUCCESS_PARTNERS_COPY.headline}
        subtitle={SUCCESS_PARTNERS_COPY.description[locale]}
        breadcrumbLabel={SUCCESS_PARTNERS_COPY.navLabel[locale]}
        actions={
          <button
            type="button"
            onClick={() =>
              onOpenBooking({
                type: 'affiliate',
                service:
                  locale === 'ar'
                    ? 'الانضمام لبرنامج شريكات النجاح — Top Beauty'
                    : 'Join Top Beauty Success Partners Program',
              })
            }
            className="inline-flex items-center gap-2 rounded-xl bg-[#7B1E7A] px-6 py-3.5 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-[#631662] cursor-pointer"
          >
            <Sparkles className="h-4 w-4 text-[#F6DDF8]" />
            <span>{SUCCESS_PARTNERS_COPY.ctaButton[locale]}</span>
          </button>
        }
      />

      <section className="bg-[#FAF7FC] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          {/* Copywriter Feature Strip */}
          <div className="mb-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SUCCESS_PARTNERS_COPY.features.map((feat, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 rounded-2xl border border-[#EAE0EF] bg-white p-5 shadow-2xs"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#7B1E7A] mt-0.5" />
                <span className="text-xs sm:text-sm font-bold text-[#221229] leading-relaxed">
                  {feat[locale]}
                </span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-start">
            {/* 3 Simple Steps */}
            <div className="lg:col-span-7 space-y-4">
              {[
                {
                  icon: Share2,
                  step: '01',
                  title: {
                    ar: 'استلمي رابطك ولوحة التحكم الخاصة فيك',
                    en: 'Receive Your Personal Link & Partner Dashboard',
                  },
                  desc: {
                    ar: 'بمجرد انضمامك لبرنامج شريكات النجاح، يتفعّل لك رابط خاص ولوحة تحكم واضحة تتابعين منها كل الحجوزات لحظة بلحظة.',
                    en: 'Once approved, get your personal tracking link and dedicated partner dashboard.',
                  },
                },
                {
                  icon: LayoutDashboard,
                  step: '02',
                  title: {
                    ar: 'شاركي الرابط مع كل طموحة تبحث عن بداية صادقة',
                    en: 'Share With Women Seeking an Empowering Start',
                  },
                  desc: {
                    ar: 'رشّحي باقات ودورات توب بيوتي المعتمدة لصديقاتك ومتابعاتك في عالم المكياج، البشرة، الشعر، والتجميل غير الجراحي.',
                    en: 'Recommend Top Beauty’s accredited courses and packages across your community.',
                  },
                },
                {
                  icon: TrendingUp,
                  step: '03',
                  title: {
                    ar: 'عمولة توصل لين ٢٠٪ مع تحويل بنكي شهري منتظم',
                    en: 'Up to 20% Commission & Monthly Bank Payouts',
                  },
                  desc: {
                    ar: 'لكِ عمولة تقديرية تصل إلى ٢٠٪ على كل دورة أو خدمة تنحجز عن طريق رابطك، مع تحويل بنكي شهري منتظم يبارك جهدك.',
                    en: 'Earn up to 20% commission on every confirmed booking through your link, paid via regular monthly bank transfer.',
                  },
                },
              ].map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.step}
                    className="flex items-start gap-4 rounded-3xl border border-[#EAE0EF] bg-white p-6 shadow-2xs"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FAF2FC] text-[#7B1E7A]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="font-mono-num text-[11px] font-bold text-[#9A784C]">
                        STEP {item.step}
                      </div>
                      <h2 className="text-base sm:text-lg font-bold text-[#221229]">
                        {item.title[locale]}
                      </h2>
                      <p className="mt-1 text-xs sm:text-sm text-[#5A4A63] leading-relaxed">
                        {item.desc[locale]}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Harmonious Light Commission Calculator */}
            <div className="lg:col-span-5 rounded-3xl border border-[#E4D4EC] bg-white p-6 sm:p-8 shadow-[0_16px_45px_rgba(123,30,122,0.07)] space-y-6">
              <div className="flex items-center gap-2 text-xs font-bold text-[#7B1E7A]">
                <Calculator className="h-4 w-4 text-[#8B2386]" />
                <span>
                  {locale === 'ar' ? 'حاسبة العوائد التقديرية لشريكات النجاح' : 'Partner Commission Estimator'}
                </span>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-[#5A4A63]">
                    {locale === 'ar' ? 'عدد الحجوزات عن طريق رابطك شهرياً' : 'Monthly Bookings via Your Link'}
                  </span>
                  <span className="font-mono-num font-bold text-[#7B1E7A] text-sm">
                    {referralsPerMonth} {locale === 'ar' ? 'حجوزات' : 'Bookings'}
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={30}
                  value={referralsPerMonth}
                  onChange={(e) => setReferralsPerMonth(Number(e.target.value))}
                  className="w-full accent-[#7B1E7A] cursor-pointer"
                />
              </div>

              <div>
                <div className="text-xs text-[#5A4A63] mb-2">
                  {locale === 'ar' ? 'متوسط قيمة الباقة المحجوزة' : 'Selected Package Value'}
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[1999, 2499, 3250].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setAvgCourseValue(val)}
                      className={
                        avgCourseValue === val
                          ? 'rounded-xl bg-[#7B1E7A] py-2.5 font-mono-num text-xs font-bold text-white cursor-pointer'
                          : 'rounded-xl border border-[#E6DAE9] bg-[#FCF9FD] py-2.5 font-mono-num text-xs font-semibold text-[#4B3B54] hover:border-[#7B1E7A] cursor-pointer'
                      }
                    >
                      {formatSAR(val, locale)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[#E5D4EC] bg-[#FCF8FD] p-5 text-center space-y-1">
                <div className="text-xs font-medium text-[#6B5A75]">
                  {locale === 'ar'
                    ? 'العائد الشهري التقديري (حتى ٢٠٪)'
                    : 'Estimated Monthly Payout (Up to 20%)'}
                </div>
                <div className="font-mono-num text-3xl sm:text-4xl font-bold text-[#7B1E7A]">
                  {formatSAR(estimatedMonthly, locale)}
                </div>
                <div className="text-[11px] font-semibold text-[#9A784C]">
                  {locale === 'ar'
                    ? 'تحويل بنكي شهري منتظم + لوحة تحكم فورية'
                    : 'Regular monthly bank transfer + real-time dashboard'}
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenBooking({
                    type: 'affiliate',
                    service:
                      locale === 'ar'
                        ? 'طلب انضمام لبرنامج شريكات النجاح — Top Beauty'
                        : 'Join Top Beauty Success Partners Program',
                  })
                }
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#7B1E7A] py-3.5 text-sm font-bold text-white hover:bg-[#631662] transition-colors shadow-sm cursor-pointer"
              >
                <Sparkles className="h-4 w-4 text-[#F6DDF8]" />
                <span>{SUCCESS_PARTNERS_COPY.ctaButton[locale]}</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
