import { useState } from 'react'
import { SiteFooter } from '../../components/layout/SiteFooter'
import { SiteHeader } from '../../components/layout/SiteHeader'
import { catalog, copy, detailCopy } from './catalog.data'
import type { CatalogItem, Language } from './types'

const categoryNames = {
  en: { apparel: 'Apparel Printing', business: 'Business Printing', marketing: 'Marketing Printing', events: 'Events & Occasions' },
  am: { apparel: 'የልብስ ህትመት', business: 'የንግድ ህትመት', marketing: 'የማስታወቂያ ህትመት', events: 'ዝግጅቶች' },
} as const

function RelatedCard({ item, lang }: { item: CatalogItem; lang: Language }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-[#dfe4df] bg-white">
      <div className="flex aspect-[4/3] items-center justify-center overflow-hidden bg-[#ebf5eb]">
        {item.id === 'tshirts' ? <img className="h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida/ALJJyrCUNWPA1RHXQBXQCjBxiDJwQQlAdbSv0iPCl60e332wJ_FF-S4VUTBN61JgYYW2z7t6r2aEEPRgn5YWglZTs3303rs9KnfFCB7aJPVgJGngO7DjuyaY7Ff6CW1DbfU07kIjaOWxJNGV-3-sOZTqIfl9mSYETqVCdXe1ZwHfZFItKlU1WFOP_7dRTLJv29YPoi2nkPgPjX9uPB_0SOCvN5TzD5pRE8TTBqoIl6HPj77vMSsV-DTAx0Jf" alt={item.title[lang]} width="420" height="280" loading="lazy" /> : <span className="text-5xl font-semibold text-[#056408]">{item.icon}</span>}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <h3 className="text-lg font-semibold leading-6">{item.title[lang]}</h3>
          <p className="mt-1.5 text-sm leading-5 text-[#4a524a]">{item.description[lang]}</p>
        </div>
        <a className="mt-auto min-h-10 text-[13px] font-semibold text-[#056408] no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#056408]" href={`/catalog/item?id=${item.id}`}>
          {lang === 'en' ? 'View Details' : 'ዝርዝር ይመልከቱ'} <span aria-hidden="true">→</span>
        </a>
      </div>
    </article>
  )
}

