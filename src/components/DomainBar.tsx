import type { Strings } from '../i18n'
import type { DomainId, DomainMeta, Locale } from '../types/dictionary'

type Props = {
  t: Strings
  locale: Locale
  domains: DomainMeta[]
  active: DomainId | null
  counts: Record<DomainId | 'all', number>
  onSelect: (domain: DomainId | null) => void
}

export function DomainBar({ t, locale, domains, active, counts, onSelect }: Props) {
  const current = domains.find(domain => domain.id === active)
  const items: [DomainId | null, string, number][] = [
    [null, t.all, counts.all],
    ...domains.map(d => [d.id, d.name[locale], counts[d.id]] as [DomainId, string, number]),
  ]

  return (
    <nav className="domains" aria-label={t.domainsLabel}>
      <div className="shell">
        <div className="domain-tabs">
          {items.map(([id, name, count]) => (
            <button key={id ?? 'all'} type="button" className="domain-tab" aria-pressed={active === id}
              onClick={() => onSelect(id)}>
              {name}<span className="count">{count}</span>
            </button>
          ))}
        </div>
        {current && (
          <div className="domain-info">
            <p>{current.tagline[locale]}</p>
            <a className="btn btn-small btn-ghost" href={`/skills/${current.id}.SKILL.md`} download>
              ↓ {t.downloadSkill}
            </a>
          </div>
        )}
      </div>
    </nav>
  )
}
