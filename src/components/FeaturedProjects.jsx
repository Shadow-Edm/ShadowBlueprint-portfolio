import { Link } from 'react-router'

function FeaturedProjects() {
  return (
    <section className="bg-slate-100 px-6 py-24 dark:bg-slate-900 lg:px-8">
      <div className="mx-auto max-w-7xl">

        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            Projets phares
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Quelques réalisations récentes
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
            Un aperçu de projets concrets qui mettent en pratique mes compétences.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">

          <Link
            to="/projects"
            className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-950"
          >
            <div className="aspect-video overflow-hidden bg-slate-100 dark:bg-slate-800">
              <img
                src="/projects/etudilog-accueil.png"
                alt="EtudiLog Douala"
                className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                Plateforme web
              </p>
              <h3 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">
                EtudiLog Douala
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                Plateforme de mise en relation entre étudiants et propriétaires
                de logements à proximité des établissements de Douala.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {['Laravel', 'PHP', 'PostgreSQL', 'Tailwind'].map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </Link>

          <Link
            to="/projects"
            className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-950"
          >
            <div className="flex aspect-video items-center justify-center bg-gradient-to-br from-blue-600 to-indigo-700">
              <div className="text-center text-white">
                <div className="text-5xl">📱</div>
                <p className="mt-3 text-sm font-semibold">Flutter</p>
              </div>
            </div>
            <div className="p-6">
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                Application mobile
              </p>
              <h3 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">
                Suivi des licences informatiques
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                Application Flutter pour le suivi des licences et de
                l'obsolescence des équipements informatiques.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {['Flutter', 'Dart'].map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </Link>

        </div>

        <div className="mt-12 text-center">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Voir tous mes projets
          </Link>
        </div>

      </div>
    </section>
  )
}

export default FeaturedProjects