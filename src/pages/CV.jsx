import { useEffect } from 'react'
import { Link } from 'react-router'
import { useLanguage } from '../context/LanguageContext'
import LanguageSwitcher from '../context/LanguageSwitcher'
import { translations } from '../i18n/translations'

import {
  FaArrowLeft,
  FaDownload,
  FaEnvelope,
  FaGithub,
  FaMapMarkerAlt,
  FaPhone,
  FaCode,
  FaGraduationCap,
  FaProjectDiagram,
  FaTools,
} from 'react-icons/fa'

import ShadowBlueprintIcon from '../components/ShadowBlueprintIcon'
import { cvData } from '../data/cvData'

function CV() {
  const { lang } = useLanguage()
  const cvLocale = cvData[lang] ? lang : 'fr'
  const data = cvData[cvLocale]
  const translate = (key) => {
    if (!key.startsWith('cv.')) return key

    const value = key.split('.').reduce((current, segment) => {
      if (current && typeof current === 'object' && segment in current) {
        return current[segment]
      }
      return undefined
    }, translations[cvLocale])

    return typeof value === 'string' ? value : key
  }

  const handlePrint = () => {
    window.print()
  }

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.get('print') === '1') {
      const timer = setTimeout(() => window.print(), 500)
      return () => clearTimeout(timer)
    }
  }, [])

  return (
    <div className="cv-screen min-h-screen bg-slate-100 text-slate-800">

      {/* =====================================================
          BARRE SUPÉRIEURE — ÉCRAN UNIQUEMENT
      ====================================================== */}

      <header className="cv-no-print sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">

        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">

          <Link
            to="/"
            className="flex items-center text-xl font-bold tracking-tight text-slate-900"
          >
            <ShadowBlueprintIcon size={38} />

            <span>
              <span className="text-blue-600">&lt;</span>
              ShadowBlueprint
              <span className="text-blue-600">/&gt;</span>
            </span>
          </Link>


          <div className="flex items-center gap-3">

            <LanguageSwitcher />

            <Link
              to="/"
              className="hidden items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 sm:flex"
            >
              <FaArrowLeft />
              {translate(data.ui.back)}
            </Link>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              <FaDownload />

              <span className="hidden sm:inline">
                {translate(data.ui.download)}
              </span>

              <span className="sm:hidden">
                {translate(data.ui.downloadShort)}
              </span>
            </button>

          </div>

        </div>

      </header>


      {/* =====================================================
          VERSION ÉCRAN
          On garde le design responsive
      ====================================================== */}

      <main className="cv-no-print px-3 py-6 sm:px-6 lg:px-8 lg:py-10">

        <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl bg-white shadow-xl">

          <CVHeader data={data.header} translate={translate} />

          <div className="grid lg:grid-cols-[0.9fr_1.5fr]">

            <aside className="border-b border-slate-200 bg-slate-50 p-6 sm:p-8 lg:border-b-0 lg:border-r lg:p-10">

              <CVLeftColumn data={data} translate={translate} />

            </aside>


            <div className="p-6 sm:p-8 lg:p-10">

              <CVRightColumn data={data} translate={translate} />

            </div>

          </div>

        </div>

      </main>


      {/* =====================================================
          VERSION IMPRESSION
          VRAI DOCUMENT A4
      ====================================================== */}

      <div className="cv-print">


        {/* =================================================
            PAGE A4
        ================================================== */}

        <section className="cv-print-page">


          {/* EN-TÊTE */}

          <CVHeader data={data.header} translate={translate} />


          {/* CORPS DU CV */}

          <div className="cv-print-columns">


            {/* COLONNE GAUCHE */}

            <aside className="cv-print-left">

              <CVLeftColumn data={data} translate={translate} />

            </aside>


            {/* COLONNE DROITE */}

            <div className="cv-print-right">

              <CVRightColumn data={data} translate={translate} />

            </div>

          </div>

        </section>

      </div>


      {/* =====================================================
          FOOTER ÉCRAN UNIQUEMENT
      ====================================================== */}

      <footer className="cv-no-print py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} {data.header.footerName} — {translate(data.ui.back)}
      </footer>

    </div>
  )
}


/* =========================================================
   EN-TÊTE COMMUN
========================================================= */

function CVHeader({ data, translate }) {
  return (
    <section className="cv-header bg-slate-950 px-6 py-8 text-white sm:px-10 lg:px-14">

      <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">

        <div>

          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-400 sm:text-sm">
            {translate(data.title)}
          </p>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            {data.name}
          </h1>

          <p className="mt-2 text-lg font-medium text-slate-300 sm:text-xl">
            {translate(data.role)}
          </p>

        </div>


        <div className="space-y-2 text-sm text-slate-300 sm:space-y-3">

          <a
            href={`mailto:${data.email}`}
            className="flex items-center gap-3"
          >
            <FaEnvelope className="shrink-0 text-blue-400" />
            <span>{data.email}</span>
          </a>

          <a
            href={`tel:${data.phone.replaceAll(' ', '')}`}
            className="flex items-center gap-3"
          >
            <FaPhone className="shrink-0 text-blue-400" />
            <span>{data.phone}</span>
          </a>

          <div className="flex items-center gap-3">
            <FaMapMarkerAlt className="shrink-0 text-blue-400" />
            <span>{translate(data.location)}</span>
          </div>

        </div>

      </div>

    </section>
  )
}


/* =========================================================
   COLONNE GAUCHE
========================================================= */

