import type { Language } from '../catalog/types'
import { placeholderImages } from '../../lib/placeholderImages'

export type AboutCopy = {
  brand: string
  brandSub: string
  home: string
  services: string
  portfolio: string
  about: string
  contact: string
  pageLabel: string
  title: string
  introOne: string
  introTwo: string
  shopPhotoTitle: string
  shopPhotoDescription: string
  storyHeading: string
  editableNote: string
  storyOne: string
  storyTwo: string
  missionHeading: string
  missionText: string
  visionHeading: string
  visionText: string
  capabilitiesHeading: string
  capabilitiesDescription: string
  exploreServices: string
  valuesHeading: string
  valuesDescription: string
  workHeading: string
  workDescription: string
  explorePortfolio: string
  whyHeading: string
  ctaHeading: string
  ctaDescription: string
  whatsapp: string
  footerTagline: string
  quickLinks: string
  contactDetails: string
  menuOpen: string
  menuClose: string
}

const common = {
  footerTagline: 'Your partner for quality printing and creative design.',
  quickLinks: 'Quick Links',
  contactDetails: 'Contact details will be confirmed.',
  menuOpen: 'Open navigation menu',
  menuClose: 'Close navigation menu',
}

export const aboutCopy: Record<Language, AboutCopy> = {
  en: {
    ...common,
    brand: 'Zuma',
    brandSub: 'Printing and Advertising',
    home: 'Home',
    services: 'Services',
    portfolio: 'Portfolio',
    about: 'About Us',
    contact: 'Contact Us',
    pageLabel: 'About Zuma Printing House',
    title: 'Who We Are',
    introOne:
      'Zuma Printing House is a printing and graphic design business based in Hadero, Kambata,Ethiopia, dedicated to helping individuals, businesses, and organizations turn their ideas into tangible printed products.',
    introTwo:
      "From everyday business essentials and custom apparel to large-format displays and creative design, our goal is to provide practical, dependable printing solutions tailored to each customer's needs.",
    shopPhotoTitle: 'Zuma Printing Shop & Team Photo',
    shopPhotoDescription:
      "Replace with a verified photograph of Zuma's print shop, equipment, or team.",
    storyHeading: 'Our Story',
    editableNote: 'Zuma Printing House',
    storyOne:
      'Zuma Printing House helps local businesses, events, and individuals turn their ideas into quality printed materials and thoughtful designs.',
    storyTwo:
      'We serve Hadero and the surrounding community with practical printing solutions, careful work, and friendly customer service.',
    missionHeading: 'Our Mission',
    missionText:
      'To deliver quality printing and design that helps every customer present their ideas with confidence.',
    visionHeading: 'Our Vision',
    visionText:
      'To be Hadero’s trusted printing and design partner for businesses and communities.',
    capabilitiesHeading: 'What We Do',
    capabilitiesDescription:
      'An overview of the core printing and graphic design capabilities Zuma Printing House offers.',
    exploreServices: 'Explore Full Services Catalog',
    valuesHeading: 'Our Values & Approach',
    valuesDescription:
      'Guiding principles that shape how Zuma Printing House approaches every customer request.',
    workHeading: 'Our Work',
    workDescription:
      'Selected placeholders for genuine completed Zuma Printing House projects across print and design.',
    explorePortfolio: 'Explore Full Portfolio',
    whyHeading: 'Why Choose Zuma Printing House?',
    ctaHeading: "Have an Idea? Let's Bring It to Life.",
    ctaDescription:
      'Reach out to Zuma Printing House to discuss your printing or graphic design project.',
    whatsapp: 'Chat on WhatsApp',
  },
  am: {
    ...common,
    brand: 'ዙማ',
    brandSub: 'ማተሚያ እና ማስታወቂያ',
    home: 'መነሻ',
    services: 'አገልግሎቶች',
    portfolio: 'ሥራዎቻችን',
    about: 'ስለ እኛ',
    contact: 'ያግኙን',
    pageLabel: 'ስለ ዙማ ማተሚያ ቤት',
    title: 'ስለ እኛ',
    introOne:
      'ዙማ ማተሚያ ቤት በሐደሮ፣ ካምባታ፣ ኢትዮጵያ የሚገኝ ሲሆን ግለሰቦችን፣ ንግዶችን እና ድርጅቶችን ሀሳባቸውን ወደ ጥራት ያለው የታተመ ውጤት እንዲቀይሩ ይረዳል።',
    introTwo:
      'ከዕለት ተዕለት የንግድ ህትመቶች እስከ ትላልቅ ባነሮች እና ዲዛይን፣ ለእያንዳንዱ ደንበኛ ፍላጎት ተስማሚ የሆነ አገልግሎት እንሰጣለን።',
    shopPhotoTitle: 'የዙማ ማተሚያ ቤት እና የቡድን ፎቶ',
    shopPhotoDescription: 'በተረጋገጠ የዙማ ማተሚያ ቤት፣ ማሽኖች ወይም የቡድን ፎቶ ይተኩ።',
    storyHeading: 'ታሪካችን',
    editableNote: 'ዙማ ማተሚያ ቤት',
    storyOne: 'ዙማ ማተሚያ ቤት የአካባቢ ንግዶችን፣ ዝግጅቶችን እና ግለሰቦችን በጥራት ህትመት እና በጥንቃቄ ዲዛይን ለመርዳት ይሰራል።',
    storyTwo: 'በሐደሮ እና በአካባቢው ላሉ ደንበኞች ተግባራዊ የህትመት መፍትሄዎችን እና ወዳጃዊ አገልግሎትን እናቀርባለን።',
    missionHeading: 'ተልዕኳችን',
    missionText: 'ጥራት ያለው ህትመት እና ዲዛይን በመስጠት የደንበኞችን ሀሳብ በእምነት እንዲያቀርቡ መርዳት።',
    visionHeading: 'ራዕያችን',
    visionText: 'በሐደሮ ለንግዶች እና ለማህበረሰቡ ታማኝ የህትመት እና የዲዛይን አጋር መሆን።',
    capabilitiesHeading: 'የምንሰራቸው ሥራዎች',
    capabilitiesDescription: 'ዙማ ማተሚያ ቤት የሚሰጣቸው ዋና የህትመት እና የግራፊክ ዲዛይን አገልግሎቶች።',
    exploreServices: 'ሙሉ አገልግሎቶችን ይመልከቱ',
    valuesHeading: 'እሴቶቻችን እና አቀራረባችን',
    valuesDescription: 'ዙማ እያንዳንዱን የደንበኛ ሥራ የሚያከናውንባቸው መርሆዎች።',
    workHeading: 'ሥራዎቻችን',
    workDescription: 'የህትመት እና የዲዛይን ሥራዎች ፎቶ ማስቀመጫ።',
    explorePortfolio: 'ሙሉ ሥራዎቻችንን ይመልከቱ',
    whyHeading: 'ለምን ዙማን ይመርጣሉ?',
    ctaHeading: 'ሀሳብ አለዎት? ወደ እውነት እንቀይረው።',
    ctaDescription: 'ስለ ህትመት ወይም ስለ ግራፊክ ዲዛይን ፕሮጀክትዎ ለመነጋገር ዙማን ያግኙ።',
    whatsapp: 'በዋትስአፕ ያውሩን',
  },
}

