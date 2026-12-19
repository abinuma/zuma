import { useState } from 'react'
import { SiteBrand } from './SiteBrand'
import type { Copy, Language } from '../../features/catalog/types'

type NavigationCopy = Pick<Copy, 'brand' | 'brandSub' | 'home' | 'services' | 'portfolio' | 'about' | 'contact' | 'menuOpen' | 'menuClose'> & { headerCta?: string }

const links = (t: NavigationCopy) =>
  [
    [t.home, '/'],
    [t.services, '/catalog#catalog'],
    [t.portfolio, '/portfolio'],
    [t.about, '/about'],
    [t.contact, '/contact'],
  ] as const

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
  return (
    <header className={`sticky top-0 z-20 border-b border-outline-variant ${variant === 'stitch' ? 'bg-white' : 'bg-white/95 backdrop-blur'}`}>
      <div className={`mx-auto flex min-h-16 w-[calc(100%-40px)] max-w-300 items-center justify-between gap-2 md:w-[calc(100%-48px)] ${homeLayout ? 'md:w-auto md:max-w-300 md:px-5' : ''}`}>
        <SiteBrand t={t} />
        <nav className={`hidden items-center md:flex ${homeLayout ? 'gap-5 lg:gap-6' : 'gap-6'}`} aria-label="Primary navigation">
          {links(t).map(([label, href], index) => (
            <a
              className={`text-[13px] font-semibold no-underline ${index === (page === 'home' ? 0 : page === 'portfolio' ? 2 : page === 'about' ? 3 : page === 'contact' ? 4 : 1) ? 'text-primary' : 'text-on-surface-variant hover:text-primary'}`}
              href={href}
              key={href}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div
            className="inline-flex gap-0.5 rounded-full border border-outline-variant bg-surface-low p-1"
            role="group"
            aria-label="Language selector"
          >
            <button
              className={`rounded-full border-0 px-2 py-1 text-xs font-semibold ${lang === 'en' ? 'bg-primary text-white' : 'bg-transparent text-on-surface-variant'}`}
              type="button"
              aria-pressed={lang === 'en'}
              onClick={() => setLang('en')}
            >
              EN
            </button>
            <button
              className={`rounded-full border-0 px-2 py-1 text-xs font-semibold ${lang === 'am' ? 'bg-primary text-white' : 'bg-transparent text-on-surface-variant'}`}
              type="button"
              aria-pressed={lang === 'am'}
              onClick={() => setLang('am')}
            >
              አማ
            </button>
          </div>
          <a
            className={`hidden min-h-10 items-center justify-center gap-2 bg-primary px-3 py-2 text-[13px] font-semibold text-white no-underline hover:bg-primary-active sm:inline-flex ${variant === 'stitch' ? 'rounded-full' : homeLayout ? 'rounded-lg md:rounded-full' : 'rounded-lg'}`}
            href="#contact"
          >
            {(variant === 'stitch' || homeLayout) && <span className="material-symbols-outlined hidden text-base md:inline-block" aria-hidden="true">chat</span>}{variant === 'stitch' ? (t.headerCta ?? t.contact) : t.contact}
          </a>
          <button
            className={`grid size-11 place-items-center border border-outline-variant text-[22px] leading-none text-on-surface md:hidden ${variant === 'stitch' ? 'rounded-full bg-surface-low' : 'rounded-lg bg-white'}`}
            type="button"
            aria-label={open ? t.menuClose : t.menuOpen}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {variant === 'stitch' ? <span className="material-symbols-outlined text-[22px]" aria-hidden="true">{open ? 'close' : 'menu'}</span> : open ? '×' : '☰'}
          </button>
        </div>
      </div>
      {open && (
        <nav
          className="flex flex-col gap-1 border-t border-outline-variant px-5 py-4 md:hidden"
          aria-label="Mobile navigation"
        >
          {links(t).map(([label, href], index) => (
            <a
              className={`flex min-h-11 items-center ${variant === 'stitch' ? 'rounded-xl' : 'rounded-lg'} px-3 text-[15px] font-semibold no-underline ${index === (page === 'home' ? 0 : page === 'portfolio' ? 2 : page === 'about' ? 3 : page === 'contact' ? 4 : 1) ? 'bg-primary-container text-primary' : 'text-on-surface hover:bg-surface-low'}`}
              href={href}
              key={href}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
