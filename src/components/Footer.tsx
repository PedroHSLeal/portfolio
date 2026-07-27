import { profile } from '../data/profile'

export function Footer() {
  return (
    <footer className="border-t border-gray-200">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-6 text-sm text-gray-500">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>Built with React, Vite & Tailwind CSS</span>
      </div>
    </footer>
  )
}
