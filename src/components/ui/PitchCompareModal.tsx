import * as Dialog from '@radix-ui/react-dialog'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, Layers, Sparkles, X } from 'lucide-react'
import { toast } from 'sonner'
import { CONCEPTS_META } from '../../data/conceptsData'
import { cn } from '../../lib/utils'
import type { ConceptId, Locale } from '../../types'
import { BrandLogo } from './BrandLogo'

interface PitchCompareModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  activeConcept: ConceptId
  onSelectConcept: (id: ConceptId) => void
  locale: Locale
}

export function PitchCompareModal({
  open,
  onOpenChange,
  activeConcept,
  onSelectConcept,
  locale,
}: PitchCompareModalProps) {
  const handlePick = (id: ConceptId, title: string) => {
    onSelectConcept(id)
    onOpenChange(false)
    toast.success(
      locale === 'ar'
        ? `تم الانتقال إلى ${title}`
        : `Now viewing ${title}`
    )
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[110] bg-[#08030B]/80 backdrop-blur-md"
              />
            </Dialog.Overlay>
            <Dialog.Content asChild>
              <div className="fixed inset-0 z-[111] flex items-center justify-center p-4 overflow-y-auto">
                <motion.div
                  dir={locale === 'ar' ? 'rtl' : 'ltr'}
                  initial={{ opacity: 0, y: 24, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 16, scale: 0.97 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="relative my-auto w-full max-w-6xl rounded-3xl border border-[#E3A3EF]/20 bg-[#100714] p-6 sm:p-8 text-white shadow-[0_30px_100px_rgba(122,12,111,0.3)]"
                >
                  <Dialog.Close asChild>
                    <button
                      aria-label="Close comparison"
                      className={cn(
                        'absolute top-6 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 hover:bg-white/15 transition-colors cursor-pointer',
                        locale === 'ar' ? 'left-6' : 'right-6'
                      )}
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </Dialog.Close>

                  <div className="mb-7 flex flex-col sm:flex-row sm:items-center gap-5 max-w-4xl">
                    <BrandLogo variant="dark" size="lg" />
                    <div>
                      <div className="inline-flex items-center gap-2 rounded-full border border-[#E3A3EF]/30 bg-[#7A0C6F]/30 px-3.5 py-1 text-xs font-medium text-[#F0C8FA]">
                        <Layers className="h-3.5 w-3.5 text-[#E216CF]" />
                        <span>
                          {locale === 'ar'
                            ? 'مقترح الهوية الرقمية · مستوحى من شعار Top Beauty'
                            : 'Digital Direction Proposal · Built Around Top Beauty’s Identity'}
                        </span>
                      </div>
                      <Dialog.Title className="mt-2.5 text-2xl sm:text-3xl font-bold tracking-tight">
                        {locale === 'ar'
                          ? '٣ توجهات إبداعية بروح وألوان Top Beauty'
                          : '3 Creative Directions Unified by Top Beauty’s Palette'}
                      </Dialog.Title>
                      <Dialog.Description className="mt-1 text-sm text-[#BCA8C7] leading-relaxed">
                        {locale === 'ar'
                          ? 'جميع الاتجاهات مستلهمة مباشرة من شعاركم وألوان البرقوقي الملكي والليلكي والأسود والأبيض — اختر الاتجاه الأقرب لرؤيتكم أو ادمج عناصر من أكثر من اتجاه.'
                          : 'Every direction is crafted directly from your Royal Plum, Orchid Magenta, Soft Lilac, Obsidian, and Pure White identity—select your preferred vision or combine elements.'}
                      </Dialog.Description>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                    {CONCEPTS_META.map((c) => {
                      const isActive = activeConcept === c.id
                      return (
                        <div
                          key={c.id}
                          className={cn(
                            'flex flex-col justify-between rounded-2xl border p-5 transition-all',
                            isActive
                              ? 'border-[#E3A3EF]/55 bg-gradient-to-b from-[#7A0C6F]/25 to-white/[0.03] shadow-[0_0_45px_rgba(226,22,207,0.16)]'
                              : 'border-white/10 bg-white/[0.025] hover:border-[#E3A3EF]/30'
                          )}
                        >
                          <div className="space-y-4">
                            <div className="flex items-center justify-between">
                              <span className="font-mono-num text-xs font-semibold tracking-widest text-[#B89FC4]">
                                DIRECTION {c.number}
                              </span>
                              {isActive && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-[#E216CF]/20 border border-[#E3A3EF]/35 px-2.5 py-0.5 text-[11px] font-medium text-[#F4D0FC]">
                                  <Sparkles className="h-3 w-3 text-[#E216CF]" />
                                  {locale === 'ar' ? 'المعروض حالياً' : 'Currently Viewing'}
                                </span>
                              )}
                            </div>

                            <div>
                              <h3 className="text-lg font-bold text-white">{c.codeName[locale]}</h3>
                              <p className="mt-1 text-xs text-[#BCA8C7] leading-relaxed">
                                {c.tagline[locale]}
                              </p>
                            </div>

                            {/* Palette swatches */}
                            <div className="flex items-center gap-2 pt-1">
                              {c.palette.map((sw) => (
                                <span
                                  key={sw.hex}
                                  className="h-6 w-6 rounded-full border border-white/25 shadow-sm"
                                  style={{ backgroundColor: sw.hex }}
                                  title={`${sw.name} (${sw.hex})`}
                                />
                              ))}
                              <span className="text-[11px] text-[#9A85A6] ms-1 truncate">
                                {c.typography.split('·')[0]}
                              </span>
                            </div>

                            <div className="space-y-2.5 border-t border-white/10 pt-3.5 text-xs">
                              <div>
                                <div className="text-[11px] text-[#9A85A6]">
                                  {locale === 'ar' ? 'طابع وهوية الاتجاه' : 'Brand Positioning'}
                                </div>
                                <div className="mt-0.5 text-[#EFE4F5] leading-relaxed">
                                  {c.positioning[locale]}
                                </div>
                              </div>
                              <div>
                                <div className="text-[11px] text-[#9A85A6]">
                                  {locale === 'ar' ? 'محاور التجربة الرقمية' : 'Experience Focus'}
                                </div>
                                <div className="mt-0.5 text-[#DFCEE8]">{c.revenueModel[locale]}</div>
                              </div>
                            </div>

                            <ul className="space-y-1.5 border-t border-white/10 pt-3.5">
                              {c.signatureFeatures.map((feat, i) => (
                                <li key={i} className="flex items-start gap-2 text-xs text-[#E4D5EC]">
                                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E216CF]" />
                                  <span>{feat[locale]}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <button
                            type="button"
                            onClick={() => handlePick(c.id, c.codeName[locale])}
                            className={cn(
                              'mt-6 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-xs font-semibold transition-all cursor-pointer',
                              isActive
                                ? 'bg-gradient-to-r from-[#7A0C6F] to-[#E216CF] text-white'
                                : 'bg-white/10 text-white hover:bg-[#7A0C6F]/60'
                            )}
                          >
                            <span>
                              {isActive
                                ? locale === 'ar'
                                  ? 'متابعة التصفح'
                                  : 'Continue Viewing'
                                : locale === 'ar'
                                  ? 'تصفح هذا التوجه'
                                  : 'Explore This Direction'}
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      )
                    })}
                  </div>
                </motion.div>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  )
}
