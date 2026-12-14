import { useEffect, useRef, useState } from 'react'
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

  const tabs = useRef<HTMLDivElement>(null)
  const [edges, setEdges] = useState({ start: false, end: false })

  function measure() {
    const node = tabs.current
    if (!node) return
    const start = node.scrollLeft > 1
    const end = node.scrollLeft + node.clientWidth < node.scrollWidth - 1
    setEdges(prev => prev.start === start && prev.end === end ? prev : { start, end })
  }

  // Tab widths change with the locale, the counts and the font loading, so observe the tabs too.
  useEffect(() => {
    const node = tabs.current
    if (!node) return
    const observer = new ResizeObserver(measure)
    for (const element of [node, ...node.children]) observer.observe(element)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    tabs.current?.querySelector('[aria-pressed="true"]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }, [active])

  const scroll = (direction: 1 | -1) =>
    tabs.current?.scrollBy({ left: direction * tabs.current.clientWidth * 0.7 })

  return (
    <nav className="domains" aria-label={t.domainsLabel}>
      <div className="shell">
        <div className="domain-scroller">
          <div className="domain-tabs" ref={tabs} onScroll={measure}
            data-start={edges.start || undefined} data-end={edges.end || undefined}>
            {items.map(([id, name, count]) => (
              <button key={id ?? 'all'} type="button" className="domain-tab" aria-pressed={active === id}
                onClick={() => onSelect(id)}>
                {name}<span className="count">{count}</span>
              </button>
            ))}
          </div>
          {edges.start && (
            <button type="button" className="domain-arrow domain-arrow-start" tabIndex={-1}
              aria-label={t.scrollPrev} onClick={() => scroll(-1)}>‹</button>
          )}
          {edges.end && (
            <button type="button" className="domain-arrow domain-arrow-end" tabIndex={-1}
              aria-label={t.scrollNext} onClick={() => scroll(1)}>›</button>
          )}
        </div>
        {current && (
          <div className="domain-info">
            <p>{current.tagline[locale]}</p>
            <a className="btn btn-small btn-ghost" href={`${import.meta.env.BASE_URL}skills/${current.id}.SKILL.md`} download>
              ↓ {t.downloadSkill}
            </a>
          </div>
        )}
      </div>
    </nav>
  )
}
