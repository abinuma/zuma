import type { CatalogCategory, ServiceProduct } from './services.data'
import type { Language } from './types'

export function CatalogCard({ item, category, lang, image, viewDetails }: { item: ServiceProduct; category: CatalogCategory; lang: Language; image: string; viewDetails: string }) {
  const href = `/catalog/item?id=${item.id}`
  return (
    <article className="grid h-full grid-cols-[104px_1fr] overflow-hidden rounded-xl border border-outline-variant bg-surface-elevated sm:grid-cols-1 md:grid-cols-1 md:rounded-[12px]">
      <img className="h-full min-h-28 w-full object-cover md:aspect-[16/10] md:h-auto md:min-h-0" src={image} alt={item.imageAlt[lang]} loading="lazy" width="420" height="280" decoding="async" />
      <div className="flex flex-col justify-between gap-2 p-4">
        <div className="flex flex-col gap-1">
          <span className={`text-xs font-medium text-accent ${lang === 'am' ? 'font-ethiopic' : ''}`}>{category[lang].name}</span>
          <h3 className={`text-lg font-semibold leading-6 ${lang === 'am' ? 'font-ethiopic' : ''}`}>{item[lang].name}</h3>
          <p className={`text-sm leading-[21px] text-on-surface-variant ${lang === 'am' ? 'font-ethiopic' : ''}`}>{item[lang].desc}</p>
        </div>
        <a className={`inline-flex min-h-10 items-center gap-1 text-[13px] font-semibold text-accent no-underline hover:text-link-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${lang === 'am' ? 'font-ethiopic' : ''}`} href={href}>
          {viewDetails}<span className="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span>
        </a>
      </div>
    </article>
  )
}




