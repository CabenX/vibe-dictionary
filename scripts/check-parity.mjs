// Run after npm run generate:agent-assets. Compare the actual catalogs served by the site.
import { existsSync, readFileSync } from 'node:fs'
import { LOCALES, STRINGS, loadStrings, partialCoverage } from '../src/i18n.ts'
import { DOMAIN_TRANSLATIONS } from '../src/data/domainTranslations.ts'
import { DOMAINS } from '../src/data/domains.ts'

const read = locale => JSON.parse(readFileSync(new URL('../public/data/' + locale + '.json', import.meta.url)))
const base = read('en')
const manifest = read('manifest')
const source = new Map(JSON.parse(readFileSync(new URL('../public/api/terms.json', import.meta.url))).terms
  .map(term => [term.id, term]))
const issues = new Map()
function report(key, id) {
  const ids = issues.get(key) ?? []
  ids.push(id)
  issues.set(key, ids)
}
function check(value, path, id) {
  if (value == null || typeof value === 'string' && !value.trim() || Array.isArray(value) && !value.length)
    report(path + ' empty', id)
  else if (typeof value === 'object')
    for (const [k, child] of Object.entries(value)) check(child, path + '.' + k, id)
}

// Identical loanwords and French cognates are valid labels.
const shared = new Set(['dir', 'fr.prompt', 'es.prompt', 'pt.prompt', 'de.prompt', 'fr.sources', 'fr.media.credit'])
function ui(en, value, locale, path = '') {
  if (typeof en === 'function') {
    for (const n of [1, 2, 5]) ui(en(n, 12), value?.(n, 12), locale, path + '(' + n + ')')
  } else if (typeof en === 'object') {
    for (const [k, child] of Object.entries(en)) ui(child, value?.[k], locale, path ? path + '.' + k : k)
  } else if (!value?.trim() || (locale !== 'en' && en === value && !shared.has(path) && !shared.has(locale + '.' + path))) {
    report(locale + ' UI missing or untranslated', path)
  }
}

for (const locale of LOCALES) {
  await loadStrings(locale)
  ui(STRINGS.en, STRINGS[locale], locale)
  if (!['en', 'fr'].includes(locale) && partialCoverage(locale, 1, 2)?.startsWith('Partial translation'))
    report(locale + ' UI missing or untranslated', 'partialCoverage')
  if (!manifest.availableLocales.includes(locale)) {
    report('Missing catalog', locale)
    continue
  }
  const catalog = read(locale)
  const overlays = new Map()
  for (const domain of DOMAINS) {
    const file = new URL('../src/data/overlays/' + locale + '/' + domain.id + '.json', import.meta.url)
    if (existsSync(file)) overlays.set(domain.id, JSON.parse(readFileSync(file, 'utf8').replace(/^\uFEFF/, '')))
    for (const key of ['name', 'tagline', 'searchAliases']) {
      if (!(domain[key][locale] ?? DOMAIN_TRANSLATIONS[locale]?.[domain.id]?.[key]))
        report(locale + ' missing domain ' + key, domain.id)
    }
  }
  for (const group of ['domains', 'terms']) {
    const expected = new Map(base[group].map(item => [item.id, item]))
    const seen = new Set()
    for (const item of catalog[group]) {
      const { id } = item
      const prefix = locale + ' ' + group
      if (seen.has(id)) report(prefix + ' duplicate', id)
      seen.add(id)
      const en = expected.get(id)
      if (!en) { report(prefix + ' unknown', id); continue }
      const required = group === 'terms'
        ? ['term', 'domain', 'subCategory', 'shortDef', 'whyItMatters', 'symptoms', 'promptTemplate']
        : ['name', 'tagline', 'searchAliases', 'icon']
      check(item, prefix, id)
      for (const key of new Set([...required, ...Object.keys(en)]))
        if (!(key in item) && key !== 'localTerm') report(prefix + ' missing ' + key, id)
      if (item.domain !== en.domain) report(prefix + ' wrong domain', id)
      if (item.media?.kind === 'youtube') {
        const { start, end } = item.media
        if (!Number.isInteger(start) || start < 0 || end != null && (!Number.isInteger(end) || end <= start))
          report(prefix + ' invalid timestamp', id)
      }
      if (group !== 'terms') continue
      // Check provenance: a translated cognate like French "Animation" can equal the English text.
      for (const field of ['subCategory', 'shortDef', 'whyItMatters', 'symptoms', 'vaguePrompt', 'promptTemplate',
        'media.caption', 'demoSpec.vague', 'demoSpec.precise', 'demoSpec.outcome', 'demoSpec.sample',
        'demoSpec.labelBefore', 'demoSpec.labelAfter', ...(en.references ?? []).map((_, i) => 'references.' + i + '.label')]) {
        const get = obj => field.split('.').reduce((value, k) => value?.[k], obj)
        const original = get(source.get(id))
        if (!original) continue
        const translation = overlays.get(item.domain)?.[id]?.[field] ?? original[locale]
        if (translation == null) report(prefix + ' missing translation ' + field, id)
        else if (JSON.stringify(translation) !== JSON.stringify(get(item))) report(prefix + ' discarded ' + field, id)
      }
    }
    for (const id of expected.keys()) if (!seen.has(id)) report(locale + ' missing ' + group, id)
  }
}
for (const [issue, ids] of issues)
  console.error(issue, ids.length, process.argv.includes('--all') ? ids.join(', ') : ids.slice(0, 4).join(', '))
if (issues.size) process.exitCode = 1
