import { profile } from '../data/profile'

const links = [
  { label: 'Repos', href: '#repos' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export function Nav() {
  return (
    <header className="border-b border-gray-200">
      <nav className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-semibold text-gray-900 no-underline">
          {profile.name}
        </a>
        <ul className="flex list-none gap-6 p-0">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-sm text-gray-600 no-underline hover:text-gray-900">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
