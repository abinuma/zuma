import type { HomeCopy } from '../../features/home/home.data'
import type { Copy } from '../../features/catalog/types'

export function SiteBrand({ t, href = '/' }: { t: Copy | HomeCopy; href?: string }) {
  return (
    <a
      className="inline-flex items-center gap-2 whitespace-nowrap text-[#141814] no-underline"
      href={href}
    >
      <span className="grid size-10 place-items-center rounded-full border border-[#dfe4df] bg-[#056408] text-[22px] font-bold text-white">
        Z
      </span>
      <span>
        <strong className="block text-[15px] font-semibold leading-none">{t.brand}</strong>
        <small className="mt-1 block text-xs leading-none text-[#4a524a]">{t.brandSub}</small>
      </span>
    </a>
  )
}
