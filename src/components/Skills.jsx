import {
  FaReact,
  FaLaravel,
  FaJs,
  FaPhp,
  FaGitAlt,
  FaDocker,
  FaJava,
} from 'react-icons/fa'

import {
  SiFlutter,
  SiTailwindcss,
  SiPostgresql,
  SiDart,
  SiPostman,
  SiVite,
} from 'react-icons/si'

import { useLanguage } from '../context/LanguageContext'

function Skills() {
  const { t } = useLanguage()

  const skills = [
    { id: 'react', name: 'React', categoryId: 'frontend', levelId: 'intermediate', icon: FaReact },
    { id: 'laravel', name: 'Laravel', categoryId: 'backend', levelId: 'intermediate', icon: FaLaravel },
    { id: 'flutter', name: 'Flutter', categoryId: 'mobile', levelId: 'intermediate', icon: SiFlutter },
    { id: 'javascript', name: 'JavaScript', categoryId: 'language', levelId: 'intermediate', icon: FaJs },
    { id: 'php', name: 'PHP', categoryId: 'backend', levelId: 'intermediate', icon: FaPhp },
    { id: 'tailwind', name: 'Tailwind CSS', categoryId: 'frontend', levelId: 'intermediate', icon: SiTailwindcss },
    { id: 'git', name: 'Git', categoryId: 'tools', levelId: 'intermediate', icon: FaGitAlt },
    { id: 'postgres', name: 'PostgreSQL', categoryId: 'database', levelId: 'basics', icon: SiPostgresql },
  ]

  const additionalSkills = [
    { name: 'HTML5', icon: null },
    { name: 'CSS3', icon: null },
    { name: 'Bootstrap', icon: null },
    { name: 'Java', icon: FaJava },
    { name: 'Dart', icon: SiDart },
    { name: 'Docker', icon: FaDocker },
    { name: 'Vite', icon: SiVite },
    { name: 'Postman', icon: SiPostman },
  ]

  return (
    <section
      id="competences"
      className="bg-slate-100 px-6 py-24 dark:bg-slate-950 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">

        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            {t('skills.eyebrow')}
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            {t('skills.title')}
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
            {t('skills.description')}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill) => {
            const Icon = skill.icon
            return (
              <div
                key={skill.id}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/30"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-3xl text-blue-600 transition duration-300 group-hover:bg-blue-600 group-hover:text-white dark:bg-blue-500/10 dark:text-blue-400">
                  <Icon />
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {skill.name}
                </h3>

                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  {t(`skills.categories.${skill.categoryId}`)}
                </p>

                <span className="mt-4 inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {t(`skills.levels.${skill.levelId}`)}
                </span>

                <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  {t(`skills.items.${skill.id}.description`)}
                </p>
              </div>
            )
          })}
        </div>

        <div className="mt-16 rounded-2xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {t('skills.additionalTitle')}
              </h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {t('skills.additionalDescription')}
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            {additionalSkills.map((skill) => {
              const Icon = skill.icon
              return (
                <span
                  key={skill.name}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-700 transition duration-200 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-blue-500/30 dark:hover:bg-blue-500/10 dark:hover:text-blue-400"
                >
                  {Icon && <Icon className="text-lg" />}
                  {skill.name}
                </span>
              )
            })}
          </div>
        </div>

      </div>
    </section>
  )
}

export default Skills