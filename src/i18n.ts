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
  heroTitle: ['The words that make AI', 'do what you mean.'],
  heroLead: (terms: number, domains: number) =>
    `For anyone vibe coding games, sites, videos or audio. ${terms} terms across ${domains} crafts, each with a live demo and a prompt to copy.`,
  stepsLabel: 'How to use it',
  steps: [
    ['Search a vibe or a symptom', 'Say it your way: “floaty jump”.'],
    ['Try the demo', 'See or hear the example.'],
    ['Copy the prompt', 'Or connect your agent.'],
  ],
  quickTitle: 'Connect your agent in 30 seconds',
  quickText: 'Hosted MCP server, nothing to install. MCP is the standard way to plug a tool into an AI agent.',
  codeHint: 'Run this in your terminal.',
  desktopHint: 'Open Settings, then Connectors, click “Add custom connector” and paste this URL.',
  cursorHint: 'Add this to ~/.cursor/mcp.json.',
  skillTitle: 'Install Vibe Translator',
  skillInstallIntro: 'In Claude Code, run the command for your shell to install it at',
  skillOtherClients: 'For other clients that support skills, download SKILL.md and put it in a vibe-translator folder in the client’s skills directory.',
  advanced: 'Advanced: skills per domain, local server',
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
  copyLink: 'Copy link',
  why: 'Why it matters',
  demoLoading: 'Loading demo',
  media: { heading: 'See it', play: 'Play video', post: 'View post on X', example: 'See an example', credit: 'Source' },
  sources: 'Sources',
  close: 'Close',
  modalLead: (terms: number) => `Read-only access to the same ${terms} terms. No account, no hidden script: copy a config or download a file.`,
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
  translatorText: 'Turns vague requests into precise prompts automatically. Works with or without the MCP connection below.',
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

// Strings not yet translated beyond en/fr fall back to English.
type FallbackKey = 'stepsLabel' | 'steps' | 'quickTitle' | 'quickText' | 'codeHint' | 'desktopHint' | 'cursorHint' | 'skillTitle' | 'skillInstallIntro' | 'skillOtherClients' | 'advanced' | 'copyLink' | 'media'
export type ExtraStrings = Omit<Strings, FallbackKey>

const fr: Strings = {
  dir: 'ltr',
  loading: 'Chargement du dictionnaire',
  loadError: 'Le dictionnaire n’a pas pu être chargé.',
  retry: 'Réessayer',
  subtitle: 'Le dictionnaire du vibecoding',
  connect: 'Connecter un agent',
  heroTitle: ['Les mots pour que\u00a0l’IA', 'fasse ce que tu veux.'],
  heroLead: (terms, domains) =>
    `Pour toute personne qui vibecode des jeux, des sites, des vidéos ou du son. ${terms} termes dans ${domains} métiers, chacun avec une démo et un prompt à copier.`,
  stepsLabel: 'Comment s’en servir',
  steps: [
    ['Cherche une ambiance ou un problème', 'Avec tes mots : « saut flottant ».'],
    ['Essaie la démo', 'Regarde ou écoute l’exemple.'],
    ['Copie le prompt', 'Ou connecte ton agent.'],
  ],
  quickTitle: 'Connecte ton agent en 30 secondes',
  quickText: 'Serveur MCP hébergé, rien à installer. MCP est le standard pour brancher un outil à un agent IA.',
  codeHint: 'Lance ceci dans ton terminal.',
  desktopHint: 'Ouvre les réglages, puis Connecteurs, clique sur « Ajouter un connecteur personnalisé » et colle cette URL.',
  cursorHint: 'Ajoute ceci dans ~/.cursor/mcp.json.',
  skillTitle: 'Installe Vibe Translator',
  skillInstallIntro: 'Pour Claude Code, lance la commande de ton terminal. Le fichier sera installé ici :',
  skillOtherClients: 'Si ton agent prend en charge les skills, télécharge SKILL.md et place-le dans un dossier vibe-translator dans son répertoire de skills.',
  advanced: 'Avancé : skills par domaine, serveur local',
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
  copyLink: 'Copier le lien',
  why: 'Pourquoi ça compte',
  demoLoading: 'Chargement de la démo',
  media: { heading: 'À voir', play: 'Lire la vidéo', post: 'Voir la publication sur X', example: 'Voir un exemple', credit: 'Source' },
  sources: 'Sources',
  close: 'Fermer',
  modalLead: terms => `Accès en lecture seule aux mêmes ${terms} termes. Pas de compte, aucun script caché : tu copies une config ou tu télécharges un fichier.`,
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
  translatorText: 'Transforme automatiquement tes demandes floues en prompts précis. La connexion MCP ci-dessous est facultative.',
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
  if (STRINGS[locale]) return
  const { EXTRA_STRINGS } = await import('./i18n.extra.ts')
  for (const [id, strings] of Object.entries(EXTRA_STRINGS)) STRINGS[id as Locale] = { ...en, ...strings }
}
