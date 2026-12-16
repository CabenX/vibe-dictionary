import assert from 'node:assert/strict'
import { readdir } from 'node:fs/promises'
import { test } from 'node:test'
import { rewritePrompt, translateMatches } from '../src/data/translate.mjs'

const dir = new URL('../src/data/terms/', import.meta.url)
const terms = []
for (const file of (await readdir(dir)).filter(name => name.endsWith('.ts'))) {
  for (const value of Object.values(await import(new URL(file, dir)))) if (Array.isArray(value)) terms.push(...value)
}
const catalog = locale => ({
  locale,
  domains: [],
  terms: terms.map(term => ({
    ...term,
    localTerm: term.localTerm?.[locale],
    ...Object.fromEntries(['subCategory', 'shortDef', 'whyItMatters', 'symptoms', 'promptTemplate', 'vaguePrompt']
      .map(key => [key, term[key]?.[locale]])),
  })),
})
const en = catalog('en')
const fr = catalog('fr')
const ids = (source, text) => translateMatches(source, text).map(term => term.id)

// [catalog, what a user types, term ids that must all appear]
const CASES = [
  [en, 'jump feels late after leaving the ledge', ['coyote-time']],
  [en, 'hits feel weak', ['hitstop']],
  [en, 'everything looks like plastic', ['pbr-rendering']],
  [en, 'my jump feels floaty and hits feel weak', ['variable-jump', 'hitstop']],
  [fr, 'mon saut flotte et les coups manquent d’impact', ['variable-jump', 'hitstop']],
  // No hand-written hint covers this one: word scoring alone.
  [en, 'the orbit stops abruptly and touch dragging feels stiff', ['orbit-controls-damping']],
]

for (const [source, text, expected] of CASES) {
  test(`translator: ${text}`, () => {
    const found = ids(source, text)
    for (const id of expected) assert.ok(found.includes(id), `${id} not in ${found}`)
    assert.ok(found.length <= 5 && new Set(found).size === found.length)
  })
}

test('translator: nothing to match gives no term', () => {
  assert.deepEqual(ids(en, 'qzxv blorf'), [])
  assert.deepEqual(ids(en, '   '), [])
})

test('rewritten prompt keeps the user text and appends each template', () => {
  const matches = translateMatches(en, 'hits feel weak')
  const prompt = rewritePrompt('hits feel weak', matches, 'Apply:')
  assert.ok(prompt.startsWith('hits feel weak\n\nApply:\n1. '))
  assert.ok(matches.every(term => prompt.includes(term.promptTemplate)))
})
