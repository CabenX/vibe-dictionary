// @ts-check

/** @param {string} text */
export function normalize(text) {
  // Width variants should match (e.g. ｶﾞ and ガ). Fold accents for Latin and
  // Arabic input, but recompose other scripts so marks that distinguish letters
  // survive (e.g. Japanese バ vs パ and Russian И vs Й).
  return text.normalize('NFKC').toLowerCase().normalize('NFD')
    .replace(/([\p{Script=Latin}\p{Script=Arabic}])\p{M}+/gu, '$1')
    .normalize('NFC')
    .replace(/œ/g, 'oe')
    .replace(/æ/g, 'ae')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
}

/**
 * @param {string[]} values
 * @param {string} query
 * @param {string[]} tokens
 */
function fieldScore(values, query, tokens) {
  const fields = values.map(normalize)
  if (fields.includes(query)) return 3
  if (fields.some(value => ` ${value} `.includes(` ${query} `))) return 2
  const words = fields.join(' ').split(' ')
  return tokens.every(token => words.some(word =>
    UNSPACED.test(token) ? word.includes(token) : word.startsWith(token))) ? 1 : 0
}

// Chinese, Japanese and Korean do not separate words with spaces the way the other languages do.
const UNSPACED = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u

/**
 * Accepts both the multilingual source shape (`{ en, fr }`) and the flat single-language one.
 * @param {any} value
 * @param {string} locale
 */
function pick(value, locale) {
  if (value == null || typeof value === 'string' || Array.isArray(value)) return value
  return value[locale] ?? value.en
}

/**
 * @template {import('../types/dictionary.ts').TermEntry | import('../types/dictionary.ts').FlatTermEntry} T
 * @param {{ terms: T[], domains: (import('../types/dictionary.ts').DomainMeta | import('../types/dictionary.ts').LocalizedDomainMeta)[] }} catalog
 * @param {string} query
 * @param {import('../types/dictionary.ts').Locale} locale
 * @param {import('../types/dictionary.ts').DomainId} [domainFilter]
 * @returns {T[]}
 */
export function searchCatalog({ terms, domains }, query, locale, domainFilter) {
  const candidates = domainFilter ? terms.filter(term => term.domain === domainFilter) : terms
  const normalizedQuery = normalize(query)
  if (!normalizedQuery) return candidates.slice()

  const tokens = normalizedQuery.split(' ')
  const domainAliases = new Map(domains.map(domain => [domain.id, [
    domain.id, pick(domain.name, locale), ...pick(domain.searchAliases, locale),
  ]]))

  return candidates.map(term => {
    const fields = [
      [term.term, term.id, ...(typeof term.localTerm === 'string' ? [term.localTerm] : Object.values(term.localTerm ?? {}))],
      [...pick(term.symptoms, locale), pick(term.vaguePrompt, locale) ?? ''],
      [pick(term.subCategory, locale)],
      [pick(term.shortDef, locale)],
      domainAliases.get(term.domain) ?? [],
    ]
    for (const [index, values] of fields.entries()) {
      const score = fieldScore(values, normalizedQuery, tokens)
      if (score) return { term, score: (fields.length - index) * 4 + score }
    }

    // Let a query such as "youtube son avant image" match across fields.
    return { term, score: fieldScore(fields.flat(), normalizedQuery, tokens) ? 1 : 0 }
  }).filter(result => result.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(result => result.term)
}
