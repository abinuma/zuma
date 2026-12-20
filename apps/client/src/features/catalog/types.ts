export type Language = 'en' | 'am'
export type Category = 'all' | 'apparel' | 'business' | 'marketing' | 'events'

export type Copy = {
  brand: string
  brandSub: string
  home: string
  services: string
  portfolio: string
  about: string
  contact: string
  pageLabel: string
  title: string
  intro: string
  catalogLabel: string
  catalogTitle: string
  catalogDescription: string
  browseLabel: string
  all: string
  apparel: string
  business: string
  marketing: string
  events: string
  learnMore: string
  inquiryTitle: string
  inquiryDescription: string
  contactUs: string
  footerTagline: string
  quickLinks: string
  contactDetails: string
  menuOpen: string
  menuClose: string
}

export type CatalogItem = {
  id: string
  category: Exclude<Category, 'all'>
  icon: string
  title: Record<Language, string>
  description: Record<Language, string>
  image: string
  imageAlt: Record<Language, string>
}

export type CatalogDetailCopy = {
  allServices: string
  inquireHeading: string
  askOnWhatsApp: string
  relatedHeading: string
  relatedDescription: string
  extraDescription: string
  askContext: (item: string) => string
  ctaHeading: string
  ctaDescription: string
  ctaContact: string
  ctaWhatsApp: string
}
