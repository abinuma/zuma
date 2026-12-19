import { useState, type FormEvent } from 'react'
import { SiteFooter } from '../../components/layout/SiteFooter'
import { SiteHeader } from '../../components/layout/SiteHeader'
import { copy } from '../catalog/catalog.data'
import type { Language } from '../catalog/types'

type ContactCopy = {
  eyebrow: string
  title: string
  intro: string
  getInTouch: string
  whatsapp: string
  whatsappDescription: string
  topicLabel: string
  startWhatsApp: string
  placeholderNote: string
  phone: string
  email: string
  shop: string
  hours: string
  tapToCall: string
  tapToEmail: string
  viewMap: string
  seeHours: string
  formTitle: string
  formDescription: string
  formNotice: string
  fullName: string
  contactField: string
  inquiryType: string
  message: string
  send: string
  ready: string
  readyDescription: string
  error: string
  locationTitle: string
  address: string
  mapTitle: string
  mapDescription: string
  directions: string
  hoursTitle: string
  schedulePending: string
  faqTitle: string
  faqDescription: string
  exploreTitle: string
  exploreDescription: string
  services: string
  portfolio: string
  mondayFriday: string
  saturday: string
  sundayHolidays: string
  opening: string
  closing: string
  schedulePlaceholder: string
  confirmHours: string
  generalInquiry: string
  printingServices: string
  graphicDesign: string
  productInformation: string
  other: string
  namePlaceholder: string
  contactPlaceholder: string
  messagePlaceholder: string
}

