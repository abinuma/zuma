import { useState } from 'react'

type Language = 'en' | 'am'
type Copy = Record<string, string>

const copy: Record<Language, Copy> = {
  en: {
    brand: 'Zuma',
    brandSub: 'Printing House',
    home: 'Home',
    services: 'Services',
    portfolio: 'Portfolio',
    about: 'About Us',
    contact: 'Contact Us',
    heroTitle: 'Bringing Your Ideas to Life Through Print.',
    heroDescription:
      'From business essentials to creative custom prints, Zuma Printing and Advertising turns your ideas into high-quality printed products.',
    explore: 'Explore Our Services',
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
    pending: 'Contact details to be confirmed.',
  },
  am: {
    brand: 'ዙማ',
    brandSub: 'ማተሚያ ቤት',
    home: 'መነሻ',
    services: 'አገልግሎቶች',
    portfolio: 'ሥራዎቻችን',
    about: 'ስለ እኛ',
    contact: 'ያግኙን',
    heroTitle: 'ሀሳብዎን በጥራት ህትመት ወደ እውነት እንቀይራለን።',
    heroDescription:
      'ከቢሮ አስፈላጊ ህትመቶች እስከ ልዩ የፈጠራ ሥራዎች፣ ዙማ ማተሚያ ቤት ሀሳብዎን ወደ ጥራት ያለው የታተመ ውጤት ይቀይራል።',
    explore: 'አገልግሎቶችን ይመልከቱ',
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
    pending: 'የእውቂያ መረጃ ሊረጋገጥ ይገባል።',
  },
}

