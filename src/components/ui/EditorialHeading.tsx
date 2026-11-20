import { cn } from '../../lib/utils'
import type { Locale } from '../../types'

interface EditorialHeadingProps {
  locale: Locale
  as?: 'h1' | 'h2' | 'h3'
  before: string
  accent: string
  after?: string
  className?: string
  accentClassName?: string
}

/**
 * Harmonized Bilingual Editorial Heading:
 * - Arabic: Unified IBM Plex Sans Arabic on a single dead-level baseline (`display: inline`,
 *   natural word spacing, balanced line wrapping, generous 1.62 line-height, regal plum highlight).
 * - English: Playfair Display Regular + Playfair Display Italic (`display: inline`, 1.28 line-height).
 * - Places `className` BEFORE line-height classes so `tailwind-merge` never strips line-height.
 */
export function EditorialHeading({
  locale,
  as: Tag = 'h2',
  before,
  accent,
  after,
  className,
  accentClassName,
}: EditorialHeadingProps) {
  const isAr = locale === 'ar'

  const cleanBefore = before ? before.trimEnd() : ''
  const cleanAccent = accent ? accent.trim() : ''
  const cleanAfter = after ? after.trimStart() : ''

  // Add natural single space between pieces unless English em-dash or punctuation attaches directly
  const spaceBeforeAccent =
    cleanBefore && cleanAccent && !cleanBefore.endsWith('—') ? ' ' : ''
  const spaceAfterAccent =
    cleanAccent &&
    cleanAfter &&
    !cleanAccent.endsWith('—') &&
    !cleanAfter.startsWith('.') &&
    !cleanAfter.startsWith('،') &&
    !cleanAfter.startsWith(',')
      ? ' '
      : ''

  return (
    <Tag
      className={cn(
        className,
        isAr
          ? 'editorial-heading-ar font-headline-ar font-semibold text-[#221229] leading-[1.62] text-balance'
          : 'editorial-heading-en font-headline-en font-medium text-[#221229] leading-[1.28] tracking-[-0.01em] text-balance'
      )}
    >
      {cleanBefore && <span>{cleanBefore}</span>}
      {spaceBeforeAccent}
      {cleanAccent && (
        <span
          className={cn(
            isAr
              ? 'font-bold text-[#8B2386]'
              : 'font-headline-en italic font-semibold text-[#8B2386]',
            accentClassName
          )}
        >
          {cleanAccent}
        </span>
      )}
      {spaceAfterAccent}
      {cleanAfter && <span>{cleanAfter}</span>}
    </Tag>
  )
}
