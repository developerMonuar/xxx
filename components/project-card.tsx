import Link from "next/link"
import { Globe, User } from "lucide-react"
import { Tag } from "@/components/tag"
import type { Project } from "@/types"
import { cn } from "@/lib/utils"
import { Icons } from "@/components/icons"

interface ProjectCardProps {
  project: Project
  className?: string
}

const statusColors: Record<Project["status"], string> = {
  active: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  wip: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
  archived: "bg-muted text-muted-foreground",
}

const statusLabels: Record<Project["status"], string> = {
  active: "Active",
  wip: "WIP",
  archived: "Archived",
}

export function ProjectCard({ project, className }: ProjectCardProps) {
  return (
    <article
      className={cn(
        "group flex flex-col rounded-xl border border-border bg-card transition-all duration-200 hover:border-border/80 hover:shadow-sm",
        className
      )}
    >
      {/* Cover placeholder */}
      <Link
        href={`/projects/${project.slug}`}
        className="block overflow-hidden rounded-t-xl"
      >
        <div className="flex h-36 items-center justify-center border-b border-border bg-gradient-to-br from-muted/50 to-muted transition-transform duration-300 group-hover:scale-[1.01]">
          {project.coverImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={project.coverImage}
              alt={project.title}
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="text-2xl font-bold text-muted-foreground/30">
              {project.title.charAt(0)}
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-2">
          <Link href={`/projects/${project.slug}`} className="group/title">
            <h3 className="font-semibold text-foreground transition-colors group-hover/title:text-primary">
              {project.title}
            </h3>
          </Link>
          <span
            className={cn(
              "shrink-0 rounded-full px-2 py-0.5 text-xs font-medium",
              statusColors[project.status]
            )}
          >
            {statusLabels[project.status]}
          </span>
        </div>

        <p className="line-clamp-2 text-sm text-muted-foreground">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, 4).map((tag) => (
            <Tag key={tag} label={tag} />
          ))}
          {project.tags.length > 4 && (
            <span className="text-xs text-muted-foreground">
              +{project.tags.length - 4}
            </span>
          )}
        </div>

        {/* Footer */}
        <div className="mt-auto flex items-center justify-between border-t border-border/60 pt-3">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <User className="h-3 w-3" />
            <span>{project.author}</span>
          </div>
          <div className="flex items-center gap-2">
            {project.github && (
              <Link
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground transition-colors hover:text-foreground"
                aria-label="GitHub repository"
              >
                <Icons.github className="h-4 w-4" />
              </Link>
            )}
            {project.website && (
              <Link
                href={project.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground transition-colors hover:text-foreground"
                aria-label="Live website"
              >
                <Globe className="h-4 w-4" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
