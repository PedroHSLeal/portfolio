import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { locales, resolveLocale } from '../i18n'

export function LanguageSwitcher() {
  const { t, i18n } = useTranslation()
  const [open, setOpen] = useState(false)
  const [alignLeft, setAlignLeft] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLUListElement>(null)

  // Keep the open menu inside the viewport: it hangs leftward from the
  // button (right-0), so flip alignment if that would clip the left edge.
  // Runs before paint so the flip is never visible.
  useLayoutEffect(() => {
    if (!open) return
    const root = rootRef.current
    const menu = menuRef.current
    if (!root || !menu) return
    const gutterPx = 8
    const wouldClipLeft =
      root.getBoundingClientRect().right - menu.offsetWidth < gutterPx
    setAlignLeft(wouldClipLeft)
  }, [open])

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const current = resolveLocale(i18n.language)

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={t('languageSwitcher.label')}
        onClick={() => setOpen((value) => !value)}
        className="flex items-center gap-1.5 border border-term-border bg-term-panel px-2 py-1 text-sm text-term-muted hover:border-term-accent hover:text-term-accent"
      >
        <span aria-hidden className="select-none text-term-accent">
          ›
        </span>
        {current}
        <svg
          aria-hidden
          className={`size-3 transition-transform ${open ? 'rotate-180' : ''}`}
          viewBox="0 0 12 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M3 4.5 6 7.5 9 4.5" />
        </svg>
      </button>
      {open && (
        <ul
          ref={menuRef}
          role="menu"
          aria-label={t('languageSwitcher.label')}
          className={`absolute z-10 mt-2 w-36 max-w-[calc(100vw_-_1rem)] list-none border border-term-border bg-term-panel p-1 ${alignLeft ? 'left-0' : 'right-0'}`}
        >
          {locales.map((locale) => (
            <li key={locale.code} role="none">
              <button
                type="button"
                role="menuitemradio"
                aria-checked={current === locale.code}
                onClick={() => {
                  void i18n.changeLanguage(locale.code)
                  setOpen(false)
                }}
                className="flex w-full items-center justify-between px-2 py-1.5 text-left text-sm text-term-muted hover:bg-term-bg hover:text-term-fg aria-checked:text-term-accent"
              >
                <span>
                  <span aria-hidden className="select-none text-term-dim">
                    ›{' '}
                  </span>
                  {locale.label}
                </span>
                {current === locale.code && (
                  <span aria-hidden className="text-term-accent">
                    ✓
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
