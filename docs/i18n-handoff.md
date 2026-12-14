# Dictionary localization handoff

The `zh` (Simplified Chinese) and `ja` (Japanese) overlays are ready for review.
Each covers the same 1,509 canonical term IDs and 10 domains as English in this
revision. No other locale is enabled by these files.

## Review this change

- The language menu and dictionary cards load Simplified Chinese and Japanese.
  Category labels, explanations, symptoms and vague examples are localized.
- Canonical English terms remain stable. Only add an optional `localTerm` when
  it is a genuine convention among practitioners. Keep product names, literal
  code, units, and the copyable `promptTemplate` unchanged.
- Demo copy and reference labels without localization continue to fall back
  to English. The English/French MCP and skill exports are unchanged.
- No native-language review of every translated entry is claimed.

## Verify the build

Use Node.js 22.18+ on the Node 22 line or Node.js 24+. In a clean checkout run
`npm ci`, then `npm run build`. The build regenerates
`dist/data/{en,fr,zh,ja}.json` and `dist/data/manifest.json`. Check that the
manifest lists those four languages. Each catalog should have 1,509 unique
IDs in the same order as English and 10 domains.

Run a local preview with `npm run preview`. Check the language menu and data
URLs, persistence on reload, search with text in each script, one domain
filter and the next page of cards. The production base path is
`/vibe-dictionary/`; test that path too if changing asset or fetch behavior.

Local review of this change: TypeScript and Vite production builds succeeded
with the relative base and the GitHub Pages base. Chrome at 1,440 px and
390 px showed working switching, reload, search, filters and pagination.
The manifest and four catalog URLs returned HTTP 200.

## Resume the remaining languages

The next planned catalogs are Arabic, German, Spanish, Korean, Brazilian
Portuguese and Russian. Work from the current English snapshot, not an old
generated catalog after new terms have been added. Reuse an existing queue
rather than rerun `prepare` on top of it.

1. With the English catalog generated, `node scripts/i18n/batches.mjs prepare`
   creates a fresh queue of source files (up to 20 terms per batch).
2. In an existing queue, use `node scripts/i18n/batches.mjs status` and
   `node scripts/i18n/batches.mjs next <locale>` to continue without
   regenerating validated batches. Preserve IDs, keys and symptom counts.
3. Before merging, validate both exact ID coverage and all required fields,
   not just the number of files. Run
   `node scripts/i18n/batches.mjs merge <locale>` only once the locale is complete.
   The generator advertises a locale as soon as it finds overlays for it;
   publishing incomplete overlays would activate a partially English locale.

No partial queues, generated site files or production configuration changes
belong in this pull request.
