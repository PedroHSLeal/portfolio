import { useTranslation } from 'react-i18next'
import { useContent } from '../data/content'
import { resolveLocale } from '../i18n'
import { SectionHeading } from './Terminal'

export function Timeline() {
  const { t, i18n } = useTranslation()
  const { timeline } = useContent()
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
      <SectionHeading command="cat ./experience.log" />
      <ol className="mt-8 list-none space-y-10 border-l border-term-border p-0 pl-6">
        {timeline.map((entry) => (
          <li key={`${entry.company}-${entry.start}`} className="relative">
            <span
              aria-hidden="true"
              className="absolute top-1.5 -left-[27px] size-2.5 bg-term-accent"
            />
            <p className="text-sm text-term-muted">{formatPeriod(entry.start, entry.end)}</p>
            <h3 className="mt-1 text-lg font-semibold text-term-fg">
              {entry.role}
              <span aria-hidden="true" className="font-normal text-term-dim">
                {' @ '}
              </span>
              <span className="text-term-accent">{entry.company}</span>
            </h3>
            <p className="mt-2 text-term-muted">{entry.summary}</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-term-muted marker:text-term-dim">
              {entry.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
            <ul className="mt-3 flex list-none flex-wrap gap-2 p-0">
              {entry.tech.map((tech) => (
                <li
                  key={tech}
                  className="border border-term-border px-1.5 py-0.5 text-xs text-term-muted"
                >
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
