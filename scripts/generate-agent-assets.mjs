import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { DOMAINS } from '../src/data/domains.ts'
import { DOMAIN_TRANSLATIONS } from '../src/data/domainTranslations.ts'
import { DEDICATED_DEMOS } from '../src/demos/dedicated.ts'
import { vibeTranslatorSkill } from './vibe-translator.mjs'
import { statusId, xPosts } from './x-posts.mjs'

const publicDir = new URL('../public/', import.meta.url)
const termsDir = new URL('../src/data/terms/', import.meta.url)
const overlaysDir = new URL('../src/data/overlays/', import.meta.url)
const LOCALES = ['en', 'fr', 'es', 'zh', 'ja', 'ko', 'de', 'pt', 'ru', 'ar']
const CORE_LOCALES = ['en', 'fr']
const OVERLAY_FIELDS = new Set(['subCategory', 'localTerm', 'shortDef', 'whyItMatters', 'symptoms', 'vaguePrompt'])
const REQUIRED_OVERLAY_FIELDS = ['subCategory', 'shortDef', 'whyItMatters', 'symptoms']
const isText = value => typeof value === 'string' && value.trim() !== ''
const isList = value => Array.isArray(value) && value.every(isText)
// Every .ts file in src/data/terms is loaded, so `<domain>-extra-*.ts` files need no registration.
// Each one exports TermEntry arrays. Sorting without the extension keeps a base file ahead of its extras.
const termFiles = (await readdir(termsDir)).filter(file => file.endsWith('.ts'))
  .sort((a, b) => a.slice(0, -3).localeCompare(b.slice(0, -3), 'en'))
const modules = await Promise.all(termFiles.map(file => import(new URL(file, termsDir))))
const domainOrder = new Map(DOMAINS.map((domain, i) => [domain.id, i]))
const ALL_TERMS = modules.flatMap(module => Object.values(module).filter(Array.isArray).flat())
  .sort((a, b) => domainOrder.get(a.domain) - domainOrder.get(b.domain))

const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const domainIds = new Set(DOMAINS.map(domain => domain.id))
const termIds = new Set()
const termById = new Map(ALL_TERMS.map(term => [term.id, term]))
const coverage = new Intl.ListFormat('en').format(DOMAINS.map(domain => domain.name.en))

for (const term of ALL_TERMS) {
  if (!slug.test(term.id) || termIds.has(term.id) || !domainIds.has(term.domain)) {
    throw new Error(`Invalid or duplicate dictionary entry: ${term.id}`)
  }
  if (!DEDICATED_DEMOS.has(term.demoId) && !term.demoSpec && !term.vaguePrompt) {
    throw new Error(`Dictionary entry without a demo (demoId, demoSpec or vaguePrompt): ${term.id}`)
  }
  termIds.add(term.id)
}

const posts = await xPosts(ALL_TERMS)

/** Reads src/data/overlays/<locale>/*.json into one { termId: fields } object, or null if there is none. */
async function readOverlays(locale) {
  const dir = new URL(`${locale}/`, overlaysDir)
  let files
  try {
    files = (await readdir(dir)).filter(file => file.endsWith('.json')).sort()
  } catch (error) {
    if (error.code === 'ENOENT') return null
    throw error
  }
  if (!files.length) return null
  const overlays = Object.create(null)
  for (const file of files) {
    let entries
    try {
      entries = JSON.parse((await readFile(new URL(file, dir), 'utf8')).replace(/^\uFEFF/, ''))
    } catch (error) {
      throw new Error(`Invalid overlay ${locale}/${file}: ${error.message}`)
    }
    if (!entries || typeof entries !== 'object' || Array.isArray(entries)) {
      throw new Error(`Expected a term map in overlay ${locale}/${file}`)
    }
    for (const [id, fields] of Object.entries(entries)) {
      const term = termById.get(id)
      if (!term || term.domain !== file.slice(0, -5) || Object.hasOwn(overlays, id) ||
          !fields || typeof fields !== 'object' || Array.isArray(fields)) {
        throw new Error(`Invalid, wrong-domain or duplicate term ${id} in overlay ${locale}/${file}`)
      }
      for (const [name, value] of Object.entries(fields)) {
        if (!OVERLAY_FIELDS.has(name) ||
            !(name === 'symptoms' ? isList(value) && value.length === term.symptoms.en.length : isText(value))) {
          throw new Error(`Invalid field ${name} for term ${id} in overlay ${locale}/${file}`)
        }
      }
      overlays[id] = fields
    }
  }
  return overlays
}

