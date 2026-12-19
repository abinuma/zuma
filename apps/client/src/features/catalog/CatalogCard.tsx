import type { CatalogItem, Copy, Language } from './types'

export function CatalogCard({ item, lang, t }: { item: CatalogItem; lang: Language; t: Copy }) {
  return (
    <article className="flex min-h-88 flex-col overflow-hidden rounded-xl border border-outline-variant bg-white transition-shadow hover:shadow-md">
      <div
        className="flex aspect-4/3 items-center justify-center bg-primary-container p-6"
        aria-label={`${item.title[lang]} visual placeholder`}
      >
        <div
          className="flex size-24 items-center justify-center rounded-2xl border border-[#b7d8b7] bg-white text-5xl font-semibold text-primary shadow-sm"
          aria-hidden="true"
        >
          {item.icon}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-5">
        <div>
          <h3 className="text-lg font-semibold leading-[1.35]">{item.title[lang]}</h3>
          <p className="mt-1.5 text-sm leading-normal text-on-surface-variant">{item.description[lang]}</p>
        </div>
        <a
          className="mt-auto inline-flex min-h-10 items-center text-[13px] font-semibold text-primary no-underline hover:text-on-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          href={`/catalog/item?id=${item.id}`}
        >
          {t.learnMore}{' '}
          <span className="ml-1 text-lg" aria-hidden="true">
            →
          </span>
        </a>
      </div>
    </article>
  )
}
