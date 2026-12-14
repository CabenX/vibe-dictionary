<img src="assets/icon.svg" width="64" height="64" alt="">

# Vibe Dictionary

A bilingual glossary for writing more precise prompts, organised in ten domains
(see `src/data/domains.ts`).

## Local development

Use Node.js 22.18+ on the Node 22 line, or Node.js 24+.

```sh
npm ci
npm run dev
npm run build
```

Add entries to the files under `src/data/terms/`. Every build regenerates
`public/llms.txt`, `public/api/terms.json` and the `public/skills/*.SKILL.md`
files (one per domain, the full pack and `vibe-translator.SKILL.md`), then copies them to `dist/`. Set
`SITE_URL` at build time to write the public address into the translator skill. Use an exported skill as a `SKILL.md` file
in the skill directory supported by your client.

## MCP access

After generating the catalog with `npm run build` or `npm run generate:agent-assets`,
configure your client to run `node` with the absolute path to `mcp/server.mjs`
as its argument. The stdio server works with Node.js 18+.

For Cloudflare Pages, use this repository as the project root, `npm run build`
as the build command, and `dist` as the output directory. Set the build runtime
to a supported Node version, for example Node 24. The Pages Function serves
the public, read-only MCP endpoint at `https://<your-site>/api/mcp`.

Both transports expose `search_vibe_terms`, `get_term_details` and
`get_domain_glossary`. Pass `locale: "fr"` for French output. English is the
default.
