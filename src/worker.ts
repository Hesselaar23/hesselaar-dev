// Cloudflare Worker: serves the static site and /api/status (live checks of each project).
import { works } from './data'
import { checkAll } from './lib/checks'
import type { Status } from './lib/status'

type Env = { ASSETS: { fetch(request: Request): Promise<Response> } }

const CACHE_MS = 60_000
let cached: { at: number; body: Record<string, Status> } | undefined

/** For tests. */
export function resetStatusCache() {
  cached = undefined
}

async function status(): Promise<Response> {
  if (!cached || Date.now() - cached.at > CACHE_MS) {
    cached = { at: Date.now(), body: await checkAll(works, (url, init) => fetch(url, init)) }
  }
  return new Response(JSON.stringify(cached.body), {
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'public, max-age=60' },
  })
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url)
    if (pathname === '/api/status' && request.method === 'GET') return status()
    return env.ASSETS.fetch(request)
  },
}