const contactCopy: Record<Language, ContactCopy> = {
  en: {
    eyebrow: 'Get in touch',
    title: 'Contact Us',
    intro:
      'Have a printing or graphic design question? Reach out to Zuma Printing House to discuss your requirements, ask about available services, or find our shop in Addis Ababa.',
    getInTouch: 'Chat on WhatsApp',
    whatsapp: 'Chat on WhatsApp',
    whatsappDescription:
      'Start a direct conversation with Zuma for quick questions about printing options, design support, or general inquiries.',
    topicLabel: 'Select inquiry topic (prefills message)',
    startWhatsApp: 'Start WhatsApp Chat',
    placeholderNote: 'Verified business contact details will be added after confirmation.',
    phone: 'Phone Number',
    email: 'Email Address',
    shop: 'Physical Shop',
    hours: 'Operating Hours',
    tapToCall: '+251 900 000 000 (Demo)',
    tapToEmail: 'info@zuma-printing.example (Demo)',
    viewMap: 'Bole, Addis Ababa, Ethiopia (Demo)',
    seeHours: 'Mon–Sat, 8:00 AM–6:00 PM (Demo)',
    formTitle: 'Send a General Inquiry',
    formDescription:
      'Use this form for general questions about printing services, graphic design, or product availability. This is a general inquiry form, not an online order or quotation request.',
    formNotice:
      'Form ready for backend integration. For immediate responses, use confirmed contact channels.',
    fullName: 'Full Name',
    contactField: 'Phone or Email',
    inquiryType: 'Inquiry Type',
    message: 'Message',
    send: 'Send Inquiry',
    ready: 'Inquiry Ready (Preview Mode)',
    readyDescription:
      'Your details passed validation. Connect a backend service to deliver form submissions.',
    error: 'Please complete the highlighted fields above before submitting.',
    locationTitle: 'Physical Shop Location',
    address: 'Bole, Addis Ababa, Ethiopia (Demo address)',
    mapTitle: 'Interactive Map Placeholder',
    mapDescription:
      "Lightweight map preview. Exact pin and coordinates will appear once Zuma's shop location is confirmed.",
    directions: 'Get Directions (Placeholder)',
    hoursTitle: 'Business Operating Hours',
    schedulePending: 'Demo operating hours for development preview.',
    faqTitle: 'Frequently Asked Questions',
    faqDescription:
      'Quick answers about contacting Zuma Printing House and exploring our services.',
    exploreTitle: 'Continue Exploring Zuma',
    exploreDescription:
      'Browse our full printing catalog, view portfolio samples, or learn more about our story.',
    services: 'Browse Services',
    portfolio: 'View Portfolio',
    mondayFriday: 'Monday – Friday',
    saturday: 'Saturday',
    sundayHolidays: 'Sunday & Holidays',
    opening: '8:00 AM',
    closing: '6:00 PM',
    schedulePlaceholder: 'Closed (Demo)',
    confirmHours: 'Demo schedule only — replace with confirmed business hours before launch.',
    generalInquiry: 'General Inquiry',
    printingServices: 'Printing Services',
    graphicDesign: 'Graphic Design',
    productInformation: 'Product Information',
    other: 'Other',
    namePlaceholder: 'Enter your full name',
    contactPlaceholder: 'Phone number or email address',
    messagePlaceholder: 'Tell us briefly what you would like to ask about...',
  },
  am: {
    eyebrow: 'ያግኙን',
    title: 'ያግኙን',
    intro: 'ስለ ህትመት ወይም ግራፊክ ዲዛይን ጥያቄ አለዎት? መስፈርቶችዎን ለመወያየት ዙማን ያግኙ።',
    getInTouch: 'ያግኙን',
    whatsapp: 'በዋትስአፕ ያውሩን',
    whatsappDescription: 'ስለ ህትመት አማራጮችና ዲዛይን ድጋፍ ከዙማ ጋር በቀጥታ ይወያዩ።',
    topicLabel: 'የጥያቄ አይነት ይምረጡ',
    startWhatsApp: 'የዋትስአፕ ውይይት ይጀምሩ',
    placeholderNote: 'የተረጋገጠ የንግድ እውቂያ መረጃ ከማረጋገጫ በኋላ ይጨመራል።',
    phone: 'ስልክ ቁጥር',
    email: 'ኢሜይል',
    shop: 'የስራ ቦታ',
    hours: 'የስራ ሰዓት',
    tapToCall: '+251 900 000 000 (ዴሞ)',
    tapToEmail: 'info@zuma-printing.example (ዴሞ)',
    viewMap: 'ቦሌ፣ አዲስ አበባ (ዴሞ)',
    seeHours: 'ሰኞ–ቅዳሜ፣ 8:00–18:00 (ዴሞ)',
    formTitle: 'አጠቃላይ ጥያቄ ይላኩ',
    formDescription: 'ስለ ህትመት፣ ግራፊክ ዲዛይን ወይም የምርት መኖር ጥያቄ ለመጠየቅ ይጠቀሙ።',
    formNotice: 'ቅጹ ለወደፊት የbackend ውህደት ዝግጁ ነው።',
    fullName: 'ሙሉ ስም',
    contactField: 'ስልክ ወይም ኢሜይል',
    inquiryType: 'የጥያቄ አይነት',
    message: 'መልዕክት',
    send: 'ጥያቄ ይላኩ',
    ready: 'ጥያቄ ዝግጁ ነው',
    readyDescription: 'መረጃዎ ማረጋገጫውን አልፏል።',
    error: 'እባክዎ ከመላክዎ በፊት የተጠቆሙትን መስኮች ይሙሉ።',
    locationTitle: 'የስራ ቦታ አካባቢ',
    address: '[የአድራሻ ቦታ] አዲስ አበባ፣ ኢትዮጵያ',
    mapTitle: 'የካርታ ቦታ',
    mapDescription: 'የተረጋገጠ አድራሻ ከተገኘ በኋላ ትክክለኛ ካርታ ይታያል።',
    directions: 'አቅጣጫ ያግኙ',
    hoursTitle: 'የንግድ ስራ ሰዓት',
    schedulePending: 'የስራ ሰዓት ማረጋገጫ ይጠብቃል።',
    faqTitle: 'ተደጋጋሚ ጥያቄዎች',
    faqDescription: 'ዙማን ስለ ማግኘት እና አገልግሎቶችን ስለ ማሰስ ፈጣን መልሶች።',
    exploreTitle: 'የዙማን ሌሎች ገጾች ይመልከቱ',
    exploreDescription: 'ካታሎጋችንን፣ ፖርትፎሊዮን እና ስለ እኛን ይመልከቱ።',
    services: 'አገልግሎቶች',
    portfolio: 'ፖርትፎሊዮ',
    mondayFriday: 'ሰኞ – ዓርብ',
    saturday: 'ቅዳሜ',
    sundayHolidays: 'እሁድ እና በዓላት',
    opening: '[መክፈቻ]',
    closing: '[መዝጊያ]',
    schedulePlaceholder: '[የሰዓት ቦታ]',
    confirmHours: 'ወደ ሱቁ ከመሄድዎ በፊት የጉብኝት ሰዓቱን በተረጋገጠ የእውቂያ መንገድ ያረጋግጡ።',
    generalInquiry: 'አጠቃላይ ጥያቄ',
    printingServices: 'የህትመት አገልግሎቶች',
    graphicDesign: 'ግራፊክ ዲዛይን',
    productInformation: 'የምርት መረጃ',
    other: 'ሌላ',
    namePlaceholder: 'ሙሉ ስምዎን ያስገቡ',
    contactPlaceholder: 'ስልክ ቁጥር ወይም ኢሜይል',
    messagePlaceholder: 'ስለሚፈልጉት ጥያቄ በአጭሩ ይጻፉ።',
  },
}

