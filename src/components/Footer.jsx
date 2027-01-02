import { Link } from 'react-router'
import ShadowBlueprintIcon from './ShadowBlueprintIcon'
import { useLanguage } from '../context/LanguageContext'

function Footer() {
  const { t } = useLanguage()
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">

        <div className="grid gap-10 md:grid-cols-3">

          <div>
            <Link
              to="/"
              className="flex items-center gap-0 text-xl font-bold tracking-tight text-white"
            >
              <ShadowBlueprintIcon size={38} />
              <span className="text-blue-600">&lt;</span>
              ShadowBlueprint
              <span className="text-blue-600">/&gt;</span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-400">
              {t('footer.tagline')}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              {t('footer.navigation')}
            </h3>

            <ul className="mt-4 space-y-3 text-sm">
              <li><Link to="/" className="transition hover:text-white">{t('nav.home')}</Link></li>
              <li><Link to="/about" className="transition hover:text-white">{t('nav.about')}</Link></li>
              <li><Link to="/about#competences" className="transition hover:text-white">{t('skills.eyebrow')}</Link></li>
              <li><Link to="/projects" className="transition hover:text-white">{t('nav.projects')}</Link></li>
              <li><Link to="/about#formation" className="transition hover:text-white">{t('education.eyebrow')}</Link></li>
              <li><Link to="/contact" className="transition hover:text-white">{t('nav.contact')}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              {t('footer.findMe')}
            </h3>

            <p className="mt-4 text-sm leading-6 text-slate-400">
              {t('footer.findMeDescription')}
            </p>

            <div className="mt-5 flex gap-3">
              <a
                href="https://github.com/Shadow-Edm"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 text-sm font-bold text-slate-300 transition hover:border-white hover:bg-white hover:text-slate-950"
              >
                GH
              </a>

              <a
                href="https://www.linkedin.com/in/djiaha-edmond-daryl/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 text-sm font-bold text-slate-300 transition hover:border-blue-500 hover:bg-blue-500 hover:text-white"
              >
                in
              </a>

              <Link
                to="/contact"
                aria-label={t('nav.contact')}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 text-sm font-bold text-slate-300 transition hover:border-blue-500 hover:bg-blue-500 hover:text-white"
              >
                @
              </Link>
            </div>
          </div>

        </div>

        <div className="my-10 h-px bg-slate-800" />

        <div className="flex flex-col gap-4 text-center text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p>© {currentYear} Edmond Djiaha. {t('footer.copyright')}</p>
        </div>

      </div>
    </footer>
  )
}

export default Footer