import { useState } from 'react'
import { CheckCircle2, Eye, Handshake, MapPin, Sparkles } from 'lucide-react'
import { AcademyModalShell } from '../components/ui/AcademyModalShell'
import { EditorialHeading } from '../components/ui/EditorialHeading'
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
    <div className="bg-white text-[#221229]">
      <PageHero
        locale={locale}
        sectionCode={locale === 'ar' ? 'أعمالنا ومحطاتنا' : 'OUR WORK & MILESTONES'}
        splitHeadline={{
          before: { ar: 'محطات تدريبية وفعاليات جمعت ', en: 'Training milestones uniting ' },
          accent: { ar: 'الخبرة الدولية والمحترفات', en: 'global expertise & beauty professionals' },
          after: { ar: ' في الرياض ودبي', en: ' across Riyadh and Dubai.' },
        }}
        subtitle={
          locale === 'ar'
            ? 'نجمع تحت سقف واحد الدورات التطبيقية المعتمدة والمؤتمرات المهنية الكبرى التي ترفع اسمك وتضعك في الواجهة.'
            : 'Bringing together accredited studio training and landmark conferences that elevate your professional presence.'
        }
        breadcrumbLabel={locale === 'ar' ? 'أعمالنا' : 'Portfolio'}
      />

      <section className="bg-[#FAF7FC] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {PORTFOLIO_PROJECTS.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#EAE0EF] bg-white shadow-2xs hover:shadow-lg transition-all"
              >
                <div>
                  <div
                    onClick={() => setActiveProject(project)}
                    className="relative aspect-[16/10.5] overflow-hidden bg-[#F5EEF8] cursor-pointer"
                  >
                    <img
                      src={project.image}
                      alt={project.title[locale]}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between gap-2">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/95 font-mono-num text-xs font-bold text-[#7B1E7A] shadow-xs">
                        {project.number}
                      </span>
                      <span className="rounded-full bg-white/95 border border-[#E6DAE9] px-3 py-1 text-[11px] font-bold text-[#7B1E7A] shadow-xs">
                        {project.edition[locale]}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 sm:p-7 space-y-3.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#9A784C]">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#7B1E7A]" />
                      <span>{project.city[locale]}</span>
                      <span>•</span>
                      <span>{project.category[locale]}</span>
                    </div>

                    <h2 className="text-lg sm:text-2xl font-bold text-[#221229] leading-relaxed">
                      {project.title[locale]}
                    </h2>

                    <p className="text-xs sm:text-sm leading-relaxed text-[#5A4A63]">
                      {project.summary[locale]}
                    </p>

                    <div className="grid grid-cols-3 gap-2.5 pt-2">
                      {project.metrics.map((m, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl border border-[#EFE6F4] bg-[#FCF9FD] p-2.5 sm:p-3 text-center"
                        >
                          <div className="font-mono-num text-xs sm:text-sm font-bold text-[#7B1E7A]">
                            {m.value}
                          </div>
                          <div className="mt-0.5 text-[10px] text-[#7D6B88]">
                            {m.label[locale]}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="border-t border-[#F0E7F4] bg-[#FCF9FD] px-5 sm:px-7 py-4 grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-between gap-2.5">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#DFCEE8] bg-white px-4 py-2.5 text-xs font-bold text-[#3B2546] hover:border-[#7B1E7A] hover:text-[#7B1E7A] cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>{locale === 'ar' ? 'تفاصيل المحطة' : 'Case Study'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenBooking({
                        type: 'course',
                        service:
                          locale === 'ar'
                            ? `التسجيل في النسخة القادمة من: ${project.title.ar}`
                            : `Pre-register for Next Edition: ${project.title.en}`,
                      })
                    }
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#7B1E7A] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#631662] cursor-pointer"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-[#F6DDF8]" />
                    <span>{locale === 'ar' ? 'استفسري عن النسخة القادمة' : 'Ask about the next edition'}</span>
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="rounded-3xl border border-[#E5D7EC] bg-white p-6 sm:p-11 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-2xs">
            <div className="space-y-2 text-center lg:text-start max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#8B2386]">
                <Handshake className="h-4 w-4" />
                <span>
                  {locale === 'ar'
                    ? 'توب إيفنت · صناعة الفعاليات والرعايات'
                    : 'Top Events · Conferences & Sponsorships'}
                </span>
              </div>
              <EditorialHeading
                locale={locale}
                as="h3"
                before={locale === 'ar' ? 'هل تودون رعاية فعالياتنا القادمة أو ' : 'Want to sponsor our upcoming events or '}
                accent={locale === 'ar' ? 'إطلاق ورشة خاصة بعلامتكم؟' : 'co-host a brand masterclass?'}
                className="text-xl sm:text-3xl"
              />
            </div>
            <button
              type="button"
              onClick={() =>
                onOpenBooking({
                  type: 'partnership',
                  service:
                    locale === 'ar'
                      ? 'طلب رعاية الفعاليات وبطولة ٢٠٢٦ · توب بيوتي'
                      : 'Upcoming Events & 2026 Championship Sponsorship',
                })
              }
              className="w-full sm:w-auto shrink-0 rounded-xl bg-[#7B1E7A] px-7 py-3.5 text-xs sm:text-sm font-bold text-white hover:bg-[#631662] cursor-pointer"
            >
              {locale === 'ar' ? 'تواصلي مع إدارة الرعايات' : 'Contact Sponsorship Team'}
            </button>
          </div>
        </div>
      </section>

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
            <div className="overflow-hidden rounded-2xl border border-[#EAE0EF]">
              <img
                src={activeProject.image}
                alt={activeProject.title[locale]}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>

            <p className="text-sm leading-relaxed text-[#4E3D58]">
              {activeProject.details[locale]}
            </p>

            <ul className="space-y-2">
              {activeProject.highlights.map((h, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 rounded-xl border border-[#EFE6F4] bg-[#FCF9FD] p-3 text-xs sm:text-sm text-[#4A3954]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#7B1E7A] mt-0.5" />
                  <span>{h[locale]}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </AcademyModalShell>
    </div>
  )
}
