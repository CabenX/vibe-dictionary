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
  media: { heading: 'See it', play: 'Play video', post: 'View on X', example: 'See an example', credit: 'Source' },
  translator: {
    label: 'Describe what feels wrong or what you want',
    placeholder: 'my jump feels floaty and hits feel weak',
    submit: 'Translate my prompt',
    matches: 'Matching terms',
    said: 'You said',
    include: 'Include in prompt',
    closest: 'Closest domain',
    promptLabel: 'Rewritten prompt',
    instructions: 'Apply these precise instructions:',
    none: 'No term matches this yet. Say what you see or hear, or browse the domains below.',
    browse: 'Browse domains',
    skillHint: 'The Vibe Translator skill does this inside your coding agent.',
    skillLink: 'Set it up',
  },
  sources: 'Sources',
  close: 'Close',
  footerInspired: 'Inspired by Poteto’s idea that knowing a field’s words lets you describe your vision, and by You Are Probably Not Dumb.',
  footerLangs: (names: string, more: boolean) => `Available in ${names}.${more ? ' More languages to come.' : ''}`,
  madeBy: 'Made by',
  theme: { night: 'Night', paper: 'Paper' },
  themeLabel: 'Theme',
  langLabel: 'Language',
  soon: 'Coming soon',
  panel: {
    title: 'Use the dictionary with your AI',
    lead: (terms: number) => `Three ways to give your AI the same ${terms} terms. Free, no account.`,
    mcpTitle: 'Let your AI look words up by itself',
    mcpText: 'Nothing to install. You connect it once through MCP (a standard plug that lets your AI assistant look words up in the dictionary by itself while you work).',
    pick: 'Pick your tool',
    mcpCheck: 'Then ask your AI: “Look up coyote time in Vibe Dictionary.”',
    clients: {
      claudeCode: 'Paste this command into your terminal.',
      claudeDesktop: 'Open Customize, then Connectors. Click “+ Add”, then “Add custom connector”. Paste this address, click Continue, pick “No sign-in” if asked, then Add. It also works on claude.ai.',
      cursor: 'Paste this into the file ~/.cursor/mcp.json. If the file already lists servers, add only the vibe-dictionary entry.',
      codex: 'Paste this command into your terminal. The Codex IDE extension shares the same settings.',
      codexAlt: 'Or add this to ~/.codex/config.toml:',
      vscode: 'Open a folder, press Ctrl+Shift+P (Cmd+Shift+P on Mac) and run “Chat: Open Customizations”. Select MCP Servers, then “+” in the User group. Choose HTTP, paste this address, name it vibe-dictionary, then pick Global and Copilot Global. In the chat, choose Copilot.',
      windsurf: 'Windsurf is now called Devin Desktop. Paste this into ~/.config/devin/mcp_config.json (on Windows: %APPDATA%\\devin\\mcp_config.json). If the file already lists servers, add only the vibe-dictionary entry.',
      gemini: 'Paste this command into your terminal. Since June 2026, personal Google plans can no longer use Gemini CLI: it needs a paid API key or a company licence. Otherwise, use Antigravity.',
      antigravity: 'Antigravity CLI: paste this command into your terminal.',
      antigravityAlt: 'Antigravity app or editor: add this to ~/.gemini/config/mcp_config.json.',
    },
    skillTitle: 'Translate vague requests automatically',
    skillText: 'Vibe Translator is a small instruction file (a “skill”): you say “the jump feels bad”, your AI finds the precise term and rewrites your request.',
    skillClaude: 'Claude Code: paste this command into your terminal.',
    skillCodex: 'Codex: paste this command into your terminal. If Codex does not use it by itself, type $vibe-translator in your request.',
    skillOther: 'Any other assistant: copy the file and paste it into your assistant’s instructions.',
    copyFile: 'Copy the file',
    pasteTitle: 'No setup: paste into any chatbot',
    pasteText: 'For ChatGPT, Gemini or Claude on the web: copy this message and send it at the start of a chat.',
    pastePrompt: (url: string) => `Use the Vibe Dictionary glossary: ${url}\nWhen I describe something in everyday words, find the matching precise terms there, explain each one in one plain line, then rewrite my request as a precise prompt. If you cannot open the link, tell me.`,
    copyMessage: 'Copy the message',
    more: 'More options: one topic only, your own computer, raw files',
    domainsTitle: 'One topic at a time',
    domainsText: 'A smaller file with only one topic’s words, for assistants with limited memory. Put it in your assistant’s skills folder or instructions.',
    allTopics: 'All topics',
    localTitle: 'Run it on your own computer',
    localText: 'For developers who prefer not to rely on our server. Download the project from GitHub, run “npm ci” then “npm run generate:agent-assets”, and add this to your tool, with the real folder path:',
    repo: 'Project on GitHub',
    dataTitle: 'Raw data files, for developers',
    llms: 'The whole list of terms as plain text',
    json: 'Every entry with all its fields',
    open: 'Open',
  },
}

