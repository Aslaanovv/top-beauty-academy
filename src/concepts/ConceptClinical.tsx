import { useMemo, useState, useCallback } from 'react'
import * as Switch from '@radix-ui/react-switch'
import * as Tabs from '@radix-ui/react-tabs'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  Cpu,
  FlaskConical,
  MapPin,
  ScanFace,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  User,
  Play,
  FileText,
  Globe,
  Mail,
  Phone,
  Share2,
} from 'lucide-react'
import { BrandLogo } from '../components/ui/BrandLogo'
import {
  CLINICAL_DOCTORS,
  CLINICAL_PLANS,
  CLINICAL_TECH,
  SAUDI_BRANCHES,
} from '../data/conceptsData'
import { cn, formatSAR } from '../lib/utils'
import type { BookingPrefill, Locale } from '../types'

interface ConceptProps {
  locale: Locale
  onOpenBooking: (prefill?: BookingPrefill) => void
  onToggleLocale: () => void
}

type ConcernId = 'pigment' | 'lift' | 'longevity' | 'pores'

const CONCERNS: Array<{
  id: ConcernId
  label: { ar: string; en: string }
  protocol: { ar: string; en: string }
  device: string
  doctor: { ar: string; en: string }
  sessions: { ar: string; en: string }
  price: number
  insight: { ar: string; en: string }
}> = [
  {
    id: 'pigment',
    label: { ar: 'توحيد اللون وعلاج التصبغات', en: 'Pigment & Tone Clarity' },
    protocol: { ar: 'بروتوكول PicoSure Pro + إكسوسوم', en: 'PicoSure Pro + Exosome Clarity' },
    device: 'PicoSure Pro 755nm + VISIA 3D',
    doctor: { ar: 'د. ريم العبدالله', en: 'Dr. Reem Al-Abdullah' },
    sessions: { ar: '٣ جلسات (كل ٤ أسابيع)', en: '3 Sessions (Every 4 Weeks)' },
    price: 1440,
    insight: {
      ar: 'موجات بيكو ثانية لطيفة وآمنة تماماً للبشرة الحنطية والسمراء بدون تقشير مزعج.',
      en: 'Photo-mechanical picosecond pulses safely break down melanin without thermal injury on Fitzpatrick III–V skin.',
    },
  },
  {
    id: 'lift',
    label: { ar: 'شد الوجه والفك بدون جراحة', en: 'Non-Surgical Lift & Contour' },
    protocol: { ar: 'بروتوكول Sofwave + تحفيز الكولاجين', en: 'Sofwave SUPERB™ Collagen Lift' },
    device: 'Sofwave Ultrasound 1.5mm',
    doctor: { ar: 'د. سلمى الشهري', en: 'Dr. Salma Al-Shehri' },
    sessions: { ar: 'جلسة واحدة رئيسية + مراجعة', en: '1 Core Session + 12-Week Review' },
    price: 3800,
    insight: {
      ar: 'يرفع الحواجب ويحدد خط الفك بتحفيز الكولاجين الذاتي مع عودة فورية للعمل.',
      en: 'Targets exact 1.5mm mid-dermis to lift brows, submental tissue, and jawline with zero downtime.',
    },
  },
  {
    id: 'longevity',
    label: { ar: 'النضارة الداخلية والـ IV Drips', en: 'Cellular Energy & IV Longevity' },
    protocol: { ar: 'بروتوكول NAD+ والجلوتاثيون الطبي', en: 'Biomarker NAD+ & Glutathione Drip' },
    device: 'Sterile IV Longevity Lab',
    doctor: { ar: 'د. هدى المنصور', en: 'Dr. Huda Al-Mansour' },
    sessions: { ar: '٤ جلسات شهرية مع تحليل شامل', en: '4 Monthly Drips + Lab Panel' },
    price: 1160,
    insight: {
      ar: 'امتصاص خلوي ١٠٠٪ يعزز الإشراقة، جودة النوم، والمناعة بإشراف استشارية الطب الوقائي.',
      en: '100% direct cellular bioavailability guided by comprehensive micronutrient and oxidative-stress labs.',
    },
  },
  {
    id: 'pores',
    label: { ar: 'المسام الواسعة والنضارة الزجاجية', en: 'Pores & Glass-Skin Texture' },
    protocol: { ar: 'هيدرافيشل طبي + بوستر الببتيد', en: 'HydraFacial Syndeo + MD Peptides' },
    device: 'HydraFacial Syndeo + Dermalux LED',
    doctor: { ar: 'د. ريم العبدالله', en: 'Dr. Reem Al-Abdullah' },
    sessions: { ar: '٤ جلسات (كل ٣ أسابيع)', en: '4 Sessions (Every 3 Weeks)' },
    price: 760,
    insight: {
      ar: 'تنظيف عميق غير مؤلم مع حقن سيرومات طبية مركزة لشد المسام فوراً.',
      en: 'Medical vortex purification layered with clinical peptide boosters and LED photobiomodulation.',
    },
  },
]

const COURSES = [
  {
    id: 'makeup',
    icon: Award,
    title: { ar: 'التجميل والمكياج', en: 'Makeup Artistry' },
    desc: { ar: 'تقنيات المكياج الاحترافي وتطبيقاته', en: 'Professional makeup techniques & applications' },
  },
  {
    id: 'hair',
    icon: User,
    title: { ar: 'تصفيف الشعر', en: 'Hair Styling' },
    desc: { ar: 'أساليب التصفيف والتقنيات الحديثة', en: 'Modern styling methods & techniques' },
  },
  {
    id: 'skincare',
    icon: FlaskConical,
    title: { ar: 'العناية بالبشرة', en: 'Skincare' },
    desc: { ar: 'ممارسات العناية بالبشرة وتقنياتها', en: 'Skin care practices & techniques' },
  },
  {
    id: 'non-surgical',
    icon: Sparkles,
    title: { ar: 'التجميل غير الجراحي', en: 'Non-Surgical Aesthetics' },
    desc: { ar: 'التعرف على مجالات وتقنيات التجميل غير الجراحي', en: 'Non-surgical cosmetic fields & techniques' },
  },
  {
    id: 'experts',
    icon: ShieldCheck,
    title: { ar: 'نخبة خبراء التجميل', en: 'Global Beauty Experts' },
    desc: { ar: 'استقطاب نخبة خبراء التجميل حول العالم', en: 'Recruiting elite beauty experts worldwide' },
  },
] as const

