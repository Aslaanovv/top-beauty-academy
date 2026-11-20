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
import { PageHero } from '../components/ui/PageHero'
import { ABOUT_CONTENT, BRAND_CONTACT, SERVICE_PILLARS } from '../data/academyData'
import { AppLink } from '../lib/router'
import type { BookingPrefill, Locale } from '../types'

interface AboutPageProps {
  locale: Locale
  onOpenBooking: (prefill?: BookingPrefill) => void
}

export function AboutPage({ locale, onOpenBooking }: AboutPageProps) {
  return (
    <div>
      <PageHero
        locale={locale}
        sectionCode={ABOUT_CONTENT.sectionTag[locale]}
        title={
          locale === 'ar'
            ? 'من نحن؟ — نصنع مساحة للتعلّم والتميّز'
            : 'Who Are We? — Creating a Space for Learning & Excellence'
        }
        subtitle={ABOUT_CONTENT.summary[locale]}
        breadcrumbLabel={locale === 'ar' ? 'من نحن' : 'About Us'}
        actions={
          <>
            <a
              href={BRAND_CONTACT.companyProfilePdf}
              download="top-beauty-company-profile.pdf"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7A0C6F] to-[#E216CF] px-6 py-3 text-xs sm:text-sm font-bold text-white shadow-lg hover:brightness-110 transition-all"
            >
              <FileDown className="h-4 w-4" />
              <span>{locale === 'ar' ? 'تحميل الملف التعريفي PDF' : 'Download Company Profile PDF'}</span>
            </a>
            <AppLink
              to="/courses"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/8 px-6 py-3 text-xs sm:text-sm font-bold text-white hover:bg-white/15 transition-colors"
            >
              <span>{locale === 'ar' ? 'تصفح مسارات التدريب' : 'Explore Training Tracks'}</span>
            </AppLink>
          </>
        }
      />

      {/* STORY & IDENTITY SECTION */}
      <section className="bg-white py-20 border-b border-[#EAE0F0]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A574]/40 bg-[#FAF5EC] px-3.5 py-1 text-xs font-bold text-[#8B6837]">
                <Award className="h-3.5 w-3.5 text-[#C9A574]" />
                <span>
                  {locale === 'ar' ? 'توب بيوتي · تحت مظلة توب إيفنت' : 'Top Beauty · By Top Events'}
                </span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-bold text-[#120618] leading-snug">
                {locale === 'ar'
                  ? 'منصة وأكاديمية سعودية بمعايير دولية في صناعة الجمال'
                  : 'A Saudi Beauty Platform & Academy Built to International Standards'}
              </h2>

              <p className="text-sm sm:text-base leading-relaxed text-[#584663]">
                {ABOUT_CONTENT.summary[locale]}
              </p>

              <p className="text-sm sm:text-base leading-relaxed text-[#584663]">
                {ABOUT_CONTENT.expertsStatement[locale]}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  {
                    ar: 'اعتماد رسمي من المؤسسة العامة للتدريب التقني والمهني',
                    en: 'Official TVTC vocational accreditation',
                  },
                  {
                    ar: 'استقطاب نخبة كبار خبراء التجميل حول العالم',
                    en: 'Hosting world-renowned guest beauty experts',
                  },
                  {
                    ar: 'تنظيم مؤتمرات وفعاليات نوعية في الرياض ودبي',
                    en: 'Signature beauty conferences across Riyadh & Dubai',
                  },
                  {
                    ar: 'بيئة تجمع التدريب التطبيقي بالشراكات التجارية',
                    en: 'Uniting hands-on education with brand sponsorship',
                  },
                ].map((point, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 rounded-2xl border border-[#EDE2F2] bg-[#FAF8FC] p-3.5 text-xs font-semibold text-[#3C2B47]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E216CF] mt-0.5" />
                    <span>{point[locale]}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-[#E4D6EC] bg-[#13051E] p-6 sm:p-8 text-white shadow-xl">
                <div className="overflow-hidden rounded-2xl border border-white/15 mb-6">
                  <img
                    src="/images/academy-hero-stage.jpg"
                    alt="Top Beauty Conference Stage"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <BrandLogo variant="dark" size="md" />
                  <div className="text-xs text-[#D5C1E0] max-w-xs">
                    {locale === 'ar'
                      ? 'مسرح وفعاليات توب بيوتي — حيث تلتقي الخبرة الدولية بالمواهب الطموحة والعلامات الرائدة.'
                      : 'The Top Beauty stage—where international mastery meets rising practitioners and global brands.'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VISION & 3 PILLARS (تمكين · خلق · دعم) */}
      <section className="bg-[#11041B] text-white py-20 border-b border-[#2D0E3D]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C9A574]">
                <Compass className="h-4 w-4" />
                <span>{ABOUT_CONTENT.visionTitle[locale]}</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold leading-snug">
                {locale === 'ar'
                  ? 'رؤية دولية تحوّل المهارة والإبداع إلى قيمة مستدامة'
                  : 'An International Vision Turning Skill & Creativity into Lasting Value'}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#D8C5E2]">
                {ABOUT_CONTENT.visionText[locale]}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {ABOUT_CONTENT.goals.map((goal, idx) => (
                <div
                  key={goal.id}
                  className="rounded-3xl border border-[#E216CF]/30 bg-gradient-to-b from-[#250934] to-[#170521] p-6 space-y-3"
                >
                  <div className="font-mono-num text-xs font-bold text-[#C9A574]">
                    0{idx + 1}
                  </div>
                  <h3 className="text-2xl font-bold text-[#E216CF]">{goal.verb[locale]}</h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#E7D8EF]">
                    {goal.desc[locale]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HOW OUR ECOSYSTEM WORKS */}
      <section className="bg-[#FAF8FC] py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-4xl font-bold text-[#120618]">
              {locale === 'ar' ? 'منظومة توب بيوتي المتكاملة' : 'The Top Beauty Ecosystem'}
            </h2>
            <p className="mt-2 text-sm text-[#5E4B69]">
              {locale === 'ar'
                ? 'نربط أربعة مسارات تخصصية بمنظومة التدريب التطبيقي والفعاليات النوعية.'
                : 'Connecting four core beauty specialties with international educators and live industry events.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-3xl border border-[#E5D7EC] bg-white p-7 space-y-3">
              <Layers className="h-7 w-7 text-[#7A0C6F]" />
              <h3 className="text-lg font-bold text-[#120618]">
                {locale === 'ar' ? '٤ تخصصات تدريبية متكاملة' : '4 Specialized Beauty Tracks'}
              </h3>
              <p className="text-sm text-[#5E4B69] leading-relaxed">
                {SERVICE_PILLARS.map((p) => p.title[locale]).join(locale === 'ar' ? '، ' : ', ')}.
              </p>
            </div>

            <div className="rounded-3xl border border-[#E5D7EC] bg-white p-7 space-y-3">
              <Globe2 className="h-7 w-7 text-[#E216CF]" />
              <h3 className="text-lg font-bold text-[#120618]">
                {locale === 'ar' ? 'خبرات دولية وتطبيق عملي' : 'Global Faculty & Studio Practice'}
              </h3>
              <p className="text-sm text-[#5E4B69] leading-relaxed">
                {locale === 'ar'
                  ? 'نستقطب كبار الخبراء الدوليين لتقديم عروض حية وورش عمل تطبيقية ترفع جاهزية الممارسين لسوق العمل.'
                  : 'World-class guest educators lead live demonstrations and supervised practical sessions.'}
              </p>
            </div>

            <div className="rounded-3xl border border-[#E5D7EC] bg-white p-7 space-y-3">
              <Target className="h-7 w-7 text-[#C9A574]" />
              <h3 className="text-lg font-bold text-[#120618]">
                {locale === 'ar' ? 'فعاليات وشراكات تجارية فاعلة' : 'High-Impact Events & Sponsorships'}
              </h3>
              <p className="text-sm text-[#5E4B69] leading-relaxed">
                {locale === 'ar'
                  ? 'مؤتمرات ودورات جماهيرية تمنح العلامات التجارية فرصة استثنائية للتفعيل المباشر أمام جمهور متخصص.'
                  : 'Conferences and masterclasses giving beauty brands direct commercial activation with practitioners.'}
              </p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() =>
                onOpenBooking({
                  type: 'course',
                  service:
                    locale === 'ar'
                      ? 'استفسار وتسجيل في برامج توب بيوتي'
                      : 'Top Beauty Program Inquiry',
                })
              }
              className="inline-flex items-center gap-2 rounded-xl bg-[#120618] px-8 py-4 text-sm font-bold text-white hover:bg-[#7A0C6F] transition-colors shadow-lg cursor-pointer"
            >
              <Sparkles className="h-4 w-4 text-[#E3A3EF]" />
              <span>{locale === 'ar' ? 'ابدأ رحلتك التدريبية معنا' : 'Start Your Journey With Us'}</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
