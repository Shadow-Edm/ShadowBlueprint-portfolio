import About from '../components/About'
import Skills from '../components/Skills'
import Education from '../components/Education'
import ToolboxGraph from '../components/ToolboxGraph'

function AboutPage() {
  return (
    <>
      <About />

      {/* Section Toolbox interactive */}
      <section className="bg-white px-6 py-24 dark:bg-slate-950 lg:px-8">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-16 max-w-3xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Ma stack technique
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Une boîte à outils que je maîtrise
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
              Chaque nœud représente une technologie ou une catégorie.
              Clique sur une technologie pour découvrir comment je l'utilise.
            </p>
          </div>

          <ToolboxGraph />

        </div>
      </section>

      <Skills />
      <Education />
    </>
  )
}

export default AboutPage