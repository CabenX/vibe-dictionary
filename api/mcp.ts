import { handleMcpRequest } from '../mcp/http.mjs'

// Vercel Function: serves the public, read-only MCP endpoint at /api/mcp.
export default {
  fetch(request: Request) {
    return handleMcpRequest(request, async () => {
      const asset = await fetch(new URL('/api/terms.json', request.url))
      if (!asset.ok) throw new Error('Dictionary asset unavailable')
      return asset.json()
    })
  },
}
