/** Languages every source entry in src/data/terms is written in. */
export type CoreLocale = 'en' | 'fr'
export type Locale = CoreLocale | 'es' | 'zh' | 'ja' | 'ko' | 'de' | 'pt' | 'ru' | 'ar'
export type DomainId =
  | 'web-ui' | 'ai-agents' | 'audio' | 'video' | 'gamedev'
  | 'typography' | '3d-lighting' | 'motion-ui' | 'engineering' | 'copy-product'
export type LocalizedText = Record<CoreLocale, string> & Partial<Record<Locale, string>>
export type LocalizedList = Record<CoreLocale, string[]> & Partial<Record<Locale, string[]>>

export type ReferenceLink = {
  label: LocalizedText
  url: string
  source: string
}

export type XPost = {
  name: string
  handle: string
  avatar?: string
  text: string
  date: string
  image?: string
  video: boolean
}

export type TermMedia = {
  creator: string
  caption: LocalizedText
} & (
  | { kind: 'youtube'; videoId: string; start: number }
  /** `post` is added to the catalogs from src/data/x-posts.json, never written by hand. */
  | { kind: 'x'; url: string; post?: XPost }
  | { kind: 'link'; url: string }
  | { kind: 'image'; src: string; url: string; license: string; licenseUrl: string }
)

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
  describedAs?: LocalizedList
  promptTemplate: LocalizedText
  /** Only for terms with a hand-written demo listed in src/demos/dedicated.ts. */
  demoId?: string
  /** Used when there is no dedicated demo. */
  demoSpec?: DemoSpec
  /** What a beginner types when they lack the word. Shown as a prompt comparison if nothing else applies. */
  vaguePrompt?: LocalizedText
  references?: ReferenceLink[]
  media?: TermMedia
}

export type DomainMeta = {
  id: DomainId
  name: LocalizedText
  tagline: LocalizedText
  searchAliases: LocalizedList
  icon: string
}

/* Single-language shapes written to public/data/<locale>.json and consumed by the front end. */

type Flat<T> = {
  [K in keyof T]: T[K] extends LocalizedText ? string
    : T[K] extends LocalizedText | undefined ? string | undefined
    : T[K]
}
type FlatEach<T> = T extends unknown ? Flat<T> : never

export type FlatDemoSpec = FlatEach<DemoSpec>
export type FlatReferenceLink = Flat<ReferenceLink>
export type FlatTermMedia = FlatEach<TermMedia>

export type FlatTermEntry = Omit<TermEntry,
  'subCategory' | 'localTerm' | 'shortDef' | 'whyItMatters' | 'symptoms' | 'describedAs' | 'promptTemplate' | 'demoSpec' | 'vaguePrompt' | 'references' | 'media'
> & {
  subCategory: string
  localTerm?: string
  shortDef: string
  whyItMatters: string
  symptoms: string[]
  describedAs?: string[]
  promptTemplate: string
  demoSpec?: FlatDemoSpec
  vaguePrompt?: string
  references?: FlatReferenceLink[]
  media?: FlatTermMedia
}

export type LocalizedDomainMeta = {
  id: DomainId
  name: string
  tagline: string
  searchAliases: string[]
  icon: string
}

export type LocaleCatalog = {
  locale: Locale
  totalTerms: number
  localizedTerms?: number
  domains: LocalizedDomainMeta[]
  terms: FlatTermEntry[]
}

export type Manifest = {
  totalTerms: number
  totalDomains: number
  availableLocales: Locale[]
  localeCoverage?: Partial<Record<Locale, number>>
  upcomingLocales: Locale[]
}
