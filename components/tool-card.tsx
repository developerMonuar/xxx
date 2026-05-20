import Link from "next/link"
import { Globe, Wrench } from "lucide-react"
import { Tag } from "@/components/tag"
import type { Tool } from "@/types"
import { cn } from "@/lib/utils"
import { Icons } from "@/components/icons"

interface ToolCardProps {
  tool: Tool
  className?: string
}

export function ToolCard({ tool, className }: ToolCardProps) {
  return (
    <article
      className={cn(
        "group flex flex-col rounded-xl border border-border bg-card p-5 transition-all duration-200 hover:border-border/80 hover:shadow-sm",
        className
      )}
    >
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-muted">
          <Wrench className="h-4 w-4 text-muted-foreground" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <Link href={`/tools/${tool.slug}`}>
              <h3 className="font-semibold text-foreground transition-colors hover:text-primary">
                {tool.title}
              </h3>
            </Link>
            {tool.free && (
              <span className="shrink-0 rounded-full bg-emerald-500/15 px-2 py-0.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                Free
              </span>
            )}
          </div>
          <p className="mt-1 text-xs text-muted-foreground">{tool.author}</p>
        </div>
      </div>

      <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">
        {tool.description}
      </p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {tool.tags.slice(0, 4).map((tag) => (
          <Tag key={tag} label={tag} />
        ))}
      </div>

      <div className="mt-4 flex items-center gap-3 border-t border-border/60 pt-3">
        {tool.website && (
          <Link
            href={tool.website}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <Globe className="h-3.5 w-3.5" />
            Visit
          </Link>
        )}
        {tool.github && (
          <Link
            href={tool.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <Icons.github className="h-3.5 w-3.5" />
            Source
          </Link>
        )}
      </div>
    </article>
  )
}
