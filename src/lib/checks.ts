import { statusFromWidget, type Status } from './status'

export type Check = { type: 'discord-bot' } | { type: 'http'; url: string }
export type Checked = { name: string; check?: Check }
type FetchFn = (url: string, init?: RequestInit) => Promise<Response>

const WIDGET_URL = 'https://discord.com/api/guilds/1579210768002318346/widget.json'
const BOT_NAME = 'Safety Inspector'
const TIMEOUT_MS = 8_000

async function withTimeout<T>(ms: number, run: (signal: AbortSignal) => Promise<T>): Promise<T> {
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), ms)
  try {
    return await run(ctrl.signal)
  } finally {
    clearTimeout(timer)
  }
}

async function checkOne(check: Check, fetchFn: FetchFn, timeoutMs: number): Promise<Status> {
  const init = (signal: AbortSignal): RequestInit => ({ signal, credentials: 'omit', redirect: 'follow', headers: { 'user-agent': 'hesselaar.dev status check' } })
  if (check.type === 'discord-bot') {
    try {
      return await withTimeout(timeoutMs, async (signal) => {
        const r = await fetchFn(WIDGET_URL, init(signal))
        return r.ok ? statusFromWidget(await r.json(), BOT_NAME) : 'unknown'
      })
    } catch {
      return 'unknown'
    }
  }
  try {
    // Any answer below 500 means the site is up (a 404 or a login redirect still proves it serves).
    return await withTimeout(timeoutMs, async (signal) => ((await fetchFn(check.url, init(signal))).status < 500 ? 'online' : 'offline'))
  } catch {
    return 'offline'
  }
}

/** Status of every project that has a check, checked in parallel. Never throws. */
export async function checkAll(items: Checked[], fetchFn: FetchFn, timeoutMs = TIMEOUT_MS): Promise<Record<string, Status>> {
  const checked = items.filter((i): i is Checked & { check: Check } => !!i.check)
  const results = await Promise.all(checked.map((i) => checkOne(i.check, fetchFn, timeoutMs)))
  return Object.fromEntries(checked.map((i, n) => [i.name, results[n]]))
}
