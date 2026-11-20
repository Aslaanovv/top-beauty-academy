import * as Accordion from '@radix-ui/react-accordion'
import {
  Award,
  CheckCircle2,
  ChevronDown,
  FileCheck2,
  GraduationCap,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { PageHero } from '../components/ui/PageHero'
import { ACCREDITATION_FAQS, ACCREDITATION_PILLARS } from '../data/academyData'
import { AppLink } from '../lib/router'
import type { BookingPrefill, Locale } from '../types'

interface AccreditationsPageProps {
  locale: Locale
  onOpenBooking: (prefill?: BookingPrefill) => void
}

export function AccreditationsPage({ locale, onOpenBooking }: AccreditationsPageProps) {
  const journeySteps = [
    {
      step: '01',
      title: { ar: 'التسجيل وتحديد المسار', en: 'Enrollment & Track Selection' },
      desc: {
        ar: 'اختيار التخصص المناسب لمستواك المهني (مكياج، شعر، بشرة، أو تجميل غير جراحي).',
        en: 'Choose the beauty track matching your goals: Makeup, Hair, Skincare, or Non-Surgical Aesthetics.',
      },
    },
    {
      step: '02',
      title: { ar: 'التدريب النظري والعرض المباشر', en: 'Theoretical Foundation & Live Demo' },
      desc: {
        ar: 'شرح علمي وتقني معمق يتبعه تطبيق حي أمام المتدربين من قِبل المدرب المعتمد.',
        en: 'Structured technical grounding followed by live demonstrations led by certified master educators.',
      },
    },
    {
      step: '03',
      title: { ar: 'التطبيق العملي المشرف عليه', en: 'Supervised Studio Practice' },
      desc: {
        ar: 'تطبيق عملي مباشر لكل متدرب مع توجيه فردي لتصحيح الأداء وإتقان التقنية.',
        en: 'Hands-on workshop sessions with one-on-one feedback to perfect practical technique.',
      },
    },
    {
      step: '04',
      title: { ar: 'التقييم وإصدار الشهادة المعتمدة', en: 'Evaluation & Official Certification' },
      desc: {
        ar: 'اجتياز التقييم النهائي والحصول على شهادة معتمدة تعزز مسيرتك المهنية في سوق العمل.',
        en: 'Complete practical assessment and receive accredited certification advancing your career.',
      },
    },
  ]

  return (
    <div>
      <PageHero
        locale={locale}
        sectionCode={locale === 'ar' ? 'الاعتمادات والجودة' : 'ACCREDITATIONS & QUALITY'}
        title={
          locale === 'ar'
            ? 'اعتماد رسمي ومعايير جودة مهنية موثوقة'
            : 'Official TVTC Accreditation & Verified Training Standards'
        }
        subtitle={
          locale === 'ar'
            ? 'توب بيوتي منصة وأكاديمية تدريبية معتمدة من المؤسسة العامة للتدريب التقني والمهني في المملكة العربية السعودية، نلتزم بأعلى معايير التأهيل المهني والتطبيقي.'
            : 'Top Beauty is officially accredited by Saudi Arabia’s Technical and Vocational Training Corporation (TVTC), upholding rigorous educational and practical standards.'
        }
        breadcrumbLabel={locale === 'ar' ? 'الاعتمادات' : 'Accreditations'}
      />

      {/* MAIN TVTC ACCREDITATION SPOTLIGHT */}
      <section className="bg-white py-20 border-b border-[#EAE0F0]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="rounded-3xl border border-[#3B114B] bg-gradient-to-br from-[#12041C] via-[#260836] to-[#4A0D4E] p-8 sm:p-12 text-white shadow-xl mb-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A574]/50 bg-[#C9A574]/15 px-4 py-1.5 text-xs font-bold text-[#F5E0C0]">
                  <ShieldCheck className="h-4 w-4 text-[#C9A574]" />
                  <span>
                    {locale === 'ar' ? 'الاعتماد الأكاديمي والمهني الرسمي' : 'Primary National Accreditation'}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-bold leading-snug">
                  {locale === 'ar'
                    ? 'معتمدة من المؤسسة العامة للتدريب التقني والمهني (TVTC)'
                    : 'Accredited by the Technical & Vocational Training Corporation (TVTC)'}
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#E2D0EC]">
                  {locale === 'ar'
                    ? 'يضمن اعتماد المؤسسة العامة للتدريب التقني والمهني أن كافة الحقائب التدريبية، ساعات التطبيق العملي، كفاءة المدربين، وآليات التقييم في توب بيوتي مصممة وفق الأطر التنظيمية المعتمدة في المملكة العربية السعودية لتمكين الكوادر المهنية في صناعة الجمال.'
                    : 'TVTC accreditation ensures that Top Beauty’s curricula, studio training hours, instructor qualifications, and assessment frameworks meet official Saudi vocational standards.'}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {[
                    { ar: 'شهادات موثقة ومعترف بها في سوق العمل السعودي', en: 'Recognized certification in the Saudi beauty market' },
                    { ar: 'حقائب تدريبية تجمع المعرفة العلمية بالتطبيق العملي', en: 'Approved syllabi blending theory & practical execution' },
                    { ar: 'مدربون مؤهلون وخبراء دوليون معتمدون', en: 'Qualified educators & international master specialists' },
                    { ar: 'بيئة تدريبية مجهزة بأعلى معايير السلامة والجودة', en: 'Professional studio facilities & hygiene standards' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs sm:text-sm text-[#F4E9FA]">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E216CF]" />
                      <span>{item[locale]}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] p-8 text-center backdrop-blur-sm">
                <Award className="h-14 w-14 text-[#C9A574] mb-4" />
                <div className="font-mono-num text-xl font-bold text-white">TVTC · KSA</div>
                <div className="mt-1 text-xs text-[#D8C5E2]">
                  {locale === 'ar'
                    ? 'المؤسسة العامة للتدريب التقني والمهني'
                    : 'Technical & Vocational Training Corp'}
                </div>
                <AppLink
                  to="/courses"
                  className="mt-6 w-full rounded-xl bg-white py-3 text-xs font-bold text-[#120618] hover:bg-[#FAF0FD] transition-colors"
                >
                  {locale === 'ar' ? 'استعرض الدورات المعتمدة' : 'Browse Accredited Courses'}
                </AppLink>
              </div>
            </div>
          </div>

          {/* 3 PILLARS OF QUALITY */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ACCREDITATION_PILLARS.map((p) => (
              <div
                key={p.id}
                className="rounded-3xl border border-[#E5D7EC] bg-[#FAF8FC] p-7 space-y-3"
              >
                <div className="inline-flex items-center gap-1.5 font-mono-num text-xs font-bold text-[#7A0C6F]">
                  <FileCheck2 className="h-4 w-4 text-[#E216CF]" />
                  <span>{p.code}</span>
                </div>
                <h3 className="text-lg font-bold text-[#120618]">{p.title[locale]}</h3>
                <div className="text-xs font-semibold text-[#9A7746]">{p.subtitle[locale]}</div>
                <p className="text-xs sm:text-sm leading-relaxed text-[#5E4B69]">
                  {p.desc[locale]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRAINEE CERTIFICATION JOURNEY */}
      <section className="bg-[#FAF8FC] py-20 border-b border-[#EAE0F0]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7A0C6F]">
              <GraduationCap className="h-4 w-4 text-[#E216CF]" />
              <span>{locale === 'ar' ? 'رحلة المتدرب' : 'Certification Journey'}</span>
            </div>
            <h2 className="mt-2 text-2xl sm:text-4xl font-bold text-[#120618]">
              {locale === 'ar'
                ? 'كيف تحصلين على شهادتك المعتمدة في توب بيوتي؟'
                : 'Your Path to Accredited Certification'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {journeySteps.map((s) => (
              <div
                key={s.step}
                className="rounded-3xl border border-[#E5D7EC] bg-white p-6 space-y-3 shadow-sm"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#7A0C6F] to-[#E216CF] font-mono-num text-xs font-bold text-white">
                  {s.step}
                </span>
                <h3 className="text-base font-bold text-[#120618]">{s.title[locale]}</h3>
                <p className="text-xs sm:text-sm text-[#5E4B69] leading-relaxed">
                  {s.desc[locale]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE FAQ ACCORDION */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#120618]">
              {locale === 'ar'
                ? 'الأسئلة الشائعة حول الاعتماد والشهادات'
                : 'Frequently Asked Questions'}
            </h2>
          </div>

          <Accordion.Root type="single" collapsible defaultValue="faq-0" className="space-y-3">
            {ACCREDITATION_FAQS.map((faq, idx) => (
              <Accordion.Item
                key={idx}
                value={`faq-${idx}`}
                className="overflow-hidden rounded-2xl border border-[#E5D7EC] bg-[#FAF8FC]"
              >
                <Accordion.Header>
                  <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 px-6 py-4 text-start text-sm sm:text-base font-bold text-[#120618] hover:text-[#7A0C6F] cursor-pointer">
                    <span>{faq.q[locale]}</span>
                    <ChevronDown className="h-4 w-4 shrink-0 text-[#7A0C6F] transition-transform duration-200 group-data-[state=open]:rotate-180" />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="radix-accordion-content overflow-hidden">
                  <div className="border-t border-[#EAE0F0] bg-white px-6 py-4 text-xs sm:text-sm leading-relaxed text-[#5E4B69]">
                    {faq.a[locale]}
                  </div>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() =>
                onOpenBooking({
                  type: 'course',
                  service:
                    locale === 'ar'
                      ? 'استفسار حول البرامج المعتمدة من TVTC'
                      : 'TVTC Accredited Program Inquiry',
                })
              }
              className="inline-flex items-center gap-2 rounded-xl bg-[#120618] px-7 py-3.5 text-xs sm:text-sm font-bold text-white hover:bg-[#7A0C6F] transition-colors cursor-pointer"
            >
              <Sparkles className="h-4 w-4 text-[#E3A3EF]" />
              <span>{locale === 'ar' ? 'تحدث مع مستشار القبول' : 'Speak With Admissions'}</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
