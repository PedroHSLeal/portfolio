import { useTranslation } from 'react-i18next'
import { reposData } from '../data/repos'
import { resolveLocale } from '../i18n'

export function Repos() {
  const { t, i18n } = useTranslation()
  const dateLocale = resolveLocale(i18n.language) === 'pt' ? 'pt-BR' : 'en-US'

  return (
    <section id="repos" className="mx-auto max-w-3xl px-6 py-16">
      <h2 className="text-2xl font-semibold text-gray-900">{t('repos.heading')}</h2>
      <p className="mt-1 text-sm text-gray-500">
        {reposData.fetchedAt
          ? t('repos.lastSynced', {
              date: new Date(reposData.fetchedAt).toLocaleDateString(dateLocale),
            })
          : t('repos.placeholderNote')}
      </p>
      <ul className="mt-8 grid list-none gap-4 p-0 sm:grid-cols-2">
        {reposData.repos.map((repo) => (
          <li key={repo.name} className="rounded-lg border border-gray-200 p-4">
            <a
              href={repo.url}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-gray-900 no-underline hover:underline"
            >
              {repo.name}
            </a>
            {repo.description && <p className="mt-2 text-sm text-gray-600">{repo.description}</p>}
            <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-gray-500">
              {repo.language && <span>{repo.language}</span>}
              <span>★ {repo.stars}</span>
              <span>⑂ {repo.forks}</span>
            </div>
            {repo.topics.length > 0 && (
              <ul className="mt-3 flex list-none flex-wrap gap-2 p-0">
                {repo.topics.map((topic) => (
                  <li
                    key={topic}
                    className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600"
                  >
                    {topic}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
