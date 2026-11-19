import { useState } from 'react'
import * as Tooltip from '@radix-ui/react-tooltip'
import { motion } from 'framer-motion'
import { Eye, EyeOff, Globe, LayoutGrid } from 'lucide-react'
import { CONCEPTS_META } from '../../data/conceptsData'
import { cn } from '../../lib/utils'
import type { ConceptId, Locale } from '../../types'

interface StudioPitchDockProps {
  activeConcept: ConceptId
  onSelectConcept: (id: ConceptId) => void
  locale: Locale
  onToggleLocale: () => void
  onOpenCompare: () => void
}

export function StudioPitchDock({
  activeConcept,
  onSelectConcept,
  locale,
  onToggleLocale,
  onOpenCompare,
}: StudioPitchDockProps) {
  const [minimized, setMinimized] = useState(false)

  if (minimized) {
    return (
      <div className="fixed bottom-5 left-1/2 z-[90] -translate-x-1/2">
        <button
          type="button"
          onClick={() => setMinimized(false)}
          className="flex items-center gap-2 rounded-full border border-[#E3A3EF]/30 bg-[#120717]/92 px-4 py-2.5 text-xs font-medium text-white shadow-[0_12px_40px_rgba(122,12,111,0.4)] backdrop-blur-xl hover:bg-[#1E0C26] transition-colors cursor-pointer"
        >
          <Eye className="h-3.5 w-3.5 text-[#E3A3EF]" />
          <span>{locale === 'ar' ? 'إظهار التصاميم المقترحة' : 'Show Creative Directions'}</span>
        </button>
      </div>
    )
  }

  return (
    <Tooltip.Provider delayDuration={180}>
      <motion.div
        dir={locale === 'ar' ? 'rtl' : 'ltr'}
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="fixed bottom-4 left-1/2 z-[90] w-[calc(100%-1.5rem)] max-w-fit -translate-x-1/2"
      >
        <div className="flex flex-wrap sm:flex-nowrap items-center justify-center gap-1.5 rounded-2xl sm:rounded-full border border-[#E3A3EF]/25 bg-[#100614]/94 p-1.5 text-white shadow-[0_20px_60px_rgba(0,0,0,0.6)] backdrop-blur-2xl">
          {/* Mini Brand Logo tag */}
          <div className="hidden md:flex items-center gap-2 px-3 text-[11px] font-medium text-[#D7BFE2] border-e border-white/12">
            <img
              src="/images/top-beauty-logo-dark.png"
              alt="Top Beauty"
              className="h-5 w-5 object-contain"
            />
            <span>{locale === 'ar' ? 'Top Beauty · المقترحات' : 'Top Beauty · Directions'}</span>
          </div>

          {/* 3 Brand-Unified Direction Pills */}
          <div className="flex items-center gap-1">
            {CONCEPTS_META.map((c) => {
              const active = activeConcept === c.id
              const shortLabel =
                c.id === 'noir'
                  ? locale === 'ar'
                    ? '01 أوبسيديان وأوركيد'
                    : '01 Velvet Noir'
                  : c.id === 'botanica'
                    ? locale === 'ar'
                      ? '02 حرير الليلك'
                      : '02 Silk Orchid'
                    : locale === 'ar'
                      ? '03 مختبر الدقة'
                      : '03 Derma Lab'

              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onSelectConcept(c.id)}
                  className={cn(
                    'relative rounded-full px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap',
                    active
                      ? c.id === 'botanica'
                        ? 'text-[#1B081F]'
                        : 'text-white'
                      : 'text-[#CBB8D4] hover:text-white'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="activeConceptPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className={cn(
                        'absolute inset-0 rounded-full',
                        c.id === 'noir' && 'bg-gradient-to-r from-[#7A0C6F] to-[#C814B8]',
                        c.id === 'botanica' && 'bg-gradient-to-r from-[#F4D9FA] to-[#E3A3EF]',
                        c.id === 'clinical' && 'bg-gradient-to-r from-[#231029] via-[#7A0C6F] to-[#E216CF]'
                      )}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <span
                      className="h-2 w-2 rounded-full border border-white/30"
                      style={{ backgroundColor: c.palette[2].hex }}
                    />
                    {shortLabel}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="h-5 w-px bg-white/12 mx-0.5 hidden sm:block" />

          {/* Action utilities */}
          <div className="flex items-center gap-1">
            <Tooltip.Root>
              <Tooltip.Trigger asChild>
                <button
                  type="button"
                  onClick={onOpenCompare}
                  className="flex items-center gap-1.5 rounded-full bg-white/8 px-3 py-2 text-xs font-medium text-white hover:bg-[#7A0C6F]/50 transition-colors cursor-pointer"
                >
                  <LayoutGrid className="h-3.5 w-3.5 text-[#E3A3EF]" />
                  <span className="hidden sm:inline">
                    {locale === 'ar' ? 'مقارنة التوجهات' : 'Compare'}
                  </span>
                </button>
              </Tooltip.Trigger>
              <Tooltip.Portal>
                <Tooltip.Content
                  sideOffset={10}
                  className="z-[120] rounded-lg border border-[#E3A3EF]/25 bg-[#120717] px-3 py-1.5 text-xs text-white shadow-xl"
                >
                  {locale === 'ar' ? 'مقارنة التوجهات الإبداعية الثلاثة' : 'Compare all three creative directions'}
                </Tooltip.Content>
              </Tooltip.Portal>
            </Tooltip.Root>

            <Tooltip.Root>
              <Tooltip.Trigger asChild>
                <button
                  type="button"
                  onClick={onToggleLocale}
                  className="flex items-center gap-1.5 rounded-full bg-white/8 px-3 py-2 text-xs font-semibold text-white hover:bg-[#7A0C6F]/50 transition-colors cursor-pointer"
                >
                  <Globe className="h-3.5 w-3.5 text-[#E3A3EF]" />
                  <span>{locale === 'ar' ? 'EN' : 'عربي'}</span>
                </button>
              </Tooltip.Trigger>
              <Tooltip.Portal>
                <Tooltip.Content
                  sideOffset={10}
                  className="z-[120] rounded-lg border border-[#E3A3EF]/25 bg-[#120717] px-3 py-1.5 text-xs text-white shadow-xl"
                >
                  {locale === 'ar' ? 'التبديل للإنجليزية (LTR)' : 'Switch to Arabic (RTL)'}
                </Tooltip.Content>
              </Tooltip.Portal>
            </Tooltip.Root>

            <Tooltip.Root>
              <Tooltip.Trigger asChild>
                <button
                  type="button"
                  onClick={() => setMinimized(true)}
                  aria-label="Hide navigation bar"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[#BCA6C7] hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                >
                  <EyeOff className="h-3.5 w-3.5" />
                </button>
              </Tooltip.Trigger>
              <Tooltip.Portal>
                <Tooltip.Content
                  sideOffset={10}
                  className="z-[120] rounded-lg border border-[#E3A3EF]/25 bg-[#120717] px-3 py-1.5 text-xs text-white shadow-xl"
                >
                  {locale === 'ar' ? 'إخفاء شريط التنقل' : 'Hide navigation bar'}
                </Tooltip.Content>
              </Tooltip.Portal>
            </Tooltip.Root>
          </div>
        </div>
      </motion.div>
    </Tooltip.Provider>
  )
}
