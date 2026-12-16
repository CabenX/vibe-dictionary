// @ts-check
import { normalize } from './search.mjs'

/**
 * "Translate my prompt": maps an everyday description to dictionary terms, with no server and no AI.
 * The site search needs every word of a query to match, which a whole sentence never does, so this
 * scores the words of each clause against the symptoms people actually type, rarer words weighing more.
 * @typedef {import('../types/dictionary.ts').LocaleCatalog} Catalog
 * @typedef {import('../types/dictionary.ts').FlatTermEntry} Term
 */

const MAX_MATCHES = 5
const UNSPACED = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]+/gu

// Words that describe the act of complaining rather than the problem.
const STOPWORDS = new Set(`a an and are as at be been but by can do does doesn dont for from get gets getting got had has have
how i if in into is isn it its just like look looks looking make makes me more my not of on or our out over should so some
something that the their them then there these they thing things this to too up very want wants was we when where which
while will with would you your feel feels feeling felt everything anything seem seems really bit little lot also after before
manque manquent manquer lack lacks missing no sans au aux avec c ce ces cette chose comme d dans de des du elle elles en est et faire fait il ils j je l la le les leur m ma mais
me mes mon n ne nos notre on ou par pas peu plus pour qu quand que qui quoi s sa se ses sont sur t ta te tes ton tout
toute tous trop tu un une vos votre vraiment y je veux voudrais impression donne air semble ressemble apres avant`.split(/\s+/))

// Keep comparisons ("plus vite") and paired objects ("between A and B") together.
const CLAUSE_BREAK = /[.;:!?\n。、！？；…]+|,\s*(?=(?:mon |ma |my |the |le |la |les |je |i ))|\s+(?:and also|et aussi|en plus|also|then|puis|(?<!en )plus(?! (?:vite|haut|fort|faible|lent|bas|tard|tôt|tot|que))|(?:mais|but)(?! (?:nothing|rien))|(?<!\b(?:between|entre)\s+(?:\S+\s+){0,4}\S+\s)(?:and|et)(?! (?:sound|son|image|video|vidéo)\b))\s+/iu

// The complaints people type most, in English and French, with the terms that answer them. They are
// tested against the accent-free clause and win over word scoring, which cannot tell that a "floaty
// jump" is about jump height or that "sans impact" means hitstop.
/** @type {[RegExp, string[]][]} */
const HINTS = [
  [/\b(physics|physique)\b.*(pas naturel|bizarre|artificiel|unnatural|weird|wrong|off)/, ['rigid-body-physics', 'ragdoll-physics', 'frame-independent-damping']],
  [/\b(audio|son|sound|voice|voix)\b.*\b(decale|retard|delayed|late|behind|out of sync)\b/, ['waveform-audio-sync', 'hitstop-sound-sync']],
  [/\b(jeu|game)\b.*\b(decale|laggy|delayed|out of sync)\b/, ['responsive-controls', 'frame-budget', 'simulation-desync']],
  [/\b(son|audio|sound|volume)\b.*\b(faible|bas|quiet|low|weak|inaudible)\b/, ['lufs-integrated-loudness', 'gain-staging', 'dynamic-compression']],
  [/(jump|saut).*(pas naturel|unnatural|lune|moon|bizarre)/, ['variable-jump', 'air-control', 'input-buffering']],
  [/(jump|saut).*(float|flott)|(float|flott).*(jump|saut)/, ['variable-jump', 'air-control']],
  [/(jump|saut).*(late\b|ledge|edge|bord\b|tard)|(ledge|rebord).*(jump|saut)/, ['coyote-time', 'input-buffering']],
  [/(\bhits?\b|punch|attacks?\b|\bcoups?\b|attaque).*(weak|soft|impact|weight|puissance|\bmous?\b|faible|poids)|impact.*(\bhits?\b|attack|\bcoups?\b)/, ['hitstop', 'screen-shake']],
  [/plasti/, ['pbr-rendering', 'roughness-map']],
  [/(voice|vocals|voix).*(buried|drown|lost|behind|noie|noye|couverte|derriere)/, ['audio-ducking-curve', 'vocal-presence']],
  [/(button|bouton).*(dead|nothing|feedback|mort|inerte|rien)/, ['active-press-scale']],
  [/(cuts?\b|coupes?\b|transition).*(abrupt|choppy|harsh|brutal|seche)/, ['j-cut', 'l-cut']],
  [/camera.*(explosion|impact|choc)/, ['screen-shake']],
  [/camera.*(stiff|rigid|jitter|shaky|raide|saccade|tremble)/, ['camera-damping']],
  [/(animation|menu|motion).*(stiff|robotic|mechanic|raide|robotique|mecanique)/, ['ease-out-curve', 'spring-physics']],
  [/(site|page|design|interface).*(generic|generique|cramped|boring|fade\b|charge)/, ['visual-hierarchy', 'whitespace-breathing']],
]

