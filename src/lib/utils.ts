import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatSAR(amount: number, locale: 'ar' | 'en'): string {
  const formatted = new Intl.NumberFormat(locale === 'ar' ? 'ar-SA' : 'en-US').format(amount)
  return locale === 'ar' ? `${formatted} ر.س` : `SAR ${formatted}`
}
