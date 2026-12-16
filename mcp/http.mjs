import { handleMessage, protocolVersions, rpcError } from './protocol.mjs'

/**
 * Streamable HTTP MCP endpoint shared by the Cloudflare Pages Function and the Vercel Function.
 * @param {Request} request
 * @param {() => Promise<unknown>} loadCatalog
 * @returns {Promise<Response>}
 */
export async function handleMcpRequest(request, loadCatalog) {
  const url = new URL(request.url)
  const origin = request.headers.get('Origin')
  if (origin !== null && origin !== url.origin) {
    return new Response('Forbidden origin', { status: 403 })
  }
  if (request.method !== 'POST') {
    return new Response(null, { status: 405, headers: { Allow: 'POST' } })
  }
  const protocol = request.headers.get('MCP-Protocol-Version')
  if (protocol !== null && !protocolVersions.includes(protocol)) {
    return Response.json(rpcError(null, -32600, 'Unsupported MCP protocol version'), { status: 400 })
  }
  const mediaType = request.headers.get('Content-Type')?.split(';')[0].trim().toLowerCase()
  if (mediaType !== 'application/json') {
    return Response.json(rpcError(null, -32600, 'Expected application/json'), { status: 415 })
  }

  let message
  try {
    message = await request.json()
  } catch {
    return Response.json(rpcError(null, -32700, 'Parse error'), { status: 400 })
  }

  const reply = await handleMessage(message, loadCatalog)
  if (!reply) return new Response(null, { status: 202 })
  const invalidRequest = 'error' in reply && reply.error.code === -32600
  return Response.json(reply, { status: invalidRequest ? 400 : 200 })
}
