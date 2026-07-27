import { useTranslation } from 'react-i18next'
import { contactLinks } from '../data/contact'
import type { ContactLink } from '../data/types'
import { SectionHeading } from './Terminal'

const commands: Record<ContactLink['kind'], string> = {
  email: 'mail',
  github: 'open',
  linkedin: 'open',
  website: 'open',
  other: 'open',
}

export function Contact() {
  const { t } = useTranslation()

  return (
    <section id="contact" className="mx-auto max-w-3xl px-6 py-16">
      <SectionHeading command="cat ./contact.txt" />
      <p className="mt-2 text-term-muted">{t('contact.intro')}</p>
      <ul className="mt-6 list-none space-y-2 p-0">
        {contactLinks.map((link) => (
          <li key={link.href}>
            <span aria-hidden="true" className="select-none text-term-accent">
              ${' '}
            </span>
            <span className="text-term-muted">{commands[link.kind]} </span>
            <a
              href={link.href}
              target={link.kind === 'email' ? undefined : '_blank'}
              rel="noreferrer"
              className="text-term-fg underline decoration-term-border underline-offset-4 hover:text-term-accent hover:decoration-term-accent"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
