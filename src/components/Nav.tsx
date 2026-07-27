import { useTranslation } from 'react-i18next'
import { getContent } from '../data/content'
import { LanguageSwitcher } from './LanguageSwitcher'

export function Nav() {
  const { t } = useTranslation()
  const { profile } = getContent()

  const links = [
    { label: t('nav.repos'), href: '#repos' },
    { label: t('nav.experience'), href: '#experience' },
    { label: t('nav.skills'), href: '#skills' },
    { label: t('nav.contact'), href: '#contact' },
  ]

  return (
    <header className="border-b border-term-border">
      <nav className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-4">
        <a
          href="#top"
          className="font-semibold text-term-fg no-underline hover:text-term-accent"
        >
          <span aria-hidden="true" className="select-none text-term-accent">
            ~${' '}
          </span>
          {profile.name}
        </a>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <ul className="flex list-none flex-wrap gap-x-5 gap-y-1 p-0">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-term-muted no-underline hover:text-term-accent"
                >
                  <span aria-hidden="true" className="select-none">
                    ›{' '}
                  </span>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <LanguageSwitcher />
        </div>
      </nav>
    </header>
  )
}
