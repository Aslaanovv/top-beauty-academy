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
                className="fixed inset-0 z-[100] bg-[#09020F]/75 backdrop-blur-md"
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
                    'pointer-events-auto relative flex max-h-[92dvh] sm:max-h-[90dvh] w-full flex-col overflow-hidden rounded-t-3xl sm:rounded-3xl border border-[#E5D7EC] bg-white text-[#120618] shadow-[0_24px_80px_rgba(9,2,15,0.45)]',
                    maxWidthClass
                  )}
                >
                  {/* Sticky Non-Scrolling Top Header with Unmistakable Close (X) Button */}
                  <div className="flex shrink-0 items-start justify-between gap-3 border-b border-[#EDE3F2] bg-gradient-to-l from-[#FAF4FD] via-white to-[#FAF6FC] px-4 py-3.5 sm:px-7 sm:py-5">
                    <div className="min-w-0 flex-1">
                      {badge && (
                        <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-full border border-[#E216CF]/25 bg-[#7A0C6F]/8 px-3 py-0.5 text-[11px] font-bold text-[#7A0C6F]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#E216CF]" />
                          <span className="truncate">{badge}</span>
                        </div>
                      )}
                      <Dialog.Title className="text-base sm:text-2xl font-bold leading-snug text-[#120618]">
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
                        className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-full border-2 border-[#C8AED8] bg-white px-3 text-[#120618] shadow-sm transition-all hover:border-[#7A0C6F] hover:bg-[#7A0C6F] hover:text-white focus:outline-none focus:ring-2 focus:ring-[#E216CF]/50 cursor-pointer"
                      >
                        <X className="h-4 w-4 shrink-0 stroke-[2.75]" />
                        <span className="text-xs font-bold">
                          {locale === 'ar' ? 'إغلاق' : 'Close'}
                        </span>
                      </button>
                    </Dialog.Close>
                  </div>

                  {/* Scrollable Modal Body */}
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
