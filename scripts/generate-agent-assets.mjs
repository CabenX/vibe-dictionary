import { mkdir, writeFile } from 'node:fs/promises'
import { ALL_TERMS, DOMAINS } from '../src/data/index.ts'
import { DEDICATED_DEMOS } from '../src/demos/dedicated.ts'
import { vibeTranslatorSkill } from './vibe-translator.mjs'

const publicDir = new URL('../public/', import.meta.url)
const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const domainIds = new Set(DOMAINS.map(domain => domain.id))
const termIds = new Set()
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
  '- [Vibe Translator Skill](/skills/vibe-translator.SKILL.md): turns vague requests into precise terms before implementing.',
  '- [Full catalog](/api/terms.json): English and French domains and terms as JSON.',
  '- [All-domain Agent Skill](/skills/vibe-dictionary-all.SKILL.md): glossary and example prompts.',
  '',
  '## Domains and terms',
  '',
  ...DOMAINS.flatMap(domain => [
    `- [${plainMarkdown(domain.name.en)}](/skills/${domain.id}.SKILL.md): ${plainMarkdown(domain.tagline.en)}`,
    ...ALL_TERMS.filter(term => term.domain === domain.id)
      .map(term => `  - ${plainMarkdown(term.term)} (${term.id}): ${plainMarkdown(term.shortDef.en)}`),
  ]),
].join('\n')

await Promise.all([
  write('llms.txt', index),
  write('skills/vibe-translator.SKILL.md',
    vibeTranslatorSkill({ terms: ALL_TERMS, domains: DOMAINS, site: process.env.SITE_URL })),
  write('api/terms.json', JSON.stringify({ domains: DOMAINS, terms: ALL_TERMS }, null, 2)),
  write('skills/vibe-dictionary-all.SKILL.md',
    skill('vibe-dictionary-all', `Find precise vocabulary and sample prompts for ${coverage}.`, DOMAINS)),
  ...DOMAINS.map(domain => write(
    `skills/${domain.id}.SKILL.md`,
    skill(`vibe-dictionary-${domain.id}`, `Find vocabulary and sample prompts for ${domain.name.en} in English and French.`, [domain]),
  )),
])
