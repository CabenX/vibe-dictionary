import type { ComponentType } from 'react'
import type { DomainId, FlatTermEntry, Locale } from '../types/dictionary'
import { AudioDemo } from './AudioDemo'
import { DEDICATED_DEMOS } from './dedicated'
import { DemoFallback, type DemoProps } from './DemoFallback'
import { GameDevDemo } from './GameDevDemo'
import { ParamDemo } from './ParamDemo'
import { VideoDemo } from './VideoDemo'
import { WebUIDemo } from './WebUIDemo'

/** Domains without hand-written demos rely on demoSpec or vaguePrompt. */
const demos: Partial<Record<DomainId, ComponentType<DemoProps>>> = {
  'web-ui': WebUIDemo,
  audio: AudioDemo,
  video: VideoDemo,
  gamedev: GameDevDemo,
}

type Props = { term: FlatTermEntry; locale?: Locale }

/** Order: dedicated demo, then demoSpec, then a vaguePrompt comparison. The last two work for any domain. */
export function DemoRenderer({ term, locale = 'en' }: Props) {
  const { domain, demoId, demoSpec, vaguePrompt } = term
  const Demo = demos[domain]
  if (Demo && demoId && DEDICATED_DEMOS.has(demoId)) return <Demo demoId={demoId} locale={locale} />
  if (demoSpec) return <ParamDemo key={term.id} spec={demoSpec} locale={locale} />
  if (vaguePrompt) {
    return <ParamDemo key={term.id} locale={locale}
      spec={{ kind: 'prompt-diff', vague: vaguePrompt, precise: term.promptTemplate, outcome: term.whyItMatters }} />
  }
  return <DemoFallback locale={locale} />
}
