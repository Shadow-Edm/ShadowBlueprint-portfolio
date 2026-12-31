import { Link } from 'react-router'
import ShadowBlueprintIcon from './ShadowBlueprintIcon'
import { useLanguage } from '../context/LanguageContext'

function Hero() {
  const { t } = useLanguage()

  return (
    <section
      id="accueil"
      className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden bg-slate-950 pt-16"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-indigo-600/20 blur-3xl" />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-8">

        <div>

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-4 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
            <span className="text-sm font-medium text-slate-300">
              {t('hero.available')}
            </span>
          </div>

          <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            {t('hero.greeting')}{' '}
            <span className="text-blue-500">{t('hero.name')}</span>.
          </h1>

          <h2 className="mt-4 text-2xl font-semibold text-slate-300 sm:text-3xl">
            {t('hero.role')}
          </h2>

          <div className="mt-6">
            <ShadowBlueprintIcon size={100} />
          </div>

          <p className="mt-6 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
            {t('hero.description')}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {['React', 'Laravel', 'Flutter', 'JavaScript', 'Tailwind CSS'].map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-blue-500/10 px-3 py-1.5 text-sm font-medium text-blue-400"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              to="/projects"
              className="rounded-lg bg-blue-600 px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-600/20"
            >
              {t('hero.viewProjects')}
            </Link>

            <Link
              to="/contact"
              className="rounded-lg border border-slate-700 px-6 py-3 text-center text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:bg-slate-900"
            >
              {t('hero.contactMe')}
            </Link>

            <Link
              to="/cv"
              className="rounded-xl border border-slate-300 bg-white px-6 py-3 text-center font-semibold text-slate-700 transition hover:border-blue-600 hover:text-blue-600"
            >
              {t('hero.viewCv')}
            </Link>

            <Link
              to="/cv?print=1"
              className="rounded-xl border border-slate-700 px-6 py-3 text-center font-semibold text-slate-300 transition hover:bg-slate-900 hover:text-white"
            >
              {t('hero.downloadPdf')}
            </Link>
          </div>

        </div>

        <div className="hidden justify-center lg:flex">
          <div className="relative">

            <div className="flex h-80 w-80 items-center justify-center rounded-full border border-slate-700 bg-slate-900 shadow-2xl">
              <div className="flex h-64 w-64 items-center justify-center rounded-full border border-blue-500/30 bg-slate-950">
                <div className="text-center">
                  <div className="text-6xl">{'</>'}</div>
                  <p className="mt-4 text-sm font-medium text-slate-400">
                    {t('hero.codeDesign')}
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -right-4 top-10 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 shadow-xl">
              <p className="text-xs text-slate-400">{t('hero.stackLabel')}</p>
              <p className="mt-1 text-sm font-semibold text-white">{t('hero.stackValue')}</p>
            </div>

            <div className="absolute -bottom-4 -left-8 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 shadow-xl">
              <p className="text-xs text-slate-400">{t('hero.focusLabel')}</p>
              <p className="mt-1 text-sm font-semibold text-white">{t('hero.focusValue')}</p>
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}

export default Hero