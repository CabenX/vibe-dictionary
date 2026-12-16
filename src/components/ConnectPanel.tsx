import { Fragment, useEffect, useRef, useState } from 'react'
import type { Strings } from '../i18n'
import type { LocalizedDomainMeta } from '../types/dictionary'
import { CopyButton } from './CopyButton'

const CLIENTS = {
  claudeCode: 'Claude Code', claudeDesktop: 'Claude Desktop', cursor: 'Cursor', codex: 'Codex',
  vscode: 'VS Code (Copilot)', windsurf: 'Windsurf', gemini: 'Gemini CLI', antigravity: 'Antigravity',
}
type Client = keyof typeof CLIENTS
const CLIENT_IDS = Object.keys(CLIENTS) as Client[]

const PRODUCTION = 'https://vibedictionary.vercel.app'
const REPOSITORY = 'https://github.com/CabenX/vibe-dictionary'
const SKILL_FILE = 'skills/vibe-translator.SKILL.md'
type Props = { open: boolean; onClose: () => void; t: Strings; totalTerms: number; domains: LocalizedDomainMeta[] }

const mcpServers = (server: object) => JSON.stringify({ mcpServers: { 'vibe-dictionary': server } }, null, 2)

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
  const [client, setClient] = useState<Client>('claudeCode')
  // Fetched ahead of the click: some browsers refuse clipboard writes that wait on the network.
  const [skillText, setSkillText] = useState('')
  const p = t.panel
  const base = import.meta.env.BASE_URL

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  useEffect(() => {
    if (!open || skillText) return
    fetch(`${base}${SKILL_FILE}`)
      .then(response => response.ok ? response.text() : '')
      .then(text => { if (text.startsWith('---')) setSkillText(text) })
      .catch(() => { /* the download link still works */ })
  }, [open, skillText, base])

  const siteUrl = typeof location === 'undefined' ? `${PRODUCTION}/` : new URL(base, location.href).href
  const skillUrl = `${siteUrl}${SKILL_FILE}`
  const installBash = (dir: string) =>
    `mkdir -p "$HOME/${dir}" && curl -fsSL "${skillUrl}" -o "$HOME/${dir}/SKILL.md"`
  const installPowerShell = (dir: string) =>
    `$skillDir = Join-Path $HOME '${dir}'; New-Item -ItemType Directory -Force -Path $skillDir -ErrorAction Stop | Out-Null; Invoke-WebRequest -Uri '${skillUrl}' -OutFile (Join-Path $skillDir 'SKILL.md')`
  // The GitHub Pages mirror is static only, so it points to the production endpoint.
  const origin = typeof location === 'undefined' || location.hostname.endsWith('github.io') ? PRODUCTION : location.origin
  const url = `${origin}/api/mcp`
  const message = p.pastePrompt(`${siteUrl}llms.txt`)

  // [instruction, text to copy] pairs, each checked against the tool's own documentation.
  const setup: Record<Client, [string, string][]> = {
    claudeCode: [[p.clients.claudeCode, `claude mcp add --transport http --scope user vibe-dictionary ${url}`]],
    claudeDesktop: [[p.clients.claudeDesktop, url]],
    cursor: [[p.clients.cursor, mcpServers({ url })]],
    codex: [
      [p.clients.codex, `codex mcp add vibe-dictionary --url ${url}`],
      [p.clients.codexAlt, `[mcp_servers.vibe-dictionary]\nurl = "${url}"`],
    ],
    vscode: [[p.clients.vscode, url]],
    windsurf: [[p.clients.windsurf, mcpServers({ url, transport: 'http' })]],
    gemini: [[p.clients.gemini, `gemini mcp add --transport http --scope user vibe-dictionary ${url}`]],
    antigravity: [
      [p.clients.antigravity, `agy mcp add --type http vibe-dictionary ${url}`],
      [p.clients.antigravityAlt, mcpServers({ serverUrl: url })],
    ],
  }
  const skills = [[p.skillClaude, '.claude/skills/vibe-translator'], [p.skillCodex, '.agents/skills/vibe-translator']]

  return (
    <dialog ref={ref} className="connect" aria-labelledby="connect-title" onClose={onClose}
      onClick={event => { if (event.target === event.currentTarget) onClose() }}>
      <div className="connect-body">
        <header className="connect-head">
          <h2 id="connect-title">{p.title}</h2>
          <button type="button" className="btn btn-ghost" onClick={onClose}>{t.close}</button>
        </header>
        <p className="connect-lead">{p.lead(totalTerms)}</p>

        <section className="connect-section" aria-labelledby="connect-mcp">
          <h3 id="connect-mcp">{p.mcpTitle}</h3>
          <p>{p.mcpText}</p>
          <div className="tabs" role="tablist" aria-label={p.pick}>
            {CLIENT_IDS.map(id => (
              <button key={id} type="button" role="tab" id={`tab-${id}`} aria-controls="panel-client"
                aria-selected={client === id} tabIndex={client === id ? 0 : -1}
                onClick={() => setClient(id)}
                onKeyDown={event => {
                  if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
                  const step = event.key === 'ArrowRight' ? 1 : CLIENT_IDS.length - 1
                  const next = CLIENT_IDS[(CLIENT_IDS.indexOf(client) + step) % CLIENT_IDS.length]
                  setClient(next)
                  document.getElementById(`tab-${next}`)?.focus()
                }}>{CLIENTS[id]}</button>
            ))}
          </div>
          <div className="tab-panel" role="tabpanel" id="panel-client" aria-labelledby={`tab-${client}`}>
            {setup[client].map(([hint, code]) => (
              <Fragment key={code}>
                <p>{hint}</p>
                <Snippet code={code} t={t} />
              </Fragment>
            ))}
            <p className="hint">{p.mcpCheck}</p>
          </div>
        </section>

        <section className="connect-section" aria-labelledby="connect-skill">
          <h3 id="connect-skill">{p.skillTitle}</h3>
          <p>{p.skillText}</p>
          {skills.map(([hint, dir]) => (
            <Fragment key={dir}>
              <p>{hint}</p>
              <Snippet code={installBash(dir)} t={t} />
              <details className="connect-shell">
                <summary>Windows PowerShell</summary>
                <Snippet code={installPowerShell(dir)} t={t} />
              </details>
            </Fragment>
          ))}
          <p>{p.skillOther}</p>
          {skillText
            ? <CopyButton text={skillText} label={p.copyFile} done={t.copied} className="btn btn-small" />
            : <a className="btn btn-small" href={`${base}${SKILL_FILE}`} download="SKILL.md">{t.downloadSkill}</a>}
        </section>

        <section className="connect-section" aria-labelledby="connect-paste">
          <h3 id="connect-paste">{p.pasteTitle}</h3>
          <p>{p.pasteText}</p>
          <p className="connect-message">{message}</p>
          <CopyButton text={message} label={p.copyMessage} done={t.copied} className="btn btn-small" />
        </section>

        <details className="connect-advanced">
          <summary>{p.more}</summary>
          <div className="tab-panel">
            <h3>{p.domainsTitle}</h3>
            <p>{p.domainsText}</p>
            <ul className="file-list">
              {[{ id: 'vibe-dictionary-all', name: p.allTopics }, ...domains].map(domain => (
                <li key={domain.id}>
                  <span><strong>{domain.name}</strong><code>{domain.id}.SKILL.md</code></span>
                  <a className="btn btn-small" href={`${base}skills/${domain.id}.SKILL.md`} download>{t.downloadSkill}</a>
                </li>
              ))}
            </ul>
            <h3>{p.localTitle}</h3>
            <p>{p.localText}</p>
            <Snippet code={mcpServers({ command: 'node', args: ['/absolute/path/to/mcp/server.mjs'] })} t={t} />
            <p><a href={REPOSITORY} target="_blank" rel="noopener">{p.repo}</a></p>
            <h3>{p.dataTitle}</h3>
            <ul className="file-list">
              {[['llms.txt', p.llms], ['api/terms.json', p.json]].map(([path, desc]) => (
                <li key={path}>
                  <span><strong>{desc}</strong><code>{path}</code></span>
                  <span className="file-actions">
                    <CopyButton text={`${siteUrl}${path}`} label={t.copyShort} done={t.copied} className="btn btn-small btn-ghost" />
                    <a className="btn btn-small" href={`${base}${path}`} target="_blank" rel="noopener">{p.open}</a>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </details>
      </div>
    </dialog>
  )
}
