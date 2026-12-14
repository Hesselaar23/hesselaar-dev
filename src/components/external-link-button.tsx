import { ArrowUpRight } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'
import { Button } from '@/components/ui/button'

type Props = { href: string; children: ReactNode } & Pick<ComponentProps<typeof Button>, 'variant' | 'size'>

export function ExternalLinkButton({ href, children, variant = 'secondary', size = 'sm' }: Props) {
  return (
    <Button asChild variant={variant} size={size}>
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
        <ArrowUpRight />
      </a>
    </Button>
  )
}
