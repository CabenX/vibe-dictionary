import { useEffect, useRef, useState } from 'react'
import { DemoRenderer } from '../demos/DemoRenderer'
import type { Locale, TermEntry } from '../types/dictionary'

type Props = { term: TermEntry; locale: Locale; loadingLabel: string }

/** Mounts the demo only when its frame nears the viewport, and unmounts it once far away,
 *  so 60 cards never run 60 canvases at once. */
export function LazyDemo({ term, locale, loadingLabel }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (!('IntersectionObserver' in window)) { setVisible(true); return }
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: '250px 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="demo-frame">
      {visible
        ? <DemoRenderer term={term} locale={locale} />
        : <div className="demo-placeholder" role="status" aria-label={loadingLabel} />}
    </div>
  )
}
