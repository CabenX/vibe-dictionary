import { handleMessage, protocolVersions, rpcError } from '../../mcp/protocol.mjs'

type PagesContext = {
  request: Request
  env: { ASSETS: { fetch(url: URL): Promise<Response> } }
}

export async function onRequest({ request, env }: PagesContext) {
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

  let message: unknown
  try {
    message = await request.json()
  } catch {
    return Response.json(rpcError(null, -32700, 'Parse error'), { status: 400 })
  }

  const reply = await handleMessage(message, async () => {
    const asset = await env.ASSETS.fetch(new URL('/api/terms.json', url))
    if (!asset.ok) throw new Error('Dictionary asset unavailable')
    return asset.json()
  })
  if (!reply) return new Response(null, { status: 202 })
  const invalidRequest = 'error' in reply && reply.error.code === -32600
  return Response.json(reply, { status: invalidRequest ? 400 : 200 })
}
