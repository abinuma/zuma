import { categories } from '../category/category.data'
import type { CategoryKey } from '../category/category.data'
import type { Language } from './types'
import { placeholderImages } from '../../lib/placeholderImages'

export type ServiceProduct = {
  id: string
  category: CategoryKey
  en: { name: string; desc: string }
  am: { name: string; desc: string }
  image: string
  imageAlt: { en: string; am: string }
}

export type CatalogCategory = {
  id: CategoryKey
  en: { name: string; desc: string }
  am: { name: string; desc: string }
}

export const catalogCategories: CatalogCategory[] = [
  { id: 'apparel', en: { name: 'Apparel Printing', desc: 'Custom T-shirts, hoodies, and branded uniforms for teams, events, and organizations.' }, am: { name: 'የልብስ ህትመት', desc: 'ለድርጅቶች፣ ለዝግጅቶች እና ለግለሰቦች የሚዘጋጁ ቲሸርቶች፣ ሁዲዎች እና ዩኒፎርሞች።' } },
  { id: 'business', en: { name: 'Business Printing', desc: 'Everyday business essentials including business cards, flyers, brochures, and stationery.' }, am: { name: 'የንግድ ህትመት', desc: 'ቢዝነስ ካርዶች፣ ፍላየሮች፣ ብሮሹሮች እና የቢሮ ጽህፈት ቁሳቁሶች።' } },
  { id: 'large-format', en: { name: 'Large Format Printing', desc: 'High-visibility banners, posters, and mesh prints for promotions and displays.' }, am: { name: 'ትልቅ መጠን ህትመት', desc: 'ለማስታወቂያ እና ለዝግጅቶች የሚሆኑ ባነሮች፣ ፖስተሮች እና የሜሽ ህትመቶች።' } },
  { id: 'stickers', en: { name: 'Stickers & Labels', desc: 'Custom adhesive stickers and product labels for packaging and branding.' }, am: { name: 'ስቲከሮች እና መለያዎች', desc: 'ለምርት ማሸጊያ እና ለብራንዲንግ የሚያገለግሉ ልዩ ስቲከሮች እና መለያዎች።' } },
  { id: 'certificates', en: { name: 'Certificates & Invitations', desc: 'Formal certificates, event invitation cards, and custom invitation papers.' }, am: { name: 'የምስክር ወረቀቶች እና ጥሪ ካርዶች', desc: 'የምስክር ወረቀቶች፣ የሰርግ እና የዝግጅት ጥሪ ካርዶች።' } },
  { id: 'design', en: { name: 'Graphic Design', desc: 'Creative logo design, promotional visuals, and marketing materials.' }, am: { name: 'ግራፊክ ዲዛይን', desc: 'የሎጎ ዲዛይን፣ የማስታወቂያ ዲዛይኖች እና የገበያ ማስተዋወቂያ ቁሳቁሶች።' } },
]

