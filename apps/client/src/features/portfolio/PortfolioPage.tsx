import { useEffect, useState } from 'react'
import { SiteFooter } from '../../components/layout/SiteFooter'
import { SiteHeader } from '../../components/layout/SiteHeader'
import { useLanguage } from '../../lib/useLanguage'
import { homeCopy } from '../home/home.data'
import {
  portfolioCategories,
  portfolioCopy,
  portfolioProjects,
  type PortfolioProject,
} from './portfolio.data'

export function PortfolioPage() {
  const [lang, setLang] = useLanguage()
  const [category, setCategory] = useState<'all' | PortfolioProject['category']>('all')
  const [selected, setSelected] = useState<PortfolioProject | null>(null)
  const [imageIndex, setImageIndex] = useState(0)
  const t = portfolioCopy[lang]
  const navCopy = homeCopy[lang]
  const visibleProjects =
    category === 'all'
      ? portfolioProjects
      : portfolioProjects.filter((item) => item.category === category)

  useEffect(() => {
    if (!selected) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [selected])

  const openProject = (project: PortfolioProject) => {
    setSelected(project)
    setImageIndex(0)
  }

  return (
    <div
      className={`${lang === 'am' ? 'amharic ' : ''}min-w-80 overflow-x-hidden bg-surface text-on-surface`}
    >
      <SiteHeader lang={lang} setLang={setLang} t={navCopy} page="portfolio" variant="stitch" />
      <main id="portfolio-top">
        <section className="border-b border-outline-variant bg-surface pt-6 pb-5 lg:py-12">
          <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-4 px-5 2xl:max-w-[1440px] 2xl:px-12">
            <span className="inline-flex items-center gap-2 self-start rounded-full bg-primary-container px-3 py-1.5 text-xs font-medium text-on-primary-container">
              <span className="material-symbols-outlined text-base text-primary" aria-hidden="true">photo_library</span>{t.pageLabel}
            </span>
            <h1 className="text-[32px] font-bold leading-[38px] tracking-[-.5px] text-balance md:text-[44px] md:leading-[50px] md:tracking-[-.75px]">
              {t.title}
            </h1>
            <p className="max-w-prose text-base leading-6 text-pretty text-on-surface-variant">{t.intro}</p>
          </div>
        </section>
        <section
          aria-label="Filter portfolio by category"
          className="border-b border-outline-variant bg-surface-low py-4"
        >
          <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-2 px-5 2xl:max-w-[1440px] 2xl:px-12">
            <div
              className="flex items-center gap-2 overflow-x-auto pb-1 md:flex-wrap md:overflow-visible md:pb-0"
              role="tablist"
              aria-label="Project categories"
            >
              <button
                type="button"
                role="tab"
                aria-selected={category === 'all'}
                onClick={() => setCategory('all')}
                className={`min-h-10 shrink-0 rounded-full border border-outline-variant px-4 py-2 text-[13px] font-semibold leading-[18px] ${category === 'all' ? 'bg-primary text-on-primary' : 'bg-surface text-on-surface hover:bg-primary-container hover:text-secondary-hover-text hover:border-outline-strong hover:border-outline-strong'}`}
              >
                {t.allProjects}
              </button>
              {portfolioCategories.map((item) => (
                <button
                  type="button"
                  role="tab"
                  aria-selected={category === item.id}
                  onClick={() => setCategory(item.id)}
                  key={item.id}
                  className={`min-h-10 shrink-0 rounded-full border border-outline-variant px-4 py-2 text-[13px] font-semibold leading-[18px] ${category === item.id ? 'bg-primary text-on-primary' : 'bg-surface text-on-surface hover:bg-primary-container hover:text-secondary-hover-text hover:border-outline-strong hover:border-outline-strong'}`}
                >
                  {item[lang]}
                </button>
              ))}
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium leading-4 tracking-[.2px] text-on-surface-variant">
                {t.projectsCount(visibleProjects.length)}
              </span>
              {category !== 'all' && (
                <button
                  type="button"
                  onClick={() => setCategory('all')}
                  className="inline-flex min-h-9 items-center gap-1 text-xs font-medium leading-4 tracking-[.2px] text-primary hover:text-primary-hover"
                >
                  <span className="material-symbols-outlined text-base" aria-hidden="true">filter_alt_off</span>{t.showAllProjects}
                </button>
              )}
            </div>
          </div>
        </section>
        <section className="bg-surface-low py-9 md:py-12 lg:py-16">
          <div className="mx-auto w-full max-w-[1200px] px-5 2xl:max-w-[1440px] 2xl:px-12">
            <div className="grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
              {visibleProjects.map((project) => (
                <button
                  type="button"
                  onClick={() => openProject(project)}
                  key={project.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-outline-variant bg-surface text-left"
                >
                  <div className="flex aspect-4/3 flex-col items-center justify-center gap-1 border-b border-dashed border-placeholder-border bg-surface-low p-4 text-center">
                    <span className="grid size-11 place-items-center rounded-full bg-primary-container text-primary"><span className="material-symbols-outlined text-[22px]" aria-hidden="true">add_photo_alternate</span></span>
                    <span className="text-xs leading-4 text-on-surface-variant">{t.projectPhoto}</span>
                    <span className="font-mono text-xs leading-4 text-primary">{project.imageCount} photos</span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-2 p-4">
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-medium leading-4 tracking-[.2px] text-primary">
                        {portfolioCategories.find((item) => item.id === project.category)?.[lang]}
                      </span>
                      <h2 className="text-lg font-semibold leading-6">
                        {project.title[lang]}
                      </h2>
                      <p className="text-sm leading-[21px] text-on-surface-variant">
                        {project.description[lang]}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 pt-1 text-[13px] font-semibold leading-[18px] text-primary">{t.viewProject}<span className="material-symbols-outlined text-base" aria-hidden="true">open_in_full</span></span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
        <section id="contact" className="border-t border-outline-variant bg-surface py-9 md:py-12 lg:py-16">
          <div className="mx-auto w-full max-w-[1200px] px-5 2xl:max-w-[1440px] 2xl:px-12">
            <div className="flex flex-col gap-5 rounded-2xl border border-cta-border bg-primary p-6 text-on-primary md:p-9 lg:p-12 md:flex-row md:items-center md:justify-between">
              <div className="max-w-prose md:max-w-md lg:max-w-lg">
                <h2 className="text-[26px] font-bold leading-[32px] tracking-[-.25px] md:text-[22px] md:font-semibold md:leading-7 md:tracking-[-.2px] lg:text-[32px] lg:font-bold lg:leading-[38px] lg:tracking-[-.4px]">
                  {t.ctaTitle}
                </h2>
                <p className="mt-2 text-base leading-6 text-primary-95 md:text-sm md:leading-[21px] lg:text-base lg:leading-6">{t.ctaDescription}</p>
              </div>
              <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
                <a
                  href="#footer-contact"
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-on-primary px-5 py-3 text-[15px] font-semibold text-primary no-underline hover:bg-on-primary-hover hover:text-primary"
                >
                  {t.contact}
                </a>
                <a
                  href="#footer-contact"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-on-primary px-5 py-3 text-[15px] font-semibold text-on-primary no-underline hover:bg-primary-hover"
                >
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">chat</span>{t.whatsapp}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <div id="footer-contact">
        <SiteFooter t={navCopy} variant="stitch" activePage="portfolio" />
      </div>
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
          className="fixed inset-0 z-50 flex flex-col bg-surface-elevated"
        >
          <div className="flex h-16 shrink-0 items-center justify-between gap-2 border-b border-outline-variant px-5">
            <span className="rounded-full bg-primary-container px-3 py-1 text-xs font-semibold text-on-primary-container">
              {portfolioCategories.find((item) => item.id === selected.category)?.[lang]}
            </span>
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label={t.closePreview}
              className="grid size-11 place-items-center rounded-full border border-outline-variant bg-surface-low"
            >
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">close</span>
            </button>
          </div>
          <div className="mx-auto flex w-full max-w-full flex-1 flex-col gap-5 overflow-y-auto px-5 py-6 md:max-w-[680px] lg:max-w-[760px] 2xl:max-w-[920px]">
            <div className="flex aspect-4/3 flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-placeholder-border bg-surface-low p-6 text-center">
              <span className="grid size-14 place-items-center rounded-full bg-primary-container text-primary"><span className="material-symbols-outlined text-[28px]" aria-hidden="true">add_photo_alternate</span></span>
              <p className="text-lg font-semibold leading-6">{selected.title[lang]} — {imageIndex + 1} / {selected.imageCount}</p>
              <p className="max-w-sm text-sm leading-[21px] text-on-surface-variant">{t.replaceNote}</p>
            </div>
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setImageIndex((value) => (value - 1 + selected.imageCount) % selected.imageCount)}
                className="inline-flex min-h-11 items-center gap-1 rounded-full border border-outline-variant bg-control px-4 py-2 text-[13px] font-semibold leading-[18px] hover:bg-primary-container hover:text-secondary-hover-text hover:border-outline-strong"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">chevron_left</span>{t.previous}
              </button>
              <span className="font-mono text-[13px] font-medium leading-[18px] text-on-surface-variant">
                {imageIndex + 1} / {selected.imageCount}
              </span>
              <button
                type="button"
                onClick={() => setImageIndex((value) => (value + 1) % selected.imageCount)}
                className="inline-flex min-h-11 items-center gap-1 rounded-full border border-outline-variant bg-control px-4 py-2 text-[13px] font-semibold leading-[18px] hover:bg-primary-container hover:text-secondary-hover-text hover:border-outline-strong"
              >
                {t.next}<span className="material-symbols-outlined text-lg" aria-hidden="true">chevron_right</span>
              </button>
            </div>
            <div className="border-t border-outline-variant pt-5">
              <h2
                id="portfolio-modal-title"
                className="text-[26px] font-bold leading-[32px] tracking-[-.25px] md:text-[22px] md:font-semibold md:leading-7 md:tracking-[-.2px]"
              >
                {selected.title[lang]}
              </h2>
              <p className="mt-2 text-base leading-6 text-on-surface-variant">
                {selected.description[lang]}
              </p>
              <a
                href="#footer-contact"
                onClick={() => setSelected(null)}
                className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-[15px] font-semibold text-on-primary no-underline hover:bg-primary-hover"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">chat</span>{t.askSimilar}
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}






