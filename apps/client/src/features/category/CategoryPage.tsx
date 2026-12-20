import { useState } from 'react'
import { SiteFooter } from '../../components/layout/SiteFooter'
import { SiteHeader } from '../../components/layout/SiteHeader'
import { useLanguage } from '../../lib/useLanguage'
import { categories, categoryCopy, categoryOrder, type CategoryKey } from './category.data'
import { copy as catalogCopy } from '../catalog/catalog.data'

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
  const [lang, setLang] = useLanguage()
  const [category, setCategory] = useState<CategoryKey>(
    requested && requested in categories ? requested : 'apparel',
  )
  const selected = categories[category]
  const t = categoryCopy[lang]
  const shell = { ...catalogCopy[lang], headerCta: lang === 'en' ? 'Contact Us' : 'ያግኙን' }
  const language = lang === 'am' ? 'amharic ' : ''

  return (
    <div className={`${language}min-w-80 overflow-x-clip bg-surface text-on-surface`}>
      <SiteHeader lang={lang} setLang={setLang} t={shell} page="catalog" variant="stitch" />
      <main>
        <nav
          aria-label="Category navigation"
          className="border-b border-outline-variant bg-surface-low py-3"
        >
          <div className="mx-auto flex w-full max-w-300 flex-col gap-2 px-5 2xl:max-w-360 2xl:px-12">
            <div className="flex items-center justify-end gap-2">
              <a
                className="inline-flex shrink-0 items-center gap-1 text-xs font-medium leading-4 tracking-[0.2px] text-accent no-underline hover:text-link-hover"
                href="/catalog"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  arrow_back
                </span>
                {t.back}
              </a>
            </div>
            <div
              className="no-scrollbar flex gap-1 overflow-x-auto pb-1 md:flex-wrap md:overflow-visible"
              role="tablist"
              aria-label="Switch service category"
            >
              {categoryOrder.map((key) => (
                <button
                  className={`min-h-9 shrink-0 rounded-full px-3 py-1.5 text-xs font-medium leading-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${lang === 'am' ? 'font-ethiopic' : ''} ${category === key ? 'bg-primary text-on-primary' : 'border border-outline-variant bg-surface text-on-surface-variant hover:text-secondary-hover-text'}`}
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
        <section className="border-b border-outline-variant bg-surface py-6 md:py-12">
          <div className="mx-auto grid w-full max-w-300 items-center gap-5 px-5 md:grid-cols-2 lg:gap-6 2xl:max-w-360 2xl:px-12">
            <div className="flex flex-col gap-4">
              <h1 className="text-balance text-[32px] font-bold leading-9.5 tracking-[-0.5px] md:text-[44px] md:leading-12.5 md:tracking-[-0.75px]">
                {selected.name[lang]}
              </h1>
              <p className="max-w-prose text-pretty text-base leading-6 text-on-surface-variant">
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
        <section className="bg-surface-low py-9 md:py-12 lg:py-16">
          <div className="mx-auto flex w-full max-w-300 flex-col gap-5 px-5 2xl:max-w-360 2xl:px-12">
            <div>
              <h2 className="text-balance text-[26px] font-bold leading-8 tracking-[-0.25px] md:text-[32px] md:leading-9.5 md:tracking-[-0.4px]">
                {t.products}
              </h2>
              <p className="mt-1 text-sm leading-5.25 text-on-surface-variant">
                {lang === 'en'
                  ? `${selected.products.length} services available in ${selected.name.en}`
                  : `በዚህ ዘርፍ ${selected.products.length} አገልግሎቶች አሉ`}
              </p>
            </div>
            <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 md:grid-cols-3 lg:gap-5">
              {selected.products.map((item) => (
                <article
                  className="flex h-full flex-row overflow-hidden rounded-xl border border-outline-variant bg-surface sm:flex-col"
                  key={item.name.en}
                >
                  <img
                    className="h-full min-h-28 w-27 shrink-0 object-cover sm:h-44 sm:w-full lg:h-48"
                    src={item.image}
                    alt={item.name[lang]}
                    loading="lazy"
                    width="420"
                    height="280"
                  />
                  <div className="flex flex-1 flex-col justify-between gap-2 p-4">
                    <div>
                      <h3 className="text-lg font-semibold leading-6">{item.name[lang]}</h3>
                      <p className="mt-1 text-sm leading-5.25 text-on-surface-variant">
                        {item.description[lang]}
                      </p>
                    </div>
                    <a
                      className="inline-flex items-center gap-1 text-[13px] font-semibold leading-4.5 tracking-[0.1px] text-accent no-underline hover:text-link-hover"
                      href={
                        detailIds[item.name.en]
                          ? `/catalog/item?id=${detailIds[item.name.en]}`
                          : '#contact'
                      }
                    >
                      {t.view}{' '}
                      <span className="material-symbols-outlined text-base" aria-hidden="true">
                        arrow_forward
                      </span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section
          className="border-t border-outline-variant bg-surface py-9 md:py-12 lg:py-16"
          id="contact"
        >
          <div className="mx-auto w-full max-w-300 px-5 2xl:max-w-360 2xl:px-12">
            <div className="flex flex-col gap-5 rounded-2xl border border-cta-border bg-primary p-6 text-on-primary md:flex-row md:items-center md:justify-between md:p-9 lg:p-12">
              <div className="max-w-prose md:max-w-md lg:max-w-lg">
                <h2 className="text-balance text-[26px] font-bold leading-8 tracking-[-0.25px] md:text-[22px] md:font-semibold md:leading-7 md:tracking-[-0.2px] lg:text-[32px] lg:font-bold lg:leading-9.5 lg:tracking-[-0.4px]">
                  {t.cta}
                </h2>
                <p className="mt-2 text-base leading-6 text-accent-95 md:text-sm md:leading-5.25 lg:text-base lg:leading-6">
                  {t.ctaDescription}
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
                <a
                  className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-full border border-outline-strong bg-surface-elevated px-5 py-3 text-[15px] font-semibold leading-5 text-secondary-hover-text no-underline hover:bg-primary-container hover:border-outline-strong"
                  href="#footer-contact"
                >
                  {t.contact}
                </a>
                <a
                  className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-on-primary px-5 py-3 text-[15px] font-semibold leading-5 text-on-primary no-underline hover:bg-primary-hover"
                  href="https://wa.me/251964639021"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">
                    chat
                  </span>
                  <span>{t.whatsapp}</span>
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