export const capabilities = [
  'Apparel Printing',
  'Business Printing',
  'Large Format',
  'Stickers & Labels',
  'Certificates & Invites',
  'Graphic Design',
]

export const aboutImages = {
  main: placeholderImages.aboutPrintingWorkshop,
  work: [
    placeholderImages.apparelFlatlay,
    placeholderImages.businessStationery,
    placeholderImages.largeBuilding,
    placeholderImages.aboutWorkshop,
  ],
} as const
export const capabilitiesAm = [
  'የልብስ ህትመት',
  'የንግድ ህትመት',
  'ትልቅ መጠን ህትመት',
  'ስቲከሮች እና መለያዎች',
  'የምስክር ወረቀቶች',
  'ግራፊክ ዲዛይን',
]
export const values = [
  [
    'Quality & Attention to Detail',
    'Careful review of layout, color, and finish on every project.',
  ],
  [
    'Creativity & Practical Solutions',
    'Design and printing approaches tailored to real-world use.',
  ],
  ['Customer Satisfaction', 'Focusing on results that match what each customer envisioned.'],
  [
    'Reliability & Professionalism',
    'Clear communication and respectful service from inquiry to handoff.',
  ],
  ['Understanding Customer Needs', 'Taking time to listen and recommend suitable print options.'],
] as const
export const valuesAm = [
  ['ጥራት እና ለዝርዝር ትኩረት', 'በእያንዳንዱ ፕሮጀክት ላይ የዲዛይን፣ የቀለም እና የህትመት ጥራትን መፈተሽ።'],
  ['ፈጠራ እና ተግባራዊ መፍትሄዎች', 'ለተግባራዊ አገልግሎት ተስማሚ የሆኑ የዲዛይን እና የህትመት አማራጮች።'],
  ['የደንበኛ እርካታ', 'ደንበኛው ከጠበቀው ጋር የሚስማማ ውጤት ማቅረብ።'],
  ['ታማኝነት እና ሙያዊነት', 'ከመጀመሪያው እስከ መጨረሻ ግልጽ እና የተከበረ አገልግሎት መስጠት።'],
  ['የደንበኛን ፍላጎት መረዳት', 'ፍላጎትዎን በማዳመጥ ተገቢውን የህትመት አማራጭ መምከር።'],
] as const
export const valuesDescriptionAm = 'ዙማ ማተሚያ ቤት እያንዳንዱን የደንበኛ ሥራ የሚያከናውንባቸው መርሆዎች።'
export const workItems = ['Apparel Project', 'Business Print', 'Banner Display', 'Graphic Design']
export const workItemsAm = ['የልብስ ህትመት', 'የንግድ ህትመት', 'ባነር ህትመት', 'ግራፊክ ዲዛይን']
export const reasons = [
  'A versatile range of printing and graphic design services under one roof.',
  "Careful attention to each customer's specific requirements.",
  'Creative design support for businesses, events, and individuals.',
  'Direct, convenient communication to discuss your printing needs.',
]
export const reasonsAm = [
  'በአንድ ቦታ የተለያዩ የህትመት እና የግራፊክ ዲዛይን አገልግሎቶች።',
  'ለእያንዳንዱ ደንበኛ ልዩ ፍላጎት የሚሰጥ ትኩረት።',
  'ለንግዶች፣ ለዝግጅቶች እና ለግለሰቦች የፈጠራ ዲዛይን ድጋፍ።',
  'ስለ ህትመት ፍላጎትዎ በቀጥታ እና በቀላሉ መነጋገር መቻል።',
]
