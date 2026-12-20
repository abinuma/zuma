import type { Language } from '../catalog/types'
import { placeholderImages } from '../../lib/placeholderImages'

export type CategoryKey =
  'apparel' | 'business' | 'large-format' | 'stickers' | 'certificates' | 'design'

type Localized = Record<Language, string>

export type CategoryProduct = {
  image: string
  name: Localized
  description: Localized
}

export type ServiceCategory = {
  image: string
  name: Localized
  description: Localized
  products: CategoryProduct[]
}

const images = {
  apparel: placeholderImages.apparelFlatlay,
  apparelTshirts: placeholderImages.apparelModel,
  apparelHoodies: placeholderImages.apparelGroup,
  apparelUniforms: placeholderImages.apparelJerseys,
  business: placeholderImages.businessStationery,
  businessCards: placeholderImages.businessCards,
  businessFlyers: placeholderImages.businessFlyers,
  businessBrochures: placeholderImages.businessSchool,
  largeFormat: placeholderImages.largeBuilding,
  largeBanners: placeholderImages.largeBuilding,
  largePosters: placeholderImages.largeClinic,
  largeMesh: placeholderImages.largeFestival,
  stickers: placeholderImages.stickersCollection,
  stickersCustom: placeholderImages.stickersCollection,
  stickersLabels: placeholderImages.stickersCoffee,
  certificates: placeholderImages.certificatesDiplomas,
  certificatesFormal: placeholderImages.certificatesDiplomas,
  certificatesCards: placeholderImages.invitationsGraduation,
  certificatesPapers: placeholderImages.invitationsEvent,
  design: placeholderImages.designLogo,
  designLogo: placeholderImages.designLogo,
  designPromotional: placeholderImages.designFlyers,
  designMarketing: placeholderImages.designMarketing,
} as const

const product = (
  image: string,
  enName: string,
  amName: string,
  enDescription: string,
  amDescription: string,
): CategoryProduct => ({
  image,
  name: { en: enName, am: amName },
  description: { en: enDescription, am: amDescription },
})

export const categoryOrder: CategoryKey[] = [
  'apparel',
  'business',
  'large-format',
  'stickers',
  'certificates',
  'design',
]

