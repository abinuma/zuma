import type { Copy } from '../../features/catalog/types'

type BrandCopy = Pick<Copy, 'brand' | 'brandSub'>

export function SiteBrand({
  t,
  href = '/',
  variant = 'default',
}: {
  t: BrandCopy
  href?: string
  variant?: 'default' | 'stitch'
}) {
  return (
    <a
      className="inline-flex items-center gap-2 whitespace-nowrap text-on-surface no-underline"
      href={href}
    >
      {variant === 'stitch' ? (
        <img
          src="/zuma-logo.jpg"
          alt="Zuma Printing House official logo"
          className="size-10 rounded-full border border-outline-variant object-cover"
          width="40"
          height="40"
        />
      ) : (
        <span className="grid size-10 place-items-center rounded-full border border-outline-variant bg-primary text-[22px] font-bold text-on-primary">
          Z
        </span>
      )}
      <span>
        <strong className="block text-[15px] font-semibold leading-5">
          {t.brand}
        </strong>
        <small className="block text-xs leading-4 text-on-surface-variant">
          {variant === 'stitch' ? (t.brand === 'ዙማ' ? 'ማተሚያ ቤት' : 'Printing House') : t.brandSub}
        </small>
      </span>
    </a>
  )
}