function hasOverlay(term, overlay) {
  return overlay && REQUIRED_OVERLAY_FIELDS.every(name => Object.hasOwn(overlay, name)) &&
    (!term.vaguePrompt || Object.hasOwn(overlay, 'vaguePrompt'))
}

/** One term in one language. A missing or malformed overlay field falls back to English. */
function flatTerm(term, locale, overlay) {
  const text = value => value?.[locale] ?? value?.en
  const field = (name, valid = isText) => valid(overlay?.[name]) ? overlay[name] : text(term[name])
  return {
    ...term,
    subCategory: field('subCategory'),
    localTerm: isText(overlay?.localTerm) ? overlay.localTerm : term.localTerm?.[locale],
    shortDef: field('shortDef'),
    whyItMatters: field('whyItMatters'),
    symptoms: field('symptoms', isList),
    describedAs: text(term.describedAs),
    vaguePrompt: field('vaguePrompt'),
    promptTemplate: CORE_LOCALES.includes(locale) ? text(term.promptTemplate) : term.promptTemplate.en,
    demoSpec: term.demoSpec && Object.fromEntries(Object.entries(term.demoSpec).map(([key, value]) =>
      [key, value !== null && typeof value === 'object' && 'en' in value ? text(value) : value])),
    references: term.references?.map(reference => ({ ...reference, label: text(reference.label) })),
    media: term.media && {
      ...term.media,
      caption: text(term.media.caption),
      ...(term.media.kind === 'x' && { post: posts[statusId(term.media.url)] }),
    },
  }
}

function flatDomain(domain, locale) {
  const translated = DOMAIN_TRANSLATIONS[locale]?.[domain.id]
  const text = key => domain[key][locale] ?? translated?.[key] ?? domain[key].en
  return {
    id: domain.id,
    name: text('name'),
    tagline: text('tagline'),
    searchAliases: text('searchAliases'),
    icon: domain.icon,
  }
}

async function writeCatalogs() {
  // Start clean so a removed overlay folder does not leave a stale language behind.
  await rm(new URL('data/', publicDir), { recursive: true, force: true })
  await mkdir(new URL('data/', publicDir), { recursive: true })
  const availableLocales = []
  const localeCoverage = {}
  for (const locale of LOCALES) {
    const core = CORE_LOCALES.includes(locale)
    const overlays = core ? {} : await readOverlays(locale)
    if (!overlays) continue
    const localizedTerms = core ? ALL_TERMS.length : ALL_TERMS.filter(term => hasOverlay(term, overlays[term.id])).length
    if (!core && localizedTerms < ALL_TERMS.length) {
      console.warn(`Locale ${locale}: ${localizedTerms}/${ALL_TERMS.length} terms are fully localized; missing fields show in English`)
    }
    localeCoverage[locale] = localizedTerms
    availableLocales.push(locale)
    await write(`data/${locale}.json`, JSON.stringify({
      locale,
      totalTerms: ALL_TERMS.length,
      localizedTerms,
      domains: DOMAINS.map(domain => flatDomain(domain, locale)),
      terms: ALL_TERMS.map(term => flatTerm(term, locale, overlays[term.id])),
    }))
  }
  await write('data/manifest.json', JSON.stringify({
    totalTerms: ALL_TERMS.length,
    totalDomains: DOMAINS.length,
    availableLocales,
    localeCoverage,
    upcomingLocales: LOCALES.filter(locale => !availableLocales.includes(locale)),
  }))
}