export const categories: Record<CategoryKey, ServiceCategory> = {
  apparel: {
    image: images.apparel,
    name: { en: 'Apparel Printing', am: 'የልብስ ህትመት' },
    description: {
      en: 'Custom T-shirts, hoodies, and branded uniforms for individuals, businesses, events, and organizations.',
      am: 'ለግለሰቦች፣ ለድርጅቶች፣ ለዝግጅቶች እና ለቡድኖች የሚዘጋጁ ቲሸርቶች፣ ሁዲዎች እና ዩኒፎርሞች።',
    },
    products: [
      product(
        images.apparelTshirts,
        'Custom T-Shirt Printing',
        'ልዩ የቲሸርት ህትመት',
        'Personalized T-shirt printing for individuals, businesses, events, and organizations.',
        'ለግለሰቦች፣ ለድርጅቶች እና ለተለያዩ ዝግጅቶች የሚዘጋጅ የቲሸርት ህትመት።',
      ),
      product(
        images.apparelHoodies,
        'Hoodie Printing',
        'የሁዲ ህትመት',
        'Branded and custom-printed hoodies for teams, schools, and organizations.',
        'ለቡድኖች፣ ለትምህርት ቤቶች እና ለድርጅቶች የሚዘጋጁ የታተሙ ሁዲዎች።',
      ),
      product(
        images.apparelUniforms,
        'Uniform Printing',
        'የዩኒፎርም ህትመት',
        'Printed staff uniforms and branded workwear tailored to your business identity.',
        'የድርጅትዎን መለያ የያዙ የሰራተኞች ዩኒፎርሞች ህትመት።',
      ),
    ],
  },
  business: {
    image: images.business,
    name: { en: 'Business Printing', am: 'የንግድ ህትመት' },
    description: {
      en: 'Everyday business essentials including business cards, flyers, brochures, and branded stationery.',
      am: 'ቢዝነስ ካርዶች፣ ፍላየሮች፣ ብሮሹሮች እና የቢሮ ጽህፈት ቁሳቁሶች።',
    },
    products: [
      product(
        images.businessCards,
        'Business Cards',
        'ቢዝነስ ካርዶች',
        'Professionally printed business cards for personal and business branding.',
        'ለግል እና ለንግድ መታወቂያ የሚዘጋጁ ጥራት ያላቸው ቢዝነስ ካርዶች።',
      ),
      product(
        images.businessFlyers,
        'Promotional Flyers',
        'የማስታወቂያ ፍላየሮች',
        'Clean, eye-catching flyers for events, announcements, and local promotions.',
        'ለዝግጅቶች እና ለንግድ ማስታወቂያ የሚዘጋጁ ፍላየሮች።',
      ),
      product(
        images.businessBrochures,
        'Brochures & Stationery',
        'ብሮሹሮች እና የቢሮ ጽህፈት',
        'Multi-panel brochures, letterheads, and envelopes for daily business communication.',
        'ብሮሹሮች፣ ደብዳቤ ወረቀቶች እና ኤንቨሎፖች።',
      ),
    ],
  },
  'large-format': {
    image: images.largeFormat,
    name: { en: 'Large Format Printing', am: 'ትልቅ መጠን ህትመት' },
    description: {
      en: 'High-visibility banners, display posters, and mesh prints for promotions and business storefronts.',
      am: 'ለማስታወቂያ እና ለዝግጅቶች የሚሆኑ ባነሮች፣ ፖስተሮች እና የሜሽ ህትመቶች።',
    },
    products: [
      product(
        images.largeBanners,
        'Advertising Banners',
        'የማስታወቂያ ባነሮች',
        'Printed banners for promotions, advertisements, events, and business displays.',
        'ለማስታወቂያዎች፣ ለዝግጅቶች እና ለሱቆች መግቢያ የሚዘጋጁ ባነሮች።',
      ),
      product(
        images.largePosters,
        'Display Posters',
        'ፖስተሮች',
        'Sharp, vibrant posters for indoor and outdoor announcements.',
        'ለውስጥ እና ለውጭ ማስታወቂያ የሚሆኑ ጥራት ያላቸው ፖስተሮች።',
      ),
      product(
        images.largeMesh,
        'Mesh Printing',
        'የሜሽ ህትመት',
        'Perforated mesh prints suited for storefront windows and outdoor displays.',
        'ለመስኮቶች እና ለውጭ ማስታወቂያ የሚሆን የሜሽ ህትመት።',
      ),
    ],
  },
  stickers: {
    image: images.stickers,
    name: { en: 'Stickers & Labels', am: 'ስቲከሮች እና መለያዎች' },
    description: {
      en: 'Custom adhesive stickers and product labels for packaging, bottles, and brand giveaways.',
      am: 'ለምርት ማሸጊያ እና ለብራንዲንግ የሚያገለግሉ ልዩ ስቲከሮች እና መለያዎች።',
    },
    products: [
      product(
        images.stickersCustom,
        'Custom Stickers',
        'ልዩ ስቲከሮች',
        'Custom-shaped adhesive stickers for brand giveaways, packaging, and laptops.',
        'ለብራንድ ማስተዋወቂያ እና ለማሸጊያ የሚሆኑ ልዩ ስቲከሮች።',
      ),
      product(
        images.stickersLabels,
        'Product Labels',
        'የምርት መለያዎች',
        'Clean, legible product labels for bottles, boxes, and retail packaging.',
        'ለጠርሙሶች፣ ለሳጥኖች እና ለተለያዩ ምርቶች የሚዘጋጁ መለያዎች።',
      ),
    ],
  },
  certificates: {
    image: images.certificates,
    name: { en: 'Certificates & Invitations', am: 'የምስክር ወረቀቶች እና ጥሪ ካርዶች' },
    description: {
      en: 'Formal certificates, event invitation cards, and custom invitation papers.',
      am: 'የምስክር ወረቀቶች፣ የሰርግ እና የዝግጅት ጥሪ ካርዶች።',
    },
    products: [
      product(
        images.certificatesFormal,
        'Certificates',
        'የምስክር ወረቀቶች',
        'Formal printed certificates for graduations, trainings, and recognition events.',
        'ለምረቃ፣ ለስልጠና እና ለእውቅና ዝግጅቶች የሚዘጋጁ የምስክር ወረቀቶች።',
      ),
      product(
        images.certificatesCards,
        'Invitation Cards',
        'የጥሪ ካርዶች',
        'Thoughtfully printed invitation cards for weddings, ceremonies, and corporate events.',
        'ለሰርግ፣ ለበዓላት እና ለድርጅት ዝግጅቶች የሚዘጋጁ የጥሪ ካርዶች።',
      ),
      product(
        images.certificatesPapers,
        'Invitation Papers',
        'የጥሪ ወረቀቶች',
        'Custom printed invitation inserts and matching presentation papers.',
        'በልዩ ሁኔታ የታተሙ የጥሪ ወረቀቶች እና ተጓዳኝ ህትመቶች።',
      ),
    ],
  },
  design: {
    image: images.design,
    name: { en: 'Graphic Design', am: 'ግራፊክ ዲዛይን' },
    description: {
      en: 'Creative logo design, promotional visuals, and print-ready marketing materials.',
      am: 'የሎጎ ዲዛይን፣ የማስታወቂያ ዲዛይኖች እና የገበያ ማስተዋወቂያ ቁሳቁሶች።',
    },
    products: [
      product(
        images.designLogo,
        'Logo Design',
        'የሎጎ ዲዛይን',
        'Distinctive logo and visual mark design tailored for new and growing businesses.',
        'ለአዳዲስ እና ለነባር ድርጅቶች የሚዘጋጅ ልዩ የአርማ ዲዛይን።',
      ),
      product(
        images.designPromotional,
        'Promotional Designs',
        'የማስታወቂያ ዲዛይኖች',
        'Campaign graphics, event posters, and print-ready promotional layouts.',
        'ለህትመት ዝግጁ የሆኑ የማስታወቂያ እና የዝግጅት ግራፊክ ዲዛይኖች።',
      ),
      product(
        images.designMarketing,
        'Marketing Materials',
        'የገበያ ማስተዋወቂያ ቁሳቁሶች',
        'Cohesive design layouts for brochures, menus, company profiles, and flyers.',
        'ለብሮሹሮች፣ ለሜኑዎች እና ለድርጅት መገለጫዎች የሚዘጋጁ ዲዛይኖች።',
      ),
    ],
  },
}

export const categoryCopy = {
  en: {
    back: 'All Services',
    badge: 'Service Category',
    products: 'Products & Services',
    view: 'View Details',
    cta: "Have an Idea? Let's Bring It to Life.",
    ctaDescription:
      'Whether you need business printing, promotional materials, or a custom design, Zuma is ready to help.',
    contact: 'Contact Us',
    whatsapp: 'Chat on WhatsApp',
  },
  am: {
    back: 'ሁሉም አገልግሎቶች',
    badge: 'የአገልግሎት ዘርፍ',
    products: 'ምርቶች እና አገልግሎቶች',
    view: 'ዝርዝር ይመልከቱ',
    cta: 'ሀሳብ አለዎት? ወደ እውነት እንቀይረው።',
    ctaDescription: 'የንግድ ህትመት፣ የማስታወቂያ ቁሳቁሶች ወይም ልዩ ዲዛይን ቢፈልጉ ዙማ እርስዎን ለመርዳት ዝግጁ ነው።',
    contact: 'ያግኙን',
    whatsapp: 'በዋትስአፕ ያውሩን',
  },
} as const


