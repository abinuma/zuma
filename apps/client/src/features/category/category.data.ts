import type { Language } from '../catalog/types'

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
  apparel:
    'https://lh3.googleusercontent.com/aida/ALJJyrCUNWPA1RHXQBXQCjBxiDJwQQlAdbSv0iPCl60e332wJ_FF-S4VUTBN61JgYYW2z7t6r2aEEPRgn5YWglZTs3303rs9KnfFCB7aJPVgJGngO7DjuyaY7Ff6CW1DbfU07kIjaOWxJNGV-3-sOZTqIfl9mSYETqVCdXe1ZwHfZFItKlU1WFOP_7dRTLJv29YPoi2nkPgPjX9uPB_0SOCvN5TzD5pRE8TTBqoIl6HPj77vMSsV-DTAx0Jf',
  business:
    'https://lh3.googleusercontent.com/aida/ALJJyrDe3heoNKuh4Eoft9Gdmygiev-hHJ_x_bn0F9fAHCV_wyFYe7J9H37v0GllLhjKVrx4SBwC1zoop1apd8Wwr5lh_qBMqCS4jIOawUJPEYnUH3fxgkhf3dASVeenLHU9Ic8rxI7p5coehN8Ip1pBFVWIH5ipJFgaS8xoDx1AHBBCnkiZ3ret0erBcsV2rfnYa0SaxnAqlMBgfsit3L-9-L2XNMPCec9VBV_A0MXElCszqJLySyckathlyIg',
  largeFormat:
    'https://lh3.googleusercontent.com/aida/ALJJyrASgyLFvwolbxKV2zA6svhucmG5qjY2tYrwjFsk9HkCT-y3R9Qx550GjibmRM7O-M3jqIMq3kz5YsmhiKgqFnmzx_WAbTptIBgF3dMROOrLo10bxhNCAdQ_2koYXiqXE1Olp6WHmigfCK9XA7zrV5DERZbSTiCcMI6kmrvqteUytOpjzmBpSumElvvAHJ4NYEuoA-zZd5tW-k6x6_0-wFncggQrPihVh_4sBWYy1c7kCioPI2Zml0Cp1zb7R0rR',
  stickers:
    'https://lh3.googleusercontent.com/aida/ALJJyrABKH2e5cvQdwvkmf6tJtPSimcez7MZ89Vn_n1m-vFVz5iXntPSw3zQh45gnMwKi9-NF95WpD9UHPdYaPN8GbAiIQ2F9FOt_p0ytP8S2MAOAnbLHdUbTMQT7tDZBM4FFcM6HyiZoaQFjGpq9d35thD9cHx9xmRMhC4PJmq98rqim-DPg_NvpROMZLP15MWmLeOKZEuBSqze9FZ4Uev-MMN9O9F29mZyaUeYrdrYA--g6DjCnS9Cjmw3J8',
  certificates:
    'https://lh3.googleusercontent.com/aida/ALJJyrD_522VxwUGd7NpncjZJy121xfUi97HmR0se0ohnLxbFGX_eFut66_ebXH1yAIEU0ZcU9_AZ11hv5riVHpyI2oc9Ko_mcfnkXjAUE3QwUD6ZLgBocYPWZIHhZ2wwimUGYM4brUweLpXQQ8bMIuo8eDXIMoEISxJ97KpploCpQYLwpBH7n7GtEGJYEjdD-RxTAcQpCkL7G_MITgpf3aHAUQBoOe9nuCz-iIWiLa7YLCdR9T12-0UdOP1Ex64VwGf',
  design:
    'https://lh3.googleusercontent.com/aida/ALJJyrCmna3ASdPh8xpmNl9Y6KwH_uTSM8Pzs24lUpSGaDoAYAWHaFnNp7k4W8W9z4h_ZcB_tKh-Apj-zoMg4dE27Hbl3NX0UIfErAS55oqxCjxW5QdnxEa_wiEwFA08A-ZZgcVON96JvAfKG4bLzJLPvsrvjXnYyp2i8q0PY8uriyV8mzhfFSkySstMEtt4PT-gRYkSLJU1UCOKiKHpuTWkXGkoTPXyKGh1Zr0Bkz3NAwh84eC8m0HxZzDokMUT0Q1aiyA',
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
        images.apparel,
        'Custom T-Shirt Printing',
        'ልዩ የቲሸርት ህትመት',
        'Personalized T-shirt printing for individuals, businesses, events, and organizations.',
        'ለግለሰቦች፣ ለድርጅቶች እና ለተለያዩ ዝግጅቶች የሚዘጋጅ የቲሸርት ህትመት።',
      ),
      product(
        images.apparel,
        'Hoodie Printing',
        'የሁዲ ህትመት',
        'Branded and custom-printed hoodies for teams, schools, and organizations.',
        'ለቡድኖች፣ ለትምህርት ቤቶች እና ለድርጅቶች የሚዘጋጁ የታተሙ ሁዲዎች።',
      ),
      product(
        images.apparel,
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
        images.business,
        'Business Cards',
        'ቢዝነስ ካርዶች',
        'Professionally printed business cards for personal and business branding.',
        'ለግል እና ለንግድ መታወቂያ የሚዘጋጁ ጥራት ያላቸው ቢዝነስ ካርዶች።',
      ),
      product(
        images.business,
        'Promotional Flyers',
        'የማስታወቂያ ፍላየሮች',
        'Clean, eye-catching flyers for events, announcements, and local promotions.',
        'ለዝግጅቶች እና ለንግድ ማስታወቂያ የሚዘጋጁ ፍላየሮች።',
      ),
      product(
        images.business,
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
        images.largeFormat,
        'Advertising Banners',
        'የማስታወቂያ ባነሮች',
        'Printed banners for promotions, advertisements, events, and business displays.',
        'ለማስታወቂያዎች፣ ለዝግጅቶች እና ለሱቆች መግቢያ የሚዘጋጁ ባነሮች።',
      ),
      product(
        images.largeFormat,
        'Display Posters',
        'ፖስተሮች',
        'Sharp, vibrant posters for indoor and outdoor announcements.',
        'ለውስጥ እና ለውጭ ማስታወቂያ የሚሆኑ ጥራት ያላቸው ፖስተሮች።',
      ),
      product(
        images.largeFormat,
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
        images.stickers,
        'Custom Stickers',
        'ልዩ ስቲከሮች',
        'Custom-shaped adhesive stickers for brand giveaways, packaging, and laptops.',
        'ለብራንድ ማስተዋወቂያ እና ለማሸጊያ የሚሆኑ ልዩ ስቲከሮች።',
      ),
      product(
        images.stickers,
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
        images.certificates,
        'Certificates',
        'የምስክር ወረቀቶች',
        'Formal printed certificates for graduations, trainings, and recognition events.',
        'ለምረቃ፣ ለስልጠና እና ለእውቅና ዝግጅቶች የሚዘጋጁ የምስክር ወረቀቶች።',
      ),
      product(
        images.certificates,
        'Invitation Cards',
        'የጥሪ ካርዶች',
        'Thoughtfully printed invitation cards for weddings, ceremonies, and corporate events.',
        'ለሰርግ፣ ለበዓላት እና ለድርጅት ዝግጅቶች የሚዘጋጁ የጥሪ ካርዶች።',
      ),
      product(
        images.certificates,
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
        images.design,
        'Logo Design',
        'የሎጎ ዲዛይን',
        'Distinctive logo and visual mark design tailored for new and growing businesses.',
        'ለአዳዲስ እና ለነባር ድርጅቶች የሚዘጋጅ ልዩ የአርማ ዲዛይን።',
      ),
      product(
        images.design,
        'Promotional Designs',
        'የማስታወቂያ ዲዛይኖች',
        'Campaign graphics, event posters, and print-ready promotional layouts.',
        'ለህትመት ዝግጁ የሆኑ የማስታወቂያ እና የዝግጅት ግራፊክ ዲዛይኖች።',
      ),
      product(
        images.design,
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
