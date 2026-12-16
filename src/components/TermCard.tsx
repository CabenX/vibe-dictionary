import { memo } from 'react'
import type { Strings } from '../i18n'
import type { FlatTermEntry, Locale, LocalizedDomainMeta } from '../types/dictionary'
import { CopyButton } from './CopyButton'
import { LazyDemo } from './LazyDemo'
import { MediaExample } from './MediaExample'
import { termUrl } from '../data/termLink'

type Props = {
  term: FlatTermEntry
  index: number
  domain: LocalizedDomainMeta
  locale: Locale
  t: Strings
  onSymptom: (symptom: string) => void
}

export const TermCard = memo(function TermCard({ term, index, domain, locale, t, onSymptom }: Props) {
  const local = term.localTerm
  const prompt = term.promptTemplate
  const titleId = `term-${term.id}`

  return (
    <article className="card" id={term.id} aria-labelledby={titleId}>
      <header className="card-head">
        <p className="card-meta">
          <span className="card-num">{String(index).padStart(2, '0')}</span>
          <span>{domain.name}</span>
          <span aria-hidden="true">/</span>
          <span>{term.subCategory}</span>
        </p>
        <h3 id={titleId} className="card-term" lang="en">
          <bdi>{term.term}</bdi>
          {term.partOfSpeech && <span className="card-pos">{term.partOfSpeech}</span>}
        </h3>
        {local && local !== term.term && <p className="card-local" lang={locale}>{local}</p>}
      </header>

      <p className="card-def"><bdi>{term.shortDef}</bdi></p>
      <p className="card-why"><span className="sr-only">{t.why}. </span><bdi>{term.whyItMatters}</bdi></p>

      <LazyDemo term={term} locale={locale} loadingLabel={t.demoLoading} />

      {term.media && <MediaExample key={term.id} media={term.media} labels={t.media} locale={locale} />}

      {term.symptoms.length > 0 && (
        <div className="card-symptoms">
          <p className="card-label">{t.youMightSay}</p>
          <ul>
            {term.symptoms.map(symptom => (
              <li key={symptom}>
                <button type="button" className="chip" onClick={() => onSymptom(symptom)}>{symptom}</button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="prompt">
        <div className="prompt-bar">
          <p className="card-label">{t.prompt}</p>
          <div className="prompt-actions">
            <CopyButton text={termUrl(term.id)} label={t.copyLink} done={t.copied} className="btn btn-small btn-ghost" />
            <CopyButton text={prompt} label={t.copy} done={t.copied} className="btn btn-small" />
          </div>
        </div>
        <p className="prompt-text" lang={locale === 'fr' ? 'fr' : 'en'} dir="auto">{prompt}</p>
      </div>

      {term.references && term.references.length > 0 && (
        <footer className="card-refs">
          <span className="sr-only">{t.sources}. </span>
          {term.references.map(ref => (
            <a key={ref.url} href={ref.url} target="_blank" rel="noopener noreferrer">
              {ref.source} · {ref.label}
            </a>
          ))}
        </footer>
      )}
    </article>
  )
})
