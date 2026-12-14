export type Locale = 'en' | 'fr'
export type DomainId =
  | 'web-ui' | 'ai-agents' | 'audio' | 'video' | 'gamedev'
  | 'typography' | '3d-lighting' | 'motion-ui' | 'engineering' | 'copy-product'
export type LocalizedText = Record<Locale, string>
export type LocalizedList = Record<Locale, string[]>

export type ReferenceLink = {
  label: LocalizedText
  url: string
  source: string
}

export type CssProps = Record<string, string>
export type Bezier = [number, number, number, number]

/** Data for the reusable demo engines in src/demos/ParamDemo.tsx. CSS keys may be camelCase or kebab-case. */
export type DemoSpec =
  | { kind: 'typography'; sample: LocalizedText; beforeCss: CssProps; afterCss: CssProps; labelBefore?: LocalizedText; labelAfter?: LocalizedText }
  | { kind: 'color'; swatches: string[]; bgBefore: string; fgBefore: string; bgAfter: string; fgAfter: string; sample: LocalizedText }
  /** beforeStyle/afterStyle apply to the container, except in 'z-index' mode where they apply to the first (highlighted) item. */
  | { kind: 'layout'; mode: 'grid' | 'flex' | 'spacing' | 'alignment' | 'z-index'; beforeStyle: CssProps; afterStyle: CssProps; itemCount?: number }
  | { kind: 'easing'; beforeBezier: Bezier; afterBezier: Bezier; durationMs?: number }
  /** With filterType, freq* is the filter frequency on a noteHz tone (gainDb applies to 'peaking', after only).
   *  Without it, freq* is the pitch of the tone itself. detune is in cents, after only. */
  | { kind: 'audio-preset'; filterType?: 'lowpass' | 'highpass' | 'bandpass' | 'peaking'; freqBefore: number; freqAfter: number; gainDb?: number; detune?: number; noteHz?: number }
  | { kind: 'prompt-diff'; vague: LocalizedText; precise: LocalizedText; outcome: LocalizedText }

export type TermEntry = {
  id: string
  domain: DomainId
  subCategory: LocalizedText
  term: string
  localTerm?: Partial<Record<Locale, string>>
  partOfSpeech?: string
  shortDef: LocalizedText
  whyItMatters: LocalizedText
  symptoms: LocalizedList
  promptTemplate: LocalizedText
  /** Only for terms with a hand-written demo listed in src/demos/dedicated.ts. */
  demoId?: string
  /** Used when there is no dedicated demo. */
  demoSpec?: DemoSpec
  /** What a beginner types when they lack the word. Shown as a prompt comparison if nothing else applies. */
  vaguePrompt?: LocalizedText
  references?: ReferenceLink[]
}

export type DomainMeta = {
  id: DomainId
  name: LocalizedText
  tagline: LocalizedText
  searchAliases: LocalizedList
  icon: string
}
