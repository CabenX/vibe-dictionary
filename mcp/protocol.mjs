import { searchCatalog } from '../src/data/search.mjs'

export const protocolVersions = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05']

const locale = { type: 'string', enum: ['en', 'fr'], default: 'en' }
const text = { type: 'string' }

function tool(name, description, properties, required) {
  return {
    name,
    description,
    inputSchema: { type: 'object', properties: { ...properties, locale }, required, additionalProperties: false },
    annotations: { readOnlyHint: true, openWorldHint: false },
  }
}

function buildTools({ domains }) {
  const domain = { type: 'string', enum: domains.map(entry => entry.id) }
  return [
    tool('search_vibe_terms', 'Search by term, symptom, definition or domain alias.', { query: text, domain }, ['query']),
    tool('get_term_details', 'Look up a dictionary entry by stable ID.', { id: text }, ['id']),
    tool('get_domain_glossary', 'List the terms in one dictionary domain.', { domain }, ['domain']),
  ]
}

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function validArguments(args, { properties, required }) {
  return isObject(args)
    && required.every(key => Object.hasOwn(args, key))
    && Object.entries(args).every(([key, value]) => {
      if (!Object.hasOwn(properties, key) || typeof value !== 'string') return false
      return !properties[key].enum || properties[key].enum.includes(value)
    })
}

export function rpcError(id, code, message) {
  return { jsonrpc: '2.0', id, error: { code, message } }
}

function success(id, result) {
  return { jsonrpc: '2.0', id, result }
}

function localizeTerm({ localTerm, subCategory, shortDef, whyItMatters, symptoms, promptTemplate, references, vaguePrompt, demoSpec, ...term }, language) {
  return {
    ...term,
    label: localTerm?.[language] ?? term.term,
    subCategory: subCategory[language],
    shortDef: shortDef[language],
    whyItMatters: whyItMatters[language],
    symptoms: symptoms[language],
    promptTemplate: promptTemplate[language],
    ...(vaguePrompt && { vaguePrompt: vaguePrompt[language] }),
    ...(references && { references: references.map(ref => ({ ...ref, label: ref.label[language] })) }),
  }
}

function toolResult(id, data) {
  return success(id, {
    structuredContent: data,
    content: [{ type: 'text', text: JSON.stringify(data) }],
  })
}

export async function handleMessage(message, loadCatalog) {
  if (!isObject(message) || message.jsonrpc !== '2.0') {
    return rpcError(null, -32600, 'Invalid Request')
  }

  const { id, method, params } = message
  const validId = typeof id === 'string' || (typeof id === 'number' && Number.isFinite(id))
  if (typeof method !== 'string' || (Object.hasOwn(message, 'id') && !validId)) {
    if (validId && !Object.hasOwn(message, 'method')
        && (Object.hasOwn(message, 'result') !== Object.hasOwn(message, 'error'))) return null
    return rpcError(validId ? id : null, -32600, 'Invalid Request')
  }
  if (!validId) return null
  if (params !== undefined && !isObject(params)) {
    return rpcError(id, -32602, 'Invalid params')
  }

  switch (method) {
    case 'initialize':
      if (typeof params?.protocolVersion !== 'string') return rpcError(id, -32602, 'Expected a protocol version')
      return success(id, {
        protocolVersion: protocolVersions.includes(params.protocolVersion) ? params.protocolVersion : protocolVersions[0],
        capabilities: { tools: {} },
        serverInfo: { name: 'vibe-dictionary', version: '0.1.0' },
      })
    case 'ping':
      return success(id, {})
    case 'tools/list':
    case 'tools/call':
      break
    default:
      return rpcError(id, -32601, 'Method not found')
  }

  try {
    const catalog = await loadCatalog()
    const tools = buildTools(catalog)
    if (method === 'tools/list') return success(id, { tools })

    const selected = tools.find(candidate => candidate.name === params?.name)
    if (!selected) return rpcError(id, -32602, 'Unknown tool')
    const args = params.arguments ?? {}
    if (!validArguments(args, selected.inputSchema)) {
      return rpcError(id, -32602, 'Invalid tool arguments')
    }
    const language = args.locale ?? 'en'

    if (selected.name === 'search_vibe_terms') {
      const terms = searchCatalog(catalog, args.query, language, args.domain)
      return toolResult(id, { terms: terms.map(term => localizeTerm(term, language)) })
    }

    if (selected.name === 'get_term_details') {
      const term = catalog.terms.find(entry => entry.id === args.id)
      if (term) return toolResult(id, { term: localizeTerm(term, language) })
      return success(id, { isError: true, content: [{ type: 'text', text: 'Term not found' }] })
    }

    const meta = catalog.domains.find(entry => entry.id === args.domain)
    const terms = catalog.terms.filter(term => term.domain === args.domain)
    return toolResult(id, {
      domain: { id: meta.id, name: meta.name[language], tagline: meta.tagline[language] },
      terms: terms.map(term => localizeTerm(term, language)),
    })
  } catch {
    return rpcError(id, -32603, 'Dictionary catalog unavailable')
  }
}
