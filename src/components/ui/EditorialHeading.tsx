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
 * Implements the exact Copywriter Typography & Visual Hierarchy Guideline:
 * - Arabic: Amiri (Regular) for main headline + Aref Ruqaa (Regular) in soft purple (#8B2386) for emphasis
 * - English: Playfair Display (Regular) for main headline + Playfair Display (Italic) in soft purple (#8B2386) for emphasis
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

  return (
    <Tag
      className={cn(
        isAr
          ? 'font-headline-ar font-normal leading-[1.48] text-[#221229]'
          : 'font-headline-en font-normal leading-[1.24] tracking-tight text-[#221229]',
        className
      )}
    >
      {before && <span>{before}</span>}
      {accent && (
        <span
          className={cn(
            isAr
              ? 'font-accent-ar font-normal text-[#8B2386] inline-block mx-1'
              : 'font-headline-en italic font-normal text-[#8B2386]',
            accentClassName
          )}
        >
          {accent}
        </span>
      )}
      {after && <span>{after}</span>}
    </Tag>
  )
}
