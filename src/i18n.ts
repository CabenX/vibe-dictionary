import type { CoreLocale, Locale } from './types/dictionary'

export const LOCALES: Locale[] = ['en', 'fr', 'es', 'zh', 'ja', 'ko', 'de', 'pt', 'ru', 'ar']

export const LOCALE_NAMES: Record<Locale, string> = {
  en: 'English', fr: 'Français', es: 'Español', zh: '中文', ja: '日本語',
  ko: '한국어', de: 'Deutsch', pt: 'Português (Brasil)', ru: 'Русский', ar: 'العربية',
}
const PARTIAL_COVERAGE: Partial<Record<Locale, (done: string, total: string) => string>> = {
  es: (done, total) => `Traducción parcial: ${done} de ${total} fichas. El contenido sin traducir y los prompts para copiar están en inglés.`,
  ko: (done, total) => `일부 번역: 전체 ${total}개 항목 중 ${done}개를 번역했습니다. 미번역 내용과 복사할 프롬프트는 영어입니다.`,
  de: (done, total) => `Teilweise übersetzt: ${done} von ${total} Einträgen. Nicht übersetzte Inhalte und kopierbare Prompts sind auf Englisch.`,
  pt: (done, total) => `Tradução parcial: ${done} de ${total} verbetes. O conteúdo não traduzido e os prompts para copiar estão em inglês.`,
  ru: (done, total) => `Перевод неполный: ${done} из ${total} карточек. Непереведённые материалы и промпты для копирования — на английском.`,
  ar: (done, total) => `ترجمة جزئية: ${done} من ${total} مدخلًا. المحتوى غير المترجم والمطالبات القابلة للنسخ باللغة الإنجليزية.`,
}

export const languageTag = (locale: Locale) => locale === 'pt' ? 'pt-BR' : locale

export function partialCoverage(locale: Locale, done: number, total: number) {
  if (done >= total) return undefined
  const format = new Intl.NumberFormat(languageTag(locale)).format
  const describe = PARTIAL_COVERAGE[locale] ?? ((a, b) =>
    `Partial translation: ${a} of ${b} entries. Untranslated content and copyable prompts are in English.`)
  return describe(format(done), format(total))
}

const LOCALE_KEY = 'vd-locale'
const THEME_KEY = 'vd-theme'

export type Theme = 'night' | 'paper'

function stored(key: string) {
  try { return localStorage.getItem(key) } catch { return null }
}

export function save(key: 'locale' | 'theme', value: string) {
  try { localStorage.setItem(key === 'locale' ? LOCALE_KEY : THEME_KEY, value) } catch { /* private mode */ }
}

export function initialLocale(): Locale {
  const saved = stored(LOCALE_KEY)
  if (saved && (LOCALES as string[]).includes(saved)) return saved as Locale
  for (const lang of navigator.languages ?? [navigator.language]) {
    const base = lang.slice(0, 2).toLowerCase()
    if ((LOCALES as string[]).includes(base)) return base as Locale
  }
  return 'en'
}

export function initialTheme(): Theme {
  return stored(THEME_KEY) === 'paper' ? 'paper' : 'night'
}

/** Picks the plural form the language expects for n. `other` is always the fallback. */
export function plural(locale: Locale, n: number, forms: Partial<Record<Intl.LDMLPluralRule, string>> & { other: string }) {
  return forms[new Intl.PluralRules(locale).select(n)] ?? forms.other
}

const en = {
  dir: 'ltr' as 'ltr' | 'rtl',
  loading: 'Loading the dictionary',
  loadError: 'The dictionary could not be loaded.',
  retry: 'Try again',
  subtitle: 'The Vibecoding Dictionary',
  connect: 'Connect agent',
  heroTitle: ['Better words.', 'Sharper prompts.'],
  heroLead: (terms: number, domains: number) =>
    `Know the real name of what you see, and your agent builds what you meant. ${terms} terms across ${domains} crafts, each with a live demo and a prompt to copy.`,
  searchLabel: 'Search the dictionary',
  searchPlaceholder: 'Describe it your way: floaty jump, buried voice…',
  clear: 'Clear search',
  tryLabel: 'Try',
  tries: ['website', 'Apple glass', 'buried voice', 'floaty jump', 'video cut'],
  all: 'All',
  domainsLabel: 'Domains',
  downloadSkill: 'Download SKILL.md',
  results: (n: number) => `${n} ${n === 1 ? 'term' : 'terms'}`,
  forQuery: (q: string) => `for “${q}”`,
  emptyTitle: 'No term matches this yet.',
  emptyText: 'Try a shorter word, another domain, or describe what you see.',
  reset: 'Reset',
  showMore: (n: number, left: number) => `Show ${n} more (${left} left)`,
  scrollPrev: 'Previous domains',
  scrollNext: 'Next domains',
  youMightSay: 'You might call it',
  prompt: 'Prompt',
  copy: 'Copy prompt',
  copied: 'Copied',
  copyShort: 'Copy',
  why: 'Why it matters',
  demoLoading: 'Loading demo',
  sources: 'Sources',
  close: 'Close',
  modalTitle: 'Connect your agent',
  modalLead: (terms: number) => `Read-only access to the same ${terms} terms. No account, no hidden script: copy a config or download a file.`,
  tabMcp: 'MCP',
  tabSkill: 'SKILL.md',
  tabLlms: 'llms.txt & JSON',
  mcpHosted: 'Hosted server',
  mcpHostedText: 'Paste this into your MCP client config. The endpoint answers over HTTP.',
  mcpLocal: 'Local server',
  mcpLocalText: 'Clone the repository, run npm run build once, then point your client at the stdio server.',
  mcpTools: 'Tools exposed',
  tools: {
    search_vibe_terms: 'Find a term from a vague description.',
    get_term_details: 'Full entry: definition, symptoms, prompt.',
    get_domain_glossary: 'Every term of one domain at once.',
  } as Record<string, string>,
  mcpLocaleHint: 'Pass locale: "fr" for French answers. English is the default.',
  skillText: 'Drop a file into your agent’s skills folder. It loads the vocabulary when the task needs it.',
  skillAll: 'Full dictionary',
  recommended: 'Recommended',
  translatorText: 'Turns your vague prompts into precise terms using the dictionary.',
  llmsText: 'Plain files any model or script can read.',
  llmsDesc: 'Plain-text index for LLMs',
  jsonDesc: 'Structured catalog, every field',
  open: 'Open',
  footerInspired: 'Inspired by Poteto’s idea that knowing a field’s words lets you describe your vision, and by You Are Probably Not Dumb.',
  footerLangs: (names: string, more: boolean) => `Available in ${names}.${more ? ' More languages to come.' : ''}`,
  madeBy: 'Made by',
  theme: { night: 'Night', paper: 'Paper' },
  themeLabel: 'Theme',
  langLabel: 'Language',
  soon: 'Coming soon',
}

