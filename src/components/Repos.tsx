import { useTranslation } from 'react-i18next'
import { reposData } from '../data/repos'
import { SectionHeading } from './Terminal'
import { resolveLocale } from '../i18n'

export function Repos() {
  const { t, i18n } = useTranslation()
  const dateLocale = resolveLocale(i18n.language) === 'pt' ? 'pt-BR' : 'en-US'

  return (
    <section id="repos" className="mx-auto max-w-3xl px-6 py-16">
      <SectionHeading command="ls ./repos" />
      <p className="mt-2 text-sm text-term-muted">
        {reposData.fetchedAt
          ? `# ${t('repos.lastSynced', {
              date: new Date(reposData.fetchedAt).toLocaleDateString(dateLocale),
            })}`
          : `# ${t('repos.placeholderNote')}`}
      </p>
      <ul className="mt-8 grid list-none gap-4 p-0 sm:grid-cols-2">
        {reposData.repos.map((repo) => (
          <li key={repo.name} className="border border-term-border bg-term-panel">
            <div className="flex items-center gap-2 border-b border-term-border px-3 py-2">
              <span aria-hidden="true" className="flex gap-1.5">
                <span className="size-2 rounded-full bg-term-dim" />
                <span className="size-2 rounded-full bg-term-dim" />
                <span className="size-2 rounded-full bg-term-dim" />
              </span>
              <a
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                className="ml-1 min-w-0 truncate text-sm font-semibold text-term-fg no-underline hover:text-term-accent"
              >
                {repo.name}
              </a>
            </div>
            <div className="px-4 py-3">
              {repo.description && <p className="text-sm text-term-muted">{repo.description}</p>}
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-term-muted">
                {repo.language && (
                  <span className="flex items-center gap-1.5">
                    <span aria-hidden="true" className="size-2 bg-term-accent" />
                    {repo.language}
                  </span>
                )}
                <span>
                  <span aria-hidden="true" className="text-term-dim">
                    ★{' '}
                  </span>
                  {repo.stars}
                </span>
                <span>
                  <span aria-hidden="true" className="text-term-dim">
                    ⑂{' '}
                  </span>
                  {repo.forks}
                </span>
              </div>
              {repo.topics.length > 0 && (
                <ul className="mt-3 flex list-none flex-wrap gap-2 p-0">
                  {repo.topics.map((topic) => (
                    <li
                      key={topic}
                      className="border border-term-border px-1.5 py-0.5 text-xs text-term-muted"
                    >
                      {topic}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
