import { afterEach, describe, expect, test, vi } from 'vitest'
import worker, { resetStatusCache } from './worker'

const assets = { fetch: vi.fn(async () => new Response('<html>site</html>', { headers: { 'content-type': 'text/html' } })) }
const env = { ASSETS: assets }
afterEach(() => { resetStatusCache(); vi.unstubAllGlobals(); assets.fetch.mockClear() })

describe('worker', () => {
  test('GET /api/status returns a status per checked project as JSON, cached for 60 s', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify({ members: [] }), { status: 200 })))
    const r = await worker.fetch(new Request('https://hesselaar.dev/api/status'), env)
    expect(r.status).toBe(200)
    expect(r.headers.get('content-type')).toContain('application/json')
    expect(r.headers.get('cache-control')).toBe('public, max-age=60')
    const body = (await r.json()) as Record<string, string>
    expect(Object.keys(body).sort()).toEqual(['forbo-runners', 'riftbound-regionals', 'safety-inspector', 'solowms'])
    expect(body['safety-inspector']).toBe('offline')
    expect(body['solowms']).toBe('online')
  })

  test('repeat requests within 60 s reuse the result', async () => {
    const f = vi.fn(async () => new Response('{}', { status: 200 }))
    vi.stubGlobal('fetch', f)
    await worker.fetch(new Request('https://hesselaar.dev/api/status'), env)
    const calls = f.mock.calls.length
    await worker.fetch(new Request('https://hesselaar.dev/api/status'), env)
    expect(f.mock.calls.length).toBe(calls)
  })

  test('everything else is served from the static assets', async () => {
    const r = await worker.fetch(new Request('https://hesselaar.dev/'), env)
    expect(await r.text()).toBe('<html>site</html>')
    expect(assets.fetch).toHaveBeenCalledOnce()
  })
})
