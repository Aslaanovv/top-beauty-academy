import { Suspense, lazy, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Toaster, toast } from 'sonner'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { RegistrationModal } from './components/modals/RegistrationModal'
import { NAV_ITEMS } from './data/academyData'
import { RouterProvider, forceScrollToTop, useRouter } from './lib/router'
import { HomePage } from './pages/HomePage'
import { PreviewRibbon } from './components/ui/PreviewRibbon'
import type { BookingPrefill, Locale } from './types'

const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
)
const CoursesPage = lazy(() =>
  import('./pages/CoursesPage').then((m) => ({ default: m.CoursesPage }))
)
const TrainersPage = lazy(() =>
  import('./pages/TrainersPage').then((m) => ({ default: m.TrainersPage }))
)
const PortfolioPage = lazy(() =>
  import('./pages/PortfolioPage').then((m) => ({ default: m.PortfolioPage }))
)
const AccreditationsPage = lazy(() =>
  import('./pages/AccreditationsPage').then((m) => ({ default: m.AccreditationsPage }))
)
const PartnersPage = lazy(() =>
  import('./pages/PartnersPage').then((m) => ({ default: m.PartnersPage }))
)
const AffiliatePage = lazy(() =>
  import('./pages/AffiliatePage').then((m) => ({ default: m.AffiliatePage }))
)
const BlogPage = lazy(() =>
  import('./pages/BlogPage').then((m) => ({ default: m.BlogPage }))
)
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
)

function PageFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-white">
      <div className="h-9 w-9 rounded-full border-2 border-[#7B1E7A]/20 border-t-[#7B1E7A] animate-spin" />
    </div>
  )
}

function MountedRouteScrollGuard({ routeKey }: { routeKey: string }) {
  useEffect(() => {
    forceScrollToTop()
  }, [routeKey])
  return null
}

function AcademyShell() {
  const { path, searchParams } = useRouter()
  const routeKey = `${path}?${searchParams.toString()}`
  const [locale, setLocale] = useState<Locale>('ar')
  const [bookingOpen, setBookingOpen] = useState(false)
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill | undefined>(undefined)

  useEffect(() => {
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.lang = locale
  }, [locale])

  useEffect(() => {
    const activeNav = NAV_ITEMS.find((n) => n.path === path)
    const pageLabel = activeNav
      ? activeNav.label[locale]
      : path === '/blog'
        ? locale === 'ar' ? 'المدونة' : 'Blog'
        : ''
    document.title =
      locale === 'ar'
        ? `توب بيوتي | ${pageLabel || 'أكاديمية تدريبية معتمدة'}`
        : `Top Beauty Academy | ${pageLabel || 'TVTC Accredited'}`
    forceScrollToTop()
  }, [path, locale])

  const handleOpenBooking = (prefill?: BookingPrefill) => {
    setBookingPrefill(prefill)
    setBookingOpen(true)
  }

  const handleToggleLocale = () => {
    const next: Locale = locale === 'ar' ? 'en' : 'ar'
    setLocale(next)
    toast.info(
      next === 'ar' ? 'تم التحويل إلى النسخة العربية' : 'Switched to English'
    )
  }

  const renderPage = () => {
    switch (path) {
      case '/':
        return <HomePage locale={locale} onOpenBooking={handleOpenBooking} />
      case '/about':
        return <AboutPage locale={locale} onOpenBooking={handleOpenBooking} />
      case '/courses':
        return <CoursesPage locale={locale} onOpenBooking={handleOpenBooking} />
      case '/trainers':
        return <TrainersPage locale={locale} />
      case '/portfolio':
        return <PortfolioPage locale={locale} onOpenBooking={handleOpenBooking} />
      case '/accreditations':
        return <AccreditationsPage locale={locale} onOpenBooking={handleOpenBooking} />
      case '/partners':
        return <PartnersPage locale={locale} onOpenBooking={handleOpenBooking} />
      case '/affiliate':
        return <AffiliatePage locale={locale} onOpenBooking={handleOpenBooking} />
      case '/blog':
        return <BlogPage locale={locale} onOpenBooking={handleOpenBooking} />
      case '/contact':
        return <ContactPage locale={locale} />
      default:
        return <HomePage locale={locale} onOpenBooking={handleOpenBooking} />
    }
  }

  return (
    <div
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen flex flex-col bg-white text-[#221229] font-ui selection:bg-[#7B1E7A]/15"
    >
      <Toaster
        position={locale === 'ar' ? 'top-left' : 'top-right'}
        theme="light"
        richColors
      />

      <Navbar
        locale={locale}
        onToggleLocale={handleToggleLocale}
        onOpenBooking={handleOpenBooking}
      />

      <main className="flex-1 bg-white">
        <Suspense fallback={<PageFallback />}>
          <MountedRouteScrollGuard routeKey={routeKey} />
          <motion.div
            key={routeKey}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            {renderPage()}
          </motion.div>
        </Suspense>
      </main>

      <Footer locale={locale} onOpenBooking={handleOpenBooking} />

      <RegistrationModal
        open={bookingOpen}
        onOpenChange={setBookingOpen}
        locale={locale}
        prefill={bookingPrefill}
      />

      <PreviewRibbon />
    </div>
  )
}

export function App() {
  return (
    <RouterProvider>
      <AcademyShell />
    </RouterProvider>
  )
}

export default App
