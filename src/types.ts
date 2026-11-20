export type Locale = 'ar' | 'en'

export type PagePath =
  | '/'
  | '/about'
  | '/courses'
  | '/trainers'
  | '/portfolio'
  | '/accreditations'
  | '/partners'
  | '/affiliate'
  | '/blog'
  | '/contact'

export interface BilingualText {
  ar: string
  en: string
}

export type InquiryType = 'course' | 'partnership' | 'corporate' | 'affiliate' | 'general'

export interface BookingPrefill {
  type?: InquiryType
  service?: string
  track?: string
  price?: number
  specialist?: string
}

export type CourseTrackId = 'makeup' | 'hair' | 'skincare' | 'non-surgical'

export interface ServicePillar {
  id: CourseTrackId
  number: string
  title: BilingualText
  shortDesc: BilingualText
  longDesc: BilingualText
  outcomes: BilingualText[]
  image: string
}

export interface CourseItem {
  id: string
  trackId: CourseTrackId
  badgeNumber: string
  title: BilingualText
  subtitle: BilingualText
  duration: BilingualText
  hours: number
  mode: BilingualText
  location: BilingualText
  level: BilingualText
  price: number
  accredited: boolean
  featured?: boolean
  image: string
  modules: BilingualText[]
  whoIsItFor: BilingualText
}

export interface TrainerCertificate {
  title: BilingualText
  issuer?: BilingualText
  image?: string
}

export interface TrainerItem {
  id: string
  name: BilingualText
  role: BilingualText
  trackId: CourseTrackId
  trackLabel: BilingualText
  origin: BilingualText
  experience: BilingualText
  bio: BilingualText
  highlights: BilingualText[]
  certificates?: TrainerCertificate[]
  image: string
}

export interface PortfolioProject {
  id: string
  number: string
  title: BilingualText
  city: BilingualText
  edition: BilingualText
  category: BilingualText
  summary: BilingualText
  details: BilingualText
  metrics: { label: BilingualText; value: string }[]
  highlights: BilingualText[]
  image: string
}

export interface PartnerItem {
  id: string
  nameAr: string
  nameEn: string
  role: BilingualText
  description: BilingualText
  collaborationAreas: BilingualText[]
  logo: string
}

export interface BlogPostItem {
  id: string
  slug: string
  category: CourseTrackId | 'events'
  categoryLabel: BilingualText
  title: BilingualText
  excerpt: BilingualText
  readTime: BilingualText
  date: BilingualText
  author: BilingualText
  image: string
  paragraphs: BilingualText[]
  keyTakeaways: BilingualText[]
}
