import { SiteFooter } from '../../components/layout/SiteFooter'
import { SiteHeader } from '../../components/layout/SiteHeader'
import { useLanguage } from '../../lib/useLanguage'
import { homeCopy, serviceImages } from './home.data'

const Heading = ({ title, description }: { title: string; description: string }) => (
  <div className="flex max-w-155 flex-col gap-2">
    <h2 className="text-[clamp(26px,6vw,32px)] leading-tight tracking-[-.03em]">{title}</h2>
    <p className="text-sm leading-normal text-on-surface-variant">{description}</p>
  </div>
)
const Icon = ({ name, className = '' }: { name: string; className?: string }) => (
  <span className={`material-symbols-outlined ${className}`} aria-hidden="true">
    {name}
  </span>
)
const Arrow = () => (
  <span aria-hidden="true" className="text-lg align-[-1px]">
    →
  </span>
)

export function HomePage() {
  const [lang, setLang] = useLanguage()
  const t = homeCopy[lang]
  const points = t.whyCards
  return (
    <div
      className={`${lang === 'am' ? 'amharic ' : ''}min-w-80 overflow-x-hidden bg-surface text-on-surface`}
    >
      <SiteHeader lang={lang} setLang={setLang} t={t} page="home" homeLayout />
      <main>
        <section className="py-9 sm:py-14 lg:py-16" id="home">
          <div className="mx-auto grid w-[calc(100%-40px)] max-w-300 items-center gap-6 px-0 md:w-auto md:grid-cols-12 md:px-5">
            <div className="flex flex-col gap-4 md:col-span-6">
              <h1 className="max-w-162.5 text-[clamp(32px,8vw,44px)] font-bold leading-[1.14] tracking-[-.04em] md:text-[32px] md:leading-9.5 md:tracking-[-.5px] lg:text-[44px] lg:leading-12.5 lg:tracking-[-.75px]">
                {t.heroTitle}
              </h1>
              <p className="max-w-155 text-base leading-normal text-on-surface-variant">
                {t.heroDescription}
              </p>
              <div className="flex flex-col gap-2 pt-1 sm:flex-row">
                <a
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-[15px] font-semibold text-on-primary no-underline hover:bg-primary-active md:min-h-12"
                  href="#services"
                >
                  {t.explore}
                  <Icon name="arrow_outward" className="hidden text-lg md:inline-block" />
                </a>
                <a
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-outline-variant bg-control px-5 py-3 text-[15px] font-semibold text-on-surface no-underline hover:bg-primary-container hover:text-secondary-hover-text hover:border-outline-strong md:min-h-12"
                  href="#contact"
                >
                  {t.contact}
                </a>
              </div>
            </div>
            <figure className="m-0 overflow-hidden md:col-span-6 md:rounded-card md:border md:border-outline-variant md:bg-surface-low">
              <img
                className="block aspect-16/10 w-full rounded-xl border border-outline-variant object-cover md:aspect-4/3 md:rounded-none md:border-0"
                src="https://lh3.googleusercontent.com/aida/ALJJyrC2yqjMpv0s6Gop975JZX1Swbjd16aWaOcnMaKSnFlU7gQaMxHLL9IsqFW9SE73NV8HEHsan5V4TV6UX2uTZ_F9LiP2426kLQiAy6vLYKmkGw9YjGU_VEK1jON2nFXWQnUtj5_2MupaubpDR_7yIMfJYUxLL68wBpG7J5_R9Xmcl-aeHTX0x-iMQjYRlPwcox7Jeh06PERcGJEmTFS81fNjN0vSidoRZZQr6yG0EFlI3TefmTdBXFwMcguCep4"
                alt="Freshly printed brochures, business cards, and color sheets"
                width="720"
                height="450"
                fetchPriority="high"
              />
              <figcaption className="hidden items-center justify-between gap-4 border-t border-outline-variant bg-surface px-4 py-3 text-xs leading-4 tracking-[.2px] md:flex">
                <span>{t.heroCaption}</span>
                <span className="font-ethiopic text-accent">{t.heroCaptionAm}</span>
              </figcaption>
            </figure>
          </div>
        </section>
        <section
          className="border-t border-outline-variant bg-surface-low py-12 lg:py-16"
          id="services"
        >
          <div className="mx-auto flex w-[calc(100%-40px)] max-w-300 flex-col gap-8 px-0 md:w-auto md:px-5">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end md:gap-16">
              <Heading title={t.servicesTitle} description={t.servicesDescription} />
              <a
                className="hidden min-h-11 w-fit items-center justify-center gap-2 self-start rounded-full border border-outline-strong bg-surface-elevated px-5 py-2.5 text-[13px] font-semibold leading-4.5 text-secondary-hover-text no-underline hover:bg-primary-container hover:border-outline-strong md:inline-flex"
                href="/category"
              >
                {t.viewAll} <Icon name="arrow_forward" className="text-[18px]" />
              </a>
            </div>
            <div className="grid grid-cols-2 items-stretch gap-4 md:grid-cols-3">
              {t.serviceCards.map((card, i) => (
                <article
                  className={`grid h-full grid-cols-1 overflow-hidden rounded-md border border-outline-variant bg-surface-elevated md:rounded-card ${i === 0 || i === t.serviceCards.length - 1 ? 'col-span-2 md:col-span-1' : 'col-span-1'}`}
                  key={card.slug}
                >
                  <img
                    className="h-44 w-full object-cover md:h-auto md:aspect-4/3"
                    src={serviceImages[i]}
                    alt={card.title}
                    loading="lazy"
                    width="420"
                    height="315"
                  />
                  <div className="flex flex-col justify-between gap-3 p-4">
                    <div className="flex flex-col gap-1">
                      <h3 className="text-lg font-semibold leading-[1.35]">{card.title}</h3>
                      <p className="mt-1 text-sm leading-normal text-on-surface-variant">
                        {card.description}
                      </p>
                    </div>
                    <a
                      className="inline-flex items-center gap-1 text-[13px] font-semibold text-accent no-underline"
                      href="#contact"
                    >
                      {t.exploreShort} <Icon name="arrow_outward" className="text-base" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
            <a
              className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-full border border-outline-strong bg-surface-elevated px-5 py-3 text-[15px] font-semibold text-secondary-hover-text no-underline hover:bg-primary-container hover:border-outline-strong md:hidden"
              href="/category"
            >
              {t.viewAll} <Arrow />
            </a>
          </div>
        </section>
        <section
          className="border-t border-outline-variant bg-surface py-12 lg:py-16"
          id="why-zuma"
        >
          <div className="mx-auto flex w-[calc(100%-40px)] max-w-300 flex-col gap-8 md:w-[calc(100%-48px)]">
            <Heading title={t.whyTitle} description={t.whyDescription} />
            <div className="grid gap-4 sm:grid-cols-2">
              {points.map(({ icon, title, description }) => (
                <article
                  className="flex h-full flex-col gap-2 rounded-xl border border-outline-variant bg-surface-low p-5 md:gap-4 md:rounded-card"
                  key={title}
                >
                  <header className="flex items-center gap-2 md:block">
                    <div className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-on-primary md:mb-4 md:size-11">
                      <Icon name={icon} className="text-[20px]" />
                    </div>
                    <h3 className="text-lg font-semibold leading-[1.35]">{title}</h3>
                  </header>
                  <p className="text-sm leading-normal text-on-surface-variant">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section
          className="border-t border-outline-variant bg-surface-low py-12 lg:py-16"
          id="portfolio"
        >
          <div className="mx-auto flex w-[calc(100%-40px)] max-w-300 flex-col gap-8 px-0 md:w-auto md:px-5">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end md:gap-16">
              <Heading title={t.portfolioTitle} description={t.portfolioDescription} />
              <a
                className="hidden min-h-11 w-fit items-center justify-center gap-2 self-start rounded-full border border-outline-strong bg-surface-elevated px-5 py-2.5 text-[13px] font-semibold text-secondary-hover-text no-underline hover:bg-primary-container hover:border-outline-strong md:inline-flex"
                href="/portfolio"
              >
                {t.viewPortfolio} <Icon name="arrow_forward" className="text-[18px]" />
              </a>
            </div>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {t.portfolioTiles.map((tile, index) => (
                <div
                  className={`flex flex-col gap-2 ${tile.featured ? 'col-span-2' : 'col-span-1'}`}
                  key={tile.label}
                >
                  <div
                    className={`flex flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-placeholder-border bg-surface-elevated p-4 text-center text-xs text-on-surface-variant ${index < 2 ? 'h-56' : 'aspect-4/3'}`}
                  >
                    <div
                      className={
                        tile.featured
                          ? 'grid size-10 place-items-center rounded-full border border-badge-border bg-primary-container'
                          : ''
                      }
                    >
                      <Icon name="add_photo_alternate" className="text-[28px] text-accent" />
                    </div>
                    <span>{tile.placeholder}</span>
                  </div>
                  <strong className="text-[13px] font-semibold leading-[1.35]">{tile.label}</strong>
                </div>
              ))}
            </div>
            <a
              className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-full border border-outline-variant bg-surface-elevated px-5 py-3 text-[15px] font-semibold text-accent no-underline hover:bg-primary-container hover:text-secondary-hover-text hover:border-outline-strong md:hidden"
              href="#contact"
            >
              {t.viewPortfolio} <Arrow />
            </a>
          </div>
        </section>
        <section className="border-t border-outline-variant bg-surface py-12 lg:py-16" id="contact">
          <div className="mx-auto flex w-[calc(100%-40px)] max-w-300 flex-col gap-6 rounded-2xl border border-cta-border bg-primary px-5 py-12 text-on-primary md:mx-5 md:w-auto md:px-9 md:py-9 md:flex-row md:items-center md:justify-between md:rounded-card">
            <div className="flex max-w-155 flex-col gap-2">
              <h2 className="text-[clamp(26px,6vw,32px)] leading-tight tracking-[-.03em] md:text-[22px] md:font-semibold md:leading-7 md:tracking-[-.2px]">
                {t.ctaTitle}
              </h2>
              <p className="mt-2 max-w-155 text-base leading-normal text-accent-95">
                {t.ctaDescription}
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
              <a
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-on-primary px-5 py-3 text-[15px] font-semibold text-primary no-underline hover:bg-on-primary-hover"
                href="#footer-contact"
              >
                {t.contact}
              </a>
              <a
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-on-primary px-5 py-3 text-[15px] font-semibold text-on-primary no-underline hover:bg-primary-hover"
                href="#footer-contact"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  chat
                </span>
                {t.chat}
              </a>
            </div>
          </div>
        </section>
      </main>
      <div id="footer-contact">
        <SiteFooter t={t} variant="stitch" activePage="home" />
      </div>
    </div>
  )
}
