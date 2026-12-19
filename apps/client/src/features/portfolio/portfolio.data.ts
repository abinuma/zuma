import type { Language } from '../catalog/types'

export type PortfolioCopy = {
  pageLabel: string
  title: string
  intro: string
  allProjects: string
  showAllProjects: string
  projectPhoto: string
  viewProject: string
  previous: string
  next: string
  askSimilar: string
  replaceNote: string
  ctaTitle: string
  ctaDescription: string
  contact: string
  whatsapp: string
  closePreview: string
  projectImage: (current: number, total: number) => string
  projectsCount: (count: number) => string
}

export const portfolioCopy: Record<Language, PortfolioCopy> = {
  en: {
    pageLabel: 'Selected Work',
    title: 'Our Portfolio',
    intro:
      'Explore selected printing and graphic design projects. Select any project to view larger image previews and project details.',
    allProjects: 'All Projects',
    showAllProjects: 'View All Projects',
    projectPhoto: 'Zuma Project Photo Slot',
    viewProject: 'View Project',
    previous: 'Previous',
    next: 'Next',
    askSimilar: 'Ask About Similar Work',
    replaceNote: 'Replace with verified Zuma Printing House project photograph.',
    ctaTitle: "Have an Idea? Let's Bring It to Life.",
    ctaDescription:
      'Like what you see? Contact Zuma to discuss your own printing or graphic design project.',
    contact: 'Contact Us',
    whatsapp: 'Chat on WhatsApp',
    closePreview: 'Close project preview',
    projectImage: (current, total) => `Project Image ${current} of ${total}`,
    projectsCount: (count) => `Showing ${count} ${count === 1 ? 'project' : 'projects'}`,
  },
  am: {
    pageLabel: 'የተመረጡ ሥራዎች',
    title: 'የሥራዎቻችን ማዕከል',
    intro: 'የተመረጡ የህትመት እና የግራፊክ ዲዛይን ፕሮጀክቶችን ይመልከቱ። ዝርዝር ፎቶዎችን ለማየት ማንኛውንም ፕሮጀክት ይንኩ።',
    allProjects: 'ሁሉም ሥራዎች',
    showAllProjects: 'ሁሉንም ሥራዎች ይመልከቱ',
    projectPhoto: 'የዙማ ፕሮጀክት ፎቶ ቦታ',
    viewProject: 'ፕሮጀክቱን ይመልከቱ',
    previous: 'ቀዳሚ',
    next: 'ቀጣይ',
    askSimilar: 'ተመሳሳይ ሥራ ይጠይቁ',
    replaceNote: 'በተረጋገጠ የዙማ ማተሚያ ቤት ፕሮጀክት ፎቶ ይተኩ።',
    ctaTitle: 'ሀሳብ አለዎት? ወደ እውነት እንቀይረው።',
    ctaDescription: 'የሚፈልጉትን የህትመት ወይም የግራፊክ ዲዛይን ሥራ ለመጀመር ዙማን ያግኙ።',
    contact: 'ያግኙን',
    whatsapp: 'በዋትስአፕ ያውሩን',
    closePreview: 'የፕሮጀክት ቅድመ እይታን ዝጋ',
    projectImage: (current, total) => `የፕሮጀክት ፎቶ ${current} / ${total}`,
    projectsCount: (count) => `${count} ፕሮጀክቶች ታይተዋል`,
  },
}

export type PortfolioCategory =
  'apparel' | 'business' | 'large-format' | 'stickers' | 'certificates' | 'design'

export type PortfolioProject = {
  id: string
  category: PortfolioCategory
  imageCount: number
  title: Record<Language, string>
  description: Record<Language, string>
}

export const portfolioCategories: { id: PortfolioCategory; en: string; am: string }[] = [
  { id: 'apparel', en: 'Apparel Printing', am: 'የልብስ ህትመት' },
  { id: 'business', en: 'Business Printing', am: 'የንግድ ህትመት' },
  { id: 'large-format', en: 'Large Format', am: 'ትልቅ መጠን ህትመት' },
  { id: 'stickers', en: 'Stickers & Labels', am: 'ስቲከሮች እና መለያዎች' },
  { id: 'certificates', en: 'Certificates & Invites', am: 'የምስክር ወረቀቶች እና ጥሪ ካርዶች' },
  { id: 'design', en: 'Graphic Design', am: 'ግራፊክ ዲዛይን' },
]

const project = (
  id: string,
  category: PortfolioCategory,
  imageCount: number,
  enTitle: string,
  enDescription: string,
  amTitle: string,
  amDescription: string,
): PortfolioProject => ({
  id,
  category,
  imageCount,
  title: { en: enTitle, am: amTitle },
  description: { en: enDescription, am: amDescription },
})

export const portfolioProjects: PortfolioProject[] = [
  project(
    'proj-apparel',
    'apparel',
    3,
    'Custom Apparel Project (Sample)',
    'Placeholder for completed T-shirt, hoodie, or uniform printing project photographs from Zuma.',
    'የልብስ ህትመት ፕሮጀክት (ናሙና)',
    'በዙማ የተጠናቀቁ የቲሸርት፣ የሁዲ እና የዩኒፎርም ህትመት ሥራዎች ፎቶ ማስቀመጫ።',
  ),
  project(
    'proj-business',
    'business',
    3,
    'Business Printing Project (Sample)',
    'Placeholder for completed business cards, flyers, brochures, and stationery print work.',
    'የንግድ ህትመት ፕሮጀክት (ናሙና)',
    'በዙማ የተጠናቀቁ የቢዝነስ ካርድ፣ ፍላየር እና የብሮሹር ህትመት ሥራዎች ፎቶ ማስቀመጫ።',
  ),
  project(
    'proj-large-format',
    'large-format',
    2,
    'Large Format Banner Project (Sample)',
    'Placeholder for completed advertising banners, posters, and mesh display prints.',
    'የባነር እና ፖስተር ፕሮጀክት (ናሙና)',
    'በዙማ የተጠናቀቁ የማስታወቂያ ባነሮች እና ፖስተሮች ፎቶ ማስቀመጫ።',
  ),
  project(
    'proj-stickers',
    'stickers',
    3,
    'Stickers & Labels Project (Sample)',
    'Placeholder for completed custom stickers and product packaging label prints.',
    'የስቲከር እና መለያ ፕሮጀክት (ናሙና)',
    'በዙማ የተጠናቀቁ የስቲከር እና የምርት መለያ ህትመት ሥራዎች ፎቶ ማስቀመጫ።',
  ),
  project(
    'proj-certificates',
    'certificates',
    2,
    'Certificates & Invitations (Sample)',
    'Placeholder for completed formal certificates and event invitation card prints.',
    'የምስክር ወረቀት እና ጥሪ ካርድ (ናሙና)',
    'በዙማ የተጠናቀቁ የምስክር ወረቀቶች እና የጥሪ ካርዶች ፎቶ ማስቀመጫ።',
  ),
  project(
    'proj-design',
    'design',
    3,
    'Graphic Design Project (Sample)',
    'Placeholder for completed logo design and promotional layout projects.',
    'የግራፊክ ዲዛይን ፕሮጀክት (ናሙና)',
    'በዙማ የተጠናቀቁ የሎጎ እና የማስታወቂያ ዲዛይን ሥራዎች ፎቶ ማስቀመጫ።',
  ),
]