const serviceImages = [
  'https://lh3.googleusercontent.com/aida/ALJJyrCUNWPA1RHXQBXQCjBxiDJwQQlAdbSv0iPCl60e332wJ_FF-S4VUTBN61JgYYW2z7t6r2aEEPRgn5YWglZTs3303rs9KnfFCB7aJPVgJGngO7DjuyaY7Ff6CW1DbfU07kIjaOWxJNGV-3-sOZTqIfl9mSYETqVCdXe1ZwHfZFItKlU1WFOP_7dRTLJv29YPoi2nkPgPjX9uPB_0SOCvN5TzD5pRE8TTBqoIl6HPj77vMSsV-DTAx0Jf',
  'https://lh3.googleusercontent.com/aida/ALJJyrDe3heoNKuh4Eoft9Gdmygiev-hHJ_x_bn0F9fAHCV_wyFYe7J9H37v0GllLhjKVrx4SBwC1zoop1apd8Wwr5lh_qBMqCS4jIOawUJPEYnUH3fxgkhf3dASVeenLHU9Ic8rxI7p5coehN8Ip1pBFVWIH5ipJFgaS8xoDx1AHBBCnkiZ3ret0erBcsV2rfnYa0SaxnAqlMBgfsit3L-9-L2XNMPCec9VBV_A0MXElCszqJLySyckathlyIg',
  'https://lh3.googleusercontent.com/aida/ALJJyrCo2TSL21wgQaNTJ7YT7fUvBMtb76oeEyak4iScA8J_CDNHmYwHv2TBu5KcC-hLpBiIzyrTRBr9KoR1RbAu1SvDcISEz0D_xVly57GxLllB0EfG__1y74EobQ-oNkeFDlUpi04ixVV-1ZdGZw3TNwRtzmuOgceDuE7PDDlkg5FVV9oioRQeMlprkocjx8fZO1EJnP3FZBxcMJ8JgN1FJRhsKrCo7WiQDmNF958h-BaMmu72tqXykoAhRPEQFe7a',
  'https://lh3.googleusercontent.com/aida/ALJJyrABtKH2e5cvQdwvkmf6tJtPSimcez7MZ89Vn_n1m-vFVz5iXntPSw3zQh45gnMwKi9-NF95WpD9UHPdYaPN8GbAiIQ2F9FOt_p0ytP8S2MAOAnbLHdUbTMQT7tDZBM4FFcM6HyiZoaQFjGpq9d35thD9cHx9xmRMhC4PJmq98rqim-DPg_NvpROMZLP15MWmLeOKZEuBSqze9FZ4Uev-MMN9O9F29mZyaUeYrdrYA--g6DjCnS9Cjmw3J8',
  'https://lh3.googleusercontent.com/aida/ALJJyrBdseqVRsPEcpDnHnFo6XkMhFlG1KvN2I83jGXxVVCJg6mCVvlXAYqfXPVQrauS_hZHBqIeUq5R3OJPjZoWHIiWlRD2L3bI7hk0v8w_Co7pO5vHgCreJJczaz9aOsWLdQt6Jwilk_3jdQzGvHBzCjsaulZYRAuGrGBOig3xNMBhA_nlvJLetM7qixWwXTIvGH2u1ClrX5XEs1SXkyH8nn6I2lkuOkHRs36Rk1hEBnI4GHMUw6nvilZ9pd4gbMsx',
  'https://lh3.googleusercontent.com/aida/ALJJyrDaNwByPoriPyUryMUQpQCoetAhIDEB9tuytKpVKV6qiEnng6cmPQ6sfhN5nZ6GVulEPXcE9IZsLhcTY8gqpL-b54w39om5OKiRZmpJojKIMPO4VNk0P7G3Km-met616g6WNv0G0LRWWznIfOG9rdzBPXZhAV_FVGbCc61GolNrT9SXTZw2BI3A1vndUQ6NdH8bgrvxfoxvR9JnnIG-cWE3vs0k4H1r5XNnLxC80VV4zsORQ_bul-Zm8XHJn3usXV8',
]
const services = [
  ['Apparel Printing', 'T-shirts, uniforms, and custom clothing prints.'],
  ['Business Printing', 'Business cards, flyers, brochures, and stationery.'],
  ['Large Format Printing', 'Banners, posters, and mesh printing.'],
  ['Stickers & Labels', 'Custom stickers and product labels.'],
  ['Certificates & Invitations', 'Certificates, invitation cards, and related printed materials.'],
  ['Graphic Design', 'Creative design services for businesses and individuals.'],
] as const
const portfolioLabels = [
  'Custom T-Shirt Printing',
  'Business Cards',
  'Advertising Banners',
  'Posters & Flyers',
  'Stickers & Labels',
  'Completed Print Projects',
]
const Arrow = () => (
  <span aria-hidden="true" className="text-lg align-[-1px]">
    →
  </span>
)
const ChatIcon = () => (
  <span aria-hidden="true" className="text-base">
    ◌
  </span>
)

