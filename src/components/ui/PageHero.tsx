import React from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { AppLink } from '../../lib/router'
import type { Locale } from '../../types'

interface PageHeroProps {
  locale: Locale
  sectionCode: string
  title: string
  subtitle: string
  breadcrumbLabel: string
  actions?: React.ReactNode
}

export function PageHero({
  locale,
  sectionCode,
  title,
  subtitle,
  breadcrumbLabel,
  actions,
}: PageHeroProps) {
  const Chevron = locale === 'ar' ? ChevronLeft : ChevronRight

  return (
    <section className="relative overflow-hidden bg-[#100419] text-white border-b border-[#2D0E3D]">
      {/* Signature Top Beauty Ambient Plum & Orchid Glow */}
      <div className="pointer-events-none absolute -top-32 start-1/4 h-80 w-80 rounded-full bg-[#E216CF]/20 blur-[110px]" />
      <div className="pointer-events-none absolute -bottom-24 end-10 h-72 w-72 rounded-full bg-[#7A0C6F]/35 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 py-14 sm:py-20">
        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 text-xs text-[#BDA7C9] mb-6">
          <AppLink to="/" className="hover:text-white transition-colors">
            {locale === 'ar' ? 'الرئيسية' : 'Home'}
          </AppLink>
          <Chevron className="h-3.5 w-3.5 opacity-60" />
          <span className="font-semibold text-[#E3A3EF]">{breadcrumbLabel}</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 font-mono-num text-xs font-bold tracking-wider text-[#C9A574] uppercase mb-3">
            <span>{sectionCode}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold leading-tight tracking-tight text-white">
            {title}
          </h1>
          <div className="mt-3 h-1 w-20 rounded-full bg-gradient-to-r from-[#E216CF] to-[#7A0C6F]" />

          <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#D8C6E3]">
            {subtitle}
          </p>

          {actions && <div className="mt-7 flex flex-wrap items-center gap-3">{actions}</div>}
        </motion.div>
      </div>
    </section>
  )
}
