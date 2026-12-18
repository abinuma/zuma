import { useState } from 'react'
import { SiteFooter } from '../../components/layout/SiteFooter'
import { SiteHeader } from '../../components/layout/SiteHeader'
import { homeCopy, portfolioLabels, serviceImages, services } from './home.data'
import type { Language } from '../catalog/types'

const Heading = ({ title, description }: { title: string; description: string }) => (
  <div className="flex max-w-155 flex-col gap-2">
    <h2 className="text-[clamp(26px,6vw,32px)] leading-tight tracking-[-.03em]">{title}</h2>
    <p className="text-sm leading-normal text-[#4a524a]">{description}</p>
  </div>
)
const Arrow = () => (
  <span aria-hidden="true" className="text-lg align-[-1px]">
    →
  </span>
)

export function HomePage() {
  const [lang, setLang] = useState<Language>('en')
  const t = homeCopy[lang]
  const points = [
    ['✦', 'Creative Solutions', 'Ideas shaped into clear, useful printed materials.'],
    [
      '⌁',
      'Attention to Detail',
      "A focus on delivering work that reflects each customer's requirements.",
    ],
    ['◉', 'Customer-Focused Service', 'Helping customers find suitable printing solutions.'],
  ] as const
  return (
    <div
      className={`${lang === 'am' ? 'amharic ' : ''}min-w-80 overflow-x-hidden bg-white text-[#141814]`}
    >
      <SiteHeader lang={lang} setLang={setLang} t={t} page="home" />
      <main>
        <section className="py-9 sm:py-14 lg:py-16" id="home">
          <div className="mx-auto grid w-[calc(100%-40px)] max-w-300 2xl:max-w-[1400px] items-center gap-6 md:w-[calc(100%-48px)] md:grid-cols-2">
            <div className="flex flex-col gap-4">
              <h1 className="max-w-162.5 text-[clamp(32px,8vw,44px)] font-bold leading-[1.14] tracking-[-.04em]">
                {t.heroTitle}
              </h1>
              <p className="max-w-155 text-base leading-normal text-[#4a524a]">
                {t.heroDescription}
              </p>
              <div className="flex flex-col gap-2 pt-1 sm:flex-row">
                <a
                  className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#056408] px-5 py-3 text-[15px] font-semibold text-white no-underline hover:bg-[#003a02]"
                  href="#services"
                >
                  {t.explore}
                </a>
                <a
                  className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[#dfe4df] bg-white px-5 py-3 text-[15px] font-semibold text-[#056408] no-underline hover:bg-[#ebf5eb]"
                  href="#contact"
                >
                  {t.contact}
                </a>
              </div>
            </div>
            <img
              className="block aspect-16/10 w-full rounded-xl border border-[#dfe4df] object-cover"
              src="https://lh3.googleusercontent.com/aida/ALJJyrC2yqjMpv0s6Gop975JZX1Swbjd16aWaOcnMaKSnFlU7gQaMxHLL9IsqFW9SE73NV8HEHsan5V4TV6UX2uTZ_F9LiP2426kLQiAy6vLYKmkGw9YjGU_VEK1jON2nFXWQnUtj5_2MupaubpDR_7yIMfJYUxLL68wBpG7J5_R9Xmcl-aeHTX0x-iMQjYRlPwcox7Jeh06PERcGJEmTFS81fNjN0vSidoRZZQr6yG0EFlI3TefmTdBXFwMcguCep4"
              alt="Freshly printed brochures, business cards, and color sheets"
              width="720"
              height="450"
              fetchPriority="high"
            />
          </div>
        </section>
        <section className="border-t border-[#dfe4df] bg-[#f7f8f7] py-12 lg:py-16" id="services">
          <div className="mx-auto flex w-[calc(100%-40px)] max-w-300 2xl:max-w-[1400px] flex-col gap-8 md:w-[calc(100%-48px)]">
            <Heading title={t.servicesTitle} description={t.servicesDescription} />
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
              {services.map(([title, description], i) => (
                <article
                  className="grid min-h-40 grid-cols-[108px_1fr] overflow-hidden rounded-xl border border-[#dfe4df] bg-white md:grid-cols-1"
                  key={title}
                >
                  <img
                    className="h-full min-h-28 w-full object-cover md:h-44"
                    src={serviceImages[i]}
                    alt={title}
                    loading="lazy"
                    width="420"
                    height="280"
                  />
                  <div className="flex flex-col justify-between gap-3 p-4">
                    <div>
                      <h3 className="text-lg font-semibold leading-[1.35]">{title}</h3>
                      <p className="mt-1 text-sm leading-normal text-[#4a524a]">{description}</p>
                    </div>
                    <a
                      className="text-[13px] font-semibold text-[#056408] no-underline"
                      href="#contact"
                    >
                      {t.explore} <Arrow />
                    </a>
                  </div>
                </article>
              ))}
            </div>
            <a
              className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-lg border border-[#dfe4df] bg-white px-5 py-3 text-[15px] font-semibold text-[#056408] no-underline hover:bg-[#ebf5eb]"
              href="/category"
            >
              {t.viewAll} <Arrow />
            </a>
          </div>
        </section>
        <section className="py-12 lg:py-16" id="why-zuma">
          <div className="mx-auto flex w-[calc(100%-40px)] max-w-300 2xl:max-w-[1400px] flex-col gap-8 md:w-[calc(100%-48px)]">
            <Heading title={t.whyTitle} description={t.whyDescription} />
            <div className="grid gap-4 md:grid-cols-3">
              {points.map(([icon, title, description]) => (
                <article
                  className="flex gap-3 rounded-xl border border-[#dfe4df] bg-white p-5"
                  key={title}
                >
                  <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#ebf5eb] text-xl text-[#056408]">
                    {icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold leading-[1.35]">{title}</h3>
                    <p className="mt-1.5 text-sm leading-normal text-[#4a524a]">{description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="border-t border-[#dfe4df] bg-[#f7f8f7] py-12 lg:py-16" id="portfolio">
          <div className="mx-auto flex w-[calc(100%-40px)] max-w-300 2xl:max-w-[1400px] flex-col gap-8 md:w-[calc(100%-48px)]">
            <Heading title={t.portfolioTitle} description={t.portfolioDescription} />
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {portfolioLabels.map((label) => (
                <div className="flex flex-col gap-2" key={label}>
                  <div className="flex aspect-4/3 flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-[#dfe4df] bg-white p-3 text-center text-xs text-[#4a524a]">
                    <span className="text-[28px] text-[#056408]">▧</span>
                    <span>Zuma Project Photo</span>
                  </div>
                  <strong className="text-[13px] leading-[1.35]">{label}</strong>
                </div>
              ))}
            </div>
            <a
              className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-lg border border-[#dfe4df] bg-white px-5 py-3 text-[15px] font-semibold text-[#056408] no-underline hover:bg-[#ebf5eb]"
              href="#contact"
            >
              {t.viewPortfolio} <Arrow />
            </a>
          </div>
        </section>
        <section className="bg-[#056408] py-12 text-white lg:py-16" id="contact">
          <div className="mx-auto flex w-[calc(100%-40px)] max-w-300 2xl:max-w-[1400px] flex-col gap-6 md:w-[calc(100%-48px)] md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-[clamp(26px,6vw,32px)] leading-tight tracking-[-.03em]">
                {t.ctaTitle}
              </h2>
              <p className="mt-2 max-w-155 text-base leading-normal text-[#caffba]">
                {t.ctaDescription}
              </p>
            </div>
            <a
              className="inline-flex min-h-11 items-center justify-center rounded-lg bg-white px-5 py-3 text-[15px] font-semibold text-[#056408] no-underline"
              href="#footer-contact"
            >
              {t.contact}
            </a>
          </div>
        </section>
      </main>
      <div id="footer-contact">
        <SiteFooter t={t} />
      </div>
    </div>
  )
}
