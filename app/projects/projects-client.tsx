"use client"

import { useState } from "react"
import { FilterBar } from "@/components/filter-bar"
import { ProjectCard } from "@/components/project-card"
import type { Project } from "@/types"

export function ProjectsClient({
  projects,
  allTags,
}: {
  projects: Project[]
  allTags: string[]
}) {
  const [filtered, setFiltered] = useState<Project[]>(projects)

  function handleFilter(query: string, selectedTags: string[]) {
    let result = projects
    if (query) {
      const q = query.toLowerCase()
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.author.toLowerCase().includes(q)
      )
    }
    if (selectedTags.length > 0) {
      result = result.filter((p) =>
        selectedTags.some((t) => p.tags.includes(t))
      )
    }
    setFiltered(result)
  }

  return (
    <div className="grid gap-8 md:grid-cols-[240px_1fr] lg:grid-cols-[280px_1fr]">
      <aside className="pr-2 md:sticky md:top-20 md:h-[calc(100vh-6rem)] md:overflow-y-auto">
        <FilterBar
          allTags={allTags}
          totalCount={projects.length}
          filteredCount={filtered.length}
          onFilter={handleFilter}
        />
      </aside>
      <main>
        {filtered.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-border p-12 text-center">
            <p className="text-muted-foreground">
              No projects found matching your criteria.
            </p>
          </div>
        )}
      </main>
    </div>
  )
}
