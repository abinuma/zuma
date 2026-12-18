import { useState } from 'react'
import { SiteFooter } from '../../components/layout/SiteFooter'
import { SiteHeader } from '../../components/layout/SiteHeader'
import {
  aboutCopy,
  capabilities,
  capabilitiesAm,
  reasons,
  reasonsAm,
  values,
  valuesAm,
  workItems,
  workItemsAm,
} from './about.data'
import type { Language } from '../catalog/types'

const Heading = ({ title, description }: { title: string; description?: string }) => (
  <div className="flex max-w-155 flex-col gap-2">
    <h2 className="text-[clamp(26px,6vw,32px)] font-bold leading-tight tracking-[-.03em]">
      {title}
    </h2>
    {description && <p className="text-sm leading-normal text-[#4a524a]">{description}</p>}
  </div>
)
const Arrow = () => <span aria-hidden="true">→</span>

export function AboutPage() {
  const [lang, setLang] = useState<Language>('en')
  const t = aboutCopy[lang]
  const localized = lang === 'am'
  return (
    <div
      className={`${localized ? 'amharic ' : ''}min-w-80 overflow-x-hidden bg-white text-[#141814]`}
    >
      <SiteHeader lang={lang} setLang={setLang} t={t} page="about" />
      <main>
        <section
          className="mx-auto flex w-[calc(100%-40px)] max-w-300 2xl:max-w-[1400px] flex-col gap-7 py-10 sm:py-14 lg:py-16"
          id="about-top"
        >
          <div className="flex max-w-170 flex-col gap-3">
            <span className="self-start rounded-full bg-[#ebf5eb] px-3 py-1 text-xs font-semibold text-[#056408]">
              {t.pageLabel}
            </span>
            <h1 className="text-[clamp(32px,8vw,44px)] font-bold leading-[1.14] tracking-[-.04em]">
              {t.title}
            </h1>
            <p className="max-w-155 text-base leading-6 text-[#4a524a]">{t.introOne}</p>
            <p className="max-w-155 text-base leading-6 text-[#4a524a]">{t.introTwo}</p>
          </div>
          <div className="grid min-h-52 place-items-center rounded-xl border border-dashed border-[#707a6b] bg-[#f7f8f7] p-6 text-center sm:min-h-64">
            <div>
              <div className="mb-2 text-3xl text-[#056408]" aria-hidden="true">
                ▧
              </div>
              <h2 className="text-lg font-semibold">{t.shopPhotoTitle}</h2>
              <p className="mt-1 text-sm text-[#4a524a]">{t.shopPhotoDescription}</p>
            </div>
          </div>
        </section>
        <section className="border-t border-[#dfe4df] bg-[#f7f8f7] py-12 lg:py-16">
          <div className="mx-auto grid w-[calc(100%-40px)] max-w-300 2xl:max-w-[1400px] gap-8 md:grid-cols-2 md:gap-12">
            <div>
              <Heading title={t.storyHeading} />
              <span className="mt-3 inline-flex rounded-full border border-[#dfe4df] bg-white px-3 py-1 text-xs font-medium text-[#4a524a]">
                {t.editableNote}
              </span>
            </div>
            <div className="flex flex-col gap-4 text-base leading-6 text-[#4a524a]">
              <p>{t.storyOne}</p>
              <p>{t.storyTwo}</p>
            </div>
          </div>
        </section>
        <section className="py-12 lg:py-16">
          <div className="mx-auto grid w-[calc(100%-40px)] max-w-300 2xl:max-w-[1400px] gap-4 md:grid-cols-2">
            <article className="rounded-xl border border-[#dfe4df] bg-white p-5">
              <div
                className="mb-4 grid size-10 place-items-center rounded-lg bg-[#ebf5eb] text-xl text-[#056408]"
                aria-hidden="true"
              >
                ⚑
              </div>
              <h2 className="text-xl font-semibold">{t.missionHeading}</h2>
              <p className="mt-2 text-sm leading-6 text-[#4a524a]">{t.missionText}</p>
            </article>
            <article className="rounded-xl border border-[#dfe4df] bg-white p-5">
              <div
                className="mb-4 grid size-10 place-items-center rounded-lg bg-[#ebf5eb] text-xl text-[#056408]"
                aria-hidden="true"
              >
                ◉
              </div>
              <h2 className="text-xl font-semibold">{t.visionHeading}</h2>
              <p className="mt-2 text-sm leading-6 text-[#4a524a]">{t.visionText}</p>
            </article>
          </div>
        </section>
        <section className="border-t border-[#dfe4df] bg-[#f7f8f7] py-12 lg:py-16">
          <div className="mx-auto flex w-[calc(100%-40px)] max-w-300 2xl:max-w-[1400px] flex-col gap-7">
            <Heading title={t.capabilitiesHeading} description={t.capabilitiesDescription} />
            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
              {(localized ? capabilitiesAm : capabilities).map((item) => (
                <article
                  className="flex items-center gap-3 rounded-xl border border-[#dfe4df] bg-white p-4"
                  key={item}
                >
                  <span
                    className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#ebf5eb] text-[#056408]"
                    aria-hidden="true"
                  >
                    ✓
                  </span>
                  <h3 className="text-sm font-semibold">{item}</h3>
                </article>
              ))}
            </div>
            <a
              className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-lg border border-[#dfe4df] bg-white px-5 py-3 text-[15px] font-semibold text-[#056408] no-underline hover:bg-[#ebf5eb]"
              href="/catalog"
            >
              {t.exploreServices} <Arrow />
            </a>
          </div>
        </section>
        <section className="py-12 lg:py-16">
          <div className="mx-auto flex w-[calc(100%-40px)] max-w-300 2xl:max-w-[1400px] flex-col gap-7">
            <Heading title={t.valuesHeading} description={t.valuesDescription} />
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {values.map(([title, description], i) => (
                <article className="rounded-xl border border-[#dfe4df] bg-white p-5" key={title}>
                  <span className="text-xl text-[#056408]" aria-hidden="true">
                    {['✦', '⌁', '◉', '✓', '◌'][i]}
                  </span>
                  <h3 className="mt-3 text-base font-semibold">
                    {localized ? valuesAm[i] : title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-5 text-[#4a524a]">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="border-t border-[#dfe4df] bg-[#f7f8f7] py-12 lg:py-16">
          <div className="mx-auto flex w-[calc(100%-40px)] max-w-300 2xl:max-w-[1400px] flex-col gap-7">
            <Heading title={t.workHeading} description={t.workDescription} />
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {(localized ? workItemsAm : workItems).map((item) => (
                <div className="flex flex-col gap-2" key={item}>
                  <div className="grid aspect-4/3 place-items-center rounded-xl border border-dashed border-[#dfe4df] bg-white p-3 text-center text-xs text-[#4a524a]">
                    <span className="text-3xl text-[#056408]" aria-hidden="true">
                      ▧
                    </span>
                    <span>Zuma Project Photo</span>
                  </div>
                  <strong className="text-[13px] leading-[1.35]">{item}</strong>
                </div>
              ))}
            </div>
            <a
              className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-lg border border-[#dfe4df] bg-white px-5 py-3 text-[15px] font-semibold text-[#056408] no-underline hover:bg-[#ebf5eb]"
              href="/portfolio"
            >
              {t.explorePortfolio} <Arrow />
            </a>
          </div>
        </section>
        <section className="py-12 lg:py-16">
          <div className="mx-auto flex w-[calc(100%-40px)] max-w-300 2xl:max-w-[1400px] flex-col gap-7">
            <Heading title={t.whyHeading} />
            <ul className="grid gap-3 md:grid-cols-2">
              {(localized ? reasonsAm : reasons).map((reason) => (
                <li
                  className="flex gap-3 rounded-xl border border-[#dfe4df] bg-white p-4 text-sm leading-5 text-[#4a524a]"
                  key={reason}
                >
                  <span className="text-lg font-bold text-[#056408]" aria-hidden="true">
                    ✓
                  </span>
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="bg-[#056408] py-12 text-white lg:py-16" id="contact">
          <div className="mx-auto flex w-[calc(100%-40px)] max-w-300 2xl:max-w-[1400px] flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-[clamp(26px,6vw,32px)] font-bold leading-tight tracking-[-.03em]">
                {t.ctaHeading}
              </h2>
              <p className="mt-2 max-w-155 text-base leading-6 text-[#caffba]">
                {t.ctaDescription}
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <a
                className="inline-flex min-h-11 items-center justify-center rounded-lg bg-white px-5 py-3 text-[15px] font-semibold text-[#056408] no-underline"
                href="#footer-contact"
              >
                {t.contact}
              </a>
              <a
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[#9ff88d] px-5 py-3 text-[15px] font-semibold text-white no-underline hover:bg-[#005303]"
                href="#footer-contact"
              >
                <span aria-hidden="true">◌</span>
                {t.whatsapp}
              </a>
            </div>
          </div>
        </section>
      </main>
      <div id="footer-contact">
        <SiteFooter t={t} />
      </div>
    </div>
  )
}