/**
 * Cuts the plural and verb endings of English and French, enough for "leaving" to meet "leave".
 * @param {string} word
 */
function stem(word) {
  if (/^saut(?:er|e|ent|s)?$/.test(word)) return 'saut'
  if (word.length < 4) return word
  const base = word.replace(/(?:ings?|ed|es|s)$/u, '')
  return (base.length >= 3 ? base : word).replace(/e$/u, '').replace(/(\p{L})\1$/u, '$1')
}

/** @param {string} text */
function tokens(text) {
  /** @type {Set<string>} */
  const result = new Set()
  const normalized = normalize(text).replace(/\b(?:pas naturel(?:le)?|not natural|artificiel(?:le)?)\b/g, 'unnatural')
  for (const word of normalized.split(' ')) {
    if (!word) continue
    const runs = word.match(UNSPACED)
    // Chinese, Japanese and Korean have no spaces to split on: compare pairs of characters.
    if (runs) for (const run of runs) for (let i = 0; i < run.length - 1; i++) result.add(run.slice(i, i + 2))
    for (const part of word.replace(UNSPACED, ' ').split(' ')) {
      if (part.length > 1 && !STOPWORDS.has(part)) result.add(stem(part))
    }
  }
  return [...result]
}

/** @type {WeakMap<Catalog, ReturnType<typeof buildIndex>>} */
const indexes = new WeakMap()

/** @param {string[]} words */
const pairs = words => words.slice(1).map((word, i) => words[i] + ' ' + word)

/** @param {Catalog} catalog */
function buildIndex(catalog) {
  /** @type {Map<string, Set<Term>>} */
  const postings = new Map()
  const entries = new Map(catalog.terms.map(term => {
    const names = [term.term, term.id, term.localTerm ?? ''].filter(Boolean).map(normalize)
    const descriptions = Array.isArray(term.describedAs) ? term.describedAs : []
    const phrases = [...names, ...term.symptoms, term.vaguePrompt ?? '', ...descriptions].map(text => {
      const words = tokens(text)
      for (const word of words) {
        let terms = postings.get(word)
        if (!terms) postings.set(word, terms = new Set())
        terms.add(term)
      }
      return { words, pairs: pairs(words) }
    })
    return [term, { names, phrases }]
  }))
  return { entries, postings, byId: new Map(catalog.terms.map(term => [term.id, term])) }
}

/** @param {string} text */
function domainHint(text) {
  if (/\b(audio|son|sound|music|musique|mic|micro|voix|voice|podcast)\b/.test(text)) return 'audio'
  if (/\b(jeu|jeux|game|games|gaming|perso|player|jump|saut)\b/.test(text)) return 'gamedev'
  if (/\b(video|montage|film|footage)\b/.test(text)) return 'video'
  if (/\b(site|website|page|web|interface)\b/.test(text)) return 'web-ui'
}

/**
 * Score only phrases sharing a word. Rare stems count more and adjacent pairs
 * beat scattered matches. Domain context breaks ties without excluding other crafts.
 * @param {ReturnType<typeof buildIndex>} index
 * @param {string} text
 * @param {string | undefined} domain
 */
