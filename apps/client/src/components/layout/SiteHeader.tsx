import { useState } from 'react'
import { SiteBrand } from './SiteBrand'
import type { Copy, Language } from '../../features/catalog/types'

type NavigationCopy = Pick<Copy, 'brand' | 'brandSub' | 'home' | 'services' | 'portfolio' | 'about' | 'contact' | 'menuOpen' | 'menuClose'>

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
}: {
  lang: Language
  setLang: (language: Language) => void
  t: NavigationCopy
  page?: 'home' | 'catalog' | 'portfolio' | 'about' | 'contact'
  homeLayout?: boolean
}) {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-20 border-b border-[#dfe4df] bg-white/95 backdrop-blur">
      <div className={`mx-auto flex min-h-16 w-[calc(100%-40px)] max-w-300 items-center justify-between gap-2 md:w-[calc(100%-48px)] ${homeLayout ? 'md:w-auto md:max-w-[1200px] md:px-5' : ''}`}>
        <SiteBrand t={t} />
        <nav className={`hidden items-center md:flex ${homeLayout ? 'gap-5 lg:gap-6' : 'gap-6'}`} aria-label="Primary navigation">
          {links(t).map(([label, href], index) => (
            <a
              className={`text-[13px] font-semibold no-underline ${index === (page === 'home' ? 0 : page === 'portfolio' ? 2 : page === 'about' ? 3 : page === 'contact' ? 4 : 1) ? 'text-[#056408]' : 'text-[#4a524a] hover:text-[#056408]'}`}
              href={href}
              key={href}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div
            className="inline-flex gap-0.5 rounded-full border border-[#dfe4df] bg-[#f7f8f7] p-1"
            role="group"
            aria-label="Language selector"
          >
            <button
              className={`rounded-full border-0 px-2 py-1 text-xs font-semibold ${lang === 'en' ? 'bg-[#056408] text-white' : 'bg-transparent text-[#4a524a]'}`}
              type="button"
              aria-pressed={lang === 'en'}
              onClick={() => setLang('en')}
            >
              EN
            </button>
            <button
              className={`rounded-full border-0 px-2 py-1 text-xs font-semibold ${lang === 'am' ? 'bg-[#056408] text-white' : 'bg-transparent text-[#4a524a]'}`}
              type="button"
              aria-pressed={lang === 'am'}
              onClick={() => setLang('am')}
            >
              አማ
            </button>
          </div>
          <a
            className={`hidden min-h-10 items-center justify-center gap-2 bg-[#056408] px-3 py-2 text-[13px] font-semibold text-white no-underline hover:bg-[#003a02] sm:inline-flex ${homeLayout ? 'rounded-lg md:rounded-full' : 'rounded-lg'}`}
            href="#contact"
          >
            {homeLayout && <span className="material-symbols-outlined hidden text-base md:inline-block" aria-hidden="true">chat</span>}{t.contact}
          </a>
          <button
            className="grid size-11 place-items-center rounded-lg border border-[#dfe4df] bg-white text-[22px] leading-none text-[#141814] md:hidden"
            type="button"
            aria-label={open ? t.menuClose : t.menuOpen}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? '×' : '☰'}
          </button>
        </div>
      </div>
      {open && (
        <nav
          className="flex flex-col gap-1 border-t border-[#dfe4df] px-5 py-4 md:hidden"
          aria-label="Mobile navigation"
        >
          {links(t).map(([label, href], index) => (
            <a
              className={`flex min-h-11 items-center rounded-lg px-3 text-[15px] font-semibold no-underline ${index === (page === 'home' ? 0 : page === 'portfolio' ? 2 : page === 'about' ? 3 : page === 'contact' ? 4 : 1) ? 'bg-[#ebf5eb] text-[#056408]' : 'text-[#141814] hover:bg-[#f7f8f7]'}`}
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
