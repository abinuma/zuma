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

export function SiteFooter({
  t,
  homeLayout = false,
}: {
  t: FooterCopy
  homeLayout?: boolean
}) {
  return (
    <footer className={`border-t border-[#dfe4df] bg-white py-9 ${homeLayout ? 'md:bg-[#f7f8f7]' : ''}`}>
      <div className={`mx-auto flex w-[calc(100%-40px)] max-w-300 flex-col gap-6 md:w-[calc(100%-48px)] ${homeLayout ? 'md:w-auto md:max-w-[1200px] md:px-5' : ''}`}>
        <div className="grid gap-8 md:grid-cols-3">
          <div className="flex flex-col gap-3">
            <span className="text-lg font-semibold leading-6 text-[#141814]">{t.brand} {t.brandSub}</span>
            <p className="max-w-xs text-sm leading-[1.5] text-[#4a524a]">{t.footerTagline}</p>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="text-[13px] font-semibold">{t.quickLinks}</h3>
            <ul className="grid grid-flow-col grid-rows-3 gap-x-6 gap-y-1">
              {links(t).map(([label, href]) => (
                <li key={href}><a className="text-sm leading-[1.5] text-[#4a524a] no-underline transition-colors hover:text-[#056408]" href={href}>{label}</a></li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="text-[13px] font-semibold">{t.contact}</h3>
            <ul className="flex flex-col gap-2">
              <li className="flex items-start gap-2 text-sm leading-[1.5] text-[#4a524a]"><span className="material-symbols-outlined mt-1 text-[18px] text-[#056408]" aria-hidden="true">call</span><span>+251 9X XXX XXXX (Placeholder)</span></li>
              <li className="flex items-start gap-2 text-sm leading-[1.5] text-[#4a524a]"><span className="material-symbols-outlined mt-1 text-[18px] text-[#056408]" aria-hidden="true">chat</span><span>WhatsApp (Number pending verification)</span></li>
              <li className="flex items-start gap-2 text-sm leading-[1.5] text-[#4a524a]"><span className="material-symbols-outlined mt-1 text-[18px] text-[#056408]" aria-hidden="true">location_on</span><span>Addis Ababa, Ethiopia (Location to be confirmed)</span></li>
            </ul>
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
