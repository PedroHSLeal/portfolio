import { profile } from '../data/profile'

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-3xl px-6 py-20">
      <p className="text-sm font-medium tracking-wide text-gray-500 uppercase">{profile.role}</p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight text-gray-900">{profile.name}</h1>
      <p className="mt-4 text-xl text-gray-700">{profile.tagline}</p>
      <p className="mt-4 leading-relaxed text-gray-600">{profile.bio}</p>
      <p className="mt-6 text-sm text-gray-500">{profile.location}</p>
    </section>
  )
}
