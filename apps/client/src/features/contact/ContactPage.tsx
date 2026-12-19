import { useState, type FormEvent, type ReactNode } from 'react'
import { SiteFooter } from '../../components/layout/SiteFooter'
import { SiteHeader } from '../../components/layout/SiteHeader'
import { useLanguage } from '../../lib/useLanguage'
import { copy } from '../catalog/catalog.data'
import type { Language } from '../catalog/types'

type ContactCopy = {
  eyebrow: string
  title: string
  intro: string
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
const en: ContactCopy = {
  eyebrow: 'Get in Touch',
  title: 'Contact Us',
  intro:
    'Have a printing or graphic design question? Reach out to Zuma Printing House to discuss your requirements, ask about available services, or find our shop in Addis Ababa.',
  whatsapp: 'Chat on WhatsApp',
  whatsappDescription:
    'Start a direct conversation with Zuma for quick questions about printing options, design support, or general inquiries.',
  topicLabel: 'Select inquiry topic (prefills message)',
  startWhatsApp: 'Start WhatsApp Chat',
  placeholderNote:
    '* Placeholder number shown until official business WhatsApp number is confirmed.',
  phone: 'Phone Number',
  email: 'Email Address',
  shop: 'Physical Shop',
  hours: 'Operating Hours',
  tapToCall: '+251 9X XXX XXXX (Placeholder)',
  tapToEmail: 'info@[placeholder-domain].et',
  viewMap: 'Addis Ababa, Ethiopia (Address placeholder)',
  seeHours: 'Schedule pending confirmation',
  formTitle: 'Send a General Inquiry',
  formDescription:
    'Use this form for general questions about printing services, graphic design, or product availability. This is a general inquiry form, not an online order or quotation request.',
  formNotice:
    'Form ready for backend integration. For immediate responses, use WhatsApp or phone above.',
  fullName: 'Full Name',
  contactField: 'Phone or Email',
  inquiryType: 'Inquiry Type',
  message: 'Message',
  send: 'Send Inquiry',
  ready: 'Inquiry Ready',
  readyDescription: 'Your inquiry has been validated and is ready for backend delivery.',
  error: 'Please complete the highlighted fields above before submitting.',
  locationTitle: 'Physical Shop Location',
  address:
    '[Shop Address Placeholder] Addis Ababa, Ethiopia — Sub-city, street, and nearby landmark to be confirmed.',
  mapTitle: 'Map Placeholder',
  mapDescription: 'The exact shop pin will appear here once the address is confirmed.',
  directions: 'Get Directions',
  hoursTitle: 'Business Operating Hours',
  schedulePending: 'Editable schedule placeholders until official shop hours are confirmed.',
  faqTitle: 'Frequently Asked Questions',
  faqDescription: 'Quick answers about contacting Zuma Printing House and exploring our services.',
  exploreTitle: 'Continue Exploring Zuma',
  exploreDescription: 'Browse our full printing catalog or view portfolio samples.',
  services: 'Browse Services',
  portfolio: 'View Portfolio',
  mondayFriday: 'Monday – Friday',
  saturday: 'Saturday',
  sundayHolidays: 'Sunday & Holidays',
  opening: '[Opening]',
  closing: '[Closing]',
  schedulePlaceholder: '[Schedule Placeholder]',
  confirmHours: 'Please confirm visiting hours via WhatsApp or phone before traveling to the shop.',
  generalInquiry: 'General Inquiry',
  printingServices: 'Printing Services',
  graphicDesign: 'Graphic Design',
  productInformation: 'Product Information',
  other: 'Other',
  namePlaceholder: 'Enter your full name',
  contactPlaceholder: '+251 9X... or email',
  messagePlaceholder: 'Tell us briefly what you would like to ask about...',
}
const am: ContactCopy = {
  ...en,
  eyebrow: 'ያግኙን',
  title: 'ያግኙን',
  intro: 'ስለ ህትመት ወይም ግራፊክ ዲዛይን ጥያቄ አለዎት? መስፈርቶችዎን ለመወያየት ዙማን ያግኙ።',
  whatsapp: 'በዋትስአፕ ያውሩን',
  whatsappDescription: 'ስለ ህትመት አማራጮችና ዲዛይን ድጋፍ ከዙማ ጋር በቀጥታ ይወያዩ።',
  topicLabel: 'የጥያቄ አይነት ይምረጡ',
  startWhatsApp: 'የዋትስአፕ ውይይት ይጀምሩ',
  placeholderNote: '* የንግድ የዋትስአፕ ቁጥር እስኪረጋገጥ ድረስ የቦታ መያዣ ቁጥር ነው።',
  phone: 'ስልክ ቁጥር',
  email: 'ኢሜይል',
  shop: 'የስራ ቦታ',
  hours: 'የስራ ሰዓት',
  tapToCall: '+251 9X XXX XXXX (የቦታ መያዣ)',
  viewMap: 'አዲስ አበባ፣ ኢትዮጵያ (የአድራሻ ቦታ መያዣ)',
  seeHours: 'የስራ ሰዓት ማረጋገጫ ይጠብቃል',
  formTitle: 'አጠቃላይ ጥያቄ ይላኩ',
  formDescription: 'ስለ ህትመት፣ ግራፊክ ዲዛይን ወይም የምርት መኖር ጥያቄ ለመጠየቅ ይጠቀሙ።',
  formNotice: 'ቅጹ ለወደፊት የbackend ውህደት ዝግጁ ነው።',
  fullName: 'ሙሉ ስም',
  contactField: 'ስልክ ወይም ኢሜይል',
  inquiryType: 'የጥያቄ አይነት',
  message: 'መልዕክት',
  send: 'ጥያቄ ይላኩ',
  ready: 'ጥያቄ ዝግጁ ነው',
  readyDescription: 'ጥያቄዎ ተረጋግጧል።',
  error: 'እባክዎ ከመላክዎ በፊት የተጠቆሙትን መስኮች ይሙሉ።',
  locationTitle: 'የስራ ቦታ አካባቢ',
  address: '[የአድራሻ ቦታ] አዲስ አበባ፣ ኢትዮጵያ — ክፍለ ከተማ፣ መንገድ እና ምልክት ይረጋገጣል።',
  mapTitle: 'የካርታ ቦታ',
  mapDescription: 'ትክክለኛው የሱቅ ምልክት አድራሻው ከተረጋገጠ በኋላ ይታያል።',
  directions: 'አቅጣጫ ያግኙ',
  hoursTitle: 'የንግድ ስራ ሰዓት',
  schedulePending: 'የስራ ሰዓት ማረጋገጫ ይጠብቃል።',
  faqTitle: 'ተደጋጋሚ ጥያቄዎች',
  faqDescription: 'ዙማን ስለ ማግኘት ፈጣን መልሶች።',
  exploreTitle: 'የዙማን ሌሎች ገጾች ይመልከቱ',
  exploreDescription: 'የህትመት ካታሎጋችንን ወይም ፖርትፎሊዮን ይመልከቱ።',
  services: 'አገልግሎቶች',
  portfolio: 'ፖርትፎሊዮ',
  mondayFriday: 'ሰኞ – ዓርብ',
  saturday: 'ቅዳሜ',
  sundayHolidays: 'እሁድ እና በዓላት',
  opening: '[መክፈቻ]',
  closing: '[መዝጊያ]',
  schedulePlaceholder: '[የሰዓት ቦታ]',
  confirmHours: 'ወደ ሱቁ ከመሄድዎ በፊት ሰዓቱን በዋትስአፕ ወይም በስልክ ያረጋግጡ።',
  generalInquiry: 'አጠቃላይ ጥያቄ',
  printingServices: 'የህትመት አገልግሎቶች',
  graphicDesign: 'ግራፊክ ዲዛይን',
  productInformation: 'የምርት መረጃ',
  other: 'ሌላ',
  namePlaceholder: 'ሙሉ ስምዎን ያስገቡ',
  contactPlaceholder: '+251 9X... ወይም ኢሜይል',
  messagePlaceholder: 'ጥያቄዎን በአጭሩ ይጻፉ።',
}
const copyByLang = { en, am }
const topics = {
  en: [
    'General Printing & Design Inquiry',
    'Apparel Printing',
    'Business Cards & Stationery',
    'Large Format & Banners',
    'Stickers & Labels',
    'Graphic Design Services',
  ],
  am: [
    'አጠቃላይ የህትመት እና ዲዛይን ጥያቄ',
    'የልብስ ህትመት',
    'የንግድ ካርዶች እና የጽህፈት መሳሪያዎች',
    'ትልቅ ፎርማት እና ባነሮች',
    'ስቲከሮች እና መለያዎች',
    'የግራፊክ ዲዛይን አገልግሎቶች',
  ],
}
const faqs = [
  [
    'How can I contact Zuma?',
    'You can reach us through WhatsApp or phone, or send a general inquiry through the form on this page.',
  ],
  [
    'Where is the physical shop located?',
    'Zuma Printing House is in Addis Ababa, Ethiopia. The exact address is pending confirmation.',
  ],
  [
    'What printing services are available?',
    'We offer apparel printing, business stationery, banners, stickers, labels, and graphic design.',
  ],
  [
    'How can I ask about a specific service?',
    'Choose a topic in the WhatsApp card or send your requirements through the inquiry form.',
  ],
]
const Icon = ({ children, className = '' }: { children: string; className?: string }) => (
  <span className={`material-symbols-outlined ${className}`} aria-hidden="true">
    {children}
  </span>
)
const Field = ({
  label,
  children,
  error,
}: {
  label: string
  children: ReactNode
  error?: string
}) => (
  <label className="flex flex-col gap-1 text-[13px] font-semibold leading-[18px] text-on-surface">
    {label} *{children}
    {error && <span className="text-xs font-normal text-error">{error}</span>}
  </label>
)

export function ContactPage() {
  const [lang, setLang] = useLanguage()
  const [topic, setTopic] = useState(topics.en[0])
  const [openFaq, setOpenFaq] = useState(0)
  const [submitted, setSubmitted] = useState<'ready' | 'error' | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const t = copyByLang[lang]
  const common = copy[lang]
  const container = 'mx-auto w-full max-w-300 px-5 2xl:max-w-360 2xl:px-12'
  const changeLanguage = (l: Language) => {
    document.documentElement.lang = l
    setLang(l)
    setTopic(topics[l][0])
  }
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const x: Record<string, string> = {}
    if (!String(d.get('name') || '').trim()) x.name = 'Name is required.'
    if (String(d.get('contact') || '').trim().length < 5)
      x.contact = 'Enter a valid phone or email.'
    if (!String(d.get('message') || '').trim()) x.message = 'Message is required.'
    setErrors(x)
    setSubmitted(Object.keys(x).length ? 'error' : 'ready')
  }
  const wa = `https://wa.me/251900000000?text=${encodeURIComponent(`Hello Zuma, I would like to ask about ${topic}`)}`
  return (
    <div
      className={`${lang === 'am' ? 'amharic ' : ''}min-w-80 overflow-x-clip bg-surface text-on-surface`}
    >
      <SiteHeader
        lang={lang}
        setLang={changeLanguage}
        t={{ ...common, headerCta: 'WhatsApp' }}
        page="contact"
        variant="stitch"
      />
      <main>
        <section className="border-b border-outline-variant bg-surface py-6 md:py-12">
          <div className={`${container} flex flex-col gap-4`}>
            <span className="inline-flex self-start items-center gap-2 rounded-full bg-primary-container px-3 py-1.5 text-xs font-medium tracking-[.2px] text-on-primary-container">
              <Icon className="text-base text-primary">support_agent</Icon>
              {t.eyebrow}
            </span>
            <h1 className="text-balance text-[32px] font-bold leading-[38px] tracking-[-.5px] md:text-[44px] md:leading-[50px]">
              {t.title}
            </h1>
            <p className="max-w-[65ch] text-pretty text-base leading-6 text-on-surface-variant">
              {t.intro}
            </p>
          </div>
        </section>
        <section
          id="whatsapp-section"
          className="border-b border-outline-variant bg-surface-low py-9 md:py-12 lg:py-16"
        >
          <div className={`${container} grid items-stretch gap-5 md:grid-cols-12`}>
            <div className="flex h-full flex-col justify-between gap-4 rounded-2xl border border-cta-border bg-primary p-5 text-on-primary lg:p-6 md:col-span-5">
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  <span className="grid size-11 place-items-center rounded-full bg-on-primary text-primary">
                    <Icon className="text-[22px]">chat</Icon>
                  </span>
                  <div>
                    <h2 className="text-[22px] font-semibold">{t.whatsapp}</h2>
                    <span className="font-mono text-[13px] text-primary-95">
                      +251 9X XXX XXXX (Placeholder)
                    </span>
                  </div>
                </div>
                <p className="text-sm leading-[21px] text-primary-95">{t.whatsappDescription}</p>
                <label className="flex flex-col gap-1 text-xs font-medium text-primary-95">
                  {t.topicLabel}
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full rounded-xl border border-primary-95 bg-on-primary px-3 py-2 text-sm font-normal text-on-surface"
                  >
                    {topics[lang].map((i) => (
                      <option key={i}>{i}</option>
                    ))}
                  </select>
                </label>
              </div>
              <div className="flex flex-col gap-2">
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-on-primary px-5 py-3 text-[15px] font-semibold text-primary no-underline hover:bg-on-primary-hover"
                >
                  <Icon className="text-xl">send</Icon>
                  {t.startWhatsApp}
                </a>
                <p className="text-xs leading-4 font-medium text-primary-95">{t.placeholderNote}</p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 md:col-span-7">
              {[
                [t.phone, t.tapToCall, 'call', 'tel:+251900000000', 'Tap to call'],
                [
                  t.email,
                  t.tapToEmail,
                  'mail',
                  'mailto:info@zumaprinting-placeholder.et',
                  'Tap to send email',
                ],
                [t.shop, t.viewMap, 'location_on', '#location-section', 'View map & directions'],
                [t.hours, t.seeHours, 'schedule', '#hours-section', 'See hours placeholder'],
              ].map(([title, detail, icon, href, action]) => (
                <a
                  key={title}
                  href={href}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-outline-variant bg-surface-elevated p-5 text-on-surface no-underline hover:border-outline-strong"
                >
                  <div className="flex flex-col gap-2">
                    <span className="grid size-10 place-items-center rounded-full bg-primary-container text-primary">
                      <Icon className="text-xl">{icon}</Icon>
                    </span>
                    <span className="text-xs font-medium text-on-surface-variant">{title}</span>
                    <span
                      className={`${title === t.phone ? 'font-mono text-[13px]' : ''} ${title === t.email ? 'break-all' : ''} text-sm leading-[21px]`}
                    >
                      {detail}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-primary">
                    {action}
                    <Icon className="text-[15px]">
                      {title === t.shop || title === t.hours ? 'arrow_downward' : 'arrow_outward'}
                    </Icon>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
        <section
          id="contact-form-section"
          className="border-b border-outline-variant bg-surface py-9 md:py-12 lg:py-16"
        >
          <div className={`${container} grid gap-6 md:grid-cols-12`}>
            <div className="flex flex-col gap-2 md:col-span-5">
              <h2 className="text-balance text-[26px] font-bold leading-8 md:text-[32px] md:leading-[38px]">
                {t.formTitle}
              </h2>
              <p className="text-sm leading-[21px] text-on-surface-variant">{t.formDescription}</p>
              <p className="flex gap-2 rounded-xl border border-outline-variant bg-surface-low p-4 text-sm leading-[21px] text-on-surface-variant">
                <Icon className="text-lg text-primary">info</Icon>
                {t.formNotice}
              </p>
            </div>
            <form
              className="flex flex-col gap-4 rounded-2xl border border-outline-variant bg-surface-low p-5 lg:p-6 md:col-span-7"
              onSubmit={submit}
              noValidate
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label={t.fullName} error={errors.name}>
                  <input
                    name="name"
                    className="mt-1 min-h-11 rounded-xl border border-outline-variant bg-control px-3 py-2 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    placeholder={t.namePlaceholder}
                  />
                </Field>
                <Field label={t.contactField} error={errors.contact}>
                  <input
                    name="contact"
                    className="mt-1 min-h-11 rounded-xl border border-outline-variant bg-control px-3 py-2 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    placeholder={t.contactPlaceholder}
                  />
                </Field>
              </div>
              <Field label={t.inquiryType}>
                <select className="mt-1 min-h-11 rounded-xl border border-outline-variant bg-control px-3 py-2 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary">
                  <option>{t.generalInquiry}</option>
                  <option>{t.printingServices}</option>
                  <option>{t.graphicDesign}</option>
                  <option>{t.productInformation}</option>
                  <option>{t.other}</option>
                </select>
              </Field>
              <Field label={t.message} error={errors.message}>
                <textarea
                  name="message"
                  rows={4}
                  className="mt-1 rounded-xl border border-outline-variant bg-control px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  placeholder={t.messagePlaceholder}
                />
              </Field>
              <button
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-[15px] font-semibold text-on-primary hover:bg-primary-hover sm:w-fit"
                type="submit"
              >
                <Icon className="text-lg">send</Icon>
                {t.send}
              </button>
              {submitted === 'ready' && (
                <p
                  className="flex gap-2 rounded-xl border border-primary bg-primary-container p-4 text-sm text-on-primary-container"
                  role="status"
                >
                  <Icon>check_circle</Icon>
                  {t.ready}: {t.readyDescription}
                </p>
              )}
              {submitted === 'error' && (
                <p
                  className="flex gap-2 rounded-xl border border-error bg-surface-elevated p-4 text-sm text-error"
                  role="alert"
                >
                  <Icon>error</Icon>
                  {t.error}
                </p>
              )}
            </form>
          </div>
        </section>
        <section
          id="location-section"
          className="border-b border-outline-variant bg-surface-low py-9 md:py-12 lg:py-16"
        >
          <div className={`${container} grid gap-5 md:grid-cols-12`}>
            <div className="flex flex-col gap-4 rounded-2xl border border-outline-variant bg-surface-elevated p-5 lg:p-6 md:col-span-7">
              <div>
                <h2 className="text-[26px] font-bold leading-8 md:text-[22px] md:leading-7">
                  {t.locationTitle}
                </h2>
                <p className="mt-1 text-sm leading-[21px] text-on-surface-variant">{t.address}</p>
              </div>
              <div className="flex aspect-video flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-placeholder-border bg-surface-low p-5 text-center">
                <span className="grid size-12 place-items-center rounded-full bg-primary-container text-primary">
                  <Icon className="text-2xl">map</Icon>
                </span>
                <strong className="text-[13px]">{t.mapTitle}</strong>
                <p className="text-sm text-on-surface-variant">{t.mapDescription}</p>
              </div>
              <a
                href="https://maps.google.com/?q=Addis+Ababa+Ethiopia"
                target="_blank"
                rel="noopener noreferrer"
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-[13px] font-semibold text-on-primary no-underline md:w-fit"
              >
                <Icon>directions</Icon>
                {t.directions}
              </a>
            </div>
            <div
              id="hours-section"
              className="flex flex-col gap-4 rounded-2xl border border-outline-variant bg-surface-elevated p-5 lg:p-6 md:col-span-5"
            >
              <div>
                <h2 className="text-[26px] font-bold leading-8 md:text-[22px] md:leading-7">
                  {t.hoursTitle}
                </h2>
                <p className="mt-1 text-sm text-on-surface-variant">{t.schedulePending}</p>
              </div>
              <dl className="border-y border-outline-variant">
                <div className="flex justify-between border-b border-outline-variant py-3 text-[13px] font-semibold">
                  <dt>{t.mondayFriday}</dt>
                  <dd className="font-mono font-normal">
                    {t.opening} – {t.closing}
                  </dd>
                </div>
                <div className="flex justify-between border-b border-outline-variant py-3 text-[13px] font-semibold">
                  <dt>{t.saturday}</dt>
                  <dd className="font-mono font-normal">
                    {t.opening} – {t.closing}
                  </dd>
                </div>
                <div className="flex justify-between py-3 text-[13px] font-semibold">
                  <dt>{t.sundayHolidays}</dt>
                  <dd className="text-right text-sm font-normal text-on-surface-variant">
                    {t.schedulePlaceholder}
                  </dd>
                </div>
              </dl>
              <p className="text-xs text-on-surface-variant">{t.confirmHours}</p>
            </div>
          </div>
        </section>
        <section className="border-b border-outline-variant bg-surface py-9 md:py-12 lg:py-16">
          <div className={container}>
            <h2 className="text-[26px] font-bold leading-8 md:text-[32px] md:leading-[38px]">
              {t.faqTitle}
            </h2>
            <p className="text-sm text-on-surface-variant">{t.faqDescription}</p>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {faqs.map(([q, a], i) => (
                <div
                  key={q}
                  className="rounded-2xl border border-outline-variant bg-surface-low p-4"
                >
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 text-left text-lg font-semibold"
                    aria-expanded={openFaq === i}
                    onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                  >
                    <span>{lang === 'am' ? q : a && i === 0 ? 'How can I contact Zuma?' : q}</span>
                    <Icon className="text-primary">
                      {openFaq === i ? 'expand_less' : 'expand_more'}
                    </Icon>
                  </button>
                  {openFaq === i && (
                    <p className="pt-2 text-sm leading-[21px] text-on-surface-variant">{a}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="bg-surface py-9 md:py-12 lg:py-16">
          <div className={container}>
            <div className="flex flex-col gap-5 rounded-2xl border border-cta-border bg-primary p-6 text-on-primary md:flex-row md:items-center md:justify-between md:p-9 lg:p-12">
              <div className="max-w-[576px]">
                <h2 className="text-[26px] font-bold leading-8 md:text-[22px] md:leading-7 lg:text-[32px] lg:leading-[38px]">
                  {t.exploreTitle}
                </h2>
                <p className="text-sm leading-[21px] text-primary-95 lg:max-w-[512px] lg:text-base">
                  {t.exploreDescription}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <a
                  href="/catalog"
                  className="inline-flex min-h-11 items-center rounded-full bg-on-primary px-5 py-3 text-[13px] font-semibold text-primary no-underline"
                >
                  {t.services}
                </a>
                <a
                  href="/portfolio"
                  className="inline-flex min-h-11 items-center rounded-full border border-on-primary px-5 py-3 text-[13px] font-semibold text-on-primary no-underline"
                >
                  {t.portfolio}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter t={common} variant="stitch" activePage="contact" />
    </div>
  )
}






