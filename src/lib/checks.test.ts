import { describe, expect, test, vi } from 'vitest'
import { checkAll } from './checks'

const BOT = 'Safety Inspector'
const res = (status: number, body: unknown = {}) => new Response(JSON.stringify(body), { status })

describe('checkAll', () => {
  test('http: any answer below 500 is online, 5xx offline, network error offline', async () => {
    const fetchFn = vi.fn(async (url: string) => {
      if (url.includes('up')) return res(200)
      if (url.includes('redirect')) return res(404)
      if (url.includes('broken')) return res(502)
      throw new Error('ENOTFOUND')
    })
    const out = await checkAll(
      [
        { name: 'a', check: { type: 'http', url: 'https://up.example' } },
        { name: 'b', check: { type: 'http', url: 'https://redirect.example' } },
        { name: 'c', check: { type: 'http', url: 'https://broken.example' } },
        { name: 'd', check: { type: 'http', url: 'https://gone.example' } },
        { name: 'e' },
      ],
      fetchFn,
    )
    expect(out).toEqual({ a: 'online', b: 'online', c: 'offline', d: 'offline' })
  })

  test('http: a hung site counts as offline after the timeout', async () => {
    const fetchFn = vi.fn((_u: string, init?: RequestInit) => new Promise<Response>((_r, reject) => {
      init?.signal?.addEventListener('abort', () => reject(new Error('aborted')))
    }))
    expect(await checkAll([{ name: 'slow', check: { type: 'http', url: 'https://slow.example' } }], fetchFn, 20)).toEqual({ slow: 'offline' })
  })

  test('discord bot: online when listed, offline when absent, unknown when the widget fails', async () => {
    const run = (f: () => Promise<Response>) => checkAll([{ name: 'bot', check: { type: 'discord-bot' } }], vi.fn(f))
    expect(await run(async () => res(200, { members: [{ username: BOT }] }))).toEqual({ bot: 'online' })
    expect(await run(async () => res(200, { members: [] }))).toEqual({ bot: 'offline' })
    expect(await run(async () => res(403, { message: 'Widget Disabled' }))).toEqual({ bot: 'unknown' })
    expect(await run(async () => { throw new Error('net') })).toEqual({ bot: 'unknown' })
  })

  test('checks run in parallel and never send cookies', async () => {
    const fetchFn = vi.fn(async () => res(200))
    await checkAll([{ name: 'a', check: { type: 'http', url: 'https://a.example' } }, { name: 'b', check: { type: 'http', url: 'https://b.example' } }], fetchFn)
    expect(fetchFn).toHaveBeenCalledTimes(2)
    for (const call of fetchFn.mock.calls as unknown as [string, RequestInit][]) expect(call[1]).toMatchObject({ credentials: 'omit' })
  })
})