const topics = [
  'General Printing & Design Inquiry',
  'Apparel Printing',
  'Business Cards & Stationery',
  'Large Format & Banners',
  'Stickers & Labels',
  'Graphic Design Services',
]
const faqs: Record<Language, readonly (readonly [string, string])[]> = {
  en: [
    [
      'How can I contact Zuma?',
      'You can reach us through confirmed contact channels or by sending a general inquiry through the form on this page.',
    ],
    [
      'Where is the physical shop located?',
      'Zuma Printing House is based in Addis Ababa, Ethiopia. Exact street address and landmark are pending confirmation.',
    ],
    [
      'What printing services are available?',
      'We offer apparel printing, business stationery, large-format banners, stickers and labels, certificates, invitations, and graphic design.',
    ],
    [
      'How can I ask about a specific service?',
      'Browse the Services Catalog first, then reach out with the service name and your requirements.',
    ],
  ],
  am: [
    ['ዙማን እንዴት ማግኘት እችላለሁ?', 'በተረጋገጡ የእውቂያ መንገዶች ወይም በዚህ ገጽ ቅጽ ዙማን ማግኘት ይችላሉ።'],
    ['የስራ ቦታው የት ነው?', 'ዙማ ማተሚያ ቤት በአዲስ አበባ ይገኛል። ትክክለኛ አድራሻ ገና አልተረጋገጠም።'],
    ['ምን የህትመት አገልግሎቶች አሉ?', 'የልብስ ህትመት፣ የንግድ ወረቀቶች፣ ባነሮች፣ ስቲከሮች፣ ሰርተፊኬቶች እና ግራፊክ ዲዛይን እናቀርባለን።'],
    ['ስለ አንድ አገልግሎት እንዴት እጠይቃለሁ?', 'መጀመሪያ የአገልግሎት ካታሎጉን ይመልከቱ፣ ከዚያም የአገልግሎቱን ስምና መስፈርቶችዎን ይላኩ።'],
  ],
}

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <label className="flex flex-col gap-1.5 text-sm font-semibold text-on-surface">
    {label} *{children}
  </label>
)

