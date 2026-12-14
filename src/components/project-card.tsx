import { Card, CardContent, CardDescription, CardFooter, CardHeader } from '@/components/ui/card'
import type { Work } from '@/data'
import type { Status } from '@/lib/status'
import { ExternalLinkButton } from './external-link-button'
import { StatusBadge } from './status-badge'

export function ProjectCard({ work, status }: { work: Work; status: Status }) {
  const links = work.links ?? []
  return (
    <Card className="min-w-0 gap-4">
      <CardHeader className="min-w-0">
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
          <h3 className="min-w-0 font-semibold leading-snug tracking-tight [overflow-wrap:anywhere]">{work.name}</h3>
          {work.status && <StatusBadge status={status} />}
        </div>
      </CardHeader>
      <CardContent className="min-w-0 flex-1">
        <CardDescription className="leading-relaxed [overflow-wrap:anywhere]">{work.description}</CardDescription>
      </CardContent>
      {links.length > 0 && (
        <CardFooter className="flex flex-wrap gap-2">
          {links.map((l) => (
            <ExternalLinkButton key={l.href} href={l.href}>
              {l.label}
            </ExternalLinkButton>
          ))}
        </CardFooter>
      )}
    </Card>
  )
}