function rank({ entries, postings, byId }, text, domain) {
  const hint = HINTS.find(([pattern]) => pattern.test(text))
  if (hint) {
    const matches = hint[1].flatMap(id => byId.get(id) ?? [])
    if (matches.length) return matches.slice(0, 3)
  }
  const words = tokens(text)
  const bigrams = new Set(pairs(words))
  /** @type {Map<string, number>} */
  const weights = new Map()
  /** @type {Set<Term>} */
  const candidates = new Set()
  for (const word of words) {
    const terms = postings.get(word)
    if (!terms) continue
    weights.set(word, Math.log(1 + entries.size / terms.size))
    for (const term of terms) candidates.add(term)
  }

  /** @type {{term: Term, score: number}[]} */
  const ranked = []
  for (const term of candidates) {
    const entry = entries.get(term)
    if (!entry) continue
    let best = entry.names.includes(text) ? 100 : 0
    const covered = new Set()
    for (const phrase of entry.phrases) {
      let score = 0
      let hits = 0
      for (const word of phrase.words) {
        const weight = weights.get(word)
        if (!weight) continue
        covered.add(word)
        score += weight
        hits++
      }
      if (!hits) continue
      if (phrase.pairs.some(pair => bigrams.has(pair))) score += 4
      best = Math.max(best, score * (0.7 + 0.3 * hits / phrase.words.length))
    }
    // A single shared stem is weak evidence unless it is very rare or an exact name.
    if (covered.size < 2 && best < (words.length > 1 ? 7 : 6)) continue
    if (best < 3) continue
    const score = (best + covered.size) * (term.domain === domain ? 1.25 : 1)
    ranked.push({ term, score })
  }
  ranked.sort((a, b) => b.score - a.score)
  const close = ranked.filter(item => item.score >= ranked[0].score * 0.55).map(item => item.term)
  return close.slice(0, 3)
}

const INTRO = /^(?:(?:je (?:travaille sur|fais|cree|developpe|monte)|i (?:am |m )?(?:work(?:ing)? on|making|building|editing)) (?:un |une |mon |ma |a |an |my )?(?:jeu(?: video)?|(?:platform |video )?game|video|website|site|page)|bonjour|hello|salut|euh|well|ok)$/

/** @param {Catalog} catalog @param {string} text */
export function translateSegments(catalog, text) {
  let index = indexes.get(catalog)
  if (!index) indexes.set(catalog, index = buildIndex(catalog))
  const context = text.split(/[.,;!?\n]/).map(part => domainHint(normalize(part))).find(Boolean)
  const groups = []
  for (const part of text.split(CLAUSE_BREAK)) {
    // A spoken introduction may end with a comma before an arbitrary subject.
    const comma = part.indexOf(',')
    const issue = comma >= 0 && INTRO.test(normalize(part.slice(0, comma))) ? part.slice(comma + 1) : part
    const fragment = issue.trim().replace(/^(?:et aussi|en plus|also|mais|and|but|et|plus)\s+/iu, '')
    const clause = normalize(fragment)
    if (!clause || INTRO.test(clause)) continue
    const domain = domainHint(clause) ?? context
    const matches = rank(index, clause, domain)
    groups.push({ fragment, matches, domain: matches[0]?.domain ?? domain })
  }
  return groups
}

/** Preserve the compact flat result for callers outside the grouped UI.
 * @param {Catalog} catalog @param {string} text
 */
export function translateMatches(catalog, text) {
  const groups = translateSegments(catalog, text)
  const terms = [0, 1, 2].flatMap(i => groups.flatMap(group => group.matches[i] ?? []))
  return [...new Set(terms)].slice(0, MAX_MATCHES)
}

/**
 * The user's own words, followed by the precise instructions of each matched term.
 * @param {string} text
 * @param {Term[]} matches
 * @param {string} heading
 */
export function rewritePrompt(text, matches, heading) {
  return [text.trim(), '', heading,
    ...matches.map((term, i) => `${i + 1}. ${term.term}: ${term.promptTemplate}`)].join('\n')
}
