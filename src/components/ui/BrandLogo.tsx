import { cn } from '../../lib/utils'

interface BrandLogoProps {
  variant?: 'light' | 'dark'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  subtitle?: string
  showText?: boolean
  className?: string
}

export function BrandLogo({
  variant = 'light',
  size = 'md',
  subtitle,
  showText = false,
  className,
}: BrandLogoProps) {
  const src =
    variant === 'dark'
      ? '/images/top-beauty-logo-dark.png'
      : '/images/top-beauty-logo.png'

  const sizeClass =
    size === 'sm'
      ? 'h-9 w-auto'
      : size === 'lg'
        ? 'h-14 sm:h-16 w-auto'
        : size === 'xl'
          ? 'h-20 sm:h-24 w-auto'
          : 'h-11 sm:h-12 w-auto'

  return (
    <div className={cn('inline-flex items-center gap-3', className)}>
      <img
        src={src}
        alt="Top Beauty | توب بيوتي"
        className={cn(sizeClass, 'object-contain shrink-0 select-none')}
      />
      {(subtitle || showText) && (
        <div
          className={cn(
            'hidden sm:block leading-normal border-s ps-3',
            variant === 'dark' ? 'border-white/15' : 'border-[#E8DCEB]'
          )}
        >
          <div
            className={cn(
              'text-xs font-bold tracking-wider',
              variant === 'dark' ? 'text-[#FAF5FC]' : 'text-[#221229]'
            )}
          >
            توب بيوتي · TOP BEAUTY
          </div>
          {subtitle && (
            <div
              className={cn(
                'mt-0.5 text-[10px] font-medium tracking-wide',
                variant === 'dark' ? 'text-[#D6B8E2]' : 'text-[#7B1E7A]'
              )}
            >
              {subtitle}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
