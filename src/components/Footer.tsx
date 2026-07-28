import { useTranslation } from 'react-i18next'
import { useContent } from '../data/content'

export function Footer() {
  const { t } = useTranslation()
  const { profile } = useContent()

  return (
    <footer className="border-t border-term-border">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-6 text-sm text-term-muted">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span># {t('footer.builtWith')}</span>
      </div>
    </footer>
  )
}
