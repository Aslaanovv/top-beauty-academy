import { useEffect, useState } from 'react'
import { Toaster, toast } from 'sonner'
import { LuxuryBookingModal } from './components/ui/LuxuryBookingModal'
import { ConceptClinical } from './concepts/ConceptClinical'
import type { BookingPrefill, Locale } from './types'

export function App() {
  const [locale, setLocale] = useState<Locale>('ar')
  const [bookingOpen, setBookingOpen] = useState(false)
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill | undefined>(undefined)

  useEffect(() => {
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.lang = locale
  }, [locale])

  const handleOpenBooking = (prefill?: BookingPrefill) => {
    setBookingPrefill(prefill)
    setBookingOpen(true)
  }

  const handleToggleLocale = () => {
    const next: Locale = locale === 'ar' ? 'en' : 'ar'
    setLocale(next)
    toast.info(next === 'ar' ? 'تم التحويل للنسخة العربية (RTL)' : 'Switched to English (LTR)')
  }

  return (
    <>
      <Toaster position={locale === 'ar' ? 'top-left' : 'top-right'} theme="light" richColors />

      <ConceptClinical
        locale={locale}
        onOpenBooking={handleOpenBooking}
        onToggleLocale={handleToggleLocale}
      />

      {/* Concierge Booking Sheet */}
      <LuxuryBookingModal
        open={bookingOpen}
        onOpenChange={setBookingOpen}
        concept="clinical"
        locale={locale}
        prefill={bookingPrefill}
      />
    </>
  )
}

export default App