const TRAINERS = [
  {
    id: 't1',
    name: { ar: 'د. ريم العبدالله', en: 'Dr. Reem Al-Abdullah' },
    role: { ar: 'استشارية الأمراض الجلدية والليزر', en: 'Consultant Dermatologist & Laser' },
    specialty: { ar: 'التجميل والمكياج · العناية بالبشرة', en: 'Makeup Artistry · Skincare' },
    image: '/images/clinical-doctor.jpg',
  },
  {
    id: 't2',
    name: { ar: 'د. سلمى الشهري', en: 'Dr. Salma Al-Shehri' },
    role: { ar: 'أخصائية الحقن التجميلي والتناغم الوجهي', en: 'Aesthetic Injectables Specialist' },
    specialty: { ar: 'تصفيف الشعر · التجميل غير الجراحي', en: 'Hair Styling · Non-Surgical Aesthetics' },
    image: '/images/noir-brand-portrait.jpg',
  },
  {
    id: 't3',
    name: { ar: 'د. هدى المنصور', en: 'Dr. Huda Al-Mansour' },
    role: { ar: 'استشارية الطب الوقائي وطول العمر', en: 'Longevity & Preventive Medicine' },
    specialty: { ar: 'العافية والـ IV · العناية بالبشرة', en: 'IV Wellness · Skincare' },
    image: '/images/clinical-doctor.jpg',
  },
] as const

const BLOG_POSTS = [
  {
    id: 'b1',
    title: { ar: 'أحدث تقنيات الليزر للبشرة في 2026', en: 'Latest Laser Techniques for Skin 2026' },
    excerpt: { ar: 'دليل شامل لأفضل أجهزة الليزر المعتمدة من FDA لعلاج التصبغات وتوحيد اللون.', en: 'Complete guide to FDA-cleared laser devices for pigment correction and tone clarity.' },
    date: { ar: '15 نوفمبر 2026', en: 'Nov 15, 2026' },
    image: '/images/clinical-brand-science.jpg',
  },
  {
    id: 'b2',
    title: { ar: 'نصائح للعناية بالبشرة الحنطية في الصيف السعودي', en: 'Summer Skincare Tips for Medium Skin in KSA' },
    excerpt: { ar: 'كيفية حماية بشرتك من الأشعة فوق البنفسجية والحفاظ على نضارتها خلال صيف المملكة.', en: 'How to protect your skin from UV rays and maintain radiance during the Saudi summer.' },
    date: { ar: '5 أكتوبر 2026', en: 'Oct 5, 2026' },
    image: '/images/clinical-brand-hero.jpg',
  },
  {
    id: 'b3',
    title: { ar: 'فيتامين الوريد (IV Drips) وطول العمر الخلوي', en: 'IV Drips & Cellular Longevity' },
    excerpt: { ar: 'كل ما تريد معرفته عن العلاج الوريدي بالفيتامينات وتأثيره على الطاقة والنضارة.', en: 'Everything about IV vitamin therapy and its effect on energy and skin glow.' },
    date: { ar: '20 سبتمبر 2026', en: 'Sep 20, 2026' },
    image: '/images/clinical-brand-tech.jpg',
  },
] as const

const ACCREDITATIONS = [
  { id: 'a1', name: { ar: 'المؤسسة العامة للتدريب التقني والمهني', en: 'TVTC — Technical & Vocational Training Corp' }, type: { ar: 'اعتماد أكاديمي', en: 'Academic Accreditation' } },
  { id: 'a2', name: { ar: 'وزارة الصحة السعودية (MOH)', en: 'Saudi Ministry of Health' }, type: { ar: 'ترخيص طبي', en: 'Medical License' } },
  { id: 'a3', name: { ar: 'هيئة الغذاء والدواء الأمريكية', en: 'US FDA' }, type: { ar: 'اعتماد أجهزة', en: 'Device Clearance' } },
  { id: 'a4', name: { ar: 'الهيئة السعودية للغذاء والدواء', en: 'Saudi SFDA' }, type: { ar: 'اعتماد أجهزة', en: 'Device Clearance' } },
] as const

const PARTNERS = [
  { id: 'p1', name: 'دار الأميرات', enName: 'DAR ALAMIRAT', logo: '/images/orchid-products.jpg' },
  { id: 'p2', name: 'Wella', enName: 'WELLA PROFESSIONALS', logo: '/images/clinical-brand-science.jpg' },
  { id: 'p3', name: 'Keune', enName: 'KEUNE HAIRCOSMETICS', logo: '/images/clinical-brand-tech.jpg' },
  { id: 'p4', name: 'House of Beauty', enName: 'HOUSE OF BEAUTY', logo: '/images/clinical-brand-hero.jpg' },
] as const

const PORTFOLIO = [
  { id: 'pf1', title: { ar: 'دورة تصفيف الشعر — الرياض النسخة الأولى', en: 'Hair Styling Course — Riyadh 1st Edition' }, image: '/images/academy-hair-masterclass.jpg' },
  { id: 'pf2', title: { ar: 'دورة تصفيف الشعر — دبي', en: 'Hair Styling Course — Dubai' }, image: '/images/academy-makeup.jpg' },
  { id: 'pf3', title: { ar: 'دورة تصفيف الشعر — الرياض النسخة الثانية', en: 'Hair Styling Course — Riyadh 2nd Edition' }, image: '/images/academy-skincare.jpg' },
  { id: 'pf4', title: { ar: 'مؤتمر SBC للجمال — الرياض', en: 'SBC Beauty Conference — Riyadh' }, image: '/images/academy-hero-stage.jpg' },
] as const

