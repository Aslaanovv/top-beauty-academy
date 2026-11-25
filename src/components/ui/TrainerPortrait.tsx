import type { Locale, TrainerItem } from '../../types'
import { cn } from '../../lib/utils'

interface TrainerPortraitProps {
  trainer: TrainerItem
  locale: Locale
  className: string
}

export function TrainerPortrait({ trainer, locale, className }: TrainerPortraitProps) {
  if (trainer.image) {
    return (
      <img
        src={trainer.image}
        alt={trainer.name[locale]}
        loading="lazy"
        decoding="async"
        className={className}
        style={{ objectPosition: trainer.imagePosition || '50% 36%' }}
      />
    )
  }

  return (
    <div
      role="img"
      aria-label={
        locale === 'ar'
          ? `الصورة الرسمية لـ ${trainer.name[locale]} غير معتمدة للنشر حالياً`
          : `Official portrait of ${trainer.name[locale]} is not cleared for publication`
      }
      className={cn(
        'flex flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_top,#fff_0%,#f6edf8_52%,#eadced_100%)] text-center',
        className
      )}
    >
      <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/80 bg-white/80 font-headline-ar text-3xl font-bold text-[#7B1E7A] shadow-sm">
        {trainer.name[locale].trim().slice(0, 1)}
      </span>
      <span className="max-w-[12rem] rounded-full border border-[#E6DAE9] bg-white/90 px-3 py-1 text-[10px] font-bold text-[#6B5A75]">
        {locale === 'ar' ? 'الصورة الرسمية غير معتمدة للنشر حالياً' : 'Official portrait awaiting approval'}
      </span>
    </div>
  )
}
