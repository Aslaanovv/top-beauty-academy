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
import { EditorialHeading } from '../components/ui/EditorialHeading'
import { PageHero } from '../components/ui/PageHero'
import {
  ACCREDITATION_FAQS,
  ACCREDITATION_PILLARS,
  BRAND_CONTACT,
} from '../data/academyData'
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
      title: { ar: 'اختيار الباقة والمسار', en: 'Package & Path Selection' },
      desc: {
        ar: 'اختيار باقة تميّز أو الباقة الاقتصادية وتحديد مساركِ (مكياج، شعر، بشرة، أو تجميل غير جراحي).',
        en: 'Select the Tamayuz or Economy package and your preferred specialty track.',
      },
    },
    {
      step: '02',
      title: { ar: 'التدريب العملي مع الخبراء والخبيرات', en: 'Hands-On Mentorship' },
      desc: {
        ar: 'تدريب تطبيقي مباشر داخل القاعة بإشراف فريق من المدربين والمدربات الدوليين خطوة بخطوة.',
        en: 'Step-by-step supervised studio sessions led by international mentors.',
      },
    },
    {
      step: '03',
      title: { ar: 'استلام ٥ شهادات موثقة', en: 'Receive 5 Verified Certificates' },
      desc: {
        ar: 'الحصول على شهادة معتمدة من المؤسسة العامة للتدريب التقني والمهني (TVTC) + ٤ شهادات دولية.',
        en: 'Earn 1 official TVTC certificate plus 4 international certificates.',
      },
    },
    {
      step: '04',
      title: { ar: 'تفعيل «توب نقاطي» والتأهل للبطولة', en: 'Top Niqati & Championship' },
      desc: {
        ar: 'استلام ٥ نقاط ترحيبية (٥٠٠ ر.س) وفرصة التأهل لبطولة توب بيوتي ٢٠٢٦ بخصم ٣٥٪.',
        en: 'Unlock 500 SAR Top Niqati credit and qualify for the 2026 Championship.',
      },
    },
  ]

  return (
    <div className="bg-white text-[#221229]">
      <PageHero
        locale={locale}
        sectionCode={locale === 'ar' ? 'الاعتمادات والشهادات' : 'ACCREDITATIONS & CERTIFICATES'}
        splitHeadline={{
          before: { ar: 'اعتماد وطني موثوق ', en: 'Official national recognition & ' },
          accent: { ar: 'و٤ شهادات دولية', en: '4 international certificates' },
          after: { ar: ' ترفع اسمك بثقة', en: ' for every trainee.' },
        }}
        subtitle={
          locale === 'ar'
            ? `أكاديمية معتمدة من المؤسسة العامة للتدريب التقني والمهني في قلب الرياض، فخورة بتخريج ${BRAND_CONTACT.certifiedGraduatesCount} متدربة حاصلة على شهادات الأكاديمية.`
            : `Accredited by Saudi Arabia’s TVTC in the heart of Riyadh, proudly celebrating ${BRAND_CONTACT.certifiedGraduatesCount} certified graduates.`
        }
        breadcrumbLabel={locale === 'ar' ? 'الاعتمادات' : 'Accreditations'}
      />

      {/* LIGHT EDITORIAL TVTC + 4 INTERNATIONAL CERTS SPOTLIGHT */}
      <section className="bg-white py-14 sm:py-18 border-b border-[#EFE8F3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 space-y-10">
          <div className="rounded-3xl border border-[#E4D4EC] bg-gradient-to-b from-[#FCF8FD] to-white p-7 sm:p-11 shadow-xs">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#E5D7EC] bg-white px-4 py-1.5 text-xs font-bold text-[#7B1E7A]">
                  <ShieldCheck className="h-4 w-4 text-[#9A784C]" />
                  <span>
                    {locale === 'ar' ? 'الاعتماد الرسمي والشهادات الدولية' : 'National & International Credentials'}
                  </span>
                </div>
                <EditorialHeading
                  locale={locale}
                  as="h2"
                  before={locale === 'ar' ? 'شهادة معتمدة من TVTC ' : 'Official TVTC Accreditation '}
                  accent={locale === 'ar' ? 'ومعها ٤ شهادات دولية لكل مشتركة' : '+ 4 International Certificates'}
                  className="text-2xl sm:text-[34px]"
                />
                <p className="text-sm sm:text-base leading-relaxed text-[#5A4A63]">
                  {locale === 'ar'
                    ? 'تجمع توب بيوتي بين الاعتماد الوطني الرسمي من المؤسسة العامة للتدريب التقني والمهني (TVTC) في المملكة العربية السعودية وبين الشهادات الدولية والتوسع الأكاديمي في برنامج ٢٠٢٧ بالتعاون مع برامج وزارة الثقافة.'
                    : 'Top Beauty unites official Saudi TVTC vocational accreditation with 4 international certificates per subscriber and 2027 diploma collaborations with Ministry of Culture programs.'}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {[
                    { ar: 'شهادة معتمدة رسمياً من المؤسسة العامة للتدريب التقني والمهني', en: 'Official TVTC certificate recognized across Saudi Arabia' },
                    { ar: '٤ شهادات دولية إضافية لكل مشتركة في باقات البرنامج', en: '4 international certificates issued per package subscriber' },
                    { ar: `${BRAND_CONTACT.certifiedGraduatesCount} متدربة حاصلة على شهادات ودورات الأكاديمية`, en: `${BRAND_CONTACT.certifiedGraduatesCount} certified graduates across our beauty cohorts` },
                    { ar: 'شراكة مسارات دبلوم ٢٠٢٧ مع برامج وزارة الثقافة وTVTC', en: '2027 diplomas in collaboration with Ministry of Culture & TVTC' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#3B2546]">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#7B1E7A]" />
                      <span>{item[locale]}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col items-center justify-center rounded-3xl border border-[#EAE0EF] bg-white p-7 text-center shadow-2xs">
                <Award className="h-12 w-12 text-[#9A784C] mb-3" />
                <div className="font-mono-num text-2xl font-bold text-[#221229]">TVTC + 4</div>
                <div className="mt-1 text-xs text-[#6B5A75]">
                  {locale === 'ar'
                    ? 'شهادات موثقة لكل مشتركة في البرنامج'
                    : 'Verified Credentials per Trainee'}
                </div>
                <AppLink
                  to="/courses"
                  className="mt-5 w-full rounded-xl bg-[#7B1E7A] py-3 text-xs font-bold text-white hover:bg-[#631662] transition-colors"
                >
                  {locale === 'ar' ? 'استعرضي الباقات المعتمدة' : 'View Accredited Packages'}
                </AppLink>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ACCREDITATION_PILLARS.map((p) => (
              <div
                key={p.id}
                className="rounded-3xl border border-[#EAE0EF] bg-[#FCF9FD] p-6 sm:p-7 space-y-3"
              >
                <div className="inline-flex items-center gap-1.5 font-mono-num text-xs font-bold text-[#7B1E7A]">
                  <FileCheck2 className="h-4 w-4 text-[#8B2386]" />
                  <span>{p.code}</span>
                </div>
                <h3 className="text-lg font-bold text-[#221229]">{p.title[locale]}</h3>
                <div className="text-xs font-bold text-[#9A784C]">{p.subtitle[locale]}</div>
                <p className="text-xs sm:text-sm leading-relaxed text-[#5A4A63]">
                  {p.desc[locale]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRAINEE JOURNEY */}
      <section className="bg-[#FAF7FC] py-14 sm:py-18 border-b border-[#EFE8F3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8B2386] mb-2">
              <GraduationCap className="h-4 w-4" />
              <span>{locale === 'ar' ? 'رحلة المتدربة' : 'Trainee Certification Journey'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#221229]">
              {locale === 'ar'
                ? 'كيف تحصلين على شهاداتك المعتمدة في توب بيوتي؟'
                : 'Your Step-by-Step Path to Certification'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {journeySteps.map((s) => (
              <div
                key={s.step}
                className="rounded-3xl border border-[#EAE0EF] bg-white p-6 space-y-3 shadow-2xs"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FAF2FC] font-mono-num text-xs font-bold text-[#7B1E7A]">
                  {s.step}
                </span>
                <h3 className="text-base font-bold text-[#221229]">{s.title[locale]}</h3>
                <p className="text-xs sm:text-sm text-[#5A4A63] leading-relaxed">
                  {s.desc[locale]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ ACCORDION */}
      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-3xl px-4 sm:px-8">
          <div className="text-center mb-9">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#221229]">
              {locale === 'ar'
                ? 'الأسئلة الشائعة حول الاعتماد والشهادات والنقاط'
                : 'Frequently Asked Questions'}
            </h2>
          </div>

          <Accordion.Root type="single" collapsible defaultValue="faq-0" className="space-y-3">
            {ACCREDITATION_FAQS.map((faq, idx) => (
              <Accordion.Item
                key={idx}
                value={`faq-${idx}`}
                className="overflow-hidden rounded-2xl border border-[#EAE0EF] bg-[#FCF9FD]"
              >
                <Accordion.Header>
                  <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 px-5 sm:px-6 py-4 text-start text-sm sm:text-base font-bold text-[#221229] hover:text-[#7B1E7A] cursor-pointer">
                    <span>{faq.q[locale]}</span>
                    <ChevronDown className="h-4 w-4 shrink-0 text-[#7B1E7A] transition-transform duration-200 group-data-[state=open]:rotate-180" />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="radix-accordion-content overflow-hidden">
                  <div className="border-t border-[#EFE6F4] bg-white px-5 sm:px-6 py-4 text-xs sm:text-sm leading-relaxed text-[#5A4A63]">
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
                      ? 'استشارة حول الباقات والشهادات المعتمدة'
                      : 'Accredited Packages Consultation',
                })
              }
              className="inline-flex items-center gap-2 rounded-xl bg-[#7B1E7A] px-7 py-3.5 text-xs sm:text-sm font-bold text-white hover:bg-[#631662] cursor-pointer"
            >
              <Sparkles className="h-4 w-4 text-[#F6DDF8]" />
              <span>{locale === 'ar' ? 'احجزي استشارتك مع فريق القبول' : 'Book Admissions Consultation'}</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
