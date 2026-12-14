import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import type { FlatTermEntry, Locale } from '../types/dictionary'

// The demo engines are a separate chunk, fetched when the first card scrolls into view.
const DemoRenderer = lazy(() => import('../demos/DemoRenderer').then(m => ({ default: m.DemoRenderer })))

type Props = { term: FlatTermEntry; locale: Locale; loadingLabel: string }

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

  const placeholder = <div className="demo-placeholder" role="status" aria-label={loadingLabel} />

  return (
    <div ref={ref} className="demo-frame" dir="ltr">
      <Suspense fallback={placeholder}>
        {visible ? <DemoRenderer term={term} locale={locale} /> : placeholder}
      </Suspense>
    </div>
  )
}
