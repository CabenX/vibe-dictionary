import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { LOCALES, STRINGS, loadStrings } from '../src/i18n.ts'
import { searchCatalog } from '../src/data/search.mjs'

// Uses the same generated catalogs as the browser. Run npm run generate:agent-assets first.
for (const locale of LOCALES) {
  test('Home suggestions return results in ' + locale, async () => {
    await loadStrings(locale)
    const catalog = JSON.parse(readFileSync(new URL('../public/data/' + locale + '.json', import.meta.url)))
    const empty = STRINGS[locale].tries.filter(query => !searchCatalog(catalog, query, locale).length)
    assert.deepEqual(empty, [])
  })
}
