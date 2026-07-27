import { contactLinks } from '../data/contact'

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-3xl px-6 py-16">
      <h2 className="text-2xl font-semibold text-gray-900">Contact</h2>
      <p className="mt-2 text-gray-600">Want to work together or just say hi? Reach out:</p>
      <ul className="mt-6 list-none space-y-2 p-0">
        {contactLinks.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              target={link.kind === 'email' ? undefined : '_blank'}
              rel="noreferrer"
              className="text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
