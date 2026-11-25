import type { Locale, TrainerItem } from '../../types'
import { cn } from '../../lib/utils'

interface TrainerPhotoProps {
  trainer: TrainerItem
  locale: Locale
  className: string
}

/**
 * Compact trainer photo for cards: real portrait when published, otherwise a
 * soft monogram tile so layouts hold until photos are approved.
 */
export function TrainerPhoto({ trainer, locale, className }: TrainerPhotoProps) {
  if (trainer.image) {
    return (
      <img
        src={trainer.image}
        alt={trainer.name[locale]}
        loading="lazy"
        decoding="async"
        className={className}
        style={{ objectPosition: trainer.imagePosition || '50% 30%' }}
      />
    )
  }

  return (
    <div
      role="img"
      aria-label={trainer.name[locale]}
      className={cn(
        'flex items-center justify-center bg-[radial-gradient(circle_at_top,#fff_0%,#f6edf8_52%,#eadced_100%)]',
        className
      )}
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/80 bg-white/80 font-headline-ar text-2xl font-bold text-[#7B1E7A] shadow-sm">
        {trainer.name.ar.trim().slice(0, 1)}
      </span>
    </div>
  )
}
