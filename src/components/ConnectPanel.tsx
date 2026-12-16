import { useEffect, useRef, useState } from 'react'
import type { Strings } from '../i18n'
import type { LocalizedDomainMeta } from '../types/dictionary'
import { CopyButton } from './CopyButton'

type Client = 'code' | 'desktop' | 'cursor'

const CLIENTS: [Client, string][] = [['code', 'Claude Code'], ['desktop', 'Claude Desktop'], ['cursor', 'Cursor']]
const PRODUCTION = 'https://vibedictionary.vercel.app'
const SKILL_FILE = 'skills/vibe-translator.SKILL.md'
const SKILL_DIR = '.claude/skills/vibe-translator'
type Props = { open: boolean; onClose: () => void; t: Strings; totalTerms: number; domains: LocalizedDomainMeta[] }

const TOOLS = ['search_vibe_terms', 'get_term_details', 'get_domain_glossary']

function Snippet({ code, t }: { code: string; t: Strings }) {
  return (
    <div className="snippet">
      <pre dir="ltr"><code>{code}</code></pre>
      <CopyButton text={code} label={t.copyShort} done={t.copied} className="btn btn-small snippet-copy" />
    </div>
  )
}

export function ConnectPanel({ open, onClose, t, totalTerms, domains }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const [client, setClient] = useState<Client>('code')

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  const base = import.meta.env.BASE_URL
  const siteUrl = typeof location === 'undefined' ? `${PRODUCTION}/` : new URL(base, location.href).href
  const skillUrl = `${siteUrl}${SKILL_FILE}`
  const installSkill = `mkdir -p "$HOME/${SKILL_DIR}" && curl -fsSL "${skillUrl}" -o "$HOME/${SKILL_DIR}/SKILL.md"`
  const installSkillPowerShell = `$skillDir = Join-Path $HOME '${SKILL_DIR}'; New-Item -ItemType Directory -Force -Path $skillDir -ErrorAction Stop | Out-Null; Invoke-WebRequest -Uri '${skillUrl}' -OutFile (Join-Path $skillDir 'SKILL.md')`
  // The GitHub Pages mirror is static only, so it points to the production endpoint.
  const origin = typeof location === 'undefined' || location.hostname.endsWith('github.io') ? PRODUCTION : location.origin
  const endpoint = `${origin}/api/mcp`
  const snippets: Record<Client, [hint: string, code: string]> = {
    code: [t.codeHint, `claude mcp add --transport http --scope user vibe-dictionary ${endpoint}`],
    desktop: [t.desktopHint, endpoint],
    cursor: [t.cursorHint, JSON.stringify({ mcpServers: { 'vibe-dictionary': { url: endpoint } } }, null, 2)],
  }
  const local = JSON.stringify({
    mcpServers: { 'vibe-dictionary': { command: 'node', args: ['/absolute/path/to/mcp/server.mjs'] } },
  }, null, 2)
  return (
    <dialog ref={ref} className="connect" aria-labelledby="connect-title" onClose={onClose}
      onClick={event => { if (event.target === event.currentTarget) onClose() }}>
      <div className="connect-body">
        <header className="connect-head">
          <h2 id="connect-title">{t.quickTitle}</h2>
          <button type="button" className="btn btn-ghost" onClick={onClose}>{t.close}</button>
        </header>
        <p className="connect-lead">{t.modalLead(totalTerms)}</p>

        <section className="connect-section" aria-labelledby="connect-skill">
          <h3 id="connect-skill">{t.skillTitle}</h3>
          <p>{t.translatorText}</p>
          <p>{t.skillInstallIntro} <code dir="ltr">~/{SKILL_DIR}/SKILL.md</code></p>
          <p className="hint">Bash / Zsh</p>
          <Snippet code={installSkill} t={t} />
          <details className="connect-shell">
            <summary>Windows PowerShell</summary>
            <Snippet code={installSkillPowerShell} t={t} />
          </details>
          <p>{t.skillOtherClients}</p>
          <a className="btn btn-small" href={`${base}${SKILL_FILE}`} download="SKILL.md">{t.downloadSkill}</a>
        </section>

        <section className="connect-section" aria-labelledby="connect-title">
          <p>{t.quickText}</p>
          <div className="tabs" role="tablist" aria-labelledby="connect-title">
            {CLIENTS.map(([id, label]) => (
              <button key={id} type="button" role="tab" id={`tab-${id}`} aria-controls="panel-client"
                aria-selected={client === id} tabIndex={client === id ? 0 : -1}
                onClick={() => setClient(id)}
                onKeyDown={event => {
                  if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
                  const i = CLIENTS.findIndex(([key]) => key === client)
                  const next = CLIENTS[(i + (event.key === 'ArrowRight' ? 1 : CLIENTS.length - 1)) % CLIENTS.length][0]
                  setClient(next)
                  document.getElementById(`tab-${next}`)?.focus()
                }}>{label}</button>
            ))}
          </div>
          <div className="tab-panel" role="tabpanel" id="panel-client" aria-labelledby={`tab-${client}`}>
            <p>{snippets[client][0]}</p>
            <Snippet key={client} code={snippets[client][1]} t={t} />
          </div>
        </section>

        <details className="connect-advanced">
          <summary>{t.advanced}</summary>
          <div className="tab-panel">
            <p>{t.skillText}</p>
            <ul className="file-list">
              <li>
                <span><strong>{t.skillAll}</strong><code>vibe-dictionary-all.SKILL.md</code></span>
                <a className="btn btn-small" href={`${base}skills/vibe-dictionary-all.SKILL.md`} download>{t.downloadSkill}</a>
              </li>
              {domains.map(domain => (
                <li key={domain.id}>
                  <span><strong>{domain.name}</strong><code>{domain.id}.SKILL.md</code></span>
                  <a className="btn btn-small" href={`${base}skills/${domain.id}.SKILL.md`} download>{t.downloadSkill}</a>
                </li>
              ))}
            </ul>
            <h3>{t.mcpLocal}</h3>
            <p>{t.mcpLocalText}</p>
            <Snippet code={local} t={t} />
            <h3>{t.mcpTools}</h3>
            <ul className="tool-list">
              {TOOLS.map(tool => <li key={tool}><code>{tool}</code><span>{t.tools[tool]}</span></li>)}
            </ul>
            <p className="hint">{t.mcpLocaleHint}</p>
          </div>
        </details>

        <section className="connect-section">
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
        </section>
      </div>
    </dialog>
  )
}
