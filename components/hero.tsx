import Link from "next/link"
import { ArrowRight, GitFork, Users, Wrench, BookOpen } from "lucide-react"

interface HeroProps {
  stats: {
    projects: number
    portfolios: number
    tools: number
    libraries: number
  }
}

export function Hero({ stats }: HeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-border/60 bg-gradient-to-b from-background to-muted/30 py-16 sm:py-24">
      {/* Subtle grid pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.03] dark:opacity-[0.06]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          {/* Badge */}
          <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary" />
            Open source & community driven
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Discover Bangladeshi developers and{" "}
            <span className="bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent dark:from-green-400 dark:to-emerald-500">
              open-source creations
            </span>
          </h1>

          <p className="mt-5 text-base text-muted-foreground sm:text-lg">
            A curated directory of projects, portfolios, tools, and libraries
            built by developers from Bangladesh. Find great work, get
            discovered, and grow the ecosystem together.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Browse Projects
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/submit"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
            >
              Submit Yours →
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="mx-auto mt-14 grid max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4">
          {[
            { label: "Projects", value: stats.projects, icon: GitFork },
            { label: "Portfolios", value: stats.portfolios, icon: Users },
            { label: "Tools", value: stats.tools, icon: Wrench },
            { label: "Libraries", value: stats.libraries, icon: BookOpen },
          ].map(({ label, value, icon: Icon }) => (
            <div
              key={label}
              className="flex flex-col items-center gap-1 bg-background px-6 py-5 text-center"
            >
              <Icon className="h-4 w-4 text-muted-foreground" />
              <p className="text-2xl font-bold tracking-tight text-foreground">
                {value}+
              </p>
              <p className="text-xs text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