export const catalogProducts: ServiceProduct[] = [
  { id: 'custom-tshirts', category: 'apparel', en: { name: 'Custom T-Shirt Printing', desc: 'Personalized T-shirt printing for individuals, businesses, events, and organizations.' }, am: { name: 'ልዩ የቲሸርት ህትመት', desc: 'ለግለሰቦች፣ ለድርጅቶች እና ለተለያዩ ዝግጅቶች የሚዘጋጅ የቲሸርት ህትመት።' }, image: placeholderImages.apparelModel, imageAlt: { en: 'Custom T-Shirt Printing image', am: 'ልዩ የቲሸርት ህትመት ምስል' } },
  { id: 'hoodies', category: 'apparel', en: { name: 'Custom Hoodies', desc: 'Branded and custom-printed hoodies for teams, schools, and organizations.' }, am: { name: 'ልዩ ሁዲዎች', desc: 'ለቡድኖች፣ ለትምህርት ቤቶች እና ለድርጅቶች የሚዘጋጁ የታተሙ ሁዲዎች።' }, image: placeholderImages.apparelGroup, imageAlt: { en: 'Custom Hoodies image', am: 'ልዩ ሁዲዎች ምስል' } },
  { id: 'uniforms', category: 'apparel', en: { name: 'Work & Staff Uniforms', desc: 'Printed staff uniforms and branded workwear tailored to your business identity.' }, am: { name: 'የሥራ እና የሰራተኞች ዩኒፎርም', desc: 'የድርጅትዎን መለያ የያዙ የሰራተኞች ዩኒፎርሞች ህትመት።' }, image: placeholderImages.apparelJerseys, imageAlt: { en: 'Work & Staff Uniforms image', am: 'የሥራ እና የሰራተኞች ዩኒፎርም ምስል' } },
  { id: 'business-cards', category: 'business', en: { name: 'Business Cards', desc: 'Professionally printed business cards for personal and business branding.' }, am: { name: 'ቢዝነስ ካርዶች', desc: 'ለግል እና ለንግድ መታወቂያ የሚዘጋጁ ጥራት ያላቸው ቢዝነስ ካርዶች።' }, image: placeholderImages.businessCards, imageAlt: { en: 'Business Cards image', am: 'ቢዝነስ ካርዶች ምስል' } },
  { id: 'flyers', category: 'business', en: { name: 'Promotional Flyers', desc: 'Clean, eye-catching flyers for events, announcements, and local promotions.' }, am: { name: 'የማስታወቂያ ፍላየሮች', desc: 'ለዝግጅቶች እና ለንግድ ማስታወቂያ የሚዘጋጁ ፍላየሮች።' }, image: placeholderImages.businessFlyers, imageAlt: { en: 'Promotional Flyers image', am: 'የማስታወቂያ ፍላየሮች ምስል' } },
  { id: 'brochures', category: 'business', en: { name: 'Brochures & Catalogs', desc: 'Multi-panel brochures to present your company services and products clearly.' }, am: { name: 'ብሮሹሮች እና ካታሎጎች', desc: 'የድርጅትዎን አገልግሎቶች በግልጽ የሚያሳዩ ብሮሹሮች።' }, image: placeholderImages.businessSchool, imageAlt: { en: 'Brochures & Catalogs image', am: 'ብሮሹሮች እና ካታሎጎች ምስል' } },
  { id: 'stationery', category: 'business', en: { name: 'Business Stationery', desc: 'Branded letterheads, envelopes, and office stationery for daily correspondence.' }, am: { name: 'የቢሮ ጽህፈት ቁሳቁሶች', desc: 'የድርጅት አርማ ያላቸው ደብዳቤ ወረቀቶች እና ኤንቨሎፖች።' }, image: placeholderImages.businessStationery, imageAlt: { en: 'Business Stationery image', am: 'የቢሮ ጽህፈት ቁሳቁሶች ምስል' } },
  { id: 'banners', category: 'large-format', en: { name: 'Advertising Banners', desc: 'Printed banners for promotions, advertisements, events, and business displays.' }, am: { name: 'የማስታወቂያ ባነሮች', desc: 'ለማስታወቂያዎች፣ ለዝግጅቶች እና ለሱቆች መግቢያ የሚዘጋጁ ባነሮች።' }, image: placeholderImages.largeBuilding, imageAlt: { en: 'Advertising Banners image', am: 'የማስታወቂያ ባነሮች ምስል' } },
  { id: 'posters', category: 'large-format', en: { name: 'Display Posters', desc: 'Sharp, vibrant posters for indoor and outdoor announcements.' }, am: { name: 'ፖስተሮች', desc: 'ለውስጥ እና ለውጭ ማስታወቂያ የሚሆኑ ጥራት ያላቸው ፖስተሮች።' }, image: placeholderImages.largeClinic, imageAlt: { en: 'Display Posters image', am: 'ፖስተሮች ምስል' } },
  { id: 'mesh-printing', category: 'large-format', en: { name: 'Mesh Printing', desc: 'Perforated mesh prints suited for storefront windows and outdoor displays.' }, am: { name: 'የሜሽ ህትመት', desc: 'ለመስኮቶች እና ለውጭ ማስታወቂያ የሚሆን የሜሽ ህትመት።' }, image: placeholderImages.largeFestival, imageAlt: { en: 'Mesh Printing image', am: 'የሜሽ ህትመት ምስል' } },
  { id: 'custom-stickers', category: 'stickers', en: { name: 'Custom Stickers', desc: 'Custom-shaped adhesive stickers for brand giveaways, packaging, and laptops.' }, am: { name: 'ልዩ ስቲከሮች', desc: 'ለብራንድ ማስተዋወቂያ እና ለማሸጊያ የሚሆኑ ልዩ ስቲከሮች።' }, image: placeholderImages.stickersCollection, imageAlt: { en: 'Custom Stickers image', am: 'ልዩ ስቲከሮች ምስል' } },
  { id: 'product-labels', category: 'stickers', en: { name: 'Product Labels', desc: 'Clean, legible product labels for bottles, boxes, and retail packaging.' }, am: { name: 'የምርት መለያዎች', desc: 'ለጠርሙሶች፣ ለሳጥኖች እና ለተለያዩ ምርቶች የሚዘጋጁ መለያዎች።' }, image: placeholderImages.stickersCoffee, imageAlt: { en: 'Product Labels image', am: 'የምርት መለያዎች ምስል' } },
  { id: 'certificates', category: 'certificates', en: { name: 'Certificates', desc: 'Formal printed certificates for graduations, trainings, and recognition events.' }, am: { name: 'የምስክር ወረቀቶች', desc: 'ለምረቃ፣ ለስልጠና እና ለእውቅና ዝግጅቶች የሚዘጋጁ የምስክር ወረቀቶች።' }, image: placeholderImages.certificatesDiplomas, imageAlt: { en: 'Certificates image', am: 'የምስክር ወረቀቶች ምስል' } },
  { id: 'invitation-cards', category: 'certificates', en: { name: 'Invitation Cards', desc: 'Thoughtfully printed invitation cards for weddings, ceremonies, and corporate events.' }, am: { name: 'የጥሪ ካርዶች', desc: 'ለሰርግ፣ ለበዓላት እና ለድርጅት ዝግጅቶች የሚዘጋጁ የጥሪ ካርዶች።' }, image: placeholderImages.invitationsGraduation, imageAlt: { en: 'Invitation Cards image', am: 'የጥሪ ካርዶች ምስል' } },
  { id: 'invitation-papers', category: 'certificates', en: { name: 'Invitation Papers', desc: 'Custom printed invitation inserts and matching presentation papers.' }, am: { name: 'የጥሪ ወረቀቶች', desc: 'በልዩ ሁኔታ የታተሙ የጥሪ ወረቀቶች እና ተጓዳኝ ህትመቶች።' }, image: placeholderImages.invitationsEvent, imageAlt: { en: 'Invitation Papers image', am: 'የጥሪ ወረቀቶች ምስል' } },
  { id: 'logo-design', category: 'design', en: { name: 'Logo Design', desc: 'Distinctive logo and visual mark design tailored for new and growing businesses.' }, am: { name: 'የሎጎ ዲዛይን', desc: 'ለአዳዲስ እና ለነባር ድርጅቶች የሚዘጋጅ ልዩ የአርማ ዲዛይን።' }, image: placeholderImages.designLogo, imageAlt: { en: 'Logo Design image', am: 'የሎጎ ዲዛይን ምስል' } },
  { id: 'promotional-designs', category: 'design', en: { name: 'Promotional Designs', desc: 'Campaign graphics, event posters, and print-ready promotional layouts.' }, am: { name: 'የማስታወቂያ ዲዛይኖች', desc: 'ለህትመት ዝግጁ የሆኑ የማስታወቂያ እና የዝግጅት ግራፊክ ዲዛይኖች።' }, image: placeholderImages.designFlyers, imageAlt: { en: 'Promotional Designs image', am: 'የማስታወቂያ ዲዛይኖች ምስል' } },
  { id: 'marketing-materials', category: 'design', en: { name: 'Marketing Materials', desc: 'Cohesive design layouts for brochures, menus, company profiles, and flyers.' }, am: { name: 'የገበያ ማስተዋወቂያ ቁሳቁሶች', desc: 'ለብሮሹሮች፣ ለሜኑዎች እና ለድርጅት መገለጫዎች የሚዘጋጁ ዲዛይኖች።' }, image: placeholderImages.designMarketing, imageAlt: { en: 'Marketing Materials image', am: 'የገበያ ማስተዋወቂያ ቁሳቁሶች ምስል' } },
]

