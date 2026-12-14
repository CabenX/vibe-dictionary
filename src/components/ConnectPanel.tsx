import { useEffect, useRef, useState } from 'react'
import { ALL_TERMS } from '../data'
import type { Strings } from '../i18n'
import type { DomainMeta, Locale } from '../types/dictionary'
import { CopyButton } from './CopyButton'

type Tab = 'mcp' | 'skill' | 'llms'
type Props = { open: boolean; onClose: () => void; t: Strings; locale: Locale; domains: DomainMeta[] }

const TOOLS = ['search_vibe_terms', 'get_term_details', 'get_domain_glossary']

function Snippet({ code, t }: { code: string; t: Strings }) {
  return (
    <div className="snippet">
      <pre><code>{code}</code></pre>
      <CopyButton text={code} label={t.copyShort} done={t.copied} className="btn btn-small snippet-copy" />
    </div>
  )
}

export function ConnectPanel({ open, onClose, t, locale, domains }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const [tab, setTab] = useState<Tab>('mcp')

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  const base = import.meta.env.BASE_URL
  const siteUrl = typeof location === 'undefined' ? 'https://your-site/' : new URL(base, location.href).href
  const hosted = JSON.stringify({ mcpServers: { 'vibe-dictionary': { url: `${siteUrl}api/mcp` } } }, null, 2)
  const local = JSON.stringify({
    mcpServers: { 'vibe-dictionary': { command: 'node', args: ['/absolute/path/to/mcp/server.mjs'] } },
  }, null, 2)
  const tabs: [Tab, string][] = [['mcp', t.tabMcp], ['skill', t.tabSkill], ['llms', t.tabLlms]]

  return (
    <dialog ref={ref} className="connect" aria-labelledby="connect-title" onClose={onClose}
      onClick={event => { if (event.target === event.currentTarget) onClose() }}>
      <div className="connect-body">
        <header className="connect-head">
          <h2 id="connect-title">{t.modalTitle}</h2>
          <button type="button" className="btn btn-ghost" onClick={onClose}>{t.close}</button>
        </header>
        <p className="connect-lead">{t.modalLead(ALL_TERMS.length)}</p>

        <div className="tabs" role="tablist" aria-label={t.modalTitle}>
          {tabs.map(([id, label]) => (
            <button key={id} type="button" role="tab" id={`tab-${id}`} aria-controls={`panel-${id}`}
              aria-selected={tab === id} tabIndex={tab === id ? 0 : -1}
              onClick={() => setTab(id)}
              onKeyDown={event => {
                if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
                const i = tabs.findIndex(([key]) => key === tab)
                const next = tabs[(i + (event.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length][0]
                setTab(next)
                document.getElementById(`tab-${next}`)?.focus()
              }}>{label}</button>
          ))}
        </div>

        <div className="tab-panel" role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
          {tab === 'mcp' && <>
            <h3>{t.mcpHosted}</h3>
            <p>{t.mcpHostedText}</p>
            <Snippet code={hosted} t={t} />
            <h3>{t.mcpLocal}</h3>
            <p>{t.mcpLocalText}</p>
            <Snippet code={local} t={t} />
            <h3>{t.mcpTools}</h3>
            <ul className="tool-list">
              {TOOLS.map(tool => <li key={tool}><code>{tool}</code><span>{t.tools[tool]}</span></li>)}
            </ul>
            <p className="hint">{t.mcpLocaleHint}</p>
          </>}

          {tab === 'skill' && <>
            <div className="featured">
              <div>
                <p className="featured-head"><strong>Vibe Translator Skill</strong><span className="badge">{t.recommended}</span></p>
                <p>{t.translatorText}</p>
                <code>vibe-translator.SKILL.md</code>
              </div>
              <a className="btn btn-small" href={`${base}skills/vibe-translator.SKILL.md`} download>{t.downloadSkill}</a>
            </div>
            <p>{t.skillText}</p>
            <ul className="file-list">
              <li>
                <span><strong>{t.skillAll}</strong><code>vibe-dictionary-all.SKILL.md</code></span>
                <a className="btn btn-small" href={`${base}skills/vibe-dictionary-all.SKILL.md`} download>{t.downloadSkill}</a>
              </li>
              {domains.map(domain => (
                <li key={domain.id}>
                  <span><strong>{domain.name[locale]}</strong><code>{domain.id}.SKILL.md</code></span>
                  <a className="btn btn-small" href={`${base}skills/${domain.id}.SKILL.md`} download>{t.downloadSkill}</a>
                </li>
              ))}
            </ul>
          </>}

          {tab === 'llms' && <>
            <p>{t.llmsText}</p>
            <ul className="file-list">
              {[['llms.txt', t.llmsDesc], ['api/terms.json', t.jsonDesc]].map(([path, desc]) => (
                <li key={path}>
                  <span><strong>{desc}</strong><code>{path}</code></span>
                  <span className="file-actions">
                    <CopyButton text={`${siteUrl}${path}`} label={t.copyShort} done={t.copied} className="btn btn-small btn-ghost" />
                    <a className="btn btn-small" href={`${base}${path}`} target="_blank" rel="noopener">{t.open}</a>
                  </span>
                </li>
              ))}
            </ul>
          </>}
        </div>
      </div>
    </dialog>
  )
}
