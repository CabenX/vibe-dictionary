import assert from 'node:assert/strict'
import { test } from 'node:test'
import { searchCatalog } from '../src/data/search.mjs'

const domain = { id: 'web-ui', name: 'Interface', searchAliases: [] }
function get(terms, query, locale) {
  const catalog = {
    domains: [domain],
    terms: terms.map(([id, localTerm]) => ({
      id, domain: domain.id, localTerm, term: id, shortDef: 'Fixture', subCategory: 'Fixture', symptoms: [],
    })),
  }
  return searchCatalog(catalog, query, locale).map(term => term.id)
}

test('Japanese dakuten and handakuten are distinct, not disposable accents', () => {
  const terms = [['bus', 'バス'], ['path', 'パス'], ['hasu', 'ハス']]
  assert.deepEqual(get(terms, 'バス', 'ja'), ['bus'])
  assert.deepEqual(get(terms, 'パス', 'ja'), ['path'])
  assert.deepEqual(get(terms, 'ハス', 'ja'), ['hasu'])
})

test('half-width and decomposed Japanese compose to the expected matches', () => {
  const terms = [['glass', 'ガラス'], ['bus', 'バス'], ['path', 'パス']]
  assert.deepEqual(get(terms, 'ｶﾞﾗｽ', 'ja'), ['glass'])
  assert.deepEqual(get(terms, 'ｶﾞﾗｽ'.normalize('NFKD'), 'ja'), ['glass'])
  assert.deepEqual(get(terms, 'ﾊﾞｽ', 'ja'), ['bus'])
  assert.deepEqual(get(terms, 'ﾊﾟｽ', 'ja'), ['path'])
  assert.deepEqual(get(terms, 'ラス', 'ja'), ['glass'])
})

test('French accent folding and ligature expansions still work', () => {
  const terms = [['grade', 'Étalonnage'], ['node-a', 'Nœud central']]
  assert.deepEqual(get(terms, 'etalonnage', 'fr'), ['grade'])
  assert.deepEqual(get(terms, 'ÉTALONNAGE', 'fr'), ['grade'])
  assert.deepEqual(get(terms, 'noeud', 'fr'), ['node-a'])
})

test('width and case fold predictably for compatible Latin characters', () => {
  const terms = [['one', 'Skeleton Loader']]
  assert.deepEqual(get(terms, 'ＳＫＥＬＥＴＯＮ', 'en'), ['one'])
  assert.deepEqual(get(terms, '𝐒𝐊𝐄𝐋𝐄𝐓𝐎𝐍', 'en'), ['one'])
})

test('Arabic accepts an unvocalized query, and Korean composes Hangul', () => {
  assert.deepEqual(get([['settings', 'إِعْدَاد']], 'اعداد', 'ar'), ['settings'])
  assert.deepEqual(get([['effects', '음향효과']], '향효', 'ko'), ['effects'])
  assert.deepEqual(get([['effects', '음향효과']], '향효'.normalize('NFD'), 'ko'), ['effects'])
})

test('canonical normalization retains distinct Cyrillic letters', () => {
  const terms = [['short-i', 'й'], ['i', 'и']]
  assert.deepEqual(get(terms, 'й', 'ru'), ['short-i'])
  assert.deepEqual(get(terms, 'и', 'ru'), ['i'])
})

test('an optional domain filter is still respected', () => {
  const catalog = { domains: [domain, { ...domain, id: 'audio' }], terms: [
    { id: 'bus-a', domain: 'audio', term: 'Bus', localTerm: 'バス', symptoms: [], subCategory: 'Mix', shortDef: '' },
    { id: 'bus-b', domain: 'web-ui', term: 'Bus', localTerm: 'バス', symptoms: [], subCategory: 'UI', shortDef: '' },
  ]}
  assert.deepEqual(searchCatalog(catalog, 'ﾊﾞｽ', 'ja', 'audio').map(t => t.id), ['bus-a'])
})
