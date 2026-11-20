import { useState } from 'react'
import { CheckCircle2, Eye, Handshake, MapPin, Sparkles } from 'lucide-react'
import { AcademyModalShell } from '../components/ui/AcademyModalShell'
import { PageHero } from '../components/ui/PageHero'
import { PORTFOLIO_PROJECTS } from '../data/academyData'
import type { BookingPrefill, Locale, PortfolioProject } from '../types'

interface PortfolioPageProps {
  locale: Locale
  onOpenBooking: (prefill?: BookingPrefill) => void
}

export function PortfolioPage({ locale, onOpenBooking }: PortfolioPageProps) {
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null)

  return (
    <div>
      <PageHero
        locale={locale}
        sectionCode={locale === 'ar' ? 'أعمالنا | 03' : 'OUR WORK | 03'}
        title={
          locale === 'ar'
            ? 'مشاريع مختارة ومحطات تدريبية دولية'
            : 'Selected Projects & International Milestones'
        }
        subtitle={
          locale === 'ar'
            ? 'محطات تدريبية وفعاليات جمعت خبرات دولية وممارسين في مجال الجمال في الرياض ودبي.'
            : 'Training milestones and signature conferences uniting international expertise and beauty practitioners across Riyadh and Dubai.'
        }
        breadcrumbLabel={locale === 'ar' ? 'سابقة الأعمال' : 'Portfolio'}
      />

      {/* SELECTED PROJECTS DETAILED CARDS */}
      <section className="bg-[#FAF8FC] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 space-y-8 sm:space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {PORTFOLIO_PROJECTS.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#2F0F3E] bg-[#12041C] text-white shadow-xl"
              >
                <div>
                  <div
                    onClick={() => setActiveProject(project)}
                    className="relative aspect-[16/11] overflow-hidden bg-[#1D072B] cursor-pointer"
                  >
                    <img
                      src={project.image}
                      alt={project.title[locale]}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3.5 inset-x-3.5 sm:top-4 sm:inset-x-4 flex items-center justify-between gap-2">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#D6B482] to-[#9E7A47] font-mono-num text-xs font-bold text-[#120618]">
                        {project.number}
                      </span>
                      <span className="rounded-full bg-[#100419]/90 border border-white/15 px-3 py-1 text-[11px] font-semibold text-[#F3C8FF]">
                        {project.edition[locale]}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 sm:p-7 space-y-4">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#C9A574]">
                      <MapPin className="h-3.5 w-3.5 shrink-0" />
                      <span>{project.city[locale]}</span>
                      <span>•</span>
                      <span>{project.category[locale]}</span>
                    </div>

                    <h2 className="text-lg sm:text-2xl font-bold text-white leading-snug">
                      {project.title[locale]}
                    </h2>

                    <p className="text-xs sm:text-sm leading-relaxed text-[#D8C5E2]">
                      {project.summary[locale]}
                    </p>

                    <div className="grid grid-cols-3 gap-2 sm:gap-2.5 pt-2">
                      {project.metrics.map((m, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5 sm:p-3 text-center"
                        >
                          <div className="font-mono-num text-xs sm:text-sm font-bold text-[#E3A3EF]">
                            {m.value}
                          </div>
                          <div className="mt-0.5 text-[10px] text-[#B8A2C4]">
                            {m.label[locale]}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/10 bg-white/[0.03] px-5 sm:px-7 py-4 grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-between gap-2.5">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-white/[0.06] px-3 sm:px-4 py-2.5 text-xs font-bold text-white hover:border-[#E216CF] hover:bg-white/12 transition-colors cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5 text-[#E3A3EF]" />
                    <span>{locale === 'ar' ? 'تفاصيل الفعالية' : 'Case Study'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenBooking({
                        type: 'course',
                        service:
                          locale === 'ar'
                            ? `التسجيل المسبق للنسخة القادمة من: ${project.title.ar}`
                            : `Pre-register for Next Edition: ${project.title.en}`,
                      })
                    }
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#7A0C6F] to-[#E216CF] px-3 sm:px-4 py-2.5 text-xs font-bold text-white hover:brightness-110 transition-all cursor-pointer"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{locale === 'ar' ? 'النسخة القادمة' : 'Next Edition'}</span>
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Commercial Sponsorship & Event Production CTA */}
          <div className="rounded-3xl border border-[#E5D7EC] bg-white p-6 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-sm">
            <div className="space-y-2 text-center lg:text-start max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#7A0C6F]">
                <Handshake className="h-4 w-4 text-[#E216CF]" />
                <span>
                  {locale === 'ar'
                    ? 'توب إيفنت · صناعة الفعاليات والرعايات'
                    : 'Top Events · Beauty Conferences & Sponsorships'}
                </span>
              </div>
              <h3 className="text-xl sm:text-3xl font-bold text-[#120618]">
                {locale === 'ar'
                  ? 'هل تود رعاية فعالياتنا القادمة أو إطلاق ورشة خاصة بعلامتك التجارية؟'
                  : 'Want to Sponsor Our Upcoming Events or Co-Host a Brand Masterclass?'}
              </h3>
              <p className="text-xs sm:text-sm text-[#5E4B69]">
                {locale === 'ar'
                  ? 'نحول التنافس المهني والدورات الكبرى إلى تجربة متكاملة قابلة للرعاية والتفعيل التجاري المباشر.'
                  : 'We transform live masterclasses and beauty conferences into high-visibility commercial brand activations.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onOpenBooking({
                  type: 'partnership',
                  service:
                    locale === 'ar'
                      ? 'طلب رعاية الفعاليات القادمة · توب بيوتي'
                      : 'Upcoming Events Sponsorship Request',
                })
              }
              className="w-full sm:w-auto shrink-0 rounded-xl bg-[#120618] px-7 py-3.5 text-xs sm:text-sm font-bold text-white hover:bg-[#7A0C6F] transition-colors cursor-pointer"
            >
              {locale === 'ar' ? 'تواصل مع إدارة الرعايات' : 'Contact Sponsorship Team'}
            </button>
          </div>
        </div>
      </section>

      {/* PROJECT CASE STUDY MODAL */}
      <AcademyModalShell
        open={Boolean(activeProject)}
        onOpenChange={(open) => {
          if (!open) setActiveProject(null)
        }}
        locale={locale}
        badge={activeProject ? activeProject.city[locale] : ''}
        title={activeProject ? activeProject.title[locale] : ''}
        description={activeProject ? activeProject.category[locale] : ''}
      >
        {activeProject && (
          <div className="space-y-5">
            <div className="overflow-hidden rounded-2xl border border-[#E5D7EC] bg-[#12041C]">
              <img
                src={activeProject.image}
                alt={activeProject.title[locale]}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>

            <p className="text-sm leading-relaxed text-[#4E3D58]">
              {activeProject.details[locale]}
            </p>

            <div>
              <h4 className="text-sm font-bold text-[#120618] mb-2.5">
                {locale === 'ar' ? 'أبرز محطات ومخرجات الفعالية:' : 'Event Highlights & Outcomes:'}
              </h4>
              <ul className="space-y-2">
                {activeProject.highlights.map((h, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 rounded-xl border border-[#EEE3F3] bg-[#FAF8FC] p-3 text-xs sm:text-sm text-[#4A3954]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E216CF] mt-0.5" />
                    <span>{h[locale]}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#EEE3F3] pt-4">
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="rounded-xl border border-[#D8C5E2] px-5 py-2.5 text-xs font-bold text-[#4C3B56] hover:bg-[#FAF6FC] cursor-pointer"
              >
                {locale === 'ar' ? 'إغلاق' : 'Close'}
              </button>
              <button
                type="button"
                onClick={() => {
                  const p = activeProject
                  setActiveProject(null)
                  onOpenBooking({
                    type: 'course',
                    service:
                      locale === 'ar'
                        ? `التسجيل في النسخة القادمة من ${p.title.ar}`
                        : `Register Interest: ${p.title.en}`,
                  })
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7A0C6F] to-[#E216CF] px-6 py-2.5 text-xs font-bold text-white cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                <span>{locale === 'ar' ? 'سجّل اهتمامك بالنسخة القادمة' : 'Register Interest'}</span>
              </button>
            </div>
          </div>
        )}
      </AcademyModalShell>
    </div>
  )
}
