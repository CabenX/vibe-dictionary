import type React from 'react'
import type { Strings, Theme } from '../i18n'
import type { Locale } from '../types/dictionary'
import { LangMenu } from './LangMenu'

type Props = {
  t: Strings
  locale: Locale
  theme: Theme
  available: Locale[]
  onLocale: (locale: Locale) => void
  onTheme: (theme: Theme) => void
  onConnect: () => void
}

const ICONS: Record<string, React.ReactNode> = {
  night: <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />,
  paper: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
}

function Segmented<T extends string>({ label, value, options, onChange, icons }: {
  label: string; value: T; options: [T, string][]; onChange: (value: T) => void; icons?: boolean
}) {
  return (
    <div className="seg" role="group" aria-label={label}>
      {options.map(([id, text]) => (
        <button key={id} type="button" aria-pressed={value === id} onClick={() => onChange(id)}
          aria-label={icons ? text : undefined}>
          {icons && <svg className="seg-icon" viewBox="0 0 24 24" aria-hidden="true">{ICONS[id]}</svg>}
          <span className={icons ? 'seg-text' : undefined}>{text}</span>
        </button>
      ))}
    </div>
  )
}

export function Header({ t, locale, theme, available, onLocale, onTheme, onConnect }: Props) {
  return (
    <header className="site-header">
      <div className="shell header-row">
        <a className="brand" href="#top" aria-label={`Vibe Dictionary, ${t.subtitle}`}>
          <span className="brand-dot" aria-hidden="true" />
          <span className="brand-name" lang="en">Vibe Dictionary</span>
          <span className="brand-sub">{t.subtitle}</span>
        </a>
        <div className="header-tools">
          <button type="button" className="btn btn-connect" onClick={onConnect}>
            <span className="connect-full">{t.connect}</span><span className="connect-short">MCP</span>
          </button>
          <LangMenu t={t} locale={locale} available={available} onLocale={onLocale} />
          <Segmented label={t.themeLabel} value={theme} onChange={onTheme}
            options={[['night', t.theme.night], ['paper', t.theme.paper]]} icons />
        </div>
      </div>
    </header>
  )
}
