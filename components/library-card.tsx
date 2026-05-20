import Link from "next/link"
import { Package } from "lucide-react"
import { Tag } from "@/components/tag"
import type { Library } from "@/types"
import { cn } from "@/lib/utils"
import { Icons } from "@/components/icons"

interface LibraryCardProps {
  library: Library
  className?: string
}

export function LibraryCard({ library, className }: LibraryCardProps) {
  return (
    <article
      className={cn(
        "group flex flex-col rounded-xl border border-border bg-card p-5 transition-all duration-200 hover:border-border/80 hover:shadow-sm",
        className
      )}
    >
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-muted">
          <Package className="h-4 w-4 text-muted-foreground" />
        </div>
        <div className="min-w-0 flex-1">
          <Link href={`/libraries/${library.slug}`}>
            <h3 className="font-semibold text-foreground transition-colors hover:text-primary">
              {library.title}
            </h3>
          </Link>
          <p className="mt-0.5 text-xs text-muted-foreground">
            by {library.author}
          </p>
        </div>
      </div>

      <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">
        {library.description}
      </p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {library.tags.slice(0, 4).map((tag) => (
          <Tag key={tag} label={tag} />
        ))}
      </div>

      <div className="mt-4 flex items-center gap-3 border-t border-border/60 pt-3">
        {library.npm && (
          <Link
            href={library.npm}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <Package className="h-3.5 w-3.5" />
            npm
          </Link>
        )}
        {library.github && (
          <Link
            href={library.github}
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
