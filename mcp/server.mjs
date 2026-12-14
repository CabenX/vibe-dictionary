import { readFile } from 'node:fs/promises'
import { createInterface } from 'node:readline'
import { handleMessage, rpcError } from './protocol.mjs'

const catalogUrl = new URL('../public/api/terms.json', import.meta.url)
let catalog

async function loadCatalog() {
  catalog ??= JSON.parse(await readFile(catalogUrl, 'utf8'))
  return catalog
}

const input = createInterface({ input: process.stdin, crlfDelay: Infinity })
for await (const line of input) {
  if (!line.trim()) continue
  let message
  try {
    message = JSON.parse(line)
  } catch {
    process.stdout.write(JSON.stringify(rpcError(null, -32700, 'Parse error')) + '\n')
    continue
  }
  const reply = await handleMessage(message, loadCatalog)
  if (reply) process.stdout.write(JSON.stringify(reply) + '\n')
}
