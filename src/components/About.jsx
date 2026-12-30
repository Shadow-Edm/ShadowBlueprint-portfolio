function About() {
  return (
    <section
      id="apropos"
      className="bg-white px-6 py-24 dark:bg-slate-950 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">

        <div className="mb-16 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            À propos de moi
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Un développeur passionné par la création de solutions numériques
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
            Je suis Edmond, développeur logiciel basé à Douala,
            passionné par le développement d'applications web et mobiles.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">

          <div className="space-y-6">

            <p className="text-base leading-8 text-slate-600 dark:text-slate-300">
              Mon objectif est de concevoir des applications utiles,
              modernes et faciles à utiliser. J'aime transformer une
              idée ou un besoin en une solution fonctionnelle, de la
              conception jusqu'à sa mise en production.
            </p>

            <p className="text-base leading-8 text-slate-600 dark:text-slate-300">
              Au cours de ma formation en Génie Logiciel, j'ai développé
              des compétences dans plusieurs technologies, notamment
              Laravel, React, Flutter, JavaScript et Tailwind CSS.
            </p>

            <p className="text-base leading-8 text-slate-600 dark:text-slate-300">
              Je continue à améliorer mes compétences à travers des
              projets personnels et pratiques, avec un intérêt particulier
              pour le développement web, mobile et la conception de
              solutions répondant à des besoins réels.
            </p>

            <div className="grid gap-4 pt-4 sm:grid-cols-2">

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Localisation
                </p>
                <p className="mt-1 font-semibold text-slate-900 dark:text-white">
                  Douala, Cameroun
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Domaine
                </p>
                <p className="mt-1 font-semibold text-slate-900 dark:text-white">
                  Développement logiciel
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
                    Développeur logiciel
                  </p>
                </div>

              </div>

              <div className="grid grid-cols-2 gap-6">

                <div>
                  <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">5+</p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    Technologies utilisées
                  </p>
                </div>

                <div>
                  <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">3+</p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    Projets réalisés
                  </p>
                </div>

                <div>
                  <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">Web</p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    Développement
                  </p>
                </div>

                <div>
                  <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">Mobile</p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    Applications
                  </p>
                </div>

              </div>

              <div className="my-8 h-px bg-slate-200 dark:bg-slate-800" />

              <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">
                Toujours curieux d'apprendre de nouvelles technologies
                et de relever de nouveaux défis techniques.
              </p>

            </div>

          </div>

        </div>
      </div>
    </section>
  )
}

export default About