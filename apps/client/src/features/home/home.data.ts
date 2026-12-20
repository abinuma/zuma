import type { Language } from '../catalog/types'
import { placeholderImages } from '../../lib/placeholderImages'

export type HomeCopy = {
  brand: string
  brandSub: string
  home: string
  services: string
  portfolio: string
  about: string
  contact: string
  heroTitle: string
  heroDescription: string
  explore: string
  cardExplore: string
  servicesTitle: string
  servicesDescription: string
  viewAll: string
  whyTitle: string
  whyDescription: string
  portfolioTitle: string
  portfolioDescription: string
  viewPortfolio: string
  ctaTitle: string
  ctaDescription: string
  chat: string
  footerTagline: string
  quickLinks: string
  contactDetails: string
  menuOpen: string
  menuClose: string
  heroBadge: string
  heroImage: string
  heroImageAlt: string
  heroCaption: string
  heroCaptionAm: string
  exploreShort: string
  serviceCards: Array<{ title: string; description: string; slug: string }>
  whyCards: Array<{ icon: string; title: string; description: string }>
  portfolioTiles: Array<{ label: string; placeholder: string; image: string; featured?: boolean }>
}

export const homeCopy: Record<Language, HomeCopy> = {
  en: {
    brand: 'Zuma',
    brandSub: 'Printing and Advertising',
    home: 'Home',
    services: 'Services',
    portfolio: 'Portfolio',
    about: 'About Us',
    contact: 'Contact Us',
    heroTitle: 'Bringing Your Ideas to Life Through Print.',
    heroDescription:
      'From business essentials to creative custom prints, Zuma Printing and Advertising turns your ideas into high-quality printed products.',
    explore: 'Explore Our Services',
    cardExplore: 'Explore',
    servicesTitle: 'What We Create',
    servicesDescription:
      'Explore our printing and design services, tailored to bring your ideas to life.',
    viewAll: 'View All Services',
    whyTitle: 'Why Choose Zuma?',
    whyDescription:
      'We combine creativity, attention to detail, and professional printing to help bring your ideas to life.',
    portfolioTitle: 'A Glimpse of Our Work',
    portfolioDescription: 'Explore selected examples of printing and design projects.',
    viewPortfolio: 'View Our Portfolio',
    ctaTitle: "Have an Idea? Let's Bring It to Life.",
    ctaDescription:
      'Whether you need business printing, promotional materials, or a custom design, Zuma is ready to help.',
    chat: 'Chat on WhatsApp',
    footerTagline: 'Your partner for quality printing and creative design.',
    quickLinks: 'Quick Links',
    contactDetails: 'Contact details will be confirmed.',
    menuOpen: 'Open navigation menu',
    menuClose: 'Close navigation menu',
    heroBadge: 'Hadero, Kambata · Print & Design',
    heroImage: placeholderImages.hero,
    heroImageAlt: 'Zuma printing shop with a worker using a heat press',
    heroCaption: 'Commercial & Custom Print Production',
    heroCaptionAm: 'ዙማ ማተሚያ',
    exploreShort: 'Explore',
    serviceCards: [
      { title: 'Apparel Printing', description: 'T-shirts, uniforms, and custom clothing prints.', slug: 'apparel' },
      { title: 'Business Printing', description: 'Cards, flyers, brochures & stationery.', slug: 'business' },
      { title: 'Large Format', description: 'Banners, posters, and mesh printing.', slug: 'large-format' },
      { title: 'Stickers & Labels', description: 'Custom stickers and product labels.', slug: 'stickers' },
      { title: 'Certificates & Invites', description: 'Certificates and formal invitation cards.', slug: 'certificates' },
      { title: 'Graphic Design', description: 'Creative design services for businesses and individuals.', slug: 'design' },
    ],
    whyCards: [
      { icon: 'verified', title: 'Quality Focus', description: 'Careful attention to the quality and presentation of printed work.' },
      { icon: 'palette', title: 'Creative Solutions', description: 'Printing and design services for different needs.' },
      { icon: 'straighten', title: 'Attention to Detail', description: "A focus on delivering work that reflects each customer's requirements." },
      { icon: 'support_agent', title: 'Customer-Focused Service', description: 'Helping customers find suitable printing solutions.' },
    ],
    portfolioTiles: [
      { label: 'Custom T-Shirt Printing', placeholder: 'Custom T-Shirt Printing', image: placeholderImages.apparelFlatlay, featured: true },
      { label: 'Business Cards', placeholder: 'Business Cards', image: placeholderImages.businessCards },
      { label: 'Advertising Banners', placeholder: 'Advertising Banners', image: placeholderImages.largeBuilding },
      { label: 'Posters & Flyers', placeholder: 'Posters & Flyers', image: placeholderImages.businessFlyers },
      { label: 'Stickers & Labels', placeholder: 'Stickers & Labels', image: placeholderImages.stickersCollection },
    ],
  },
  am: {
    brand: 'ዙማ',
    brandSub: 'ማተሚያ እና ማስታወቂያ',
    home: 'መነሻ',
    services: 'አገልግሎቶች',
    portfolio: 'ሥራዎቻችን',
    about: 'ስለ እኛ',
    contact: 'ያግኙን',
    heroTitle: 'ሀሳብዎን በጥራት ህትመት ወደ እውነት እንቀይራለን።',
    heroDescription:
      'ከቢሮ አስፈላጊ ህትመቶች እስከ ልዩ የፈጠራ ሥራዎች፣ ዙማ ማተሚያ እና ማስታወቂያ ሀሳብዎን ወደ ጥራት ያለው የታተመ ውጤት ይቀይራል።',
    explore: 'አገልግሎቶችን ይመልከቱ',
    cardExplore: 'ይመልከቱ',
    servicesTitle: 'የምንሰራቸው ሥራዎች',
    servicesDescription: 'ሀሳብዎን ወደ እውነት ለመቀየር የተዘጋጁ የህትመት እና የግራፊክ ዲዛይን አገልግሎቶቻችንን ይመልከቱ።',
    viewAll: 'ሁሉንም አገልግሎቶች ይመልከቱ',
    whyTitle: 'ለምን ዙማን ይመርጣሉ?',
    whyDescription: 'ፈጠራን፣ ለዝርዝር ትኩረትን እና ሙያዊ ህትመትን በማዋሃድ ሀሳብዎን እንገነባለን።',
    portfolioTitle: 'የሥራዎቻችን እይታ',
    portfolioDescription: 'የተመረጡ የህትመት እና የዲዛይን ፕሮጀክቶችን ይመልከቱ።',
    viewPortfolio: 'ሥራዎቻችንን ይመልከቱ',
    ctaTitle: 'ሀሳብ አለዎት? ወደ እውነት እንቀይረው።',
    ctaDescription: 'የንግድ ህትመት፣ የማስታወቂያ ቁሳቁሶች ወይም ልዩ ዲዛይን ቢፈልጉ ዙማ እርስዎን ለመርዳት ዝግጁ ነው።',
    chat: 'በዋትስአፕ ያውሩን',
    footerTagline: 'ለጥራት ህትመት እና ለፈጠራ ዲዛይን አጋርዎ።',
    quickLinks: 'ፈጣን አገናኞች',
    contactDetails: 'የእውቂያ መረጃ ይረጋገጣል።',
    menuOpen: 'የአሰሳ ምናሌን ክፈት',
    menuClose: 'የአሰሳ ምናሌን ዝጋ',
    // TODO: native-speaker review
    heroBadge: 'Hadero, Kambata · ህትመት እና ዲዛይን',
    heroImage: placeholderImages.hero,
    heroImageAlt: 'የዙማ ማተሚያ ሱቅ እና በሙቀት ማተሚያ የሚሰራ ሰራተኛ',
    // TODO: native-speaker review
    heroCaption: 'የንግድ እና ልዩ ህትመት ምርት',
    heroCaptionAm: 'ዙማ ማተሚያ',
    // TODO: native-speaker review
    exploreShort: 'ይመልከቱ',
    serviceCards: [
      // TODO: native-speaker review
      { title: 'የልብስ ህትመት', description: 'ቲሸርቶች፣ ዩኒፎርሞች እና ልዩ የልብስ ህትመት።', slug: 'apparel' },
      // TODO: native-speaker review
      { title: 'የንግድ ህትመት', description: 'ካርዶች፣ ፍላየሮች፣ ብሮሹሮች እና የጽህፈት መሳሪያዎች።', slug: 'business' },
      // TODO: native-speaker review
      { title: 'ትልቅ መጠን ህትመት', description: 'ባነሮች፣ ፖስተሮች እና ሜሽ ህትመት።', slug: 'large-format' },
      // TODO: native-speaker review
      { title: 'ተለጣፊዎች እና መለያዎች', description: 'ልዩ ተለጣፊዎች እና የምርት መለያዎች።', slug: 'stickers' },
      // TODO: native-speaker review
      { title: 'ሰርተፊኬቶች እና ግብዣዎች', description: 'ሰርተፊኬቶች እና መደበኛ የግብዣ ካርዶች።', slug: 'certificates' },
      // TODO: native-speaker review
      { title: 'ግራፊክ ዲዛይን', description: 'ለንግዶች እና ለግለሰቦች የፈጠራ ዲዛይን አገልግሎት።', slug: 'design' },
    ],
    whyCards: [
      // TODO: native-speaker review
      { icon: 'verified', title: 'የጥራት ትኩረት', description: 'ለታተመ ስራ ጥራት እና አቀራረብ ጥንቃቄ ያለው ትኩረት።' },
      // TODO: native-speaker review
      { icon: 'palette', title: 'የፈጠራ መፍትሄዎች', description: 'ለተለያዩ ፍላጎቶች የህትመት እና ዲዛይን አገልግሎቶች።' },
      // TODO: native-speaker review
      { icon: 'straighten', title: 'ለዝርዝር ትኩረት', description: 'የደንበኛውን ፍላጎት የሚያንጸባርቅ ስራ ለማቅረብ ትኩረት።' },
      // TODO: native-speaker review
      { icon: 'support_agent', title: 'ደንበኛን ያማከለ አገልግሎት', description: 'ደንበኞች ተስማሚ የህትመት መፍትሄዎችን እንዲያገኙ መርዳት።' },
    ],
    portfolioTiles: [
      // TODO: native-speaker review
      { label: 'የቲሸርት ህትመት', placeholder: 'የቲሸርት ህትመት', image: placeholderImages.apparelFlatlay, featured: true },
      // TODO: native-speaker review
      { label: 'የንግድ ካርዶች', placeholder: 'የንግድ ካርዶች', image: placeholderImages.businessCards },
      // TODO: native-speaker review
      { label: 'የማስታወቂያ ባነሮች', placeholder: 'የማስታወቂያ ባነሮች', image: placeholderImages.largeBuilding },
      // TODO: native-speaker review
      { label: 'ፖስተሮች እና ፍላየሮች', placeholder: 'ፖስተሮች እና ፍላየሮች', image: placeholderImages.businessFlyers },
      // TODO: native-speaker review
      { label: 'ተለጣፊዎች እና መለያዎች', placeholder: 'ተለጣፊዎች እና መለያዎች', image: placeholderImages.stickersCollection },
    ],
  },
}

export const serviceImages = [
  placeholderImages.apparelFlatlay,
  placeholderImages.businessStationery,
  placeholderImages.largeBuilding,
  placeholderImages.stickersCollection,
  placeholderImages.certificatesDiplomas,
  placeholderImages.designLogo,
]
export const services = [
  ['Apparel Printing', 'T-shirts, uniforms, and custom clothing prints.'],
  ['Business Printing', 'Business cards, flyers, brochures, and stationery.'],
  ['Large Format Printing', 'Banners, posters, and mesh printing.'],
  ['Stickers & Labels', 'Custom stickers and product labels.'],
  ['Certificates & Invitations', 'Certificates, invitation cards, and related printed materials.'],
  ['Graphic Design', 'Creative design services for businesses and individuals.'],
] as const
export const portfolioLabels = [
  'Custom T-Shirt Printing',
  'Business Cards',
  'Advertising Banners',
  'Posters & Flyers',
  'Stickers & Labels',
]