export type Strings = typeof en

// Strings not yet translated beyond en/fr fall back to English.
type FallbackKey = 'stepsLabel' | 'steps' | 'copyLink' | 'media' | 'panel' | 'translator'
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
  media: { heading: 'À voir', play: 'Lire la vidéo', post: 'Voir sur X', example: 'Voir un exemple', credit: 'Source' },
  translator: {
    label: 'Décris ce qui cloche ou ce que tu veux',
    placeholder: 'mon saut flotte et les coups manquent d’impact',
    submit: 'Traduire mon prompt',
    matches: 'Termes trouvés',
    said: 'Tu as dit',
    include: 'Inclure dans le prompt',
    closest: 'Domaine le plus proche',
    promptLabel: 'Prompt réécrit',
    instructions: 'Applique ces instructions précises :',
    none: 'Aucun terme ne correspond pour l’instant. Dis ce que tu vois ou entends, ou parcours les domaines ci-dessous.',
    browse: 'Parcourir les domaines',
    skillHint: 'La skill Vibe Translator fait ça directement dans ton agent de code.',
    skillLink: 'L’installer',
  },
  sources: 'Sources',
  close: 'Fermer',
  footerInspired: 'Inspiré par l’idée de Poteto (connaître les mots d’un métier permet de décrire sa vision) et par You Are Probably Not Dumb.',
  footerLangs: (names, more) => `Disponible en : ${names}.${more ? ' D’autres langues arrivent.' : ''}`,
  madeBy: 'Fait par',
  theme: { night: 'Night', paper: 'Paper' },
  themeLabel: 'Thème',
  langLabel: 'Langue',
  soon: 'Bientôt',
  panel: {
    title: 'Utilise le dictionnaire avec ton IA',
    lead: terms => `Trois façons de donner à ton IA les mêmes ${terms} termes. Gratuit, sans compte.`,
    mcpTitle: 'Laisse ton IA chercher les mots toute seule',
    mcpText: 'Rien à installer. Tu la branches une fois avec MCP (une prise standard qui permet à ton assistant IA de chercher lui-même les mots dans le dictionnaire pendant que tu travailles).',
    pick: 'Choisis ton outil',
    mcpCheck: 'Ensuite, demande à ton IA : « Cherche coyote time dans Vibe Dictionary. »',
    clients: {
      claudeCode: 'Colle cette commande dans ton terminal.',
      claudeDesktop: 'Ouvre Personnaliser (Customize), puis Connecteurs. Clique sur « + Ajouter », puis « Ajouter un connecteur personnalisé ». Colle cette adresse, clique sur Continuer, choisis « sans connexion » (No sign-in) si on te le demande, puis Ajouter. Fonctionne aussi sur claude.ai.',
      cursor: 'Colle ceci dans le fichier ~/.cursor/mcp.json. Si le fichier contient déjà des serveurs, ajoute seulement l’entrée vibe-dictionary.',
      codex: 'Colle cette commande dans ton terminal. L’extension Codex pour éditeur utilise les mêmes réglages.',
      codexAlt: 'Ou ajoute ceci dans ~/.codex/config.toml :',
      vscode: 'Ouvre un dossier, appuie sur Ctrl+Shift+P (Cmd+Shift+P sur Mac) et lance « Chat: Open Customizations ». Choisis MCP Servers, puis « + » dans le groupe User. Prends HTTP, colle cette adresse, nomme-la vibe-dictionary, puis choisis Global et Copilot Global. Dans le chat, sélectionne Copilot.',
      windsurf: 'Windsurf s’appelle maintenant Devin Desktop. Colle ceci dans ~/.config/devin/mcp_config.json (sous Windows : %APPDATA%\\devin\\mcp_config.json). Si le fichier contient déjà des serveurs, ajoute seulement l’entrée vibe-dictionary.',
      gemini: 'Colle cette commande dans ton terminal. Depuis juin 2026, les abonnements Google personnels ne donnent plus accès à Gemini CLI : il faut une clé API payante ou une licence d’entreprise. Sinon, utilise Antigravity.',
      antigravity: 'Antigravity CLI : colle cette commande dans ton terminal.',
      antigravityAlt: 'Application ou éditeur Antigravity : ajoute ceci dans ~/.gemini/config/mcp_config.json.',
    },
    skillTitle: 'Traduis tes demandes floues automatiquement',
    skillText: 'Vibe Translator est un petit fichier d’instructions (un « skill ») : tu dis « le saut est nul », ton IA trouve le terme précis et reformule ta demande.',
    skillClaude: 'Claude Code : colle cette commande dans ton terminal.',
    skillCodex: 'Codex : colle cette commande dans ton terminal. Si Codex ne s’en sert pas de lui-même, écris $vibe-translator dans ta demande.',
    skillOther: 'Tout autre assistant : copie le fichier et colle-le dans les instructions de ton assistant.',
    copyFile: 'Copier le fichier',
    pasteTitle: 'Sans réglage : colle dans n’importe quel chatbot',
    pasteText: 'Pour ChatGPT, Gemini ou Claude sur le web : copie ce message et envoie-le au début d’une conversation.',
    pastePrompt: url => `Utilise le glossaire Vibe Dictionary : ${url}\nQuand je décris quelque chose avec des mots de tous les jours, trouve-y les termes précis, explique chacun en une phrase simple, puis reformule ma demande en prompt précis. Si tu ne peux pas ouvrir le lien, dis-le-moi.`,
    copyMessage: 'Copier le message',
    more: 'Autres options : un seul thème, ton ordinateur, fichiers bruts',
    domainsTitle: 'Un seul thème à la fois',
    domainsText: 'Un fichier plus petit avec les mots d’un seul thème, pour les assistants à mémoire limitée. Place-le dans le dossier de skills ou les instructions de ton assistant.',
    allTopics: 'Tous les thèmes',
    localTitle: 'Faire tourner le serveur sur ton ordinateur',
    localText: 'Pour les développeurs qui préfèrent ne pas dépendre de notre serveur. Télécharge le projet depuis GitHub, lance « npm ci » puis « npm run generate:agent-assets », et ajoute ceci dans ton outil, avec le vrai chemin du dossier :',
    repo: 'Le projet sur GitHub',
    dataTitle: 'Fichiers de données bruts, pour les développeurs',
    llms: 'La liste de tous les termes en texte simple',
    json: 'Toutes les fiches avec tous leurs champs',
    open: 'Ouvrir',
  },
}

export const STRINGS: Partial<Record<Locale, Strings>> & Record<CoreLocale, Strings> = { en, fr }

/** Resolves once STRINGS[locale] is filled. */
export async function loadStrings(locale: Locale) {
  if (STRINGS[locale]) return
  const { EXTRA_STRINGS } = await import('./i18n.extra.ts')
  for (const [id, strings] of Object.entries(EXTRA_STRINGS)) STRINGS[id as Locale] = { ...en, ...strings }
}
