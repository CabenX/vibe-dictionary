import { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import { ConnectPanel } from './components/ConnectPanel'
import { DomainBar } from './components/DomainBar'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Signature } from './components/Signature'
import { TermCard } from './components/TermCard'
import { Translator } from './components/Translator'
import { loadCatalog, loadManifest, searchTerms } from './data/client'
import { linkedTermId, termUrl } from './data/termLink'
import { initialLocale, initialTheme, languageTag, loadStrings, partialCoverage, LOCALE_NAMES, save, STRINGS, type Theme } from './i18n'
import type { DomainId, Locale, LocaleCatalog, Manifest } from './types/dictionary'

const PAGE_SIZE = 24

export default function App() {
  const [preferred, setPreferred] = useState<Locale>(initialLocale)
  const [manifest, setManifest] = useState<Manifest>()
  const [catalog, setCatalog] = useState<LocaleCatalog>()
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const [theme, setTheme] = useState<Theme>(initialTheme)
  const [query, setQuery] = useState(() => linkedTermId() ? '' : new URLSearchParams(window.location.search).get('q') ?? '')
  const [domain, setDomain] = useState<DomainId | null>(null)
  const [limit, setLimit] = useState(PAGE_SIZE)
  const [connectOpen, setConnectOpen] = useState(false)
  const pendingTerm = useRef(linkedTermId())
  // An object, so that opening the same term twice scrolls again.
  const [scrollTo, setScrollTo] = useState<{ id: string }>()
  // A preferred language without data yet falls back to English, without overwriting the saved choice.
  const target: Locale | undefined = manifest && (manifest.availableLocales.includes(preferred) ? preferred : 'en')
  // Interface and entries switch together, once the new catalog has arrived.
  const locale: Locale = catalog?.locale ?? target ?? (preferred === 'fr' ? 'fr' : 'en')
  const t = STRINGS[locale] ?? STRINGS.en
  const deferredQuery = useDeferredValue(query)
  const localizedTerms = catalog?.localizedTerms ?? manifest?.localeCoverage?.[locale]
  const coverage = catalog && localizedTerms !== undefined
    ? partialCoverage(locale, localizedTerms, catalog.totalTerms)
    : undefined

  useEffect(() => {
    let stale = false
    setFailed(false)
    loadManifest().then(
      value => { if (!stale) setManifest(value) },
      () => { if (!stale) setFailed(true) },
    )
    return () => { stale = true }
  }, [attempt])

  useEffect(() => {
    if (!target) return
    let stale = false
    setFailed(false)
    Promise.all([loadCatalog(target), loadStrings(target)]).then(
      ([value]) => { if (!stale) setCatalog(value) },
      () => { if (!stale) setFailed(true) },
    )
    return () => { stale = true }
  }, [target, attempt])

  useEffect(() => {
    document.documentElement.lang = languageTag(locale)
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr'
    document.title = `Vibe Dictionary · ${t.subtitle}`
  }, [locale, t])

  // Opens a term's domain, pages far enough to render its card, then scrolls to it.
  const openTerm = useCallback((id: string) => {
    const term = catalog?.terms.find(entry => entry.id === id)
    if (!catalog || !term) return
    const position = catalog.terms.filter(entry => entry.domain === term.domain).indexOf(term)
    setDomain(term.domain)
    setLimit(Math.ceil((position + 1) / PAGE_SIZE) * PAGE_SIZE)
    setScrollTo({ id })
  }, [catalog])

  // `?term=<id>`: open it once the catalog is there.
  useEffect(() => {
    const id = pendingTerm.current
    if (!catalog || !id) return
    pendingTerm.current = null
    if (!catalog.terms.some(term => term.id === id)) {
      setQuery(id)
      document.getElementById('results')?.scrollIntoView()
      return
    }
    openTerm(id)
  }, [catalog, openTerm])

  useEffect(() => {
    if (!scrollTo) return
    const scroll = () => {
      const card = document.getElementById(scrollTo.id)
      const bar = document.querySelector<HTMLElement>('.domains')
      if (!card || !bar) return
      // The sticky domain bar is taller with a domain open: clear the header and the whole bar.
      window.scrollBy(0, card.getBoundingClientRect().top - parseFloat(getComputedStyle(bar).top) - bar.offsetHeight - 12)
    }
    scroll()
    // Cards use estimated heights until rendered, and fonts can still shift them: settle once more.
    const timers = [100, 500].map(delay => setTimeout(scroll, delay))
    const stop = () => timers.forEach(clearTimeout)
    const events = ['wheel', 'touchstart', 'keydown', 'pointerdown']
    events.forEach(name => window.addEventListener(name, stop, { once: true, passive: true }))
    return () => { stop(); events.forEach(name => window.removeEventListener(name, stop)) }
  }, [scrollTo])

  const onLocale = useCallback((value: Locale) => { setPreferred(value); save('locale', value) }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    save('theme', theme)
  }, [theme])

  const numbers = useMemo(() => new Map(catalog?.terms.map((term, i) => [term.id, i + 1])), [catalog])
  const domainById = useMemo(() => new Map(catalog?.domains.map(d => [d.id, d])), [catalog])
  const matches = useMemo(() => catalog ? searchTerms(catalog, deferredQuery) : [], [catalog, deferredQuery])
  const counts = useMemo(() => {
    const result = Object.fromEntries([['all', matches.length], ...(catalog?.domains ?? []).map(d => [d.id, 0])]) as Record<DomainId | 'all', number>
    for (const term of matches) result[term.domain]++
    return result
  }, [catalog, matches])
  const visible = domain ? matches.filter(term => term.domain === domain) : matches

  const left = visible.length - limit

  const onQuery = useCallback((value: string) => { setQuery(value); setLimit(PAGE_SIZE) }, [])
  const onDomain = useCallback((value: DomainId | null) => { setDomain(value); setLimit(PAGE_SIZE) }, [])
  const onSymptom = useCallback((symptom: string) => {
    onQuery(symptom)
    onDomain(null)
    document.getElementById('results')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [onQuery, onDomain])
  const reset = () => { onQuery(''); onDomain(null) }
  const onTerm = useCallback((id: string) => {
    window.history.replaceState(null, '', termUrl(id))
    onQuery('')
    openTerm(id)
  }, [onQuery, openTerm])

  return (
    <>
      <Header t={t} locale={locale} theme={theme} available={manifest?.availableLocales ?? ['en', 'fr']}
        onLocale={onLocale} onTheme={setTheme}
        onConnect={() => setConnectOpen(true)} />

      <main id="top">
        <Hero t={t} query={query} onQuery={onQuery} onTry={onSymptom} onConnect={() => setConnectOpen(true)}
          totals={catalog && { terms: catalog.totalTerms, domains: catalog.domains.length }} />
        <Translator t={t} catalog={catalog} onTerm={onTerm} onConnect={() => setConnectOpen(true)} />
        {coverage && <div className="shell">
          <p className="locale-coverage" role="status">{coverage}</p>
        </div>}
        {catalog && <DomainBar t={t} domains={catalog.domains} active={domain} counts={counts} onSelect={onDomain} />}

        <section id="results" className="results shell" aria-live="polite"
          aria-busy={!catalog || catalog.locale !== target || query !== deferredQuery}>
          {failed && (
            <div className="empty" role="alert">
              <p>{t.loadError}</p>
              <button type="button" className="btn" onClick={() => setAttempt(attempt + 1)}>{t.retry}</button>
            </div>
          )}
          {!catalog ? !failed && (
            <>
              <p className="sr-only" role="status">{t.loading}</p>
              <div className="grid" aria-hidden="true">
                {[0, 1, 2, 3].map(i => <div key={i} className="skeleton-card" />)}
              </div>
            </>
          ) : (
            <>
              <p className="results-count">
                {t.results(visible.length)}{deferredQuery.trim() && <> {t.forQuery(deferredQuery.trim())}</>}
              </p>
              {visible.length > 0 ? (
                <>
                  <div className="grid">
                    {visible.slice(0, limit).map(term => (
                      <TermCard key={term.id} term={term} index={numbers.get(term.id) ?? 0}
                        domain={domainById.get(term.domain)!} locale={catalog.locale} t={t} onSymptom={onSymptom} />
                    ))}
                  </div>
                  {left > 0 && (
                    <button type="button" className="btn btn-ghost show-more" onClick={() => setLimit(limit + PAGE_SIZE)}>
                      {t.showMore(Math.min(PAGE_SIZE, left), left)}
                    </button>
                  )}
                </>
              ) : (
                <div className="empty">
                  <p className="empty-title">{t.emptyTitle}</p>
                  <p>{t.emptyText}</p>
                  <button type="button" className="btn" onClick={reset}>{t.reset}</button>
                </div>
              )}
            </>
          )}
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-row">
          <div>
            <p className="footer-brand"><span className="brand-dot" aria-hidden="true" /> Vibe Dictionary</p>
            <p>{t.footerInspired}</p>
            <p>{t.footerLangs(
              new Intl.ListFormat(locale).format((manifest?.availableLocales ?? ['en', 'fr']).map(id => LOCALE_NAMES[id])),
              (manifest?.upcomingLocales.length ?? 1) > 0)}</p>
            <Signature label={t.madeBy} />
          </div>
          <button type="button" className="btn btn-ghost" onClick={() => setConnectOpen(true)}>{t.connect}</button>
        </div>
      </footer>

      <ConnectPanel open={connectOpen} onClose={() => setConnectOpen(false)} t={t}
        totalTerms={catalog?.totalTerms ?? 0} domains={catalog?.domains ?? []} />
    </>
  )
}
