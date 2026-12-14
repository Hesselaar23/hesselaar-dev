export type Status = 'online' | 'offline' | 'unknown'

/** Decide the bot's status from Discord's widget.json. Never throws. */
export function statusFromWidget(json: unknown, botName: string): Status {
  if (!json || typeof json !== 'object') return 'unknown'
  const members = (json as { members?: unknown }).members
  if (!Array.isArray(members)) return 'unknown'
  return members.some((m) => m && (m as { username?: unknown }).username === botName) ? 'online' : 'offline'
}

const LABELS: Record<Status, string> = { online: 'Online', offline: 'Offline', unknown: 'Status unknown' }

export function statusLabel(status: Status | string): string {
  return LABELS[status as Status] ?? LABELS.unknown
}
