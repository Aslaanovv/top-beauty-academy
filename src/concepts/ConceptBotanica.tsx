import { useCallback, useMemo, useState } from 'react'
import * as Accordion from '@radix-ui/react-accordion'
import * as Dialog from '@radix-ui/react-dialog'
import useEmblaCarousel from 'embla-carousel-react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Droplets,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Sun,
  Trash2,
  X,
} from 'lucide-react'
import { toast } from 'sonner'
import { BrandLogo } from '../components/ui/BrandLogo'
import {
  BOTANICA_PRODUCTS,
  BOTANICA_REVIEWS,
  SAUDI_BRANCHES,
} from '../data/conceptsData'
import { cn, formatSAR } from '../lib/utils'
import type { ApothecaryProduct, BookingPrefill, Locale } from '../types'

interface ConceptProps {
  locale: Locale
  onOpenBooking: (prefill?: BookingPrefill) => void
}

const INTENTIONS = [
  {
    id: 'calm',
    label: { ar: 'السكينة وتوازن الحواس', en: 'Silk Calm & Sensory Reset' },
    desc: { ar: 'تدليك بطيء + عطور الأوركيد + موسيقى هادئة', en: 'Slow rhythmic massage + orchid aromatherapy' },
    basePrice: 680,
  },
  {
    id: 'glow',
    label: { ar: 'إشراقة حرير الليلك', en: 'Silk Lilac Glass-Skin Glow' },
    desc: { ar: 'تقشير لؤلؤي + سيروم الأوركيد + ماسك مهدئ', en: 'Pearl polish + orchid serum + soothing mask' },
    basePrice: 790,
  },
  {
    id: 'detox',
    label: { ar: 'ديتوكس وتجديد الطاقة', en: 'Thermal Detox & Renewal' },
    desc: { ar: 'بخار الورد الطائفي + تصريف لمفاوي + حمام دافئ', en: 'Taif rose steam + lymphatic release + stone soak' },
    basePrice: 860,
  },
]

const DURATIONS = [
  { mins: 60, delta: 0, label: { ar: '٦٠ دقيقة', en: '60 Min' } },
  { mins: 90, delta: 240, label: { ar: '٩٠ دقيقة', en: '90 Min' } },
  { mins: 120, delta: 460, label: { ar: '١٢٠ دقيقة', en: '120 Min' } },
]

const INFUSIONS = [
  { id: 'orchid', label: { ar: 'زيت الأوركيد الملكي الدافئ', en: 'Warm Royal Orchid Essential Oil' }, price: 120 },
  { id: 'taif', label: { ar: 'تقطير الورد الطائفي والليلك', en: 'Taif Rose & Lilac Hydrosol Mist' }, price: 95 },
  { id: 'pearl', label: { ar: 'قناع اللؤلؤ الأبيض المنقي', en: 'White Pearl Clarifying Body Wrap' }, price: 180 },
  { id: 'herbs', label: { ar: 'كمادات اللافندر والبابونج الدافئة', en: 'Warm Lavender & Chamomile Compresses' }, price: 140 },
]

const FAQS = [
  {
    id: 'f1',
    q: { ar: 'هل جميع منتجات Top Beauty طبيعية ومناسبة للبشرة الحساسة؟', en: 'Are all Top Beauty formulas clean and safe for sensitive skin?' },
    a: {
      ar: 'نعم، تركيباتنا خالية تماماً من البارابين والسيليكون والعطور الصناعية، ومختبرة جلدياً لتلائم البشرة الحساسة ومناخ المملكة الجاف.',
      en: 'Yes. Every formulation is 100% free from parabens, silicones, and harsh irritants—dermatologist-tested specifically for dry climates and reactive barriers.',
    },
  },
  {
    id: 'f2',
    q: { ar: 'كم يستغرق توصيل طلبات المتجر داخل الرياض ومدن المملكة؟', en: 'How fast is Apothecary delivery across Riyadh and Saudi Arabia?' },
    a: {
      ar: 'توصيل في نفس اليوم داخل الرياض خلال ٣ ساعات بتغليف مبرد يحفظ فعالية المستخلصات، و ٢٤-٤٨ ساعة لبقية مدن المملكة، وشحن مجاني للطلبات فوق ٤٥٠ ر.س.',
      en: 'Same-day temperature-controlled courier within 3 hours across Riyadh, and 24–48 hours nationwide across KSA. Complimentary shipping on orders over SAR 450.',
    },
  },
  {
    id: 'f3',
    q: { ar: 'هل يمكنني حجز الواحة لتجربة خاصة مع الصديقات أو العائلة؟', en: 'Can I reserve a private sanctuary wing for family or bridal gatherings?' },
    a: {
      ar: 'بالتأكيد، نوفر حجز "الجناح الخاص" الذي يستوعب حتى ٦ ضيفات مع ضيافة شاي الورد العضوي وتصميم طقس مخصص لكل ضيفة.',
      en: 'Absolutely. Our Private Sanctuary booking hosts up to 6 guests with artisanal floral hospitality and individualized rituals for each guest.',
    },
  },
]