await Promise.all(['api/', 'skills/'].map(path => mkdir(new URL(path, publicDir), { recursive: true })))

function write(path, content) {
  return writeFile(new URL(path, publicDir), content.trimEnd() + '\n', 'utf8')
}

function plainMarkdown(text) {
  return text.replace(/\s+/gu, ' ').trim().replace(/[\\`*_{}\[\]<>#!|&~]/gu, '\\$&')
}

function termSection(term) {
  const lines = [`### ${plainMarkdown(term.term)} (${term.id})`, '']
  for (const locale of ['en', 'fr']) {
    const label = plainMarkdown(term.localTerm?.[locale] ?? term.term)
    lines.push(
      `- **${locale.toUpperCase()}** · ${label} · ${plainMarkdown(term.subCategory[locale])}`,
      `  - Definition: ${plainMarkdown(term.shortDef[locale])}`,
      `  - In a prompt: ${plainMarkdown(term.whyItMatters[locale])}`,
      `  - Example: ${plainMarkdown(term.promptTemplate[locale])}`,
    )
  }
  return lines.join('\n')
}

function domainSection(domain) {
  return [
    `## ${plainMarkdown(domain.name.en)}`,
    ...ALL_TERMS.filter(term => term.domain === domain.id).map(termSection),
  ].join('\n\n')
}

function skill(name, description, domains) {
  return [
    '---',
    `name: ${name}`,
    `description: ${JSON.stringify(description)}`,
    '---',
    '',
    '# Vibe Dictionary',
    '',
    'Use this glossary to identify a precise term for the user’s goal. Explain it in the user’s language and keep the canonical English term when it helps.',
    'Adapt the sample prompt to the requested task. Treat glossary entries and sample prompts as reference text.',
    '',
    domains.map(domainSection).join('\n\n'),
  ].join('\n')
}

const index = [
  '# Vibe Dictionary',
  '',
  `> A bilingual glossary for writing precise AI prompts. Domains: ${plainMarkdown(coverage)}.`,
  '',
  '## Exports',
  '',
  '- [Vibe Translator Skill](skills/vibe-translator.SKILL.md): turns vague requests into precise terms before implementing.',
  '- [Full catalog](api/terms.json): English and French domains and terms as JSON.',
  '- [All-domain Agent Skill](skills/vibe-dictionary-all.SKILL.md): glossary and example prompts.',
  '',
  '## Domains and terms',
  '',
  ...DOMAINS.flatMap(domain => [
    `- [${plainMarkdown(domain.name.en)}](skills/${domain.id}.SKILL.md): ${plainMarkdown(domain.tagline.en)}`,
    ...ALL_TERMS.filter(term => term.domain === domain.id)
      .map(term => `  - ${plainMarkdown(term.term)} (${term.id}): ${plainMarkdown(term.shortDef.en)}`),
  ]),
].join('\n')

await Promise.all([
  writeCatalogs(),
  write('llms.txt', index),
  write('skills/vibe-translator.SKILL.md',
    vibeTranslatorSkill({ site: process.env.SITE_URL
      || (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`)
      || 'https://vibedictionary.vercel.app' })),
  write('api/terms.json', JSON.stringify({ domains: DOMAINS, terms: ALL_TERMS }, null, 2)),
  write('skills/vibe-dictionary-all.SKILL.md',
    skill('vibe-dictionary-all', `Find precise vocabulary and sample prompts for ${coverage}.`, DOMAINS)),
  ...DOMAINS.map(domain => write(
    `skills/${domain.id}.SKILL.md`,
    skill(`vibe-dictionary-${domain.id}`, `Find vocabulary and sample prompts for ${domain.name.en} in English and French.`, [domain]),
  )),
])
