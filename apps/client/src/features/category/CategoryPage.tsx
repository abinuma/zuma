import { useState } from 'react'
import { SiteFooter } from '../../components/layout/SiteFooter'
import { SiteHeader } from '../../components/layout/SiteHeader'
import { categories, categoryCopy, categoryOrder, type CategoryKey } from './category.data'
import { copy as catalogCopy } from '../catalog/catalog.data'
import type { Language } from '../catalog/types'

const detailIds: Record<string, string> = {
  'Custom T-Shirt Printing': 'tshirts',
  'Business Cards': 'cards',
  'Advertising Banners': 'banners',
  'Display Posters': 'posters',
  'Mesh Printing': 'mesh',
  'Custom Stickers': 'stickers',
  'Product Labels': 'stickers',
  Certificates: 'certificates',
  'Invitation Cards': 'invitations',
  'Invitation Papers': 'invitations',
  'Promotional Flyers': 'flyers',
  'Brochures & Stationery': 'brochures',
}

export function CategoryPage() {
  const params = new URLSearchParams(window.location.search)
  const requested = params.get('category') as CategoryKey | null
  const [lang, setLang] = useState<Language>('en')
  const [category, setCategory] = useState<CategoryKey>(
    requested && requested in categories ? requested : 'apparel',
  )
  const selected = categories[category]
  const t = categoryCopy[lang]
  const shell = catalogCopy[lang]
  const language = lang === 'am' ? 'amharic ' : ''

  return (
    <div className={`${language}min-w-80 overflow-x-hidden bg-white text-on-surface`}>
      <SiteHeader lang={lang} setLang={setLang} t={shell} page="catalog" variant="stitch" />
      <main>
        <nav
          aria-label="Category navigation"
          className="border-b border-outline-variant bg-surface-low py-3"
        >
          <div className="mx-auto flex w-[calc(100%-40px)] max-w-300 2xl:max-w-350 flex-col gap-2 md:w-[calc(100%-48px)]">
            <div className="flex items-center justify-between gap-2">
              <ol className="flex flex-wrap items-center gap-1 text-xs font-medium text-on-surface-variant">
                <li><a className="hover:text-primary" href="/">{shell.home}</a></li><li aria-hidden="true">/</li>
                <li><a className="hover:text-primary" href="/catalog">{shell.services}</a></li><li aria-hidden="true">/</li>
                <li className={lang === 'am' ? 'font-ethiopic text-primary' : 'text-primary'}>{selected.name[lang]}</li>
              </ol>
              <a className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-primary no-underline hover:text-primary-hover" href="/catalog"><span className="material-symbols-outlined text-base" aria-hidden="true">arrow_back</span>{t.back}</a>
            </div>
            <div
              className="no-scrollbar flex gap-1 overflow-x-auto pb-1"
              role="tablist"
              aria-label="Switch service category"
            >
              {categoryOrder.map((key) => (
                <button
                  className={`min-h-9 shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${lang === 'am' ? 'font-ethiopic' : ''} ${category === key ? 'bg-primary text-white' : 'border border-outline-variant bg-white text-on-surface-variant hover:text-primary'}`}
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={category === key}
                  onClick={() => setCategory(key)}
                >
                  {categories[key].name[lang]}
                </button>
              ))}
            </div>
          </div>
        </nav>
        <section className="border-b border-outline-variant bg-white py-6 md:py-12">
          <div className="mx-auto grid w-[calc(100%-40px)] max-w-300 2xl:max-w-350 items-center gap-5 md:w-[calc(100%-48px)] md:grid-cols-2 md:gap-6">
            <div className="flex flex-col gap-4">
              <span className="inline-flex self-start items-center rounded-full bg-primary-container px-3 py-1.5 text-xs font-semibold text-on-primary-container">
                <span className="material-symbols-outlined text-base text-primary" aria-hidden="true">category</span><span className="ml-2">{t.badge}</span>
              </span>
              <h1 className="text-[clamp(32px,8vw,44px)] font-bold leading-[1.14] tracking-[-.04em]">
                {selected.name[lang]}
              </h1>
              <p className="max-w-prose text-base leading-6 text-on-surface-variant">
                {selected.description[lang]}
              </p>
            </div>
            <img
              className="aspect-16/10 w-full rounded-2xl border border-outline-variant object-cover"
              src={selected.image}
              alt={selected.name[lang]}
              width="720"
              height="450"
              fetchPriority="high"
            />
          </div>
        </section>
        <section className="bg-surface-low py-9 md:py-16">
          <div className="mx-auto flex w-[calc(100%-40px)] max-w-300 2xl:max-w-350 flex-col gap-5 md:w-[calc(100%-48px)] md:gap-6">
            <div>
              <h2 className="text-[clamp(26px,6vw,32px)] font-bold leading-tight tracking-[-.03em]">
                {t.products}
              </h2>
              <p className="mt-1 text-sm text-on-surface-variant">
                {lang === 'en'
                  ? `${selected.products.length} services available in ${selected.name.en}`
                  : `በዚህ ዘርፍ ${selected.products.length} አገልግሎቶች አሉ`}
              </p>
            </div>
            <div className="grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
              {selected.products.map((item) => (
                <article
                  className="grid h-full grid-cols-[108px_1fr] overflow-hidden rounded-xl border border-outline-variant bg-white sm:grid-cols-1"
                  key={item.name.en}
                >
                  <img
                    className="h-full min-h-28 w-full object-cover sm:h-44"
                    src={item.image}
                    alt={item.name[lang]}
                    loading="lazy"
                    width="420"
                    height="280"
                  />
                  <div className="flex flex-col justify-between gap-2 p-4">
                    <div>
                      <h3 className="text-lg font-semibold leading-6">{item.name[lang]}</h3>
                      <p className="mt-1 text-sm leading-[21px] text-on-surface-variant">
                        {item.description[lang]}
                      </p>
                    </div>
                    <a
                      className="inline-flex min-h-9 items-center gap-1 text-[13px] font-semibold text-primary no-underline hover:text-primary-hover"
                      href={detailIds[item.name.en] ? `/catalog/item?id=${detailIds[item.name.en]}` : '#contact'}
                    >
                      {t.view} <span className="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="border-t border-outline-variant bg-white py-9 md:py-16" id="contact">
          <div className="mx-auto w-[calc(100%-40px)] max-w-300 2xl:max-w-350 md:w-[calc(100%-48px)]">
            <div className="flex flex-col gap-6 rounded-2xl bg-primary p-6 text-white md:flex-row md:items-center md:justify-between md:p-12">
              <div className="max-w-prose">
                <h2 className="text-[clamp(26px,6vw,32px)] font-bold leading-tight tracking-[-.03em]">
                  {t.cta}
                </h2>
                <p className="mt-2 text-base leading-6 text-primary-95">{t.ctaDescription}</p>
              </div>
              <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
                <a
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-5 py-3 text-[15px] font-semibold text-primary no-underline hover:bg-primary-container"
                  href="#footer-contact"
                >
                  {t.contact}
                </a>
                <a
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-white px-5 py-3 text-sm font-semibold text-white no-underline hover:bg-primary-active"
                  href="#footer-contact"
                >
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">chat</span><span>{t.whatsapp}</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <div id="footer-contact">
        <SiteFooter t={shell} variant="stitch" activePage="catalog" />
      </div>
    </div>
  )
}
