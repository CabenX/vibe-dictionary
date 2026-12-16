// @ts-check
import { normalize, searchCatalog } from './search.mjs'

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
me mes mon n ne nos notre on ou par pas peu plus pour qu quand que qui quoi s sa se ses son sont sur t ta te tes ton tout
toute tous trop tu un une vos votre vraiment y je veux voudrais impression donne air semble ressemble apres avant`.split(/\s+/))

const CLAUSE_BREAK = /[.;:!?,\n。、，！？；…]+|\s(?:and|but|also|plus|then|et|mais|aussi|puis)\s/iu

// The complaints people type most, in English and French, with the terms that answer them. They are
// tested against the accent-free clause and win over word scoring, which cannot tell that a "floaty
// jump" is about jump height or that "sans impact" means hitstop.
/** @type {[RegExp, string[]][]} */
const HINTS = [
  [/(jump|saut).*(float|flott)|(float|flott).*(jump|saut)/, ['variable-jump', 'air-control']],
  [/(jump|saut).*(late\b|ledge|edge|bord\b|tard)|(ledge|rebord).*(jump|saut)/, ['coyote-time', 'input-buffering']],
  [/(\bhits?\b|punch|attacks?\b|\bcoups?\b|attaque).*(weak|soft|impact|weight|puissance|\bmous?\b|faible|poids)|impact.*(\bhits?\b|attack|\bcoups?\b)/, ['hitstop', 'screen-shake']],
  [/plasti/, ['pbr-rendering', 'roughness-map']],
  [/(voice|vocals|voix).*(buried|drown|lost|behind|noie|noye|couverte|derriere)/, ['audio-ducking-curve', 'vocal-presence']],
  [/(button|bouton).*(dead|nothing|feedback|mort|inerte|rien)/, ['active-press-scale']],
  [/(cuts?\b|coupes?\b|transition).*(abrupt|choppy|harsh|brutal|seche)/, ['j-cut', 'l-cut']],
  [/camera.*(stiff|rigid|jitter|shaky|raide|saccade|tremble)/, ['camera-damping']],
  [/(animation|menu|motion).*(stiff|robotic|mechanic|raide|robotique|mecanique)/, ['ease-out-curve', 'spring-physics']],
  [/(site|page|design|interface).*(generic|generique|cramped|boring|fade\b|charge)/, ['visual-hierarchy', 'whitespace-breathing']],
]

/** @param {Catalog} catalog @param {string} clause */
function hinted(catalog, clause) {
  const text = normalize(clause)
  const ids = HINTS.filter(([pattern]) => pattern.test(text)).flatMap(([, ids]) => ids)
  return ids.flatMap(id => catalog.terms.find(term => term.id === id) ?? [])
}

/**
 * Cuts the plural and verb endings of English and French, enough for "leaving" to meet "leave".
 * @param {string} word
 */
function stem(word) {
  if (word.length < 4) return word
  const base = word.replace(/(?:ings?|ed|es|s)$/u, '')
  return (base.length >= 3 ? base : word).replace(/e$/u, '').replace(/(\p{L})\1$/u, '$1')
}

/** @param {string} text */
function tokens(text) {
  /** @type {Set<string>} */
  const result = new Set()
  for (const word of normalize(text).split(' ')) {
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

/**
 * 1 for the same stem, 0.6 for a long shared beginning (flottant / flotte), otherwise 0.
 * @param {string} token
 * @param {Set<string>} words
 */
function similarity(token, words) {
  if (words.has(token)) return 1
  if (token.length >= 5) {
    const start = token.slice(0, 5)
    for (const word of words) if (word.startsWith(start)) return 0.6
  }
  return 0
}

/** @type {WeakMap<Catalog, ReturnType<typeof buildIndex>>} */
const indexes = new WeakMap()

/** @param {Catalog} catalog */
function buildIndex(catalog) {
  const df = new Map()
  const entries = catalog.terms.map(term => {
    const phrases = [term.term, term.localTerm ?? '', ...term.symptoms, term.vaguePrompt ?? '']
      .map(phrase => new Set(tokens(phrase))).filter(words => words.size)
    const context = new Set(tokens(`${term.shortDef} ${term.whyItMatters} ${term.subCategory}`))
    for (const word of new Set([...context, ...phrases.flatMap(words => [...words])])) df.set(word, (df.get(word) ?? 0) + 1)
    return { term, phrases, context }
  })
  const weight = (/** @type {string} */ token) => Math.log((entries.length + 1) / ((df.get(token) ?? 0) + 1))
  return { entries, weight }
}

/**
 * Ranked candidates for one piece of text.
 * @param {Catalog} catalog
 * @param {string} text
 */
function rank(catalog, text) {
  let index = indexes.get(catalog)
  if (!index) indexes.set(catalog, index = buildIndex(catalog))
  const words = tokens(text)
  if (!words.length) return []
  // Short inputs can hit the site search directly ("floaty jump", "screen shake").
  const exact = new Map(searchCatalog(catalog, text, catalog.locale).slice(0, 5).map((term, i) => [term.id, 6 - i]))

  return index.entries.map(({ term, phrases, context }) => {
    let best = 0
    const covered = new Map()
    for (const phrase of phrases) {
      let score = 0
      for (const word of words) {
        const match = similarity(word, phrase) * index.weight(word)
        score += match
        if (match > (covered.get(word) ?? 0)) covered.set(word, match)
      }
      best = Math.max(best, score)
    }
    let spread = 0
    for (const word of words) {
      spread += Math.max(covered.get(word) ?? 0, similarity(word, context) * index.weight(word) * 0.7)
    }
    // One phrase saying the same thing counts most; words found elsewhere in the entry break ties.
    return { term, score: best * 1.5 + spread + (exact.get(term.id) ?? 0), phrase: best }
  }).filter(result => result.phrase > 2 || exact.has(result.term.id))
    .sort((a, b) => b.score - a.score)
}

/**
 * The craft the whole description is about, so that "hits feel weak" in a sentence about a game does not
 * drift towards fonts or forms.
 * @param {ReturnType<typeof rank>} ranked
 */
function mainDomain(ranked) {
  const totals = new Map()
  for (const { term, score } of ranked.slice(0, 8)) totals.set(term.domain, (totals.get(term.domain) ?? 0) + score)
  return [...totals].sort((a, b) => b[1] - a[1])[0]?.[0]
}

/**
 * Top distinct terms for a description: each clause gets its best term first, so every complaint is
 * answered, then the remaining places go to close runners-up.
 * @param {Catalog} catalog
 * @param {string} text
 * @returns {Term[]}
 */
export function translateMatches(catalog, text) {
  const clauses = text.split(CLAUSE_BREAK).map(part => part.trim()).filter(Boolean)
  const whole = rank(catalog, text)
  const domain = mainDomain(whole)
  const byWords = (/** @type {ReturnType<typeof rank>} */ ranked) => {
    const boosted = ranked.map(result => ({ ...result, score: result.score * (result.term.domain === domain ? 1.3 : 1) }))
      .sort((a, b) => b.score - a.score)
    return boosted.filter(result => result.score >= boosted[0].score * 0.7).slice(0, 3).map(result => result.term)
  }
  const hints = clauses.map(part => hinted(catalog, part))
  const lists = clauses.map((part, i) => hints[i].length ? hints[i] : byWords(rank(catalog, part)))
  // The text as a whole helps when a complaint was split across clauses, and only adds noise once one is recognised.
  if (clauses.length > 1 && !hints.some(list => list.length)) lists.push(byWords(whole))
  const picked = new Map()
  for (let depth = 0; depth < 3; depth++) {
    for (const list of lists) {
      const term = list[depth]
      if (term && picked.size < MAX_MATCHES) picked.set(term.id, term)
    }
  }
  return [...picked.values()]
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
