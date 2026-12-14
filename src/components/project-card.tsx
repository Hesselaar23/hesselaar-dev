import { Card, CardContent, CardDescription, CardFooter, CardHeader } from '@/components/ui/card'
import type { Work } from '@/data'
import type { Status } from '@/lib/status'
import { ExternalLinkButton } from './external-link-button'
import { StatusBadge } from './status-badge'

export function ProjectCard({ work, status }: { work: Work; status: Status }) {
  const links = work.links ?? []
  return (
    <Card className="gap-4">
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-semibold leading-none tracking-tight break-words">{work.name}</h3>
          {work.status && <StatusBadge status={status} />}
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        <CardDescription className="break-words leading-relaxed">{work.description}</CardDescription>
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
