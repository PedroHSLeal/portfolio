import { useTranslation } from 'react-i18next'
import { getContent } from '../data/content'
import faceImg from '../assets/face.jpg'

export function Hero() {
  // Subscribe to language changes so the content below re-renders.
  const { t } = useTranslation()
  const { profile } = getContent()

  return (
    <section id="top" className="mx-auto max-w-3xl px-6 py-20">
      <div className="flex flex-col items-center gap-8 text-center md:flex-row md:items-center md:gap-10 md:text-left">
        <img
          src={faceImg}
          alt={t('hero.portraitAlt')}
          width="192"
          height="192"
          decoding="async"
          className="size-40 shrink-0 rounded-full object-cover md:size-48"
        />
        <div>
          <p className="text-sm font-medium tracking-wide text-gray-500 uppercase">
            {profile.role}
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-gray-900">{profile.name}</h1>
          <p className="mt-4 text-xl text-gray-700">{profile.tagline}</p>
          <p className="mt-4 leading-relaxed text-gray-600">{profile.bio}</p>
          <p className="mt-6 text-sm text-gray-500">{profile.location}</p>
        </div>
      </div>
    </section>
  )
}
