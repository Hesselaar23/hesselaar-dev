import { Separator } from '@/components/ui/separator'

export function Footer() {
  return (
    <footer className="space-y-6">
      <Separator />
      <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Hessel van Bakel</p>
    </footer>
  )
}
