// @ts-check

/** @param {string} text */
function normalize(text) {
  return text.toLowerCase().normalize('NFD')
    .replace(/\p{M}/gu, '')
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
  return tokens.every(token => words.some(word => word.startsWith(token))) ? 1 : 0
}

/**
 * @param {{ terms: import('../types/dictionary.ts').TermEntry[], domains: import('../types/dictionary.ts').DomainMeta[] }} catalog
 * @param {string} query
 * @param {import('../types/dictionary.ts').Locale} locale
 * @param {import('../types/dictionary.ts').DomainId} [domainFilter]
 */
export function searchCatalog({ terms, domains }, query, locale, domainFilter) {
  const candidates = domainFilter ? terms.filter(term => term.domain === domainFilter) : terms
  const normalizedQuery = normalize(query)
  if (!normalizedQuery) return candidates.slice()

  const tokens = normalizedQuery.split(' ')
  const domainAliases = new Map(domains.map(domain => [domain.id, [
    domain.id, domain.name[locale], ...domain.searchAliases[locale],
  ]]))

  return candidates.map(term => {
    const fields = [
      [term.term, term.id, ...Object.values(term.localTerm ?? {})],
      [...term.symptoms[locale], term.vaguePrompt?.[locale] ?? ''],
      [term.subCategory[locale]],
      [term.shortDef[locale]],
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
