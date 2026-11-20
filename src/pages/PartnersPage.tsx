import { CheckCircle2, FileDown, Handshake, Sparkles } from 'lucide-react'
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
    <div>
      <PageHero
        locale={locale}
        sectionCode={locale === 'ar' ? 'شركاؤنا ورعاتنا' : 'PARTNERS & SPONSORS'}
        title={
          locale === 'ar'
            ? 'شركاؤنا ورعاتنا في مسيرة صناعة الجمال'
            : 'Our Partners & Sponsors Supporting the Beauty Sector'
        }
        subtitle={
          locale === 'ar'
            ? 'نعتز بشراكاتنا مع الجهات والعلامات الداعمة لمسيرة قطاع الجمال، ونقدم منظومة رعاية وتفعيل تجاري متكاملة للعلامات الطموحة.'
            : 'We take pride in our partnerships with leading beauty organizations and brands, offering high-impact sponsorship and commercial activation opportunities.'
        }
        breadcrumbLabel={locale === 'ar' ? 'شركاؤنا' : 'Partners'}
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
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7A0C6F] to-[#E216CF] px-6 py-3 text-xs sm:text-sm font-bold text-white shadow-lg hover:brightness-110 cursor-pointer"
          >
            <Handshake className="h-4 w-4" />
            <span>{locale === 'ar' ? 'انضم كشريك أو راعٍ رسمي' : 'Become a Partner or Sponsor'}</span>
          </button>
        }
      />

      {/* OFFICIAL PARTNERS SHOWCASE */}
      <section className="bg-[#100419] py-14 sm:py-20 border-b border-[#2D0E3D] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {OFFICIAL_PARTNERS.map((partner) => (
              <article
                key={partner.id}
                className="flex flex-col justify-between rounded-3xl border border-[#3C134D] bg-[#160622] p-5 sm:p-8 hover:border-[#E216CF]/70 transition-all"
              >
                <div>
                  <div className="flex h-28 sm:h-32 items-center justify-center rounded-2xl border border-white/10 bg-[#0D0315] p-5 sm:p-6 mb-5 sm:mb-6">
                    <img
                      src={partner.logo}
                      alt={partner.nameEn}
                      loading="lazy"
                      decoding="async"
                      className="max-h-20 sm:max-h-24 max-w-[220px] sm:max-w-[240px] object-contain"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-lg sm:text-xl font-bold text-white">
                      {locale === 'ar' ? partner.nameAr : partner.nameEn}
                    </h2>
                    <span className="font-mono-num text-[11px] font-semibold text-[#C9A574]">
                      {partner.nameEn}
                    </span>
                  </div>

                  <div className="mt-1 text-xs font-semibold text-[#E3A3EF]">
                    {partner.role[locale]}
                  </div>

                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#D4C0DF]">
                    {partner.description[locale]}
                  </p>
                </div>

                <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                  {partner.collaborationAreas.map((area, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs text-[#EADDF1]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#E216CF] mt-0.5" />
                      <span>{area[locale]}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SPONSORSHIP & COMMERCIAL ACTIVATION PACKAGES */}
      <section className="bg-[#FAF8FC] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <div className="font-mono-num text-xs font-bold uppercase tracking-wider text-[#7A0C6F]">
              {locale === 'ar' ? 'الرعاية والتفعيل التجاري' : 'COMMERCIAL ACTIVATION'}
            </div>
            <h2 className="mt-2 text-2xl sm:text-4xl font-bold text-[#120618]">
              {locale === 'ar'
                ? 'باقات الشراكة والرعاية للعلامات التجارية والصالونات'
                : 'Sponsorship & B2B Partnership Opportunities'}
            </h2>
            <p className="mt-3 text-sm text-[#5E4B69]">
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
                    ? 'border-[#E216CF] bg-gradient-to-b from-[#170523] to-[#320A43] text-white shadow-2xl'
                    : 'border-[#E5D7EC] bg-white text-[#120618] shadow-sm'
                )}
              >
                <div className="space-y-4">
                  <span
                    className={cn(
                      'inline-block rounded-full px-3.5 py-1 text-[11px] font-bold',
                      tier.featured
                        ? 'bg-[#E216CF]/25 text-[#F7CEFF] border border-[#E216CF]/50'
                        : 'bg-[#FAF0FD] text-[#7A0C6F]'
                    )}
                  >
                    {tier.badge[locale]}
                  </span>

                  <h3 className="text-lg sm:text-xl font-bold leading-snug">{tier.title[locale]}</h3>

                  <p
                    className={cn(
                      'text-xs sm:text-sm leading-relaxed',
                      tier.featured ? 'text-[#DECBE9]' : 'text-[#5E4B69]'
                    )}
                  >
                    {tier.desc[locale]}
                  </p>

                  <ul className="space-y-2.5 pt-2">
                    {tier.perks.map((perk, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm">
                        <CheckCircle2
                          className={cn(
                            'h-4 w-4 shrink-0 mt-0.5',
                            tier.featured ? 'text-[#E216CF]' : 'text-[#7A0C6F]'
                          )}
                        />
                        <span>{perk[locale]}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 sm:mt-8 pt-4 border-t border-current/10">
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
                        ? 'bg-gradient-to-r from-[#7A0C6F] via-[#B712A8] to-[#E216CF] text-white hover:brightness-110'
                        : 'bg-[#120618] text-white hover:bg-[#7A0C6F]'
                    )}
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>
                      {locale === 'ar' ? 'اطلب ملف الرعاية والتفاصيل' : 'Request Partnership Deck'}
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
              className="inline-flex items-center gap-2 rounded-xl border border-[#D8C5E2] bg-white px-5 sm:px-6 py-3.5 text-xs sm:text-sm font-bold text-[#120618] hover:border-[#7A0C6F] transition-colors"
            >
              <FileDown className="h-4 w-4 shrink-0 text-[#7A0C6F]" />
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
