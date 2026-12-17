import { useEffect, useRef } from 'react'
import type { Strings } from '../i18n'
import { Signature } from './Signature'

type Props = {
  t: Strings
  totals?: { terms: number; domains: number }
  query: string
  onQuery: (query: string) => void
  onTry: (query: string) => void
  onConnect: () => void
}

export function Hero({ t, totals, query, onQuery, onTry, onConnect }: Props) {
  const input = useRef<HTMLInputElement>(null)

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return
      const target = event.target as HTMLElement
      if (target.closest('input, textarea, select, [contenteditable="true"], dialog[open]')) return
      event.preventDefault()
      input.current?.focus()
      input.current?.select()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <section className="hero shell" aria-labelledby="hero-title">
      <div className="hero-intro">
        <div>
          <h1 id="hero-title" className="hero-title">
            {t.heroTitle.map((line, i) => <span key={i} className={i ? 'hero-accent' : undefined}>{line}</span>)}
          </h1>
          {totals
            ? <p className="hero-lead">{t.heroLead(totals.terms, totals.domains)}</p>
            : <div className="hero-lead hero-lead-loading" aria-hidden="true" />}
          <Signature label={t.madeBy} />
        </div>
        <ol className="hero-steps" aria-label={t.stepsLabel}>
          {t.steps.map(([title, text], i) => (
            <li key={i}>
              <span className="hero-step-num" aria-hidden="true">{i + 1}</span>
              <p dir="auto"><strong>{title}</strong> {i === 2
                ? <button type="button" onClick={onConnect}>{text}</button>
                : text}</p>
            </li>
          ))}
        </ol>
      </div>

      <form className="search" role="search" onSubmit={event => event.preventDefault()}>
        <label htmlFor="search" className="sr-only">{t.searchLabel}</label>
        <svg className="search-icon" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" />
        </svg>
        <input ref={input} id="search" type="search" autoComplete="off" spellCheck={false}
          placeholder={t.searchPlaceholder} value={query}
          onChange={event => onQuery(event.target.value)}
          onKeyDown={event => { if (event.key === 'Escape') onQuery('') }} />
        {query
          ? <button type="button" className="search-clear" onClick={() => { onQuery(''); input.current?.focus() }}
              aria-label={t.clear}>×</button>
          : <kbd className="search-kbd" aria-hidden="true">/</kbd>}
      </form>

      <div className="tries">
        <span className="tries-label">{t.tryLabel}</span>
        {t.tries.map(word => (
          <button key={word} type="button" className="chip" aria-pressed={query === word}
            onClick={() => onTry(word)}>{word}</button>
        ))}
      </div>
    </section>
  )
}
