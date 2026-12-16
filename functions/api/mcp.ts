import { handleMcpRequest } from '../../mcp/http.mjs'

type PagesContext = {
  request: Request
  env: { ASSETS: { fetch(url: URL): Promise<Response> } }
}

export function onRequest({ request, env }: PagesContext) {
  return handleMcpRequest(request, async () => {
    const asset = await env.ASSETS.fetch(new URL('/api/terms.json', request.url))
    if (!asset.ok) throw new Error('Dictionary asset unavailable')
    return asset.json()
  })
}
