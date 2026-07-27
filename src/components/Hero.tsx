import { useTranslation } from 'react-i18next'
import { getContent } from '../data/content'
import faceImg from '../assets/face.jpg'

function Prompt({ command }: { command: string }) {
  return (
    <p className="text-sm text-term-fg">
      <span aria-hidden="true" className="select-none text-term-accent">
        ${' '}
      </span>
      {command}
    </p>
  )
}

export function Hero() {
  // Subscribe to language changes so the content below re-renders.
  const { t } = useTranslation()
  const { profile } = getContent()

  return (
    <section id="top" className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
      <div className="flex flex-col gap-8 md:flex-row md:items-start md:gap-10">
        <div className="group w-40 shrink-0 self-center border border-term-border bg-term-panel transition-colors hover:border-term-accent md:order-2 md:w-48 md:self-start">
          <div className="flex items-center gap-2 border-b border-term-border px-3 py-2">
            <span aria-hidden="true" className="flex gap-1.5">
              <span className="size-2 rounded-full bg-term-dim" />
              <span className="size-2 rounded-full bg-term-dim" />
              <span className="size-2 rounded-full bg-term-dim" />
            </span>
            <span className="ml-1 truncate text-xs text-term-muted transition-colors group-hover:text-term-accent">
              open ./face.jpg
            </span>
          </div>
          <img
            src={faceImg}
            alt={t('hero.portraitAlt')}
            width="192"
            height="256"
            decoding="async"
            className="block aspect-[3/4] w-full object-cover"
          />
        </div>
        <div className="min-w-0 space-y-5 md:order-1 md:flex-1">
          <div>
            <Prompt command="whoami" />
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-term-fg sm:text-4xl">
              {profile.name}
            </h1>
          </div>
          <div>
            <Prompt command="cat role.txt" />
            <p className="mt-1 text-lg font-medium text-term-accent">{profile.role}</p>
          </div>
          <div>
            <Prompt command="cat tagline.txt" />
            <p className="mt-1 text-base text-term-fg">{profile.tagline}</p>
          </div>
          <div>
            <Prompt command="cat about.txt" />
            <p className="mt-1 max-w-prose text-term-muted">{profile.bio}</p>
          </div>
          <div>
            <Prompt command="echo $LOCATION" />
            <p className="mt-1 text-sm text-term-muted">{profile.location}</p>
          </div>
          <p aria-hidden="true" className="text-sm">
            <span className="select-none text-term-accent">$ </span>
            <span className="cursor-blink inline-block h-[1.1em] w-[0.6em] bg-term-accent align-text-bottom" />
          </p>
        </div>
      </div>
    </section>
  )
}
