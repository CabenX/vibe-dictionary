import { useEffect, useId, useRef, useState } from 'react'
import { languageTag, LOCALE_NAMES, LOCALES, type Strings } from '../i18n'
import type { Locale } from '../types/dictionary'

type Props = {
  t: Strings
  locale: Locale
  available: Locale[]
  onLocale: (locale: Locale) => void
}

export function LangMenu({ t, locale, available, onLocale }: Props) {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelId = useId()

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      triggerRef.current?.focus()
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const choose = (id: Locale) => {
    onLocale(id)
    setOpen(false)
    triggerRef.current?.focus()
  }

  const active = LOCALES.filter(id => available.includes(id))
  const soon = LOCALES.filter(id => !available.includes(id))

  return (
    <div className="lang-menu" ref={wrapRef}>
      <button ref={triggerRef} type="button" className="lang-trigger"
        aria-expanded={open} aria-controls={panelId}
        aria-label={`${t.langLabel}: ${locale.toUpperCase()}`}
        onClick={() => setOpen(o => !o)}>
        <svg className="lang-icon" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.7 3.7 5.7 3.7 9s-1.2 6.3-3.7 9c-2.5-2.7-3.7-5.7-3.7-9S9.5 5.7 12 3Z" />
        </svg>
        <span className="lang-code" aria-hidden="true">{locale.toUpperCase()}</span>
        <svg className="lang-chevron" viewBox="0 0 24 24" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      {open && (
        <div id={panelId} className="lang-panel">
          <ul>
            {active.map(id => (
              <li key={id}>
                <button type="button" aria-current={id === locale ? 'true' : undefined}
                  onClick={() => choose(id)}>
                  <span lang={languageTag(id)}>{LOCALE_NAMES[id]}</span>
                  <span className="lang-code">{id.toUpperCase()}</span>
                </button>
              </li>
            ))}
          </ul>
          {soon.length > 0 && <>
            <p className="lang-soon">{t.soon}</p>
            <ul>
              {soon.map(id => (
                <li key={id}>
                  <button type="button" disabled>
                    <span lang={languageTag(id)}>{LOCALE_NAMES[id]}</span>
                  </button>
                </li>
              ))}
            </ul>
          </>}
        </div>
      )}
    </div>
  )
}
