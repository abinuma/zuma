import { useEffect, useState } from 'react'
import { SiteFooter } from '../../components/layout/SiteFooter'
import { SiteHeader } from '../../components/layout/SiteHeader'
import { homeCopy } from '../home/home.data'
import {
  portfolioCategories,
  portfolioCopy,
  portfolioProjects,
  type PortfolioProject,
} from './portfolio.data'
import type { Language } from '../catalog/types'

export function PortfolioPage() {
  const [lang, setLang] = useState<Language>('en')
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
      className={`${lang === 'am' ? 'amharic ' : ''}min-w-80 overflow-x-hidden bg-white text-on-surface`}
    >
      <SiteHeader lang={lang} setLang={setLang} t={navCopy} page="portfolio" />
      <main id="portfolio-top">
        <section className="border-b border-outline-variant bg-white py-9 sm:py-12 lg:py-16">
          <div className="mx-auto flex w-[calc(100%-40px)] max-w-300 2xl:max-w-350 flex-col gap-4 md:w-[calc(100%-48px)]">
            <span className="inline-flex items-center gap-2 self-start rounded-full bg-primary-container px-3 py-1.5 text-xs font-semibold text-on-primary-container">
              ▧ {t.pageLabel}
            </span>
            <h1 className="max-w-175 text-[clamp(32px,8vw,44px)] font-bold leading-[1.14] tracking-[-.04em]">
              {t.title}
            </h1>
            <p className="max-w-155 text-base leading-normal text-on-surface-variant">{t.intro}</p>
          </div>
        </section>
        <section
          aria-label="Filter portfolio by category"
          className="border-b border-outline-variant bg-surface-low py-4"
        >
          <div className="mx-auto flex w-[calc(100%-40px)] max-w-300 2xl:max-w-350 flex-col gap-2 md:w-[calc(100%-48px)]">
            <div
              className="flex items-center gap-2 overflow-x-auto pb-1"
              role="tablist"
              aria-label="Project categories"
            >
              <button
                type="button"
                role="tab"
                aria-selected={category === 'all'}
                onClick={() => setCategory('all')}
                className={`min-h-10 shrink-0 rounded-full border px-4 text-sm font-semibold ${category === 'all' ? 'border-primary bg-primary text-white' : 'border-outline-variant bg-white text-on-surface-variant'}`}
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
                  className={`min-h-10 shrink-0 rounded-full border px-4 text-sm font-semibold ${category === item.id ? 'border-primary bg-primary text-white' : 'border-outline-variant bg-white text-on-surface-variant'}`}
                >
                  {item[lang]}
                </button>
              ))}
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs text-on-surface-variant">
                {t.projectsCount(visibleProjects.length)}
              </span>
              {category !== 'all' && (
                <button
                  type="button"
                  onClick={() => setCategory('all')}
                  className="inline-flex min-h-9 items-center gap-1 text-xs font-semibold text-primary"
                >
                  ↶ {t.showAllProjects}
                </button>
              )}
            </div>
          </div>
        </section>
        <section className="bg-surface-low py-9 sm:py-12 lg:py-16">
          <div className="mx-auto w-[calc(100%-40px)] max-w-300 2xl:max-w-350 md:w-[calc(100%-48px)]">
            <div className="grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
              {visibleProjects.map((project) => (
                <article
                  key={project.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-outline-variant bg-white"
                >
                  <button
                    type="button"
                    onClick={() => openProject(project)}
                    className="group flex aspect-4/3 flex-col items-center justify-center gap-2 border-0 border-b border-dashed border-outline-variant bg-surface-low p-5 text-center hover:bg-primary-container focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                    aria-label={`${t.viewProject}: ${project.title[lang]}`}
                  >
                    <span className="grid size-14 place-items-center rounded-full bg-primary-container text-2xl text-primary">
                      ▧
                    </span>
                    <span className="text-sm font-semibold">{t.projectPhoto}</span>
                    <span className="text-xs text-on-surface-variant">{project.imageCount} photos</span>
                  </button>
                  <div className="flex flex-1 flex-col gap-3 p-4">
                    <div>
                      <span className="text-xs font-semibold text-primary">
                        {portfolioCategories.find((item) => item.id === project.category)?.[lang]}
                      </span>
                      <h2 className="mt-1 text-lg font-semibold leading-tight">
                        {project.title[lang]}
                      </h2>
                      <p className="mt-1.5 text-sm leading-normal text-on-surface-variant">
                        {project.description[lang]}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => openProject(project)}
                      className="self-start text-sm font-semibold text-primary"
                    >
                      {t.viewProject} <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="contact" className="border-t border-outline-variant bg-white py-9 sm:py-12 lg:py-16">
          <div className="mx-auto w-[calc(100%-40px)] max-w-300 2xl:max-w-350 md:w-[calc(100%-48px)]">
            <div className="flex flex-col gap-6 rounded-2xl bg-primary p-6 text-white sm:p-8 md:flex-row md:items-center md:justify-between">
              <div className="max-w-155">
                <h2 className="text-[clamp(26px,6vw,32px)] font-bold leading-tight tracking-[-.03em]">
                  {t.ctaTitle}
                </h2>
                <p className="mt-2 text-base leading-normal text-primary-95">{t.ctaDescription}</p>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row">
                <a
                  href="#footer-contact"
                  className="inline-flex min-h-12 items-center justify-center rounded-lg bg-white px-5 py-3 text-[15px] font-semibold text-primary no-underline"
                >
                  {t.contact}
                </a>
                <a
                  href="#footer-contact"
                  className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white px-5 py-3 text-[15px] font-semibold text-white no-underline"
                >
                  ◌ {t.whatsapp}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <div id="footer-contact">
        <SiteFooter t={navCopy} />
      </div>
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
          className="fixed inset-0 z-50 flex flex-col bg-white"
        >
          <div className="flex h-16 shrink-0 items-center justify-between gap-2 border-b border-outline-variant px-5">
            <span className="rounded-full bg-primary-container px-3 py-1 text-xs font-semibold text-on-primary-container">
              {portfolioCategories.find((item) => item.id === selected.category)?.[lang]}
            </span>
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label={t.closePreview}
              className="grid size-11 place-items-center rounded-full border border-outline-variant bg-surface-low text-xl"
            >
              ×
            </button>
          </div>
          <div className="mx-auto flex w-full max-w-225 flex-1 flex-col gap-5 overflow-y-auto px-5 py-8">
            <div className="flex aspect-4/3 flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-outline-variant bg-surface-low p-6 text-center">
              <span className="grid size-14 place-items-center rounded-full bg-primary-container text-2xl text-primary">
                ▧
              </span>
              <p className="font-semibold">{t.projectImage(imageIndex + 1, selected.imageCount)}</p>
              <p className="max-w-sm text-sm text-on-surface-variant">{t.replaceNote}</p>
            </div>
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                disabled={imageIndex === 0}
                onClick={() => setImageIndex((value) => value - 1)}
                className="min-h-11 rounded-lg border border-outline-variant bg-surface-low px-4 text-sm font-semibold disabled:opacity-50"
              >
                ← {t.previous}
              </button>
              <span className="text-xs text-on-surface-variant">
                {imageIndex + 1} / {selected.imageCount}
              </span>
              <button
                type="button"
                disabled={imageIndex === selected.imageCount - 1}
                onClick={() => setImageIndex((value) => value + 1)}
                className="min-h-11 rounded-lg border border-outline-variant bg-surface-low px-4 text-sm font-semibold disabled:opacity-50"
              >
                {t.next} →
              </button>
            </div>
            <div className="border-t border-outline-variant pt-5">
              <h2
                id="portfolio-modal-title"
                className="text-[clamp(26px,6vw,32px)] font-bold leading-tight"
              >
                {selected.title[lang]}
              </h2>
              <p className="mt-2 text-base leading-normal text-on-surface-variant">
                {selected.description[lang]}
              </p>
              <a
                href="#footer-contact"
                onClick={() => setSelected(null)}
                className="mt-5 inline-flex min-h-12 items-center justify-center rounded-lg bg-primary px-5 py-3 text-[15px] font-semibold text-white no-underline"
              >
                ◌ {t.askSimilar}
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