function CVLeftColumn({ data, translate }) {
  return (
    <div>

      {/* Profil */}

      <section className="cv-section">

        <SectionTitle icon={FaCode}>
          {translate(data.profile.title)}
        </SectionTitle>

        {data.profile.paragraphs.map((paragraph, index) => (
          <p
            key={paragraph}
            className={index === 0
              ? 'text-sm leading-7 text-slate-600'
              : 'mt-4 text-sm leading-7 text-slate-600'}
          >
            {translate(paragraph)}
          </p>
        ))}

      </section>


      {/* Informations personnelles */}

      <section className="cv-section mt-9">

        <SectionTitle>
          {translate(data.personalInfo.title)}
        </SectionTitle>

        <div className="space-y-4 text-sm">
          {data.personalInfo.items.map((item) => (
            <InfoItem
              key={item.id}
              label={translate(item.label)}
              value={item.value}
            />
          ))}
        </div>

      </section>


      {/* Formation */}

      <section className="cv-section mt-9">

        <SectionTitle icon={FaGraduationCap}>
          {translate(data.education.title)}
        </SectionTitle>

        <div className="space-y-7">
          {data.education.items.map((item) => (
            <EducationItem
              key={item.id}
              date={translate(item.date)}
              title={translate(item.title)}
              school={item.school}
              detail={item.detail}
            />
          ))}
        </div>

      </section>


      {/* Langues */}

      <section className="cv-section mt-9">

        <SectionTitle>
          {translate(data.languages.title)}
        </SectionTitle>

        <div className="space-y-3">
          {data.languages.items.map((item) => (
            <SkillLine
              key={item.id}
              name={translate(item.name)}
              level={translate(item.level)}
            />
          ))}
        </div>

      </section>


      {/* Loisirs */}

      <section className="cv-section mt-9">

        <SectionTitle>
          {translate(data.interests.title)}
        </SectionTitle>

        <div className="flex flex-wrap gap-2">
          {data.interests.items.map((interest) => (
            <Tag key={interest}>{translate(interest)}</Tag>
          ))}
        </div>

      </section>

    </div>
  )
}


/* =========================================================
   COLONNE DROITE
========================================================= */

function CVRightColumn({ data, translate }) {
  return (
    <div>

      {/* Compétences */}

      <section className="cv-section">

        <SectionTitle icon={FaTools}>
          {translate(data.skills.title)}
        </SectionTitle>

        <div className="grid gap-7 sm:grid-cols-2">
          {data.skills.groups.map((group) => (
            <SkillGroup
              key={group.id}
              title={translate(group.title)}
              skills={group.items.map((skill) => translate(skill))}
            />
          ))}
        </div>

      </section>


      {/* Outils */}

      <section className="cv-section mt-10">

        <SectionTitle icon={FaTools}>
          {translate(data.tools.title)}
        </SectionTitle>

        <div className="flex flex-wrap gap-2">
          {data.tools.items.map((tool) => (
            <Tag key={tool}>{tool}</Tag>
          ))}
        </div>

      </section>


      {/* Projets */}

      <section className="cv-section mt-10">

        <SectionTitle icon={FaProjectDiagram}>
          {translate(data.projects.title)}
        </SectionTitle>

        {data.projects.items.map((project, index) => (
          <div
            key={project.id}
            className={`cv-project rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6 ${
              index > 0 ? 'mt-5' : ''
            }`}
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  {translate(project.title)}
                </h3>
                <p className="mt-1 text-sm font-medium text-blue-600">
                  {translate(project.description)}
                </p>
              </div>

              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600"
                >
                  <FaGithub />
                  {translate(project.linkLabel)}
                </a>
              )}
            </div>

            <ul className="mt-5 space-y-2 text-sm leading-6 text-slate-600">
              {project.details.map((detail) => (
                <li key={detail}>• {translate(detail)}</li>
              ))}
            </ul>
          </div>
        ))}

      </section>

    </div>
  )
}


/* =========================================================
   COMPOSANTS UTILITAIRES
========================================================= */

function SectionTitle({ children, icon: Icon }) {
  return (
    <div className="mb-5 flex items-center gap-3">

      {Icon && (
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
          <Icon />
        </div>
      )}

      <h2 className="text-lg font-bold uppercase tracking-wider text-slate-900">
        {children}
      </h2>

    </div>
  )
}


function InfoItem({ label, value }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
        {label}
      </p>

      <p className="mt-1 font-medium text-slate-700">
        {value}
      </p>
    </div>
  )
}


function EducationItem({ date, title, school, detail }) {
  return (
    <div className="relative border-l-2 border-blue-200 pl-5">

      <span className="absolute -left-[7px] top-1 h-3 w-3 rounded-full bg-blue-600" />

      <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
        {date}
      </p>

      <h3 className="mt-1 font-bold text-slate-900">
        {title}
      </h3>

      <p className="mt-1 text-sm text-slate-600">
        {school}
      </p>

      {detail && (
        <p className="mt-1 text-xs text-slate-500">
          {detail}
        </p>
      )}

    </div>
  )
}


function SkillGroup({ title, skills }) {
  return (
    <div>

      <h3 className="mb-3 font-bold text-slate-900">
        {title}
      </h3>

      <ul className="space-y-2">

        {skills.map((skill) => (
          <li
            key={skill}
            className="flex gap-2 text-sm leading-6 text-slate-600"
          >
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
            <span>{skill}</span>
          </li>
        ))}

      </ul>

    </div>
  )
}


function SkillLine({ name, level }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-2">

      <span className="font-medium text-slate-700">
        {name}
      </span>

      <span className="text-sm text-slate-500">
        {level}
      </span>

    </div>
  )
}


function Tag({ children }) {
  return (
    <span className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm">
      {children}
    </span>
  )
}


export default CV