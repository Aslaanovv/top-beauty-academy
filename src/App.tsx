import { useEffect, useState } from 'react'
import { Toaster, toast } from 'sonner'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { RegistrationModal } from './components/modals/RegistrationModal'
import { NAV_ITEMS } from './data/academyData'
import { RouterProvider, useRouter } from './lib/router'
import { AboutPage } from './pages/AboutPage'
import { AccreditationsPage } from './pages/AccreditationsPage'
import { AffiliatePage } from './pages/AffiliatePage'
import { BlogPage } from './pages/BlogPage'
import { ContactPage } from './pages/ContactPage'
import { CoursesPage } from './pages/CoursesPage'
import { HomePage } from './pages/HomePage'
import { PartnersPage } from './pages/PartnersPage'
import { PortfolioPage } from './pages/PortfolioPage'
import { TrainersPage } from './pages/TrainersPage'
import type { BookingPrefill, Locale } from './types'

function AcademyShell() {
  const { path } = useRouter()
  const [locale, setLocale] = useState<Locale>('ar')
  const [bookingOpen, setBookingOpen] = useState(false)
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill | undefined>(undefined)

  useEffect(() => {
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.lang = locale
  }, [locale])

  useEffect(() => {
    const activeNav = NAV_ITEMS.find((n) => n.path === path)
    const pageLabel = activeNav ? activeNav.label[locale] : ''
    document.title =
      locale === 'ar'
        ? `توب بيوتي | ${pageLabel || 'أكاديمية تدريبية معتمدة'}`
        : `Top Beauty Academy | ${pageLabel || 'TVTC Accredited'}`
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
        return <TrainersPage locale={locale} onOpenBooking={handleOpenBooking} />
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
      className="min-h-screen flex flex-col bg-[#FAF8FC] text-[#120618] font-clinical-sans selection:bg-[#E216CF]/20"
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

      <main className="flex-1">{renderPage()}</main>

      <Footer locale={locale} onOpenBooking={handleOpenBooking} />

      <RegistrationModal
        open={bookingOpen}
        onOpenChange={setBookingOpen}
        locale={locale}
        prefill={bookingPrefill}
      />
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
