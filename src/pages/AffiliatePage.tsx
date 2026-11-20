import { useState } from 'react'
import {
  Award,
  Calculator,
  CheckCircle2,
  Share2,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react'
import { PageHero } from '../components/ui/PageHero'
import { formatSAR } from '../lib/utils'
import type { BookingPrefill, Locale } from '../types'

interface AffiliatePageProps {
  locale: Locale
  onOpenBooking: (prefill?: BookingPrefill) => void
}

export function AffiliatePage({ locale, onOpenBooking }: AffiliatePageProps) {
  const [referralsPerMonth, setReferralsPerMonth] = useState(8)
  const [avgCourseValue, setAvgCourseValue] = useState(3200)
  const commissionRate = 0.15 // 15% ambassador commission

  const estimatedMonthly = Math.round(referralsPerMonth * avgCourseValue * commissionRate)

  return (
    <div>
      <PageHero
        locale={locale}
        sectionCode={locale === 'ar' ? 'برنامج السفراء والتسويق بالعمولة' : 'AFFILIATE & AMBASSADORS'}
        title={
          locale === 'ar'
            ? 'شارك شغفك بصناعة الجمال وحقق عوائد مجزية مع توب بيوتي'
            : 'Share Accredited Beauty Education & Earn Generous Rewards'
        }
        subtitle={
          locale === 'ar'
            ? 'برنامج مخصص لخبراء التجميل، مصففات الشعر، صناع المحتوى، وخريجات توب بيوتي لمشاركة دوراتنا المعتمدة والحصول على عمولة مباشرة عن كل تسجيل مؤكد.'
            : 'Designed for makeup artists, hairstylists, beauty creators, and alumni—earn direct commissions on every confirmed course enrollment through your referral code.'
        }
        breadcrumbLabel={locale === 'ar' ? 'تسويق بالعمولة' : 'Affiliate'}
        actions={
          <button
            type="button"
            onClick={() =>
              onOpenBooking({
                type: 'affiliate',
                service:
                  locale === 'ar'
                    ? 'طلب انضمام لبرنامج التسويق بالعمولة وسفراء توب بيوتي'
                    : 'Affiliate & Brand Ambassador Application',
              })
            }
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7A0C6F] to-[#E216CF] px-6 py-3 text-xs sm:text-sm font-bold text-white shadow-lg hover:brightness-110 cursor-pointer"
          >
            <Sparkles className="h-4 w-4" />
            <span>{locale === 'ar' ? 'سجّل كمسوّق بالعمولة الآن' : 'Apply as Affiliate Partner'}</span>
          </button>
        }
      />

      {/* HOW IT WORKS + LIVE COMMISSION CALCULATOR */}
      <section className="bg-[#FAF8FC] py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left / Start: 3 Steps + Who Can Join */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#120618]">
                  {locale === 'ar' ? 'كيف يعمل البرنامج في ٣ خطوات بسيطة؟' : 'How It Works in 3 Simple Steps'}
                </h2>
                <p className="mt-2 text-sm text-[#5E4B69]">
                  {locale === 'ar'
                    ? 'منظومة شفافة تمنحك كود إحالة خاصاً ومتابعة دقيقة لكافة التسجيلات المؤكدة.'
                    : 'Transparent tracking with your personal ambassador code and monthly bank payouts.'}
                </p>
              </div>

              <div className="space-y-4">
                {[
                  {
                    icon: Users,
                    step: '01',
                    title: { ar: 'سجّل واحصل على كودك ورابطك الخاص', en: 'Apply & Receive Your Unique Code' },
                    desc: {
                      ar: 'بعد مراجعة طلبك من فريق توب بيوتي، يتم تفعيل رابط إحالة وكود خصم خاص بمتابعيك وعميلاتك.',
                      en: 'Once approved, receive your unique tracking link and follower privilege code.',
                    },
                  },
                  {
                    icon: Share2,
                    step: '02',
                    title: { ar: 'شارك الدورات المعتمدة والماستركلاس', en: 'Share Accredited Courses & Events' },
                    desc: {
                      ar: 'رشّح دورات المكياج، تصفيف الشعر، العناية بالبشرة، والتجميل غير الجراحي لجمهورك المهتم بالتجميل.',
                      en: 'Promote our TVTC-accredited beauty diplomas and international masterclasses to your network.',
                    },
                  },
                  {
                    icon: TrendingUp,
                    step: '03',
                    title: { ar: 'احصل على عمولتك بشكل شهري منتظم', en: 'Receive Monthly Commission Payouts' },
                    desc: {
                      ar: 'تحصل على عمولة مجزية تصل إلى ١٥٪–٢٠٪ عن كل متدرب يُتم تسجيله عبر الكود أو الرابط الخاص بك.',
                      en: 'Earn 15%–20% commission on every confirmed enrollment via direct Saudi bank transfer.',
                    },
                  },
                ].map((item) => {
                  const Icon = item.icon
                  return (
                    <div
                      key={item.step}
                      className="flex items-start gap-4 rounded-3xl border border-[#E5D7EC] bg-white p-6 shadow-sm"
                    >
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FAF0FD] text-[#7A0C6F]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <div className="font-mono-num text-[11px] font-bold text-[#C9A574]">
                          STEP {item.step}
                        </div>
                        <h3 className="text-base sm:text-lg font-bold text-[#120618]">
                          {item.title[locale]}
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm text-[#5E4B69] leading-relaxed">
                          {item.desc[locale]}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="rounded-3xl border border-[#E5D7EC] bg-white p-6">
                <h3 className="text-sm font-bold text-[#120618] mb-3 flex items-center gap-2">
                  <Award className="h-4 w-4 text-[#E216CF]" />
                  <span>{locale === 'ar' ? 'لمن صُمم هذا البرنامج؟' : 'Ideal For:'}</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#4C3B56]">
                  {[
                    { ar: 'خبيرات المكياج ومصففات الشعر', en: 'Makeup artists & hairstylists' },
                    { ar: 'صانعات المحتوى في الجمال والعناية', en: 'Beauty & lifestyle content creators' },
                    { ar: 'خريجات ومتدربات أكاديمية توب بيوتي', en: 'Top Beauty Academy alumni' },
                    { ar: 'مديرات الصالونات ومجتمعات التجميل', en: 'Salon managers & beauty communities' },
                  ].map((who, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#7A0C6F]" />
                      <span>{who[locale]}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right / End: Interactive SAR Earnings Estimator */}
            <div className="lg:col-span-5 rounded-3xl border border-[#3B114B] bg-gradient-to-b from-[#13041D] to-[#2B083B] p-7 sm:p-8 text-white shadow-2xl space-y-6">
              <div className="flex items-center gap-2 text-xs font-bold text-[#C9A574]">
                <Calculator className="h-4 w-4" />
                <span>
                  {locale === 'ar' ? 'حاسبة العوائد التقديرية' : 'Interactive Commission Estimator'}
                </span>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-[#D8C5E2]">
                    {locale === 'ar' ? 'عدد المتدربين المحالين شهرياً' : 'Monthly Confirmed Referrals'}
                  </span>
                  <span className="font-mono-num font-bold text-white text-sm">
                    {referralsPerMonth} {locale === 'ar' ? 'متدربين' : 'Trainees'}
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={30}
                  value={referralsPerMonth}
                  onChange={(e) => setReferralsPerMonth(Number(e.target.value))}
                  className="w-full accent-[#E216CF] cursor-pointer"
                />
              </div>

              <div>
                <div className="text-xs text-[#D8C5E2] mb-2">
                  {locale === 'ar' ? 'متوسط قيمة الدورة التدريبية' : 'Average Course Tuition'}
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[2650, 3200, 3800].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setAvgCourseValue(val)}
                      className={
                        avgCourseValue === val
                          ? 'rounded-xl bg-[#E216CF] py-2 font-mono-num text-xs font-bold text-white cursor-pointer'
                          : 'rounded-xl border border-white/15 bg-white/[0.05] py-2 font-mono-num text-xs text-[#D8C5E2] hover:border-white/30 cursor-pointer'
                      }
                    >
                      {formatSAR(val, locale)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[#E216CF]/40 bg-white/[0.06] p-5 text-center space-y-1">
                <div className="text-xs text-[#E4C9F0]">
                  {locale === 'ar'
                    ? 'العائد الشهري التقديري (عمولة ١٥٪)'
                    : 'Estimated Monthly Reward (15% Tier)'}
                </div>
                <div className="font-mono-num text-3xl sm:text-4xl font-bold text-white">
                  {formatSAR(estimatedMonthly, locale)}
                </div>
                <div className="text-[11px] text-[#C9A574]">
                  {locale === 'ar'
                    ? 'ترتفع النسبة إلى ٢٠٪ لشركاء الأداء المتميز'
                    : 'Scales up to 20% for top-performing ambassadors'}
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenBooking({
                    type: 'affiliate',
                    service:
                      locale === 'ar'
                        ? 'الانضمام لبرنامج التسويق بالعمولة · توب بيوتي'
                        : 'Join Top Beauty Affiliate Program',
                  })
                }
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white py-3.5 text-sm font-bold text-[#120618] hover:bg-[#FAF0FD] transition-colors cursor-pointer"
              >
                <Sparkles className="h-4 w-4 text-[#7A0C6F]" />
                <span>{locale === 'ar' ? 'قدّم طلب الانضمام الآن' : 'Submit Affiliate Application'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
