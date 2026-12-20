import { useMemo, useRef, useState } from 'react'
import { SiteFooter } from '../../components/layout/SiteFooter'
import { SiteHeader } from '../../components/layout/SiteHeader'
import { useLanguage } from '../../lib/useLanguage'
import { CatalogCard } from './CatalogCard'
import { catalogCategories, catalogCopy, catalogProducts, categoryImage } from './services.data'
import type { Category } from './types'

export function CatalogPage() {
  const [lang, setLang] = useLanguage()
  const [category, setCategory] = useState<Category>('all')
  const [query, setQuery] = useState('')
  const searchRef = useRef<HTMLInputElement>(null)
  const t = catalogCopy[lang]
  const shell = { ...catalogCopy[lang], home: lang === 'en' ? 'Home' : 'መነሻ', services: lang === 'en' ? 'Services' : 'አገልግሎቶች', portfolio: lang === 'en' ? 'Portfolio' : 'ሥራዎቻችን', about: lang === 'en' ? 'About Us' : 'ስለ እኛ', contact: lang === 'en' ? 'Contact' : 'ያግኙን', brand: lang === 'en' ? 'Zuma' : 'ዙማ', brandSub: lang === 'en' ? 'Printing House' : 'ማተሚያ ቤት', menuOpen: lang === 'en' ? 'Open navigation menu' : 'የአሰሳ ምናሌን ክፈት', menuClose: lang === 'en' ? 'Close navigation menu' : 'የአሰሳ ምናሌን ዝጋ', footerTagline: lang === 'en' ? 'Your partner for quality printing and creative design.' : 'ለጥራት ህትመት እና ለፈጠራ ዲዛይን አጋርዎ።', quickLinks: lang === 'en' ? 'Quick Links' : 'ፈጣን አገናኞች', contactDetails: lang === 'en' ? 'Contact details will be added after business confirmation.' : 'የእውቂያ መረጃ ከንግዱ ማረጋገጫ በኋላ ይጨመራልፌ።' }
  const normalizedQuery = query.trim().toLocaleLowerCase()
  const visible = useMemo(() => catalogProducts.filter((item) => {
    const matchesCategory = category === 'all' || item.category === category
    const matchesQuery = !normalizedQuery || [item[lang].name, item[lang].desc, item[lang === 'en' ? 'am' : 'en'].name].some((value) => value.toLocaleLowerCase().includes(normalizedQuery))
    return matchesCategory && matchesQuery
  }), [category, lang, normalizedQuery])
  const reset = () => { setCategory('all'); setQuery('') }
  const hasFilters = category !== 'all' || query.length > 0

  return (
    <div className={`${lang === 'am' ? 'amharic ' : ''}min-w-80 overflow-x-hidden bg-surface text-on-surface`}>
      <SiteHeader lang={lang} setLang={setLang} t={shell} page="catalog" variant="stitch" />
      <main>
        <section className="border-b border-outline-variant bg-surface pb-5 pt-6">
          <div className="mx-auto grid max-w-300 items-end gap-5 px-5 md:grid-cols-12 min-[1800px]:max-w-360 min-[1800px]:gap-6 min-[1800px]:px-12 lg:gap-6">
            <div className="flex flex-col gap-4 md:col-span-7">
              <h1 className="text-[32px] font-bold leading-[38px] tracking-[-.5px] text-balance md:text-[44px] md:leading-[50px] md:tracking-[-.75px]">{t.pageTitle}</h1>
              <p className="max-w-prose text-base leading-6 text-on-surface-variant text-pretty">{t.pageIntro}</p>
            </div>
            <div className="relative flex items-center md:col-span-5">
              <span className="material-symbols-outlined pointer-events-none absolute left-3 text-xl text-on-surface-variant" aria-hidden="true">search</span>
              <input ref={searchRef} type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t.searchPlaceholder} aria-label={t.searchPlaceholder} className="min-h-11 w-full rounded-full border border-outline-variant bg-control py-2 pl-10 pr-10 text-sm text-on-surface outline-none placeholder:text-on-surface-variant focus:border-accent focus:ring-1 focus:ring-accent" />
              {query && <button type="button" aria-label={t.clearSearch} onClick={() => { setQuery(''); searchRef.current?.focus() }} className="absolute right-2 grid size-8 place-items-center rounded-full text-on-surface-variant hover:bg-control-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"><span className="material-symbols-outlined text-lg" aria-hidden="true">close</span></button>}
            </div>
          </div>
        </section>
        <section className="border-b border-outline-variant bg-surface-low py-4">
          <div className="mx-auto flex max-w-300 flex-col gap-4 px-5 min-[1800px]:max-w-360 min-[1800px]:px-12">
            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 md:flex-wrap md:overflow-visible" role="tablist" aria-label={t.allCategories}>
              {[{ id: 'all' as Category, label: t.allCategories }, ...catalogCategories.map((item) => ({ id: item.id as Category, label: item[lang].name }))].map((item) => <button key={item.id} type="button" role="tab" aria-selected={category === item.id} onClick={() => setCategory(item.id)} className={`whitespace-nowrap min-h-10 rounded-full px-4 py-2 text-[13px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${lang === 'am' ? 'font-ethiopic' : ''} ${category === item.id ? 'bg-primary text-on-primary' : 'border border-outline-variant bg-surface-elevated text-on-surface hover:bg-primary-container hover:text-secondary-hover-text hover:border-outline-strong'}`}>{item.label}</button>)}
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className={`text-xs font-medium text-on-surface-variant ${lang === 'am' ? 'font-ethiopic' : ''}`} aria-live="polite">{t.showingCount(visible.length)}</span>
              {hasFilters && <button type="button" onClick={reset} className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:text-link-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"><span className="material-symbols-outlined text-base" aria-hidden="true">filter_alt_off</span>{t.clearFilters}</button>}
            </div>
          </div>
        </section>
        <section id="catalog" className="bg-surface-low py-9 md:py-12">
          <div className="mx-auto flex max-w-300 flex-col gap-6 px-5 min-[1800px]:max-w-360 min-[1800px]:px-12">
            {visible.length === 0 ? <div className="flex flex-col items-center gap-4 rounded-2xl border border-outline-variant bg-surface-elevated p-6 text-center"><div className="grid size-12 place-items-center rounded-full bg-primary-container text-accent"><span className="material-symbols-outlined text-2xl" aria-hidden="true">search_off</span></div><h2 className="text-lg font-semibold">{t.emptyTitle}</h2><p className="max-w-sm text-sm text-on-surface-variant">{t.emptyDesc}</p><button type="button" onClick={reset} className="min-h-11 rounded-full bg-primary px-5 py-2 text-[15px] font-semibold text-on-primary hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">{t.showAllBtn}</button></div> : catalogCategories.map((group) => {
              const items = visible.filter((item) => item.category === group.id)
              if (items.length === 0) return null
              return <div className="flex flex-col gap-4" key={group.id}><div className="flex items-center justify-between gap-4 border-b border-outline-variant pb-1"><div className="flex min-w-0 items-center gap-4"><img className="size-12 shrink-0 rounded-xl border border-outline-variant object-cover" src={categoryImage(group.id)} alt={group[lang].name} width="48" height="48" loading="lazy" decoding="async" /><div className="flex min-w-0 flex-col gap-1"><h2 className={`text-[22px] font-semibold leading-7 tracking-[-.2px] ${lang === 'am' ? 'font-ethiopic' : ''}`}>{group[lang].name}</h2><p className={`text-sm leading-[21px] text-on-surface-variant ${lang === 'am' ? 'font-ethiopic' : ''}`}>{group[lang].desc}</p></div></div><a className="hidden shrink-0 items-center gap-1 text-[13px] font-semibold text-accent no-underline hover:text-link-hover sm:inline-flex" href={`/category?category=${group.id}`}><span>{items.length}</span><span className="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span></a></div><div className="grid items-stretch gap-4 sm:grid-cols-2 md:gap-4 lg:grid-cols-3 lg:gap-5 min-[1800px]:grid-cols-4">{items.map((item) => <CatalogCard key={item.id} item={item} category={group} lang={lang} image={item.image} viewDetails={t.viewDetails} />)}</div></div>
            })}
          </div>
        </section>
        <section id="contact" className="border-t border-outline-variant bg-surface py-9 md:py-12 lg:py-16"><div className="mx-auto max-w-300 px-5 min-[1800px]:max-w-360 min-[1800px]:px-12"><div className="flex flex-col gap-5 rounded-2xl border border-cta-border bg-primary p-6 text-on-primary md:flex-row md:items-center md:justify-between md:p-9 lg:p-12"><div className="max-w-prose"><h2 className="text-[26px] font-bold leading-8 tracking-[-.25px] text-balance md:text-[22px] md:leading-7 lg:text-[32px] lg:leading-[38px]">{t.ctaHeading}</h2><p className="mt-2 text-base leading-6 text-accent-95">{t.ctaDesc}</p></div><div className="flex shrink-0 flex-col gap-2 sm:flex-row"><a className="inline-flex min-h-12 items-center justify-center rounded-full bg-on-primary px-5 py-3 text-[15px] font-semibold text-primary no-underline hover:bg-on-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-primary" href="#footer-contact">{t.ctaPrimary}</a><a className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-on-primary px-5 py-3 text-[15px] font-semibold text-on-primary no-underline hover:bg-primary-active focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-primary" href="https://wa.me/251964639021" target="_blank" rel="noopener noreferrer"><span className="material-symbols-outlined text-lg" aria-hidden="true">chat</span>{t.ctaWhatsapp}</a></div></div></div></section>
      </main>
      <div id="footer-contact"><SiteFooter t={shell} variant="stitch" activePage="catalog" /></div>
    </div>
  )
}