export const catalogCopy: Record<Language, {
  headerCta: string; catalogBadge: string; pageTitle: string; pageIntro: string; searchPlaceholder: string; allCategories: string; clearFilters: string; viewDetails: string; emptyTitle: string; emptyDesc: string; showAllBtn: string; ctaHeading: string; ctaDesc: string; ctaPrimary: string; ctaWhatsapp: string; clearSearch: string; showingCount: (count: number) => string
}> = {
  en: { headerCta: 'Contact Us', catalogBadge: 'Services & Product Catalog', pageTitle: 'Our Services', pageIntro: 'Explore our range of printing and creative design services. From everyday business essentials to custom printing solutions, discover what Zuma can create for you.', searchPlaceholder: 'Search printing services or products...', allCategories: 'All Categories', clearFilters: 'Clear filters', viewDetails: 'View Details', emptyTitle: 'No matching products found', emptyDesc: 'Try another keyword or clear your category filter to view all Zuma printing services.', showAllBtn: 'Show Full Catalog', ctaHeading: "Have an Idea? Let's Bring It to Life.", ctaDesc: 'Whether you need business printing, promotional materials, or a custom design, Zuma is ready to help.', ctaPrimary: 'Contact Us', ctaWhatsapp: 'Chat on WhatsApp', clearSearch: 'Clear search', showingCount: (count) => `Showing ${count} ${count === 1 ? 'service' : 'services'}` },
  am: { headerCta: 'ያግኙን', catalogBadge: 'የአገልግሎቶች እና የምርቶች ዝርዝር', pageTitle: 'አገልግሎቶቻችን', pageIntro: 'የህትመት እና የፈጠራ ዲዛይን አገልግሎቶቻችንን ይመልከቱ። ከዕለት ተዕለት የንግድ ህትመቶች እስከ ልዩ የህትመት መፍትሄዎች፣ ዙማ ምን ሊፈጥርልዎት እንደሚችል ይወቁ።', searchPlaceholder: 'አገልግሎቶችን ወይም ምርቶችን ይፈልጉ...', allCategories: 'ሁሉም ዘርፎች', clearFilters: 'ማጣሪያውን አጽዳ', viewDetails: 'ዝርዝር ይመልከቱ', emptyTitle: 'ተዛማጅ ምርት አልተገኘም', emptyDesc: 'ሌላ ቃል ይሞክሩ ወይም ሁሉንም የዙማ የህትመት አገልግሎቶች ለማየት ማጣሪያውን ያጽዱ።', showAllBtn: 'ሙሉ ዝርዝሩን አሳይ', ctaHeading: 'ሀሳብ አለዎት? ወደ እውነት እንቀይረው።', ctaDesc: 'የንግድ ህትመት፣ የማስታወቂያ ቁሳቁሶች ወይም ልዩ ዲዛይን ቢፈልጉ ዙማ እርስዎን ለመርዳት ዝግጁ ነው።', ctaPrimary: 'ያግኙን', ctaWhatsapp: 'በዋትስአፕ ያውሩን', clearSearch: 'ፍለጋን አጽዳ', showingCount: (count) => `${count} አገልግሎቶች ታይተዋል` },
}

export const showingCount = (lang: Language, count: number) => catalogCopy[lang].showingCount(count)

export const categoryImage = (id: CategoryKey) => categories[id].image


