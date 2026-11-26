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

export interface SplitHeadline {
  before: BilingualText
  accent: BilingualText
  after?: BilingualText
}

export type InquiryType = 'course' | 'partnership' | 'corporate' | 'affiliate' | 'general'

export interface BookingPrefill {
  type?: InquiryType
  service?: string
  track?: string
  price?: number
  /** Preferred trainer name, chosen on a course card */
  specialist?: string
  programId?: string
  courseId?: string
  trainerId?: string
  offeringId?: string
  cityId?: TrainingCityId
}

export type CourseTrackId = 'makeup' | 'hair' | 'skincare' | 'spa'

export type TrainingCityId = 'riyadh'

export interface ServicePillar {
  id: CourseTrackId
  number: string
  title: BilingualText
  shortDesc: BilingualText
  longDesc: BilingualText
  outcomes: BilingualText[]
  image: string
}

export interface SubscriptionPackage {
  id: 'tamayuz' | 'economy'
  badge: BilingualText
  name: BilingualText
  priceBefore: number
  priceAfter: number
  featured?: boolean
  summary: BilingualText
  perks: BilingualText[]
}

export interface CourseItem {
  id: string
  trackId: CourseTrackId
  badgeNumber: string
  title: BilingualText
  subtitle: BilingualText
  duration: BilingualText
  schedule?: BilingualText
  hours?: number
  mode: BilingualText
  location: BilingualText
  level: BilingualText
  price?: number
  originalPrice?: number
  accredited?: boolean
  featured?: boolean
  image: string
  modules: BilingualText[]
  whoIsItFor: BilingualText
}

export type TrainingOfferingKind = 'course' | 'masterclass' | 'festival'

export interface TrainingOffering {
  id: string
  kind: TrainingOfferingKind
  trackId?: CourseTrackId
  trainerId?: string
  /** Use for a group of presenters when individual names are not confirmed. */
  presenterLabel?: BilingualText
  title: BilingualText
  date: BilingualText
  time: BilingualText
  duration: BilingualText
  location: BilingualText
  description: BilingualText
  /** Trainer-specific curriculum shown in the booking modal (offering course tab). */
  modulesObjective?: BilingualText
  modules?: BilingualText[]
  /** Omit until an offering-specific fee is approved. */
  price?: number | null
}

export interface ProgramTimelineItem {
  date: BilingualText
  label: BilingualText
  kind: 'training' | 'rest' | 'masterclass' | 'competition'
}

export interface TrainerCertificate {
  title: BilingualText
  issuer?: BilingualText
  year?: string
  image?: string
}

export interface TrainerSocialLinks {
  tiktok?: string
  facebook?: string
  instagram?: string
}

export interface TrainerItem {
  id: string
  featuredLead?: boolean
  name: BilingualText
  role: BilingualText
  /** Directory filter for the trainer's stated specialty, not a course assignment. */
  trackId: CourseTrackId
  trackLabel: BilingualText
  specialtiesLine: BilingualText
  origin: BilingualText
  experience: BilingualText
  personalQuote?: BilingualText
  teaserBio: BilingualText
  bio: BilingualText
  credentialsSummary?: BilingualText
  /** Work-sample gallery shown with the trainer's offerings */
  workSamples?: string[]
  highlights: BilingualText[]
  clinicalSpecialties?: BilingualText[]
  certificates?: TrainerCertificate[]
  socials?: TrainerSocialLinks
  image?: string
  imagePosition?: string
}

export interface GuestMasterItem {
  id: string
  name: BilingualText
  specialty: BilingualText
  country: BilingualText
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
  logoLight: string
}

export interface BlogPostItem {
  id: string
  slug: string
  audience: 'trainees' | 'clients'
  category: CourseTrackId | 'events' | 'career'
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
