import { cn } from '../../lib/utils'

interface BrandLogoProps {
  variant?: 'light' | 'dark'
  size?: 'sm' | 'md' | 'lg'
  subtitle?: string
  className?: string
}

export function BrandLogo({
  variant = 'light',
  size = 'md',
  subtitle,
  className,
}: BrandLogoProps) {
  const src =
    variant === 'dark'
      ? '/images/top-beauty-logo-dark.png'
      : '/images/top-beauty-logo.png'

  const sizeClass =
    size === 'sm'
      ? 'h-9 w-9'
      : size === 'lg'
        ? 'h-14 w-14'
        : 'h-11 w-11 sm:h-12 sm:w-12'

  return (
    <div className={cn('inline-flex items-center gap-3', className)}>
      <img
        src={src}
        alt="Top Beauty"
        className={cn(sizeClass, 'object-contain shrink-0 select-none')}
      />
      {subtitle && (
        <div className="hidden sm:block leading-tight">
          <div
            className={cn(
              'text-sm font-bold tracking-[0.14em]',
              variant === 'dark' ? 'text-[#FAF5FC]' : 'text-[#120815]'
            )}
          >
            TOP <span className="text-[#E216CF] font-semibold">BEAUTY</span>
          </div>
          <div
            className={cn(
              'mt-0.5 text-[10px] tracking-[0.14em]',
              variant === 'dark' ? 'text-[#D9B6E4]' : 'text-[#7A0C6F]/80'
            )}
          >
            {subtitle}
          </div>
        </div>
      )}
    </div>
  )
}
