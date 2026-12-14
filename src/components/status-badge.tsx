import { Badge } from '@/components/ui/badge'
import { statusLabel, type Status } from '@/lib/status'
import { cn } from '@/lib/utils'

const DOT: Record<Status, string> = {
  online: 'bg-emerald-500',
  offline: 'bg-red-500',
  unknown: 'bg-amber-500',
}

export function StatusBadge({ status }: { status: Status }) {
  return (
    <Badge variant="outline" className="gap-1.5 font-normal text-muted-foreground" aria-live="polite">
      <span className={cn('size-2 rounded-full', DOT[status])} aria-hidden="true" />
      {statusLabel(status)}
    </Badge>
  )
}
