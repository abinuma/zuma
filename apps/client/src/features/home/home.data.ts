import type { Language } from '../catalog/types'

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
  heroCaption: string
  heroCaptionAm: string
  exploreShort: string
  serviceCards: Array<{ title: string; description: string; slug: string }>
  whyCards: Array<{ icon: string; title: string; description: string }>
  portfolioTiles: Array<{ label: string; placeholder: string; featured?: boolean }>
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
    heroBadge: 'Addis Ababa · Print & Design',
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
      { label: 'Custom T-Shirt Printing', placeholder: 'Replace with Zuma project photo', featured: true },
      { label: 'Business Cards', placeholder: 'Project Photo' },
      { label: 'Advertising Banners', placeholder: 'Project Photo' },
      { label: 'Posters & Flyers', placeholder: 'Project Photo' },
      { label: 'Stickers & Labels', placeholder: 'Project Photo' },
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
    heroBadge: 'አዲስ አበባ · ህትመት እና ዲዛይን',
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
      { label: 'የቲሸርት ህትመት', placeholder: 'የዙማ ፕሮጀክት ፎቶ ይጨምሩ', featured: true },
      // TODO: native-speaker review
      { label: 'የንግድ ካርዶች', placeholder: 'የፕሮጀክት ፎቶ' },
      // TODO: native-speaker review
      { label: 'የማስታወቂያ ባነሮች', placeholder: 'የፕሮጀክት ፎቶ' },
      // TODO: native-speaker review
      { label: 'ፖስተሮች እና ፍላየሮች', placeholder: 'የፕሮጀክት ፎቶ' },
      // TODO: native-speaker review
      { label: 'ተለጣፊዎች እና መለያዎች', placeholder: 'የፕሮጀክት ፎቶ' },
    ],
  },
}

export const serviceImages = [
  'https://lh3.googleusercontent.com/aida/ALJJyrCUNWPA1RHXQBXQCjBxiDJwQQlAdbSv0iPCl60e332wJ_FF-S4VUTBN61JgYYW2z7t6r2aEEPRgn5YWglZTs3303rs9KnfFCB7aJPVgJGngO7DjuyaY7Ff6CW1DbfU07kIjaOWxJNGV-3-sOZTqIfl9mSYETqVCdXe1ZwHfZFItKlU1WFOP_7dRTLJv29YPoi2nkPgPjX9uPB_0SOCvN5TzD5pRE8TTBqoIl6HPj77vMSsV-DTAx0Jf',
  'https://lh3.googleusercontent.com/aida/ALJJyrDe3heoNKuh4Eoft9Gdmygiev-hHJ_x_bn0F9fAHCV_wyFYe7J9H37v0GllLhjKVrx4SBwC1zoop1apd8Wwr5lh_qBMqCS4jIOawUJPEYnUH3fxgkhf3dASVeenLHU9Ic8rxI7p5coehN8Ip1pBFVWIH5ipJFgaS8xoDx1AHBBCnkiZ3ret0erBcsV2rfnYa0SaxnAqlMBgfsit3L-9-L2XNMPCec9VBV_A0MXElCszqJLySyckathlyIg',
  'https://lh3.googleusercontent.com/aida/ALJJyrCo2TSL21wgQaNTJ7YT7fUvBMtb76oeEyak4iScA8J_CDNHmYwHv2TBu5KcC-hLpBiIzyrTRBr9KoR1RbAu1SvDcISEz0D_xVly57GxLllB0EfG__1y74EobQ-oNkeFDlUpi04ixVV-1ZdGZw3TNwRtzmuOgceDuE7PDDlkg5FVV9oioRQeMlprkocjx8fZO1EJnP3FZBxcMJ8JgN1FJRhsKrCo7WiQDmNF958h-BaMmu72tqXykoAhRPEQFe7a',
  'https://lh3.googleusercontent.com/aida/ALJJyrABKH2e5cvQdwvkmf6tJtPSimcez7MZ89Vn_n1m-vFVz5iXntPSw3zQh45gnMwKi9-NF95WpD9UHPdYaPN8GbAiIQ2F9FOt_p0ytP8S2MAOAnbLHdUbTMQT7tDZBM4FFcM6HyiZoaQFjGpq9d35thD9cHx9xmRMhC4PJmq98rqim-DPg_NvpROMZLP15MWmLeOKZEuBSqze9FZ4Uev-MMN9O9F29mZyaUeYrdrYA--g6DjCnS9Cjmw3J8',
  'https://lh3.googleusercontent.com/aida/ALJJyrBdseqVRsPEcpDnHnFo6XkMhFlG1KvN2I83jGXxVVCJg6mCVvlXAYqfXPVQrauS_hZHBqIeUq5R3OJPjZoWHIiWlRD2L3bI7hk0v8w_Co7pO5vHgCreJJczaz9aOsWLdQt6Jwilk_3jdQzGvHBzCjsaulZYRAuGrGBOig3xNMBhA_nlvJLetM7qixWwXTIvGH2u1ClrX5XEs1SXkyH8nn6I2lkuOkHRs36Rk1hEBnI4GHMUw6nvilZ9pd4gbMsx',
  'https://lh3.googleusercontent.com/aida/ALJJyrDaNwByPoriPyUryMUQpQCoetAhIDEB9tuytKpVKV6qiEnng6cmPQ6sfhN5nZ6GVulEPXcE9IZsLhcTY8gqpL-b54w39om5OKiRZmpJojKIMPO4VNk0P7G3Km-met616g6WNv0G0LRWWznIfOG9rdzBPXZhAV_FVGbCc61GolNrT9SXTZw2BI3A1vndUQ6NdH8bgrvxfoxvR9JnnIG-cWE3vs0k4H1r5XNnLxC80VV4zsORQ_bul-Zm8XHJn3usXV8',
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
