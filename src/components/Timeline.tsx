import { useTranslation } from 'react-i18next'
import { getContent } from '../data/content'
import { resolveLocale } from '../i18n'

export function Timeline() {
  const { t, i18n } = useTranslation()
  const { timeline } = getContent()
  const dateLocale = resolveLocale(i18n.language) === 'pt' ? 'pt-BR' : 'en-US'

  const formatPeriod = (start: string, end: string | null): string => {
    const fmt = (ym: string) =>
      new Date(`${ym}-01T00:00:00`).toLocaleDateString(dateLocale, {
        year: 'numeric',
        month: 'short',
      })
    return `${fmt(start)} — ${end ? fmt(end) : t('experience.present')}`
  }

  return (
    <section id="experience" className="mx-auto max-w-3xl px-6 py-16">
      <h2 className="text-2xl font-semibold text-gray-900">{t('experience.heading')}</h2>
      <ol className="mt-8 list-none space-y-10 border-l border-gray-200 p-0 pl-6">
        {timeline.map((entry) => (
          <li key={`${entry.company}-${entry.start}`} className="relative">
            <span className="absolute top-1.5 -left-[27px] size-2.5 rounded-full bg-gray-400" />
            <p className="text-sm text-gray-500">{formatPeriod(entry.start, entry.end)}</p>
            <h3 className="mt-1 text-lg font-semibold text-gray-900">
              {entry.role} · {entry.company}
            </h3>
            <p className="mt-2 text-gray-600">{entry.summary}</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-gray-600">
              {entry.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
            <ul className="mt-3 flex list-none flex-wrap gap-2 p-0">
              {entry.tech.map((tech) => (
                <li key={tech} className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600">
                  {tech}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  )
}
