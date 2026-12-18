import { SiteBrand } from './SiteBrand'
import type { Copy } from '../../features/catalog/types'

type FooterCopy = Pick<Copy, 'brand' | 'brandSub' | 'home' | 'services' | 'portfolio' | 'about' | 'contact' | 'footerTagline' | 'quickLinks' | 'contactDetails'>

const links = (t: FooterCopy) =>
  [
    [t.home, '/'],
    [t.services, '/catalog#catalog'],
    [t.portfolio, '/portfolio'],
    [t.about, '/about'],
    [t.contact, '/contact'],
  ] as const

export function SiteFooter({
  t,
}: {
  t: FooterCopy
}) {
  return (
    <footer className="border-t border-[#dfe4df] bg-white py-9">
      <div className="mx-auto flex w-[calc(100%-40px)] max-w-300 2xl:max-w-[1400px] flex-col gap-10 md:w-[calc(100%-48px)]">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="flex flex-col gap-3">
            <SiteBrand t={t} />
            <p className="text-sm leading-normal text-[#4a524a]">{t.footerTagline}</p>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="text-[13px] font-bold">{t.quickLinks}</h3>
            <nav className="flex flex-col gap-2">
              {links(t).map(([label, href]) => (
                <a
                  className="text-[13px] font-semibold text-[#4a524a] no-underline hover:text-[#056408]"
                  href={href}
                  key={href}
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="text-[13px] font-bold">{t.contact}</h3>
            <p className="max-w-57.5 text-sm leading-normal text-[#4a524a]">{t.contactDetails}</p>
          </div>
        </div>
        <div className="flex flex-col gap-2 border-t border-[#dfe4df] pt-4 text-xs text-[#4a524a] sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Zuma Printing and Advertising. All rights reserved.</span>
          <span>ዙማ ማተሚያ እና የማስታወቂያ ሥራዎች</span>
        </div>
      </div>
    </footer>
  )
}
