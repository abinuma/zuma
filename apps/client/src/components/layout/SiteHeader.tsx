import { useState } from 'react'
import { SiteBrand } from './SiteBrand'
import type { Copy, Language } from '../../features/catalog/types'

type NavigationCopy = Pick<Copy, 'brand' | 'brandSub' | 'home' | 'services' | 'portfolio' | 'about' | 'contact' | 'menuOpen' | 'menuClose'> & { headerCta?: string }

const links = (lang: Language) => {
  const labels = lang === 'en'
    ? ['Home', 'Services', 'Portfolio', 'About Us', 'Contact Us']
    : ['መነሻ', 'አገልግሎቶች', 'ሥራዎቻችን', 'ስለ እኛ', 'ያግኙን']
  return [
    [labels[0], '/'],
    [labels[1], '/catalog'],
    [labels[2], '/portfolio'],
    [labels[3], '/about'],
    [labels[4], '/contact'],
  ] as const
}

export function SiteHeader({
  lang,
  setLang,
  t,
  page = 'catalog',
  homeLayout = false,
  variant = 'default',
}: {
  lang: Language
  setLang: (language: Language) => void
  t: NavigationCopy
  page?: 'home' | 'catalog' | 'portfolio' | 'about' | 'contact'
  homeLayout?: boolean
  variant?: 'default' | 'stitch'
}) {
  const [open, setOpen] = useState(false)
  const isStitch = variant === 'stitch'
  const containerClass = isStitch
    ? 'mx-auto flex min-h-16 max-w-300 items-center justify-between gap-2 px-5 min-[1800px]:max-w-360 min-[1800px]:px-12'
    : `mx-auto flex min-h-16 w-[calc(100%-40px)] max-w-300 items-center justify-between gap-2 md:w-[calc(100%-48px)] ${homeLayout ? 'md:w-auto md:max-w-300 md:px-5' : ''}`
  return (
    <header className={`site-header sticky top-0 ${isStitch ? 'z-40' : 'z-20'} border-b border-outline-variant bg-header`}>
      <div className={containerClass}>
        <SiteBrand t={t} variant={variant} />
        <nav className={`hidden items-center md:flex ${isStitch || homeLayout ? 'gap-5 lg:gap-6' : 'gap-6'}`} aria-label="Primary navigation">
          {links(lang).map(([label, href], index) => (
            <a
            className={`whitespace-nowrap text-[13px] font-semibold no-underline ${index === (page === 'home' ? 0 : page === 'portfolio' ? 2 : page === 'about' ? 3 : page === 'contact' ? 4 : 1) ? 'text-accent' : 'text-on-surface-variant hover:text-secondary-hover-text'}`}
              href={href}
              key={href}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div
            className="hidden rounded-full border border-outline-variant bg-control p-1 md:inline-flex"
            role="group"
            aria-label="Language selector"
          >
            <button
              className={`cursor-pointer rounded-full border-0 px-2 py-1 text-xs font-medium ${lang === 'en' ? 'bg-primary text-on-primary' : 'bg-transparent text-on-surface-variant hover:text-on-surface'}`}
              type="button"
              aria-pressed={lang === 'en'}
              onClick={() => setLang('en')}
            >
              EN
            </button>
            <button
              className={`cursor-pointer rounded-full border-0 px-2 py-1 text-xs font-medium ${lang === 'am' ? 'bg-primary text-on-primary' : 'bg-transparent text-on-surface-variant hover:text-on-surface'}`}
              type="button"
              aria-pressed={lang === 'am'}
              onClick={() => setLang('am')}
            >
              አማ
            </button>
          </div>
          <button
            className={`grid size-11 place-items-center border border-outline-variant text-[22px] leading-none text-on-surface md:hidden rounded-full bg-control`}
            type="button"
            aria-label={open ? t.menuClose : t.menuOpen}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {variant === 'stitch' ? <span className="material-symbols-outlined text-[22px]" aria-hidden="true">menu</span> : open ? '×' : '☰'}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-outline-variant px-5 py-4 md:hidden">
          <div className="mb-4 border-b border-outline-variant pb-4">
            <div
              className="flex w-full rounded-full border border-outline-variant bg-control p-1"
              role="group"
              aria-label="Language"
            >
              <button
                className={`min-h-11 flex-1 cursor-pointer rounded-full border-0 px-3 text-[13px] font-semibold leading-4.5 tracking-[.1px] ${lang === 'en' ? 'bg-primary text-on-primary' : 'bg-transparent text-on-surface-variant hover:text-on-surface'}`}
                type="button"
                aria-pressed={lang === 'en'}
                onClick={() => setLang('en')}
              >
                English
              </button>
              <button
                className={`min-h-11 flex-1 cursor-pointer rounded-full border-0 px-3 text-[13px] font-semibold leading-4.5 tracking-[.1px] font-ethiopic ${lang === 'am' ? 'bg-primary text-on-primary' : 'bg-transparent text-on-surface-variant hover:text-on-surface'}`}
                type="button"
                aria-pressed={lang === 'am'}
                onClick={() => setLang('am')}
              >
                አማርኛ
              </button>
            </div>
          </div>
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {links(lang).map(([label, href], index) => (
              <a
                className={`flex min-h-11 items-center ${variant === 'stitch' ? 'rounded-xl' : 'rounded-lg'} px-3 text-[15px] font-semibold no-underline ${index === (page === 'home' ? 0 : page === 'portfolio' ? 2 : page === 'about' ? 3 : page === 'contact' ? 4 : 1) ? 'bg-primary-container text-secondary-hover-text' : 'text-on-surface hover:bg-control-hover'}`}
                href={href}
                key={href}
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}




