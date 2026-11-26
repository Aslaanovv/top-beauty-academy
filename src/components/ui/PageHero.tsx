import React from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { AppLink } from '../../lib/router'
import type { Locale, SplitHeadline } from '../../types'
import { EditorialHeading } from './EditorialHeading'

interface PageHeroProps {
  locale: Locale
  sectionCode: string
  title?: string
  splitHeadline?: SplitHeadline
  subtitle: string
  breadcrumbLabel: string
  actions?: React.ReactNode
}

export function PageHero({
  locale,
  sectionCode,
  title,
  splitHeadline,
  subtitle,
  breadcrumbLabel,
  actions,
}: PageHeroProps) {
  const Chevron = locale === 'ar' ? ChevronLeft : ChevronRight

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FCF9FD] via-white to-[#F9F4FB] text-[#221229] border-b border-[#ECE3F0]">
      {/* Soft Whisper Orchid & Warm Champagne Mist — Airy & Harmonious */}
      <div className="pointer-events-none absolute -top-28 start-1/4 h-80 w-80 rounded-full bg-[#8B2386]/[0.05] blur-[110px]" />
      <div className="pointer-events-none absolute -bottom-24 end-10 h-72 w-72 rounded-full bg-[#B8925A]/[0.06] blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-8 pt-9 sm:pt-12 pb-12 sm:pb-20">
        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 text-xs text-[#7D6B87] mb-5">
          <AppLink to="/" className="hover:text-[#7B1E7A] transition-colors">
            {locale === 'ar' ? 'الرئيسية' : 'Home'}
          </AppLink>
          <Chevron className="h-3.5 w-3.5 opacity-60" />
          <span className="font-bold text-[#7B1E7A]">{breadcrumbLabel}</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E6DAE9] bg-white px-4 py-1.5 text-xs font-bold text-[#7B1E7A] shadow-2xs mb-5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#8B2386]" />
            <span>{sectionCode}</span>
          </div>

          {splitHeadline ? (
            <EditorialHeading
              locale={locale}
              as="h1"
              before={splitHeadline.before[locale]}
              accent={splitHeadline.accent[locale]}
              after={splitHeadline.after?.[locale]}
              className="text-[26px] sm:text-[38px] lg:text-[42px]"
            />
          ) : (
            <EditorialHeading
              locale={locale}
              as="h1"
              before={title || ''}
              accent=""
              className="text-[26px] sm:text-[38px] lg:text-[42px]"
            />
          )}

          <div className="mt-5 h-[2px] w-16 rounded-full bg-gradient-to-r from-[#8B2386] to-[#D4B487]" />

          <p className="mt-5 max-w-2xl text-sm sm:text-base leading-[1.95] text-[#5A4A63]">
            {subtitle}
          </p>

          {actions && <div className="mt-8 flex flex-wrap items-center gap-3.5">{actions}</div>}
        </motion.div>
      </div>
    </section>
  )
}
