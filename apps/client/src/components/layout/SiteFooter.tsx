import type { Copy } from '../../features/catalog/types'

type FooterCopy = Pick<Copy, 'brand' | 'brandSub' | 'home' | 'services' | 'portfolio' | 'about' | 'contact' | 'footerTagline' | 'quickLinks' | 'contactDetails'>

const links = (t: FooterCopy) =>
  [
    [t.home, '/'],
    [t.portfolio, '#portfolio'],
    [t.contact, '#contact'],
    [t.services, '#services'],
    [t.about, '#why-zuma'],
  ] as const

const stitchLinks = (t: FooterCopy) =>
  [[t.home, '/'], [t.services, '/catalog'], [t.portfolio, '/portfolio'], [t.about, '/about'], [t.contact, '/contact']] as const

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
  return (
    <footer className={`border-t border-outline-variant ${variant === 'stitch' ? 'bg-surface-low' : 'bg-white'} py-9 ${homeLayout ? 'md:bg-surface-low' : ''}`}>
      <div className={`mx-auto flex w-[calc(100%-40px)] max-w-300 flex-col gap-6 md:w-[calc(100%-48px)] ${homeLayout ? 'md:w-auto md:max-w-300 md:px-5' : ''}`}>
        <div className="grid gap-8 md:grid-cols-3">
          <div className="flex flex-col gap-3">
            <span className="text-lg font-semibold leading-6 text-on-surface">{t.brand} {t.brandSub}</span>
            <p className="max-w-xs text-sm leading-normal text-on-surface-variant">{t.footerTagline}</p>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="text-[13px] font-semibold">{t.quickLinks}</h3>
            <ul className={`${variant === 'stitch' ? 'grid grid-cols-2 gap-1 md:grid-cols-1' : 'grid grid-flow-col grid-rows-3 gap-x-6 gap-y-1'}`}>
              {footerLinks.map(([label, href], index) => (
                <li key={href}><a className={`text-sm leading-normal no-underline transition-colors ${variant === 'stitch' && ((activePage === 'catalog' && index === 1) || (activePage === 'home' && index === 0) || (activePage === 'portfolio' && index === 2) || (activePage === 'about' && index === 3) || (activePage === 'contact' && index === 4)) ? 'text-primary' : 'text-on-surface-variant hover:text-primary'}`} href={href}>{label}</a></li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="text-[13px] font-semibold">{t.contact}</h3>
            <ul className="flex flex-col gap-2">
              <li className="flex items-start gap-2 text-sm leading-normal text-on-surface-variant"><span className="material-symbols-outlined mt-1 text-[18px] text-primary" aria-hidden="true">call</span><span className={variant === 'stitch' ? 'font-mono text-[13px]' : ''}>+251 967543425</span></li>
              <li className="flex items-start gap-2 text-sm leading-normal text-on-surface-variant"><span className="material-symbols-outlined mt-1 text-[18px] text-primary" aria-hidden="true">chat</span><span>0998786534</span></li>
              <li className="flex items-start gap-2 text-sm leading-normal text-on-surface-variant"><span className="material-symbols-outlined mt-1 text-[18px] text-primary" aria-hidden="true">location_on</span><span>Addis Ababa, Ethiopia</span></li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-2 border-t border-outline-variant pt-4 text-xs text-on-surface-variant sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Zuma Printing and Advertising. All rights reserved.</span>
          <span>ዙማ ማተሚያ እና የማስታወቂያ ሥራዎች</span>
        </div>
      </div>
    </footer>
  )
}
