import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'

function Contact() {
  const { t } = useLanguage()
  const [status, setStatus] = useState('idle') // 'idle' | 'submitting' | 'success' | 'error'

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus('submitting')

    const formData = new FormData(event.target)
    formData.append('access_key', import.meta.env.VITE_WEB3FORMS_KEY)

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      })

      const data = await response.json()

      if (data.success) {
        setStatus('success')
        event.target.reset()
      } else {
        console.error('Web3Forms error:', data)
        setStatus('error')
      }
    } catch (error) {
      console.error('Network error:', error)
      setStatus('error')
    }
  }

  return (
    <section
      id="contact"
      className="bg-white px-6 py-24 dark:bg-slate-950 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">

        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            {t('contact.eyebrow')}
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            {t('contact.title')}
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
            {t('contact.description')}
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">

          <div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
              {t('contact.subtitle')}
            </h3>
            <p className="mt-4 max-w-xl leading-7 text-slate-600 dark:text-slate-300">
              {t('contact.paragraph')}
            </p>

            <div className="mt-10 space-y-6">
              <a href="mailto:edmond@djiahadev.me" className="group flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white dark:bg-blue-500/10 dark:text-blue-400">
                  @
                </div>
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {t('contact.emailLabel')}
                  </p>
                  <p className="font-semibold text-slate-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                    edmond@djiahadev.me
                  </p>
                </div>
              </a>

              <a href="tel:+237693332799" className="group flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white dark:bg-blue-500/10 dark:text-blue-400">
                  ☎
                </div>
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {t('contact.phoneLabel')}
                  </p>
                  <p className="font-semibold text-slate-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                    +237 693 332 799
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                  📍
                </div>
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {t('contact.locationLabel')}
                  </p>
                  <p className="font-semibold text-slate-900 dark:text-white">
                    {t('contact.locationValue')}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                {t('contact.findMeOn')}
              </p>
              <div className="mt-4 flex gap-3">
                <a
                  href="https://github.com/Shadow-Edm"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-900 hover:bg-slate-900 hover:text-white dark:border-slate-700 dark:text-slate-300 dark:hover:border-white dark:hover:bg-white dark:hover:text-slate-900"
                >
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/djiaha-edmond-daryl/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-600 hover:bg-blue-600 hover:text-white dark:border-slate-700 dark:text-slate-300"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
            <form className="space-y-6" onSubmit={handleSubmit}>

              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
                  {t('contact.form.name')}
                </label>
                <input
                  id="name" name="name" type="text" required
                  placeholder={t('contact.form.namePlaceholder')}
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500"
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
                  {t('contact.form.email')}
                </label>
                <input
                  id="email" name="email" type="email" required
                  placeholder={t('contact.form.emailPlaceholder')}
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500"
                />
              </div>

              <div>
                <label htmlFor="subject" className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
                  {t('contact.form.subject')}
                </label>
                <input
                  id="subject" name="subject" type="text" required
                  placeholder={t('contact.form.subjectPlaceholder')}
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500"
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
                  {t('contact.form.message')}
                </label>
                <textarea
                  id="message" name="message" rows="5" required
                  placeholder={t('contact.form.messagePlaceholder')}
                  className="w-full resize-none rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500"
                />
              </div>

              <input
                type="checkbox"
                name="botcheck"
                className="hidden"
                style={{ display: 'none' }}
              />

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-600/20 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === 'submitting' ? t('contact.form.sending') : t('contact.form.submit')}
              </button>

              {status === 'success' && (
                <p className="rounded-lg bg-green-50 px-4 py-3 text-sm font-medium text-green-700 dark:bg-green-500/10 dark:text-green-400">
                  {t('contact.form.success')}
                </p>
              )}

              {status === 'error' && (
                <p className="rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-700 dark:bg-red-500/10 dark:text-red-400">
                  {t('contact.form.error')}
                </p>
              )}

            </form>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Contact