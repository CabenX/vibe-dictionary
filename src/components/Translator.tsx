import { useMemo, useState } from 'react'
import { termUrl } from '../data/termLink'
import { rewritePrompt, translateMatches } from '../data/translate.mjs'
import type { Strings } from '../i18n'
import type { LocaleCatalog } from '../types/dictionary'
import { CopyButton } from './CopyButton'

type Props = {
  t: Strings
  catalog?: LocaleCatalog
  onTerm: (id: string) => void
  onConnect: () => void
}

const firstSentence = (text: string) => text.match(/^.+?(?:[.!?](?=\s|$)|[。！？]|$)/u)?.[0] ?? text

export function Translator({ t, catalog, onTerm, onConnect }: Props) {
  const [draft, setDraft] = useState('')
  const [asked, setAsked] = useState('')
  const s = t.translator
  const matches = useMemo(() => catalog && asked ? translateMatches(catalog, asked) : [], [catalog, asked])
  const prompt = matches.length ? rewritePrompt(asked, matches, s.instructions) : ''

  return (
    <section className="translate shell" aria-labelledby="translate-label">
      <form className="translate-box" onSubmit={event => { event.preventDefault(); setAsked(draft.trim()) }}>
        <label id="translate-label" htmlFor="translate-input">{s.label}</label>
        <div className="translate-row">
          <textarea id="translate-input" rows={2} value={draft} placeholder={s.placeholder}
            onChange={event => setDraft(event.target.value)}
            onKeyDown={event => {
              // Enter translates, Shift+Enter adds a line; leave input method composition alone.
              if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing) return
              event.preventDefault()
              event.currentTarget.form?.requestSubmit()
            }} />
          <button type="submit" className="btn" disabled={!catalog || !draft.trim()}>{s.submit}</button>
        </div>

        <div aria-live="polite">
          {asked && catalog && (matches.length ? (
            <ul className="translate-terms" aria-label={s.matches}>
              {matches.map(term => (
                <li key={term.id}>
                  <a href={termUrl(term.id)} onClick={event => {
                    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return
                    event.preventDefault()
                    onTerm(term.id)
                  }}><bdi>{term.localTerm ?? term.term}</bdi></a>
                  <p dir="auto">{firstSentence(term.shortDef)}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="translate-none">{s.none}{' '}
              <button type="button" onClick={() => document.querySelector('.domains')?.scrollIntoView({ behavior: 'smooth' })}>{s.browse}</button>
            </p>
          ))}
        </div>

        {prompt && (
          <div className="prompt">
            <div className="prompt-bar">
              <p className="card-label">{s.promptLabel}</p>
              <CopyButton text={prompt} label={t.copy} done={t.copied} className="btn btn-small" />
            </div>
            <p className="prompt-text" dir="auto">{prompt}</p>
          </div>
        )}

        <p className="translate-hint">{s.skillHint}{' '}<button type="button" onClick={onConnect}>{s.skillLink}</button></p>
      </form>
    </section>
  )
}
