import { useTranslation } from 'react-i18next'
import { getContent } from '../data/content'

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
  useTranslation()
  const { profile } = getContent()

  return (
    <section id="top" className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
      <div className="space-y-5">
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
    </section>
  )
}
