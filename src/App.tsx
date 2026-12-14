import { Footer } from '@/components/footer'
import { Graveyard } from '@/components/graveyard'
import { Header } from '@/components/header'
import { ProjectCard } from '@/components/project-card'
import { graveyard, works } from '@/data'
import { useBotStatus } from '@/hooks/use-bot-status'

export default function App() {
  const status = useBotStatus()
  return (
    <main className="mx-auto max-w-2xl space-y-16 px-6 py-16 sm:py-24">
      <Header />
      <section aria-labelledby="projects-h" className="space-y-4">
        <h2 id="projects-h" className="text-xl font-semibold tracking-tight">Projects</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {works.map((w) => (
            <ProjectCard key={w.name} work={w} status={status} />
          ))}
        </div>
      </section>
      <Graveyard graves={graveyard} />
      <Footer />
    </main>
  )
}
