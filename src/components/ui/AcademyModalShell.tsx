import React from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { cn } from '../../lib/utils'
import type { Locale } from '../../types'

interface AcademyModalShellProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  locale: Locale
  badge?: string
  title: string
  description?: string
  maxWidthClass?: string
  children: React.ReactNode
}

export function AcademyModalShell({
  open,
  onOpenChange,
  locale,
  badge,
  title,
  description,
  maxWidthClass = 'max-w-2xl',
  children,
}: AcademyModalShellProps) {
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
                onClick={() => onOpenChange(false)}
                className="fixed inset-0 z-[100] bg-[#221229]/45 backdrop-blur-sm"
              />
            </Dialog.Overlay>

            <Dialog.Content
              asChild
              onEscapeKeyDown={() => onOpenChange(false)}
              onPointerDownOutside={() => onOpenChange(false)}
            >
              <div className="fixed inset-0 z-[101] flex items-end sm:items-center justify-center p-0 sm:p-6 pointer-events-none">
                <motion.div
                  dir={locale === 'ar' ? 'rtl' : 'ltr'}
                  initial={{ opacity: 0, y: 24, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 16, scale: 0.98 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className={cn(
                    'pointer-events-auto relative flex max-h-[92dvh] sm:max-h-[90dvh] w-full flex-col overflow-hidden rounded-t-3xl sm:rounded-3xl border border-[#E6DAE9] bg-white text-[#221229] shadow-[0_24px_70px_rgba(34,18,41,0.18)]',
                    maxWidthClass
                  )}
                >
                  {/* Sticky Non-Scrolling Light Header with Clear Close (X) Button */}
                  <div className="flex shrink-0 items-start justify-between gap-3 border-b border-[#EDE4F1] bg-[#FCF9FD] px-4 py-3.5 sm:px-7 sm:py-5">
                    <div className="min-w-0 flex-1">
                      {badge && (
                        <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-full border border-[#E4D5EA] bg-white px-3 py-0.5 text-[11px] font-bold text-[#7B1E7A]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#8B2386]" />
                          <span className="truncate">{badge}</span>
                        </div>
                      )}
                      <Dialog.Title className="text-base sm:text-xl font-bold leading-relaxed text-[#221229]">
                        {title}
                      </Dialog.Title>
                      {description && (
                        <Dialog.Description className="mt-1 text-xs sm:text-sm text-[#64536E]">
                          {description}
                        </Dialog.Description>
                      )}
                    </div>

                    <Dialog.Close asChild>
                      <button
                        type="button"
                        onClick={() => onOpenChange(false)}
                        aria-label={locale === 'ar' ? 'إغلاق النافذة' : 'Close dialog'}
                        title={locale === 'ar' ? 'إغلاق' : 'Close'}
                        className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#D8C7E2] bg-white px-3.5 text-[#221229] shadow-2xs transition-all hover:border-[#7B1E7A] hover:bg-[#7B1E7A] hover:text-white focus:outline-none focus:ring-2 focus:ring-[#7B1E7A]/30 cursor-pointer"
                      >
                        <X className="h-4 w-4 shrink-0 stroke-[2.5]" />
                        <span className="text-xs font-bold">
                          {locale === 'ar' ? 'إغلاق' : 'Close'}
                        </span>
                      </button>
                    </Dialog.Close>
                  </div>

                  {/* Scrollable Body */}
                  <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-7 sm:py-6">
                    {children}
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
