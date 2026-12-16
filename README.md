<img src="assets/icon.svg" width="64" height="64" alt="">

# Vibe Dictionary

**The words that make AI do what you mean.**

Vibe Dictionary is a free glossary of 1,500+ precise terms for prompting AI tools
in ten creative and technical domains: web UI, AI agents, audio, video, game dev,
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

## Use it in your AI agent

Open **Connect** on the site to copy the install command for your shell.

### 1. Install Vibe Translator

Vibe Translator automatically looks up precise terms when you describe a look,
feel, sound, or behavior in everyday words. It turns what you mean into a
specific prompt and asks a quick question when the answer would change the build.

For Claude Code, run one command to install the personal skill at
`~/.claude/skills/vibe-translator/SKILL.md`.

Bash / Zsh:

```sh
mkdir -p "$HOME/.claude/skills/vibe-translator" && curl -fsSL "https://vibedictionary.vercel.app/skills/vibe-translator.SKILL.md" -o "$HOME/.claude/skills/vibe-translator/SKILL.md"
```

Windows PowerShell:

```powershell
$skillDir = Join-Path $HOME '.claude/skills/vibe-translator'; New-Item -ItemType Directory -Force -Path $skillDir -ErrorAction Stop | Out-Null; Invoke-WebRequest -Uri 'https://vibedictionary.vercel.app/skills/vibe-translator.SKILL.md' -OutFile (Join-Path $skillDir 'SKILL.md')
```

In another client that supports skills, download **SKILL.md** from **Connect**
and save it in a `vibe-translator` folder in your client’s skills directory.
The full glossary and per-domain skills are available under **Advanced**.

### 2. Optional hosted MCP server

Vibe Translator uses the MCP tools when connected and reads the public catalog
otherwise.

Endpoint: `https://vibedictionary.vercel.app/api/mcp`

- Claude Code: `claude mcp add --transport http --scope user vibe-dictionary https://vibedictionary.vercel.app/api/mcp`
- Claude Desktop: Settings, Connectors, Add custom connector, paste the endpoint.
- Cursor: add this to `~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "vibe-dictionary": { "url": "https://vibedictionary.vercel.app/api/mcp" }
  }
}
```

The hosted endpoint runs on Vercel. To self-host it, use a deployment with
serverless functions (Vercel or Cloudflare Pages). GitHub Pages serves static
files only, so the endpoint does not work on the GitHub Pages mirror.

Tools: `search_vibe_terms`, `get_term_details`, `get_domain_glossary`.
Pass `locale: "fr"` for French output. English is the default.

### 3. Local MCP server

Clone the repository, run `npm ci && npm run generate:agent-assets`, then point
your client at the stdio server (Node.js 18+):

```json
{
  "mcpServers": {
    "vibe-dictionary": { "command": "node", "args": ["/absolute/path/to/mcp/server.mjs"] }
  }
}
```

### 4. Plain files for any LLM

- `llms.txt`: an index of the dictionary for language models
- `api/terms.json`: the full catalog as JSON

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