export function ConceptBotanica({ locale, onOpenBooking }: ConceptProps) {
  const [intentionId, setIntentionId] = useState(INTENTIONS[0].id)
  const [durationMins, setDurationMins] = useState(90)
  const [selectedInfusions, setSelectedInfusions] = useState<string[]>(['orchid', 'taif'])

  const [cart, setCart] = useState<Array<{ product: ApothecaryProduct; qty: number }>>([
    { product: BOTANICA_PRODUCTS[0], qty: 1 },
  ])
  const [cartOpen, setCartOpen] = useState(false)

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    direction: locale === 'ar' ? 'rtl' : 'ltr',
    align: 'start',
  })

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])

  const ArrowDir = locale === 'ar' ? ArrowLeft : ArrowRight

  const toggleInfusion = (id: string) => {
    setSelectedInfusions((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const ritualTotal = useMemo(() => {
    const intention = INTENTIONS.find((i) => i.id === intentionId) || INTENTIONS[0]
    const dur = DURATIONS.find((d) => d.mins === durationMins) || DURATIONS[1]
    const infSum = INFUSIONS.filter((inf) => selectedInfusions.includes(inf.id)).reduce(
      (acc, cur) => acc + cur.price,
      0
    )
    return intention.basePrice + dur.delta + infSum
  }, [intentionId, durationMins, selectedInfusions])

  const selectedIntention = INTENTIONS.find((i) => i.id === intentionId) || INTENTIONS[0]

  const addToCart = (product: ApothecaryProduct) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, qty: item.qty + 1 } : item
        )
      }
      return [...prev, { product, qty: 1 }]
    })
    toast.success(
      locale === 'ar'
        ? `تمت إضافة "${product.name.ar}" إلى حقيبة التسوق`
        : `Added "${product.name.en}" to your apothecary bag`
    )
  }

  const updateQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    )
  }

  const cartCount = cart.reduce((acc, i) => acc + i.qty, 0)
  const cartSubtotal = cart.reduce((acc, i) => acc + i.product.price * i.qty, 0)
  const freeShippingThreshold = 450
  const shippingProgress = Math.min(100, Math.round((cartSubtotal / freeShippingThreshold) * 100))

  return (
    <div
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-[#FCF8FE] text-[#1A0D20] font-botanica-sans selection:bg-[#E3A3EF]/35"
    >
      {/* SERENE PEARL-LILAC NAVIGATION WITH REAL TOP BEAUTY LOGO */}
      <header className="sticky top-0 z-50 border-b border-[#7A0C6F]/10 bg-[#FCF8FE]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 py-3.5">
          <a href="#botanica-top" className="focus:outline-none">
            <BrandLogo
              variant="light"
              size="md"
              subtitle={locale === 'ar' ? 'واحة الجمال والعافية' : 'SILK ORCHID SANCTUARY'}
            />
          </a>

          <nav className="hidden lg:flex items-center gap-8 text-xs font-medium text-[#5A4563]">
            <a href="#botanica-builder" className="hover:text-[#7A0C6F] transition-colors">
              {locale === 'ar' ? 'صمّم طقسك الخاص' : 'Ritual Builder'}
            </a>
            <a href="#botanica-shop" className="hover:text-[#7A0C6F] transition-colors">
              {locale === 'ar' ? 'متجر العناية' : 'Beauty Apothecary'}
            </a>
            <a href="#botanica-sanctuary" className="hover:text-[#7A0C6F] transition-colors">
              {locale === 'ar' ? 'الواحة والفلسفة' : 'The Sanctuary'}
            </a>
            <a href="#botanica-stories" className="hover:text-[#7A0C6F] transition-colors">
              {locale === 'ar' ? 'تجارب الضيوف' : 'Guest Stories'}
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative flex items-center gap-2 rounded-full border border-[#7A0C6F]/18 bg-white px-4 py-2 text-xs font-medium text-[#7A0C6F] hover:border-[#7A0C6F]/45 transition-colors cursor-pointer shadow-xs"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">{locale === 'ar' ? 'الحقيبة' : 'Bag'}</span>
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-gradient-to-r from-[#7A0C6F] to-[#E216CF] px-1 text-[10px] font-bold text-white font-mono-num">
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() =>
                onOpenBooking({
                  service: selectedIntention.label[locale],
                  price: ritualTotal,
                })
              }
              className="rounded-full bg-[#7A0C6F] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#5E0856] transition-colors shadow-[0_8px_22px_rgba(122,12,111,0.24)] cursor-pointer"
            >
              {locale === 'ar' ? 'حجز زيارة' : 'Book Visit'}
            </button>
          </div>
        </div>
      </header>

      {/* SUN-DRENCHED PEARL & SOFT LILAC ORCHID HERO */}
      <section id="botanica-top" className="relative overflow-hidden py-14 sm:py-20 lg:py-24">
        {/* Soft lilac silk wash inspired by logo ribbon */}
        <div className="pointer-events-none absolute -top-32 end-0 h-[460px] w-[460px] rounded-full bg-[#E3A3EF]/22 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12 items-center gap-12 px-5 sm:px-8">
          <div className="lg:col-span-6 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#E3A3EF]/60 bg-[#F5E9FA] px-4 py-1.5 text-xs font-medium text-[#7A0C6F]"
            >
              <Sun className="h-3.5 w-3.5 text-[#E216CF]" />
              <span>
                {locale === 'ar'
                  ? 'عافية مشرقة وجمال حريري · الرياض · جدة · الخبر'
                  : 'Luminous Wellness & Clean Skincare · Riyadh · Jeddah · Khobar'}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="font-botanica-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.15] text-[#1A0D20]"
            >
              {locale === 'ar' ? (
                <>
                  حيث يلتقي صفاء الروح
                  <span className="block text-transparent bg-clip-text bg-gradient-to-l from-[#7A0C6F] to-[#E216CF] mt-1">
                    بإشراقة الجمال الحريري.
                  </span>
                </>
              ) : (
                <>
                  Where Quiet Stillness
                  <span className="block italic text-transparent bg-clip-text bg-gradient-to-r from-[#7A0C6F] to-[#E216CF]">
                    Meets Silk Radiance.
                  </span>
                </>
              )}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16 }}
              className="max-w-xl text-base leading-relaxed text-[#624E6C]"
            >
              {locale === 'ar'
                ? 'ملاذ متكامل للجمال والصحة النفسية والجسدية — نجمع بين طقوس السبا الهادئة المصممة حسب مزاجك، وخط منتجات Top Beauty النقية بعبوات البرقوق واللؤلؤ.'
                : 'A luminous sanctuary for holistic beauty and calm—uniting custom thermal spa rituals with Top Beauty’s clean-formula apothecary in signature plum glass.'}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24 }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <a
                href="#botanica-builder"
                className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#7A0C6F] to-[#B813A9] px-7 py-4 text-sm font-medium text-white shadow-[0_14px_34px_rgba(122,12,111,0.28)] hover:brightness-110 transition-all"
              >
                <span>{locale === 'ar' ? 'صمّم طقس العافية الخاص بك' : 'Curate Your Own Ritual'}</span>
                <ArrowDir className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </a>
              <a
                href="#botanica-shop"
                className="inline-flex items-center gap-2 rounded-full border border-[#7A0C6F]/25 bg-white px-7 py-4 text-sm font-medium text-[#7A0C6F] hover:bg-[#F7EEFB] transition-all"
              >
                <span>{locale === 'ar' ? 'تسوق منتجات Top Beauty' : 'Shop Beauty Apothecary'}</span>
              </a>
            </motion.div>

            {/* Trust Pillars */}
            <div className="grid grid-cols-3 gap-4 border-t border-[#7A0C6F]/12 pt-7">
              <div>
                <div className="font-botanica-display text-2xl sm:text-3xl font-semibold text-[#7A0C6F]">
                  100%
                </div>
                <div className="mt-0.5 text-xs text-[#6E5A78]">
                  {locale === 'ar' ? 'تركيبات نقية معتمدة' : 'Clean Botanicals'}
                </div>
              </div>
              <div>
                <div className="font-botanica-display text-2xl sm:text-3xl font-semibold text-[#7A0C6F]">
                  3h
                </div>
                <div className="mt-0.5 text-xs text-[#6E5A78]">
                  {locale === 'ar' ? 'توصيل مبرد داخل الرياض' : 'Riyadh Express Drop'}
                </div>
              </div>
              <div>
                <div className="font-botanica-display text-2xl sm:text-3xl font-semibold text-[#7A0C6F]">
                  4× 0%
                </div>
                <div className="mt-0.5 text-xs text-[#6E5A78]">
                  {locale === 'ar' ? 'تقسيط تمارا وتابي' : 'Tamara & Tabby Split'}
                </div>
              </div>
            </div>
          </div>

          {/* Sculptural Arched Hero Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div className="overflow-hidden rounded-t-[260px] rounded-b-[32px] border border-[#E3A3EF]/45 bg-[#F4E8F8] shadow-[0_32px_90px_rgba(122,12,111,0.14)] aspect-[4/4.6]">
                <img
                  src="/images/orchid-hero.jpg"
                  alt="Top Beauty Silk Orchid Sanctuary"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              {/* Floating pearl card 1 */}
              <div className="absolute -bottom-5 start-4 sm:start-6 rounded-2xl border border-[#E3A3EF]/50 bg-white/95 p-4 shadow-xl backdrop-blur-md max-w-[235px]">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#7A0C6F]">
                  <Droplets className="h-4 w-4 text-[#E216CF]" />
                  <span>{locale === 'ar' ? 'واحة المياه الحرارية' : 'Thermal Orchid Pool'}</span>
                </div>
                <p className="mt-1 text-[11px] text-[#6E5A78] leading-relaxed">
                  {locale === 'ar'
                    ? 'مياه غنية بالمغنيسيوم بدرجة حرارة ٣٧°م لتجديد عميق وهدوء تام.'
                    : 'Magnesium-infused 37°C quiet waters for cellular recovery.'}
                </p>
              </div>

              {/* Floating pill 2 */}
              <div className="hidden sm:flex absolute top-12 -end-3 items-center gap-2.5 rounded-full border border-[#E3A3EF]/50 bg-white/95 px-4 py-2.5 shadow-lg backdrop-blur-md">
                <span className="h-2.5 w-2.5 rounded-full bg-[#E216CF]" />
                <span className="text-xs font-medium text-[#1A0D20]">
                  {locale === 'ar' ? 'الرياض · جدة · الخبر' : 'Riyadh · Jeddah · Khobar'}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* INTERACTIVE RITUAL BUILDER */}
      <section
        id="botanica-builder"
        className="border-y border-[#7A0C6F]/10 bg-[#F5EBFA]/70 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#E216CF] uppercase">
              {locale === 'ar' ? 'أداة تفاعلية حصرية' : 'BESPOKE WELLNESS CONFIGURATOR'}
            </div>
            <h2 className="mt-2.5 font-botanica-display text-3xl sm:text-5xl text-[#1A0D20]">
              {locale === 'ar' ? 'صمّم طقس العافية على مقاس مزاجك' : 'Curate Your Personal Ritual'}
            </h2>
            <p className="mt-3 text-sm text-[#624E6C] leading-relaxed">
              {locale === 'ar'
                ? 'اختر نية الجلسة، المدة المناسبة، والإضافات العطرية المختارة — وسنجهز جناحك الدافئ وزيوتك قبل وصولك.'
                : 'Select your intention, session duration, and botanical infusions—your suite and warm oils will be blended before arrival.'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Builder Controls */}
            <div className="lg:col-span-7 space-y-8 rounded-3xl border border-[#E3A3EF]/40 bg-white p-6 sm:p-8 shadow-sm">
              {/* Step 1 */}
              <div>
                <div className="text-xs font-semibold text-[#7A0C6F] mb-3">
                  {locale === 'ar' ? '١. ما الذي يحتاجه جسمك وبشرتك اليوم؟' : '01. Choose Your Intention'}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {INTENTIONS.map((item) => {
                    const active = intentionId === item.id
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setIntentionId(item.id)}
                        className={cn(
                          'rounded-2xl border p-4 text-start transition-all cursor-pointer',
                          active
                            ? 'border-[#7A0C6F] bg-[#7A0C6F] text-white shadow-md'
                            : 'border-[#E9DAF0] bg-[#FCF8FE] text-[#1A0D20] hover:border-[#7A0C6F]/45'
                        )}
                      >
                        <div className="text-sm font-semibold leading-snug">{item.label[locale]}</div>
                        <div
                          className={cn(
                            'mt-1.5 text-[11px] leading-relaxed',
                            active ? 'text-[#F0D6F8]' : 'text-[#6E5A78]'
                          )}
                        >
                          {item.desc[locale]}
                        </div>
                        <div
                          className={cn(
                            'mt-3 font-mono-num text-xs font-semibold',
                            active ? 'text-[#F5C5FA]' : 'text-[#E216CF]'
                          )}
                        >
                          {formatSAR(item.basePrice, locale)}
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Step 2 */}
              <div>
                <div className="text-xs font-semibold text-[#7A0C6F] mb-3">
                  {locale === 'ar' ? '٢. اختر إيقاع ومدة الجلسة' : '02. Select Session Duration'}
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {DURATIONS.map((d) => {
                    const active = durationMins === d.mins
                    return (
                      <button
                        key={d.mins}
                        type="button"
                        onClick={() => setDurationMins(d.mins)}
                        className={cn(
                          'rounded-2xl border py-3.5 px-3 text-center transition-all cursor-pointer',
                          active
                            ? 'border-[#E216CF] bg-[#F8E7FD] text-[#7A0C6F] font-semibold'
                            : 'border-[#E9DAF0] bg-white text-[#624E6C] hover:border-[#7A0C6F]/40'
                        )}
                      >
                        <div className="text-sm">{d.label[locale]}</div>
                        <div className="mt-0.5 text-[11px] text-[#7A0C6F]/80 font-mono-num">
                          {d.delta === 0
                            ? locale === 'ar'
                              ? 'قياسي'
                              : 'Standard'
                            : `+${formatSAR(d.delta, locale)}`}
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Step 3 */}
              <div>
                <div className="text-xs font-semibold text-[#7A0C6F] mb-3">
                  {locale === 'ar' ? '٣. إضافات الزيوت والمستخلصات الفاخرة' : '03. Signature Infusions & Enhancements'}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {INFUSIONS.map((inf) => {
                    const checked = selectedInfusions.includes(inf.id)
                    return (
                      <button
                        key={inf.id}
                        type="button"
                        onClick={() => toggleInfusion(inf.id)}
                        className={cn(
                          'flex items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-start transition-all cursor-pointer',
                          checked
                            ? 'border-[#7A0C6F] bg-[#F7ECFC]'
                            : 'border-[#E9DAF0] bg-white hover:border-[#7A0C6F]/35'
                        )}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={cn(
                              'flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors',
                              checked
                                ? 'border-[#7A0C6F] bg-[#7A0C6F] text-white'
                                : 'border-[#D7C2E0] bg-white'
                            )}
                          >
                            {checked && <Check className="h-3.5 w-3.5" />}
                          </span>
                          <span className="text-xs font-medium text-[#1A0D20]">{inf.label[locale]}</span>
                        </div>
                        <span className="font-mono-num text-xs font-semibold text-[#E216CF] shrink-0">
                          +{inf.price}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Live Sticky Ritual Receipt — Deep Royal Plum */}
            <div className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-[#4D0646] via-[#7A0C6F] to-[#28062B] p-7 sm:p-8 text-white shadow-[0_24px_65px_rgba(122,12,111,0.3)]">
              <div className="flex items-center justify-between border-b border-white/15 pb-5">
                <div>
                  <div className="text-[11px] uppercase tracking-[0.2em] text-[#E3A3EF]">
                    {locale === 'ar' ? 'ملخص طقسك المخصص' : 'YOUR CURATED RITUAL'}
                  </div>
                  <h3 className="mt-1 font-botanica-display text-2xl">
                    {selectedIntention.label[locale]}
                  </h3>
                </div>
                <Sparkles className="h-5 w-5 text-[#E3A3EF]" />
              </div>

              <div className="my-6 space-y-3 text-xs text-[#EAD6F2]">
                <div className="flex justify-between">
                  <span>{locale === 'ar' ? 'مدة الجلسة' : 'Session Duration'}</span>
                  <span className="font-semibold text-white">
                    {durationMins} {locale === 'ar' ? 'دقيقة' : 'Minutes'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>{locale === 'ar' ? 'المستخلصات المضافة' : 'Botanical Infusions'}</span>
                  <span className="font-semibold text-white">
                    {selectedInfusions.length === 0
                      ? locale === 'ar'
                        ? 'التركيبة الأساسية'
                        : 'Signature Base'
                      : `${selectedInfusions.length} ${locale === 'ar' ? 'إضافات مختارة' : 'selected'}`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>{locale === 'ar' ? 'ضيافة الواحة' : 'Sanctuary Hospitality'}</span>
                  <span className="text-[#F4C4FB]">
                    {locale === 'ar' ? 'شاي الورد والليلك · مجاناً' : 'Taif Rose Tea · Included'}
                  </span>
                </div>
              </div>

              <div className="rounded-2xl bg-white/[0.1] p-5 backdrop-blur-sm">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs text-[#EAD6F2]">
                    {locale === 'ar' ? 'الإجمالي الشامل للضريبة' : 'Total (Incl. 15% VAT)'}
                  </span>
                  <motion.span
                    key={ritualTotal}
                    initial={{ scale: 0.92, opacity: 0.6 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="font-mono-num text-3xl font-bold text-white"
                  >
                    {formatSAR(ritualTotal, locale)}
                  </motion.span>
                </div>
                <div className="mt-2 flex items-center justify-between text-[11px] text-[#EAD6F2]">
                  <span>
                    {locale === 'ar'
                      ? `أو قسّمها على ٤ دفعات بقيمة ${Math.round(ritualTotal / 4)} ر.س`
                      : `Or 4 interest-free payments of SAR ${Math.round(ritualTotal / 4)}`}
                  </span>
                  <span className="rounded-md bg-white/15 px-2 py-0.5 font-semibold text-white">
                    tamara · tabby
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenBooking({
                    service: `${selectedIntention.label[locale]} (${durationMins} ${locale === 'ar' ? 'د' : 'min'})`,
                    price: ritualTotal,
                  })
                }
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-white py-4 text-sm font-semibold text-[#7A0C6F] hover:bg-[#FCF5FF] transition-colors cursor-pointer"
              >
                <span>{locale === 'ar' ? 'احجز هذا الطقس الآن' : 'Reserve This Custom Ritual'}</span>
                <ArrowDir className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* TOP BEAUTY CLEAN APOTHECARY SHOP */}
      <section id="botanica-shop" className="mx-auto max-w-7xl px-5 sm:px-8 py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-xs font-semibold tracking-[0.2em] text-[#E216CF] uppercase">
              {locale === 'ar' ? 'متجر Top Beauty الإلكتروني' : 'TOP BEAUTY APOTHECARY'}
            </div>
            <h2 className="mt-2 font-botanica-display text-3xl sm:text-5xl text-[#1A0D20]">
              {locale === 'ar' ? 'تركيبات نقية تُكمل طقسك في المنزل' : 'Signature Plum-Glass Skincare'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="inline-flex items-center gap-2 self-start rounded-full border border-[#7A0C6F]/25 bg-white px-5 py-2.5 text-xs font-semibold text-[#7A0C6F] hover:bg-[#7A0C6F] hover:text-white transition-colors cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>
              {locale === 'ar'
                ? `عرض حقيبة التسوق (${cartCount})`
                : `View Shopping Bag (${cartCount})`}
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BOTANICA_PRODUCTS.map((product) => (
            <motion.div
              key={product.id}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E3A3EF]/35 bg-white shadow-sm hover:shadow-[0_18px_45px_rgba(122,12,111,0.12)] transition-shadow"
            >
              <div>
                <div className="relative aspect-[4/3.6] overflow-hidden bg-[#F5EBFA]">
                  <img
                    src={product.image}
                    alt={product.name[locale]}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-3.5 start-3.5 rounded-full bg-white/92 px-3 py-1 text-[11px] font-medium text-[#7A0C6F] backdrop-blur-sm">
                    {product.tag[locale]}
                  </span>
                  <span className="absolute bottom-3 end-3 rounded-full bg-[#1A0D20]/75 px-2.5 py-0.5 text-[10px] font-mono-num text-white backdrop-blur-sm">
                    {product.volume}
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="text-base font-semibold text-[#1A0D20] leading-snug">
                    {product.name[locale]}
                  </h3>
                  <p className="mt-1 text-xs text-[#6E5A78]">{product.subtitle[locale]}</p>
                  <p className="mt-3 text-[11px] text-[#8B7695] border-t border-[#7A0C6F]/10 pt-3">
                    {product.ingredients[locale]}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between px-5 pb-5 pt-1">
                <div>
                  <div className="font-mono-num text-lg font-bold text-[#7A0C6F]">
                    {formatSAR(product.price, locale)}
                  </div>
                  <div className="text-[10px] text-[#8B7695]">
                    {locale === 'ar'
                      ? `٤ × ${Math.round(product.price / 4)} ر.س`
                      : `4 × SAR ${Math.round(product.price / 4)}`}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => addToCart(product)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#7A0C6F] px-4 py-2.5 text-xs font-medium text-white hover:bg-[#E216CF] transition-colors cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>{locale === 'ar' ? 'أضف' : 'Add'}</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SANCTUARY SPACES + RADIX ACCORDION FAQ */}
      <section id="botanica-sanctuary" className="mx-auto max-w-7xl px-5 sm:px-8 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 overflow-hidden rounded-[2rem] border border-[#E3A3EF]/40 shadow-xl">
            <img
              src="/images/orchid-spa.jpg"
              alt="Top Beauty Silk Orchid Ritual Room"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="text-xs font-semibold tracking-[0.2em] text-[#E216CF] uppercase">
                {locale === 'ar' ? 'فلسفة المكان' : 'SANCTUARY PHILOSOPHY'}
              </div>
              <h2 className="mt-2 font-botanica-display text-3xl sm:text-4xl text-[#1A0D20]">
                {locale === 'ar' ? 'أسئلة شائعة قبل زيارتك الأولى' : 'Thoughtful Details Before You Arrive'}
              </h2>
            </div>

            <Accordion.Root type="single" collapsible defaultValue="f1" className="space-y-3">
              {FAQS.map((faq) => (
                <Accordion.Item
                  key={faq.id}
                  value={faq.id}
                  className="overflow-hidden rounded-2xl border border-[#E3A3EF]/40 bg-white"
                >
                  <Accordion.Header>
                    <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-start text-sm font-semibold text-[#1A0D20] cursor-pointer">
                      <span>{faq.q[locale]}</span>
                      <ChevronDown className="h-4 w-4 shrink-0 text-[#E216CF] transition-transform duration-300 group-data-[state=open]:rotate-180" />
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="radix-accordion-content overflow-hidden">
                    <div className="px-5 pb-5 text-xs sm:text-sm leading-relaxed text-[#624E6C]">
                      {faq.a[locale]}
                    </div>
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </div>
        </div>
      </section>

      {/* GUEST REFLECTIONS CAROUSEL */}
      <section
        id="botanica-stories"
        className="border-t border-[#7A0C6F]/10 bg-[#F5EBFA]/70 py-20"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex items-end justify-between gap-4 mb-10">
            <div>
              <div className="text-xs font-semibold tracking-[0.2em] text-[#E216CF] uppercase">
                {locale === 'ar' ? 'انطباعات ضيوفنا' : 'GUEST REFLECTIONS'}
              </div>
              <h2 className="mt-2 font-botanica-display text-3xl sm:text-4xl text-[#1A0D20]">
                {locale === 'ar' ? 'قصص هدوء وإشراقة من قلب المملكة' : 'Stories of Calm Across Saudi Arabia'}
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={scrollPrev}
                aria-label="Previous"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#7A0C6F]/25 bg-white text-[#7A0C6F] hover:bg-[#7A0C6F] hover:text-white transition-colors cursor-pointer"
              >
                {locale === 'ar' ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={scrollNext}
                aria-label="Next"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#7A0C6F]/25 bg-white text-[#7A0C6F] hover:bg-[#7A0C6F] hover:text-white transition-colors cursor-pointer"
              >
                {locale === 'ar' ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-5">
              {BOTANICA_REVIEWS.map((rev) => (
                <div
                  key={rev.id}
                  className="min-w-0 flex-[0_0_92%] sm:flex-[0_0_55%] lg:flex-[0_0_42%] rounded-3xl border border-[#E3A3EF]/40 bg-white p-7 shadow-sm"
                >
                  <div className="text-xs font-semibold text-[#E216CF]">{rev.ritual[locale]}</div>
                  <p className="mt-4 font-botanica-display text-lg sm:text-xl leading-relaxed text-[#1A0D20]">
                    “{rev.quote[locale]}”
                  </p>
                  <div className="mt-6 flex items-center justify-between border-t border-[#7A0C6F]/10 pt-4 text-xs">
                    <span className="font-semibold text-[#7A0C6F]">{rev.name[locale]}</span>
                    <span className="text-[#846F8E]">{rev.city[locale]}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DEEP ROYAL PLUM FOOTER */}
      <footer className="bg-[#230625] text-[#F1E2F7] pt-16 pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 border-b border-white/12 pb-12">
            <div className="space-y-4">
              <BrandLogo variant="dark" size="lg" />
              <p className="text-xs leading-relaxed text-[#CBB2D6]">
                {locale === 'ar'
                  ? 'واحة العافية والجمال الحريري النقي. صُممت لتمنحك لحظة إشراقة وتوقف حقيقية.'
                  : 'Saudi holistic beauty sanctuary & clean plum-glass skincare apothecary.'}
              </p>
            </div>
            {SAUDI_BRANCHES.map((b) => (
              <div key={b.id} className="space-y-2 text-xs">
                <div className="flex items-center gap-1.5 font-semibold text-[#F4D0FC]">
                  <MapPin className="h-3.5 w-3.5 text-[#E216CF]" />
                  <span>{b.name[locale]}</span>
                </div>
                <div className="text-[#CBB2D6]">{b.hours[locale]}</div>
                <div className="font-mono-num text-[#E9D3F2]" dir="ltr">
                  {b.phone}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#AD91BA]">
            <span>
              {locale === 'ar'
                ? '© ٢٠٢٦ Top Beauty المملكة العربية السعودية · جميع الحقوق محفوظة'
                : '© 2026 Top Beauty Saudi Arabia · All Rights Reserved'}
            </span>
            <span>{locale === 'ar' ? 'شحن مبرد لجميع مناطق المملكة · تمارا وتابي' : 'Chilled KSA Shipping · Tamara & Tabby'}</span>
          </div>
        </div>
      </footer>

      {/* RADIX SLIDE-OVER APOTHECARY CART DRAWER */}
      <Dialog.Root open={cartOpen} onOpenChange={setCartOpen}>
        <AnimatePresence>
          {cartOpen && (
            <Dialog.Portal forceMount>
              <Dialog.Overlay asChild>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-[105] bg-[#19061D]/55 backdrop-blur-sm"
                />
              </Dialog.Overlay>
              <Dialog.Content asChild>
                <motion.div
                  dir={locale === 'ar' ? 'rtl' : 'ltr'}
                  initial={{ x: locale === 'ar' ? '-100%' : '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: locale === 'ar' ? '-100%' : '100%' }}
                  transition={{ type: 'spring', stiffness: 340, damping: 34 }}
                  className={cn(
                    'fixed inset-y-0 z-[106] flex w-full max-w-md flex-col bg-[#FCF8FE] text-[#1A0D20] shadow-2xl',
                    locale === 'ar' ? 'left-0' : 'right-0'
                  )}
                >
                  <div className="flex items-center justify-between border-b border-[#7A0C6F]/10 px-6 py-5">
                    <div>
                      <Dialog.Title className="font-botanica-display text-xl font-semibold">
                        {locale === 'ar' ? 'حقيبة Top Beauty' : 'Your Beauty Bag'}
                      </Dialog.Title>
                      <Dialog.Description className="text-xs text-[#6E5A78]">
                        {cartCount} {locale === 'ar' ? 'منتجات مختارة' : 'items selected'}
                      </Dialog.Description>
                    </div>
                    <Dialog.Close asChild>
                      <button
                        aria-label="Close bag"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-[#7A0C6F]/15 hover:bg-white cursor-pointer"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </Dialog.Close>
                  </div>

                  {/* Free shipping meter */}
                  <div className="border-b border-[#7A0C6F]/10 bg-[#F5EBFA]/70 px-6 py-3.5">
                    <div className="flex justify-between text-xs font-medium text-[#7A0C6F]">
                      <span>
                        {cartSubtotal >= freeShippingThreshold
                          ? locale === 'ar'
                            ? 'حصلتِ على شحن مبرد مجاني داخل المملكة!'
                            : 'Complimentary chilled KSA shipping unlocked!'
                          : locale === 'ar'
                            ? `أضيفي ${formatSAR(freeShippingThreshold - cartSubtotal, locale)} للشحن المجاني`
                            : `Add ${formatSAR(freeShippingThreshold - cartSubtotal, locale)} for free shipping`}
                      </span>
                      <span className="font-mono-num">{shippingProgress}%</span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E5D0EE]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#7A0C6F] to-[#E216CF] transition-all duration-300"
                        style={{ width: `${shippingProgress}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
                    {cart.length === 0 ? (
                      <div className="py-16 text-center text-sm text-[#6E5A78]">
                        {locale === 'ar' ? 'حقيبتك فارغة حالياً' : 'Your beauty bag is empty'}
                      </div>
                    ) : (
                      cart.map(({ product, qty }) => (
                        <div
                          key={product.id}
                          className="flex gap-4 rounded-2xl border border-[#E3A3EF]/35 bg-white p-3.5"
                        >
                          <img
                            src={product.image}
                            alt={product.name[locale]}
                            className="h-20 w-20 rounded-xl object-cover shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-semibold text-[#1A0D20] truncate">
                              {product.name[locale]}
                            </div>
                            <div className="text-[11px] text-[#6E5A78]">{product.volume}</div>
                            <div className="mt-3 flex items-center justify-between">
                              <div className="flex items-center gap-2 rounded-full border border-[#7A0C6F]/15 px-2 py-1">
                                <button
                                  type="button"
                                  onClick={() => updateQty(product.id, -1)}
                                  className="p-0.5 text-[#7A0C6F] cursor-pointer"
                                >
                                  {qty === 1 ? <Trash2 className="h-3 w-3" /> : <Minus className="h-3 w-3" />}
                                </button>
                                <span className="font-mono-num text-xs font-semibold px-1">{qty}</span>
                                <button
                                  type="button"
                                  onClick={() => updateQty(product.id, 1)}
                                  className="p-0.5 text-[#7A0C6F] cursor-pointer"
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>
                              <span className="font-mono-num text-sm font-bold text-[#7A0C6F]">
                                {formatSAR(product.price * qty, locale)}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  {cart.length > 0 && (
                    <div className="border-t border-[#7A0C6F]/10 bg-white p-6 space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-[#624E6C]">
                          {locale === 'ar' ? 'الإجمالي الفرعي' : 'Subtotal'}
                        </span>
                        <span className="font-mono-num text-xl font-bold text-[#7A0C6F]">
                          {formatSAR(cartSubtotal, locale)}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setCartOpen(false)
                          toast.success(
                            locale === 'ar'
                              ? 'تم تجهيز طلبك بنجاح — الدفع متاح عبر مدى، Apple Pay، تمارا وتابي'
                              : 'Order ready — Pay seamlessly with Mada, Apple Pay, Tamara & Tabby'
                          )
                        }}
                        className="w-full rounded-full bg-gradient-to-r from-[#7A0C6F] to-[#C814B8] py-3.5 text-sm font-semibold text-white hover:brightness-110 transition-all cursor-pointer"
                      >
                        {locale === 'ar' ? 'إتمام الطلب · مدى / Apple Pay / تمارا' : 'Checkout · Mada / Apple Pay / Tamara'}
                      </button>
                    </div>
                  )}
                </motion.div>
              </Dialog.Content>
            </Dialog.Portal>
          )}
        </AnimatePresence>
      </Dialog.Root>
    </div>
  )
}
