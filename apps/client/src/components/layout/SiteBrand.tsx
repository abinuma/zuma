import type { Copy } from '../../features/catalog/types'

type BrandCopy = Pick<Copy, 'brand' | 'brandSub'>

export function SiteBrand({ t, href = '/' }: { t: BrandCopy; href?: string }) {
  return (
    <a
      className="inline-flex items-center gap-2 whitespace-nowrap text-on-surface no-underline"
      href={href}
    >
      <span className="grid size-10 place-items-center rounded-full border border-outline-variant bg-primary text-[22px] font-bold text-white">
        Z
      </span>
      <span>
        <strong className="block text-[15px] font-semibold leading-none">{t.brand}</strong>
        <small className="mt-1 block text-xs leading-none text-on-surface-variant">{t.brandSub}</small>
      </span>
    </a>
  )
}
