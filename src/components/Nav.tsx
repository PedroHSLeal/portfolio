import { profile } from '../data/profile'

const links = [
  { label: 'repos', href: '#repos' },
  { label: 'experience', href: '#experience' },
  { label: 'skills', href: '#skills' },
  { label: 'contact', href: '#contact' },
]

export function Nav() {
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
      </nav>
    </header>
  )
}
