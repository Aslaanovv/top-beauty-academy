export type ConceptId = 'noir' | 'botanica' | 'clinical'
export type Locale = 'ar' | 'en'

export interface BilingualText {
  ar: string
  en: string
}

export interface BookingPrefill {
  service?: string
  price?: number
  branch?: string
  specialist?: string
}

export interface ConceptMeta {
  id: ConceptId
  number: string
  codeName: BilingualText
  tagline: BilingualText
  positioning: BilingualText
  bestFor: BilingualText
  targetAudience: BilingualText
  revenueModel: BilingualText
  palette: { hex: string; name: string }[]
  typography: string
  signatureFeatures: BilingualText[]
}

export interface ApothecaryProduct {
  id: string
  name: BilingualText
  subtitle: BilingualText
  volume: string
  price: number
  tag: BilingualText
  ingredients: BilingualText
  image: string
}
