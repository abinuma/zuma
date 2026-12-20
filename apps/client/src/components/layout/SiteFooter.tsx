import type { Copy } from '../../features/catalog/types'
import { SiteBrand } from './SiteBrand'
import { useTheme } from '../../lib/useTheme'
import { locationMapUrl } from '../../lib/siteContact'

type FooterCopy = Pick<
  Copy,
  | 'brand'
  | 'brandSub'
  | 'home'
  | 'services'
  | 'portfolio'
  | 'about'
  | 'contact'
  | 'footerTagline'
  | 'quickLinks'
  | 'contactDetails'
>

const links = (t: FooterCopy) =>
  [
    [t.home, '/'],
    [t.portfolio, '#portfolio'],
    [t.contact, '#contact'],
    [t.services, '#services'],
    [t.about, '#why-zuma'],
  ] as const

const stitchLinks = (t: FooterCopy) =>
  [
    [t.home, '/'],
    [t.services, '/catalog'],
    [t.portfolio, '/portfolio'],
    [t.about, '/about'],
    [t.contact, '/contact'],
  ] as const

export function SiteFooter({
  t,
  homeLayout = false,
  variant = 'default',
  activePage,
}: {
  t: FooterCopy
  homeLayout?: boolean
  variant?: 'default' | 'stitch'
  activePage?: 'home' | 'catalog' | 'portfolio' | 'about' | 'contact'
}) {
  const footerLinks = variant === 'stitch' ? stitchLinks(t) : links(t)
  const { isDark, toggleTheme } = useTheme()
  const amharic = t.brand === 'ዙማ'
  const themeLabel = isDark ? (amharic ? 'ብሩህ' : 'Light') : (amharic ? 'ጨለማ' : 'Dark')
  const themeAriaLabel = isDark ? (amharic ? 'ወደ ብሩህ ሁነታ ቀይር' : 'Switch to light mode') : (amharic ? 'ወደ ጨለማ ሁነታ ቀይር' : 'Switch to dark mode')
  return (
    <footer
      className={`border-t border-outline-variant bg-surface-low ${variant === 'stitch' ? 'py-9' : ''}`}
    >
      <div
        className={variant === 'stitch' ? 'mx-auto flex max-w-300 flex-col gap-6 px-5 min-[1800px]:max-w-360 min-[1800px]:px-12' : `mx-auto flex w-[calc(100%-40px)] max-w-300 flex-col gap-6 md:w-[calc(100%-48px)] ${homeLayout ? 'md:w-auto md:max-w-300 md:px-5' : ''}`}
      >
        <div className={`grid ${variant === 'stitch' ? 'gap-6' : 'gap-8'} md:grid-cols-3`}>
          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-3">
              <div className="flex min-w-0 flex-col gap-3">
                {variant === 'stitch' ? <SiteBrand t={t} variant="stitch" /> : <span className="text-lg font-semibold leading-6 text-on-surface">{t.brand} {t.brandSub}</span>}
                <p className="max-w-xs text-sm leading-5.25 text-on-surface-variant">
                  {t.footerTagline}
                </p>
              </div>
            </div>
            <button
              className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 self-start rounded-full border border-outline-variant bg-surface-elevated px-3 py-1.5 text-xs font-medium leading-4 text-on-surface transition-colors hover:border-accent hover:text-secondary-hover-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              type="button"
              aria-pressed={isDark}
              aria-label={themeAriaLabel}
              onClick={toggleTheme}
            >
              <span className="material-symbols-outlined text-base" aria-hidden="true">{isDark ? 'light_mode' : 'dark_mode'}</span>
              <span>{themeLabel}</span>
            </button>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="text-[13px] font-semibold">{variant === 'stitch' ? t.quickLinks : t.quickLinks}</h3>
            <ul
              className={`${variant === 'stitch' ? 'grid grid-cols-2 gap-1 md:grid-cols-1' : 'grid grid-flow-col grid-rows-3 gap-x-6 gap-y-1'}`}
            >
              {footerLinks.map(([label, href], index) => (
                <li key={href}>
                  <a
                    className={`text-sm leading-5.25 no-underline transition-colors ${variant === 'stitch' && ((activePage === 'catalog' && index === 1) || (activePage === 'home' && index === 0) || (activePage === 'portfolio' && index === 2) || (activePage === 'about' && index === 3) || (activePage === 'contact' && index === 4)) ? 'text-accent' : 'text-on-surface-variant hover:text-secondary-hover-text'}`}
                    href={href}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="text-[13px] font-semibold">{variant === 'stitch' ? 'Contact' : t.contact}</h3>
            <ul className="flex flex-col gap-2">
              <li className="flex items-start gap-2 text-sm leading-normal text-on-surface-variant md:items-center">
                <span
                  className={`material-symbols-outlined shrink-0 text-[18px] text-accent ${variant === 'stitch' ? 'mt-1 md:mt-0' : 'mt-1'}`}
                  aria-hidden="true"
                >
                  call
                </span>
                <a className={`${variant === 'stitch' ? 'font-mono text-[13px]' : ''} cursor-pointer text-inherit no-underline hover:text-secondary-hover-text`} href="tel:+251964639021">
                  +251964639021
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm leading-normal text-on-surface-variant md:items-center">
                <span
                  className={`material-symbols-outlined shrink-0 text-[18px] text-accent ${variant === 'stitch' ? 'mt-1 md:mt-0' : 'mt-1'}`}
                  aria-hidden="true"
                >
                  chat
                </span>
                <a className="cursor-pointer text-inherit no-underline hover:text-secondary-hover-text" href="https://wa.me/251964639021" target="_blank" rel="noopener noreferrer">+251964639021</a>
              </li>
              <li className="flex items-start gap-2 text-sm leading-normal text-on-surface-variant md:items-center">
                <span
                  className={`material-symbols-outlined shrink-0 text-[18px] text-accent ${variant === 'stitch' ? 'mt-1 md:mt-0' : 'mt-1'}`}
                  aria-hidden="true"
                >
                  location_on
                </span>
                <a className="text-inherit no-underline hover:text-secondary-hover-text" href={locationMapUrl} target="_blank" rel="noopener noreferrer">Hadero, Kambata,Ethiopia</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-2 border-t border-outline-variant pt-4 text-xs text-on-surface-variant sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 {variant === 'stitch' ? 'Zuma Printing House' : 'Zuma Printing and Advertising'}. All rights reserved.</span>
          <span>ዙማ ማተሚያ እና የማስታወቂያ ሥራዎች</span>
        </div>
      </div>
    </footer>
  )
}




