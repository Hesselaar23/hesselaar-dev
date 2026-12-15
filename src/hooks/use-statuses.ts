import { useEffect, useState } from 'react'
import type { Status } from '@/lib/status'

const REFRESH_MS = 60_000
const TIMEOUT_MS = 10_000
const VALID = new Set<Status>(['online', 'offline', 'unknown'])

async function fetchStatuses(): Promise<Record<string, Status>> {
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS)
  try {
    const res = await fetch('/api/status', { signal: ctrl.signal })
    if (!res.ok) return {}
    const json: unknown = await res.json()
    if (!json || typeof json !== 'object') return {}
    return Object.fromEntries(Object.entries(json).filter(([, v]) => VALID.has(v as Status))) as Record<string, Status>
  } catch {
    return {}
  } finally {
    clearTimeout(timer)
  }
}

/** Live status per project name, from the site's /api/status. Missing names mean unknown. */
export function useStatuses(): Record<string, Status> {
  const [statuses, setStatuses] = useState<Record<string, Status>>({})
  useEffect(() => {
    let alive = true
    const update = () => fetchStatuses().then((s) => alive && setStatuses(s))
    update()
    const id = setInterval(update, REFRESH_MS)
    return () => {
      alive = false
      clearInterval(id)
    }
  }, [])
  return statuses
}
