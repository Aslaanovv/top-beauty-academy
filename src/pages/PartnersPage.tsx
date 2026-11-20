import { CheckCircle2, FileDown, Handshake, Sparkles } from 'lucide-react'
import { EditorialHeading } from '../components/ui/EditorialHeading'
import { PageHero } from '../components/ui/PageHero'
import {
  ABOUT_CONTENT,
  BRAND_CONTACT,
  OFFICIAL_PARTNERS,
  SPONSORSHIP_TIERS,
} from '../data/academyData'
import { cn } from '../lib/utils'
import type { BookingPrefill, Locale } from '../types'

interface PartnersPageProps {
  locale: Locale
  onOpenBooking: (prefill?: BookingPrefill) => void
}

export function PartnersPage({ locale, onOpenBooking }: PartnersPageProps) {
  return (
    <div className="bg-white text-[#221229]">
      <PageHero
        locale={locale}
        sectionCode={locale === 'ar' ? 'الرعاة والشركاء التجاريون' : 'OFFICIAL SPONSORS & B2B PARTNERS'}
        splitHeadline={{
          before: { ar: 'نعتز بشراكاتنا مع ', en: 'Proudly partnered with ' },
          accent: { ar: 'العلامات الرائدة', en: 'leading beauty authorities' },
          after: { ar: ' الداعمة لمسيرة قطاع الجمال', en: ' supporting our industry.' },
        }}
        subtitle={
          locale === 'ar'
            ? 'منظومة رعاية وتفعيل تجاري متكاملة للعلامات التجارية، وبرنامج دورات خاصة مفصل لكبار الصالونات والمشاغل.'
            : 'Comprehensive event sponsorship, brand activation, and private on-site salon training partnerships.'
        }
        breadcrumbLabel={locale === 'ar' ? 'الرعاة والشركاء' : 'Sponsors'}
        actions={
          <button
            type="button"
            onClick={() =>
              onOpenBooking({
                type: 'partnership',
                service:
                  locale === 'ar'
                    ? 'طلب شراكة ورعاية تجارية · توب بيوتي'
                    : 'Brand Partnership & Sponsorship Inquiry',
              })
            }
            className="inline-flex items-center gap-2 rounded-xl bg-[#7B1E7A] px-6 py-3 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-[#631662] cursor-pointer"
          >
            <Handshake className="h-4 w-4 text-[#F6DDF8]" />
            <span>{locale === 'ar' ? 'انضموا كشريك أو راعٍ رسمي' : 'Become an Official Sponsor'}</span>
          </button>
        }
      />

      {/* OFFICIAL PARTNERS ON PURE LIGHT CARDS WITH HIGH-CONTRAST LOGOS */}
      <section className="bg-white py-14 sm:py-18 border-b border-[#EFE8F3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {OFFICIAL_PARTNERS.map((partner) => (
              <article
                key={partner.id}
                className="flex flex-col justify-between rounded-3xl border border-[#EAE0EF] bg-[#FCF9FD] p-6 sm:p-8 hover:bg-white hover:border-[#C9A3D6] hover:shadow-md transition-all"
              >
                <div>
                  <div className="flex h-28 sm:h-32 items-center justify-center rounded-2xl border border-[#EFE6F4] bg-white p-5 mb-5">
                    <img
                      src={partner.logoLight}
                      alt={partner.nameEn}
                      loading="lazy"
                      decoding="async"
                      className="max-h-20 max-w-[210px] object-contain"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-lg sm:text-xl font-bold text-[#221229]">
                      {locale === 'ar' ? partner.nameAr : partner.nameEn}
                    </h2>
                    <span className="font-mono-num text-[11px] font-semibold text-[#9A784C]">
                      {partner.nameEn}
                    </span>
                  </div>

                  <div className="mt-1 text-xs font-bold text-[#7B1E7A]">
                    {partner.role[locale]}
                  </div>

                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#5A4A63]">
                    {partner.description[locale]}
                  </p>
                </div>

                <ul className="mt-5 space-y-2 border-t border-[#EFE6F4] pt-4">
                  {partner.collaborationAreas.map((area, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs text-[#4A3954]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#7B1E7A] mt-0.5" />
                      <span>{area[locale]}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SPONSORSHIP & PRIVATE SALON PACKAGES */}
      <section className="bg-[#FAF7FC] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <div className="text-xs font-bold text-[#8B2386] mb-2">
              {locale === 'ar' ? 'فرص الرعاية والتدريب الخاص' : 'Sponsorship & B2B Opportunities'}
            </div>
            <EditorialHeading
              locale={locale}
              as="h2"
              before={locale === 'ar' ? 'باقات الرعاية للعلامات التجارية ' : 'Brand activation & '}
              accent={locale === 'ar' ? 'والدورات الخاصة للصالونات' : 'private salon training'}
              className="text-2xl sm:text-[34px]"
            />
            <p className="mt-3 text-sm text-[#5A4A63]">
              {ABOUT_CONTENT.visionText[locale]}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
            {SPONSORSHIP_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={cn(
                  'flex flex-col justify-between rounded-3xl border p-6 sm:p-8 transition-all',
                  tier.featured
                    ? 'border-[#C9A3D6] bg-gradient-to-b from-[#FCF8FD] to-white shadow-[0_16px_45px_rgba(123,30,122,0.08)]'
                    : 'border-[#EAE0EF] bg-white shadow-2xs'
                )}
              >
                <div className="space-y-4">
                  <span
                    className={cn(
                      'inline-block rounded-full px-3.5 py-1 text-[11px] font-bold',
                      tier.featured
                        ? 'bg-[#7B1E7A] text-white'
                        : 'bg-[#FAF2FC] text-[#7B1E7A]'
                    )}
                  >
                    {tier.badge[locale]}
                  </span>

                  <h3 className="text-lg sm:text-xl font-bold text-[#221229] leading-relaxed">
                    {tier.title[locale]}
                  </h3>

                  <p className="text-xs sm:text-sm leading-relaxed text-[#5A4A63]">
                    {tier.desc[locale]}
                  </p>

                  <ul className="space-y-2.5 pt-2">
                    {tier.perks.map((perk, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#3B2546]">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#7B1E7A] mt-0.5" />
                        <span>{perk[locale]}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-4 border-t border-[#F0E7F4]">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenBooking({
                        type: tier.id === 'corporate' ? 'corporate' : 'partnership',
                        service: tier.title[locale],
                      })
                    }
                    className={cn(
                      'w-full inline-flex items-center justify-center gap-2 rounded-xl py-3 text-xs sm:text-sm font-bold transition-all cursor-pointer',
                      tier.featured
                        ? 'bg-[#7B1E7A] text-white hover:bg-[#631662]'
                        : 'border border-[#D7C4E1] bg-[#FCF9FD] text-[#3B2546] hover:border-[#7B1E7A] hover:bg-[#7B1E7A] hover:text-white'
                    )}
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>
                      {locale === 'ar' ? 'اطلبوا ملف الشراكة والتفاصيل' : 'Request Partnership Deck'}
                    </span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 sm:mt-12 text-center">
            <a
              href={BRAND_CONTACT.companyProfilePdf}
              download="top-beauty-company-profile.pdf"
              className="inline-flex items-center gap-2 rounded-xl border border-[#DFCEE8] bg-white px-5 sm:px-6 py-3.5 text-xs sm:text-sm font-bold text-[#3B2546] hover:border-[#7B1E7A] transition-colors"
            >
              <FileDown className="h-4 w-4 shrink-0 text-[#7B1E7A]" />
              <span>
                {locale === 'ar'
                  ? 'تحميل الملف التعريفي الرسمي لتوب بيوتي (PDF)'
                  : 'Download Official Top Beauty Company Profile (PDF)'}
              </span>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