export type Strings = typeof en

const fr: Strings = {
  dir: 'ltr',
  loading: 'Chargement du dictionnaire',
  loadError: 'Le dictionnaire n’a pas pu être chargé.',
  retry: 'Réessayer',
  subtitle: 'Le dictionnaire du vibecoding',
  connect: 'Connecter un agent',
  heroTitle: ['Les bons mots', 'pour tes agents.'],
  heroLead: (terms, domains) =>
    `Connais le vrai nom de ce que tu vois, et ton agent construit ce que tu avais en tête. ${terms} termes dans ${domains} métiers, chacun avec une démo et un prompt à copier.`,
  searchLabel: 'Chercher dans le dictionnaire',
  searchPlaceholder: 'Décris-le à ta façon : saut flottant, voix noyée…',
  clear: 'Effacer la recherche',
  tryLabel: 'Essaie',
  tries: ['site internet', 'effet verre Apple', 'voix noyée', 'saut frustrant', 'transition vidéo'],
  all: 'Tous',
  domainsLabel: 'Domaines',
  downloadSkill: 'Télécharger SKILL.md',
  results: (n: number) => `${n} ${n === 1 ? 'terme' : 'termes'}`,
  forQuery: (q: string) => `pour « ${q} »`,
  emptyTitle: 'Aucun terme ne correspond pour l’instant.',
  emptyText: 'Essaie un mot plus court, un autre domaine, ou décris ce que tu vois.',
  reset: 'Réinitialiser',
  showMore: (n, left) => `Afficher ${n} ${n === 1 ? 'terme' : 'termes'} de plus (${left} ${left === 1 ? 'restant' : 'restants'})`,
  scrollPrev: 'Domaines précédents',
  scrollNext: 'Domaines suivants',
  youMightSay: 'Tu l’appellerais peut-être',
  prompt: 'Prompt',
  copy: 'Copier le prompt',
  copied: 'Copié !',
  copyShort: 'Copier',
  why: 'Pourquoi ça compte',
  demoLoading: 'Chargement de la démo',
  sources: 'Sources',
  close: 'Fermer',
  modalTitle: 'Connecter ton agent',
  modalLead: terms => `Accès en lecture seule aux mêmes ${terms} termes. Pas de compte, aucun script caché : tu copies une config ou tu télécharges un fichier.`,
  tabMcp: 'MCP',
  tabSkill: 'SKILL.md',
  tabLlms: 'llms.txt et JSON',
  mcpHosted: 'Serveur hébergé',
  mcpHostedText: 'Colle ceci dans la config de ton client MCP. Le point d’accès répond en HTTP.',
  mcpLocal: 'Serveur local',
  mcpLocalText: 'Clone le dépôt, lance npm run build une fois, puis fais pointer ton client vers le serveur stdio.',
  mcpTools: 'Outils disponibles',
  tools: {
    search_vibe_terms: 'Trouve un terme à partir d’une description floue.',
    get_term_details: 'La fiche complète : définition, symptômes, prompt.',
    get_domain_glossary: 'Tous les termes d’un domaine d’un coup.',
  },
  mcpLocaleHint: 'Passe locale: "fr" pour des réponses en français. L’anglais est la langue par défaut.',
  skillText: 'Dépose un fichier dans le dossier de skills de ton agent. Il charge le vocabulaire quand la tâche en a besoin.',
  skillAll: 'Dictionnaire complet',
  recommended: 'Recommandé',
  translatorText: 'Traduit tes prompts flous en termes précis via le dictionnaire.',
  llmsText: 'Des fichiers simples, lisibles par n’importe quel modèle ou script.',
  llmsDesc: 'Index texte pour les LLM',
  jsonDesc: 'Catalogue structuré, tous les champs',
  open: 'Ouvrir',
  footerInspired: 'Inspiré par l’idée de Poteto (connaître les mots d’un métier permet de décrire sa vision) et par You Are Probably Not Dumb.',
  footerLangs: (names, more) => `Disponible en : ${names}.${more ? ' D’autres langues arrivent.' : ''}`,
  madeBy: 'Fait par',
  theme: { night: 'Night', paper: 'Paper' },
  themeLabel: 'Thème',
  langLabel: 'Langue',
  soon: 'Bientôt',
}

export const STRINGS: Partial<Record<Locale, Strings>> & Record<CoreLocale, Strings> = { en, fr }

/** Resolves once STRINGS[locale] is filled. */
export async function loadStrings(locale: Locale) {
  if (!STRINGS[locale]) Object.assign(STRINGS, (await import('./i18n.extra.ts')).EXTRA_STRINGS)
}