export function CatalogItemDetailPage() {
  const [lang, setLang] = useState<Language>('en')
  const requestedId = new URLSearchParams(window.location.search).get('id') ?? 'tshirts'
  const item = catalog.find((entry) => entry.id === requestedId) ?? catalog[0]
  const detailItem = item.id === 'tshirts'
    ? { ...item, title: { en: 'Custom T-Shirt Printing', am: 'ልዩ የቲሸርት ህትመት' }, description: { en: 'Personalized T-shirt printing for individuals, businesses, events, and organizations.', am: 'ለግለሰቦች፣ ለድርጅቶች እና ለተለያዩ ዝግጅቶች የሚዘጋጅ የቲሸርት ህትመት።' } }
    : item
  const t = copy[lang]
  const d = detailCopy[lang]
  const category = categoryNames[lang][detailItem.category]
  const related = catalog.filter((entry) => entry.id !== detailItem.id && entry.category === detailItem.category).slice(0, 3)
  const relatedItems = related.length > 0 ? related : catalog.filter((entry) => entry.id !== detailItem.id).slice(0, 3)

  return (
    <div className={`${lang === 'am' ? 'amharic ' : ''}min-w-80 overflow-x-hidden bg-white text-[#141814]`}>
      <SiteHeader lang={lang} setLang={setLang} t={t} page="catalog" />
      <main>
        <section className="border-b border-[#dfe4df] bg-white py-6 md:py-12">
          <div className="mx-auto grid w-[calc(100%-40px)] max-w-300 2xl:max-w-[1400px] gap-6 md:w-[calc(100%-48px)] md:grid-cols-2 md:gap-6">
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <a className="inline-flex min-h-9 items-center rounded-full bg-[#ebf5eb] px-3 py-1.5 text-xs font-semibold text-[#003a02]" href={`/category?category=${detailItem.category}`}>◈ <span className="ml-2">{category}</span></a>
                <a className="text-xs font-semibold text-[#4a524a] no-underline hover:text-[#056408]" href="/catalog">← {d.allServices}</a>
              </div>
              <h1 className="text-[clamp(32px,8vw,44px)] font-bold leading-[1.14] tracking-[-.04em]">{detailItem.title[lang]}</h1>
              <div className="flex flex-col gap-2">
                <p className="max-w-prose text-base leading-6 text-[#4a524a]">{detailItem.description[lang]}</p>
                <p className="max-w-prose text-sm leading-5 text-[#4a524a]">{d.extraDescription}</p>
              </div>
              <div className="flex flex-col gap-4 rounded-xl border border-[#dfe4df] bg-[#f7f8f7] p-5">
                <div><h2 className="text-lg font-semibold">{d.inquireHeading}</h2><p className="mt-1 text-sm leading-5 text-[#4a524a]">{d.askContext(detailItem.title[lang])}</p></div>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <a className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#056408] px-5 py-3 text-sm font-semibold text-white no-underline hover:bg-[#003a02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#056408]" href="#footer-contact">◌ <span className="ml-2">{d.askOnWhatsApp}</span></a>
                  <a className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#dfe4df] bg-white px-5 py-3 text-sm font-semibold text-[#056408] no-underline hover:bg-[#ebf5eb]" href="#footer-contact">{t.contact}</a>
                </div>
              </div>
            </div>
            <div className="overflow-hidden rounded-xl border border-[#dfe4df] bg-[#f7f8f7]">
              {item.id === 'tshirts' ? <img className="aspect-[4/3] h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida/ALJJyrCUNWPA1RHXQBXQCjBxiDJwQQlAdbSv0iPCl60e332wJ_FF-S4VUTBN61JgYYW2z7t6r2aEEPRgn5YWglZTs3303rs9KnfFCB7aJPVgJGngO7DjuyaY7Ff6CW1DbfU07kIjaOWxJNGV-3-sOZTqIfl9mSYETqVCdXe1ZwHfZFItKlU1WFOP_7dRTLJv29YPoi2nkPgPjX9uPB_0SOCvN5TzD5pRE8TTBqoIl6HPj77vMSsV-DTAx0Jf" alt={item.title[lang]} width="720" height="540" fetchPriority="high" /> : <div className="grid aspect-[4/3] place-items-center text-6xl text-[#056408]">{item.icon}</div>}
            </div>
          </div>
        </section>

        <section className="bg-[#f7f8f7] py-9 md:py-16">
          <div className="mx-auto flex w-[calc(100%-40px)] max-w-300 2xl:max-w-[1400px] flex-col gap-6 md:w-[calc(100%-48px)]">
            <div><h2 className="text-[clamp(26px,6vw,32px)] font-bold leading-tight tracking-[-.03em]">{d.relatedHeading}</h2><p className="mt-1 text-sm text-[#4a524a]">{d.relatedDescription}</p></div>
            <div className="grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">{relatedItems.map((relatedItem) => <RelatedCard item={relatedItem} lang={lang} key={relatedItem.id} />)}</div>
          </div>
        </section>

        <section className="border-t border-[#dfe4df] bg-white py-9 md:py-16" id="contact">
          <div className="mx-auto w-[calc(100%-40px)] max-w-300 2xl:max-w-[1400px] md:w-[calc(100%-48px)]"><div className="flex flex-col gap-6 rounded-xl bg-[#056408] p-6 text-white md:flex-row md:items-center md:justify-between md:p-8"><div className="max-w-prose"><h2 className="text-[clamp(26px,6vw,32px)] font-bold leading-tight tracking-[-.03em]">{d.ctaHeading}</h2><p className="mt-2 text-base leading-6 text-[#caffba]">{d.ctaDescription}</p></div><div className="flex shrink-0 flex-col gap-2 sm:flex-row"><a className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#056408] no-underline hover:bg-[#ebf5eb]" href="#footer-contact">{d.ctaContact}</a><a className="inline-flex min-h-12 items-center justify-center rounded-full border border-white px-5 py-3 text-sm font-semibold text-white no-underline hover:bg-[#003a02]" href="#footer-contact">◌ <span className="ml-2">{d.ctaWhatsApp}</span></a></div></div></div>
        </section>
      </main>
      <div id="footer-contact"><SiteFooter t={t} /></div>
    </div>
  )
}
