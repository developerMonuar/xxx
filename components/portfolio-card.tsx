import Link from "next/link"
import { Globe, User } from "lucide-react"
import { Icons } from "@/components/icons"
import { Tag } from "@/components/tag"
import type { Portfolio } from "@/types"
import { cn } from "@/lib/utils"

interface PortfolioCardProps {
  portfolio: Portfolio
  className?: string
}

const typeColors: Record<Portfolio["type"], string> = {
  frontend: "bg-blue-500/15 text-blue-600 dark:text-blue-400",
  backend: "bg-purple-500/15 text-purple-600 dark:text-purple-400",
  fullstack: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  designer: "bg-pink-500/15 text-pink-600 dark:text-pink-400",
  student: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
  other: "bg-muted text-muted-foreground",
}

export function PortfolioCard({ portfolio, className }: PortfolioCardProps) {
  return (
    <article
      className={cn(
        "group flex flex-col rounded-xl border border-border bg-card p-5 transition-all duration-200 hover:border-border/80 hover:shadow-sm",
        className
      )}
    >
      <div className="flex items-start gap-3">
        {/* Avatar */}
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-muted to-muted-foreground/20 text-sm font-bold text-foreground">
          {portfolio.name.charAt(0)}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <Link href={`/portfolios/${portfolio.slug}`}>
              <h3 className="font-semibold text-foreground transition-colors hover:text-primary">
                {portfolio.name}
              </h3>
            </Link>
            <span
              className={cn(
                "shrink-0 rounded-full px-2 py-0.5 text-xs font-medium capitalize",
                typeColors[portfolio.type]
              )}
            >
              {portfolio.type}
            </span>
          </div>
        </div>
      </div>

      <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">
        {portfolio.description}
      </p>

      {/* Tags */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {portfolio.tags.slice(0, 4).map((tag) => (
          <Tag key={tag} label={tag} />
        ))}
      </div>

      {/* Links */}
      <div className="mt-4 flex items-center gap-3 border-t border-border/60 pt-3">
        {portfolio.website && (
          <Link
            href={portfolio.website}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Portfolio website"
          >
            <Globe className="h-4 w-4" />
          </Link>
        )}
        {portfolio.github && (
          <Link
            href={portfolio.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-foreground"
            aria-label="GitHub profile"
          >
            <Icons.github className="h-4 w-4" />
          </Link>
        )}
        {portfolio.twitter && (
          <Link
            href={portfolio.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Twitter"
          >
            <Icons.twitter className="h-4 w-4" />
          </Link>
        )}
        {portfolio.linkedin && (
          <Link
            href={portfolio.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-foreground"
            aria-label="LinkedIn"
          >
            <Icons.linkedin className="h-4 w-4" />
          </Link>
        )}
      </div>
    </article>
  )
}
