import { useMemo, useState } from 'react'
import { termUrl } from '../data/termLink'
import { rewritePrompt, translateSegments } from '../data/translate.mjs'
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
  const [ready, setReady] = useState(false)
  const [asked, setAsked] = useState('')
  const s = t.translator
  const groups = useMemo(() => catalog && asked ? translateSegments(catalog, asked) : [], [catalog, asked])
  const [changes, setChanges] = useState<Record<string, boolean>>({})
  const defaults = new Set(groups.map(group => group.matches[0]?.id))
  const selected = (id: string) => changes[id] ?? defaults.has(id)
  const matches = groups.flatMap(group => group.matches.filter(term => selected(term.id)))
  const prompt = matches.length ? rewritePrompt(asked, [...new Set(matches)], s.instructions) : ''

  return (
    <section className="translate shell" aria-labelledby="translate-label">
      <form className="translate-box" onSubmit={event => {
        event.preventDefault()
        setAsked(String(new FormData(event.currentTarget).get('description')).trim())
        setChanges({})
      }}>
        <label id="translate-label" htmlFor="translate-input">{s.label}</label>
        <div className="translate-row">
          <textarea id="translate-input" rows={2} name="description" aria-keyshortcuts="Control+Enter Meta+Enter" placeholder={s.placeholder}
            onChange={event => setReady(Boolean(event.target.value.trim()))}
            onKeyDown={event => {
              if (event.key !== 'Enter' || !(event.ctrlKey || event.metaKey) || event.nativeEvent.isComposing) return
              event.preventDefault()
              event.currentTarget.form?.requestSubmit()
            }} />
          <button type="submit" className="btn" disabled={!catalog || !ready}>{s.submit}</button>
        </div>

        <div aria-live="polite">
          {asked && catalog && !groups.length && <p className="translate-none">{s.none}</p>}
          {groups.map(({ fragment, matches, domain }, groupIndex) => {
            const closest = catalog?.domains.find(item => item.id === domain)
            return (
              <div className="translate-group" key={groupIndex}>
                <p>{s.said} <q dir="auto">{fragment}</q></p>
                {matches.length ? (
                  <ul className="translate-terms" aria-label={s.matches}>
                    {matches.map(term => {
                      const name = term.localTerm ?? term.term
                      return (
                        <li key={term.id}>
                          <input type="checkbox" checked={selected(term.id)}
                            aria-label={s.include + ' — ' + name} title={s.include}
                            onChange={event => setChanges({ ...changes, [term.id]: event.target.checked })} />
                          <a href={termUrl(term.id)} onClick={event => {
                            if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return
                            event.preventDefault()
                            onTerm(term.id)
                          }}><bdi>{name}</bdi></a>
                          <p dir="auto">{firstSentence(term.whyItMatters)}</p>
                        </li>
                      )
                    })}
                  </ul>
                ) : (
                  <p className="translate-none">{s.none}{' '}
                    {closest && <span>{s.closest} — {closest.name}. </span>}
                    <button type="button" onClick={() => document.querySelector('.domains')?.scrollIntoView({ behavior: 'smooth' })}>{s.browse}</button>
                  </p>
                )}
              </div>
            )
          })}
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
