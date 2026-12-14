import { Fragment } from 'react'
import { Separator } from '@/components/ui/separator'
import type { Grave } from '@/data'

export function Graveyard({ graves }: { graves: Grave[] }) {
  return (
    <section aria-labelledby="graveyard-h" className="space-y-4">
      <div className="space-y-1">
        <h2 id="graveyard-h" className="text-xl font-semibold tracking-tight">Graveyard</h2>
        <p className="text-sm text-muted-foreground">Projects that didn't make it.</p>
      </div>
      <ul>
        {graves.map((g, i) => (
          <Fragment key={g.name}>
            {i > 0 && <Separator />}
            <li className="flex flex-col gap-1 py-3 sm:flex-row sm:gap-4">
              <span className="shrink-0 font-mono text-sm sm:w-52">{g.name}</span>
              <span className="text-sm text-muted-foreground break-words">{g.epitaph}</span>
            </li>
          </Fragment>
        ))}
      </ul>
    </section>
  )
}
