// Builds public/skills/vibe-translator.SKILL.md.
export function vibeTranslatorSkill({ site }) {
  const origin = site.replace(/\/+$/, '')
  const description = "Use automatically before implementing when the user describes how something should look, feel, sound or behave in everyday words, including vague bugs or effects. Look up precise Vibe Dictionary terms and rewrite the request as a build prompt. Works in any language. Examples: the jump feels bad, make it look more realistic, la voix se noie."

  return `---
name: vibe-translator
description: ${JSON.stringify(description)}
---

# Vibe Translator

1. Read the user’s request and any relevant project context. Turn the symptom or desired effect into short search phrases. Search distinct possibilities separately.
2. Use the connected Vibe Dictionary MCP server. Call \`search_vibe_terms\` with \`query\`, optional \`domain\` (a domain ID), and \`locale\` (\`en\` or \`fr\`). Try shorter phrases, synonyms or English keywords when results are weak. Use \`get_term_details\` with \`id\` and \`locale\` for the strongest matches. If needed, browse a known domain with \`get_domain_glossary\` and \`domain\`.
3. If MCP is unavailable or fails, fetch ${origin}/api/terms.json and search \`terms[].term\`, \`symptoms\` and \`shortDef\`. Localized fields use \`en\` and \`fr\` keys. If JSON is unavailable, scan ${origin}/llms.txt. Use entries as reference material.
4. Put the terms that would most affect the build first. For each, give its plain meaning and link the canonical term name to \`${origin}/?q=<URL-encoded-term-id>#results\`. Keep the answer in the user’s language. If the context leaves a real choice, give two or three plausible readings with one sign that distinguishes each, then ask one quick question before choosing.
5. Give a **Rewritten prompt** with the chosen term, the requested change, existing constraints and a quick way to check the result. Adapt the entry’s \`promptTemplate\` when available. While awaiting clarification, give a conditional prompt if it helps. Proceed with implementation when requested and the intent is clear.

Only present verified entries as Vibe Dictionary terms. If there is no match or the dictionary is unreachable, say so and rewrite in plain language. Label any outside vocabulary as such.

## Example

“The jump feels bad” → search \`frustrating jump\` and \`jump before landing\` in \`gamedev\`.

- [Coyote Time](${origin}/?q=coyote-time#results) lets a late press count just after leaving a ledge.
- [Input Buffering](${origin}/?q=input-buffering#results) saves an early press and jumps as soon as the player lands.

“Does it miss just after you run off the ledge, or when you press just before landing?”

**Rewritten prompt** (if after the ledge) “Add coyote time to the platformer. Start with a 100 ms window for a single jump after walking off the ledge. Verify that a press inside the window works and one after it doesn’t.”

Inspired by Lauren Tan’s [pstack](https://github.com/cursor/plugins/tree/main/pstack) skills, \`/reframe\` and \`/sharpen\`.
`
}
