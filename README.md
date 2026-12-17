<img src="assets/icon.svg" width="64" height="64" alt="">

# Vibe Dictionary

**The words that make AI do what you mean.**

Vibe Dictionary is a free glossary of 1,500+ precise terms for prompting AI tools
in eleven creative and technical domains: game dev, AI video & anime, web UI, AI agents, audio, video editing,
typography, 3D and lighting, motion UI, engineering, and copy and product.
Each entry gives the exact term, a plain definition, the symptom it fixes and a
sample prompt, in ten languages (English, French, Spanish, German, Portuguese,
Russian, Arabic, Chinese, Japanese, Korean).

**Open the site:** https://vibedictionary.vercel.app

## Why

"Make it pop" gets you a random result. "Add a subtle drop shadow with 8px blur
and raise the contrast of the headline" gets you what you pictured. The
dictionary helps you go from the vibe you have in mind to the words a model
understands.

## Use it with your AI

Open **Connect** on the site: it has copy-ready setup for each tool.

**Let your AI look words up by itself.** Nothing to install. Add this MCP server
address (MCP is a standard way to plug a tool into an AI assistant) to Claude Code,
Claude Desktop, Cursor, Codex, VS Code, Windsurf, Gemini CLI or Antigravity:

```
https://vibedictionary.vercel.app/api/mcp
```

For example, in Claude Code:

```sh
claude mcp add --transport http --scope user vibe-dictionary https://vibedictionary.vercel.app/api/mcp
```

**Translate vague requests automatically.** Vibe Translator is a skill (a small
instruction file) that turns everyday words into a precise prompt. **Connect** has
the install command for Claude Code and Codex. For other assistants, paste
[the file](https://vibedictionary.vercel.app/skills/vibe-translator.SKILL.md)
into their instructions.

**No setup.** Send this to any chatbot that can open links:
"Use the glossary at https://vibedictionary.vercel.app/llms.txt to rewrite my
request with precise terms."

### More options

- One topic only: smaller skill files per domain, under **Connect**.
- Your own computer: clone the repository, run
  `npm ci && npm run generate:agent-assets`, then point your tool at
  `node /absolute/path/to/mcp/server.mjs` (Node.js 22.18+).
- Raw data for developers: `llms.txt` and `api/terms.json`.
- Self-hosting: the MCP address needs serverless functions (Vercel or Cloudflare
  Pages). It does not work on the GitHub Pages mirror.

## Local development

Use Node.js 22.18+ on the Node 22 line, or Node.js 24+.

```sh
npm ci
npm run dev
npm run build
```

Add entries to the files under `src/data/terms/` (domains are listed in
`src/data/domains.ts`). Every build regenerates `public/llms.txt`,
`public/api/terms.json` and the `public/skills/*.SKILL.md` files, then copies
them to `dist/`. Set `SITE_URL` at build time to write your public address into
the translator skill. It defaults to the Vercel project’s production URL or
`https://vibedictionary.vercel.app`.

## Deployment

- **Vercel:** import the repository. `vercel.json` sets the Vite build, and
  `api/mcp.ts` serves the MCP endpoint at `/api/mcp`.
- **Cloudflare Pages:** build command `npm run build`, output directory `dist`,
  Node 24. `functions/api/mcp.ts` serves the MCP endpoint.
- **GitHub Pages:** `.github/workflows/deploy.yml` publishes the static site on
  every push to `main`.

Made by [@cabenX](https://x.com/cabenX).
