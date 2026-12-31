import { useLanguage } from '../context/LanguageContext'

function About() {
  const { t } = useLanguage()

  return (
    <section
      id="apropos"
      className="bg-white px-6 py-24 dark:bg-slate-950 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">

        <div className="mb-16 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            {t('about.eyebrow')}
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            {t('about.title')}
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
            {t('about.intro')}
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">

          <div className="space-y-6">
            <p className="text-base leading-8 text-slate-600 dark:text-slate-300">
              {t('about.paragraph1')}
            </p>
            <p className="text-base leading-8 text-slate-600 dark:text-slate-300">
              {t('about.paragraph2')}
            </p>
            <p className="text-base leading-8 text-slate-600 dark:text-slate-300">
              {t('about.paragraph3')}
            </p>

            <div className="grid gap-4 pt-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {t('about.location')}
                </p>
                <p className="mt-1 font-semibold text-slate-900 dark:text-white">
                  {t('about.locationValue')}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {t('about.domain')}
                </p>
                <p className="mt-1 font-semibold text-slate-900 dark:text-white">
                  {t('about.domainValue')}
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">

              <div className="mb-8 flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-xl font-bold text-white">
                  ED
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    Edmond
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {t('about.role')}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">5+</p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    {t('about.stats.technologies')}
                  </p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">3+</p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    {t('about.stats.projects')}
                  </p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">Web</p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    {t('about.stats.web')}
                  </p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">Mobile</p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    {t('about.stats.mobile')}
                  </p>
                </div>
              </div>

              <div className="my-8 h-px bg-slate-200 dark:bg-slate-800" />

              <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">
                {t('about.closingNote')}
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default About