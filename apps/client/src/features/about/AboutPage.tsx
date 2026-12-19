import { SiteFooter } from '../../components/layout/SiteFooter'
import { SiteHeader } from '../../components/layout/SiteHeader'
import { useLanguage } from '../../lib/useLanguage'
import {
  aboutCopy,
  capabilities,
  capabilitiesAm,
  reasons,
  reasonsAm,
  values,
  valuesAm,
  valuesDescriptionAm,
  workItems,
  workItemsAm,
} from './about.data'

const Heading = ({ title, description }: { title: string; description?: string }) => (
  <div className="flex max-w-prose flex-col gap-2">
    <h2 className="text-[26px] font-bold leading-8 tracking-[-.25px] md:text-[32px] md:leading-9.5 md:tracking-[-.4px]">
      {title}
    </h2>
    {description && <p className="text-sm leading-5.25 text-on-surface-variant">{description}</p>}
  </div>
)

const Icon = ({ children, className = '' }: { children: string; className?: string }) => (
  <span className={`material-symbols-outlined ${className}`} aria-hidden="true">
    {children}
  </span>
)
const Container = ({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) => (
  <div className={`mx-auto w-full max-w-300 px-5 2xl:max-w-360 2xl:px-12 ${className}`}>
    {children}
  </div>
)
const Section = ({
  children,
  className = '',
  id,
}: {
  children: React.ReactNode
  className?: string
  id?: string
}) => (
  <section
    className={`border-b border-outline-variant py-9 md:py-12 lg:py-16 ${className}`}
    id={id}
  >
    {children}
  </section>
)

export function AboutPage() {
  const [lang, setLang] = useLanguage()
  const t = aboutCopy[lang]
  const localized = lang === 'am'
  const localizedValues = localized ? valuesAm : values
  const localizedCapabilities = localized ? capabilitiesAm : capabilities
  const localizedReasons = localized ? reasonsAm : reasons
  const localizedWork = localized ? workItemsAm : workItems

  return (
    <div
      className={`${localized ? 'amharic ' : ''}min-w-80 overflow-x-hidden bg-surface text-on-surface`}
    >
      <SiteHeader lang={lang} setLang={setLang} t={t} page="about" variant="stitch" />
      <main>
        <section
          className="border-b border-outline-variant pb-9 pt-6 md:py-12 lg:py-16"
          id="about-top"
        >
          <Container className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
            <div className="flex flex-col gap-4 md:col-span-6">
              <h1 className="text-[32px] font-bold leading-9.5 tracking-[-.5px] md:text-[44px] md:leading-12.5 md:tracking-[-.75px]">
                {t.title}
              </h1>
              <p className="max-w-prose text-pretty text-base leading-6 text-on-surface-variant">
                {t.introOne}
              </p>
              <p className="max-w-prose text-sm leading-5.25 text-on-surface-variant">
                {t.introTwo}
              </p>
            </div>
            <div className="grid aspect-16/10 place-items-center gap-2 rounded-2xl border border-dashed border-placeholder-border bg-surface-low p-6 text-center md:col-span-6 md:aspect-4/3">
              <div>
                <div className="mx-auto mb-2 grid size-12 place-items-center rounded-full bg-primary-container text-accent">
                  <Icon className="text-2xl">add_photo_alternate</Icon>
                </div>
                <h2 className="text-[13px] font-semibold leading-4.5">{t.shopPhotoTitle}</h2>
                <p className="mx-auto mt-1 max-w-xs text-sm leading-5.25 text-on-surface-variant">
                  {t.shopPhotoDescription}
                </p>
              </div>
            </div>
          </Container>
        </section>
        <Section className="bg-surface-low">
          <Container className="grid items-start gap-6 md:grid-cols-12">
            <div className="md:col-span-4">
              <Heading title={t.storyHeading} />
              <span className="mt-3 block text-[12px] font-medium leading-4 tracking-[.2px] text-accent">
                {t.editableNote}
              </span>
            </div>
            <div className="flex max-w-prose flex-col gap-4 rounded-2xl border border-outline-variant bg-surface p-5 md:col-span-8 md:max-w-none md:p-6">
              <p className="text-base leading-6 text-on-surface-variant">{t.storyOne}</p>
              <p className="text-sm leading-5.25 text-on-surface-variant">{t.storyTwo}</p>
            </div>
          </Container>
        </Section>
        <Section>
          <Container className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 lg:gap-5">
            <article className="flex h-full flex-col gap-4 rounded-2xl border border-outline-variant bg-surface-low p-5 lg:p-6">
              <div className="grid size-11 place-items-center rounded-full bg-primary text-on-primary">
                <Icon className="text-xl">flag</Icon>
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="text-[22px] font-semibold leading-7 tracking-[-.2px]">
                  {t.missionHeading}
                </h2>
                <p className="text-sm leading-5.25 text-on-surface-variant">{t.missionText}</p>
              </div>
            </article>
            <article className="flex h-full flex-col gap-4 rounded-2xl border border-outline-variant bg-surface-low p-5 lg:p-6">
              <div className="grid size-11 place-items-center rounded-full bg-primary text-on-primary">
                <Icon className="text-xl">visibility</Icon>
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="text-[22px] font-semibold leading-7 tracking-[-.2px]">
                  {t.visionHeading}
                </h2>
                <p className="text-sm leading-5.25 text-on-surface-variant">{t.visionText}</p>
              </div>
            </article>
          </Container>
        </Section>
        <Section className="bg-surface-low" id="services">
          <Container className="flex flex-col gap-5">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <Heading title={t.capabilitiesHeading} description={t.capabilitiesDescription} />
              <ServicesButton label={t.exploreServices} className="hidden md:inline-flex" />
            </div>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {localizedCapabilities.map((item, index) => (
                <a
                  className="flex items-center gap-2 rounded-xl border border-outline-variant bg-surface p-4 text-on-surface no-underline transition-colors hover:border-outline-strong"
                  href={`/category?category=${['apparel', 'business', 'large-format', 'stickers', 'certificates', 'design'][index]}`}
                  key={item}
                >
                  <Icon className="text-xl text-accent">
                    {
                      ['checkroom', 'badge', 'aspect_ratio', 'sell', 'workspace_premium', 'draw'][
                        index
                      ]
                    }
                  </Icon>
                  <span className="text-[13px] font-semibold leading-4.5">{item}</span>
                </a>
              ))}
            </div>
            <ServicesButton label={t.exploreServices} className="md:hidden" />
          </Container>
        </Section>
        <Section>
          <Container className="flex flex-col gap-5">
            <Heading
              title={t.valuesHeading}
              description={localized ? valuesDescriptionAm : t.valuesDescription}
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
              {localizedValues.map((value, index) => {
                const [title, description] = value
                return (
                  <article
                    className={`flex flex-col gap-1 rounded-2xl border border-outline-variant bg-surface-low p-5 ${index < 3 ? 'lg:col-span-2' : 'lg:col-span-3'} ${index === 4 ? 'sm:col-span-2' : ''}`}
                    key={title}
                  >
                    <h3 className="text-lg font-semibold leading-6">{title}</h3>
                    <p className="text-sm leading-5.25 text-on-surface-variant">{description}</p>
                  </article>
                )
              })}
            </div>
          </Container>
        </Section>
        <Section className="bg-surface-low" id="portfolio">
          <Container className="flex flex-col gap-5">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <Heading title={t.workHeading} description={t.workDescription} />
              <ServicesButton
                label={t.explorePortfolio}
                href="/portfolio"
                className="hidden md:inline-flex"
              />
            </div>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {localizedWork.map((item) => (
                <div
                  className="flex aspect-4/3 flex-col items-center justify-center gap-1 rounded-2xl border border-dashed border-placeholder-border bg-surface p-4 text-center"
                  key={item}
                >
                  <Icon className="text-2xl text-accent">add_photo_alternate</Icon>
                  <span className="text-[12px] leading-4 tracking-[.2px] text-on-surface-variant">
                    {item}
                  </span>
                </div>
              ))}
            </div>
            <ServicesButton label={t.explorePortfolio} href="/portfolio" className="md:hidden" />
          </Container>
        </Section>
        <Section>
          <Container className="flex flex-col gap-5">
            <Heading title={t.whyHeading} />
            <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-4 lg:gap-5">
              {localizedReasons.map((reason) => (
                <li
                  className="flex items-start gap-2 text-base leading-6 text-on-surface-variant"
                  key={reason}
                >
                  <Icon className="mt-1 shrink-0 text-xl text-accent">check_circle</Icon>
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
        <section className="bg-surface py-9 md:py-12 lg:py-16" id="contact">
          <Container>
            <div className="flex flex-col gap-5 rounded-2xl border border-cta-border bg-primary p-6 md:flex-row md:items-center md:justify-between md:p-9 lg:p-12">
              <div className="flex max-w-prose flex-col gap-2 md:max-w-md lg:max-w-lg">
                <h2 className="text-[26px] font-bold leading-8 text-on-primary md:text-[22px] md:leading-7 lg:text-[32px] lg:leading-9.5">
                  {t.ctaHeading}
                </h2>
                <p className="text-base leading-6 text-accent-95 md:text-sm md:leading-5.25 lg:text-base lg:leading-6">
                  {t.ctaDescription}
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
                <a
                  className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-full bg-on-primary px-5 py-3 text-[15px] font-semibold text-primary no-underline hover:bg-on-primary-hover"
                  href="/contact"
                >
                  {t.contact}
                </a>
                <a
                  className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-on-primary px-5 py-3 text-[15px] font-semibold text-on-primary no-underline hover:bg-primary-hover"
                  href="/contact"
                >
                  <Icon className="text-lg">chat</Icon>
                  {t.whatsapp}
                </a>
              </div>
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter t={t} variant="stitch" activePage="about" />
    </div>
  )
}

function ServicesButton({
  label,
  href = '/catalog',
  className = '',
}: {
  label: string
  href?: string
  className?: string
}) {
  return (
    <a
      className={`min-h-11 items-center justify-center gap-2 self-start rounded-full border border-outline-strong bg-surface-elevated px-5 py-2.5 text-[13px] font-semibold text-secondary-hover-text no-underline hover:bg-primary-container hover:border-outline-strong ${className}`}
      href={href}
    >
      {label}
      <Icon className="text-lg">arrow_forward</Icon>
    </a>
  )
}