export function ContactPage() {
  const [lang, setLang] = useState<Language>('en')
  const [topic, setTopic] = useState(topics[0])
  const [openFaq, setOpenFaq] = useState(0)
  const [submitted, setSubmitted] = useState<'ready' | 'error' | null>(null)
  const t = contactCopy[lang]
  const common = copy[lang]
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    setSubmitted(form.checkValidity() ? 'ready' : 'error')
    if (!form.checkValidity()) form.reportValidity()
  }
  return (
    <div
      className={`${lang === 'am' ? 'amharic ' : ''}min-w-80 overflow-x-hidden bg-white text-on-surface`}
    >
      <SiteHeader lang={lang} setLang={setLang} t={common} page="contact" />
      <main>
        <section id="contact-top" className="border-b border-outline-variant bg-white py-9 md:py-16">
          <div className="mx-auto flex w-[calc(100%-40px)] max-w-300 2xl:max-w-350 flex-col gap-2 md:w-[calc(100%-48px)]">
            <p className="text-sm font-semibold uppercase tracking-[.12em] text-primary">
              {t.eyebrow}
            </p>
            <h1 className="max-w-180 text-[clamp(32px,7vw,44px)] font-bold leading-[1.14] tracking-[-.04em]">
              {t.title}
            </h1>
            <p className="max-w-170 text-base leading-7 text-on-surface-variant">{t.intro}</p>
          </div>
        </section>
        <section
          id="whatsapp-section"
          className="border-b border-outline-variant bg-surface-low py-9 md:py-16"
        >
          <div className="mx-auto grid w-[calc(100%-40px)] max-w-300 2xl:max-w-350 items-stretch gap-5 md:w-[calc(100%-48px)] md:grid-cols-12 md:gap-5">
            <div className="flex h-full flex-col justify-between gap-5 rounded-lg bg-primary p-5 text-white md:col-span-5 md:p-6">
              <div className="flex flex-col gap-5">
                <div className="flex items-center gap-2">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-xl text-primary" aria-hidden="true">⌕</span>
                  <div className="flex flex-col">
                    <h2 className="text-[22px] font-semibold">{t.whatsapp}</h2>
                    <span className="font-mono text-[13px] text-primary-95">+251 900 000 000 (Demo)</span>
                  </div>
                </div>
                <p className="text-sm leading-6 text-[#f7ffee]">{t.whatsappDescription}</p>
                <label className="flex flex-col gap-1 text-xs font-semibold text-primary-95">
                  {t.topicLabel}
                  <select value={topic} onChange={(e) => setTopic(e.target.value)} className="min-h-11 rounded-lg border border-[#9ff88d] bg-white px-3 py-2 text-sm font-normal text-on-surface">
                    {topics.map((item) => <option key={item}>{item}</option>)}
                  </select>
                </label>
              </div>
              <div className="flex flex-col gap-2">
                <a href="#contact-form-section" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-primary no-underline hover:bg-primary-container">↗ {t.startWhatsApp}</a>
                <p className="text-xs text-primary-95">{t.placeholderNote}</p>
              </div>
            </div>
            <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 md:col-span-7">
              {[
                [t.phone, t.tapToCall, '☎', 'tel:+251900000000', lang === 'am' ? 'ለመደወል ይንኩ' : 'Tap to call'],
                [t.email, t.tapToEmail, '✉', 'mailto:info@zuma-printing.example', lang === 'am' ? 'ኢሜይል ለመላክ ይንኩ' : 'Tap to send email'],
                [t.shop, t.viewMap, '⌖', 'https://maps.google.com/?q=Bole+Addis+Ababa+Ethiopia', lang === 'am' ? 'ካርታ ይመልከቱ' : 'View map & directions'],
                [t.hours, t.seeHours, '◷', '#hours-section', lang === 'am' ? 'ሰዓቱን ይመልከቱ' : 'See hours'],
              ].map(([title, detail, icon, href, action]) => (
                <a href={href} target={title === t.shop ? '_blank' : undefined} rel={title === t.shop ? 'noopener noreferrer' : undefined} className="flex h-full min-h-44 flex-col justify-between gap-4 rounded-lg border border-outline-variant bg-white p-5 text-on-surface no-underline transition-colors hover:border-primary md:p-6" key={title}>
                  <div className="flex flex-col gap-2">
                    <span className="grid size-10 place-items-center rounded-full bg-primary-container text-lg text-primary" aria-hidden="true">{icon}</span>
                    <span className="text-xs font-semibold text-on-surface-variant">{title}</span>
                    <span className="break-all text-sm leading-5">{detail}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">{action} <span aria-hidden="true">↗</span></span>
                </a>
              ))}
            </div>
          </div>
        </section>
        <section
          id="contact-form-section"
          className="border-b border-outline-variant bg-white py-9 md:py-16"
        >
          <div className="mx-auto grid w-[calc(100%-40px)] max-w-300 2xl:max-w-350 gap-8 md:w-[calc(100%-48px)] md:grid-cols-[1fr_1.2fr] md:items-start">
            <div>
              <h2 className="text-[clamp(26px,6vw,32px)] font-bold leading-tight tracking-[-.03em]">
                {t.formTitle}
              </h2>
              <p className="mt-3 text-sm leading-6 text-on-surface-variant">{t.formDescription}</p>
              <p className="mt-5 rounded-lg bg-surface-low p-4 text-sm leading-6 text-on-surface-variant">
                ⓘ {t.formNotice}
              </p>
            </div>
            <form className="flex flex-col gap-4" onSubmit={onSubmit} noValidate>
              <Field label={t.fullName}>
                <input
                  name="name"
                  required
                  className="min-h-11 rounded-lg border border-outline-variant px-3 py-2 font-normal outline-none focus:border-primary focus:ring-2 focus:ring-primary-95"
                  placeholder={t.namePlaceholder}
                />
              </Field>
              <Field label={t.contactField}>
                <input
                  name="contact"
                  required
                  className="min-h-11 rounded-lg border border-outline-variant px-3 py-2 font-normal outline-none focus:border-primary focus:ring-2 focus:ring-primary-95"
                  placeholder={t.contactPlaceholder}
                />
              </Field>
              <label className="flex flex-col gap-1.5 text-sm font-semibold">
                {t.inquiryType}
                <select className="min-h-11 rounded-lg border border-outline-variant bg-white px-3 py-2 font-normal">
                  <option>{t.generalInquiry}</option>
                  <option>{t.printingServices}</option>
                  <option>{t.graphicDesign}</option>
                  <option>{t.productInformation}</option>
                  <option>{t.other}</option>
                </select>
              </label>
              <Field label={t.message}>
                <textarea
                  name="message"
                  required
                  rows={4}
                  className="rounded-lg border border-outline-variant px-3 py-2 font-normal outline-none focus:border-primary focus:ring-2 focus:ring-primary-95"
                  placeholder={t.messagePlaceholder}
                />
              </Field>
              <button
                className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-active"
                type="submit"
              >
                {t.send}
              </button>
              {submitted === 'ready' && (
                <p
                  className="rounded-lg bg-primary-container p-4 text-sm leading-6 text-on-primary-container"
                  role="status"
                >
                  <strong>✓ {t.ready}</strong>
                  <br />
                  {t.readyDescription}
                </p>
              )}
              {submitted === 'error' && (
                <p
                  className="rounded-lg bg-[#fff1f1] p-4 text-sm leading-6 text-[#ba1a1a]"
                  role="alert"
                >
                  {t.error}
                </p>
              )}
            </form>
          </div>
        </section>
        <section
          id="location-section"
          className="border-b border-outline-variant bg-surface-low py-9 md:py-16"
        >
          <div className="mx-auto grid w-[calc(100%-40px)] max-w-300 2xl:max-w-350 gap-8 md:w-[calc(100%-48px)] md:grid-cols-2">
            <div>
              <h2 className="text-[22px] font-semibold">{t.locationTitle}</h2>
              <p className="mt-3 text-sm leading-6 text-on-surface-variant">{t.address}</p>
              <div className="mt-5 flex min-h-48 flex-col items-center justify-center rounded-xl border border-dashed border-[#707a6b] bg-white p-5 text-center">
                <span className="text-4xl text-primary">⌖</span>
                <strong className="mt-2">{t.mapTitle}</strong>
                <p className="mt-1 text-sm text-on-surface-variant">{t.mapDescription}</p>
              </div>
              <a
              href="https://maps.google.com/?q=Bole+Addis+Ababa+Ethiopia"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white no-underline"
              >
                {t.directions}
              </a>
            </div>
            <div id="hours-section">
              <h2 className="text-[22px] font-semibold">{t.hoursTitle}</h2>
              <p className="mt-3 text-sm leading-6 text-on-surface-variant">{t.schedulePending}</p>
              <div className="mt-5 overflow-hidden rounded-xl border border-outline-variant bg-white">
                <div className="flex justify-between border-b border-outline-variant p-4 text-sm">
                  <span>{t.mondayFriday}</span>
                  <span className="text-on-surface-variant">
                    {t.opening} – {t.closing}
                  </span>
                </div>
                <div className="flex justify-between border-b border-outline-variant p-4 text-sm">
                  <span>{t.saturday}</span>
                  <span className="text-on-surface-variant">
                    {t.opening} – {t.closing}
                  </span>
                </div>
                <div className="flex justify-between p-4 text-sm">
                  <span>{t.sundayHolidays}</span>
                  <span className="text-right text-on-surface-variant">{t.schedulePlaceholder}</span>
                </div>
              </div>
              <p className="mt-4 text-sm leading-6 text-on-surface-variant">{t.confirmHours}</p>
            </div>
          </div>
        </section>
        <section className="border-b border-outline-variant bg-white py-9 md:py-16">
          <div className="mx-auto w-[calc(100%-40px)] max-w-300 2xl:max-w-350 md:w-[calc(100%-48px)]">
            <h2 className="text-[clamp(26px,6vw,32px)] font-bold leading-tight tracking-[-.03em]">
              {t.faqTitle}
            </h2>
            <p className="mt-2 text-sm text-on-surface-variant">{t.faqDescription}</p>
            <div className="mt-6 divide-y divide-outline-variant border-y border-outline-variant">
              {faqs[lang].map(([question, answer], index) => (
                <div key={question} className="py-4">
                  <button
                    type="button"
                    className="flex min-h-11 w-full items-center justify-between gap-4 text-left text-base font-semibold"
                    aria-expanded={openFaq === index}
                    onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                  >
                    <span>{question}</span>
                    <span className="text-xl text-primary" aria-hidden="true">
                      {openFaq === index ? '−' : '+'}
                    </span>
                  </button>
                  {openFaq === index && (
                    <p className="max-w-180 pb-2 text-sm leading-6 text-on-surface-variant">{answer}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="bg-white py-9 text-white md:py-12 lg:py-16">
          <div className="mx-auto w-[calc(100%-40px)] max-w-300 2xl:max-w-350 md:w-[calc(100%-48px)]">
            <div className="flex flex-col gap-6 rounded-lg bg-primary p-6 md:flex-row md:items-center md:justify-between">
              <div className="flex max-w-160 flex-col gap-1">
                <h2 className="text-[clamp(26px,6vw,32px)] font-bold leading-tight">
                  {t.exploreTitle}
                </h2>
                <p className="text-base leading-6 text-[#f7ffee]">{t.exploreDescription}</p>
              </div>
              <div className="flex w-full shrink-0 flex-nowrap gap-2 md:w-auto">
              <a
                href="/catalog"
                className="inline-flex min-h-11 min-w-0 flex-1 items-center justify-center rounded-full bg-white px-3 py-3 text-center text-sm font-semibold text-primary no-underline md:flex-none md:px-6"
              >
                {t.services}
              </a>
              <a
                href="/portfolio"
                className="inline-flex min-h-11 min-w-0 flex-1 items-center justify-center rounded-full border border-white px-3 py-3 text-center text-sm font-semibold text-white no-underline md:flex-none md:px-6"
              >
                {t.portfolio}
              </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter t={common} />
    </div>
  )
}
