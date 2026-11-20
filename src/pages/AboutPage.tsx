import {
  Award,
  CheckCircle2,
  Compass,
  FileDown,
  Globe2,
  Layers,
  Sparkles,
  Target,
} from 'lucide-react'
import { BrandLogo } from '../components/ui/BrandLogo'
import { EditorialHeading } from '../components/ui/EditorialHeading'
import { PageHero } from '../components/ui/PageHero'
import {
  ABOUT_CONTENT,
  BRAND_CONTACT,
  HOME_COPY,
  PROGRAM_2027_ROADMAP,
  SERVICE_PILLARS,
} from '../data/academyData'
import { AppLink } from '../lib/router'
import type { BookingPrefill, Locale } from '../types'

interface AboutPageProps {
  locale: Locale
  onOpenBooking: (prefill?: BookingPrefill) => void
}

export function AboutPage({ locale, onOpenBooking }: AboutPageProps) {
  return (
    <div className="bg-white text-[#221229]">
      <PageHero
        locale={locale}
        sectionCode={ABOUT_CONTENT.sectionTag[locale]}
        splitHeadline={ABOUT_CONTENT.headline}
        subtitle={ABOUT_CONTENT.summary[locale]}
        breadcrumbLabel={locale === 'ar' ? 'من نحن' : 'About Us'}
        actions={
          <>
            <button
              type="button"
              onClick={() =>
                onOpenBooking({
                  type: 'course',
                  service:
                    locale === 'ar'
                      ? 'استشارة أكاديمية للتسجيل في توب بيوتي'
                      : 'Academic Consultation — Top Beauty',
                })
              }
              className="inline-flex items-center gap-2 rounded-xl bg-[#7B1E7A] px-6 py-3 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-[#631662] transition-all cursor-pointer"
            >
              <Sparkles className="h-4 w-4 text-[#F6DDF8]" />
              <span>{HOME_COPY.primaryBtn[locale]}</span>
            </button>
            <a
              href={BRAND_CONTACT.companyProfilePdf}
              download="top-beauty-company-profile.pdf"
              className="inline-flex items-center gap-2 rounded-xl border border-[#DFCEE8] bg-white px-5 py-3 text-xs sm:text-sm font-bold text-[#3B2546] hover:border-[#7B1E7A] transition-colors"
            >
              <FileDown className="h-4 w-4 text-[#8B2386]" />
              <span>{locale === 'ar' ? 'تحميل الملف التعريفي PDF' : 'Company Profile PDF'}</span>
            </a>
          </>
        }
      />

      {/* STORY & 3 COPYWRITER PILLARS */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#EFE8F3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E6DAE9] bg-[#FCF9FD] px-3.5 py-1 text-xs font-bold text-[#7B1E7A]">
                <Award className="h-3.5 w-3.5 text-[#9A784C]" />
                <span>
                  {locale === 'ar'
                    ? `أكاديمية معتمدة بالرياض · ${BRAND_CONTACT.certifiedGraduatesCount}+ متدربة معتمدة`
                    : `TVTC Accredited in Riyadh · ${BRAND_CONTACT.certifiedGraduatesCount}+ Certified Graduates`}
                </span>
              </div>

              <EditorialHeading
                locale={locale}
                as="h2"
                before={locale === 'ar' ? 'بيت لكل امرأة تؤمن أن الجمال ' : 'A home for every woman who knows beauty is '}
                accent={locale === 'ar' ? 'رسالة وشغف' : 'a calling and a craft'}
                className="text-2xl sm:text-4xl"
              />

              <p className="text-sm sm:text-base leading-[1.85] text-[#5A4A63]">
                {ABOUT_CONTENT.summary[locale]}
              </p>

              <div className="space-y-3 pt-1">
                {ABOUT_CONTENT.points.map((point, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 rounded-2xl border border-[#ECE2F0] bg-[#FCF9FD] p-4 text-xs sm:text-sm font-semibold text-[#35213E]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#7B1E7A] mt-0.5" />
                    <span>{point[locale]}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#E6DAE9] bg-[#FCF9FD] p-5 sm:p-7 shadow-[0_16px_45px_rgba(34,18,41,0.06)]">
                <div className="overflow-hidden rounded-2xl border border-[#ECE2F0] mb-5">
                  <img
                    src="/images/academy-hero-stage.jpg"
                    alt="Top Beauty Stage"
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <BrandLogo variant="light" size="md" />
                  <div className="text-xs text-[#5E4E68] max-w-xs leading-relaxed">
                    {locale === 'ar'
                      ? 'قاعات ومسارح توب بيوتي — حيث تلتقي الخبرة الدولية بالمواهب الطموحة والعلامات الرائدة.'
                      : 'Top Beauty studios & stages—where international mastery meets rising talent.'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VISION & 3 STRATEGIC GOALS ON LIGHT PEARL CARDS */}
      <section className="bg-[#FAF7FC] py-16 sm:py-20 border-b border-[#EFE8F3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8B2386]">
                <Compass className="h-4 w-4" />
                <span>{ABOUT_CONTENT.visionTitle[locale]}</span>
              </div>
              <EditorialHeading
                locale={locale}
                as="h2"
                before={locale === 'ar' ? 'رؤية دولية تحوّل المهارة والإبداع ' : 'An international vision turning skill '}
                accent={locale === 'ar' ? 'إلى قيمة مستدامة' : 'into lasting value'}
                className="text-2xl sm:text-[34px]"
              />
              <p className="text-sm sm:text-base leading-relaxed text-[#5A4A63]">
                {ABOUT_CONTENT.visionText[locale]}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {ABOUT_CONTENT.goals.map((goal, idx) => (
                <div
                  key={goal.id}
                  className="rounded-3xl border border-[#E6DAE9] bg-white p-6 space-y-3 shadow-2xs"
                >
                  <div className="font-mono-num text-xs font-bold text-[#9A784C]">
                    0{idx + 1}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#8B2386]">
                    {goal.verb[locale]}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#5A4A63]">
                    {goal.desc[locale]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ECOSYSTEM & 2027 EXPANSION */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-3xl border border-[#EAE0EF] bg-[#FCF9FD] p-7 space-y-3">
              <Layers className="h-7 w-7 text-[#7B1E7A]" />
              <h3 className="text-lg font-bold text-[#221229]">
                {locale === 'ar' ? '٤ مسارات تدريبية متكاملة' : '4 Specialized Learning Paths'}
              </h3>
              <p className="text-sm text-[#5A4A63] leading-relaxed">
                {SERVICE_PILLARS.map((p) => p.title[locale]).join(locale === 'ar' ? '، ' : ', ')}.
              </p>
            </div>

            <div className="rounded-3xl border border-[#EAE0EF] bg-[#FCF9FD] p-7 space-y-3">
              <Globe2 className="h-7 w-7 text-[#8B2386]" />
              <h3 className="text-lg font-bold text-[#221229]">
                {locale === 'ar' ? '٤ شهادات دولية + شهادة TVTC' : '4 International Certs + TVTC'}
              </h3>
              <p className="text-sm text-[#5A4A63] leading-relaxed">
                {locale === 'ar'
                  ? 'تحصل كل مشتركة على ٥ شهادات موثقة تمنحها قوة وموثوقية عالية في سوق العمل السعودي والخليجي.'
                  : 'Every subscriber receives 4 international certificates alongside official TVTC accreditation.'}
              </p>
            </div>

            <div className="rounded-3xl border border-[#EAE0EF] bg-[#FCF9FD] p-7 space-y-3">
              <Target className="h-7 w-7 text-[#9A784C]" />
              <h3 className="text-lg font-bold text-[#221229]">
                {PROGRAM_2027_ROADMAP.title[locale]}
              </h3>
              <p className="text-sm text-[#5A4A63] leading-relaxed">
                {PROGRAM_2027_ROADMAP.accreditationNote[locale]}
              </p>
            </div>
          </div>

          <div className="mt-10 text-center">
            <AppLink
              to="/courses"
              className="inline-flex items-center gap-2 rounded-xl bg-[#7B1E7A] px-8 py-4 text-sm font-bold text-white hover:bg-[#631662] transition-colors shadow-sm"
            >
              <Sparkles className="h-4 w-4 text-[#F6DDF8]" />
              <span>{HOME_COPY.primaryBtn[locale]}</span>
            </AppLink>
          </div>
        </div>
      </section>
    </div>
  )
}
