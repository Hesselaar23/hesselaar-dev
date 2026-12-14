import { useEffect, useState } from 'react'
import { statusFromWidget, type Status } from '@/lib/status'

const WIDGET_URL = 'https://discord.com/api/guilds/1579210768002318346/widget.json'
const BOT_NAME = 'Safety Inspector'
const REFRESH_MS = 60_000
const TIMEOUT_MS = 8_000

async function fetchStatus(): Promise<Status> {
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS)
  try {
    const res = await fetch(WIDGET_URL, { signal: ctrl.signal, credentials: 'omit' })
    if (!res.ok) return 'unknown'
    return statusFromWidget(await res.json(), BOT_NAME)
  } catch {
    return 'unknown'
  } finally {
    clearTimeout(timer)
  }
}

/** Live status of the Safety Inspector bot, from the Discord server widget. */
export function useBotStatus(): Status {
  const [status, setStatus] = useState<Status>('unknown')
  useEffect(() => {
    let alive = true
    const update = () => fetchStatus().then((s) => alive && setStatus(s))
    update()
    const id = setInterval(update, REFRESH_MS)
    return () => {
      alive = false
      clearInterval(id)
    }
  }, [])
  return status
}
