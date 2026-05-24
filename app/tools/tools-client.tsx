"use client"

import { useState } from "react"
import { useRouter, usePathname, useSearchParams } from "next/navigation"
import { FilterBar } from "@/components/filter-bar"
import { ToolCard } from "@/components/tool-card"
import { Pagination } from "@/components/pagination"
import type { Tool } from "@/types"

const ITEMS_PER_PAGE = 12

export function ToolsClient({
  tools,
  allTags,
}: {
  tools: Tool[]
  allTags: string[]
}) {
  const [filtered, setFiltered] = useState<Tool[]>(tools)
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  
  const pageParam = searchParams.get("page")
  const currentPage = pageParam ? parseInt(pageParam, 10) : 1

  function handlePageChange(newPage: number) {
    const params = new URLSearchParams(searchParams.toString())
    params.set("page", newPage.toString())
    router.push(`${pathname}?${params.toString()}`, { scroll: true })
  }

  function handleFilter(query: string, selectedTags: string[]) {
    let result = tools
    if (query) {
      const q = query.toLowerCase()
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.author.toLowerCase().includes(q)
      )
    }
    if (selectedTags.length > 0) {
      result = result.filter((tool) =>
        selectedTags.some((tag) => tool.tags.includes(tag))
      )
    }
    setFiltered(result)
    const params = new URLSearchParams(searchParams.toString())
    params.delete("page")
    router.replace(`${pathname}?${params.toString()}`, { scroll: false })
  }

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE)
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const paginatedTools = filtered.slice(startIndex, startIndex + ITEMS_PER_PAGE)

  return (
    <div className="grid gap-8 md:grid-cols-[240px_1fr] lg:grid-cols-[280px_1fr]">
      <aside className="pr-2 md:sticky md:top-20 md:h-[calc(100vh-6rem)] md:overflow-y-auto">
        <FilterBar
          allTags={allTags}
          totalCount={tools.length}
          filteredCount={filtered.length}
          onFilter={handleFilter}
        />
      </aside>
      <main>
        {paginatedTools.length > 0 ? (
          <>
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {paginatedTools.map((tool) => (
                <ToolCard key={tool.slug} tool={tool} />
              ))}
            </div>
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </>
        ) : (
          <div className="rounded-xl border border-dashed border-border p-12 text-center">
            <p className="text-muted-foreground">
              No tools found matching your criteria.
            </p>
          </div>
        )}
      </main>
    </div>
  )
}
