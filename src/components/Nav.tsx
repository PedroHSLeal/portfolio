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
    <header className="border-b border-gray-200">
      <nav className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-semibold text-gray-900 no-underline">
          {profile.name}
        </a>
        <div className="flex items-center gap-6">
          <ul className="flex list-none gap-6 p-0">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-gray-600 no-underline hover:text-gray-900"
                >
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
