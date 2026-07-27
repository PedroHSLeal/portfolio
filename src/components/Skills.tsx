import { useTranslation } from 'react-i18next'
import { getContent } from '../data/content'
import { SectionHeading } from './Terminal'

export function Skills() {
  // Subscribe to language changes so the content below re-renders.
  useTranslation()
  const { skillGroups } = getContent()

  return (
    <section id="skills" className="mx-auto max-w-3xl px-6 py-16">
      <SectionHeading command="tree ./skills" />
      <ul className="mt-8 list-none space-y-1 p-0 text-sm">
        {skillGroups.map((group, groupIndex) => {
          const isLastGroup = groupIndex === skillGroups.length - 1
          return (
            <li key={group.label}>
              <span aria-hidden="true" className="select-none text-term-dim">
                {isLastGroup ? '└── ' : '├── '}
              </span>
              <span className="font-semibold text-term-fg">{group.label}</span>
              <span aria-hidden="true" className="text-term-dim">
                /
              </span>
              <ul className="list-none space-y-1 p-0">
                {group.skills.map((skill, skillIndex) => (
                  <li key={skill}>
                    <span aria-hidden="true" className="select-none text-term-dim">
                      {isLastGroup ? '    ' : '│   '}
                      {skillIndex === group.skills.length - 1 ? '└── ' : '├── '}
                    </span>
                    <span className="text-term-muted">{skill}</span>
                  </li>
                ))}
              </ul>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
