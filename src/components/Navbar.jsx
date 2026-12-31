import { useState } from 'react'
import { NavLink, Link } from 'react-router'
import { FaSun, FaMoon } from 'react-icons/fa'
import ShadowBlueprintIcon from './ShadowBlueprintIcon'
import LanguageSwitcher from '../context/LanguageSwitcher'
import { useTheme } from '../context/ThemeContext'
import { useLanguage } from '../context/LanguageContext'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const { t } = useLanguage()
  const closeMenu = () => setMenuOpen(false)

  const desktopLink = ({ isActive }) =>
    `text-sm font-medium transition ${
      isActive
        ? 'text-blue-600 dark:text-blue-400'
        : 'text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400'
    }`

  const mobileLink = ({ isActive }) =>
    `rounded-lg px-4 py-3 text-sm font-medium ${
      isActive
        ? 'text-blue-600 dark:text-blue-400'
        : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'
    }`

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">

        <Link
          to="/"
          onClick={closeMenu}
          className="flex items-center gap-0 text-xl font-bold tracking-tight text-slate-900 dark:text-white"
        >
          <ShadowBlueprintIcon size={38} />
          <span className="text-blue-600">&lt;</span>
          ShadowBlueprint
          <span className="text-blue-600">/&gt;</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <NavLink to="/" end className={desktopLink}>{t('nav.home')}</NavLink>
          <NavLink to="/about" className={desktopLink}>{t('nav.about')}</NavLink>
          <NavLink to="/projects" className={desktopLink}>{t('nav.projects')}</NavLink>
          <NavLink to="/contact" className={desktopLink}>{t('nav.contact')}</NavLink>
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <LanguageSwitcher />

          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            aria-label={theme === 'dark' ? t('nav.themeLight') : t('nav.themeDark')}
          >
            {theme === 'dark' ? <FaSun /> : <FaMoon />}
          </button>

          <NavLink
            to="/cv"
            className={({ isActive }) =>
              `rounded-lg border px-4 py-2 text-sm font-semibold transition ${
                isActive
                  ? 'border-blue-600 bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400'
                  : 'border-slate-300 text-slate-700 hover:border-blue-600 hover:text-blue-600 dark:border-slate-700 dark:text-slate-300'
              }`
            }
          >
            {t('nav.cv')}
          </NavLink>

          <Link
            to="/cv?print=1"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            {t('nav.download')}
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitcher />

          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            aria-label={theme === 'dark' ? t('nav.themeLight') : t('nav.themeDark')}
          >
            {theme === 'dark' ? <FaSun /> : <FaMoon />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg p-2 text-slate-700 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            aria-label={t('nav.menu')}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-6 w-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-6 w-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="border-t border-slate-200 bg-white px-6 py-5 dark:border-slate-800 dark:bg-slate-950 md:hidden">
          <div className="flex flex-col gap-2">
            <NavLink to="/" end onClick={closeMenu} className={mobileLink}>{t('nav.home')}</NavLink>
            <NavLink to="/about" onClick={closeMenu} className={mobileLink}>{t('nav.about')}</NavLink>
            <NavLink to="/projects" onClick={closeMenu} className={mobileLink}>{t('nav.projects')}</NavLink>
            <NavLink to="/contact" onClick={closeMenu} className={mobileLink}>{t('nav.contact')}</NavLink>

            <NavLink
              to="/cv"
              onClick={closeMenu}
              className="rounded-lg border border-slate-300 px-4 py-3 text-center text-sm font-semibold text-slate-700 transition hover:border-blue-600 hover:text-blue-600 dark:border-slate-700 dark:text-slate-300"
            >
              {t('nav.cv')}
            </NavLink>

            <Link
              to="/cv?print=1"
              onClick={closeMenu}
              className="rounded-lg bg-blue-600 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              {t('nav.download')}
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar