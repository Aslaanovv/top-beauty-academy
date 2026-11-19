import React, { useRef, useState } from 'react'
import { MoveHorizontal } from 'lucide-react'
import type { Locale } from '../../types'

interface BeforeAfterSliderProps {
  imageSrc: string
  locale: Locale
}

export function BeforeAfterSlider({ imageSrc, locale }: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState(54)
  const [isDragging, setIsDragging] = useState(false)

  const updatePosition = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return
    const pct = ((clientX - rect.left) / rect.width) * 100
    setPosition(Math.max(8, Math.min(92, pct)))
  }

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true)
    e.currentTarget.setPointerCapture(e.pointerId)
    updatePosition(e.clientX)
  }

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return
    updatePosition(e.clientX)
  }

  const onPointerUp = () => {
    setIsDragging(false)
  }

  return (
    <div
      ref={containerRef}
      dir="ltr"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      className="relative aspect-[4/3.6] w-full select-none overflow-hidden rounded-2xl border border-[#E3A3EF]/25 bg-[#110815] cursor-ew-resize touch-none shadow-[0_30px_90px_rgba(122,12,111,0.28)]"
    >
      {/* AFTER LAYER (Luminous Hydrated Radiance) */}
      <img
        src={imageSrc}
        alt="After Top Beauty Luminosity Ritual"
        draggable={false}
        className="h-full w-full object-cover object-top brightness-[1.06] contrast-[1.04] saturate-[1.06]"
      />

      {/* BEFORE LAYER (Muted fatigued skin tone grade for realistic optical comparison) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          src={imageSrc}
          alt="Before Luminosity Ritual"
          draggable={false}
          className="h-full w-full object-cover object-top brightness-[0.86] contrast-[0.9] saturate-[0.65] sepia-[0.12]"
        />
        <div className="absolute inset-0 bg-[#140A18]/22" />
      </div>

      {/* Labels */}
      <div className="pointer-events-none absolute top-4 left-4 rounded-full border border-white/15 bg-black/60 px-3.5 py-1.5 text-[11px] font-medium tracking-wider text-white/80 backdrop-blur-md">
        {locale === 'ar' ? 'قبل الجلسة · بشرة مجهدة' : 'BEFORE · FATIGUED SKIN'}
      </div>
      <div className="pointer-events-none absolute top-4 right-4 rounded-full border border-[#E3A3EF]/45 bg-[#7A0C6F]/55 px-3.5 py-1.5 text-[11px] font-medium tracking-wider text-[#FAF4FC] backdrop-blur-md">
        {locale === 'ar' ? 'بعد إكسير الأوركيد · إشراقة فورية' : 'AFTER · ORCHID LUMINOSITY'}
      </div>

      {/* Divider line & draggable crystal handle */}
      <div
        className="pointer-events-none absolute inset-y-0 z-20 w-[2px] bg-gradient-to-b from-transparent via-[#E216CF] to-transparent"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#E3A3EF]/80 bg-[#120717]/90 text-[#F2C9FA] shadow-[0_0_28px_rgba(226,22,207,0.55)] backdrop-blur-md">
          <MoveHorizontal className="h-4 w-4" />
        </div>
      </div>

      {/* Bottom hint */}
      <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-white/15 bg-black/55 px-3.5 py-1 text-[11px] text-white/80 backdrop-blur-md">
        {locale === 'ar' ? 'اسحبي المؤشر للمقارنة' : 'Drag slider to reveal radiance'}
      </div>
    </div>
  )
}
