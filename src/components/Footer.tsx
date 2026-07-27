import { useTranslation } from 'react-i18next'
import { getContent } from '../data/content'

export function Footer() {
  const { t } = useTranslation()
  const { profile } = getContent()

  return (
    <footer className="border-t border-gray-200">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-6 text-sm text-gray-500">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>{t('footer.builtWith')}</span>
      </div>
    </footer>
  )
}