function Header({ lang, setLang }: { lang: Language; setLang: (lang: Language) => void }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const t = copy[lang]
  const links = [
    [t.home, '#home'],
    [t.services, '#services'],
    [t.portfolio, '#portfolio'],
    [t.about, '#why-zuma'],
    [t.contact, '#contact'],
  ]
  return (
    <header className="sticky top-0 z-20 border-b border-[#dfe4df] bg-white/95 backdrop-blur">
      <div className="mx-auto flex min-h-16 w-[calc(100%-40px)] max-w-300 items-center justify-between gap-2 md:w-[calc(100%-48px)]">
        <a
          className="inline-flex items-center gap-2 whitespace-nowrap text-[#141814] no-underline"
          href="#home"
        >
          <span className="grid size-10 place-items-center rounded-full border border-[#dfe4df] bg-[#056408] text-[22px] font-bold text-white">
            Z
          </span>
          <span>
            <strong className="block text-[15px] font-semibold leading-none">{t.brand}</strong>
            <small className="mt-1 block text-xs leading-none text-[#4a524a]">{t.brandSub}</small>
          </span>
        </a>
        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary navigation">
          {links.map(([label, href], i) => (
            <a
              className={`text-[13px] font-semibold no-underline ${i === 0 ? 'text-[#056408]' : 'text-[#4a524a] hover:text-[#056408]'}`}
              href={href}
              key={href}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div
            className="inline-flex gap-0.5 rounded-full border border-[#dfe4df] bg-[#f7f8f7] p-1"
            role="group"
            aria-label="Language selector"
          >
            <button
              className={`rounded-full border-0 px-2 py-1 text-xs font-semibold ${lang === 'en' ? 'bg-[#056408] text-white' : 'bg-transparent text-[#4a524a]'}`}
              type="button"
              aria-pressed={lang === 'en'}
              onClick={() => setLang('en')}
            >
              EN
            </button>
            <button
              className={`amharic rounded-full border-0 px-2 py-1 text-xs font-semibold ${lang === 'am' ? 'bg-[#056408] text-white' : 'bg-transparent text-[#4a524a]'}`}
              type="button"
              aria-pressed={lang === 'am'}
              onClick={() => setLang('am')}
            >
              አማ
            </button>
          </div>
          <a
            className="hidden min-h-10 items-center justify-center gap-2 rounded-lg bg-[#056408] px-3 py-2 text-[13px] font-semibold text-white no-underline hover:bg-[#003a02] sm:inline-flex"
            href="#contact"
          >
            <ChatIcon />
            <span>{t.contact}</span>
          </a>
          <button
            className="grid size-11 place-items-center rounded-lg border border-[#dfe4df] bg-white text-[22px] leading-none text-[#141814] md:hidden"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? '×' : '☰'}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav
          className="flex flex-col gap-1 border-t border-[#dfe4df] px-5 py-4 md:hidden"
          aria-label="Mobile navigation"
        >
          {links.map(([label, href], i) => (
            <a
              className={`flex min-h-11 items-center rounded-lg px-3 text-[15px] font-semibold no-underline ${i === 0 ? 'bg-[#ebf5eb] text-[#056408]' : 'text-[#141814] hover:bg-[#f7f8f7]'}`}
              href={href}
              key={href}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
function SectionHeading({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex max-w-155 flex-col gap-2">
      <h2 className="text-[clamp(26px,6vw,32px)] leading-tight tracking-[-.03em]">{title}</h2>
      <p className="text-sm leading-normal text-[#4a524a]">{description}</p>
    </div>
  )
}
function Services({ t }: { t: Copy }) {
  return (
    <section className="border-t border-[#dfe4df] bg-[#f7f8f7] py-12 lg:py-16" id="services">
      <div className="mx-auto flex w-[calc(100%-40px)] max-w-300 flex-col gap-8 md:w-[calc(100%-48px)]">
        <SectionHeading title={t.servicesTitle} description={t.servicesDescription} />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map(([title, description], i) => (
            <article
              className="grid min-h-40 grid-cols-[108px_1fr] overflow-hidden rounded-xl border border-[#dfe4df] bg-white md:grid-cols-1"
              key={title}
            >
              <img
                className="h-full min-h-28 w-full object-cover md:h-44"
                src={serviceImages[i]}
                alt={title}
                loading="lazy"
                width="420"
                height="280"
              />
              <div className="flex flex-col justify-between gap-3 p-4">
                <div>
                  <h3 className="text-lg font-semibold leading-[1.35]">{title}</h3>
                  <p className="mt-1 text-sm leading-normal text-[#4a524a]">{description}</p>
                </div>
                <a
                  className="text-[13px] font-semibold text-[#056408] no-underline"
                  href="#contact"
                >
                  {t.explore} <Arrow />
                </a>
              </div>
            </article>
          ))}
        </div>
        <a
          className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-lg border border-[#dfe4df] bg-white px-5 py-3 text-[15px] font-semibold text-[#056408] no-underline hover:bg-[#ebf5eb]"
          href="#contact"
        >
          {t.viewAll} <Arrow />
        </a>
      </div>
    </section>
  )
}
function WhyZuma({ t }: { t: Copy }) {
  const points = [
    ['✦', 'Creative Solutions', 'Ideas shaped into clear, useful printed materials.'],
    [
      '⌁',
      'Attention to Detail',
      "A focus on delivering work that reflects each customer's requirements.",
    ],
    ['◉', 'Customer-Focused Service', 'Helping customers find suitable printing solutions.'],
  ] as const
  return (
    <section className="py-12 lg:py-16" id="why-zuma">
      <div className="mx-auto flex w-[calc(100%-40px)] max-w-300 flex-col gap-8 md:w-[calc(100%-48px)]">
        <SectionHeading title={t.whyTitle} description={t.whyDescription} />
        <div className="grid gap-4 md:grid-cols-3">
          {points.map(([icon, title, description]) => (
            <article
              className="flex gap-3 rounded-xl border border-[#dfe4df] bg-white p-5"
              key={title}
            >
              <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#ebf5eb] text-xl text-[#056408]">
                {icon}
              </div>
              <div>
                <h3 className="text-lg font-semibold leading-[1.35]">{title}</h3>
                <p className="mt-1.5 text-sm leading-normal text-[#4a524a]">{description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
function Portfolio({ t }: { t: Copy }) {
  return (
    <section className="border-t border-[#dfe4df] bg-[#f7f8f7] py-12 lg:py-16" id="portfolio">
      <div className="mx-auto flex w-[calc(100%-40px)] max-w-300 flex-col gap-8 md:w-[calc(100%-48px)]">
        <SectionHeading title={t.portfolioTitle} description={t.portfolioDescription} />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {portfolioLabels.map((label) => (
            <div className="flex flex-col gap-2" key={label}>
              <div
                className="flex aspect-4/3 flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-[#dfe4df] bg-white p-3 text-center text-xs text-[#4a524a]"
                aria-label={`Placeholder for ${label}`}
              >
                <span className="text-[28px] text-[#056408]">▧</span>
                <span>Zuma Project Photo</span>
              </div>
              <strong className="text-[13px] leading-[1.35]">{label}</strong>
            </div>
          ))}
        </div>
        <a
          className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-lg border border-[#dfe4df] bg-white px-5 py-3 text-[15px] font-semibold text-[#056408] no-underline hover:bg-[#ebf5eb]"
          href="#contact"
        >
          {t.viewPortfolio} <Arrow />
        </a>
      </div>
    </section>
  )
}
function Footer({ t }: { t: Copy }) {
  const links = [
    [t.home, '#home'],
    [t.services, '#services'],
    [t.portfolio, '#portfolio'],
    [t.about, '#why-zuma'],
    [t.contact, '#contact'],
  ]
  return (
    <footer className="border-t border-[#dfe4df] bg-white py-9" id="footer-contact">
      <div className="mx-auto flex w-[calc(100%-40px)] max-w-300 flex-col gap-10 md:w-[calc(100%-48px)]">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="flex flex-col gap-3">
            <a
              className="inline-flex items-center gap-2 whitespace-nowrap text-[#141814] no-underline"
              href="#home"
            >
              <span className="grid size-10 place-items-center rounded-full border border-[#dfe4df] bg-[#056408] text-[22px] font-bold text-white">
                Z
              </span>
              <span>
                <strong className="block text-[15px] font-semibold leading-none">
                  {t.brand} {t.brandSub}
                </strong>
              </span>
            </a>
            <p className="text-sm leading-normal text-[#4a524a]">{t.footerTagline}</p>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="text-[13px] font-bold">{t.quickLinks}</h3>
            <nav className="flex flex-col gap-2">
              {links.map(([label, href]) => (
                <a
                  className="text-[13px] font-semibold text-[#4a524a] no-underline hover:text-[#056408]"
                  href={href}
                  key={href}
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="text-[13px] font-bold">{t.contact}</h3>
            <p className="max-w-57.5 text-sm leading-normal text-[#4a524a]">{t.pending}</p>
          </div>
        </div>
        <div className="flex flex-col gap-2 border-t border-[#dfe4df] pt-4 text-xs text-[#4a524a] sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Zuma Printing and Advertising. All rights reserved.</span>
          <span className="amharic">ዙማ ማተሚያ እና የማስታወቂያ ሥራዎች</span>
        </div>
      </div>
    </footer>
  )
}
function HomePage() {
  const [lang, setLang] = useState<Language>('en')
  const t = copy[lang]
  return (
    <div
      className={`${lang === 'am' ? 'amharic ' : ''}min-w-80 overflow-x-hidden bg-white text-[#141814]`}
    >
      <Header lang={lang} setLang={setLang} />
      <main>
        <section className="py-9 sm:py-14 lg:py-16" id="home">
          <div className="mx-auto grid w-[calc(100%-40px)] max-w-300 items-center gap-6 md:w-[calc(100%-48px)] md:grid-cols-2">
            <div className="flex flex-col gap-4">
              <h1 className="max-w-162.5 text-[clamp(32px,8vw,44px)] font-bold leading-[1.14] tracking-[-.04em]">
                {t.heroTitle}
              </h1>
              <p className="max-w-155 text-base leading-normal text-[#4a524a]">
                {t.heroDescription}
              </p>
              <div className="flex flex-col gap-2 pt-1 sm:flex-row">
                <a
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#056408] px-5 py-3 text-[15px] font-semibold text-white no-underline hover:bg-[#003a02]"
                  href="#services"
                >
                  {t.explore}
                </a>
                <a
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[#dfe4df] bg-white px-5 py-3 text-[15px] font-semibold text-[#056408] no-underline hover:bg-[#ebf5eb]"
                  href="#contact"
                >
                  {t.contact}
                </a>
              </div>
            </div>
            <div>
              <img
                src="https://lh3.googleusercontent.com/aida/ALJJyrC2yqjMpv0s6Gop975JZX1Swbjd16aWaOcnMaKSnFlU7gQaMxHLL9IsqFW9SE73NV8HEHsan5V4TV6UX2uTZ_F9LiP2426kLQiAy6vLYKmkGw9YjGU_VEK1jON2nFXWQnUtj5_2MupaubpDR_7yIMfJYUxLL68wBpG7J5_R9Xmcl-aeHTX0x-iMQjYRlPwcox7Jeh06PERcGJEmTFS81fNjN0vSidoRZZQr6yG0EFlI3TefmTdBXFwMcguCep4"
                className="block aspect-16/10 w-full rounded-xl border border-[#dfe4df] object-cover"
                alt="Freshly printed brochures, business cards, and color sheets"
                width="720"
                height="450"
                fetchPriority="high"
              />
            </div>
          </div>
        </section>
        <Services t={t} />
        <WhyZuma t={t} />
        <Portfolio t={t} />
        <section className="bg-[#056408] py-12 text-white lg:py-16" id="contact">
          <div className="mx-auto flex w-[calc(100%-40px)] max-w-300 flex-col gap-6 md:w-[calc(100%-48px)] md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-[clamp(26px,6vw,32px)] leading-tight tracking-[-.03em]">
                {t.ctaTitle}
              </h2>
              <p className="mt-2 max-w-155 text-base leading-normal text-[#caffba]">
                {t.ctaDescription}
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <a
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-[15px] font-semibold text-[#056408] no-underline"
                href="#footer-contact"
              >
                {t.contact}
              </a>
              <a
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white px-5 py-3 text-[15px] font-semibold text-white no-underline hover:bg-[#003a02]"
                href="#footer-contact"
              >
                <ChatIcon />
                {t.chat}
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer t={t} />
    </div>
  )
}
export default function App() {
  return <HomePage />
}
