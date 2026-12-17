import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { LOCALES } from '../src/i18n.ts'
import { DOMAINS } from '../src/data/domains.ts'
import { DOMAIN_TRANSLATIONS } from '../src/data/domainTranslations.ts'
import { aiVideo } from '../src/data/terms/ai-video.ts'

const domain = DOMAINS.find(d => d.id === 'ai-video')
const ids = aiVideo.map(term => term.id).sort()
const fields = ['subCategory', 'shortDef', 'whyItMatters', 'vaguePrompt']

test('AI video follows games and uses unique terms and valid YouTube ranges', () => {
  assert.equal(DOMAINS[DOMAINS.findIndex(d => d.id === 'gamedev') + 1], domain)
  assert.ok(ids.length > 0)
  assert.equal(new Set(ids).size, ids.length)
  for (const { id, domain: category, term, media } of aiVideo) {
    assert.equal(category, domain.id, id)
    assert.match(term, /\S/, id)
    if (media?.kind !== 'youtube') continue
    assert.match(media.creator, /\S/, id)
    assert.match(media.videoId, /^[\w-]{11}$/, id)
    assert.ok(Number.isInteger(media.start) && media.start >= 0, id)
    assert.ok(Number.isInteger(media.end) && media.end > media.start, id)
  }
})

// Check source translations before the catalog generator can fall back to English.
for (const locale of LOCALES) {
  test(`AI video has complete entries in ${locale}`, async () => {
    const core = locale === 'en' || locale === 'fr'
    const translated = DOMAIN_TRANSLATIONS[locale]?.[domain.id]
    for (const key of ['name', 'tagline', 'searchAliases']) {
      const value = core ? domain[key][locale] : translated?.[key]
      assert.ok(value?.length, `${locale} domain ${key}`)
    }
    const overlay = core ? null : JSON.parse(await readFile(
      new URL(`../src/data/overlays/${locale}/ai-video.json`, import.meta.url), 'utf8'))
    if (!core) assert.deepEqual(Object.keys(overlay).sort(), ids)
    for (const term of aiVideo) {
      const field = key => core ? term[key]?.[locale] : overlay[term.id][key]
      const label = `${locale} ${term.id}`
      for (const key of fields) assert.match(field(key), /\S/, `${label} ${key}`)
      if (locale !== 'en') {
        assert.match(field('localTerm'), /\S/, label)
        assert.notEqual(field('shortDef'), term.shortDef.en, label)
      }
      const symptoms = field('symptoms')
      assert.ok(Array.isArray(symptoms) && symptoms.length > 0, label)
      assert.equal(symptoms.length, term.symptoms.en.length, label)
      for (const symptom of symptoms) assert.match(symptom, /\S/, label)
      // Copy-ready prompts and video captions are authored in English and French.
      if (core) {
        assert.match(field('promptTemplate'), /\S/, label)
        if (term.media) assert.match(term.media.caption[locale], /\S/, label)
      }
    }
  })
}
