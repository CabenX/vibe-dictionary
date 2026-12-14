import { useCallback, useDeferredValue, useEffect, useMemo, useState } from 'react'
import { ConnectPanel } from './components/ConnectPanel'
import { DomainBar } from './components/DomainBar'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Signature } from './components/Signature'
import { TermCard } from './components/TermCard'
import { ALL_TERMS, DOMAINS, searchTerms } from './data'
import { initialLocale, initialTheme, save, STRINGS, type Theme } from './i18n'
import type { DomainId, Locale } from './types/dictionary'

const NUMBER = new Map(ALL_TERMS.map((term, i) => [term.id, i + 1]))
const DOMAIN = new Map(DOMAINS.map(domain => [domain.id, domain]))

export default function App() {
  const [locale, setLocale] = useState<Locale>(initialLocale)
  const [theme, setTheme] = useState<Theme>(initialTheme)
  const [query, setQuery] = useState('')
  const [domain, setDomain] = useState<DomainId | null>(null)
  const [connectOpen, setConnectOpen] = useState(false)
  const t = STRINGS[locale]
  const deferredQuery = useDeferredValue(query)

  useEffect(() => {
    document.documentElement.lang = locale
    document.title = `Vibe Dictionary · ${t.subtitle}`
    save('locale', locale)
  }, [locale, t])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    save('theme', theme)
  }, [theme])

  const matches = useMemo(() => searchTerms(deferredQuery, locale), [deferredQuery, locale])
  const counts = useMemo(() => {
    const result = { all: matches.length, 'web-ui': 0, audio: 0, video: 0, gamedev: 0 }
    for (const term of matches) result[term.domain]++
    return result
  }, [matches])
  const visible = domain ? matches.filter(term => term.domain === domain) : matches

  const onSymptom = useCallback((symptom: string) => {
    setQuery(symptom)
    setDomain(null)
    document.getElementById('results')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])
  const reset = () => { setQuery(''); setDomain(null) }

  return (
    <>
      <Header t={t} locale={locale} theme={theme} onLocale={setLocale} onTheme={setTheme}
        onConnect={() => setConnectOpen(true)} />

      <main id="top">
        <Hero t={t} query={query} onQuery={setQuery} />
        <DomainBar t={t} locale={locale} domains={DOMAINS} active={domain} counts={counts} onSelect={setDomain} />

        <section id="results" className="results shell" aria-live="polite" aria-busy={query !== deferredQuery}>
          <p className="results-count">
            {t.results(visible.length)}{deferredQuery.trim() && <> {t.forQuery(deferredQuery.trim())}</>}
          </p>
          {visible.length > 0 ? (
            <div className="grid">
              {visible.map(term => (
                <TermCard key={term.id} term={term} index={NUMBER.get(term.id) ?? 0}
                  domain={DOMAIN.get(term.domain)!} locale={locale} t={t} onSymptom={onSymptom} />
              ))}
            </div>
          ) : (
            <div className="empty">
              <p className="empty-title">{t.emptyTitle}</p>
              <p>{t.emptyText}</p>
              <button type="button" className="btn" onClick={reset}>{t.reset}</button>
            </div>
          )}
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-row">
          <div>
            <p className="footer-brand"><span className="brand-dot" aria-hidden="true" /> Vibe Dictionary</p>
            <p>{t.footerInspired}</p>
            <p>{t.footerLangs}</p>
            <Signature label={t.madeBy} />
          </div>
          <button type="button" className="btn btn-ghost" onClick={() => setConnectOpen(true)}>{t.connect}</button>
        </div>
      </footer>

      <ConnectPanel open={connectOpen} onClose={() => setConnectOpen(false)} t={t} locale={locale} domains={DOMAINS} />
    </>
  )
}
