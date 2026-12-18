import { useState } from 'react'
import { SiteFooter } from '../../components/layout/SiteFooter'
import { SiteHeader } from '../../components/layout/SiteHeader'
import { catalog, copy } from './catalog.data'
import { CatalogCard } from './CatalogCard'
import type { Category, Language } from './types'

export function CatalogPage() {
  const [lang, setLang] = useState<Language>('en')
  const [category, setCategory] = useState<Category>('all')
  const t = copy[lang]
  const categories: { id: Category; label: string }[] = [
    { id: 'all', label: t.all },
    { id: 'apparel', label: t.apparel },
    { id: 'business', label: t.business },
    { id: 'marketing', label: t.marketing },
    { id: 'events', label: t.events },
  ]
  const visible =
    category === 'all' ? catalog : catalog.filter((item) => item.category === category)

  return (
    <div
      className={`${lang === 'am' ? 'amharic ' : ''}min-w-80 overflow-x-hidden bg-white text-[#141814]`}
    >
      <SiteHeader lang={lang} setLang={setLang} t={t} />
      <main>
        <section className="border-b border-[#dfe4df] py-10 sm:py-14 lg:py-16" id="home">
          <div className="mx-auto flex w-[calc(100%-40px)] max-w-300 2xl:max-w-[1400px] flex-col gap-4 md:w-[calc(100%-48px)]">
            <p className="text-sm font-semibold text-[#056408]">{t.pageLabel}</p>
            <h1 className="max-w-175 text-[clamp(32px,8vw,48px)] font-bold leading-[1.12] tracking-[-.04em]">
              {t.title}
            </h1>
            <p className="max-w-155 text-base leading-relaxed text-[#4a524a]">{t.intro}</p>
          </div>
        </section>
        <section className="bg-[#f7f8f7] py-12 lg:py-16" id="catalog">
          <div className="mx-auto flex w-[calc(100%-40px)] max-w-300 2xl:max-w-[1400px] flex-col gap-8 md:w-[calc(100%-48px)]">
            <div className="flex max-w-155 flex-col gap-2">
              <p className="text-sm font-semibold text-[#056408]">{t.catalogLabel}</p>
              <h2 className="text-[clamp(26px,6vw,32px)] leading-tight tracking-[-.03em]">
                {t.catalogTitle}
              </h2>
              <p className="text-sm leading-normal text-[#4a524a]">{t.catalogDescription}</p>
            </div>
            <div className="flex flex-col gap-3">
              <h3 className="text-[13px] font-bold">{t.browseLabel}</h3>
              <div
                className="flex gap-2 overflow-x-auto pb-1"
                role="tablist"
                aria-label={t.browseLabel}
              >
                {categories.map((item) => (
                  <button
                    className={`min-h-10 shrink-0 rounded-full border px-4 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#056408] ${category === item.id ? 'border-[#056408] bg-[#056408] text-white' : 'border-[#dfe4df] bg-white text-[#4a524a] hover:border-[#056408] hover:text-[#056408]'}`}
                    type="button"
                    role="tab"
                    aria-selected={category === item.id}
                    onClick={() => setCategory(item.id)}
                    key={item.id}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
              {visible.map((item) => (
                <CatalogCard item={item} lang={lang} t={t} key={item.id} />
              ))}
            </div>
          </div>
        </section>
        <section className="py-12 lg:py-16" id="about">
          <div className="mx-auto grid w-[calc(100%-40px)] max-w-300 2xl:max-w-[1400px] gap-6 md:w-[calc(100%-48px)] md:items-center">
            <div>
              <h2 className="text-[clamp(26px,6vw,32px)] leading-tight tracking-[-.03em]">
                {t.inquiryTitle}
              </h2>
              <p className="mt-2 max-w-155 text-base leading-normal text-[#4a524a]">
                {t.inquiryDescription}
              </p>
            </div>
            <a
              className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#056408] px-5 py-3 text-[15px] font-semibold text-white no-underline hover:bg-[#003a02]"
              href="#contact"
            >
              {t.contactUs}{' '}
              <span className="ml-2" aria-hidden="true">
                →
              </span>
            </a>
          </div>
        </section>
        <section className="bg-[#056408] py-12 text-white lg:py-16" id="contact">
          <div className="mx-auto flex w-[calc(100%-40px)] max-w-300 2xl:max-w-[1400px] flex-col gap-3 md:w-[calc(100%-48px)]">
            <h2 className="text-[clamp(26px,6vw,32px)] leading-tight tracking-[-.03em]">
              {t.contactUs}
            </h2>
            <p className="max-w-155 text-base leading-normal text-[#caffba]">{t.contactDetails}</p>
          </div>
        </section>
      </main>
      <SiteFooter t={t} />
    </div>
  )
}