const VIDEO_SLIDES = [
  { id: 'v1', title: { ar: 'جولة في مختبر التجميل', en: 'Beauty Lab Tour' }, thumbnail: '/images/clinical-brand-hero.jpg', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
  { id: 'v2', title: { ar: 'تقنية PicoSure Pro بالتفصيل', en: 'PicoSure Pro Explained' }, thumbnail: '/images/clinical-brand-science.jpg', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
  { id: 'v3', title: { ar: 'تجربة العميل مع الهيدرافيشل', en: 'HydraFacial Client Experience' }, thumbnail: '/images/clinical-brand-tech.jpg', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
] as const

export function ConceptClinical({ locale, onOpenBooking, onToggleLocale }: ConceptProps) {
  const [selectedConcern, setSelectedConcern] = useState<ConcernId>('pigment')
  const [sensitivity, setSensitivity] = useState<'normal' | 'sensitive'>('sensitive')
  const [downtime, setDowntime] = useState<'zero' | 'intensive'>('zero')
  const [activeTech, setActiveTech] = useState(CLINICAL_TECH[0].id)
  const [doctorFilter, setDoctorFilter] = useState<string>('all')
  const [bundleMode, setBundleMode] = useState(true)
  const [scrollX, setScrollX] = useState(0)

  const ArrowDir = locale === 'ar' ? ArrowLeft : ArrowRight

  const recommended = useMemo(
    () => CONCERNS.find((c) => c.id === selectedConcern) || CONCERNS[0],
    [selectedConcern]
  )

  const filteredDoctors = useMemo(() => {
    if (doctorFilter === 'all') return CLINICAL_DOCTORS
    return CLINICAL_DOCTORS.filter((d) => d.specialty === doctorFilter)
  }, [doctorFilter])

  const activeTechObj = CLINICAL_TECH.find((t) => t.id === activeTech) || CLINICAL_TECH[0]

  const handleVideoSlideClick = useCallback((url: string) => {
    window.open(url, '_blank')
  }, [])

  const scrollVideoBanner = useCallback((direction: 'prev' | 'next') => {
    setScrollX((prev) => (direction === 'prev' ? Math.max(0, prev - 300) : prev + 300))
  }, [])

  return (
    <div
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-[#FAF9FC] text-[#0D0811] font-clinical-sans selection:bg-[#E216CF]/20"
    >
      {/* CLINICAL AUTHORITY TOP STRIP — JET BLACK + LUMINOUS LILAC */}
      <div className="border-b border-white/10 bg-[#0D0811] text-[#D7C7DF] text-[11px]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-5 sm:px-8 py-2">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-[#E3A3EF] font-medium">
              <ShieldCheck className="h-3.5 w-3.5 text-[#E216CF]" />
              {locale === 'ar'
                ? 'ترخيص وزارة الصحة السعودية (MOH) · أجهزة FDA & SFDA'
                : 'Saudi MOH Licensed · US FDA & SFDA Cleared Systems'}
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-4 font-mono-num text-[#9F8EA8]">
            <span>{locale === 'ar' ? 'الرياض · جدة · الخبر' : 'RIYADH · JEDDAH · KHOBAR'}</span>
            <span>|</span>
            <span dir="ltr">+966 11 490 8800</span>
          </div>
        </div>
      </div>

      {/* OPTICAL WHITE PRECISION HEADER WITH REAL TOP BEAUTY LOGO */}
      <header className="sticky top-0 z-50 border-b border-[#EAE1EF] bg-white/92 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 py-3">
          <a href="#clinical-top" className="flex items-center gap-3 focus:outline-none">
            <BrandLogo
              variant="light"
              size="md"
              subtitle={locale === 'ar' ? 'DERMA LAB · الطب التجميلي الدقيق' : 'DERMA LAB · PRECISION AESTHETICS'}
            />
          </a>

          <nav className="hidden lg:flex items-center gap-6 text-xs font-medium text-[#52455A]">
            <a href="#clinical-top" className="hover:text-[#7A0C6F] transition-colors">
              {locale === 'ar' ? 'الرئيسية' : 'Home'}
            </a>
            <a href="#clinical-about" className="hover:text-[#7A0C6F] transition-colors">
              {locale === 'ar' ? 'من نحن' : 'About Us'}
            </a>
            <a href="#clinical-courses" className="hover:text-[#7A0C6F] transition-colors">
              {locale === 'ar' ? 'الدورات' : 'Courses'}
            </a>
            <a href="#clinical-trainers" className="hover:text-[#7A0C6F] transition-colors">
              {locale === 'ar' ? 'المدربين' : 'Trainers'}
            </a>
            <a href="#clinical-affiliate" className="hover:text-[#7A0C6F] transition-colors">
              {locale === 'ar' ? 'تسويق بالعمولة' : 'Affiliate'}
            </a>
            <a href="#clinical-blog" className="hover:text-[#7A0C6F] transition-colors">
              {locale === 'ar' ? 'المدونة' : 'Blog'}
            </a>
            <a href="#clinical-accreditations" className="hover:text-[#7A0C6F] transition-colors">
              {locale === 'ar' ? 'الاعتمادات' : 'Accreditations'}
            </a>
            <a href="#clinical-portfolio" className="hover:text-[#7A0C6F] transition-colors">
              {locale === 'ar' ? 'سابقة الأعمال' : 'Portfolio'}
            </a>
            <a href="#clinical-partners" className="hover:text-[#7A0C6F] transition-colors">
              {locale === 'ar' ? 'شركاؤنا' : 'Partners'}
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onToggleLocale}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#DFD2E6] bg-[#FAF8FC] px-4 py-2.5 text-xs font-bold text-[#0D0811] hover:border-[#7A0C6F] hover:text-[#7A0C6F] transition-colors cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>{locale === 'ar' ? 'EN' : 'عربي'}</span>
            </button>
            <button
              type="button"
              onClick={() =>
                onOpenBooking({
                  service:
                    locale === 'ar'
                      ? 'استشارة طبية + تحليل بشرة VISIA 3D'
                      : 'MD Consultation + VISIA 3D AI Skin Scan',
                  price: 350,
                })
              }
              className="inline-flex items-center gap-2 rounded-xl bg-[#0D0811] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#7A0C6F] transition-colors shadow-sm cursor-pointer"
            >
              <ScanFace className="h-4 w-4 text-[#E3A3EF]" />
              <span>{locale === 'ar' ? 'احجز فحص 3D' : 'Book 3D Scan'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* SWISS PRECISION BENTO HERO */}
      <section id="clinical-top" className="mx-auto max-w-7xl px-5 sm:px-8 pt-10 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 flex flex-col justify-between rounded-3xl border border-[#EAE1EF] bg-white p-8 sm:p-11 shadow-[0_2px_24px_rgba(13,8,17,0.03)]"
          >
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E3A3EF]/60 bg-[#FAF2FD] px-3.5 py-1 text-xs font-semibold text-[#7A0C6F]">
                <Activity className="h-3.5 w-3.5 text-[#E216CF]" />
                <span>
                  {locale === 'ar'
                    ? 'أكاديمية تدريبية معتمدة من المؤسسة العامة للتدريب التقني والمهني'
                    : 'TVTC-Accredited Beauty Training Academy · KSA'}
                </span>
              </div>

              <h1 className="mt-6 text-3xl sm:text-5xl font-bold leading-[1.16] tracking-tight text-[#0D0811]">
                {locale === 'ar' ? (
                  <>
                    منصة تدريبية{' '}
                    <span className="text-transparent bg-clip-text bg-gradient-to-l from-[#E216CF] via-[#7A0C6F] to-[#0D0811]">
                      مبنية على العلم والدقة السريرية
                    </span>{' '}
                    والتشخيص الطبي المعتمد.
                  </>
                ) : (
                  <>
                    A Training Platform Built on{' '}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7A0C6F] via-[#E216CF] to-[#0D0811]">
                      Science & Clinical Precision
                    </span>{' '}
                    , Backed by Medical Certification.
                  </>
                )}
              </h1>

              <p className="mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-[#5C4E64]">
                {locale === 'ar'
                  ? 'منصة وأكاديمية تدريبية معتمدة من المؤسسة العامة للتدريب التقني والمهني، تجمع التدريب الاحترافي والخبرات الدولية والفعاليات التوعوية في صناعة الجمال. رؤيتنا أن نكون منصة دولية متخصصة تجمع المهارة والإبداع والحضور الجماهيري، وتحول التنافس المهني إلى تجربة قابلة للرعاية والتفعيل التجاري.'
                  : 'A TVTC-accredited beauty training academy combining professional training, international expertise, and awareness events. Our vision is to become an international platform specializing in the beauty industry—uniting skill, creativity, and audience presence, transforming professional competition into a sponsorable and commercially activatable experience.'}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#clinical-courses"
                  className="group inline-flex items-center gap-2.5 rounded-xl bg-[#0D0811] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#7A0C6F] transition-colors"
                >
                  <Cpu className="h-4 w-4 text-[#E3A3EF]" />
                  <span>{locale === 'ar' ? 'استكشف الدورات التدريبية' : 'Explore Training Courses'}</span>
                  <ArrowDir className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                </a>
                <button
                  type="button"
                  onClick={() =>
                    onOpenBooking({
                      service:
                        locale === 'ar'
                          ? 'استشارة طبية + تحليل بشرة VISIA 3D'
                          : 'MD Consultation + VISIA 3D AI Skin Scan',
                      price: 350,
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-xl border border-[#DFD2E6] bg-[#FAF8FC] px-6 py-3.5 text-sm font-semibold text-[#0D0811] hover:border-[#7A0C6F] hover:text-[#7A0C6F] hover:bg-white transition-colors cursor-pointer"
                >
                  <span>{locale === 'ar' ? 'حجز استشارة طبية' : 'Book MD Consult'}</span>
                </button>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#F0E8F4] pt-6">
              <div>
                <div className="font-mono-num text-2xl sm:text-3xl font-bold text-[#0D0811]">98.6%</div>
                <div className="mt-0.5 text-[11px] text-[#6E5F77]">
                  {locale === 'ar' ? 'مؤشر رضا المتدربين' : 'Trainee Satisfaction'}
                </div>
              </div>
              <div className="border-s border-[#F0E8F4] ps-4">
                <div className="font-mono-num text-2xl sm:text-3xl font-bold text-[#7A0C6F]">14+</div>
                <div className="mt-0.5 text-[11px] text-[#6E5F77]">
                  {locale === 'ar' ? 'نظام معتمد من FDA/SFDA' : 'FDA/SFDA Systems'}
                </div>
              </div>
              <div className="border-s border-[#F0E8F4] ps-4">
                <div className="font-mono-num text-2xl sm:text-3xl font-bold text-[#0D0811]">22k+</div>
                <div className="mt-0.5 text-[11px] text-[#6E5F77]">
                  {locale === 'ar' ? 'ساعة تدريبية منجزة' : 'Training Hours Delivered'}
                </div>
              </div>
            </div>
          </motion.div>

          <div className="lg:col-span-5 flex flex-col gap-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative flex-1 min-h-[280px] overflow-hidden rounded-3xl border border-[#EAE1EF] bg-white"
            >
              <img src="/images/clinical-brand-hero.jpg" alt="Top Beauty Clinical Academy" className="h-full w-full object-cover" />
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl border border-white/70 bg-white/92 px-4 py-3 backdrop-blur-md shadow-lg">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#7A0C6F] to-[#E216CF] text-white">
                    <ScanFace className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-xs font-bold text-[#0D0811]">
                      {locale === 'ar' ? 'الأكاديمية الرئيسية · الرياض حطين' : 'Main Academy · Riyadh Hittin'}
                    </div>
                    <div className="text-[11px] text-[#66586F]">
                      {locale === 'ar' ? 'معتمد من المؤسسة العامة للتدريب التقني والمهني' : 'TVTC Accredited'}
                    </div>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF2FD] border border-[#E3A3EF]/60 px-2.5 py-1 text-[10px] font-semibold text-[#7A0C6F]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E216CF] animate-pulse" />
                  {locale === 'ar' ? 'التسجيل مفتوح' : 'Enrollment Open'}
                </span>
              </div>
            </motion.div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-[#EAE1EF] bg-white p-4">
                <FlaskConical className="h-5 w-5 text-[#E216CF]" />
                <div className="mt-3 text-xs font-bold text-[#0D0811]">
                  {locale === 'ar' ? 'دبلومات معتمدة · TVTC' : 'TVTC-Accredited Diplomas'}
                </div>
                <div className="mt-1 text-[11px] text-[#6E5F77]">
                  {locale === 'ar' ? 'الشهادات معترف بها رسمياً' : 'Officially recognized certifications'}
                </div>
              </div>
              <div className="rounded-2xl border border-[#24122B] bg-[#0D0811] p-4 text-white">
                <Award className="h-5 w-5 text-[#E3A3EF]" />
                <div className="mt-3 text-xs font-bold">
                  {locale === 'ar' ? 'دفع مرن بدون فوائد' : '0% Split Payments'}
                </div>
                <div className="mt-1 text-[11px] text-[#B7A4C2]">
                  {locale === 'ar' ? 'تمارا · تابي · مدى' : 'Tamara · Tabby · Mada'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
           VIDEO BANNER SLIDER — AUTO PLAY MOVING RECTANGLE
           ========================================== */}
      <section id="clinical-video-banner" className="border-y border-[#EAE1EF] bg-white py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="font-mono-num text-xs font-semibold tracking-wider text-[#7A0C6F] uppercase">
                <Play className="h-3.5 w-3.5 text-[#E216CF]" />
                <span>{locale === 'ar' ? 'عروض فيديو حصرية' : 'EXCLUSIVE VIDEO SHOWCASE'}</span>
              </div>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0D0811]">
                {locale === 'ar' ? 'شاهد أحدث أعمالنا وتقنياتنا' : 'Watch Our Latest Work & Techniques'}
              </h2>
            </div>
            <p className="max-w-md text-xs sm:text-sm text-[#66586F]">
              {locale === 'ar'
                ? 'مقاطع فيديو قصيرة تعرض تقنياتنا التدريبية، أجهزة التجميل المعتمدة، وتجارب المتدربين.'
                : 'Short videos showcasing our training techniques, certified aesthetic devices, and trainee experiences.'}
            </p>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-[#EAE1EF] bg-[#FAF8FC]">
            <div className="flex h-64 gap-4 px-6 py-4 animate-[marquee_20s_linear_infinite]" style={{ animationDelay: '-10s' }}>
              {VIDEO_SLIDES.map((slide) => (
                <div
                  key={slide.id}
                  onClick={() => handleVideoSlideClick(slide.videoUrl)}
                  className="flex-shrink-0 w-80 rounded-2xl border border-[#DFD2E6] bg-white overflow-hidden shadow-sm cursor-pointer hover:shadow-md transition-shadow group"
                >
                  <div className="relative aspect-video overflow-hidden bg-[#EFE6F4]">
                    <img src={slide.thumbnail} alt={slide.title[locale]} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-opacity" />
                    <Play className="absolute left-4 bottom-4 h-8 w-8 rounded-full bg-white/90 text-[#0D0811] group-hover:bg-[#7A0C6F] group-hover:text-white transition-all" />
                  </div>
                  <div className="p-4">
                    <h3 className="text-sm font-bold text-[#0D0811]">{slide.title[locale]}</h3>
                    <p className="mt-1 text-[11px] text-[#6E5F77]">
                      {locale === 'ar' ? 'اضغط للمشاهدة على يوتيوب' : 'Tap to watch on YouTube'}
                    </p>
                  </div>
                </div>
              ))}
              {VIDEO_SLIDES.map((slide) => (
                <div
                  key={slide.id + '-loop'}
                  onClick={() => handleVideoSlideClick(slide.videoUrl)}
                  className="flex-shrink-0 w-80 rounded-2xl border border-[#DFD2E6] bg-white overflow-hidden shadow-sm cursor-pointer hover:shadow-md transition-shadow group"
                >
                  <div className="relative aspect-video overflow-hidden bg-[#EFE6F4]">
                    <img src={slide.thumbnail} alt={slide.title[locale]} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-opacity" />
                    <Play className="absolute left-4 bottom-4 h-8 w-8 rounded-full bg-white/90 text-[#0D0811] group-hover:bg-[#7A0C6F] group-hover:text-white transition-all" />
                  </div>
                  <div className="p-4">
                    <h3 className="text-sm font-bold text-[#0D0811]">{slide.title[locale]}</h3>
                    <p className="mt-1 text-[11px] text-[#6E5F77]">
                      {locale === 'ar' ? 'اضغط للمشاهدة على يوتيوب' : 'Tap to watch on YouTube'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
           عنا / من نحن — ABOUT US
           ========================================== */}
      <section id="clinical-about" className="border-y border-[#EAE1EF] bg-white py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <div className="font-mono-num text-xs font-semibold tracking-wider text-[#7A0C6F] uppercase">
                {locale === 'ar' ? 'عن academy' : 'ABOUT US'}
              </div>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0D0811]">
                {locale === 'ar' ? 'منصة أكاديمية معتمدة في صناعة الجمال' : 'A Certified Beauty Training Academy'}
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-[#5C4E64]">
                {locale === 'ar'
                  ? 'نحن منصة وأكاديمية تدريبية معتمدة من المؤسسة العامة للتدريب التقني والمهني، نجمع بين التدريب الاحترافي والخبرات الدولية والفعاليات التوعوية في مجالات التجميل، العناية بالبشرة، تصفيف الشعر، والتجميل غير الجراحي.'
                  : 'We are a TVTC-accredited beauty training academy combining professional training, international expertise, and awareness events in makeup, skincare, hair styling, and non-surgical aesthetics.'}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#5C4E64]">
                {locale === 'ar'
                  ? 'رؤيتنا: أن نكون منصة دولية متخصصة في صناعة الجمال تجمع المهارة والإبداع والحضور الجماهيري، وتحول التنافس المهني إلى تجربة قابلة للرعاية والتفعيل التجاري.'
                  : 'Our vision: To become an international platform specializing in the beauty industry—uniting skill, creativity, and audience presence, transforming professional competition into a sponsorable and commercially activatable experience.'}
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  { ar: 'تمكين المتخصصين في مجالات الجمال والتجميل', en: 'Empowering beauty and aesthetics professionals' },
                  { ar: 'خلق بيئة احترافية تجمع التدريب بالشراكات التجارية', en: 'Creating a professional environment uniting training with commercial partnerships' },
                  { ar: 'دعم العلامات التجارية وتعزيز حضورها في السوق', en: 'Supporting brands and enhancing their market presence' },
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-[#5C4E64]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#7A0C6F]" />
                    <span>{item[locale]}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <div className="relative aspect-[16/9] rounded-3xl overflow-hidden border border-[#EAE1EF] bg-[#EFE6F4] shadow-lg">
                <img src="/images/academy-hero-stage.jpg" alt="Top Beauty Academy Campus" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0811]/80 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <h3 className="text-xl font-bold">{locale === 'ar' ? 'أكاديمية معتمدة · رياض، المملكة العربية السعودية' : 'Certified Academy · Riyadh, Saudi Arabia'}</h3>
                  <p className="mt-1 text-sm opacity-90">
                    {locale === 'ar' ? 'معهد تدريبي رائد في صناعة الجمال والتجميل' : 'A leading training institute in the beauty and aesthetics industry'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
           الدورات — COURSES
           ========================================== */}
      <section id="clinical-courses" className="border-y border-[#EAE1EF] bg-white py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <div className="font-mono-num text-xs font-semibold tracking-wider text-[#7A0C6F] uppercase">
                {locale === 'ar' ? 'الدورات التدريبية' : 'TRAINING COURSES'}
              </div>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0D0811]">
                {locale === 'ar' ? 'دبلومات ودورات معتمدة في التجميل' : 'Certified Beauty Diplomas & Courses'}
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COURSES.map((course, i) => {
              const Icon = course.icon
              return (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="rounded-3xl border border-[#EAE1EF] bg-white p-8 hover:shadow-xl transition-shadow group cursor-pointer"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FAF0FD] text-[#7A0C6F] group-hover:bg-[#7A0C6F] group-hover:text-white transition-colors mb-6">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#0D0811] mb-2">{course.title[locale]}</h3>
                  <p className="text-sm text-[#5C4E64] leading-relaxed">{course.desc[locale]}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ==========================================
           المدربين — TRAINERS / INSTRUCTORS
           ========================================== */}
      <section id="clinical-trainers" className="border-y border-[#EAE1EF] bg-white py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
            <div>
              <div className="font-mono-num text-xs font-semibold tracking-wider text-[#7A0C6F] uppercase">
                {locale === 'ar' ? 'فريق المدربين' : 'OUR TRAINERS'}
              </div>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0D0811]">
                {locale === 'ar' ? 'تعلم من نخبة خبراء التجميل عالمياً' : 'Learn from Global Beauty Experts'}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TRAINERS.map((trainer) => (
              <motion.div
                key={trainer.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="overflow-hidden rounded-3xl border border-[#EAE1EF] bg-[#FAF9FC] transition-shadow hover:shadow-xl"
              >
                <div className="relative aspect-[4/3.6] overflow-hidden bg-[#EFE6F4]">
                  <img src={trainer.image} alt={trainer.name[locale]} className="h-full w-full object-cover object-top" />
                  <span className="absolute top-3.5 start-3.5 rounded-full bg-white/94 px-3 py-1 text-[11px] font-semibold text-[#7A0C6F] backdrop-blur-sm">
                    {trainer.specialty[locale]}
                  </span>
                </div>
                <div className="p-6 space-y-3">
                  <div>
                    <h3 className="text-lg font-bold text-[#0D0811]">{trainer.name[locale]}</h3>
                    <p className="mt-0.5 text-xs font-medium text-[#7A0C6F]">{trainer.role[locale]}</p>
                  </div>
                  <p className="text-xs text-[#6E5F77]">
                    {locale === 'ar' ? 'مدرب معتمد بخبرة دولية في مجال التجميل والعناية بالبشرة' : 'Certified trainer with international expertise in beauty and skincare'}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
           تسويق بالعمولة — AFFILIATE MARKETING
           ========================================== */}
      <section id="clinical-affiliate" className="border-y border-[#EAE1EF] bg-[#FAF8FC] py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
            <div>
              <div className="font-mono-num text-xs font-semibold tracking-wider text-[#7A0C6F] uppercase">
                {locale === 'ar' ? 'برنامج التسويق بالعمولة' : 'AFFILIATE MARKETING'}
              </div>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0D0811]">
                {locale === 'ar' ? 'انضم لشركائpsz، واكسب من كل عملية حجز' : 'Join Our Partners & Earn from Every Booking'}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#5C4E64]">
                {locale === 'ar'
                  ? 'انضم إلى برنامج التسويق بالعمولة الخاص بأكاديمية توب بيوتي، واحصل على عمولة مجزية عن كل دورة أو خدمة تُحجز عبر رابطك الخاص. لا حد أقصى للأرباح، ودفع شهري منتظم.'
                  : 'Join the Top Beauty Academy affiliate program and earn generous commissions on every course or service booked through your unique link. No earning cap, with regular monthly payouts.'}
              </p>
            </div>
            <div className="rounded-3xl border border-[#EAE1EF] bg-white p-8 shadow-sm">
              <div className="text-center">
                <div className="font-mono-num text-3xl sm:text-4xl font-bold text-[#0D0811]"> {locale === 'ar' ? 'حتى ٢٠٪' : 'Up to 20%'}</div>
                <div className="mt-2 text-sm text-[#5C4E64]">
                  {locale === 'ar' ? 'عمولة على كل حجز مسجل عبر رابطك' : 'Commission on every booking via your link'}
                </div>
              </div>
              <div className="mt-6 flex flex-col gap-3">
                <div className="flex items-start gap-2 text-xs text-[#5C4E64]">
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#7A0C6F]/10 text-[#7A0C6F] shrink-0">
                    <span className="h-2 w-2 rounded-full bg-current" />
                  </span>
                  <span>{locale === 'ar' ? 'تتبع فوري للنقرات والحجوزات' : 'Real-time click & booking tracking'}</span>
                </div>
                <div className="flex items-start gap-2 text-xs text-[#5C4E64]">
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#7A0C6F]/10 text-[#7A0C6F] shrink-0">
                    <span className="h-2 w-2 rounded-full bg-current" />
                  </span>
                  <span>{locale === 'ar' ? 'لوحة تحكم خاصة بالشركاء' : 'Dedicated partner dashboard'}</span>
                </div>
                <div className="flex items-start gap-2 text-xs text-[#5C4E64]">
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#7A0C6F]/10 text-[#7A0C6F] shrink-0">
                    <span className="h-2 w-2 rounded-full bg-current" />
                  </span>
                  <span>{locale === 'ar' ? 'دفع شهري عبر التحويل البنكي أو تمارا' : 'Monthly payout via bank transfer or Tamara'}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenBooking({ service: locale === 'ar' ? 'انضمام لبرنامج التسويق بالعمولة' : 'Affiliate Program Enrollment', price: 0 })}
                className="mt-6 w-full rounded-xl bg-[#0D0811] py-3.5 text-sm font-semibold text-white hover:bg-[#7A0C6F] transition-colors cursor-pointer"
              >
                {locale === 'ar' ? 'انضم للبرنامج الآن' : 'Join the Program Now'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
           المدونة — BLOG
           ========================================== */}
      <section id="clinical-blog" className="border-y border-[#EAE1EF] bg-white py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12">
            <div>
              <div className="font-mono-num text-xs font-semibold tracking-wider text-[#7A0C6F] uppercase">
                {locale === 'ar' ? 'المدونة التعليمية' : 'EDUCATIONAL BLOG'}
              </div>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0D0811]">
                {locale === 'ar' ? 'نصائح وأحدث الاتجاهات في عالم التجميل' : 'Beauty Tips & Latest Trends'}
              </h2>
            </div>
            <a
              href="#clinical-blog-all"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#7A0C6F] hover:text-[#E216CF] transition-colors cursor-pointer"
            >
              {locale === 'ar' ? 'عرض全部 المقالات →' : 'View All Articles →'}
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BLOG_POSTS.map((post) => (
              <article key={post.id} className="rounded-3xl border border-[#EAE1EF] bg-white overflow-hidden hover:shadow-xl transition-shadow group">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#EFE6F4]">
                  <img src={post.image} alt={post.title[locale]} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-5">
                  <span className="inline-block mb-2 text-[10px] font-bold tracking-wider text-[#7A0C6F] uppercase">
                    {locale === 'ar' ? 'مقال تعليمي' : 'Educational Article'}
                  </span>
                  <h3 className="text-lg font-bold text-[#0D0811] leading-snug">{post.title[locale]}</h3>
                  <p className="mt-3 text-sm text-[#5C4E64] leading-relaxed">{post.excerpt[locale]}</p>
                  <div className="mt-4 flex items-center justify-between text-xs text-[#6E5F77]">
                    <span>{post.date[locale]}</span>
                    <a href="#" className="text-[#7A0C6F] hover:text-[#E216CF] cursor-pointer">
                      {locale === 'ar' ? 'اقرأ المزيد' : 'Read more'}
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
           الاعتمادات والشهادات — ACCREDITATIONS & CERTIFICATIONS
           ========================================== */}
      <section id="clinical-accreditations" className="border-y border-[#EAE1EF] bg-[#FAF8FC] py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12">
            <div>
              <div className="font-mono-num text-xs font-semibold tracking-wider text-[#7A0C6F] uppercase">
                {locale === 'ar' ? 'الاعتمادات والشهادات' : 'ACCREDITATIONS & CERTIFICATIONS'}
              </div>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0D0811]">
                {locale === 'ar' ? 'معتمدة من أقوى الجهات الرقابية والأكاديمية' : 'Certified by Leading Regulatory & Academic Bodies'}
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ACCREDITATIONS.map((acc) => (
              <div key={acc.id} className="rounded-3xl border border-[#EAE1EF] bg-white p-8 text-center shadow-sm hover:shadow-md transition-shadow group">
                <ShieldCheck className="mx-auto h-10 w-10 rounded-full bg-[#FAF0FD] text-[#7A0C6F] mb-4" />
                <h4 className="text-lg font-bold text-[#0D0811] mb-2">{acc.name[locale]}</h4>
                <p className="text-xs text-[#5C4E64] leading-relaxed">{acc.type[locale]}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 rounded-3xl border border-[#EAE1EF] bg-white p-10 md:p-16 shadow-sm">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h3 className="text-2xl sm:text-3xl font-bold text-[#0D0811] mb-4">
                {locale === 'ar' ? 'شركاؤنا الاستراتيجيون' : 'Our Strategic Partners'}
              </h3>
              <p className="text-sm text-[#5C4E64]">
                {locale === 'ar' ? 'نتعاون مع أبرز العلامات التجارية في صناعة الجمال والعناية بالبشرة.' : 'We collaborate with leading brands in the beauty and skincare industry.'}
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
              {PARTNERS.map((partner) => (
                <div key={partner.id} className="flex items-center justify-center h-16 w-48 bg-white rounded-2xl p-4 shadow-sm border border-[#EAE1EF] hover:shadow-md transition-shadow group-hover:scale-105">
                  <img src={partner.logo} alt={partner.enName} className="h-10 w-auto object-contain opacity-80 group-hover:opacity-100 transition-opacity" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
           embedded videos — EMBEDDED VIDEO LINKS
           ========================================== */}
      <section id="clinical-embedded-videos" className="border-y border-[#EAE1EF] bg-white py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12">
            <div>
              <div className="font-mono-num text-xs font-semibold tracking-wider text-[#7A0C6F] uppercase">
                {locale === 'ar' ? 'فيديوهات تدريب مدمجة' : 'EMBEDDED TRAINING VIDEOS'}
              </div>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0D0811]">
                {locale === 'ar' ? 'محتوى فيديو تعليمي من أكاديمية توب بيوتي' : 'Educational Video Content from Top Beauty Academy'}
              </h2>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="rounded-3xl border border-[#EAE1EF] bg-[#FAF8FC] p-6 md:p-10 shadow-sm">
              <div className="relative aspect-video overflow-hidden rounded-2xl border border-[#DFD2E6] bg-[#EFE6F4] mb-6">
                <iframe
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                  title="Top Beauty Training Video"
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
              <h3 className="text-lg font-bold text-[#0D0811] mb-2">
                {locale === 'ar' ? 'دورة تصفيف الشعر الاحترافي' : 'Professional Hair Styling Course'}
              </h3>
              <p className="text-sm text-[#5C4E64] leading-relaxed">
                {locale === 'ar'
                  ? 'نظرة شاملة على دورة تصفيف الشعر المعتمدة، بما في ذلك الأساليب الحديثة والتقنيات المتقدمة المستخدمة في الأكاديمية.'
                  : 'A comprehensive overview of the certified hair styling course, including modern styling methods and advanced techniques used at the academy.'}
              </p>
            </div>
            <div className="rounded-3xl border border-[#EAE1EF] bg-[#FAF8FC] p-6 md:p-10 shadow-sm">
              <div className="relative aspect-video overflow-hidden rounded-2xl border border-[#DFD2E6] bg-[#EFE6F4] mb-6">
                <iframe
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                  title="Top Beauty Skincare Video"
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
              <h3 className="text-lg font-bold text-[#0D0811] mb-2">
                {locale === 'ar' ? 'أساسيات العناية بالبشرة الطبية' : 'Medical Skincare Fundamentals'}
              </h3>
              <p className="text-sm text-[#5C4E64] leading-relaxed">
                {locale === 'ar'
                  ? 'دليل عملي للأساسيات العلمية للعناية بالبشرة،.types أنواع البشرة، وكيفية اختيار المنتجات المناسبة لكل حالة.'
                  : 'A practical guide to the scientific fundamentals of skincare, skin types, and how to choose the right products for each condition.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
           سابقة الأعمال — PORTFOLIO / PREVIOUS WORK
           ========================================== */}
      <section id="clinical-portfolio" className="border-y border-[#EAE1EF] bg-white py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12">
            <div>
              <div className="font-mono-num text-xs font-semibold tracking-wider text-[#7A0C6F] uppercase">
                {locale === 'ar' ? 'سابقة الأعمال' : 'PREVIOUS WORK'}
              </div>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0D0811]">
                {locale === 'ar' ? 'مشاريع مختارة ودورات سابقة' : 'Selected Projects & Past Courses'}
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PORTFOLIO.map((item) => (
              <div key={item.id} className="rounded-3xl border border-[#EAE1EF] bg-white overflow-hidden hover:shadow-xl transition-shadow group cursor-pointer">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#EFE6F4] group-hover:opacity-90 transition-opacity">
                  <img src={item.image} alt={item.title[locale]} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                    <Play className="h-8 w-8 rounded-full bg-white text-[#0D0811] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-bold text-[#0D0811]">{item.title[locale]}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
           شركاء — PARTNERS (standalone section if needed)
           ========================================== */}
      <section id="clinical-partners" className="border-y border-[#EAE1EF] bg-[#FAF8FC] py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="text-center mb-16">
            <div className="font-mono-num text-xs font-semibold tracking-wider text-[#7A0C6F] uppercase">
              {locale === 'ar' ? 'شركاؤنا الاستراتيجيون' : 'STRATEGIC PARTNERS'}
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0D0811]">
              {locale === 'ar' ? 'نحظى بثقة أقوى العلامات في صناعة الجمال' : 'Trusted by Leading Beauty Brands'}
            </h2>
          </div>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {PARTNERS.map((partner) => (
              <div key={partner.id} className="flex items-center justify-center h-16 w-48 bg-white rounded-2xl p-4 shadow-sm border border-[#EAE1EF] hover:shadow-md transition-shadow group-hover:scale-105">
                <img src={partner.logo} alt={partner.enName} className="h-10 w-auto object-contain opacity-80 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
           شركة بروفايل PDF DOWNLOAD
           ========================================== */}
      <section id="clinical-company-profile" className="border-y border-[#EAE1EF] bg-white py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="rounded-3xl border border-[#EAE1EF] bg-gradient-to-br from-[#0D0811] via-[#7A0C6F] to-[#E216CF] p-10 md:p-16 text-white text-center shadow-xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 mb-6">
              <FileText className="h-4 w-4 text-[#FAF5FC]" />
              <span className="text-xs font-semibold uppercase tracking-wider">
                {locale === 'ar' ? 'ملف الشركة' : 'Company Profile'}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              {locale === 'ar' ? 'تحميل ملف شركة توب بيوتي' : 'Download Top Beauty Company Profile'}
            </h2>
            <p className="text-[#D7C7DF]/90 text-sm leading-relaxed max-w-lg mx-auto mb-8">
              {locale === 'ar'
                ? 'تعرف على رؤيتنا، خدماتنا، شراكاتنا، وسابقة أعمالنا في ملف الشركة الشامل. umfasst جميع المعلومات عن أكاديمية توب بيوتي التدريبية المعتمدة.'
                : 'Discover our vision, services, partnerships, and previous work in our comprehensive company profile. Includes all information about the accredited Top Beauty Training Academy.'}
            </p>
            <a
              href="/files/top-beauty-company-profile.pdf"
              download="top-beauty-company-profile.pdf"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-8 py-3.5 text-[#0D0811] font-semibold hover:bg-[#FAF5FC] transition-colors shadow-lg cursor-pointer"
            >
              <FileText className="h-5 w-5" />
              <span>{locale === 'ar' ? 'تحميل ملف PDF' : 'Download PDF'}</span>
            </a>
          </div>
        </div>
      </section>

      {/* ==========================================
           CLINICAL FOOTER
           ========================================== */}
      <footer className="bg-[#0D0811] text-[#D7C7DF] pt-16 pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 border-b border-white/10 pb-12">
            <div className="space-y-4">
              <BrandLogo variant="dark" size="lg" />
              <p className="text-xs leading-relaxed text-[#A391AD]">
                {locale === 'ar'
                  ? 'أكاديمية تدريبية معتمدة من المؤسسة العامة للتدريب التقني والمهني في مجالات التجميل، العناية بالبشرة، تصفيف الشعر، والتجميل غير الجراحي.'
                  : 'TVTC-accredited training academy in makeup, skincare, hair styling, and non-surgical aesthetics.'}
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-[#E216CF] hover:text-[#E216CF] transition-colors">
                  <Share2 className="h-5 w-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-[#E216CF] hover:text-[#E216CF] transition-colors">
                  <Share2 className="h-5 w-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-[#E216CF] hover:text-[#E216CF] transition-colors">
                  <Share2 className="h-5 w-5" />
                </a>
              </div>
            </div>
            {SAUDI_BRANCHES.map((b) => (
              <div key={b.id} className="space-y-2 text-xs">
                <div className="flex items-center gap-1.5 font-semibold text-white">
                  <MapPin className="h-3.5 w-3.5 text-[#E216CF]" />
                  <span>{b.name[locale]}</span>
                </div>
                <div className="text-[#A391AD]">{b.hours[locale]}</div>
                <div className="font-mono-num text-[#E3A3EF]" dir="ltr">
                  {b.phone}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#7E6E88]">
            <span>
              {locale === 'ar'
                ? '© ٢٠٢٦ أكاديمية توب بيوتي · المملكة العربية السعودية · جميع الحقوق محفوظة'
                : '© 2026 Top Beauty Academy · Saudi Arabia · All Rights Reserved'}
            </span>
            <span>
              {locale === 'ar'
                ? 'معتمد من TVTC و MOH · الأجهزة معتمدة FDA & SFDA'
                : 'TVTC & MOH Certified · Devices FDA & SFDA Cleared'}
            </span>
          </div>
        </div>
      </footer>
    </div>
  )
}
