import { useEffect, useState } from 'react'

import {
  FaGithub,
  FaLaravel,
  FaDatabase,
  FaCss3Alt,
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
} from 'react-icons/fa'

import { SiPhp } from 'react-icons/si'
import { useLanguage } from '../context/LanguageContext'

function Projects() {
  const [selectedImageIndex, setSelectedImageIndex] = useState(null)
  const { t } = useLanguage()

  const mainProject = {
    id: 'etudilog',
    image: '/projects/etudilog-accueil.png',
    category: t('projects.etudilog.category'),
    title: t('projects.etudilog.title'),
    description: t('projects.etudilog.description'),
    technologies: [
      { name: 'Laravel', icon: FaLaravel },
      { name: 'PHP', icon: SiPhp },
      { name: 'PostgreSQL', icon: FaDatabase },
      { name: 'Tailwind CSS', icon: FaCss3Alt },
    ],
    github: 'https://github.com/Shadow-Edm/EtudiLog_Douala',
  }

  const screenshots = [
    {
      id: 'accueil',
      image: '/projects/etudilog-accueil.png',
      title: t('projects.screenshots.accueil.title'),
      description: t('projects.screenshots.accueil.description'),
    },
    {
      id: 'logements',
      image: '/projects/etudilog-logements.png',
      title: t('projects.screenshots.logements.title'),
      description: t('projects.screenshots.logements.description'),
    },
    {
      id: 'apropos',
      image: '/projects/etudilog-apropos.png',
      title: t('projects.screenshots.apropos.title'),
      description: t('projects.screenshots.apropos.description'),
    },
  ]

  const openLightbox = (index) => setSelectedImageIndex(index)
  const closeLightbox = () => setSelectedImageIndex(null)

  const showPreviousImage = () => {
    setSelectedImageIndex((currentIndex) => {
      if (currentIndex === null) return null
      return currentIndex === 0 ? screenshots.length - 1 : currentIndex - 1
    })
  }

  const showNextImage = () => {
    setSelectedImageIndex((currentIndex) => {
      if (currentIndex === null) return null
      return currentIndex === screenshots.length - 1 ? 0 : currentIndex + 1
    })
  }

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (selectedImageIndex === null) return
      if (event.key === 'Escape') setSelectedImageIndex(null)
      if (event.key === 'ArrowLeft') {
        setSelectedImageIndex((currentIndex) => {
          if (currentIndex === null) return null
          return currentIndex === 0 ? screenshots.length - 1 : currentIndex - 1
        })
      }
      if (event.key === 'ArrowRight') {
        setSelectedImageIndex((currentIndex) => {
          if (currentIndex === null) return null
          return currentIndex === screenshots.length - 1 ? 0 : currentIndex + 1
        })
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedImageIndex, screenshots.length])

  useEffect(() => {
    if (selectedImageIndex !== null) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [selectedImageIndex])

  return (
    <>
      <section
        id="projets"
        className="bg-white px-6 py-24 dark:bg-slate-950 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-16 max-w-3xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              {t('projects.eyebrow')}
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              {t('projects.title')}
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
              {t('projects.description')}
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-sm dark:border-slate-800 dark:bg-slate-900">

            <button
              type="button"
              onClick={() => openLightbox(0)}
              className="group relative block w-full cursor-zoom-in overflow-hidden bg-slate-900 text-left"
              aria-label={`${t('projects.zoomButton')} ${mainProject.title}`}
            >
              <img
                src={mainProject.image}
                alt={mainProject.title}
                className="h-auto w-full object-cover object-top transition duration-700 group-hover:scale-[1.01]"
              />
              <div className="absolute left-5 top-5">
                <span className="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-lg">
                  {t('projects.mainBadge')}
                </span>
              </div>
              <div className="absolute bottom-5 right-5 rounded-lg bg-black/60 px-4 py-2 text-sm font-medium text-white opacity-0 backdrop-blur-sm transition duration-300 group-hover:opacity-100">
                {t('projects.zoomHint')}
              </div>
            </button>

            <div className="p-8 lg:p-10">
              <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
                <div>
                  <div className="mb-3 flex items-center gap-3">
                    <span className="text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                      {mainProject.category}
                    </span>
                    <span className="h-1 w-1 rounded-full bg-slate-300 dark:bg-slate-600" />
                    <span className="text-sm text-slate-500 dark:text-slate-400">
                      {t('projects.personalProject')}
                    </span>
                  </div>

                  <h3 className="text-3xl font-bold text-slate-900 dark:text-white">
                    {mainProject.title}
                  </h3>

                  <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600 dark:text-slate-300">
                    {mainProject.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    {mainProject.technologies.map((technology) => {
                      const Icon = technology.icon
                      return (
                        <span
                          key={technology.name}
                          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                        >
                          <Icon className="text-lg text-blue-600 dark:text-blue-400" />
                          {technology.name}
                        </span>
                      )
                    })}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 lg:flex-col">
                  <a
                    href={mainProject.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 dark:bg-white dark:text-slate-900 dark:hover:bg-blue-500 dark:hover:text-white"
                  >
                    <FaGithub className="text-lg" />
                    {t('projects.viewOnGithub')}
                  </a>
                </div>
              </div>
            </div>

          </div>

          <div className="mt-16">
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                {t('projects.previewTitle')}
              </h3>
              <p className="mt-2 text-slate-600 dark:text-slate-300">
                {t('projects.previewDescription')}
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {screenshots.map((screenshot, index) => (
                <div
                  key={screenshot.id}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900"
                >
                  <button
                    type="button"
                    onClick={() => openLightbox(index)}
                    className="relative block w-full cursor-zoom-in overflow-hidden bg-slate-100 text-left dark:bg-slate-800"
                    aria-label={`${t('projects.zoomButton')} ${screenshot.title}`}
                  >
                    <img
                      src={screenshot.image}
                      alt={`Capture ${screenshot.title} - EtudiLog Douala`}
                      className="aspect-video w-full object-cover object-top transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition duration-300 group-hover:bg-black/20">
                      <span className="rounded-lg bg-black/70 px-4 py-2 text-sm font-medium text-white opacity-0 backdrop-blur-sm transition duration-300 group-hover:opacity-100">
                        {t('projects.zoomButton')}
                      </span>
                    </div>
                  </button>

                  <div className="p-5">
                    <h4 className="font-bold text-slate-900 dark:text-white">
                      {screenshot.title}
                    </h4>
                    <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                      {screenshot.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-20">
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center dark:border-slate-700 dark:bg-slate-900">
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                {t('projects.upcoming.eyebrow')}
              </p>
              <h3 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
                {t('projects.upcoming.title')}
              </h3>
              <p className="mx-auto mt-3 max-w-2xl text-slate-600 dark:text-slate-300">
                {t('projects.upcoming.description')}
              </p>
            </div>
          </div>

        </div>
      </section>

      {selectedImageIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-sm sm:p-8"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label={t('projects.galleryLabel')}
        >
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-xl text-white transition hover:bg-white/20 sm:right-6 sm:top-6"
            aria-label={t('projects.closeGallery')}
          >
            <FaTimes />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              showPreviousImage()
            }}
            className="absolute left-3 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-xl text-white backdrop-blur-sm transition hover:bg-white/20 sm:left-6 sm:h-14 sm:w-14"
            aria-label={t('projects.previousImage')}
          >
            <FaChevronLeft />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              showNextImage()
            }}
            className="absolute right-3 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-xl text-white backdrop-blur-sm transition hover:bg-white/20 sm:right-6 sm:h-14 sm:w-14"
            aria-label={t('projects.nextImage')}
          >
            <FaChevronRight />
          </button>

          <div
            className="flex max-h-[90vh] max-w-7xl flex-col items-center"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={screenshots[selectedImageIndex].image}
              alt={screenshots[selectedImageIndex].title}
              className="max-h-[78vh] max-w-full rounded-xl object-contain shadow-2xl"
            />

            <div className="mt-4 text-center">
              <p className="text-base font-semibold text-white">
                {screenshots[selectedImageIndex].title}
              </p>
              <p className="mt-1 text-sm text-slate-300">
                {screenshots[selectedImageIndex].description}
              </p>
              <p className="mt-2 text-xs text-slate-400">
                {selectedImageIndex + 1} / {screenshots.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Projects